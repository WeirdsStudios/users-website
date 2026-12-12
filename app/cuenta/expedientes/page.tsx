import Link from "next/link"
import { signOut } from "@/app/acceso/actions"
import { listCustomerQuoteCases, requireQuoteCustomer } from "@/lib/expedientes/server"
import { EXPEDIENTES } from "@/lib/expedientes/shared"

export default async function CustomerQuotes() {
  const identity = await requireQuoteCustomer()
  const dossiers = await listCustomerQuoteCases(identity)
  return (
    <main id="contenido" className="min-h-[70vh] bg-zinc-950 px-5 py-14 text-white">
      <div className="mx-auto max-w-4xl">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-zinc-800 pb-6">
          <div>
            <Link href="/cuenta" className="text-sm text-zinc-400 hover:text-white">← Mi cuenta</Link>
            <h1 className="mt-3 text-4xl font-bold tracking-tight">Mis expedientes</h1>
            <p className="mt-2 text-sm text-zinc-400">{identity.email}</p>
          </div>
          <form action={signOut}><button type="submit" className="rounded-lg border border-zinc-700 px-4 py-2 text-sm">Cerrar sesión</button></form>
        </header>
        {dossiers.length ? (
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {dossiers.map((dossier) => (
              <li key={dossier.case_id}>
                <Link prefetch={false} href={`${EXPEDIENTES}/${dossier.case_id}`} className="block rounded-2xl border border-zinc-800 bg-zinc-900 px-5 py-4 hover:border-[#4cfc0f]">
                  <p className="font-semibold">{dossier.title}</p>
                  <p className="mt-1 font-mono text-xs text-zinc-400">{dossier.reference}</p>
                </Link>
              </li>
            ))}
          </ul>
        ) : <p className="mt-7 rounded-2xl border border-zinc-800 bg-zinc-900 p-5 text-zinc-300">Todavía no tienes expedientes publicados para este correo.</p>}
      </div>
    </main>
  )
}
