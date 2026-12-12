import Link from "next/link"
import { revalidatePath } from "next/cache"
import { ArrowUpRight, Bell, CheckCheck } from "lucide-react"
import { listWorkspaceNotices, markWorkspaceNotices, type Audience } from "@/lib/workspace/notices"
import { messageDate } from "@/lib/workspace/dates"
import { WorkspaceCard } from "./Frame"
import { InstallControls } from "./InstallControls"

async function markRead(audience: Audience, form: FormData) {
  "use server"
  const ids = form.getAll("item").filter((item): item is string => typeof item === "string")
  await markWorkspaceNotices(audience, ids)
  revalidatePath(audience === "staff" ? "/admin/avisos" : "/cuenta/avisos")
}

export async function NoticeList({ audience }: { audience: Audience }) {
  const items = await listWorkspaceNotices(audience)
  const unread = (items ?? []).filter((item) => item.unread)
  return <>
    <WorkspaceCard title="Avisos recientes" className="mb-4"
      action={unread.length ? <form action={markRead.bind(null, audience)}>
        {unread.map((item) => <input key={item.id} type="hidden" name="item" value={item.id} />)}
        <button type="submit" className="workspace-secondary"><CheckCheck size={16} aria-hidden="true" /> Marcar como leídos</button>
      </form> : undefined}>
      {items?.length ? <ul>{items.map((item) => <li key={item.id} className="workspace-row">
        <Link href={item.href} prefetch={false} className="flex min-w-0 flex-1 items-center gap-3 hover:underline">
          <span className={`workspace-icon ${item.unread ? "!bg-[#dff9d5]" : ""}`}><Bell size={17} aria-hidden="true" /></span>
          <span className="min-w-0 flex-1">
            <span className="block break-words text-sm font-bold">{item.title}</span>
            {item.detail && <span className="mt-0.5 block break-words text-sm text-[#596458]">{item.detail}</span>}
            <span className="mt-1 block text-xs text-[#596458]">{messageDate(item.created_at)}</span>
          </span>
          <ArrowUpRight size={17} className="shrink-0" aria-hidden="true" />
        </Link>
      </li>)}</ul> : <p className="workspace-empty">{items === null ? "Los avisos se habilitarán al activar el almacenamiento de este entorno." : "Todavía no hay avisos."}</p>}
    </WorkspaceCard>
    <InstallControls audience={audience} unread={unread.length} />
  </>
}
