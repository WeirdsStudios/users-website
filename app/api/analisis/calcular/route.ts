import { NextRequest, NextResponse } from "next/server"
import { rateLimited, tooManyRequests, readJsonBody, sanitizeText } from "@/lib/api-guard"
import { ingestLead } from "@/lib/leads/ingest"
import { parseLeadContact } from "@/lib/leads/contact"

/**
 * Registro del lead del Motor de Análisis.
 *
 * QUÉ CAMBIÓ
 * Este endpoint calculaba un presupuesto —horas × tarifa, con multiplicadores
 * por urgencia e identidad visual y ±15% de ruido— y lo devolvía como si
 * fuera una cotización. Ninguno de esos números salía de un tabulador real.
 * El diagnóstico ahora se calcula en el navegador y es explicable; aquí solo
 * se guarda el lead y se avisa al equipo (ver lib/leads/).
 *
 * QUÉ SE GUARDA: las respuestas del negocio y el resumen del diagnóstico,
 * porque sirven para retomar la conversación. Nada más.
 */

/** Campos de negocio que aceptamos. Cualquier otra clave se descarta. */
const CAMPOS_NEGOCIO = [
  "businessName", "industry", "size", "revenue", "hasWebsite", "acquisition",
  "closeProcess", "manualWork", "tools", "customerAsks", "priority", "timeline",
] as const

/** Recorta y acota. Nunca se confía en lo que llega del cliente. */
function limpiarRespuestas(raw: unknown): Record<string, string | string[]> {
  if (!raw || typeof raw !== "object") return {}
  const entrada = raw as Record<string, unknown>
  const salida: Record<string, string | string[]> = {}

  for (const campo of CAMPOS_NEGOCIO) {
    const v = entrada[campo]
    if (Array.isArray(v)) {
      const lista = v.filter((x): x is string => typeof x === "string")
        .slice(0, 10).map((x) => x.slice(0, 40))
      if (lista.length) salida[campo] = lista
    } else if (typeof v === "string") {
      const t = v.trim().slice(0, 120)
      if (t) salida[campo] = t
    }
  }
  return salida
}

export async function POST(req: NextRequest) {
  if (rateLimited(req)) return tooManyRequests()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- se valida campo por campo abajo
  const body = await readJsonBody<Record<string, any>>(req)
  if (!body) return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 })

  const respuestas = limpiarRespuestas(body.answers)
  const parsed = parseLeadContact(body.contact)
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 })

  const dx = body.diagnosis ?? {}
  const result = await ingestLead({
    source: "motor_analisis",
    contact: parsed.contact,
    business: {
      name: respuestas.businessName ? String(respuestas.businessName) : null,
      industry: respuestas.industry ? String(respuestas.industry) : null,
    },
    answers: respuestas,
    diagnosis: {
      ref: sanitizeText(dx.ref, 20) ?? "SIN-REF",
      prioridad: sanitizeText(dx.prioridad, 40) ?? "—",
      categoria: sanitizeText(dx.categoria, 40) ?? "—",
      producto: sanitizeText(dx.producto, 20),
      // Nivel comercial recomendado; va en el JSONB del diagnóstico.
      oferta: sanitizeText(dx.oferta, 20),
      titular: sanitizeText(dx.titular, 300) ?? "",
    },
  })

  // El CRM es la fuente de verdad: sin persistencia hay error, aunque un
  // correo hubiera podido salir. Si la base guardó y el correo falló, el
  // lead está seguro y la persona no debe ver un error.
  if (!result.persisted) {
    return NextResponse.json({ error: "No se pudo registrar" }, { status: 500 })
  }
  return NextResponse.json({ ok: true, ref: result.ref })
}
