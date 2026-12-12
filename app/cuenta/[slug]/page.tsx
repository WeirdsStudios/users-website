import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, CalendarDays, LayoutGrid, LifeBuoy } from "lucide-react"
import { listAccountOrganizations, requireAccountIdentity } from "@/lib/account-auth"
import { getClientPortalData, PORTAL_DELIVERABLE_STATUS } from "@/lib/client-portal"
import { shortDay } from "@/lib/workspace/dates"
import { WorkspaceFrame, WorkspaceHeading } from "@/components/workspace/Frame"
import { clientNavigation } from "@/components/workspace/client-navigation"
import { Relationship } from "@/components/workspace/Relationship"
import { createSupportRequest } from "./actions"

export default async function OrganizationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const identity = await requireAccountIdentity()
  const organizations = await listAccountOrganizations()
  const organization = organizations.find((item) => item.slug === slug)
  if (!organization) notFound()
  const portal = await getClientPortalData(organization.id)
  const awaiting = portal.deliverables.find((item) => item.status === "review")
  const next = awaiting ?? portal.deliverables.find((item) => item.status === "ready") ??
    portal.deliverables.find((item) => item.status === "in_progress" || item.status === "planned")
  const activeProject = portal.projects.find((item) => !["cancelled", "complete"].includes(item.status))
  const submitSupport = createSupportRequest.bind(null, organization.id, organization.slug)

  return (
    <WorkspaceFrame email={identity.email} name={organization.name} home={`/cuenta/${slug}`} area="cuenta" links={clientNavigation(slug)}>
      <WorkspaceHeading title={organization.name} description="Tu equipo, tus proyectos y la atención de USERS."
        action={<Link className="workspace-secondary" href={`/cuenta/${slug}/negocio`} prefetch={false}><LayoutGrid size={17} aria-hidden="true" /> Operación del negocio</Link>} />
      <section className="mb-5 grid gap-4 rounded-[22px] bg-[#172017] p-5 text-white sm:grid-cols-[1fr_auto] sm:p-7" aria-labelledby="siguiente">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#a5fa8f]"><CalendarDays size={17} aria-hidden="true" /> {awaiting ? "Para revisar" : "Siguiente hito"}</div>
          <h2 id="siguiente" className="break-words text-2xl font-bold tracking-tight">{next?.title ?? activeProject?.title ?? "Tus próximos pasos aparecerán aquí"}</h2>
          <p className="mt-2 break-words text-sm text-[#c9d5c7]">{next ? [PORTAL_DELIVERABLE_STATUS[next.status], next.dueOn && shortDay(next.dueOn)].filter(Boolean).join(" · ") : activeProject?.targetDate ? shortDay(activeProject.targetDate) : "Consulta tus proyectos o contacta al equipo de USERS."}</p>
        </div>
        <Link className="workspace-action self-center" href={next ? `#entrega-${next.id}` : activeProject ? "#proyectos" : "#soporte"}>
          {next ? "Ver entregable" : activeProject ? "Ver proyecto" : "Ir a soporte"}{next || activeProject ? <ArrowRight size={17} aria-hidden="true" /> : <LifeBuoy size={17} aria-hidden="true" />}
        </Link>
      </section>
      <Relationship portal={portal} submitSupport={submitSupport} organizationId={organization.id} slug={slug} />
    </WorkspaceFrame>
  )
}
