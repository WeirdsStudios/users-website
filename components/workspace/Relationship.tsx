import { listDeliveryReviews } from "@/lib/workspace/reviews"
import { DeliveryReview } from "./DeliveryReview"
import { DeliveryHistory } from "./DeliveryHistory"
import { ArrowUpRight, FileCheck2, FileText, LifeBuoy } from "lucide-react"
import { WorkspaceCard } from "./Frame"
import { formatPortalMoney, PORTAL_DELIVERABLE_STATUS, PORTAL_PROJECT_STATUS, type ClientPortalData } from "@/lib/client-portal"
import { safeExternalUrl, shortDay } from "@/lib/workspace/dates"

const supportStatus: Record<string, string> = { received: "Recibida", in_progress: "En atención", waiting_client: "Esperando tu respuesta", resolved: "Resuelta", closed: "Cerrada" }
const invoiceStatus: Record<string, string> = { sent: "Enviada", issued: "Emitida", partial: "Pago parcial", paid: "Pagada", overdue: "Vencida", void: "Anulada", draft: "Borrador" }
const priorityLabels: Record<string, string> = { low: "Baja", normal: "Normal", high: "Alta", urgent: "Urgente" }

function External({ url, label }: { url: string | null; label: string }) {
  const href = safeExternalUrl(url)
  return href ? <a className="workspace-link shrink-0" href={href} target="_blank" rel="noreferrer">{label}<ArrowUpRight size={15} aria-hidden="true" /></a> : null
}

export async function Relationship({ portal, submitSupport, organizationId, slug }: { portal: ClientPortalData; submitSupport: (data: FormData) => Promise<void>; organizationId: string; slug: string }) {
  const reviews = await listDeliveryReviews(portal.deliverables.map((item) => item.id), organizationId)
  return (
    <div className="grid min-w-0 gap-4 xl:grid-cols-[1.2fr_1fr]">
      <div className="min-w-0 space-y-4" id="entregas">
        <WorkspaceCard id="proyectos" title="Avance de proyectos">
          {portal.projects.length ? portal.projects.map((project) => (
            <article className="workspace-row items-start" key={project.id}>
              <div className="min-w-0 flex-1">
                <h3 className="break-words text-sm font-bold">{project.title}</h3>
                {project.summary && <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-[#596458]">{project.summary}</p>}
                {project.targetDate && <p className="mt-2 text-xs font-medium text-[#596458]">Fecha objetivo · {shortDay(project.targetDate)}</p>}
              </div>
              <span className="workspace-chip whitespace-normal" data-tone={project.status === "waiting_you" ? "warn" : "neutral"}>{PORTAL_PROJECT_STATUS[project.status]}</span>
            </article>
          )) : <p className="workspace-empty">Aún no hay proyectos publicados para esta organización.</p>}
        </WorkspaceCard>
        <WorkspaceCard id="entregables" title="Entregables">
          {portal.deliverables.length ? portal.deliverables.map((item) => (
            <article className="workspace-row flex-wrap" id={`entrega-${item.id}`} key={item.id}>
              <span className="workspace-icon"><FileCheck2 size={18} aria-hidden="true" /></span>
              <div className="min-w-0 flex-1">
                <h3 className="break-words text-sm font-bold">{item.title}</h3>
                <p className="mt-1 break-words text-xs text-[#596458]">{[item.projectTitle, PORTAL_DELIVERABLE_STATUS[item.status], item.dueOn && shortDay(item.dueOn)].filter(Boolean).join(" · ")}</p>
                {item.description && <p className="mt-1 whitespace-pre-wrap break-words text-sm text-[#596458]">{item.description}</p>}
              </div>
              <External url={item.url} label="Abrir" />
              <div className="w-full space-y-2">
                <DeliveryHistory reviews={reviews?.filter((review) => review.deliverable_id === item.id) ?? null} />
                {(item.status === "review" || item.status === "ready") && <DeliveryReview slug={slug} delivery={item.id} />}
              </div>
            </article>
          )) : <p className="workspace-empty">Los materiales compartidos por USERS aparecerán aquí.</p>}
        </WorkspaceCard>
      </div>
      <div className="min-w-0 space-y-4">
        <WorkspaceCard id="facturas" title="Facturas">
          {portal.invoices.length ? portal.invoices.map((invoice) => (
            <article key={invoice.id} className="workspace-row flex-wrap">
              <span className="workspace-icon"><FileText size={18} aria-hidden="true" /></span>
              <div className="min-w-0 flex-1">
                <h3 className="break-words text-sm font-bold">{invoice.reference}</h3>
                <p className="mt-1 text-xs text-[#596458]">{invoiceStatus[invoice.status] ?? invoice.status}{invoice.dueOn && ` · ${shortDay(invoice.dueOn)}`}</p>
              </div>
              <strong className="text-sm tabular-nums">{formatPortalMoney(invoice.total, invoice.currency)}</strong>
              <External url={invoice.documentUrl} label="Ver" />
            </article>
          )) : <p className="workspace-empty">Aún no tienes facturas publicadas en este espacio.</p>}
        </WorkspaceCard>
        {portal.consoles.length > 0 && (
          <WorkspaceCard title="Accesos del proyecto">
            {portal.consoles.map((console) => <article key={console.id} className="workspace-row">
              <div className="min-w-0 flex-1"><h3 className="break-words text-sm font-bold">{console.label}</h3>{console.description && <p className="mt-1 text-xs text-[#596458]">{console.description}</p>}</div>
              {console.status === "active" ? <External url={console.url} label="Abrir" /> : <span className="workspace-chip">En mantenimiento</span>}
            </article>)}
          </WorkspaceCard>
        )}
        <WorkspaceCard id="soporte" title="Soporte" description="Envía una solicitud y consulta la respuesta aquí.">
          <details className="mb-2 rounded-xl border border-[#e4e8e2] bg-[#f7faf6]">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 px-3 text-sm font-bold"><LifeBuoy size={17} aria-hidden="true" /> Nueva solicitud</summary>
            <form action={submitSupport} className="grid gap-3 border-t border-[#e4e8e2] p-3">
              <label className="grid gap-1 text-xs font-semibold">Asunto<input className="min-h-10 rounded-lg border border-[#d7dfd5] bg-white px-3 text-sm" name="subject" minLength={3} maxLength={180} required /></label>
              <label className="grid gap-1 text-xs font-semibold">Prioridad<select className="min-h-10 rounded-lg border border-[#d7dfd5] bg-white px-3 text-sm" defaultValue="normal" name="priority">{Object.entries(priorityLabels).map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></label>
              <label className="grid gap-1 text-xs font-semibold">Detalle<textarea className="min-h-24 rounded-lg border border-[#d7dfd5] bg-white px-3 py-2 text-sm" name="body" minLength={3} maxLength={5000} required /></label>
              <button className="workspace-action" type="submit">Enviar solicitud</button>
            </form>
          </details>
          {portal.support.length ? portal.support.map((request) => (
            <article key={request.id} className="workspace-row items-start">
              <div className="min-w-0 flex-1">
                <h3 className="break-words text-sm font-bold">{request.subject}</h3>
                <p className="mt-1 text-xs text-[#596458]">{supportStatus[request.status] ?? request.status}</p>
                {request.staffResponse && <p className="mt-2 whitespace-pre-wrap break-words text-sm text-[#596458]">{request.staffResponse}</p>}
              </div>
              {request.priority === "urgent" && <span className="workspace-chip" data-tone="warn">Urgente</span>}
            </article>
          )) : <p className="workspace-empty">Aún no tienes solicitudes registradas.</p>}
        </WorkspaceCard>
      </div>
    </div>
  )
}
