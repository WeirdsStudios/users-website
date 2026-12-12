"use server"

import { redirect } from "next/navigation"
import { safeAccountDestination } from "./destination"
import { createSupabaseServerClient } from "@/lib/supabase/server"

export type AccessActionState = { message?: string }

export async function signIn(
  _state: AccessActionState,
  formData: FormData
): Promise<AccessActionState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase()
  const password = String(formData.get("password") ?? "")
  const next = safeAccountDestination(formData.get("next"))
  if (!email || !password) return { message: "Escribe tu correo y contraseña." }

  const supabase = await createSupabaseServerClient()
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) return { message: "No pudimos validar esos datos de acceso." }
  redirect(next)
}

export async function signOut() {
  const supabase = await createSupabaseServerClient()
  await supabase.auth.signOut({ scope: "local" })
  redirect("/acceso")
}
