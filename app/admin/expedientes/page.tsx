import Link from "next/link"
import { CrmCard, CrmEmpty, CrmField, CrmShell } from "@/app/crm/CrmShell"
import { createAdminClient } from "@/lib/supabase-admin"
import { requireQuoteStaff } from "@/lib/expedientes/server"
import { EXPEDIENTES_ADMIN } from "@/lib/expedientes/shared"
import { listCrmQuotes } from "@/lib/crm-v1"
import { ActionForm } from "./ActionForm"
import { createCase } from "./actions"

export default async function AdminQuoteCases() {
  const staff = await requireQuoteStaff()
  const [dossiers, quotes] = await Promise.all([
    createAdminClient().from("users_quote_cases").select("id,crm_quote_id,closed_at").order("created_at", { ascending: false }),
    listCrmQuotes(),
  ])
  if (dossiers.error) throw new Error("No se pudo cargar la lista de expedientes.")
  const byQuote = new Map(quotes.map((quote) => [quote.id, quote]))
  const openQuotes = quotes.filter((quote) => !dossiers.data.some((item) => item.crm_quote_id === quote.id))

  return (
    <CrmShell email={staff.email} title="Expedientes verificables" description="Publica cotizaciones con QR y administra accesos, entregas e instrucciones de pago de cada pedido.">
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_370px]">
        <div className="space-y-3">
          {dossiers.data.map((item) => {
            const quote = byQuote.get(item.crm_quote_id)
            return <CrmCard key={item.id}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-xs text-zinc-500">{quote?.reference} · {item.closed_at ? "Cerrado" : "Abierto"}</p>
                  <p className="mt-1 font-semibold">{quote?.title ?? "Expediente comercial"}</p>
                  {quote?.companyName && <p className="mt-1 text-sm text-zinc-600">{quote.companyName}</p>}
                </div>
                <Link className="text-sm font-semibold underline underline-offset-4" href={`${EXPEDIENTES_ADMIN}/${item.id}`}>Abrir expediente</Link>
              </div>
            </CrmCard>
          })}
          {!dossiers.data.length && <CrmEmpty>Aún no tienes expedientes.</CrmEmpty>}
        </div>
        <CrmCard>
          <h2 className="text-lg font-semibold">Crear expediente</h2>
          {openQuotes.length ? (
            <ActionForm run={createCase} label="Crear expediente">
              <label className="grid min-w-0 gap-1 text-xs font-semibold text-zinc-700">Cotización en el CRM
                <select className="rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-sm font-normal" name="quote" required defaultValue="">
                  <option value="" disabled>Selecciona una cotización</option>
                  {openQuotes.map((quote) => <option value={quote.id} key={quote.id}>{quote.reference} · {quote.title}</option>)}
                </select>
              </label>
              <CrmField label="Canal acordado previamente con el cliente" name="channel" placeholder="Ej. llamada al contacto registrado" required />
              <CrmField label="Siguiente hito" name="milestone" placeholder="Ej. confirmación de la orden" required />
              <CrmField label="Fecha del hito" name="date" type="date" />
            </ActionForm>
          ) : (
            <p className="mt-3 text-sm leading-6 text-zinc-600">Registra primero una cotización en el <Link className="font-semibold underline" href="/admin/cotizaciones">CRM</Link>.</p>
          )}
        </CrmCard>
      </div>
    </CrmShell>
  )
}
