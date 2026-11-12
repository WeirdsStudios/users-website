import "server-only"

import { siteConfig } from "@/lib/site-config"
import type { LeadInput } from "./types"

/**
 * Aviso por correo de un lead nuevo, vía Resend (fetch directo, sin SDK).
 *
 * DESTINO: prospectos → canal comercial. `NOTIFICATION_EMAIL` debe valer
 * `hola@users.mx` en producción; si no está definida se usa
 * `siteConfig.contact.email`. Soporte de clientes (`soporte@users.mx`) nunca
 * pasa por aquí.
 *
 * Resend sigue requiriendo RESEND_API_KEY y RESEND_FROM. Sin ellas no se envía
 * y se devuelve el motivo; jamás se lanza una excepción: el lead ya está
 * guardado y un correo caído no debe perderlo.
 */

const ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
}

export function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ESCAPES[ch])
}

/** Una sola línea, sin saltos que permitan inyectar cabeceras. */
function oneLine(value: unknown, max = 100): string {
  return String(value ?? "").replace(/[\r\n\t]+/g, " ").trim().slice(0, max)
}

const SOURCE_LABEL: Record<string, string> = {
  motor_analisis: "Motor de Análisis",
  contacto: "Formulario de contacto",
  formulario_comercial: "Formulario comercial",
}

/** Destinatarios comerciales. Acepta varios separados por coma. */
export function resolveLeadRecipients(
  env: string | undefined = process.env.NOTIFICATION_EMAIL
): string[] {
  const list = (env ?? "").split(",").map((e) => e.trim()).filter(Boolean)
  return list.length ? list : [siteConfig.contact.email]
}

export interface LeadEmail {
  to: string[]
  reply_to: string
  subject: string
  html: string
  text: string
}

export function buildLeadEmail(lead: LeadInput, ref: string): LeadEmail {
  const d = lead.diagnosis ?? {}
  const negocio = lead.business?.name ?? "—"
  const giro = lead.business?.industry ?? "—"
  const categoria = d.producto && d.categoria ? `${d.categoria} (${d.producto})` : (d.categoria ?? "—")
  const origen = SOURCE_LABEL[lead.source] ?? lead.source

  const rows: [string, string][] = [
    ["Origen", origen],
    ["Prioridad", d.prioridad ?? "—"],
    ["Recomendación", categoria],
    ["Nivel propuesto", d.oferta ?? "—"],
  ]
  const contact: [string, string][] = [
    ["Nombre", lead.contact.name],
    ["Correo", lead.contact.email],
    ["WhatsApp", lead.contact.whatsapp],
  ]

  const html = `
    <h2>Lead nuevo — ${escapeHtml(ref)}</h2>
    <p><strong>${escapeHtml(negocio)}</strong> · ${escapeHtml(giro)}</p>
    ${d.titular ? `<p>${escapeHtml(d.titular)}</p>` : ""}
    <ul>${rows.map(([k, v]) => `<li>${k}: ${escapeHtml(v)}</li>`).join("")}</ul>
    <h3>Contacto</h3>
    <ul>${contact.map(([k, v]) => `<li>${k}: ${escapeHtml(v)}</li>`).join("")}</ul>
  `
  const text = [
    `Lead nuevo — ${ref}`,
    `${negocio} · ${giro}`,
    ...(d.titular ? [d.titular] : []),
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Contacto",
    ...contact.map(([k, v]) => `${k}: ${v}`),
  ].join("\n")

  return {
    to: resolveLeadRecipients(),
    reply_to: lead.contact.email,
    subject: oneLine(`Lead ${ref} — ${negocio}`),
    html,
    text,
  }
}

/** `null` = enviado. Cadena = motivo del fallo, sin datos del prospecto. */
export async function sendLeadEmail(lead: LeadInput, ref: string): Promise<string | null> {
  const key = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM
  if (!key || !from) return "Resend no configurado"

  const email = buildLeadEmail(lead, ref)
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, ...email }),
    })
    return res.ok ? null : `Resend HTTP ${res.status}`
  } catch (err) {
    // Solo el tipo de error: el mensaje podría arrastrar la URL o cabeceras.
    return `Resend no alcanzable (${err instanceof Error ? err.name : "error"})`
  }
}
