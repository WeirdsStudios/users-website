import Link from "next/link"
import Image from "next/image"
import { ClipboardCheck, Tag, Megaphone, ScanSearch, type LucideIcon } from "lucide-react"
import { siteConfig, getConsultoria, monto } from "@/lib/site-config"

/**
 * Teaser de consultoría (COPY_DECK_V2 §2.6). El precio del chip sale de
 * siteConfig. «Ver la consultoría →» apunta a /consultoria y solo se pinta
 * cuando esa página existe (siteConfig.consultoria.pagina): mientras tanto no
 * se manda a nadie a un 404.
 *
 * VISUAL (C4): icono por chip y circulo-02 junto al H2 (48 px en móvil,
 * 64 desde sm, 80 desde lg). Bajo el pliegue: lazy. La foto es 1000×714
 * (1.4:1), así que `sizes` pide 1.4 × el diámetro.
 */
const CHIPS: { texto: string; icono: LucideIcon }[] = [
  { texto: `Diagnóstico desde ${monto(getConsultoria("diagnostico-experto").priceIncIva)}`, icono: ClipboardCheck },
  { texto: "Precios y oferta", icono: Tag },
  { texto: "Plan de marketing", icono: Megaphone },
  { texto: "Revisión de tu sitio", icono: ScanSearch },
]

export default function ConsultoriaTeaser() {
  const pagina = siteConfig.consultoria.pagina
  return (
    <section
      id="consultoria"
      aria-labelledby="consultoria-titulo"
      className="bg-white py-12 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#0A0A0A]/60">
              Antes de invertir
            </span>
            <div className="flex items-center gap-4 lg:gap-5 mt-3">
              <span className="relative block size-12 sm:size-16 lg:size-20 shrink-0 rounded-full overflow-hidden bg-[#F7F7F5] ring-1 ring-[#E2E2DE]">
                <Image
                  src="/imgs/circulos/circulo-02.webp"
                  alt="Estilista mostrando a su clienta el resultado con un espejo"
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 112px, (min-width: 640px) 90px, 68px"
                  className="object-cover"
                  style={{ objectPosition: "60% 40%" }}
                />
              </span>
              <h2
                id="consultoria-titulo"
                className="text-[1.6rem] sm:text-3xl lg:text-[2.5rem] font-bold text-[#0A0A0A] leading-[1.15] text-balance tracking-tight"
              >
                Ordena tu negocio antes de invertir en tecnología.
              </h2>
            </div>
            <p className="text-[#4A4A4A] text-[15px] lg:text-lg mt-4 leading-relaxed max-w-2xl">
              Sesiones con un experto para decidir qué vender, a cuánto y cómo
              promoverlo. Siempre sales con un plan por escrito.
            </p>
          </div>

          <div className="lg:col-span-5 mt-6 lg:mt-0">
            <ul className="flex flex-wrap gap-1.5">
              {CHIPS.map((c) => (
                <li
                  key={c.texto}
                  className="inline-flex items-center gap-1.5 border border-[#D8D8D2] bg-[#F7F7F5] px-2.5 py-1.5 text-[13px] text-[#0A0A0A]"
                >
                  <c.icono aria-hidden="true" className="size-3.5 shrink-0 text-[#1F7A00]" strokeWidth={2} />
                  {c.texto}
                </li>
              ))}
            </ul>
            {pagina && (
              <Link
                href={pagina}
                className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-[#0A0A0A] border-b border-[#0A0A0A]/25 pb-0.5 transition-colors hover:text-[#1F7A00] hover:border-[#1F7A00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F7A00]"
              >
                Ver la consultoría
                <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
