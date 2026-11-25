import Link from "next/link"
import { siteConfig, getConsultoria, monto } from "@/lib/site-config"

/**
 * Teaser de consultoría (COPY_DECK_V2 §2.6). El precio del chip sale de
 * siteConfig. «Ver la consultoría →» apunta a /consultoria y solo se pinta
 * cuando esa página existe (siteConfig.consultoria.pagina): mientras tanto no
 * se manda a nadie a un 404.
 */
const CHIPS = [
  `Diagnóstico desde ${monto(getConsultoria("diagnostico-experto").priceIncIva)}`,
  "Precios y oferta",
  "Plan de marketing",
  "Revisión de tu sitio",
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
            <h2
              id="consultoria-titulo"
              className="text-[1.6rem] sm:text-3xl lg:text-[2.5rem] font-bold text-[#0A0A0A] leading-[1.15] mt-3 text-balance tracking-tight"
            >
              Ordena tu negocio antes de invertir en tecnología.
            </h2>
            <p className="text-[#4A4A4A] text-[15px] lg:text-lg mt-4 leading-relaxed max-w-2xl">
              Sesiones con un experto para decidir qué vender, a cuánto y cómo
              promoverlo. Siempre sales con un plan por escrito.
            </p>
          </div>

          <div className="lg:col-span-5 mt-6 lg:mt-0">
            <ul className="flex flex-wrap gap-1.5">
              {CHIPS.map((c) => (
                <li
                  key={c}
                  className="border border-[#D8D8D2] bg-[#F7F7F5] px-2.5 py-1.5 text-[13px] text-[#0A0A0A]"
                >
                  {c}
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
