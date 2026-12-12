"use server"

import { revalidatePath } from "next/cache"
import { requireStaffIdentity } from "@/lib/account-auth"
import { createAdminClient } from "@/lib/supabase-admin"
import { defaultCategories, horizons } from "@/lib/workspace/agenda"

export async function saveAgendaSettings(form: FormData) {
  const staff = await requireStaffIdentity()
  const horizon = Number(form.get("horizon"))
  const categories = defaultCategories.filter((key) => form.getAll("categories").includes(key))
  if (!horizons.includes(horizon)) throw new Error("Elige un periodo válido.")
  const { error } = await createAdminClient().from("users_agenda_preferences").upsert({
    user_id: staff.userId, horizon, categories, daily_digest: form.get("daily") === "on",
  }, { onConflict: "user_id" })
  if (error) throw new Error("No se guardó la configuración de la agenda.")
  revalidatePath("/admin/agenda")
}
