"use server"

import { createHash } from "node:crypto"
import { revalidatePath } from "next/cache"
import { requireStaffIdentity, isStaffEmail } from "@/lib/account-auth"
import { findAuthUserByEmail } from "@/lib/account-directory"
import { createAdminClient } from "@/lib/supabase-admin"
import { idPattern, inboxRecipients, mailAddress, readReceived } from "@/lib/workspace/inbox"
import { indexReceived } from "@/lib/workspace/conversations"

export type InboxAction = { message?: string; error?: boolean }
const fail = (message: string) => ({ message, error: true })
const field = (form: FormData, name: string) => String(form.get(name) ?? "").trim()

export async function updateConversation(id: string, _state: InboxAction, form: FormData): Promise<InboxAction> {
  const staff = await requireStaffIdentity()
  const { item } = await readReceived(id)
  if (!item) return fail("El mensaje ya no está disponible.")
  const company = field(form, "company")
  const email = field(form, "owner").toLowerCase()
  const due = field(form, "due")
  const kind = field(form, "kind")
  const title = field(form, "title")
  const note = field(form, "note")
  if (!idPattern.test(company) || (email && !isStaffEmail(email)) ||
    (due && !/^\d{4}-\d{2}-\d{2}$/.test(due)) || (kind && !["task","opportunity","support"].includes(kind))) return fail("Revisa la empresa, la fecha y el responsable.")
  if (kind && (title.length < 3 || !due || (kind === "support" && note.length < 3))) return fail("Captura el título, una fecha y el resumen público si crearás una solicitud.")
  try {
    const owner = !email || email === staff.email ? staff : await findAuthUserByEmail(email)
    const ownerId = owner && ("userId" in owner ? owner.userId : owner.id)
    if (!ownerId) return fail("El responsable necesita una cuenta de USERS activa.")
    const key = await indexReceived(item)
    const db = createAdminClient()
    if (kind) {
      const { error } = await db.rpc("users_convert_mail", {
        p_email: id, p_kind: kind, p_company: company, p_actor: staff.userId, p_owner: ownerId,
        p_title: title, p_body: note, p_date: due || null,
      })
      if (error) return fail("No se pudo crear el registro. Confirma la empresa y que tenga portal activo si es una solicitud.")
    } else {
      const { data: activeCompany } = await db.from("crm_companies").select("id").eq("id", company).neq("status", "archived").maybeSingle()
      if (!activeCompany) return fail("Selecciona una empresa activa.")
      const result = await db.from("users_mail_threads").update({
        company_id: company, owner_user_id: ownerId, follow_up_on: due || null, updated_at: new Date().toISOString(),
      }).eq("key", key).or(`company_id.is.null,company_id.eq.${company}`).select("key").maybeSingle()
      if (result.error || !result.data) return fail("La conversación ya está vinculada a otra empresa.")
    }
    revalidatePath(`/admin/bandeja/${id}`)
    revalidatePath(`/admin/empresas/${company}`)
    revalidatePath("/admin/agenda")
    revalidatePath("/admin")
    return { message: kind ? "Registro vinculado a esta conversación." : "Seguimiento guardado." }
  } catch { return fail("No se pudo guardar el seguimiento.") }
}

export async function replyFromUsers(id: string, _state: InboxAction, form: FormData): Promise<InboxAction> {
  await requireStaffIdentity()
  const { item } = await readReceived(id)
  const text = field(form, "reply")
  const from = process.env.USERS_INBOX_REPLY_FROM
  const key = process.env.RESEND_API_KEY
  if (!item?.replyEmail || !from || !mailAddress(from) || !key) return fail("Configura el remitente verificado de USERS para responder.")
  if (!text || text.length > 12000) return fail("Escribe una respuesta de hasta 12,000 caracteres.")
  try {
    const thread = await indexReceived(item)
    const subject = /^re:/i.test(item.subject) ? item.subject : `Re: ${item.subject}`
    const headers = item.messageId ? { "In-Reply-To": item.messageId, References: [...new Set([...item.references, item.messageId])].join(" ") } : undefined
    const recipients = [...item.to, ...item.receivedFor].map(mailAddress)
    const replyTo = inboxRecipients().find((address) => recipients.some((recipient) => recipient?.toLowerCase() === address.toLowerCase()))
    const fingerprint = createHash("sha256").update(JSON.stringify([id, item.replyEmail, from, replyTo, text])).digest("hex")
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", redirect: "error", signal: AbortSignal.timeout(7000),
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": `users-reply/${fingerprint}` },
      body: JSON.stringify({ from, to: [item.replyEmail], subject, text, headers, reply_to: replyTo }),
    })
    if (!response.ok) return fail("Resend no confirmó el envío. Revisa el remitente o vuelve a intentar.")
    const sent = await response.json()
    if (typeof sent.id !== "string" || !idPattern.test(sent.id)) return fail("Resend aceptó la respuesta, pero falta verificar su registro.")
    const { error } = await createAdminClient().from("users_mail_messages").upsert({
      id: sent.id, thread_key: thread, direction: "sent", subject, correspondent: item.replyEmail, body: text,
    }, { onConflict: "id", ignoreDuplicates: true })
    revalidatePath(`/admin/bandeja/${id}`)
    return { message: error ? "Respuesta enviada. El historial aún no pudo guardar la copia." : "Respuesta enviada." }
  } catch { return fail("No se pudo verificar el envío. Reintentar con el mismo texto evita un duplicado durante la ventana de Resend.") }
}
