/**
 * Reglas puras del flujo de recuperación de contraseña. Sin acceso a red ni a
 * Supabase para poder probarlas (scripts/access-qa.mts).
 *
 *   /acceso/recuperar → resetPasswordForEmail → correo de Supabase
 *   → /auth/confirm?token_hash&type=recovery → /acceso/nueva-contrasena
 *   → updateUser({ password }) → /admin (staff) | /cuenta (cliente)
 *
 * La recuperación NUNCA pasa por /cuenta/configurar: esa pantalla activa
 * membresías pendientes y repite el onboarding de invitación.
 */

export const RECOVERY_PATH = "/acceso/nueva-contrasena"
export const INVITE_DEFAULT_PATH = "/cuenta/configurar"

/** Misma respuesta exista o no la cuenta: no se revela qué correos están registrados. */
export const RECOVERY_GENERIC_MESSAGE =
  "Si existe una cuenta asociada a ese correo, recibirás un enlace para restablecer tu contraseña."

/**
 * URL de retorno enviada a Supabase. Sin query string a propósito: la lista de
 * URLs permitidas de Supabase debe contener exactamente esta, y una variante
 * con `?next=` podría no coincidir. El destino de la recuperación lo fija el
 * servidor, no la URL.
 */
export function recoveryRedirectUrl(siteUrl: string): string {
  return `${siteUrl.replace(/\/$/, "")}/auth/confirm`
}

function safeNext(value: string | null): string {
  return value?.startsWith("/") && !value.startsWith("//") && !value.startsWith("/\\")
    ? value
    : INVITE_DEFAULT_PATH
}

/** Adónde manda /auth/confirm tras verificar el token. */
export function resolveConfirmDestination(type: string | null, next: string | null): string {
  if (type === "recovery") return RECOVERY_PATH // ignora `next`: no se puede desviar
  return safeNext(next)
}

/** Después de guardar la nueva contraseña. */
export function postRecoveryDestination(isStaff: boolean): "/admin" | "/cuenta" {
  return isStaff ? "/admin" : "/cuenta"
}
