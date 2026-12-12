"use server"

import { revalidatePath } from "next/cache"
import { requireQuoteCustomer } from "@/lib/expedientes/server"
import { EXPEDIENTES, EXPEDIENTES_ADMIN, isUuid } from "@/lib/expedientes/shared"
import { createAdminClient } from "@/lib/supabase-admin"

export async function confirmBankInstructions(id: string, _state: { message?: string }, form: FormData) {
  const identity = await requireQuoteCustomer()
  const code = String(form.get("code") ?? "").toUpperCase().replace(/[\s-]/g, "")
  if (!isUuid(id) || !/^[0-9A-F]{16}$/.test(code)) return { message: "Escribe los 16 caracteres del código recibido." }
  const { data, error } = await createAdminClient().rpc("users_quote_confirm_bank", {
    p_case: id, p_user: identity.userId, p_email: identity.email, p_code: code,
  })
  revalidatePath(`${EXPEDIENTES}/${id}`)
  revalidatePath(`${EXPEDIENTES_ADMIN}/${id}`)
  if (error || !data) return { message: "No se pudo confirmar. Revisa el código con tu contacto de USERS." }
  return {}
}
