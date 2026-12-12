begin;
set local lock_timeout = '5s';

create table public.users_mail_threads (
  key text primary key check (key ~ '^[a-f0-9]{64}$'),
  company_id uuid references public.crm_companies(id) on delete set null,
  owner_user_id uuid references auth.users(id) on delete set null,
  follow_up_on date,
  updated_at timestamptz not null default now()
);
create index users_mail_threads_company on public.users_mail_threads(company_id,updated_at desc);
create index users_mail_threads_followup on public.users_mail_threads(owner_user_id,follow_up_on) where follow_up_on is not null;

create table public.users_mail_messages (
  id uuid primary key,
  thread_key text not null references public.users_mail_threads(key) on delete cascade,
  direction text not null check(direction in ('received','sent')),
  subject text not null,
  correspondent text not null,
  body text,
  timestamp timestamptz not null default now()
);
create index users_mail_messages_thread on public.users_mail_messages(thread_key,timestamp desc);

create table public.users_mail_conversions (
  email_id uuid not null references public.users_mail_messages(id) on delete restrict,
  kind text not null check(kind in ('task','opportunity','support')),
  record_id uuid not null,
  company_id uuid not null references public.crm_companies(id) on delete restrict,
  primary key(email_id, kind)
);

create table public.users_deliverable_reviews (
  id uuid primary key default gen_random_uuid(),
  deliverable_id uuid not null references public.client_portal_deliverables(id) on delete cascade,
  organization_id uuid not null references public.organizations(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  decision text not null check(decision in ('approved','changes','resubmitted')),
  comment text not null default '' check(length(comment) <= 4000),
  created_at timestamptz not null default now()
);
create index users_deliverable_reviews_org on public.users_deliverable_reviews(organization_id,created_at desc);

create table public.users_agenda_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  horizon integer not null default 7 check(horizon in (1,7,14,30)),
  categories text[] not null default array['tasks','projects','deliveries','sales','billing','email'],
  daily_digest boolean not null default false
);

alter table public.users_workspace_notices add column recipient_user_id uuid references auth.users(id) on delete cascade;
create index users_workspace_notices_recipient on public.users_workspace_notices(recipient_user_id,created_at desc) where recipient_user_id is not null;

alter table public.users_mail_threads enable row level security;
alter table public.users_mail_messages enable row level security;
alter table public.users_mail_conversions enable row level security;
alter table public.users_deliverable_reviews enable row level security;
alter table public.users_agenda_preferences enable row level security;
revoke all on public.users_mail_threads,public.users_mail_messages,public.users_mail_conversions,public.users_deliverable_reviews,public.users_agenda_preferences from public,anon,authenticated;
grant select,insert,update on public.users_mail_threads,public.users_mail_messages,public.users_agenda_preferences to service_role;
grant select,insert on public.users_mail_conversions,public.users_deliverable_reviews to service_role;

create function public.users_convert_mail(p_email uuid,p_kind text,p_company uuid,p_actor uuid,p_owner uuid,p_title text,p_body text,p_date date)
returns uuid language plpgsql set search_path = '' as $$
declare v_id uuid; v_org uuid; v_thread text;
begin
  select thread_key into strict v_thread from public.users_mail_messages where id=p_email and direction='received' for update;
  select organization_id into strict v_org from public.crm_companies where id=p_company and status <> 'archived';
  update public.users_mail_threads
    set company_id=p_company,owner_user_id=p_owner,follow_up_on=p_date,updated_at=now()
    where key=v_thread and (company_id is null or company_id=p_company);
  if not found then raise exception 'thread belongs to another company'; end if;
  select record_id into v_id from public.users_mail_conversions where email_id=p_email and kind=p_kind;
  if found then return v_id; end if;
  if p_kind='task' then
    insert into public.crm_tasks(company_id,title,assignee_user_id,created_by,due_on)
      values(p_company,left(p_title,240),p_owner,p_actor,p_date) returning id into v_id;
  elsif p_kind='opportunity' then
    insert into public.crm_opportunities(company_id,title,description,owner_user_id,created_by,expected_close_on)
      values(p_company,left(p_title,200),left(p_body,4000),p_owner,p_actor,p_date) returning id into v_id;
  elsif p_kind='support' then
    if v_org is null then raise exception 'company must have a client organization'; end if;
    insert into public.client_portal_support_requests(organization_id,subject,body,submitted_by)
      values(v_org,left(p_title,180),left(p_body,5000),p_actor) returning id into v_id;
  else raise exception 'invalid conversion'; end if;
  insert into public.users_mail_conversions(email_id,kind,record_id,company_id) values(p_email,p_kind,v_id,p_company);
  return v_id;
end;
$$;

create function public.users_review_delivery(p_delivery uuid,p_org uuid,p_actor uuid,p_decision text,p_comment text)
returns uuid language plpgsql set search_path = '' as $$
declare current_status text; result uuid;
begin
  if not exists(select 1 from public.organization_members where organization_id=p_org and user_id=p_actor and status='active' for share)
    then raise exception 'active membership required'; end if;
  select status into strict current_status from public.client_portal_deliverables
    where id=p_delivery and organization_id=p_org for update;
  if current_status not in ('review','ready') or p_decision not in ('approved','changes')
    or (p_decision='changes' and length(trim(p_comment))<3)
    then raise exception 'invalid review'; end if;
  update public.client_portal_deliverables
    set status=case when p_decision='approved' then 'accepted' else 'in_progress' end
    where id=p_delivery;
  insert into public.users_deliverable_reviews(deliverable_id,organization_id,actor_id,decision,comment)
    values(p_delivery,p_org,p_actor,p_decision,trim(p_comment)) returning id into result;
  return result;
end;
$$;

create function public.users_resubmit_delivery(p_delivery uuid,p_actor uuid,p_comment text,p_url text)
returns void language plpgsql set search_path = '' as $$
declare v_org uuid;
begin
  update public.client_portal_deliverables set status='review', url=coalesce(p_url,url)
    where id=p_delivery and status='in_progress' returning organization_id into strict v_org;
  insert into public.users_deliverable_reviews(deliverable_id,organization_id,actor_id,decision,comment)
    values(p_delivery,v_org,p_actor,'resubmitted',trim(p_comment));
end;
$$;

revoke all on function public.users_convert_mail(uuid,text,uuid,uuid,uuid,text,text,date),
  public.users_review_delivery(uuid,uuid,uuid,text,text), public.users_resubmit_delivery(uuid,uuid,text,text) from public,anon,authenticated;
grant execute on function public.users_convert_mail(uuid,text,uuid,uuid,uuid,text,text,date),
  public.users_review_delivery(uuid,uuid,uuid,text,text), public.users_resubmit_delivery(uuid,uuid,text,text) to service_role;
commit;
