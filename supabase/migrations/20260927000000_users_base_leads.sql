-- USERS · baseline reproducible: bandeja de leads (analisis_negocio) + set_updated_at().
--
-- Antes de esta migración ambos objetos solo existían en supabase/schema.sql
-- (script manual del SQL Editor), por lo que las migraciones posteriores no
-- podían aplicarse sobre una base vacía. Este archivo los versiona.
--
-- Es idempotente respecto a un proyecto donde schema.sql ya se corrió
-- (create ... if not exists), pero NO relaja nada: endurece el acceso.
-- No recrea `sesiones_agendadas` (Cal.com, sin uso en el código).

-- ─── updated_at ──────────────────────────────────────────────────────────────
-- search_path fijo: la función no depende de objetos resolubles por el llamador.
create or replace function set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

revoke all on function set_updated_at() from public, anon, authenticated;

-- ─── Bandeja de leads ────────────────────────────────────────────────────────
create table if not exists analisis_negocio (
  id              uuid        default gen_random_uuid() primary key,
  created_at      timestamptz default now(),
  updated_at      timestamptz default now(),
  status          text        default 'en_progreso'
                  check (status in ('en_progreso', 'completado', 'abandonado')),

  -- V1 (históricas; se conservan por los leads antiguos)
  nombre_negocio       text,
  giro                 text,
  anos_operando        text,
  empleados            text,
  ubicaciones          text,
  rango_ingresos       text,
  clientes_mes         text,
  ticket_promedio      text,
  area_servicio        text,
  tiene_sitio_web      text,
  adquisicion_clientes text,
  identidad_visual     text,
  problema_urgente     text,
  funcionalidades      text[],
  urgencia             text,
  rango_presupuesto    text,

  -- Contacto
  nombre_contacto  text,
  email            text,
  whatsapp         text,

  -- Resultado del tabulador V1
  presupuesto_min  integer,
  presupuesto_max  integer,
  breakdown        jsonb,
  recomendacion    text,
  semanas_entrega  integer,

  -- Motor V2: cuestionario sin contacto, diagnóstico mostrado y referencia
  respuestas   jsonb,
  diagnostico  jsonb,
  referencia   text
);

create index if not exists analisis_negocio_referencia_idx
  on analisis_negocio (referencia);

drop trigger if exists analisis_updated_at on analisis_negocio;
create trigger analisis_updated_at
before update on analisis_negocio
for each row execute function set_updated_at();

comment on table analisis_negocio is
  'Leads del Motor de Análisis. Prospectos no convertidos: conservar 12 meses desde la última interacción significativa, después eliminar o anonimizar. Clientes: conservar según obligación contractual o fiscal aplicable.';

-- ─── Acceso: solo servidor ───────────────────────────────────────────────────
-- Contiene PII (nombre, correo, WhatsApp). Toda lectura/escritura pasa por
-- service_role desde el servidor (lib/leads/ingest.ts, /crm). RLS activo sin
-- policies + revoke explícito: ni anon ni authenticated llegan a la tabla.
alter table analisis_negocio enable row level security;

revoke all on table analisis_negocio from public, anon, authenticated;
grant all on table analisis_negocio to service_role;
