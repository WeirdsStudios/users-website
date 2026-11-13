-- USERS · endurecimiento previo al primer bootstrap de producción (C1.5b).
--
-- 1. crm_create_company_from_organization() es una función de trigger
--    SECURITY DEFINER. Un trigger no necesita que el rol que dispara el INSERT
--    tenga EXECUTE sobre la función, así que se retira el permiso a
--    PUBLIC/anon/authenticated. service_role conserva el suyo.
-- 2. crm_companies.analysis_id representa el lead que originó la empresa (el
--    backfill de crm_v1 ya lo asignaba). La conversión de un lead insertaba la
--    organización, el trigger creaba la crm_company y solo después se enlazaba
--    el lead, así que analysis_id quedaba NULL. Ahora la propia RPC lo completa
--    en la misma transacción, sobre la crm_company existente (no crea otra).

-- ─── 1. Superficie de permisos del trigger ───────────────────────────────────
revoke all on function crm_create_company_from_organization()
from public, anon, authenticated;

-- ─── 2. Conversión de lead: enlaza también la empresa del CRM ────────────────
-- Misma firma, mismas validaciones y mismos grants que en users_core_tenancy.
create or replace function convert_users_lead_to_organization(
  p_analysis_id uuid,
  p_name text,
  p_slug text,
  p_owner_user_id uuid,
  p_owner_status text,
  p_staff_user_id uuid
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  target analisis_negocio%rowtype;
  v_organization_id uuid;
  normalized_name text := trim(p_name);
  base_slug text := lower(trim(p_slug));
  candidate_slug text;
begin
  select * into target
  from analisis_negocio
  where id = p_analysis_id
  for update;

  if not found then raise exception 'analysis not found'; end if;
  if target.organization_id is not null then return target.organization_id; end if;
  if target.status <> 'completado' then raise exception 'analysis is not completed'; end if;
  if normalized_name is null or char_length(normalized_name) not between 1 and 120 then
    raise exception 'organization name is invalid';
  end if;
  if base_slug is null or char_length(base_slug) not between 2 and 70
     or base_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' then
    raise exception 'organization slug is invalid';
  end if;
  if p_owner_status not in ('invited', 'active') then raise exception 'owner status is invalid'; end if;
  if not exists (select 1 from auth.users where id = p_owner_user_id) then
    raise exception 'owner user not found';
  end if;
  if not exists (select 1 from auth.users where id = p_staff_user_id) then
    raise exception 'staff user not found';
  end if;

  candidate_slug := base_slug;
  while exists (select 1 from organizations where slug = candidate_slug) loop
    candidate_slug := base_slug || '-' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 8);
  end loop;

  insert into organizations (name, slug, created_by)
  values (normalized_name, candidate_slug, p_staff_user_id)
  returning id into v_organization_id;

  insert into organization_members (
    organization_id, user_id, role, status, added_by, invited_at, activated_at
  ) values (
    v_organization_id,
    p_owner_user_id,
    'owner',
    p_owner_status,
    p_staff_user_id,
    case when p_owner_status = 'invited' then now() else null end,
    case when p_owner_status = 'active' then now() else null end
  );

  update analisis_negocio
  set organization_id = v_organization_id
  where id = p_analysis_id;

  -- La crm_company ya la creó el trigger de organizations: solo se enlaza el
  -- lead de origen. Si no hubiera empresa (trigger ausente) no se crea otra.
  update crm_companies
  set analysis_id = p_analysis_id
  where organization_id = v_organization_id
    and analysis_id is null;

  return v_organization_id;
end;
$$;

revoke all on function convert_users_lead_to_organization(uuid, text, text, uuid, text, uuid)
from public, anon, authenticated;
grant execute on function convert_users_lead_to_organization(uuid, text, text, uuid, text, uuid)
to service_role;

-- Reparación idempotente de conversiones previas (vacía en una base nueva).
update crm_companies company
set analysis_id = analysis.id
from analisis_negocio analysis
where analysis.organization_id = company.organization_id
  and company.analysis_id is null;
