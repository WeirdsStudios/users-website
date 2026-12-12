begin;
set local lock_timeout = '5s';

create table public.users_workspace_push_devices (
  endpoint text primary key check (length(endpoint) between 15 and 2048),
  user_id uuid not null references auth.users(id) on delete cascade,
  email text not null check (length(email) between 1 and 254),
  audience text not null check (audience in ('staff','client')),
  public_key text not null check (length(public_key) = 87),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index users_workspace_devices_by_user on public.users_workspace_push_devices(user_id, audience);
create index users_workspace_devices_by_audience on public.users_workspace_push_devices(audience, created_at);

create table public.users_workspace_notices (
  id uuid primary key default gen_random_uuid(),
  dedupe_key text not null unique check (length(dedupe_key) between 3 and 180),
  audience text not null check (audience in ('staff', 'client')),
  organization_id uuid references public.organizations(id) on delete cascade,
  title text not null check (length(title) between 1 and 160),
  detail text not null check (length(detail) <= 320),
  href text not null check (length(href) <= 400 and (href like '/admin/%' or href like '/cuenta/%')),
  created_at timestamptz not null default now(),
  push_claimed_at timestamptz,
  push_sent_at timestamptz,
  check ((audience = 'staff' and organization_id is null) or (audience = 'client' and organization_id is not null))
);

create index users_workspace_notices_scope on public.users_workspace_notices(audience, organization_id, created_at desc);

create table public.users_workspace_notice_reads (
  user_id uuid not null references auth.users(id) on delete cascade,
  notice_id uuid not null references public.users_workspace_notices(id) on delete cascade,
  read_at timestamptz not null default now(),
  primary key (user_id, notice_id)
);

alter table public.users_workspace_push_devices enable row level security;
alter table public.users_workspace_notices enable row level security;
alter table public.users_workspace_notice_reads enable row level security;

revoke all on public.users_workspace_push_devices, public.users_workspace_notices,
  public.users_workspace_notice_reads from public, anon, authenticated;
grant select, insert, update, delete on public.users_workspace_push_devices to service_role;
grant select, insert, update on public.users_workspace_notices to service_role;
grant select, insert, update on public.users_workspace_notice_reads to service_role;

commit;
