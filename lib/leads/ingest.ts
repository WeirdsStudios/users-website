import "server-only"

import { createAdminClient } from "@/lib/supabase-admin"
import { sendLeadEmail } from "./email"
import type { LeadInput, LeadResult, LeadRow } from "./types"

/**
 * Ingesta única de leads comerciales.
 *
 *   lead → analisis_negocio (CRM, fuente de verdad) → email comercial
 *
 * No crea crm_companies / crm_contacts / crm_opportunities: la conversión
 * lead → cliente de /crm sigue siendo la frontera. WhatsApp automático es
 * trabajo posterior; aquí no hay proveedor.
 *
 * Garantías:
 *  - la persistencia es obligatoria: sin ella el envío NO es exitoso;
 *  - la notificación se intenta solo después de persistir; si la base falla
 *    no se notifica (un correo no sustituye al CRM y evita avisos duplicados
 *    cuando la persona reintenta);
 *  - un fallo de correo nunca deshace un lead ya guardado;
 *  - los logs llevan referencia y motivo, nunca nombre, correo ni teléfono.
 */

export interface LeadDeps {
  /** Devuelve `true` si guardó. */
  persist: (row: LeadRow) => Promise<boolean>
  /** Devuelve `null` si se envió; si no, el motivo. */
  notify: (lead: LeadInput, ref: string) => Promise<string | null>
}

async function persistInSupabase(row: LeadRow): Promise<boolean> {
  try {
    const { error } = await createAdminClient().from("analisis_negocio").insert(row)
    if (error) {
      // El detalle describe columnas y restricciones: solo el código al log.
      console.error(`[leads] Supabase ref=${row.referencia}:`, error.code ?? "error")
      return false
    }
    return true
  } catch (err) {
    console.error(
      `[leads] Supabase excepción ref=${row.referencia}:`,
      err instanceof Error ? err.name : "error"
    )
    return false
  }
}

function newRef(): string {
  return `LD-${crypto.randomUUID().slice(0, 8).toUpperCase()}`
}

export function toLeadRow(lead: LeadInput, ref: string): LeadRow {
  const d = lead.diagnosis ?? {}
  return {
    status: "completado",
    nombre_negocio: lead.business?.name ?? null,
    giro: lead.business?.industry ?? null,
    respuestas: lead.answers ?? {},
    diagnostico: {
      ref,
      prioridad: d.prioridad ?? null,
      categoria: d.categoria ?? null,
      oferta: d.oferta ?? null,
      producto: d.producto ?? null,
      titular: d.titular ?? null,
      // Mismo JSONB: no requiere cambio de esquema.
      origen: lead.source,
    },
    referencia: ref,
    nombre_contacto: lead.contact.name,
    email: lead.contact.email,
    whatsapp: lead.contact.whatsapp,
  }
}

export async function ingestLead(
  lead: LeadInput,
  deps: LeadDeps = { persist: persistInSupabase, notify: sendLeadEmail }
): Promise<LeadResult> {
  const ref = lead.diagnosis?.ref || newRef()

  const persisted = await deps.persist(toLeadRow(lead, ref))
  if (!persisted) return { ref, persisted: false, notified: false }

  let notifyError: string | null
  try {
    notifyError = await deps.notify(lead, ref)
  } catch (err) {
    notifyError = `notificación falló (${err instanceof Error ? err.name : "error"})`
  }
  if (notifyError) console.error(`[leads] Email ref=${ref}: ${notifyError}`)

  return { ref, persisted, notified: !notifyError }
}
