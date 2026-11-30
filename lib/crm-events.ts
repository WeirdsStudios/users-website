import "server-only"

import { createAdminClient } from "@/lib/supabase-admin"

/**
 * Eventos de cierre del CRM (Fase 8).
 *
 * `lead_qualified`, `proposal_sent`, `deal_closed` (y `deal_lost`, que también
 * dice algo del canal). Se registran cuando el equipo mueve una oportunidad de
 * etapa o marca una cotización como enviada.
 *
 * MEJOR ESFUERZO: si la tabla todavía no existe (la migración
 * `20261129000000_users_crm_events.sql` no se ha corrido) o la base falla, se
 * registra en el log y se sigue. Un evento de medición nunca debe impedir que
 * el equipo actualice una oportunidad.
 */

import { EVENTO_POR_ETAPA, type EventoCrm } from "@/lib/crm-etapas"

export { EVENTO_POR_ETAPA, type EventoCrm }

export async function registrarEventoCrm(
  event: EventoCrm,
  datos: {
    opportunityId?: string | null
    companyId?: string | null
    quoteId?: string | null
    amount?: number | null
    currency?: string | null
    userId?: string | null
  }
): Promise<void> {
  try {
    const { error } = await createAdminClient().from("crm_events").insert({
      event,
      opportunity_id: datos.opportunityId ?? null,
      company_id: datos.companyId ?? null,
      quote_id: datos.quoteId ?? null,
      amount: datos.amount ?? null,
      currency: datos.currency ?? null,
      created_by: datos.userId ?? null,
    })
    if (error) console.error("[crm-events] no se registró", event, error.message)
  } catch (err) {
    console.error("[crm-events] excepción", event, err)
  }
}
