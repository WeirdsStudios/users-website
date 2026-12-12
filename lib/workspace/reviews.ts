import "server-only"
import { createAdminClient } from "@/lib/supabase-admin"

export async function listDeliveryReviews(deliveryIds: string[], organizationId?: string) {
  if (!deliveryIds.length) return []
  let query = createAdminClient().from("users_deliverable_reviews")
    .select("id,deliverable_id,decision,comment,created_at")
    .in("deliverable_id", deliveryIds)
  if (organizationId) query = query.eq("organization_id", organizationId)
  const { data, error } = await query.order("created_at", { ascending: true }).limit(500)
  return error ? null : data
}
