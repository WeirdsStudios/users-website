"use server"

import { revalidatePath } from "next/cache"
import { listAccountOrganizations, requireAccountIdentity } from "@/lib/account-auth"
import { createAdminClient } from "@/lib/supabase-admin"
import { recordWorkspaceNotice } from "@/lib/workspace/notices"

export type ReviewState = { message?: string; error?: boolean }

export async function reviewDelivery(slug: string, delivery: string, _state: ReviewState, form: FormData): Promise<ReviewState> {
  const identity = await requireAccountIdentity()
  const org = (await listAccountOrganizations()).find((item) => item.slug === slug)
  const decision = String(form.get("decision") ?? "")
  const comment = String(form.get("comment") ?? "").trim()
  if (!org || !["approved", "changes"].includes(decision) || comment.length > 4000 || (decision === "changes" && comment.length < 3)) {
    return { error: true, message: "Para pedir cambios, escribe qué necesitas ajustar." }
  }
  const { data, error } = await createAdminClient().rpc("users_review_delivery", {
    p_delivery: delivery, p_org: org.id, p_actor: identity.userId, p_decision: decision, p_comment: comment,
  })
  if (error) return { error: true, message: "No se guardó la revisión. Actualiza esta pantalla para ver el estado del entregable." }
  await recordWorkspaceNotice({
    audience: "staff", dedupeKey: `review:${data}`,
    title: decision === "changes" ? "Un cliente solicitó cambios" : "Un cliente aprobó un entregable",
    detail: org.name, href: "/admin/clientes",
  }).catch(() => false)
  revalidatePath(`/cuenta/${slug}`)
  revalidatePath(`/cuenta/${slug}/negocio`)
  revalidatePath("/admin/clientes")
  return { message: decision === "changes" ? "Cambios solicitados." : "Entregable aprobado." }
}
