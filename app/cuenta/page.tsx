import Link from "next/link"
import { ArrowUpRight, Building2, MoveRight } from "lucide-react"
import { listAccountOrganizations, requireAccountIdentity } from "@/lib/account-auth"
import { WorkspaceFrame, WorkspaceHeading } from "@/components/workspace/Frame"
import { clientNavigation } from "@/components/workspace/client-navigation"

export default async function AccountPage() {
  const identity = await requireAccountIdentity()
  const organizations = await listAccountOrganizations()
  const first = organizations[0]

  return (
    <WorkspaceFrame email={identity.email} name="Portal de clientes" home="/cuenta" area="cuenta" links={clientNavigation()}>
      <WorkspaceHeading title="Tu espacio en USERS" description="Consulta avances, entregas y solicitudes de tus proyectos." />
      {first ? <>
        {organizations.length === 1 ? (
          <section className="mb-5 rounded-[22px] bg-[#172017] p-6 text-white sm:p-8">
            <Building2 className="mb-4 text-[#9efe82]" size={24} aria-hidden="true" />
            <h2 className="break-words text-3xl font-bold tracking-tight">{first.name}</h2>
            <Link className="workspace-action mt-5" href={`/cuenta/${first.slug}`} prefetch={false}>Abrir mi portal <MoveRight size={17} aria-hidden="true" /></Link>
          </section>
        ) : (
          <ul aria-label="Tus organizaciones" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {organizations.map((organization) => (
              <li key={organization.id}>
                <Link className="workspace-card flex items-center gap-3 transition-colors hover:border-[#68bd52]" href={`/cuenta/${organization.slug}`} prefetch={false}>
                  <span className="workspace-icon"><Building2 size={19} aria-hidden="true" /></span>
                  <span className="min-w-0 flex-1 break-words text-base font-bold">{organization.name}</span>
                  <ArrowUpRight size={18} className="shrink-0" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </> : <p className="workspace-card text-sm text-[#596458]">Tu cuenta ya está activa. Aquí aparecerán tus espacios cuando USERS los habilite.</p>}
    </WorkspaceFrame>
  )
}
