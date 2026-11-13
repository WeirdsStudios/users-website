/**
 * Banco de pruebas de recuperación de acceso (C1.3).
 *
 *   npx tsx scripts/access-qa.mts
 *
 * Sin red ni Supabase: el cliente de Supabase se sustituye por un doble que
 * registra las llamadas. `server-only` también se neutraliza.
 */
import { createRequire } from "node:module"
import { readFileSync } from "node:fs"

type Calls = { reset: { email: string; redirectTo?: string }[]; update: number; rpc: string[] }
const calls: Calls = { reset: [], update: 0, rpc: [] }
const scenario = {
  resetResult: { error: null } as { error: { status?: number; code?: string; message: string } | null },
  resetThrows: false,
  updateError: null as { status?: number; message: string } | null,
  claims: null as { sub: string; email: string } | null,
}

const fakeClient = {
  auth: {
    resetPasswordForEmail: async (email: string, opts?: { redirectTo?: string }) => {
      calls.reset.push({ email, redirectTo: opts?.redirectTo })
      if (scenario.resetThrows) throw new TypeError("network " + email)
      return scenario.resetResult
    },
    updateUser: async () => { calls.update++; return { error: scenario.updateError } },
    getClaims: async () => ({ data: scenario.claims ? { claims: scenario.claims } : null, error: null }),
  },
  rpc: async (name: string) => { calls.rpc.push(name); return { data: 1, error: null } },
}

const nodeModule = createRequire(import.meta.url)("node:module") as {
  _load: (request: string, ...rest: unknown[]) => unknown
}
const realLoad = nodeModule._load
nodeModule._load = function (this: unknown, request: string, ...rest: unknown[]) {
  if (request === "server-only") return {}
  if (/lib\/supabase\/server(\.ts)?$/.test(request)) return { createSupabaseServerClient: async () => fakeClient }
  return realLoad.call(this, request, ...rest)
}

process.env.NEXT_PUBLIC_SITE_URL = "https://www.users.mx"
process.env.USERS_STAFF_EMAILS = "Staff@Example.com, otro@example.com"

const { requestPasswordReset } = await import("@/app/acceso/actions")
const { finishPasswordRecovery } = await import("@/app/acceso/nueva-contrasena/actions")
const R = await import("@/lib/auth-recovery")
const { validateNewPassword } = await import("@/lib/password-policy")

let pass = 0
let fail = 0
function check(name: string, ok: boolean, detail = "") {
  if (ok) { pass++; console.log(`  ok    ${name}`) }
  else { fail++; console.log(`  FAIL  ${name}${detail ? `\n        ${detail}` : ""}`) }
}
const src = (f: string) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8")
const form = (o: Record<string, string>) => { const f = new FormData(); for (const k in o) f.set(k, o[k]); return f }
const reset = () => { calls.reset.length = 0; calls.update = 0; calls.rpc.length = 0 }

/** Ejecuta una acción que termina en redirect() y devuelve el destino. */
async function redirectOf(fn: () => Promise<unknown>): Promise<string | null> {
  try { await fn() } catch (e) {
    const d = (e as { digest?: string }).digest
    if (typeof d === "string" && d.startsWith("NEXT_REDIRECT")) return d.split(";")[2]
    throw e
  }
  return null
}

console.log("Solicitud de recuperación")
{
  const logs: string[] = []
  const quiet = console.error
  console.error = (...a: unknown[]) => { logs.push(a.join(" ")) }

  const s0 = { message: undefined }
  scenario.resetResult = { error: null }
  const exists = await requestPasswordReset(s0, form({ email: "weirdsstudios@gmail.com" }))
  scenario.resetResult = { error: { status: 400, code: "user_not_found", message: "User not found" } }
  const missing = await requestPasswordReset(s0, form({ email: "nadie@example.com" }))
  scenario.resetResult = { error: { status: 429, code: "over_email_send_rate_limit", message: "rate limit" } }
  const limited = await requestPasswordReset(s0, form({ email: "weirdsstudios@gmail.com" }))
  scenario.resetThrows = true
  const thrown = await requestPasswordReset(s0, form({ email: "weirdsstudios@gmail.com" }))
  scenario.resetThrows = false
  console.error = quiet

  check("respuesta genérica idéntica: existe / no existe / límite / excepción",
    JSON.stringify(exists) === JSON.stringify(missing) && JSON.stringify(missing) === JSON.stringify(limited) && JSON.stringify(limited) === JSON.stringify(thrown))
  check("mensaje es el genérico", exists.message === R.RECOVERY_GENERIC_MESSAGE && exists.sent === true)
  check("el mensaje no contiene el correo ni detalles de Supabase", !/weirdsstudios|nadie@|not found|rate/i.test(JSON.stringify([exists, missing, limited, thrown])))
  check("redirectTo exacto sin query: https://www.users.mx/auth/confirm", calls.reset.every((c) => c.redirectTo === "https://www.users.mx/auth/confirm"), JSON.stringify(calls.reset[0]))
  check("los logs no incluyen el correo", !/weirdsstudios|nadie@/.test(logs.join("\n")), logs.join(" | "))
  reset()
  const bad = await requestPasswordReset(s0, form({ email: "no-es-correo" }))
  check("correo mal formado: error de formato, sin llamar a Supabase", !bad.sent && calls.reset.length === 0)
  check("correo se normaliza a minúsculas", (await requestPasswordReset(s0, form({ email: "  Staff@Example.com " })), calls.reset[0]?.email === "staff@example.com"))
}

console.log("Callback /auth/confirm")
check("recovery → /acceso/nueva-contrasena", R.resolveConfirmDestination("recovery", null) === "/acceso/nueva-contrasena")
check("recovery ignora `next` (no se desvía a /cuenta/configurar)", R.resolveConfirmDestination("recovery", "/cuenta/configurar") === "/acceso/nueva-contrasena")
check("recovery ignora `next` externo", R.resolveConfirmDestination("recovery", "//evil.com") === "/acceso/nueva-contrasena")
check("invitación conserva su comportamiento (default)", R.resolveConfirmDestination("invite", null) === "/cuenta/configurar")
check("invitación respeta next interno", R.resolveConfirmDestination("invite", "/cuenta/x") === "/cuenta/x")
check("next externo rechazado", R.resolveConfirmDestination("invite", "//evil.com") === "/cuenta/configurar" && R.resolveConfirmDestination("invite", "/\\evil.com") === "/cuenta/configurar" && R.resolveConfirmDestination("invite", "https://evil.com") === "/cuenta/configurar")
check("la ruta usa resolveConfirmDestination", src("app/auth/confirm/route.ts").includes("resolveConfirmDestination("))
check("redirect URL sin barra final duplicada", R.recoveryRedirectUrl("https://www.users.mx/") === "https://www.users.mx/auth/confirm")

console.log("Contraseña nueva")
check("11 caracteres rechazados", validateNewPassword("a".repeat(11), "a".repeat(11)) !== null)
check("12 caracteres aceptados", validateNewPassword("a".repeat(12), "a".repeat(12)) === null)
check("no coinciden → rechazada", validateNewPassword("a".repeat(12), "b".repeat(12)) === "Las contraseñas no coinciden.")
check("alta de invitación usa la misma política", src("app/cuenta/configurar/actions.ts").includes("validateNewPassword("))

console.log("Guardar contraseña (staff vs cliente)")
{
  const ok = "x".repeat(12)
  const s0 = {}
  const quiet = console.error; console.error = () => {}

  scenario.claims = { sub: "u1", email: "staff@example.com" }; reset()
  check("staff → /admin", (await redirectOf(() => finishPasswordRecovery(s0, form({ password: ok, confirmation: ok })))) === "/admin" && calls.update === 1)
  check("staff: no activa membresías", calls.rpc.length === 0)

  scenario.claims = { sub: "u2", email: "cliente@example.com" }; reset()
  check("cliente → /cuenta", (await redirectOf(() => finishPasswordRecovery(s0, form({ password: ok, confirmation: ok })))) === "/cuenta" && calls.update === 1)
  check("cliente: no activa membresías ni repite setup", calls.rpc.length === 0)

  reset()
  const short = await finishPasswordRecovery(s0, form({ password: "corta", confirmation: "corta" }))
  check("menos de 12 → mensaje y no se actualiza", !!short.message && calls.update === 0)
  const mismatch = await finishPasswordRecovery(s0, form({ password: ok, confirmation: ok + "z" }))
  check("confirmación distinta → mensaje y no se actualiza", !!mismatch.message && calls.update === 0)

  scenario.updateError = { status: 422, message: "New password should be different from the old password." }
  const upd = await finishPasswordRecovery(s0, form({ password: ok, confirmation: ok }))
  check("error de Supabase no se filtra", !!upd.message && !/different|old password|422/i.test(upd.message), upd.message ?? "")
  scenario.updateError = null

  scenario.claims = null; reset()
  check("sin sesión de recuperación → /acceso?error=enlace-invalido", (await redirectOf(() => finishPasswordRecovery(s0, form({ password: ok, confirmation: ok })))) === "/acceso?error=enlace-invalido" && calls.update === 0)
  console.error = quiet

  // Solo el código: el comentario de la acción menciona la RPC para explicar por qué no se usa.
  const a = src("app/acceso/nueva-contrasena/actions.ts").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "")
  check("la acción de recuperación no llama la RPC de activación", !/rpc\(/.test(a) && !a.includes("activate_own_organization_memberships"))
  check("la acción de recuperación no redirige a /cuenta/configurar", !/redirect\([^)]*configurar/.test(a))
  check("destino post-recuperación: staff/cliente", R.postRecoveryDestination(true) === "/admin" && R.postRecoveryDestination(false) === "/cuenta")
}

console.log("UI")
check("/acceso enlaza a /acceso/recuperar", src("app/acceso/AccessForm.tsx").includes('href="/acceso/recuperar"'))

console.log(`\n${pass} ok, ${fail} fallos`)
process.exit(fail ? 1 : 0)
