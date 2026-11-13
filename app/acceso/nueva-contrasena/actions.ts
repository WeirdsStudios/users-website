"use server"

import { redirect } from "next/navigation"
import { getAccountIdentity, isStaffEmail } from "@/lib/account-auth"
import { postRecoveryDestination } from "@/lib/auth-recovery"
import { validateNewPassword } from "@/lib/password-policy"
import { createSupabaseServerClient } from "@/lib/supabase/server"

export type NewPasswordState = { message?: string }

/**
 * Guarda la contraseña nueva tras una recuperación.
 *
 * A propósito NO llama a `activate_own_organization_memberships` ni redirige
 * a /cuenta/configurar: recuperar una contraseña no es un onboarding.
 */
export async function finishPasswordRecovery(
  _state: NewPasswordState,
  formData: FormData
): Promise<NewPasswordState> {
  const identity = await getAccountIdentity()
  if (!identity) redirect("/acceso?error=enlace-invalido")

  const password = String(formData.get("password") ?? "")
  const confirmation = String(formData.get("confirmation") ?? "")
  const invalid = validateNewPassword(password, confirmation)
  if (invalid) return { message: invalid }

  const supabase = await createSupabaseServerClient()
  const { error } = await supabase.auth.updateUser({ password })
  if (error) {
    console.error("[acceso] nueva contraseña:", error.status ?? error.code ?? "error")
    return { message: "No pudimos guardar tu contraseña. Solicita un enlace nuevo e inténtalo de nuevo." }
  }

  redirect(postRecoveryDestination(isStaffEmail(identity.email)))
}
