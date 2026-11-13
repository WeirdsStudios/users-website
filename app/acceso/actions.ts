"use server"

import { redirect } from "next/navigation"
import { RECOVERY_GENERIC_MESSAGE, recoveryRedirectUrl } from "@/lib/auth-recovery"
import { getSiteUrl } from "@/lib/site-url"
import { createSupabaseServerClient } from "@/lib/supabase/server"

export type AccessActionState = { message?: string }

function safeDestination(value: FormDataEntryValue | null): "/cuenta" | "/admin" {
  return value === "/admin" || value === "/crm" ? "/admin" : "/cuenta"
}

export async function signIn(
  _state: AccessActionState,
  formData: FormData
): Promise<AccessActionState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase()
  const password = String(formData.get("password") ?? "")
  const next = safeDestination(formData.get("next"))
  if (!email || !password) return { message: "Escribe tu correo y contraseña." }

  const supabase = await createSupabaseServerClient()
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) return { message: "No pudimos validar esos datos de acceso." }
  redirect(next)
}

export async function signOut() {
  const supabase = await createSupabaseServerClient()
  await supabase.auth.signOut()
  redirect("/acceso")
}

export type RecoveryActionState = { message?: string; sent?: boolean }

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

/**
 * Solicita el correo de recuperación. La respuesta es la misma exista o no la
 * cuenta, y los errores de Supabase no llegan a la persona: solo un código al
 * log, sin el correo.
 */
export async function requestPasswordReset(
  _state: RecoveryActionState,
  formData: FormData
): Promise<RecoveryActionState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase().slice(0, 254)
  if (!EMAIL_RE.test(email)) return { message: "Escribe un correo válido." }

  try {
    const supabase = await createSupabaseServerClient()
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: recoveryRedirectUrl(getSiteUrl()),
    })
    if (error) console.error("[acceso] recuperación:", error.status ?? error.code ?? "error")
  } catch (err) {
    console.error("[acceso] recuperación excepción:", err instanceof Error ? err.name : "error")
  }
  return { sent: true, message: RECOVERY_GENERIC_MESSAGE }
}
