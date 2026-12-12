import Link from "next/link"
import { notFound } from "next/navigation"
import { CrmShell } from "@/app/crm/CrmShell"
import { createNote } from "@/app/crm/manage-actions"
import { WorkspaceCard } from "@/components/workspace/Frame"
import { requireStaffIdentity } from "@/lib/account-auth"
import { createAdminClient } from "@/lib/supabase-admin"
import { idPattern } from "@/lib/workspace/inbox"

export default async function CompanyWorkspace({ params }: { params: Promise<{ id: string }> }) {
  const staff = await requireStaffIdentity()
  const { id } = await params
  if (!idPattern.test(id)) notFound()
  const db = createAdminClient()
  const { data: company, error } = await db.from("crm_companies").select("name,status,billing_email,phone,organization_id").eq("id", id).maybeSingle()
  if (error) throw Error("No se pudo consultar la empresa.")
  if (!company) notFound()
  const results = await Promise.all([
    db.from("crm_notes").select("id,body,created_at").eq("company_id", id).order("created_at", { ascending: false }).limit(20),
    db.from("crm_projects").select("id,name,status").eq("company_id", id).limit(30),
    db.from("crm_quotes").select("id,title,reference,status").eq("company_id", id).limit(30),
    db.from("crm_invoices").select("id,reference,status").eq("company_id", id).limit(30),
    db.from("users_mail_threads").select("key,follow_up_on,users_mail_messages(id,direction,subject)").eq("company_id", id).order("updated_at", { ascending: false }).limit(30),
    db.from("users_quote_cases").select("id,crm_quotes!inner(company_id,title,reference)").eq("crm_quotes.company_id", id).limit(30),
  ])
  const [notes, projects, quotes, invoices, threads, dossiers] = results
  return <CrmShell email={staff.email} title={company.name} description={[company.billing_email,company.phone].filter(Boolean).join(" · ")}
    action={company.organization_id && <Link className="workspace-secondary" href="/admin/clientes">Administrar portal</Link>}>
    {results.some((result) => result.error) && <p className="mb-4 text-sm text-amber-900">Parte del historial aún no está disponible.</p>}
    <div className="grid gap-4 xl:grid-cols-2">
      <WorkspaceCard title="Conversaciones">
        {threads.data?.map((thread) => {
          const message = thread.users_mail_messages?.find((row) => row.direction === "received")
          return message && <Link key={thread.key} className="workspace-row" href={`/admin/bandeja/${message.id}`}>{message.subject}{thread.follow_up_on && ` · ${thread.follow_up_on}`}</Link>
        })}
        {!threads.data?.length && <p className="workspace-empty">Sin correos vinculados.</p>}
      </WorkspaceCard>
      <WorkspaceCard title="Acuerdos y notas">
        <form action={createNote} className="grid gap-2"><input type="hidden" name="companyId" value={id} />
          <label className="text-sm font-semibold">Nuevo acuerdo<textarea required maxLength={10000} className="mt-1 block w-full rounded-lg border p-2" name="body" /></label>
          <button className="workspace-action">Guardar acuerdo</button>
        </form>
        {notes.data?.map((note) => <p key={note.id} className="workspace-row whitespace-pre-wrap break-words text-sm">{note.body}</p>)}
      </WorkspaceCard>
      <WorkspaceCard title="Proyectos">
        {projects.data?.map((item) => <Link className="workspace-row" key={item.id} href={`/admin/proyectos#project-${item.id}`}>{item.name}</Link>)}
        {!projects.data?.length && <p className="workspace-empty">Sin proyectos registrados.</p>}
      </WorkspaceCard>
      <WorkspaceCard title="Cotizaciones, facturas y expedientes">
        {quotes.data?.map((item) => <Link className="workspace-row" href={`/admin/cotizaciones#quote-${item.id}`} key={item.id}>{item.reference} · {item.title}</Link>)}
        {invoices.data?.map((item) => <Link className="workspace-row" href={`/admin/cotizaciones#invoice-${item.id}`} key={item.id}>{item.reference}</Link>)}
        {dossiers.data?.map((item) => {
          const quote = Array.isArray(item.crm_quotes) ? item.crm_quotes[0] : item.crm_quotes
          return <Link className="workspace-row" key={item.id} href={`/admin/expedientes/${item.id}`}>Expediente · {quote?.reference}</Link>
        })}
        {!quotes.data?.length && !invoices.data?.length && !dossiers.data?.length && <p className="workspace-empty">Sin documentos comerciales registrados.</p>}
      </WorkspaceCard>
    </div>
  </CrmShell>
}
