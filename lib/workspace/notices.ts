import "server-only"

import { isStaffEmail, requireAccountIdentity, listAccountOrganizations, requireStaffIdentity } from "@/lib/account-auth"
import { createAdminClient } from "@/lib/supabase-admin"
import { getPushConfig, sendDevicePush } from "./web-push"

export type Audience = "staff" | "client"

const fields = "id, title, detail, href, created_at"
const idPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i

type Notice = { id: string; title: string; detail: string; href: string; created_at: string }
type NoticeInput = {
  dedupeKey: string; title: string; detail: string; href: string; push?: boolean; recipientUserId?: string;
} & ({ audience: "staff" } | { audience: "client"; organizationId: string })

async function noticeAccess(audience: Audience) {
  const identity = audience === "staff" ? await requireStaffIdentity() : await requireAccountIdentity()
  const allowed = audience === "client" ? (await listAccountOrganizations()).map((org) => org.id) : []
  return { identity, allowed }
}

export async function listWorkspaceNotices(audience: Audience) {
  const { identity, allowed } = await noticeAccess(audience)
  if (audience === "client" && !allowed.length) return []
  const db = createAdminClient()
  let query = db.from("users_workspace_notices").select(fields).eq("audience", audience).or(`recipient_user_id.is.null,recipient_user_id.eq.${identity.userId}`)
  if (audience === "client") query = query.in("organization_id", allowed)
  const { data, error } = await query.order("created_at", { ascending: false }).limit(30)
  if (error) return null
  const items = (data ?? []) as Notice[]
  if (!items.length) return []
  const { data: reads, error: readsError } = await db.from("users_workspace_notice_reads").select("notice_id")
    .eq("user_id", identity.userId).in("notice_id", items.map((item) => item.id))
  if (readsError) return null
  const seen = new Set((reads ?? []).map((row) => row.notice_id))
  return items.map((item) => ({ ...item, unread: !seen.has(item.id) }))
}

export async function markWorkspaceNotices(audience: Audience, ids: string[]) {
  const { identity, allowed } = await noticeAccess(audience)
  if (audience === "client" && !allowed.length) return
  const selected = [...new Set(ids.filter((id) => idPattern.test(id)))].slice(0, 30)
  if (!selected.length) return
  const db = createAdminClient()
  let query = db.from("users_workspace_notices").select("id").in("id", selected).eq("audience", audience).or(`recipient_user_id.is.null,recipient_user_id.eq.${identity.userId}`)
  if (audience === "client") query = query.in("organization_id", allowed)
  const { data, error } = await query
  if (error) throw new Error("No se pudieron actualizar los avisos.")
  if (!data?.length) return
  const result = await db.from("users_workspace_notice_reads").upsert(
    data.map((item) => ({ user_id: identity.userId, notice_id: item.id })),
    { onConflict: "user_id,notice_id", ignoreDuplicates: true },
  )
  if (result.error) throw new Error("No se pudieron marcar los avisos como leídos.")
}

async function dispatchNotice(notice: NoticeInput) {
  const config = getPushConfig()
  if (!config) return true
  const db = createAdminClient()
  let query = db.from("users_workspace_push_devices").select("endpoint,email,public_key")
    .eq("audience", notice.audience).eq("public_key", config.publicKey)
  if (notice.recipientUserId) query = query.eq("user_id", notice.recipientUserId)
  if (notice.audience === "client") {
    const { data, error } = await db.from("organization_members").select("user_id")
      .eq("organization_id", notice.organizationId).eq("status", "active")
    if (error) return false
    if (!data?.length) return true
    query = query.in("user_id", data.map((member) => member.user_id))
  }
  const { data, error } = await query.order("updated_at", { ascending: false }).limit(40)
  if (error) return false
  const devices = (data ?? []).filter((item) => notice.audience === "client" || isStaffEmail(item.email))
  let delivered = true
  for (let index = 0; index < devices.length; index += 10) {
    const results = await Promise.all(devices.slice(index, index + 10).map(async (device) => {
      const status = await sendDevicePush(device.endpoint, device.public_key)
      if (status !== "expired") return status === "sent"
      const removed = await db.from("users_workspace_push_devices").delete()
        .eq("endpoint", device.endpoint).eq("public_key", device.public_key)
      return !removed.error
    }))
    if (results.some((ok) => !ok)) delivered = false
  }
  return delivered
}

export async function recordWorkspaceNotice(notice: NoticeInput) {
  const db = createAdminClient()
  const { error } = await db.from("users_workspace_notices").upsert({
    dedupe_key: notice.dedupeKey, audience: notice.audience,
    organization_id: notice.audience === "client" ? notice.organizationId : null,
    recipient_user_id: notice.recipientUserId ?? null,
    title: notice.title.slice(0, 160), detail: notice.detail.slice(0, 320), href: notice.href,
  }, { onConflict: "dedupe_key", ignoreDuplicates: true })
  if (error) return false
  if (!notice.push || !getPushConfig()) return true
  const now = new Date()
  const lease = new Date(now.valueOf() - 55_000).toISOString()
  const claimed = await db.from("users_workspace_notices").update({ push_claimed_at: now.toISOString() })
    .eq("dedupe_key", notice.dedupeKey).is("push_sent_at", null)
    .or(`push_claimed_at.is.null,push_claimed_at.lt.${lease}`).select("id").maybeSingle()
  if (claimed.error) return false
  if (!claimed.data) {
    const existing = await db.from("users_workspace_notices").select("push_sent_at")
      .eq("dedupe_key", notice.dedupeKey).maybeSingle()
    return Boolean(existing.data?.push_sent_at)
  }
  const delivered = await dispatchNotice(notice).catch(() => false)
  const finish = db.from("users_workspace_notices")
    .update(delivered ? { push_sent_at: new Date().toISOString() } : { push_claimed_at: null })
    .eq("id", claimed.data.id).eq("push_claimed_at", now.toISOString())
  const result = await finish
  return delivered && !result.error
}
