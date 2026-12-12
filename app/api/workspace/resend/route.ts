import { createHmac, timingSafeEqual } from "node:crypto"
import { indexReceived } from "@/lib/workspace/conversations"
import { allowedRecipient, readProviderMessage } from "@/lib/workspace/inbox"
import { recordWorkspaceNotice } from "@/lib/workspace/notices"

export const runtime = "nodejs"
export const maxDuration = 35

function verifyResend(headers: Headers, body: string, secret: string) {
  const id = headers.get("svix-id")
  const timestamp = headers.get("svix-timestamp") ?? ""
  const signature = headers.get("svix-signature") ?? ""
  if (!id || !/^\d{10,11}$/.test(timestamp) || Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false
  if (!/^whsec_[A-Za-z0-9+/=]+$/.test(secret)) return false
  const expected = createHmac("sha256", Buffer.from(secret.slice(6), "base64")).update(`${id}.${timestamp}.${body}`).digest()
  return signature.split(" ").some((part) => {
    if (!part.startsWith("v1,")) return false
    const actual = Buffer.from(part.slice(3), "base64")
    return actual.length === expected.length && timingSafeEqual(expected, actual)
  })
}

export async function POST(request: Request) {
  const secret = process.env.RESEND_INBOX_WEBHOOK_SECRET?.trim()
  if (!secret) return new Response(null, { status: 503 })
  if (Number(request.headers.get("content-length")) > 128_000) return new Response(null, { status: 413 })
  const body = await request.text()
  if (Buffer.byteLength(body) > 128_000) return new Response(null, { status: 413 })
  if (!verifyResend(request.headers, body, secret)) return new Response(null, { status: 401 })
  let event
  try { event = JSON.parse(body) } catch { return new Response(null, { status: 400 }) }
  if (event?.type !== "email.received" || !allowedRecipient(event.data?.to)) return new Response(null, { status: 204 })
  const id = event.data.email_id
  if (typeof id !== "string" || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) return new Response(null, { status: 400 })
  const received = await readProviderMessage(id)
  if (!received.item) return new Response(null, { status: 503 })
  const indexed = await indexReceived(received.item).catch(() => null)
  if (!indexed) return new Response(null, { status: 503 })
  const done = await recordWorkspaceNotice({
    dedupeKey: `resend.received:${id}`, audience: "staff", title: "Correo recibido",
    detail: typeof event.data.subject === "string" ? event.data.subject : "Revisa la bandeja de entrada.",
    href: `/admin/bandeja/${id}`,
  }).catch(() => false)
  return new Response(null, { status: done ? 204 : 503 })
}
