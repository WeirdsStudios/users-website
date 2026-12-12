import "server-only"

import { createAdminClient } from "@/lib/supabase-admin"
import { localDay, relativeDay } from "./dates"

type NamedRelation = { name: string } | Array<{ name: string }> | null

function related(relation: NamedRelation) {
  return (Array.isArray(relation) ? relation[0]?.name : relation?.name) ?? null
}

export async function getWorkQueue(userId: string, now = new Date()) {
  const today = localDay(now)
  const upcoming = relativeDay(today, 7)
  const db = createAdminClient()
  const [tasks, opportunities, projects, invoices, support] = await Promise.all([
    db.from("crm_tasks").select("id,title,priority,due_on,crm_projects(name),crm_companies(name)")
      .not("status", "in", "(done,cancelled)").or(`assignee_user_id.eq.${userId},assignee_user_id.is.null`)
      .order("due_on", { ascending: true, nullsFirst: false }).order("created_at").limit(7),
    db.from("crm_opportunities").select("id,title,stage,expected_close_on,crm_companies(name)")
      .not("stage", "in", "(won,lost)").lte("expected_close_on", upcoming).order("expected_close_on").limit(5),
    db.from("crm_projects").select("id,name,health,status,target_date,crm_companies(name)")
      .in("status", ["planning", "active", "waiting_client"]).or(`health.in.(attention,blocked),status.eq.waiting_client,target_date.lte.${upcoming}`)
      .order("target_date", { ascending: true, nullsFirst: false }).limit(5),
    db.from("crm_invoices").select("id,reference,status,total,currency,due_on,crm_companies(name)")
      .in("status", ["sent", "partial", "overdue"]).or(`status.eq.overdue,due_on.lte.${upcoming}`)
      .order("due_on", { ascending: true, nullsFirst: false }).limit(5),
    db.from("client_portal_support_requests").select("id,subject,status,priority,organizations(name)")
      .in("status", ["received", "in_progress"]).order("created_at", { ascending: false }).limit(5),
  ])

  return {
    today,
    tasks: tasks.error ? null : (tasks.data ?? []).map((item) => ({ ...item, context: related(item.crm_projects) ?? related(item.crm_companies) })),
    opportunities: opportunities.error ? null : (opportunities.data ?? []).map((item) => ({ ...item, company: related(item.crm_companies) })),
    projects: projects.error ? null : (projects.data ?? []).map((item) => ({ ...item, company: related(item.crm_companies) })),
    invoices: invoices.error ? null : (invoices.data ?? []).map((item) => ({ ...item, company: related(item.crm_companies) })),
    support: support.error ? null : (support.data ?? []).map((item) => ({ ...item, company: related(item.organizations) })),
  }
}
