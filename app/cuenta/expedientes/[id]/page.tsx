import Link from "next/link"
import { readCustomerQuoteCase, requireQuoteCustomer } from "@/lib/expedientes/server"
import { DOCUMENT_KINDS, EXPEDIENTES, displayDate, displayMoney, mexicoDate } from "@/lib/expedientes/shared"
import BankConfirmation from "./BankConfirmation"

const panel = "rounded-2xl border border-zinc-800 bg-zinc-900 p-5 sm:p-6"
const fileLink = "font-semibold text-[#71fb42] underline decoration-[#71fb42]/40 underline-offset-4 hover:decoration-current"

export default async function CustomerQuote({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const identity = await requireQuoteCustomer()
  const { record, versions, documents, bank } = await readCustomerQuoteCase(id, identity)
  const quote = versions[0]
  const url = `${EXPEDIENTES}/${id}`
  const closed = Boolean(record.closed_at)
  const valid = !quote.revoked_at && quote.valid_until >= mexicoDate()
  const quoteStatus = quote.revoked_at ? "Retirada" : valid ? "Vigente" : "Vencida"

  return (
    <main id="contenido" className="min-h-screen bg-zinc-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <Link href={EXPEDIENTES} className="text-sm text-zinc-400 hover:text-white">← Mis expedientes</Link>
        <header className="mt-5 flex flex-wrap items-end justify-between gap-5 border-b border-zinc-800 pb-6">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wide text-[#71fb42]">{quote.reference} · Versión {quote.version}</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">{quote.title}</h1>
            <p className="mt-3 text-sm text-zinc-400">{quote.customer}</p>
          </div>
          {closed && <a href={`${url}/expediente.zip`} className="rounded-lg bg-[#4cfc0f] px-4 py-3 text-sm font-bold text-black">Descargar expediente ZIP</a>}
        </header>
        <section className="mt-6 rounded-2xl border border-[#4cfc0f]/30 bg-[#4cfc0f]/[0.07] p-5 sm:p-7" aria-labelledby="hito">
          <h2 id="hito" className="text-sm font-semibold text-[#71fb42]">{closed ? "Expediente cerrado" : "Siguiente hito"}</h2>
          <p className="mt-2 whitespace-pre-wrap text-xl font-semibold">
            {record.closed_at ? `Cerrado el ${displayDate(record.closed_at)}` : record.next_milestone}
          </p>
          {!closed && record.milestone_on && <p className="mt-2 text-sm text-zinc-300">{displayDate(record.milestone_on)}</p>}
        </section>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <section className={panel}>
            <h2 className="text-xl font-semibold">Cotización</h2>
            <p className="mt-3 text-2xl font-bold">{displayMoney(quote.total, quote.currency)}</p>
            <p className="mt-1 text-sm text-zinc-300">{quoteStatus} · Fecha de vigencia {displayDate(quote.valid_until)}</p>
            <a className={`mt-4 inline-block text-sm ${fileLink}`} href={`${url}/${quote.id}.pdf`}>Descargar PDF oficial con QR</a>
            <Link className="mt-3 block text-sm text-zinc-300 underline underline-offset-4" href={`/verificar/${quote.verification_code}`}>Consultar verificación pública</Link>
            {versions.length > 1 && (
              <details className="mt-5 border-t border-zinc-800 pt-4 text-sm">
                <summary className="cursor-pointer font-medium">Versiones anteriores</summary>
                <ul className="mt-3 space-y-2">
                  {versions.slice(1).map((version) => <li key={version.id}>
                    <a className={fileLink} href={`${url}/${version.id}.pdf`}>Versión {version.version}</a>
                    <span className="ml-2 text-zinc-400">{version.revoked_at ? "Retirada" : "Reemplazada"}</span>
                  </li>)}
                </ul>
              </details>
            )}
          </section>
          <section className={panel}>
            <h2 className="text-xl font-semibold">Instrucciones bancarias</h2>
            {bank && valid && !closed ? (
              bank.confirmed_at ? (
                <>
                  <p className="mt-3 text-sm text-zinc-300">Versión {bank.version} confirmada.</p>
                  <a href={`${url}/instrucciones-bancarias.pdf`} className={`mt-4 inline-block text-sm ${fileLink}`}>Descargar instrucciones confirmadas</a>
                </>
              ) : (
                <>
                  <p className="mt-3 text-sm leading-6 text-zinc-300">Las instrucciones de pago están bloqueadas. Confirma el código que recibas por el canal acordado.</p>
                  <p className="mt-2 break-words text-sm font-medium text-zinc-100">{record.trusted_channel}</p>
                  {bank.canConfirm ? <BankConfirmation id={id} /> : <p className="mt-3 text-sm text-amber-200">Pide un nuevo código a tu contacto por ese mismo canal.</p>}
                </>
              )
            ) : <p className="mt-3 text-sm leading-6 text-zinc-300">{closed ? "Consulta el ZIP para conservar el expediente del pedido." : "Las instrucciones estarán disponibles cuando exista una versión de pago que puedas confirmar."}</p>}
          </section>
          <section className={`${panel} md:col-span-2`}>
            <h2 className="text-xl font-semibold">Documentos</h2>
            {documents.length ? (
              <ul className="mt-3 divide-y divide-zinc-800">
                {documents.map((document) => (
                  <li key={document.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                    <div>
                      <p className="font-medium">{document.title}</p>
                      <p className="mt-1 text-xs text-zinc-400">{DOCUMENT_KINDS[document.kind]}</p>
                    </div>
                    <a className={`text-sm ${fileLink}`} href={`${url}/${document.id}`} aria-label={`Descargar ${document.title}`}>Descargar</a>
                  </li>
                ))}
              </ul>
            ) : <p className="mt-3 text-sm text-zinc-400">Los contratos y comprobantes se mostrarán aquí al incorporarse al expediente.</p>}
          </section>
        </div>
      </div>
    </main>
  )
}
