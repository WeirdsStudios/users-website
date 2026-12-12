begin;
set local lock_timeout = '5s';

create table public.users_quote_cases (
  id uuid primary key default gen_random_uuid(),
  crm_quote_id uuid not null unique references public.crm_quotes(id) on delete restrict,
  trusted_channel text not null check (char_length(trusted_channel) between 3 and 200),
  next_milestone text not null check (char_length(next_milestone) between 1 and 600),
  milestone_on date,
  closed_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.users_quote_versions (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.users_quote_cases(id) on delete restrict,
  version integer not null check (version > 0),
  verification_code uuid not null unique default gen_random_uuid(),
  reference text not null check (char_length(reference) between 3 and 80),
  title text not null check (char_length(title) between 1 and 200),
  customer text not null check (char_length(customer) between 1 and 200),
  scope text not null check (char_length(scope) between 1 and 2500),
  terms text not null check (char_length(terms) between 1 and 2500),
  currency text not null default 'MXN' check (currency ~ '^[A-Z]{3}$'),
  subtotal numeric(12,2) not null check (subtotal >= 0),
  tax numeric(12,2) not null check (tax >= 0),
  total numeric(12,2) generated always as (subtotal + tax) stored,
  valid_until date not null,
  published_by uuid references auth.users(id) on delete set null,
  published_at timestamptz not null default now(),
  revoked_at timestamptz,
  revoked_by uuid references auth.users(id) on delete set null,
  unique (case_id, version)
);

create table public.users_quote_access (
  case_id uuid not null references public.users_quote_cases(id) on delete restrict,
  user_id uuid not null references auth.users(id) on delete cascade,
  email text not null,
  granted_by uuid references auth.users(id) on delete set null,
  granted_at timestamptz not null default now(),
  revoked_at timestamptz,
  revoked_by uuid references auth.users(id) on delete set null,
  primary key (case_id, user_id)
);

create index users_quote_access_user_idx on public.users_quote_access (user_id, case_id)
where revoked_at is null;

create table public.users_quote_documents (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.users_quote_cases(id) on delete restrict,
  kind text not null check (kind in ('contract','order','invoice','payment_evidence','delivery','other')),
  title text not null check (char_length(title) between 1 and 160),
  object_key text not null unique,
  content_type text not null check (content_type in ('application/pdf','application/xml')),
  bytes integer not null check (bytes between 1 and 4000000),
  uploaded_by uuid references auth.users(id) on delete set null,
  uploaded_at timestamptz not null default now()
);

create index users_quote_documents_case_idx on public.users_quote_documents (case_id, uploaded_at);

create table public.users_quote_bank_versions (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.users_quote_cases(id) on delete restrict,
  version integer not null check (version > 0),
  confirmation_digest text not null check (confirmation_digest ~ '^[0-9a-f]{64}$'),
  object_key text not null unique,
  expires_at timestamptz not null,
  attempts smallint not null default 0 check (attempts between 0 and 5),
  issued_by uuid references auth.users(id) on delete set null,
  issued_at timestamptz not null default now(),
  confirmed_by uuid references auth.users(id) on delete set null,
  confirmed_at timestamptz,
  unique (case_id, version)
);

alter table public.users_quote_cases enable row level security;
alter table public.users_quote_versions enable row level security;
alter table public.users_quote_access enable row level security;
alter table public.users_quote_documents enable row level security;
alter table public.users_quote_bank_versions enable row level security;

revoke all on public.users_quote_cases, public.users_quote_versions, public.users_quote_access,
  public.users_quote_documents, public.users_quote_bank_versions from public, anon, authenticated;
grant select, insert, update on public.users_quote_cases, public.users_quote_versions, public.users_quote_access,
  public.users_quote_documents, public.users_quote_bank_versions to service_role;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('users-quote-private', 'users-quote-private', false, 4000000, array['application/pdf','application/xml']);

-- Guard this bucket even if a broader authenticated or public storage policy exists.
create policy users_quote_bucket_server_only on storage.objects
as restrictive for all to public
using (bucket_id <> 'users-quote-private' or (select current_user) = 'service_role')
with check (bucket_id <> 'users-quote-private' or (select current_user) = 'service_role');

create function public.users_quote_open(
  p_case uuid, p_user uuid, p_actor text
) returns boolean
language sql stable set search_path = ''
as $$
  select exists (
    select 1 from public.users_quote_access as access
    where access.case_id = p_case and access.user_id = p_user
      and access.email = lower(p_actor) and access.revoked_at is null
  );
$$;

create function public.users_quote_publish(
  p_case uuid, p_staff uuid, p_title text, p_scope text, p_terms text,
  p_subtotal numeric, p_tax numeric, p_valid_until date
) returns uuid
language plpgsql set search_path = ''
as $$
declare
  quote_case public.users_quote_cases;
  source public.crm_quotes;
  company_name text;
  result uuid;
begin
  select * into strict quote_case from public.users_quote_cases where id = p_case for update;
  if quote_case.closed_at is not null or p_valid_until < (now() at time zone 'America/Mexico_City')::date then
    raise exception 'invalid quote validity or case closed';
  end if;
  select * into strict source from public.crm_quotes where id = quote_case.crm_quote_id;
  select name into strict company_name from public.crm_companies where id = source.company_id;
  insert into public.users_quote_versions
    (case_id, version, reference, title, customer, scope, terms, currency, subtotal, tax, valid_until, published_by)
  select p_case, coalesce(max(version), 0) + 1, source.reference, p_title, company_name, p_scope, p_terms,
    source.currency, p_subtotal, p_tax, p_valid_until, p_staff
  from public.users_quote_versions where case_id = p_case
  returning id into result;
  return result;
end;
$$;

create function public.users_quote_revoke_version(p_case uuid, p_version uuid, p_staff uuid)
returns void
language plpgsql set search_path = ''
as $$
declare
  deadline timestamptz;
begin
  select closed_at into strict deadline from public.users_quote_cases where id = p_case for update;
  if deadline is not null then raise exception 'case closed'; end if;
  update public.users_quote_versions set revoked_at = now(), revoked_by = p_staff
    where case_id = p_case and id = p_version and revoked_at is null;
end;
$$;

create function public.users_quote_add_document(
  p_case uuid, p_staff uuid, p_kind text, p_title text, p_object text, p_type text, p_size integer
) returns uuid
language plpgsql set search_path = ''
as $$
declare
  deadline timestamptz;
  result uuid;
begin
  select closed_at into strict deadline from public.users_quote_cases where id = p_case for update;
  if deadline is not null or (select count(*) from public.users_quote_documents where case_id = p_case) >= 20
    or (select coalesce(sum(bytes), 0) from public.users_quote_documents where case_id = p_case) + p_size > 20000000 then
    raise exception 'document limit or case closed';
  end if;
  insert into public.users_quote_documents (case_id, uploaded_by, kind, title, object_key, content_type, bytes)
  values (p_case, p_staff, p_kind, p_title, p_object, p_type, p_size)
  returning id into result;
  return result;
end;
$$;

create function public.users_quote_issue_bank(
  p_case uuid, p_staff uuid, p_object text, p_digest text
) returns integer
language plpgsql set search_path = ''
as $$
declare
  deadline timestamptz;
  result integer;
begin
  select closed_at into strict deadline from public.users_quote_cases where id = p_case for update;
  if deadline is not null then raise exception 'case closed'; end if;
  insert into public.users_quote_bank_versions
    (case_id, version, confirmation_digest, object_key, expires_at, issued_by)
  select p_case, coalesce(max(version), 0) + 1, p_digest, p_object, now() + interval '48 hours', p_staff
  from public.users_quote_bank_versions where case_id = p_case
  returning version into result;
  return result;
end;
$$;

create function public.users_quote_confirm_bank(
  p_case uuid, p_user uuid, p_email text, p_code text
) returns boolean
language plpgsql set search_path = ''
as $$
declare
  bank public.users_quote_bank_versions;
  deadline timestamptz;
begin
  select closed_at into strict deadline from public.users_quote_cases where id = p_case for update;
  if deadline is not null or not coalesce((
    select revoked_at is null and valid_until >= (now() at time zone 'America/Mexico_City')::date
    from public.users_quote_versions where case_id = p_case order by version desc limit 1
  ), false) or not exists (
    select 1 from public.users_quote_access where case_id = p_case and user_id = p_user
      and email = lower(p_email) and revoked_at is null for share
  ) then return false; end if;
  select * into bank from public.users_quote_bank_versions
    where case_id = p_case order by version desc limit 1 for update;
  if not found or bank.confirmed_at is not null or bank.attempts >= 5 or bank.expires_at <= now() then
    return false;
  end if;
  if bank.confirmation_digest <> encode(sha256(convert_to(p_code, 'UTF8')), 'hex') then
    update public.users_quote_bank_versions set attempts = attempts + 1 where id = bank.id;
    return false;
  end if;
  update public.users_quote_bank_versions set confirmed_at = now(), confirmed_by = p_user where id = bank.id;
  return true;
end;
$$;

create function public.users_quote_close(p_case uuid) returns boolean
language plpgsql set search_path = ''
as $$
declare
  deadline timestamptz;
  current_revoked timestamptz;
  bank_confirmed timestamptz;
begin
  select closed_at into strict deadline from public.users_quote_cases where id = p_case for update;
  if deadline is not null then return true; end if;
  select revoked_at into current_revoked from public.users_quote_versions
    where case_id = p_case order by version desc limit 1 for share;
  if not found or current_revoked is not null then return false; end if;
  select confirmed_at into bank_confirmed from public.users_quote_bank_versions
    where case_id = p_case order by version desc limit 1;
  if found and bank_confirmed is null then return false; end if;
  update public.users_quote_cases set closed_at = now() where id = p_case;
  return true;
end;
$$;

-- All writes and private reads go through the server with the existing staff or client identity.
revoke all on function
  public.users_quote_open(uuid,uuid,text),
  public.users_quote_publish(uuid,uuid,text,text,text,numeric,numeric,date),
  public.users_quote_revoke_version(uuid,uuid,uuid),
  public.users_quote_add_document(uuid,uuid,text,text,text,text,integer),
  public.users_quote_issue_bank(uuid,uuid,text,text), public.users_quote_confirm_bank(uuid,uuid,text,text),
  public.users_quote_close(uuid) from public, anon, authenticated;
grant execute on function
  public.users_quote_open(uuid,uuid,text),
  public.users_quote_publish(uuid,uuid,text,text,text,numeric,numeric,date),
  public.users_quote_revoke_version(uuid,uuid,uuid),
  public.users_quote_add_document(uuid,uuid,text,text,text,text,integer),
  public.users_quote_issue_bank(uuid,uuid,text,text), public.users_quote_confirm_bank(uuid,uuid,text,text),
  public.users_quote_close(uuid) to service_role;

commit;
