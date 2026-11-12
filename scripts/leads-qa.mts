/**
 * Banco de pruebas de leads y canales de contacto (C1.1).
 *
 *   npx tsx scripts/leads-qa.mts
 *
 * `server-only` solo lo resuelve Next; aquí se neutraliza para poder importar
 * los módulos del servidor. No usa red ni Supabase: persistencia y envío se
 * inyectan.
 * Es un script de desarrollo; no se importa desde la aplicación.
 */
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import type { LeadInput, LeadRow } from "@/lib/leads/types"

// `server-only` no es resoluble fuera de Next: se sustituye por un módulo vacío.
const nodeModule = createRequire(import.meta.url)("node:module") as {
  _load: (request: string, ...rest: unknown[]) => unknown
}
const realLoad = nodeModule._load
nodeModule._load = function (this: unknown, request: string, ...rest: unknown[]) {
  return request === "server-only" ? {} : realLoad.call(this, request, ...rest)
}

// Imports dinámicos: los módulos de la app son CJS para Node y los nombres
// solo se resuelven en tiempo de ejecución.
const { escapeHtml, buildLeadEmail, resolveLeadRecipients, sendLeadEmail } = await import("@/lib/leads/email")
const { ingestLead, toLeadRow } = await import("@/lib/leads/ingest")
const { parseLeadContact } = await import("@/lib/leads/contact")
const { siteConfig } = await import("@/lib/site-config")
const { getWhatsAppLink, getWhatsAppUrlWithText } = await import("@/lib/whatsapp")

let pass = 0
let fail = 0
function check(name: string, ok: boolean, detail = "") {
  if (ok) { pass++; console.log(`  ok    ${name}`) }
  else { fail++; console.log(`  FAIL  ${name}${detail ? `\n        ${detail}` : ""}`) }
}

const lead: LeadInput = {
  source: "motor_analisis",
  contact: { name: "Ana <b>Pérez</b>", email: "ana@example.com", whatsapp: "5512345678" },
  business: { name: `Tacos "El <script>alert(1)</script>"`, industry: "restaurante" },
  answers: { businessName: "x" },
  diagnosis: { ref: "MA-123", prioridad: "Alta", categoria: "Sitio", producto: null, oferta: "inicio", titular: "A & B <i>" },
}

console.log("Persistencia y degradación")
{
  const rows: LeadRow[] = []
  const quiet = console.error; const logs: string[] = []
  console.error = (...a: unknown[]) => { logs.push(a.join(" ")) }

  const calls: string[] = []
  const matrix = async (db: boolean, mail: boolean) => {
    calls.length = 0
    const r = await ingestLead(lead, {
      persist: async (x) => { calls.push("db"); if (db) rows.push(x); return db },
      notify: async () => { calls.push("email"); return mail ? null : "Resend HTTP 500" },
    })
    return { r, calls: [...calls] }
  }
  // Regla canónica: el CRM (analisis_negocio) es la fuente de verdad.
  const route = (r: { persisted: boolean }) => (r.persisted ? "exito" : "error") // misma condición que /api/analisis/calcular

  let m = await matrix(true, true)
  check("DB ok + email ok → éxito", route(m.r) === "exito" && m.r.notified)
  m = await matrix(true, false)
  check("DB ok + email fail → éxito, lead seguro", route(m.r) === "exito" && m.r.persisted && !m.r.notified && rows.length === 2)
  m = await matrix(false, true)
  check("DB fail + email ok → ERROR", route(m.r) === "error" && !m.r.persisted)
  check("DB fail → no se notifica (persistir primero)", !m.calls.includes("email"), m.calls.join())
  m = await matrix(false, false)
  check("DB fail + email fail → ERROR", route(m.r) === "error")
  m = await matrix(true, true)
  check("orden: persistir antes de notificar", m.calls.join() === "db,email", m.calls.join())
  check("fila va a analisis_negocio con origen y ref", rows[0].diagnostico.origen === "motor_analisis" && rows[0].referencia === "MA-123" && rows[0].status === "completado")

  const r = await ingestLead(lead, { persist: async () => true, notify: async () => { throw new Error("boom") } })
  check("excepción del notificador no pierde el lead", r.persisted && !r.notified)

  const logged = logs.join("\n")
  check("logs sin nombre, correo ni teléfono", !/ana@example|Pérez|5512345678|Tacos/.test(logged), logged)
  console.error = quiet
  check("sin ref entrante se genera una", (await ingestLead({ ...lead, diagnosis: {} }, { persist: async () => true, notify: async () => null })).ref.startsWith("LD-"))
  check("toLeadRow no guarda datos fuera del esquema", Object.keys(toLeadRow(lead, "R")).length === 9)
}

console.log("Correo")
{
  process.env.NOTIFICATION_EMAIL = ""
  const e = buildLeadEmail(lead, "MA-123")
  check("sin NOTIFICATION_EMAIL → hola@users.mx", e.to.length === 1 && e.to[0] === "hola@users.mx")
  check("hola@users.mx es el correo comercial", siteConfig.contact.email === "hola@users.mx")
  check("reply-to es el correo del prospecto", e.reply_to === "ana@example.com")
  check("NOTIFICATION_EMAIL admite varios", resolveLeadRecipients("a@x.mx, b@x.mx").join() === "a@x.mx,b@x.mx")
  check("HTML dinámico escapado", !e.html.includes("<script>") && !e.html.includes("<b>Pérez") && e.html.includes("&lt;script&gt;") && e.html.includes("A &amp; B &lt;i&gt;"))
  check("escapeHtml cubre comillas", escapeHtml(`"'<>&`) === "&quot;&#39;&lt;&gt;&amp;")
  check("asunto en una sola línea", !/[\r\n]/.test(buildLeadEmail({ ...lead, business: { name: "a\r\nBcc: x@y.z" } }, "R").subject))
  check("versión texto presente", e.text.includes("Contacto") && e.text.includes("ana@example.com"))

  delete process.env.RESEND_API_KEY; delete process.env.RESEND_FROM
  check("sin Resend configurado no lanza y reporta", (await sendLeadEmail(lead, "R")) === "Resend no configurado")

  process.env.RESEND_API_KEY = "k"; process.env.RESEND_FROM = "USERS <x@users.mx>"
  const realFetch = globalThis.fetch
  let sent: { to: string[]; reply_to: string } | null = null
  globalThis.fetch = (async (_u: unknown, init: { body: string }) => { sent = JSON.parse(init.body); return new Response("{}", { status: 200 }) }) as typeof fetch
  check("envío OK devuelve null", (await sendLeadEmail(lead, "R")) === null && sent!.to[0] === "hola@users.mx" && sent!.reply_to === "ana@example.com")
  globalThis.fetch = (async () => { throw new TypeError("secret-url-detail") }) as typeof fetch
  const err = await sendLeadEmail(lead, "R")
  check("fallo de red no filtra detalle", !!err && !err.includes("secret-url-detail"), String(err))
  globalThis.fetch = realFetch
}

console.log("Contacto")
check("contacto válido", parseLeadContact({ name: "A", email: "a@b.co", whatsapp: "1" }).ok)
check("correo inválido rechazado", !parseLeadContact({ name: "A", email: "nope", whatsapp: "1" }).ok)
check("faltantes rechazados", !parseLeadContact({ name: "A" }).ok)

console.log("Canales")
check("soporte = soporte@users.mx", siteConfig.contact.supportEmail === "soporte@users.mx")
check("comercial ≠ soporte", (siteConfig.contact.email as string) !== siteConfig.contact.supportEmail)
check("WhatsApp canónico", siteConfig.contact.whatsapp === "5215612934010" && siteConfig.contact.whatsappDisplay === "+52 56 1293 4010")
check("getWhatsAppLink usa el número canónico", getWhatsAppLink("contacto").startsWith("https://wa.me/5215612934010?text="))
check("getWhatsAppUrlWithText codifica y usa el número", getWhatsAppUrlWithText("a b\nñ") === "https://wa.me/5215612934010?text=a%20b%0A%C3%B1")

const src = (f: string) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8")
for (const f of ["app/centro-de-atencion/page.tsx", "app/ayuda/page.tsx", "components/support/SupportChat.tsx", "lib/knowledge-base.ts"]) {
  const s = src(f)
  check(`${f} usa supportEmail`, s.includes("supportEmail") && !/contact\.email\b/.test(s), "")
}
for (const f of ["app/analisis/MotorClient.tsx", "lib/support/escalation.ts"]) {
  check(`${f} no arma wa.me a mano`, !src(f).includes("wa.me"))
}
check("ruta usa solo persisted para el error", /if \(!result\.persisted\)/.test(src("app/api/analisis/calcular/route.ts")) && !/result\.notified/.test(src("app/api/analisis/calcular/route.ts")))
check("invitaciones CRM responden a supportEmail", src("app/crm/actions.ts").includes("reply_to: siteConfig.contact.supportEmail") && !src("app/crm/actions.ts").includes("hola@users.mx\","))
for (const f of ["app/contacto/page.tsx", "components/site/Footer.tsx", "components/sections/FinalCTA.tsx"]) {
  check(`${f} sigue comercial`, src(f).includes("contact.email") && !src(f).includes("supportEmail"))
}

console.log(`\n${pass} ok, ${fail} fallos`)
process.exit(fail ? 1 : 0)
