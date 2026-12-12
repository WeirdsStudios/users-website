import "server-only"

import { createHash } from "node:crypto"
import { createAdminClient } from "@/lib/supabase-admin"
import { mailAddress, type ReceivedMessage } from "./inbox"

export function conversationKey(mail: ReceivedMessage) {
  const thread = mail.references[0] ?? mail.messageId ?? mail.id
  return createHash("sha256").update(`${mailAddress(mail.from)?.toLowerCase() ?? mail.from}|${thread}`).digest("hex")
}

export async function indexReceived(mail: ReceivedMessage) {
  const db = createAdminClient()
  const key = conversationKey(mail)
  const thread = await db.from("users_mail_threads").upsert({ key }, { onConflict: "key", ignoreDuplicates: true })
  if (thread.error) throw Error("No se pudo registrar la conversación.")
  const message = await db.from("users_mail_messages").upsert({
    id: mail.id, thread_key: key, direction: "received", subject: mail.subject,
    correspondent: mail.from, timestamp: mail.createdAt,
  }, { onConflict: "id", ignoreDuplicates: true })
  if (message.error) throw Error("No se pudo registrar el mensaje.")
  return key
}

export async function getConversation(key: string, id: string) {
  const db = createAdminClient()
  const [thread, messages, records] = await Promise.all([
    db.from("users_mail_threads").select("company_id,owner_user_id,follow_up_on").eq("key", key).maybeSingle(),
    db.from("users_mail_messages").select("id,direction,subject,body,correspondent,timestamp").eq("thread_key", key).order("timestamp", { ascending: false }).limit(60),
    db.from("users_mail_conversions").select("kind,record_id").eq("email_id", id),
  ])
  if (thread.error || messages.error || records.error) return null
  return { thread: thread.data, messages: messages.data ?? [], records: records.data ?? [] }
}
