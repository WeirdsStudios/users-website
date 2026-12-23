import Link from "next/link"
import { notFound } from "next/navigation"
import { CrmField, CrmShell, CrmSubmit } from "@/app/crm/CrmShell"
import { createNote, updateCompanyProfile, updateContactProfile } from "@/app/crm/manage-actions"
import { CRM_STATUS_LABELS, formatMoney } from "@/lib/crm-v1"
import { WorkspaceCard } from "@/components/workspace/Frame"
import { requireStaffIdentity } from "@/lib/account-auth"
import { createAdminClient } from "@/lib/supabase-admin"
import { idPattern } from "@/lib/workspace/inbox"

function safeWebsite(value: string | null): string | null {
  if (!value) return null
  try {
    const url = new URL(value)
    return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password ? url.href : null
  } catch { return null }
}

export default async function CompanyWorkspace({ params }: { params: Promise<{ id: string }> }) {
  const staff = await requireStaffIdentity()
  const { id } = await params
  if (!idPattern.test(id)) notFound()
  const db = createAdminClient()
  const { data: company, error } = await db.from("crm_companies").select("name,status,industry,website,billing_email,phone,organization_id").eq("id", id).maybeSingle()
  if (error) throw Error("No se pudo consultar la empresa.")
  if (!company) notFound()
  const results = await Promise.all([
    db.from("crm_notes").select("id,body,created_at").eq("company_id", id).order("created_at", { ascending: false }).limit(20),
    db.from("crm_projects").select("id,name,status").eq("company_id", id).limit(30),
    db.from("crm_quotes").select("id,title,reference,status,total,currency,notes").eq("company_id", id).limit(30),
    db.from("crm_invoices").select("id,reference,status").eq("company_id", id).limit(30),
    db.from("users_mail_threads").select("key,follow_up_on,users_mail_messages(id,direction,subject)").eq("company_id", id).order("updated_at", { ascending: false }).limit(30),
    db.from("users_quote_cases").select("id,crm_quotes!inner(company_id,title,reference)").eq("crm_quotes.company_id", id).limit(30),
    db.from("crm_contacts").select("id,name,email,phone,job_title,is_primary").eq("company_id", id).order("is_primary", { ascending: false }).limit(30),
    db.from("crm_opportunities").select("id,title,stage,amount,currency,description").eq("company_id", id).order("updated_at", { ascending: false }).limit(30),
    db.from("crm_tasks").select("id,title,status,due_on").eq("company_id", id).not("status", "in", "(done,cancelled)").order("due_on", { ascending: true }).limit(30),
  ])
  const [notes, projects, quotes, invoices, threads, dossiers, contacts, opportunities, tasks] = results
  const website = safeWebsite(company.website)
  return <CrmShell email={staff.email} title={company.name} description={[company.billing_email,company.phone].filter(Boolean).join(" · ")}
    action={company.organization_id && <Link className="workspace-secondary" href="/admin/clientes">Administrar portal</Link>}>
    {results.some((result) => result.error) && <p className="mb-4 text-sm text-amber-900">Parte del historial aún no está disponible.</p>}
    <div className="grid gap-4 xl:grid-cols-2">
      <WorkspaceCard title="Datos del negocio">
        <p className="text-sm text-zinc-600">{CRM_STATUS_LABELS.company[company.status as keyof typeof CRM_STATUS_LABELS.company] ?? company.status}</p>
        {website && <a className="workspace-row font-semibold break-all" href={website} target="_blank" rel="noopener noreferrer">Abrir sitio web · {company.website}</a>}
        <form action={updateCompanyProfile} className="grid gap-3">
          <input type="hidden" name="companyId" value={id} />
          <CrmField label="Nombre" name="name" defaultValue={company.name} required />
          <CrmField label="Giro" name="industry" defaultValue={company.industry ?? ""} />
          <CrmField label="Sitio web" name="website" type="url" defaultValue={company.website ?? ""} />
          <CrmField label="Teléfono" name="phone" defaultValue={company.phone ?? ""} />
          <CrmField label="Correo de facturación" name="billingEmail" type="email" defaultValue={company.billing_email ?? ""} />
          <CrmSubmit>Actualizar datos</CrmSubmit>
        </form>
      </WorkspaceCard>
      <WorkspaceCard title="Contactos">
        {contacts.data?.map((contact) => <details key={contact.id} className="workspace-row">
          <summary className="cursor-pointer font-medium">{contact.name}{contact.is_primary ? " · Principal" : ""}</summary>
          <form action={updateContactProfile} className="grid gap-2 mt-3">
            <input type="hidden" name="contactId" value={contact.id} />
            <input type="hidden" name="companyId" value={id} />
            <CrmField label="Nombre" name="name" defaultValue={contact.name} required />
            <CrmField label="Puesto" name="jobTitle" defaultValue={contact.job_title ?? ""} />
            <CrmField label="Correo" name="email" type="email" defaultValue={contact.email ?? ""} />
            <CrmField label="Teléfono" name="phone" defaultValue={contact.phone ?? ""} />
            <CrmSubmit>Actualizar contacto</CrmSubmit>
          </form>
        </details>)}
        {!contacts.data?.length && <p className="workspace-empty">Sin contactos registrados.</p>}
        <Link href="/admin/empresas" className="workspace-secondary">Agregar contacto</Link>
      </WorkspaceCard>
      <WorkspaceCard title="Oportunidades">
        {opportunities.data?.map((item) => <div key={item.id} className="workspace-row">
          <Link className="font-semibold underline" href={`/admin/oportunidades#opportunity-${item.id}`}>{item.title}</Link>
          <p className="text-sm">{CRM_STATUS_LABELS.opportunity[item.stage as keyof typeof CRM_STATUS_LABELS.opportunity] ?? item.stage} · {formatMoney(item.amount === null ? null : Number(item.amount), item.currency)}</p>
          {item.description && <p className="text-xs text-zinc-600 whitespace-pre-wrap break-words">{item.description}</p>}
        </div>)}
        {!opportunities.data?.length && <p className="workspace-empty">Sin oportunidades registradas.</p>}
      </WorkspaceCard>
      <WorkspaceCard title="Próximos seguimientos">
        {tasks.data?.map((item) => <Link key={item.id} className="workspace-row" href={`/admin/proyectos#task-${item.id}`}>{item.title}{item.due_on && ` · ${item.due_on}`}</Link>)}
        {!tasks.data?.length && <p className="workspace-empty">Sin tareas abiertas.</p>}
        <Link className="workspace-secondary" href="/admin/proyectos#nueva-tarea">Crear tarea</Link>
      </WorkspaceCard>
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
        {quotes.data?.map((item) => <div key={item.id} className="workspace-row">
          <Link className="font-semibold underline" href={`/admin/cotizaciones#quote-${item.id}`}>{item.reference} · {item.title}</Link>
          <p className="text-sm">{formatMoney(Number(item.total), item.currency)} · {CRM_STATUS_LABELS.quote[item.status as keyof typeof CRM_STATUS_LABELS.quote] ?? item.status}</p>
          {item.notes && <p className="text-xs text-zinc-600 whitespace-pre-wrap break-words">{item.notes}</p>}
        </div>)}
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
