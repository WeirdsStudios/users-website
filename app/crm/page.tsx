import Link from "next/link"
import { ArrowRight, CalendarDays, Check, ChevronRight, CircleAlert, ClipboardList, FileText, Layers3, Plus, Users } from "lucide-react"
import { requireStaffIdentity } from "@/lib/account-auth"
import { CRM_STATUS_LABELS, formatMoney, getCrmDashboard } from "@/lib/crm-v1"
import { getWorkQueue } from "@/lib/workspace/today"
import { readableToday, shortDay } from "@/lib/workspace/dates"
import { WorkspaceCard, WorkspaceLinkTo } from "@/components/workspace/Frame"
import { updateStatus } from "./manage-actions"
import { CrmShell } from "./CrmShell"

const metrics = [
  { label: "Leads sin convertir", key: "leads", href: "/admin/leads", icon: Users },
  { label: "Oportunidades abiertas", key: "opportunities", href: "/admin/oportunidades", icon: Layers3 },
  { label: "Proyectos en marcha", key: "projects", href: "/admin/proyectos", icon: ClipboardList },
  { label: "Facturas por cobrar", key: "invoices", href: "/admin/cotizaciones", icon: FileText },
] as const

function QueueEmpty({ unavailable, children }: { unavailable: boolean; children: React.ReactNode }) {
  return <p className="workspace-empty">{unavailable ? "Esta información no está disponible ahora. Vuelve a cargar la página." : children}</p>
}

function QueueLink({ href, title, context, status }: { href: string; title: string; context?: string | null; status?: string }) {
  return <Link className="workspace-row group hover:bg-[#f8faf7]" href={href} prefetch={false}>
    <div className="min-w-0 flex-1">
      <p className="break-words text-sm font-semibold">{title}</p>
      {context && <p className="mt-0.5 break-words text-xs text-[#596458]">{context}</p>}
    </div>
    {status && <span className="workspace-chip" data-tone="neutral">{status}</span>}
    <ChevronRight className="shrink-0 text-[#596458]" size={16} aria-hidden="true" />
  </Link>
}

export default async function CrmPage() {
  const staff = await requireStaffIdentity()
  const now = new Date()
  const [counts, queue] = await Promise.all([
    getCrmDashboard().catch(() => null), getWorkQueue(staff.userId, now),
  ])
  const next = queue.tasks?.[0]

  return (
    <CrmShell email={staff.email} title="Hoy" eyebrow={readableToday(now)}
      action={<Link href="/admin/proyectos#nueva-tarea" className="workspace-action"><Plus size={17} aria-hidden="true" /> Crear tarea</Link>}>
      <div className="mb-5 grid grid-cols-2 gap-2.5 xl:grid-cols-4 xl:gap-3.5">
        {metrics.map(({ label, key, href, icon: Icon }) => (
          <Link key={key} href={href} prefetch={false} className="workspace-card group p-4 transition-colors hover:border-[#68bd52] sm:p-5">
            <div className="flex items-center justify-between gap-2"><Icon className="text-[#2f6029]" size={20} aria-hidden="true" /><ArrowRight size={15} className="shrink-0 text-[#596458] group-hover:text-[#1f730f]" aria-hidden="true" /></div>
            <p className="mt-3 text-3xl font-bold tracking-[-.06em] tabular-nums">{counts?.[key] ?? "—"}</p>
            <p className="mt-1 text-xs font-semibold text-[#596458] sm:text-sm">{label}</p>
          </Link>
        ))}
      </div>
      <div className="grid items-start gap-4 xl:grid-cols-[1.25fr_1fr]">
        <div className="min-w-0 space-y-4">
          <WorkspaceCard title="Por hacer" description="Tus tareas y las que aún están por asignar." action={<WorkspaceLinkTo href="/admin/proyectos#tareas">Ver tareas</WorkspaceLinkTo>}>
            {queue.tasks?.length ? (
              <ul>
                {queue.tasks.map((task) => (
                  <li className="workspace-row" key={task.id}>
                    <form action={updateStatus} className="shrink-0">
                      <input type="hidden" name="table" value="crm_tasks" /><input type="hidden" name="id" value={task.id} /><input type="hidden" name="status" value="done" />
                      <button type="submit" className="grid size-10 place-items-center rounded-lg border border-[#e4e8e2] text-[#566254] hover:border-[#69b959] hover:bg-[#e7f9e1]"
                        aria-label={`Completar: ${task.title}`}><Check size={17} aria-hidden="true" /></button>
                    </form>
                    <Link href={`/admin/proyectos#task-${task.id}`} prefetch={false} className="min-w-0 flex-1 hover:underline">
                      <p className="break-words text-sm font-semibold">{task.title}</p>
                      <p className="mt-0.5 break-words text-xs text-[#596458]">{task.context ?? "Tarea interna"}{task.due_on && ` · ${shortDay(task.due_on)}`}</p>
                    </Link>
                    {task.due_on && task.due_on <= queue.today && <span className="workspace-chip" data-tone={task.due_on < queue.today ? "alert" : "warn"}>{task.due_on < queue.today ? "Vencida" : "Hoy"}</span>}
                  </li>
                ))}
              </ul>
            ) : <QueueEmpty unavailable={queue.tasks === null}>No hay tareas abiertas asignadas para ti.</QueueEmpty>}
          </WorkspaceCard>
          <WorkspaceCard title="Proyectos que necesitan atención" action={<WorkspaceLinkTo href="/admin/proyectos">Ver proyectos</WorkspaceLinkTo>}>
            {queue.projects?.length ? queue.projects.map((project) => (
              <QueueLink key={project.id} href={`/admin/proyectos#project-${project.id}`} title={project.name}
                context={[project.company, project.target_date && shortDay(project.target_date)].filter(Boolean).join(" · ")}
                status={project.health === "blocked" ? "Bloqueado" : project.health === "attention" ? "Revisar" : CRM_STATUS_LABELS.project[project.status as keyof typeof CRM_STATUS_LABELS.project]} />
            )) : <QueueEmpty unavailable={queue.projects === null}>Sin bloqueos ni plazos próximos registrados.</QueueEmpty>}
          </WorkspaceCard>
        </div>
        <div className="min-w-0 space-y-4">
          <div className="rounded-[20px] bg-[#171e16] p-5 text-white sm:p-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#a2f689]"><CalendarDays size={16} aria-hidden="true" /> Siguiente acción</div>
            <h2 className="mt-2 break-words text-xl font-bold tracking-tight">{next?.title ?? "Organiza tus próximos pasos"}</h2>
            {next?.context && <p className="mt-1 text-sm text-[#c5d0c3]">{next.context}</p>}
            <Link className="mt-3 inline-flex min-h-9 items-center gap-2 text-sm font-semibold text-[#8bff68] hover:underline"
              href={next ? `/admin/proyectos#task-${next.id}` : "/admin/proyectos#nueva-tarea"} prefetch={false}>
              {next ? "Abrir tarea" : "Registrar tarea"}<ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <WorkspaceCard title="Seguimientos comerciales" action={<WorkspaceLinkTo href="/admin/oportunidades">Ver ventas</WorkspaceLinkTo>}>
            {queue.opportunities?.length ? queue.opportunities.map((item) => (
              <QueueLink key={item.id} href={`/admin/oportunidades#opportunity-${item.id}`} title={item.title}
                context={[item.company, item.expected_close_on && shortDay(item.expected_close_on)].filter(Boolean).join(" · ")}
                status={CRM_STATUS_LABELS.opportunity[item.stage as keyof typeof CRM_STATUS_LABELS.opportunity]} />
            )) : <QueueEmpty unavailable={queue.opportunities === null}>Sin cierres programados para los próximos siete días.</QueueEmpty>}
          </WorkspaceCard>
          <WorkspaceCard title="Cobranza próxima o vencida" action={<WorkspaceLinkTo href="/admin/cotizaciones#facturas">Facturas</WorkspaceLinkTo>}>
            {queue.invoices?.length ? queue.invoices.map((invoice) => (
              <QueueLink key={invoice.id} href={`/admin/cotizaciones#invoice-${invoice.id}`} title={invoice.reference}
                context={[invoice.company, CRM_STATUS_LABELS.invoice[invoice.status as keyof typeof CRM_STATUS_LABELS.invoice], invoice.due_on && shortDay(invoice.due_on)].filter(Boolean).join(" · ")} status={`Total ${formatMoney(invoice.total, invoice.currency)}`} />
            )) : <QueueEmpty unavailable={queue.invoices === null}>Sin facturas próximas o vencidas.</QueueEmpty>}
          </WorkspaceCard>
          <WorkspaceCard title="Solicitudes de clientes" action={<WorkspaceLinkTo href="/admin/clientes#solicitudes">Ver solicitudes</WorkspaceLinkTo>}>
            {queue.support?.length ? queue.support.map((request) => (
              <QueueLink key={request.id} href={`/admin/clientes#request-${request.id}`} title={request.subject} context={request.company}
                status={request.priority === "urgent" ? "Urgente" : undefined} />
            )) : <QueueEmpty unavailable={queue.support === null}>Sin solicitudes nuevas o en atención.</QueueEmpty>}
          </WorkspaceCard>
          {counts === null && <p className="flex items-center gap-2 text-sm text-[#596458]"><CircleAlert size={16} /> Los totales no están disponibles ahora.</p>}
        </div>
      </div>
    </CrmShell>
  )
}
