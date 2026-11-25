import Link from "next/link"
import { siteConfig } from "@/lib/site-config"
import { CTA } from "@/lib/cta"

/**
 * «Lo acordamos por escrito» (COPY_DECK_V2 §2.7). Textos del deck; las cifras
 * (porcentajes, rondas, meses de soporte) salen de siteConfig.terms.
 */
const { payment, revisionRounds, supportIncludedMonths } = siteConfig.terms

const PUNTOS = [
  {
    titulo: "Pagas por etapas",
    texto: `${payment.upfront}% al iniciar y ${payment.onDelivery}% cuando apruebas el resultado. El pago final no se libera hasta que lo apruebas.`,
  },
  {
    titulo: "Precio final",
    texto: "Todos los precios incluyen IVA. Lo que ves es lo que pagas, y el alcance queda por escrito.",
  },
  {
    titulo: "Tres rondas de revisión",
    texto: `El alcance acordado incluye ${revisionRounds} rondas. Si aparece algo nuevo, se cotiza antes de construirlo.`,
  },
  {
    titulo: "Lo que pagaste es tuyo",
    texto: "El proyecto es tuyo, incluidos sus datos. Si algún día trabajas con alguien más, coordinamos la entrega.",
  },
  {
    titulo: "Sin ataduras",
    texto: "Dominio y hosting incluidos el primer año. El sitio sigue funcionando si no contratas seguimiento.",
  },
  {
    titulo: "Acompañamiento inicial",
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

        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1F1F1F] border border-[#1F1F1F] mt-8 lg:mt-12">
          {PUNTOS.map((p, i) => (
            <li key={p.titulo} className="bg-[#0A0A0A] p-5 sm:p-6 lg:p-7">
              <span className="font-mono text-[11px] tracking-[0.18em] text-[#4cfc0f]" aria-hidden="true">
                0{i + 1}
              </span>
              <h3 className="text-lg font-bold mt-3 tracking-tight">{p.titulo}</h3>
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
