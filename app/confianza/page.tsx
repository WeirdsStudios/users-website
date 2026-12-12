import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, ScanLine, ShieldCheck } from "lucide-react"
import Header from "@/components/site/Header"
import Footer from "@/components/site/Footer"
import { EXPEDIENTES } from "@/lib/expedientes/shared"
import { siteConfig } from "@/lib/site-config"
import { verifyQuote } from "./actions"

export const metadata: Metadata = {
  title: "Verifica tu cotización | USERS",
  description: "Comprueba el folio, la versión y la vigencia de una cotización emitida por USERS.",
  alternates: { canonical: "/confianza" },
}

export default async function TrustPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const error = (await searchParams).error
  return (
    <>
    <Header />
    <main id="contenido" className="bg-[#0a0a0a] px-5 pb-20 pt-24 text-white sm:pt-32">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.86fr] lg:gap-16">
        <section className="self-center">
          <ShieldCheck aria-hidden="true" className="mb-5 size-9 text-[#4cfc0f]" strokeWidth={1.4} />
          <h1 className="max-w-2xl text-5xl font-bold tracking-tight sm:text-6xl">Verifica tu cotización</h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-zinc-300">Comprueba el folio, la versión y la vigencia en el sitio oficial de USERS.</p>
          <Link href={`/acceso?next=${EXPEDIENTES}`} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#71fb42] underline underline-offset-4">
            Entrar a mi expediente <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </section>
        <section className="rounded-2xl border border-zinc-800 bg-[#121413] p-6 sm:p-9">
          <ScanLine className="size-6 text-zinc-400" aria-hidden="true" strokeWidth={1.5} />
          <h2 className="mt-4 text-2xl font-semibold">Consulta por QR</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-400">Escanea el QR del PDF con tu teléfono o pega aquí el enlace que aparece en la cotización.</p>
          <form action={verifyQuote} className="mt-5 space-y-3">
            <label className="block text-sm font-medium" htmlFor="verification-code">Enlace de verificación</label>
            <input className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-3 text-sm" id="verification-code" name="code" maxLength={150} placeholder="https://www.users.mx/verificar/…" required />
            {error === "codigo" && <p role="alert" className="text-sm text-red-300">Pega el enlace completo que aparece en el PDF.</p>}
            <button type="submit" className="rounded-lg bg-[#4cfc0f] px-4 py-3 text-sm font-bold text-black">Verificar cotización</button>
          </form>
        </section>
        <section className="border-t border-zinc-800 pt-6 lg:col-span-2">
          <h2 className="text-xl font-semibold">Haza Munguía</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">Fundador de USERS. Si necesitas confirmar quién te atiende o verificar las instrucciones antes de transferir, pide una videollamada desde nuestro correo oficial.</p>
          <a href={`mailto:${siteConfig.contact.email}`} className="mt-3 inline-block text-sm font-semibold text-[#71fb42] underline underline-offset-4">{siteConfig.contact.email}</a>
        </section>
      </div>
    </main>
    <Footer />
    </>
  )
}
