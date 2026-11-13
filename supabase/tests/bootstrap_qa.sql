-- QA local del bootstrap de USERS (C1.5b). Solo para el stack local; no es una migración.
--
--   npx supabase db reset
--   docker exec -i supabase_db_<project_id> psql -U postgres -v ON_ERROR_STOP=1 \
--     < supabase/tests/bootstrap_qa.sql
--
-- Todo corre en una transacción que termina en ROLLBACK: no deja datos.
-- Cualquier aserción que falle aborta con EXCEPTION.

begin;

do $$
declare
  v_owner  uuid := '00000000-0000-0000-0000-0000000000a1';
  v_staff  uuid := '00000000-0000-0000-0000-0000000000b1';
  v_lead   uuid := '11111111-1111-1111-1111-111111111111';
  v_org    uuid;
  v_n      integer;
  v_a      uuid;
begin
  insert into auth.users (id, email, instance_id, aud, role) values
    (v_owner, 'owner@example.test', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated'),
    (v_staff, 'staff@example.test', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated');
  insert into analisis_negocio (id, status, nombre_negocio, email, referencia)
  values (v_lead, 'completado', 'Negocio QA', 'owner@example.test', 'QA-C');

  -- Conversión lead → organización → crm_company → analysis_id
  set local role service_role;
  v_org := convert_users_lead_to_organization(v_lead, 'Negocio QA', 'negocio-qa', v_owner, 'invited', v_staff);
  reset role;

  select count(*) into v_n from crm_companies where organization_id = v_org;
  if v_n <> 1 then raise exception 'FALLO: se esperaba 1 crm_company, hay %', v_n; end if;

  select analysis_id into v_a from crm_companies where organization_id = v_org;
  if v_a is distinct from v_lead then raise exception 'FALLO: crm_companies.analysis_id = %, esperado %', v_a, v_lead; end if;

  if not exists (select 1 from analisis_negocio where id = v_lead and organization_id = v_org) then
    raise exception 'FALLO: el lead no quedó enlazado a la organización';
  end if;
  if not exists (select 1 from organization_members where organization_id = v_org and user_id = v_owner and status = 'invited') then
    raise exception 'FALLO: falta la membresía invited del propietario';
  end if;

  -- Reintentar la conversión es idempotente: misma org, sin segunda empresa
  set local role service_role;
  if convert_users_lead_to_organization(v_lead, 'Otro', 'otro', v_owner, 'invited', v_staff) <> v_org then
    raise exception 'FALLO: la reconversión no devolvió la misma organización';
  end if;
  reset role;
  select count(*) into v_n from crm_companies;
  if v_n <> 1 then raise exception 'FALLO: reconversión creó otra crm_company (%)', v_n; end if;

  -- Alta directa (sin lead): sigue creando su crm_company, con analysis_id nulo
  insert into organizations (name, slug, created_by) values ('Directo', 'directo', v_staff) returning id into v_org;
  select analysis_id into v_a from crm_companies where organization_id = v_org;
  if not found then raise exception 'FALLO: la alta directa no creó crm_company'; end if;
  if v_a is not null then raise exception 'FALLO: la alta directa no debería tener analysis_id'; end if;

  -- Permisos del trigger function
  if has_function_privilege('anon', 'crm_create_company_from_organization()', 'execute')
     or has_function_privilege('authenticated', 'crm_create_company_from_organization()', 'execute')
     or exists (select 1 from pg_proc where proname = 'crm_create_company_from_organization'
                and exists (select 1 from aclexplode(coalesce(proacl, acldefault('f', proowner))) a where a.grantee = 0)) then
    raise exception 'FALLO: crm_create_company_from_organization conserva EXECUTE para PUBLIC/anon/authenticated';
  end if;

  -- RLS y privilegios de las tablas internas
  if not (select relrowsecurity from pg_class where oid = 'public.analisis_negocio'::regclass) then
    raise exception 'FALLO: analisis_negocio sin RLS';
  end if;
  select count(*) into v_n from information_schema.role_table_grants
  where table_schema = 'public' and grantee in ('anon', 'authenticated')
    and (table_name = 'analisis_negocio' or table_name like 'crm\_%');
  if v_n <> 0 then raise exception 'FALLO: anon/authenticated tienen % grants sobre analisis_negocio/crm_*', v_n; end if;

  raise notice 'bootstrap_qa: todo OK';
end $$;

-- Acceso real de los roles (cada intento debe ser denegado)
do $$
declare t text;
begin
  foreach t in array array['analisis_negocio','crm_companies','crm_contacts','crm_opportunities','crm_projects','crm_tasks','crm_notes','crm_quotes','crm_invoices'] loop
    for r in 1..2 loop
      begin
        execute format('set local role %s', case r when 1 then 'anon' else 'authenticated' end);
        execute format('select 1 from %I limit 1', t);
        reset role;
        raise exception 'FALLO: % puede leer %', case r when 1 then 'anon' else 'authenticated' end, t;
      exception when insufficient_privilege then
        reset role;
      end;
    end loop;
  end loop;
  raise notice 'bootstrap_qa: anon/authenticated bloqueados en analisis_negocio y crm_*';
end $$;

rollback;
