import Link from "next/link"
import Image from "next/image"
import { Wallet, ShieldCheck, Receipt, RefreshCw, Globe, LifeBuoy, type LucideIcon } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { CTA } from "@/lib/cta"

/**
 * «Lo acordamos por escrito» (COPY_DECK_V2 §2.7). Textos del deck; las cifras
 * (porcentajes, rondas, meses de soporte) salen de siteConfig.terms.
 *
 * VISUAL (C4): icono en círculo por tarjeta; barra de pagos con los dos
 * porcentajes de siteConfig (lista ordenada: se lee igual sin CSS); y una
 * foto a la derecha del título solo desde lg. Por debajo de lg la foto va en
 * display:none y, al ser lazy, no se descarga.
 */
const { payment, revisionRounds, supportIncludedMonths } = siteConfig.terms

const PUNTOS: { titulo: string; icono: LucideIcon; texto: string }[] = [
  {
    titulo: "Pagas por etapas",
    icono: Wallet,
    texto: `${payment.upfront}% al iniciar y ${payment.onDelivery}% cuando apruebas el resultado. El pago final no se libera hasta que lo apruebas.`,
  },
  {
    titulo: "Garantía de aprobación",
    icono: ShieldCheck,
    texto: `Si no lo apruebas, no pagas el ${payment.onDelivery}% final y seguimos ajustando hasta cumplir lo acordado.`,
  },
  {
    titulo: "Precio final",
    icono: Receipt,
    texto: "Todos los precios incluyen IVA. Lo que ves es lo que pagas, y el alcance queda por escrito.",
  },
  {
    titulo: "Tres rondas de revisión",
    icono: RefreshCw,
    texto: `El alcance acordado incluye ${revisionRounds} rondas. Si aparece algo nuevo, se cotiza antes de construirlo.`,
  },
  {
    titulo: "Dominio y hosting incluidos",
    icono: Globe,
    texto: "Dominio y hosting incluidos el primer año. El sitio sigue funcionando si no contratas seguimiento.",
  },
  {
    titulo: "Acompañamiento inicial",
    icono: LifeBuoy,
    texto: `Soporte el ${supportIncludedMonths === 1 ? "primer mes" : `los primeros ${supportIncludedMonths} meses`} después de publicar.`,
  },
]

export default function AcordamosPorEscrito() {
  return (
    <section
      id="acuerdos"
      aria-labelledby="acuerdos-titulo"
      className="bg-[#0A0A0A] text-white py-12 lg:py-20 border-t border-[#1A1A1A]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-3xl">
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#4cfc0f]">
              Sin sorpresas
            </span>
            <h2
              id="acuerdos-titulo"
              className="text-[1.6rem] sm:text-3xl lg:text-[2.5rem] font-bold leading-[1.15] mt-3 text-balance tracking-tight"
            >
              Lo acordamos por escrito antes de empezar.
            </h2>
          </div>
          <div className="hidden lg:block relative shrink-0 w-[360px] xl:w-[420px] aspect-[3/2] rounded-2xl overflow-hidden ring-1 ring-white/10 bg-[#111]">
            <Image
              src="/imgs/circulos/circulo-10.webp"
              alt="Recepcionista con tablet atendiendo a una paciente en un consultorio"
              fill
              loading="lazy"
              sizes="(min-width: 1280px) 420px, 360px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Barra de pagos: anchos y cifras desde siteConfig.terms.payment. */}
        <ol aria-label="Cómo se paga" className="flex gap-1 mt-8 lg:mt-12">
          {[
            { pct: payment.upfront, label: "Al iniciar", fill: "bg-[#4cfc0f]" },
            { pct: payment.onDelivery, label: "Cuando apruebas", fill: "bg-[#4cfc0f]/35" },
          ].map((s) => (
            <li key={s.label} style={{ width: `${s.pct}%` }} className="min-w-0">
              <span aria-hidden="true" className={`block h-2.5 ${s.fill}`} />
              <span className="flex flex-wrap items-baseline gap-x-2 mt-2.5">
                <span className="font-mono text-sm font-bold text-white tnum">{s.pct}%</span>
                <span className="text-[13px] text-[#B0B0B0]">{s.label}</span>
              </span>
            </li>
          ))}
        </ol>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1F1F1F] border border-[#1F1F1F] mt-6 lg:mt-8">
          {PUNTOS.map((p) => (
            <li
              key={p.titulo}
              className="bg-[#0A0A0A] p-5 sm:p-6 lg:p-7 sm:[&:last-child:nth-child(odd)]:col-span-2 lg:[&:last-child:nth-child(3n+2)]:col-span-2"
            >
              <span
                aria-hidden="true"
                className="flex items-center justify-center size-10 rounded-full border border-[#4cfc0f]/40 text-[#4cfc0f]"
              >
                <p.icono className="size-[18px]" strokeWidth={1.75} />
              </span>
              <h3 className="text-lg font-bold mt-4 tracking-tight">{p.titulo}</h3>
              <p className="text-[#B0B0B0] text-sm mt-2 leading-relaxed">{p.texto}</p>
            </li>
          ))}
        </ul>

        <Link
          href="/analisis"
          className="group mt-8 lg:mt-10 w-full sm:w-auto bg-[#4cfc0f] text-black font-bold px-6 py-4 text-[15px] inline-flex items-center justify-center gap-2.5 transition-all hover:shadow-[0_0_32px_rgba(76,252,15,0.4)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {CTA.analizar}
          <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  )
}
