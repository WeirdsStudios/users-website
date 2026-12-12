import Link from "next/link"
import { ArrowUpRight, FileText, Package, ShoppingBag, Users } from "lucide-react"
import { createSupportRequest } from "../actions"
import { getClientPortalData } from "@/lib/client-portal"
import { getBusinessData, money, requireBusinessOrganization } from "@/lib/business-console"
import { WorkspaceHeading } from "@/components/workspace/Frame"
import { Relationship } from "@/components/workspace/Relationship"

export default async function BusinessHome({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const organization = await requireBusinessOrganization(slug)
  const [business, portal] = await Promise.all([getBusinessData(organization.id), getClientPortalData(organization.id)])
  const completed = business.sales.filter((sale) => sale.status === "completed")
  const submitSupport = createSupportRequest.bind(null, organization.id, organization.slug)
  const metrics = [
    { label: "Productos activos", value: business.products.filter((product) => product.status === "active").length, route: "catalogo", Icon: Package },
    { label: "Clientes activos", value: business.customers.filter((customer) => customer.status === "active").length, route: "clientes", Icon: Users },
    { label: "Cotizaciones recientes", value: business.quotes.length, route: "cotizaciones", Icon: FileText },
    { label: "Importe de ventas recientes", value: money(completed.reduce((sum, sale) => sum + sale.totalCents, 0)), route: "ventas", Icon: ShoppingBag },
  ]

  return <>
    <WorkspaceHeading title="Operación del negocio" description={organization.name}
      action={<Link className="workspace-action" href={`/cuenta/${slug}/negocio/ventas`} prefetch={false}>Registrar venta</Link>} />
    <div className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
      {metrics.map(({ label, value, route, Icon }) => (
        <Link key={route} href={`/cuenta/${slug}/negocio/${route}`} prefetch={false} className="workspace-card hover:border-[#68bd52]">
          <div className="flex justify-between gap-2 text-[#31612b]"><Icon size={18} aria-hidden="true" /><ArrowUpRight size={16} aria-hidden="true" /></div>
          <p className="mt-3 break-words text-2xl font-bold tracking-tight tabular-nums">{value}</p>
          <p className="mt-1 text-xs font-semibold text-[#596458]">{label}</p>
        </Link>
      ))}
    </div>
    <Relationship portal={portal} submitSupport={submitSupport} organizationId={organization.id} slug={slug} />
  </>
}
