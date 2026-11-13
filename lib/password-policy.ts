/** Política de contraseñas de USERS. Una sola definición para alta y recuperación. */
export const MIN_PASSWORD_LENGTH = 12

/** `null` = válida. Si no, el mensaje que se muestra a la persona. */
export function validateNewPassword(password: string, confirmation: string): string | null {
  if (password.length < MIN_PASSWORD_LENGTH) return `Usa al menos ${MIN_PASSWORD_LENGTH} caracteres.`
  if (password !== confirmation) return "Las contraseñas no coinciden."
  return null
}
