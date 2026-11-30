import { NextRequest, NextResponse } from "next/server"
import { rateLimited, tooManyRequests, readJsonBody, sanitizeText } from "@/lib/api-guard"
import { createAdminClient } from "@/lib/supabase-admin"

/**
 * Solicitud de contacto desde /contacto (Fase 7, D11).
 *
 * Es el camino corto para quien ya sabe qué quiere: nombre, cómo responderle y
 * qué necesita, sin pasar por el Diagnóstico. Entra al mismo lugar que los
 * leads del Motor (`analisis_negocio`, estado «completado») para que aparezca
 * en el CRM sin tocar el esquema; se distingue por `diagnostico.tipo =
 * "solicitud"` y por la referencia, que empieza con «CT-».
 *
 * Un campo trampa (`website`) descarta a los bots sin avisarles. El correo se
 * arma con el texto ESCAPADO: lo que escribe un visitante nunca llega como HTML
 * a la bandeja del equipo.
 */

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

async function notificar(d: {
  ref: string
  nombre: string
  email: string | null
  whatsapp: string | null
  negocio: string | null
  mensaje: string
  desde: string | null
}): Promise<string | null> {
  const key = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM
  const to = process.env.NOTIFICATION_EMAIL
  if (!key || !from || !to) return "Resend no configurado"

  const html = `
    <h2>Solicitud de contacto — ${esc(d.ref)}</h2>
    <p><strong>${esc(d.nombre)}</strong>${d.negocio ? ` · ${esc(d.negocio)}` : ""}</p>
    <p style="white-space:pre-wrap">${esc(d.mensaje)}</p>
    <ul>
      <li>Llegó desde: ${esc(d.desde ?? "—")}</li>
      <li>WhatsApp: ${esc(d.whatsapp ?? "—")}</li>
      <li>Correo: ${esc(d.email ?? "—")}</li>
    </ul>
  `
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        subject: `Solicitud ${d.ref} — ${d.nombre}`,
        html,
        ...(d.email ? { reply_to: d.email } : {}),
      }),
    })
    return res.ok ? null : `HTTP ${res.status}`
  } catch (err) {
    return String(err)
  }
}

export async function POST(req: NextRequest) {
  if (rateLimited(req)) return tooManyRequests()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- se valida campo por campo abajo
  const body = await readJsonBody<Record<string, any>>(req)
  if (!body) return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 })

  // Campo trampa: una persona no lo ve ni lo llena. Respuesta idéntica a la de
  // un envío real, para no enseñarle al bot qué lo delató.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true, ref: "CT-OK" })
  }

  const nombre = sanitizeText(body.nombre, 80)
  const email = sanitizeText(body.email, 120)
  const whatsapp = sanitizeText(body.whatsapp, 30)
  const negocio = sanitizeText(body.negocio, 120)
  const mensaje = sanitizeText(body.mensaje, 800)
  // Solo una ruta interna corta: de qué página venía, nunca una URL externa.
  const desdeRaw = sanitizeText(body.desde, 80)
  const desde = desdeRaw && /^\/[a-z0-9/_-]*$/i.test(desdeRaw) ? desdeRaw : null

  if (!nombre || !mensaje) {
    return NextResponse.json({ error: "Faltan tu nombre y lo que necesitas" }, { status: 400 })
  }
  if (!email && !whatsapp) {
    return NextResponse.json({ error: "Déjanos un WhatsApp o un correo para responderte" }, { status: 400 })
  }
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: "Correo inválido" }, { status: 400 })
  }

  const ref = `CT-${Math.random().toString(36).slice(2, 7).toUpperCase()}`

  let dbError = false
  try {
    const { error } = await createAdminClient()
      .from("analisis_negocio")
      .insert({
        status: "completado",
        nombre_negocio: negocio,
        respuestas: { mensaje },
        diagnostico: { ref, tipo: "solicitud", desde },
        referencia: ref,
        nombre_contacto: nombre,
        email,
        whatsapp,
      })
    if (error) {
      console.error("[contacto] Supabase:", error)
      dbError = true
    }
  } catch (err) {
    console.error("[contacto] Supabase excepción:", err)
    dbError = true
  }

  const emailError = await notificar({ ref, nombre, email, whatsapp, negocio, mensaje, desde })
  if (emailError) console.error("[contacto] Email:", emailError)

  // Solo es un fallo si se perdieron los dos caminos.
  if (dbError && emailError) {
    return NextResponse.json({ error: "No se pudo registrar" }, { status: 500 })
  }
  return NextResponse.json({ ok: true, ref })
}
