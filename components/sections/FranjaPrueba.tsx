import Link from "next/link"
import { CASOS, tienePagina } from "@/lib/projects"
import { CTA } from "@/lib/cta"

/**
 * Franja de prueba bajo el Hero (COPY_DECK_V2 §2.2), rediseñada en C19.
 *
 * «Hecho por USERS» y los cinco proyectos, cada uno con «Ver proyecto →»
 * hacia su caso. Sin etiquetas de estado: esas viven en /proyectos y en la
 * página de cada caso.
 *
 *   · Móvil: lista ordenada, una fila por proyecto, nombre a la izquierda y
 *     botón a la derecha, con separadores finos.
 *   · ≥1024 px: cinco recuadros en fila, cada uno con nombre y botón.
 *
 * El botón conserva el estilo de la etiqueta verde (borde verde, mono,
 * mayúsculas) y es pequeño a la vista; su ::before amplía el área táctil a
 * 44 px de alto. Solo se enlaza un caso si su página existe (tienePagina).
 */
const BOTON =
  "relative shrink-0 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#4cfc0f] border border-[#4cfc0f]/40 px-2 py-1 before:absolute before:-inset-x-1 before:-inset-y-2.5 hover:border-[#4cfc0f] hover:bg-[#4cfc0f]/10 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f]"

export default function FranjaPrueba() {
  return (
    <section
      aria-label="Proyectos hechos por USERS"
      className="bg-[#0E0E0E] text-white border-y border-[#1A1A1A]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-5 lg:py-6">
        <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#8A8A8A]">
          Hecho por USERS
        </p>
        <ol className="mt-2 border-b border-[#1F1F1F] lg:mt-4 lg:border-b-0 lg:grid lg:grid-cols-5 lg:gap-3">
          {CASOS.map((caso) => (
            <li
              key={caso.slug}
              className="flex items-center justify-between gap-4 min-h-14 border-t border-[#1F1F1F] lg:min-h-0 lg:flex-col lg:items-start lg:gap-3 lg:border lg:border-[#262626] lg:bg-[#0A0A0A] lg:px-4 lg:py-4"
            >
              <span className="font-semibold text-[15px] text-white min-w-0">{caso.name}</span>
              {tienePagina(caso.slug) && (
                <Link
                  href={`/proyectos/${caso.slug}`}
                  aria-label={`${CTA.verProyecto} ${caso.name}`}
                  className={BOTON}
                >
                  {CTA.verProyecto}
                  <span aria-hidden="true">→</span>
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
