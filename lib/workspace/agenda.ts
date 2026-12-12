import "server-only"

import { createAdminClient } from "@/lib/supabase-admin"
import { localDay, relativeDay } from "./dates"

export const agendaCategories = {
  tasks: "Tareas", projects: "Proyectos", deliveries: "Entregables",
  sales: "Ventas", billing: "Cobranza", email: "Seguimiento de correo",
}
export type AgendaCategory = keyof typeof agendaCategories
export const defaultCategories = Object.keys(agendaCategories) as AgendaCategory[]
export const horizons = [1, 7, 14, 30]
const defaults = { horizon: 7, categories: defaultCategories, dailyDigest: false }

export async function getAgendaSettings(userId: string) {
  const { data, error } = await createAdminClient().from("users_agenda_preferences")
    .select("horizon,categories,daily_digest").eq("user_id", userId).maybeSingle()
  if (error) throw new Error("No se pudo cargar la configuración de la agenda.")
  return data ? { horizon: data.horizon, categories: defaultCategories.filter((key) => data.categories.includes(key)), dailyDigest: data.daily_digest } : defaults
}

type AgendaItem = { id: string; date: string | null; title: string; href: string; category: AgendaCategory }

export async function getAgenda(
  userId: string,
  settings: typeof defaults,
  { now = new Date(), nextCommitment = false } = {},
) {
  const today = localDay(now)
  const start = nextCommitment ? today : "0001-01-01"
  const end = nextCommitment ? "9999-12-31" : relativeDay(today, settings.horizon - 1)
  const limit = nextCommitment ? 1 : 50
  const db = createAdminClient()
  const [taskCount, taskRows, projects, deliveries, sales, bills, mail] = await Promise.all([
    db.from("crm_tasks").select("id", { count: "exact", head: true }).not("status", "in", "(done,cancelled)").eq("assignee_user_id", userId),
    db.from("crm_tasks").select("id,title,due_on").not("status", "in", "(done,cancelled)").eq("assignee_user_id", userId)
      .gte("due_on", start).lte("due_on", end).order("due_on").limit(limit),
    db.from("crm_projects").select("id,name,target_date").in("status", ["planning","active","waiting_client"])
      .gte("target_date", start).lte("target_date", end).order("target_date").limit(limit),
    db.from("client_portal_deliverables").select("id,title,due_on").in("status", ["planned","in_progress","review","ready"])
      .gte("due_on", start).lte("due_on", end).order("due_on").limit(limit),
    db.from("crm_opportunities").select("id,title,expected_close_on").not("stage", "in", "(won,lost)")
      .gte("expected_close_on", start).lte("expected_close_on", end).order("expected_close_on").limit(limit),
    db.from("crm_invoices").select("id,reference,due_on").in("status", ["sent","partial","overdue"])
      .gte("due_on", start).lte("due_on", end).order("due_on").limit(limit),
    db.from("users_mail_threads").select("key,follow_up_on,users_mail_messages(id,subject,direction)").eq("owner_user_id", userId)
      .gte("follow_up_on", start).lte("follow_up_on", end).order("follow_up_on").limit(limit),
  ])
  if ([taskCount, taskRows, projects, deliveries, sales, bills, mail].some((query) => query.error)) {
    throw new Error("No se pudo cargar la agenda completa.")
  }
  const items: AgendaItem[] = [
    ...(taskRows.data ?? []).map((row): AgendaItem => ({ id: row.id, date: row.due_on, title: row.title, category: "tasks", href: `/admin/proyectos#task-${row.id}` })),
    ...(projects.data ?? []).map((row): AgendaItem => ({ id: row.id, date: row.target_date, title: row.name, category: "projects", href: `/admin/proyectos#project-${row.id}` })),
    ...(deliveries.data ?? []).map((row): AgendaItem => ({ id: row.id, date: row.due_on, title: row.title, category: "deliveries", href: "/admin/clientes" })),
    ...(sales.data ?? []).map((row): AgendaItem => ({ id: row.id, date: row.expected_close_on, title: row.title, category: "sales", href: `/admin/oportunidades#opportunity-${row.id}` })),
    ...(bills.data ?? []).map((row): AgendaItem => ({ id: row.id, date: row.due_on, title: row.reference, category: "billing", href: `/admin/cotizaciones#invoice-${row.id}` })),
    ...(mail.data ?? []).flatMap((row): AgendaItem[] => {
      const email = row.users_mail_messages.find((item) => item.direction === "received")
      return email ? [{ id: row.key, date: row.follow_up_on, title: email.subject, category: "email", href: `/admin/bandeja/${email.id}` }] : []
    }),
  ]
  return {
    today, pendingTasks: taskCount.count ?? 0,
    items: items.filter((item) => settings.categories.includes(item.category)).sort((a, b) => (a.date ?? "").localeCompare(b.date ?? "")),
  }
}
