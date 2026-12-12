import { attachmentUrl } from "@/lib/workspace/inbox"
import { getAccountIdentity, isStaffEmail } from "@/lib/account-auth"

export async function GET(_request: Request, { params }: { params: Promise<{ id: string; attachment: string }> }) {
  const identity = await getAccountIdentity()
  if (!identity || !isStaffEmail(identity.email)) return new Response(null, { status: 404 })
  const { id, attachment } = await params
  const url = await attachmentUrl(id, attachment)
  return url ? new Response(null, { status: 302, headers: { Location: url, "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" } }) :
    new Response("Adjunto no disponible.", { status: 404, headers: { "Cache-Control": "private, no-store" } })
}
