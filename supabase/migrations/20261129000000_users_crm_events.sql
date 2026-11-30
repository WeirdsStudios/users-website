-- Eventos de cierre del CRM (Fase 8).
--
-- Una fila cada vez que una oportunidad avanza a una etapa que importa para
-- medir qué canal trae negocio: calificada, propuesta enviada, ganada o
-- perdida. Sirve para cruzar «de dónde llegó» con «qué se cerró» sin esperar a
-- tener píxeles (que quedan pendientes de la revisión del aviso de privacidad).
--
-- Solo se escribe desde el servidor con service_role; ningún usuario normal
-- tiene acceso, igual que el resto de las tablas del CRM.

create table if not exists crm_events (
  id uuid primary key default gen_random_uuid(),
  event text not null
    check (event in ('lead_qualified', 'proposal_sent', 'deal_closed', 'deal_lost')),
  opportunity_id uuid references crm_opportunities(id) on delete set null,
  company_id uuid references crm_companies(id) on delete set null,
  quote_id uuid references crm_quotes(id) on delete set null,
  amount numeric(12, 2) check (amount is null or amount >= 0),
  currency char(3),
  occurred_at timestamptz not null default now(),
  created_by uuid references auth.users(id) on delete set null
);

create index if not exists crm_events_event_idx on crm_events(event, occurred_at desc);
create index if not exists crm_events_opportunity_idx on crm_events(opportunity_id, occurred_at desc);

alter table crm_events enable row level security;
revoke all on crm_events from anon, authenticated;
grant all on crm_events to service_role;
