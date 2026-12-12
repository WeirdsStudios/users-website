import { createAdminClient } from "@/lib/supabase-admin"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronLeft, Paperclip } from "lucide-react"
import { CrmShell } from "@/app/crm/CrmShell"
import { WorkspaceCard } from "@/components/workspace/Frame"
import { requireStaffIdentity } from "@/lib/account-auth"
import { readReceived } from "@/lib/workspace/inbox"
import { conversationKey, getConversation } from "@/lib/workspace/conversations"
import { listCrmCompanies } from "@/lib/crm-v1"
import { MailForm } from "./MailForm"
import { replyFromUsers, updateConversation } from "./actions"
import { messageDate } from "@/lib/workspace/dates"

export const dynamic = "force-dynamic"

export default async function ReceivedMessagePage({ params }: { params: Promise<{ id: string }> }) {
  const staff = await requireStaffIdentity()
  const { id } = await params
  const result = await readReceived(id)
  if (result.status === "missing") notFound()
  const mail = result.item
  const [conversation, companies] = mail ? await Promise.all([getConversation(conversationKey(mail), id), listCrmCompanies()]) : [null, []]

  const ownerId = conversation?.thread?.owner_user_id
  const ownerEmail = ownerId === staff.userId ? staff.email : ownerId
    ? (await createAdminClient().auth.admin.getUserById(ownerId)).data.user?.email
    : undefined

  return (
    <CrmShell email={staff.email} title={mail?.subject ?? "Mensaje"}
      action={<Link href="/admin/bandeja" className="workspace-secondary" prefetch={false}><ChevronLeft size={17} aria-hidden="true" /> Bandeja</Link>}>
      <WorkspaceCard title="Correo recibido">
        {mail ? <>
          <dl className="grid gap-2 border-b border-[#e4e8e2] pb-4 text-sm">
            <div className="flex gap-2"><dt className="shrink-0 font-bold">De</dt><dd className="break-all text-[#596458]">{mail.from}</dd></div>
            <div className="flex gap-2"><dt className="shrink-0 font-bold">Para</dt><dd className="break-all text-[#596458]">{mail.to.join(", ")}</dd></div>
            <div className="flex gap-2"><dt className="shrink-0 font-bold">Fecha</dt><dd className="text-[#596458]">{messageDate(mail.createdAt)}</dd></div>
          </dl>
          <div className="my-4 max-w-3xl whitespace-pre-wrap break-words text-sm leading-7">{mail.text || "El mensaje no incluye texto legible."}</div>
          {mail.files.length > 0 && <ul className="my-4 border-t border-[#e4e8e2] pt-3 text-sm">
            {mail.files.map((file) => <li key={file.id} className="flex items-center gap-2 py-1"><Paperclip size={15} aria-hidden="true" /><a className="workspace-link break-all" href={`/admin/bandeja/${id}/adjuntos/${file.id}`}>{file.name}</a></li>)}
          </ul>}
        </> : <p className="workspace-empty">{result.status === "setup" ? "Conecta Resend para consultar este mensaje." : "No se pudo cargar el mensaje. Intenta de nuevo."}</p>}
      </WorkspaceCard>
      {mail && <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <WorkspaceCard title="Conversación y respuesta">
          {conversation?.messages.filter((row) => row.id !== id).map((row) => <article key={row.id} className="border-b border-zinc-200 py-3 text-sm">
            <p className="font-bold">{row.direction === "sent" ? "Respuesta enviada" : "Recibido"} · {messageDate(row.timestamp)}</p>
            {row.direction === "sent" ? <p className="mt-1 whitespace-pre-wrap break-words">{row.body}</p> : <Link className="workspace-link" href={`/admin/bandeja/${row.id}`}>{row.subject}</Link>}
          </article>)}
          {mail.replyEmail && <div className="mt-4">
            <MailForm action={replyFromUsers.bind(null, id)} label="Enviar respuesta">
              <p className="text-sm text-zinc-600">Para {mail.replyEmail}</p>
              <label className="grid gap-1 text-sm font-semibold">Respuesta<textarea name="reply" required maxLength={12000} className="min-h-28 rounded-xl border p-3" /></label>
            </MailForm>
          </div>}
        </WorkspaceCard>
        <WorkspaceCard title="Vincular y dar seguimiento">
          {conversation?.records.map((row) => <p className="mb-2 text-sm" key={row.kind}>
            <Link className="workspace-link" href={row.kind === "task" ? `/admin/proyectos#task-${row.record_id}` : row.kind === "opportunity" ? `/admin/oportunidades#opportunity-${row.record_id}` : `/admin/clientes#request-${row.record_id}`}>
              {row.kind === "task" ? "Ver tarea" : row.kind === "opportunity" ? "Ver oportunidad" : "Ver solicitud"}
            </Link>
          </p>)}
          <MailForm action={updateConversation.bind(null, id)} label="Guardar seguimiento">
            <label className="grid gap-1 text-sm font-semibold">Empresa
              <select name="company" required defaultValue={conversation?.thread?.company_id ?? ""} className="rounded-xl border p-2">
                <option value="">Selecciona empresa</option>
                {companies.filter((company) => company.status !== "archived").map((company) => <option value={company.id} key={company.id}>{company.name}</option>)}
              </select>
            </label>
            <label className="grid gap-1 text-sm font-semibold">Correo del responsable
              <input type="email" name="owner" placeholder="Mi cuenta" className="rounded-xl border p-2" defaultValue={ownerEmail} />
            </label>
            <label className="grid gap-1 text-sm font-semibold">Fecha de seguimiento
              <input type="date" name="due" defaultValue={conversation?.thread?.follow_up_on ?? undefined} className="rounded-xl border p-2" />
            </label>
            <label className="grid gap-1 text-sm font-semibold">Crear registro
              <select name="kind" className="rounded-xl border p-2">
                <option value="">Solo guardar seguimiento</option><option value="task">Tarea</option><option value="opportunity">Oportunidad</option><option value="support">Solicitud visible al cliente</option>
              </select>
            </label>
            <label className="grid gap-1 text-sm font-semibold">Título del registro
              <input name="title" defaultValue={mail.subject} maxLength={200} className="rounded-xl border p-2" />
            </label>
            <label className="grid gap-1 text-sm font-semibold">Resumen del registro
              <textarea name="note" className="min-h-20 rounded-xl border p-2" maxLength={4000} placeholder="Si creas una solicitud, este texto quedará visible en el portal." />
            </label>
          </MailForm>
        </WorkspaceCard>
      </div>}
    </CrmShell>
  )
}
