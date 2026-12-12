import type { Metadata } from "next"
import Link from "next/link"
import { BadgeCheck, CircleAlert, ScanLine } from "lucide-react"
import { getPublicVerification } from "@/lib/expedientes/server"
import { EXPEDIENTES, displayDate } from "@/lib/expedientes/shared"

export const metadata: Metadata = {
  title: "Resultado de verificación | USERS",
  robots: { index: false, follow: false },
}

const statusCopy = {
  valid: ["Cotización vigente", "El folio y esta versión coinciden con el registro oficial de USERS."],
  expired: ["Cotización vencida", "Solicita una versión vigente a tu contacto en USERS antes de autorizar el pago."],
  superseded: ["Versión reemplazada", "Se publicó otra versión. Consulta la cotización actual en tu expediente."],
  revoked: ["Versión retirada", "Confirma la operación con tu contacto de USERS antes de transferir."],
} as const

export default async function VerificationPage({ params }: { params: Promise<{ codigo: string }> }) {
  const { codigo } = await params
  const quote = await getPublicVerification(codigo)
  const [title, message] = quote ? statusCopy[quote.status] : ["Cotización sin verificar", "Revisa el enlace del PDF o confirma el folio con tu contacto de USERS."]
  const valid = quote?.status === "valid"

  return (
    <main id="contenido" className="min-h-[65vh] bg-zinc-950 px-5 pb-14 pt-24 text-white sm:pt-32">
      <section className="mx-auto max-w-xl rounded-2xl border border-zinc-800 bg-zinc-900 p-6 sm:p-9">
        {valid ? <BadgeCheck className="size-10 text-[#4cfc0f]" aria-hidden="true" /> :
          quote ? <CircleAlert className="size-10 text-amber-300" aria-hidden="true" /> : <ScanLine className="size-10 text-zinc-400" aria-hidden="true" />}
        <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-3 text-sm leading-6 text-zinc-300">{message}</p>
        {quote && (
          <dl className="mt-6 divide-y divide-zinc-800 border-t border-zinc-800 text-sm">
            <div className="flex flex-wrap justify-between gap-2 py-3"><dt className="text-zinc-400">Folio</dt><dd className="break-all font-mono font-semibold">{quote.reference}</dd></div>
            <div className="flex justify-between gap-2 py-3"><dt className="text-zinc-400">Versión</dt><dd className="font-semibold">{quote.version}</dd></div>
            <div className="flex justify-between gap-2 py-3"><dt className="text-zinc-400">Fecha de vigencia</dt><dd className="font-semibold">{displayDate(quote.validUntil)}</dd></div>
          </dl>
        )}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          {quote && <Link className="rounded-lg bg-[#4cfc0f] px-4 py-2.5 text-sm font-bold text-black" href={`/acceso?next=${EXPEDIENTES}`}>Consultar expediente privado</Link>}
          <Link className="text-sm text-zinc-300 underline underline-offset-4" href="/confianza">Verificar otro enlace</Link>
        </div>
      </section>
    </main>
  )
}
