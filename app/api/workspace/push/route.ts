import { getAccountIdentity, isStaffEmail } from "@/lib/account-auth"
import { createAdminClient } from "@/lib/supabase-admin"
import { getPushConfig, sendDevicePush, validatePushEndpoint } from "@/lib/workspace/web-push"

export const runtime = "nodejs"
const secureHeaders = { "Cache-Control": "private, no-store" }
const answer = (data: object, status = 200) => Response.json(data, { headers: secureHeaders, status })

export async function GET() {
  if (!(await getAccountIdentity())) return answer({}, 401)
  return answer({ publicKey: getPushConfig()?.publicKey ?? null })
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin")
  if (!origin || origin !== new URL(request.url).origin) return answer({}, 403)
  const identity = await getAccountIdentity()
  if (!identity) return answer({}, 401)
  if (Number(request.headers.get("content-length")) > 5000) return answer({}, 413)
  const body = await request.text()
  if (body.length > 5000) return answer({}, 413)
  let input
  try { input = JSON.parse(body) } catch { return answer({}, 400) }
  const endpoint = validatePushEndpoint(input?.endpoint)
  const audience = input?.audience
  if (!endpoint || (audience !== "staff" && audience !== "client")) return answer({}, 400)
  if (audience === "staff" && !isStaffEmail(identity.email)) return answer({}, 403)
  const db = createAdminClient()
  if (input.action === "remove") {
    const result = await db.from("users_workspace_push_devices").delete()
      .eq("endpoint", endpoint.href).eq("user_id", identity.userId).eq("audience", audience)
    return answer({ ok: !result.error }, result.error ? 503 : 200)
  }
  const config = getPushConfig()
  if (!config) return answer({}, 503)
  if (input.action === "status" || input.action === "test") {
    const { data, error } = await db.from("users_workspace_push_devices").select("public_key")
      .eq("endpoint", endpoint.href).eq("user_id", identity.userId).eq("audience", audience).maybeSingle()
    if (error) return answer({}, 503)
    if (input.action === "status") return answer({ active: data?.public_key === config.publicKey })
    if (!data) return answer({}, 404)
    const status = await sendDevicePush(endpoint.href, data.public_key)
    return answer({ ok: status === "sent" }, status === "sent" ? 200 : status === "expired" ? 410 : 503)
  }
  if (input.action !== "subscribe" || input.publicKey !== config.publicKey) return answer({}, 400)

  const { data: owned, error: lookupError } = await db.from("users_workspace_push_devices").select("user_id")
    .eq("endpoint", endpoint.href).maybeSingle()
  if (lookupError) return answer({}, 503)
  if (owned && owned.user_id !== identity.userId) return answer({}, 409)
  const { count, error: countError } = await db.from("users_workspace_push_devices")
    .select("endpoint", { head: true, count: "exact" }).eq("user_id", identity.userId).eq("audience", audience)
  if (countError) return answer({}, 503)
  if (!owned && (count ?? 0) >= 8) return answer({}, 429)
  const values = {
    user_id: identity.userId, email: identity.email, audience, public_key: config.publicKey, updated_at: new Date().toISOString(),
  }
  const saved = owned
    ? await db.from("users_workspace_push_devices").update(values).eq("user_id", identity.userId).eq("endpoint", endpoint.href)
    : await db.from("users_workspace_push_devices").insert({ endpoint: endpoint.href, ...values })
  return answer({ ok: !saved.error }, saved.error ? 503 : 200)
}
