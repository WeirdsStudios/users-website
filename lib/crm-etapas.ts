/** Eventos de cierre del CRM: tipos y mapa de etapas (sin dependencias de servidor). */

export type EventoCrm = "lead_qualified" | "proposal_sent" | "deal_closed" | "deal_lost"

/** Etapa de oportunidad → evento. Las demás etapas no generan evento. */
export const EVENTO_POR_ETAPA: Record<string, EventoCrm | undefined> = {
  qualified: "lead_qualified",
  proposal: "proposal_sent",
  won: "deal_closed",
  lost: "deal_lost",
}
