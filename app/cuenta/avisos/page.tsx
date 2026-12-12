import { requireAccountIdentity } from "@/lib/account-auth"
import { WorkspaceFrame, WorkspaceHeading } from "@/components/workspace/Frame"
import { clientNavigation } from "@/components/workspace/client-navigation"
import { NoticeList } from "@/components/workspace/NoticeList"

export default async function CustomerNotices() {
  const identity = await requireAccountIdentity()
  return <WorkspaceFrame email={identity.email} name="Portal de clientes" home="/cuenta" area="cuenta" links={clientNavigation()}>
    <WorkspaceHeading title="App y avisos" />
    <NoticeList audience="client" />
  </WorkspaceFrame>
}
