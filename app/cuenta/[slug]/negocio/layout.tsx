import { notFound } from "next/navigation"
import { requireBusinessOrganization } from "@/lib/business-console"
import { requireAccountIdentity } from "@/lib/account-auth"
import { WorkspaceFrame } from "@/components/workspace/Frame"
import { businessNavigation } from "@/components/workspace/client-navigation"

export default async function BusinessLayout({ children, params }: { children: React.ReactNode; params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const identity = await requireAccountIdentity()
  const organization = await requireBusinessOrganization(slug).catch(() => null)
  if (!organization) notFound()
  return <WorkspaceFrame email={identity.email} name={organization.name} home={`/cuenta/${slug}`} area="cuenta" links={businessNavigation(slug)}>{children}</WorkspaceFrame>
}
