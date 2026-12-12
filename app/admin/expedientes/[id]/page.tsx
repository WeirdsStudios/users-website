import Link from "next/link"
import { CrmCard, CrmField, CrmSelect, CrmShell } from "@/app/crm/CrmShell"
import { readStaffQuoteCase, requireQuoteStaff } from "@/lib/expedientes/server"
import { DOCUMENT_KINDS, EXPEDIENTES, EXPEDIENTES_ADMIN, displayDate, displayMoney, mexicoDate, officialVerificationUrl } from "@/lib/expedientes/shared"
import { ActionForm } from "../ActionForm"
import {
  addDocument, closeCase, grantAccess, issueBankInstructions, publishVersion, revokeAccess, revokeVersion, updateMilestone,
} from "../actions"

const input = "rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-sm font-normal text-zinc-950"
const link = "font-semibold underline decoration-zinc-400 underline-offset-4 hover:decoration-current"

export default async function StaffQuoteCase({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const staff = await requireQuoteStaff()
  const { record, versions, documents, bank, access, source } = await readStaffQuoteCase(id)
  const current = versions[0]
  const path = `${EXPEDIENTES}/${id}`
  const closed = Boolean(record.closed_at)

  return (
    <CrmShell email={staff.email} title={current?.title ?? source.title} description={`${source.reference} · ${closed ? "Cerrado" : "Abierto"}`}>
      <Link href={EXPEDIENTES_ADMIN} className={`mb-5 inline-block text-sm ${link}`}>← Expedientes</Link>
      <div className="grid items-start gap-5 xl:grid-cols-2">
        <div className="space-y-5">
          <CrmCard>
            <h2 className="text-lg font-semibold">Versiones publicadas</h2>
            {versions.length ? (
              <ul className="mt-3 divide-y divide-zinc-200">
                {versions.map((version, index) => (
                  <li className="py-3" key={version.id}>
                    <div className="flex flex-wrap justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold">Versión {version.version} · {displayMoney(version.total, version.currency)}</p>
                        <p className="mt-1 text-xs text-zinc-600">{version.revoked_at ? "Retirada" : index ? "Reemplazada" : version.valid_until < mexicoDate() ? "Vencida" : "Vigente"} · {displayDate(version.valid_until)}</p>
                      </div>
                      {!closed && !version.revoked_at && index === 0 &&
                        <form action={revokeVersion.bind(null, id, version.id)}>
                          <button type="submit" className="rounded-lg border border-zinc-300 px-2 py-1 text-xs font-semibold text-red-800">Retirar versión</button>
                        </form>}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-4 text-sm">
                      <a className={link} href={`${path}/${version.id}.pdf`}>PDF con QR</a>
                      <a className={link} href={officialVerificationUrl(version.verification_code)}>Enlace público</a>
                    </div>
                  </li>
                ))}
              </ul>
            ) : <p className="mt-3 text-sm text-zinc-600">Publica una versión para generar su PDF y su QR.</p>}
            {!closed && (
              <details className="mt-4 rounded-xl border border-zinc-200 p-4" open={!current}>
                <summary className="cursor-pointer text-sm font-semibold">{current ? "Publicar siguiente versión" : "Publicar primera versión"}</summary>
                <ActionForm run={publishVersion.bind(null, id)} label="Publicar versión">
                  <CrmField name="title" label="Título" defaultValue={current?.title ?? source.title} required />
                  <label className="grid gap-1 text-xs font-medium text-zinc-700">Alcance
                    <textarea className={input} name="scope" rows={4} maxLength={2500} defaultValue={current?.scope} required />
                  </label>
                  <label className="grid gap-1 text-xs font-medium text-zinc-700">Condiciones de pago y entrega
                    <textarea className={input} name="terms" rows={4} maxLength={2500} defaultValue={current?.terms} required />
                  </label>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="grid gap-1 text-xs font-medium text-zinc-700">Subtotal
                      <input className={input} name="subtotal" type="number" min="0" step="0.01" defaultValue={current?.subtotal ?? source.subtotal} required />
                    </label>
                    <label className="grid gap-1 text-xs font-medium text-zinc-700">Impuestos
                      <input className={input} name="tax" type="number" min="0" step="0.01" defaultValue={current?.tax ?? source.tax} required />
                    </label>
                  </div>
                  <CrmField name="validUntil" label="Vigente hasta" type="date" defaultValue={current?.valid_until ?? source.valid_until ?? undefined} required />
                </ActionForm>
              </details>
            )}
          </CrmCard>
          <CrmCard>
            <h2 className="text-lg font-semibold">Documentos</h2>
            {documents.length > 0 && <ul className="mt-3 space-y-2 text-sm">
              {documents.map((document) => <li key={document.id}><a className={link} href={`${path}/${document.id}`}>{document.title}</a> <span className="text-zinc-500">· {DOCUMENT_KINDS[document.kind]}</span></li>)}
            </ul>}
            {!closed && (
              <ActionForm run={addDocument.bind(null, id)} label="Agregar documento">
                <CrmSelect label="Tipo" name="kind" options={Object.entries(DOCUMENT_KINDS)} />
                <CrmField label="Nombre para el cliente" name="title" required />
                <label className="grid gap-1 text-xs font-medium text-zinc-700">Archivo de hasta 4 MB
                  <input className={input} name="file" type="file" accept=".pdf,.xml" required />
                </label>
                <p className="text-xs text-zinc-600">Usa la sección de instrucciones bancarias para documentos con cuenta o CLABE.</p>
              </ActionForm>
            )}
          </CrmCard>
        </div>
        <div className="space-y-5">
          <CrmCard>
            <h2 className="text-lg font-semibold">Siguiente hito</h2>
            {record.closed_at ? <p className="mt-2 text-sm text-zinc-600">Cerrado el {displayDate(record.closed_at)}</p> : (
              <ActionForm run={updateMilestone.bind(null, id)} label="Guardar hito">
                <CrmField label="Qué sigue" name="milestone" defaultValue={record.next_milestone} required />
                <CrmField label="Fecha" name="date" type="date" defaultValue={record.milestone_on ?? undefined} />
              </ActionForm>
            )}
          </CrmCard>
          <CrmCard>
            <h2 className="text-lg font-semibold">Accesos individuales</h2>
            <ul className="mt-3 divide-y divide-zinc-200 text-sm">
              {access.map((person) => (
                <li key={person.user_id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                  <span className="min-w-0 break-all">{person.email} <span className="text-xs text-zinc-600">· {person.revoked_at ? "Revocado" : "Habilitado"}</span></span>
                  {!person.revoked_at && <form action={revokeAccess.bind(null, id, person.user_id)}>
                    <button type="submit" className="rounded-lg border border-zinc-300 px-2 py-1 text-xs font-semibold text-red-800">Revocar acceso</button>
                  </form>}
                </li>
              ))}
            </ul>
            <ActionForm run={grantAccess.bind(null, id)} label="Preparar acceso">
              <CrmField label="Correo individual del cliente" name="email" type="email" required />
              <label className="flex items-start gap-2 text-xs text-zinc-700"><input type="checkbox" name="mode" value="recovery" className="mt-0.5" /> Crear enlace de recuperación si ya tiene cuenta</label>
            </ActionForm>
          </CrmCard>
          <CrmCard>
            <h2 className="text-lg font-semibold">Instrucciones bancarias</h2>
            <p className="mt-2 text-sm text-zinc-600">Canal registrado: <span className="font-medium text-zinc-900">{record.trusted_channel}</span></p>
            {bank && <p className="mt-2 text-sm text-zinc-600">Versión {bank.version} · {bank.confirmed_at ? "Confirmada" : bank.canConfirm ? "Pendiente de confirmación" : "Confirmación vencida o bloqueada"}</p>}
            {!closed && <ActionForm run={issueBankInstructions.bind(null, id)} label={bank ? "Registrar nuevo documento y bloquear pagos" : "Registrar instrucciones y generar código"}>
              <label className="grid gap-1 text-xs font-medium text-zinc-700">Documento bancario actualizado (PDF)
                <input className={input} name="file" type="file" accept=".pdf" required />
              </label>
              <label className="flex items-start gap-2 text-sm text-zinc-700"><input required type="checkbox" name="accepted" className="mt-1" /> Entregaré el código por el canal que el cliente ya conoce.</label>
            </ActionForm>}
          </CrmCard>
          <CrmCard>
            <h2 className="text-lg font-semibold">Expediente final</h2>
            {closed ? (
              <a className={`mt-3 inline-block text-sm ${link}`} href={`${path}/expediente.zip`}>Descargar ZIP</a>
            ) : (
              <ActionForm run={closeCase.bind(null, id)} label="Cerrar expediente">
                <label className="flex items-start gap-2 text-sm text-zinc-700"><input required type="checkbox" name="accepted" className="mt-1" /> Confirmo que los documentos finales están completos y listos para descargar.</label>
              </ActionForm>
            )}
          </CrmCard>
        </div>
      </div>
    </CrmShell>
  )
}
