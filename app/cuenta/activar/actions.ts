"use server"

import { redirect } from "next/navigation"
import { createSupabaseServerClient } from "@/lib/supabase/server"
import { EXPEDIENTES } from "@/lib/expedientes/shared"

export async function acceptInvitation(
  destination: "business" | "dossier",
  _state: { message?: string },
  form: FormData,
): Promise<{ message?: string }> {
  const token = String(form.get("token") ?? "")
  const type = form.get("type")
  if ((type !== "invite" && type !== "recovery") || !/^[A-Za-z0-9_-]{16,256}$/.test(token)) {
    return { message: "Revisa el enlace de acceso o solicita uno nuevo a USERS." }
  }
  const supabase = await createSupabaseServerClient()
  const { error } = await supabase.auth.verifyOtp({ token_hash: token, type })
  if (error) return { message: "El enlace venció o ya se usó. Solicita uno nuevo a USERS." }
  redirect(destination === "dossier" ? `/cuenta/configurar?next=${EXPEDIENTES}` : "/cuenta/configurar")
}
