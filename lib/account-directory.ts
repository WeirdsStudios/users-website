import "server-only"

import type { User } from "@supabase/supabase-js"
import { createAdminClient } from "@/lib/supabase-admin"

export async function findAuthUserByEmail(email: string): Promise<User | null> {
  const supabase = createAdminClient()
  for (let page = 1; page <= 20; page += 1) {
    const { data, error } = await supabase.auth.admin.listUsers({ page, perPage: 1000 })
    if (error) throw new Error("No se pudo comprobar el usuario en Supabase Auth.")
    const match = data.users.find((user) => user.email?.toLowerCase() === email)
    if (match) return match
    if (data.users.length < 1000) return null
  }
  throw new Error("No se pudo completar la búsqueda del usuario.")
}
