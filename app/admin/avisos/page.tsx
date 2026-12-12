import { CrmShell } from "@/app/crm/CrmShell"
import { requireStaffIdentity } from "@/lib/account-auth"
import { NoticeList } from "@/components/workspace/NoticeList"

export default async function AgencyNotices() {
  const staff = await requireStaffIdentity()
  return <CrmShell email={staff.email} title="App y avisos"><NoticeList audience="staff" /></CrmShell>
}
