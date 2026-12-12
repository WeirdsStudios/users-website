import "server-only"

import { requireStaffIdentity } from "@/lib/account-auth"

export interface ReceivedSummary {
  id: string
  subject: string
  from: string
  to: string[]
  createdAt: string
  attachments: number
}

export type ReceivedMessage = ReceivedSummary & { text: string; receivedFor: string[]; replyEmail: string | null; messageId: string | null; references: string[]; files: { id: string; name: string }[] }
type InboxStatus = "setup" | "unavailable" | "ok"
type RawMail = {
  id: string
  from?: string
  subject?: string
  to?: string[]
  created_at?: string
  received_for?: string[]
  text?: string | null
  html?: string | null
  reply_to?: string[]
  attachments?: { id?: string; filename?: string }[]
  headers?: Record<string, string>
  message_id?: string
}

export const idPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i

export function inboxRecipients() {
  return [...new Set((process.env.USERS_INBOX_ADDRESSES ?? "").split(",")
    .map(mailAddress).filter((value): value is string => Boolean(value)))].slice(0, 20)
}

function recipientAddress(value: string) {
  return value.match(/<([^<>]+)>\s*$/)?.[1]?.trim() ?? value.trim()
}

export function mailAddress(value: string) {
  const address = recipientAddress(value)
  return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,63}$/.test(address) ? address : null
}

export function allowedRecipient(to: unknown) {
  const addresses = new Set(inboxRecipients().map((address) => address.toLowerCase()))
  return Array.isArray(to) && to.some((item) => typeof item === "string" && addresses.has(recipientAddress(item).toLowerCase()))
}

function summarize(mail: RawMail): ReceivedSummary {
  return {
    id: mail.id, subject: String(mail.subject ?? "").trim().slice(0, 300) || "(Sin asunto)",
    from: String(mail.from ?? "").slice(0, 320), to: Array.isArray(mail.to) ? mail.to.slice(0, 20) : [],
    createdAt: String(mail.created_at ?? ""), attachments: Array.isArray(mail.attachments) ? mail.attachments.length : 0,
  }
}

function textBody(mail: RawMail) {
  if (typeof mail.text === "string" && mail.text.trim()) return mail.text.slice(0, 80_000)
  if (typeof mail.html !== "string") return ""
  return mail.html.slice(0, 160_000)
    .replace(/<(script|style|head)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<(?:br|\/p|\/div|\/li)\b[^>]*>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .replace(/&(?:nbsp|amp|lt|gt|quot|apos);/g, (value) => ({
      "&nbsp;": " ", "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&apos;": "'",
    })[value] ?? value)
    .trim().slice(0, 80_000)
}

async function getResend(path: string) {
  const key = process.env.RESEND_INBOX_API_KEY
  if (!key || !inboxRecipients().length) return { status: "setup" } as const
  try {
    const response = await fetch(`https://api.resend.com/emails/receiving${path}`, {
      headers: { Authorization: `Bearer ${key}`, Accept: "application/json" },
      cache: "no-store", redirect: "error", signal: AbortSignal.timeout(6500),
    })
    if (response.status === 404) return { status: "missing" } as const
    if (!response.ok) return { status: "unavailable" } as const
    return { status: "ok", json: await response.json() } as const
  } catch {
    return { status: "unavailable" } as const
  }
}

export async function listReceived(cursor?: string): Promise<{ items: ReceivedSummary[]; next: string | null; status: InboxStatus }> {
  await requireStaffIdentity()
  const params = new URLSearchParams({ limit: "25", to: inboxRecipients().join(",") })
  if (cursor && idPattern.test(cursor)) params.set("after", cursor)
  const result = await getResend(`?${params}`)
  if (result.status !== "ok") return { items: [], next: null, status: result.status === "setup" ? "setup" : "unavailable" }
  const data = Array.isArray(result.json?.data) ? result.json.data as RawMail[] : []
  const next = result.json?.has_more && idPattern.test(data.at(-1)?.id ?? "") ? data.at(-1)!.id : null
  return { items: data.filter((mail) => mail && idPattern.test(mail.id) && allowedRecipient(mail.to)).map(summarize), next, status: "ok" }
}

export async function readReceived(id: string): Promise<{ item: ReceivedMessage | null; status: InboxStatus | "missing" }> {
  await requireStaffIdentity()
  return readProviderMessage(id)
}

export async function readProviderMessage(id: string): Promise<{ item: ReceivedMessage | null; status: InboxStatus | "missing" }> {
  if (!idPattern.test(id)) return { item: null, status: "missing" }
  const result = await getResend(`/${id}?html_format=cid`)
  if (result.status !== "ok") return { item: null, status: result.status }
  const mail = result.json as RawMail | null
  if (!mail || mail.id !== id || !(allowedRecipient(mail.to) || allowedRecipient(mail.received_for))) return { item: null, status: "missing" }
  const replyTo = Array.isArray(mail.reply_to) && typeof mail.reply_to[0] === "string" ? mail.reply_to[0] : ""
  const header = (name: string) => Object.entries(mail.headers ?? {}).find(([key]) => key.toLowerCase() === name)?.[1] ?? ""
  const references = (header("references") || header("in-reply-to")).match(/<[^<>\s]{1,240}>/g)?.slice(0, 20) ?? []
  return { status: "ok", item: {
    ...summarize(mail),
    text: textBody(mail),
    receivedFor: Array.isArray(mail.received_for) ? mail.received_for : [],
    replyEmail: mailAddress(replyTo) ?? mailAddress(typeof mail.from === "string" ? mail.from : ""),
    messageId: /^<[^<>\s]{1,240}>$/.test(mail.message_id ?? "") ? mail.message_id! : null,
    references,
    files: Array.isArray(mail.attachments) ? mail.attachments.slice(0, 50).flatMap((file) => file.id && idPattern.test(file.id) ? [{ id: file.id, name: String(file.filename ?? "Adjunto").slice(0, 180) }] : []) : [],
  } }
}

export async function attachmentUrl(id: string, attachment: string) {
  const { item } = await readReceived(id)
  if (!item?.files.some((file) => file.id === attachment)) return null
  const result = await getResend(`/${id}/attachments/${attachment}`)
  if (result.status !== "ok") return null
  try {
    const url = new URL(result.json.download_url)
    const domains = ["resend.com", "resend.dev", "cdn.resend.app"]
    if (url.protocol !== "https:" || url.username || url.password || url.port ||
      !domains.some((domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`))) return null
    return url.href
  } catch { return null }
}
