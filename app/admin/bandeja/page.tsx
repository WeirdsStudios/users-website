import Link from "next/link"
import { ArrowDown, ArrowUpRight, Inbox, Paperclip } from "lucide-react"
import { CrmShell } from "@/app/crm/CrmShell"
import { requireStaffIdentity } from "@/lib/account-auth"
import { listReceived } from "@/lib/workspace/inbox"
import { messageDate } from "@/lib/workspace/dates"
import { WorkspaceCard } from "@/components/workspace/Frame"

export const dynamic = "force-dynamic"

export default async function InboxPage({ searchParams }: { searchParams: Promise<{ after?: string }> }) {
  const staff = await requireStaffIdentity()
  const { after } = await searchParams
  const result = await listReceived(typeof after === "string" ? after : undefined)
  return (
    <CrmShell email={staff.email} title="Bandeja" description="Correo entrante de los buzones conectados a USERS.">
      <WorkspaceCard title="Recibidos"
        action={after ? <Link href="/admin/bandeja" className="workspace-link">Ir a los más recientes</Link> : undefined}>
        {result.status === "setup" && <p className="workspace-empty">La bandeja está lista para conectar los buzones de Resend.</p>}
        {result.status === "unavailable" && <p className="workspace-empty">Resend no respondió. Revisa el acceso a la bandeja o intenta de nuevo.</p>}
        {result.status === "ok" && result.items.length === 0 && <p className="workspace-empty">No hay mensajes recibidos para estos buzones.</p>}
        {result.items.length > 0 && <ul>
          {result.items.map((message) => <li key={message.id}>
            <Link className="workspace-row hover:bg-[#f8faf7]" href={`/admin/bandeja/${message.id}`} prefetch={false}>
              <span className="workspace-icon"><Inbox size={18} aria-hidden="true" /></span>
              <div className="min-w-0 flex-1">
                <p className="break-words text-sm font-bold">{message.subject}</p>
                <p className="mt-0.5 truncate text-xs text-[#596458]">{message.from}</p>
                <p className="mt-1 text-xs text-[#596458] sm:hidden">{messageDate(message.createdAt)}</p>
              </div>
              {message.attachments > 0 && <Paperclip size={16} aria-label={`${message.attachments} adjuntos`} className="shrink-0 text-[#596458]" />}
              <time dateTime={message.createdAt} className="hidden whitespace-nowrap text-xs text-[#596458] sm:block">{messageDate(message.createdAt)}</time>
              <ArrowUpRight size={16} aria-hidden="true" className="shrink-0" />
            </Link>
          </li>)}
        </ul>}
        {result.next && <Link href={`/admin/bandeja?after=${result.next}`} className="workspace-secondary mt-4" prefetch={false}>Mensajes anteriores<ArrowDown size={16} aria-hidden="true" /></Link>}
      </WorkspaceCard>
    </CrmShell>
  )
}
