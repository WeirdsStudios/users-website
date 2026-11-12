import { sanitizeText } from "@/lib/api-guard"
import type { LeadContact } from "./types"

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

export type ContactParse =
  | { ok: true; contact: LeadContact }
  | { ok: false; error: string }

/** Valida el contacto que llega del cliente. Mismos mensajes que el Motor. */
export function parseLeadContact(raw: unknown): ContactParse {
  const c = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {}
  const name = sanitizeText(c.name, 80)
  const email = sanitizeText(c.email, 120)
  const whatsapp = sanitizeText(c.whatsapp, 30)

  if (!name || !email || !whatsapp) return { ok: false, error: "Faltan datos de contacto" }
  if (!EMAIL_RE.test(email)) return { ok: false, error: "Correo inválido" }
  return { ok: true, contact: { name, email, whatsapp } }
}
