import Link from "next/link"
import { CASOS, tienePagina } from "@/lib/projects"

/**
 * Franja de prueba bajo el Hero (COPY_DECK_V2 §2.2).
 *
 * «Hecho por USERS» y los cinco nombres. Cada nombre enlaza a su caso solo si
 * la página existe (lib/projects · tienePagina); las demos llevan la marca
 * «Demo» y no dicen «en operación», porque no lo están.
 */
export default function FranjaPrueba() {
  return (
    <section
      aria-label="Proyectos hechos por USERS"
      className="bg-[#0E0E0E] text-white border-y border-[#1A1A1A]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-4 lg:py-5">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#8A8A8A]">
            Hecho por USERS:
          </span>
          {CASOS.map((caso, i) => (
            <span key={caso.slug} className="inline-flex items-center gap-x-3">
              {i > 0 && (
                <span className="text-[#444]" aria-hidden="true">
                  ·
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                {tienePagina(caso.slug) ? (
                  <Link
                    href={`/proyectos/${caso.slug}`}
                    className="font-semibold text-white underline decoration-[#4cfc0f]/50 underline-offset-[3px] hover:text-[#4cfc0f] hover:decoration-[#4cfc0f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f]"
                  >
                    {caso.name}
                  </Link>
                ) : (
                  <span className="font-semibold text-white">{caso.name}</span>
                )}
                {caso.status === "demo" && (
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#4cfc0f] border border-[#4cfc0f]/40 px-1.5 py-0.5">
                    Demo
                  </span>
                )}
                {caso.status === "desarrollo" && (
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#B0B0B0] border border-dashed border-[#555] px-1.5 py-0.5">
                    En desarrollo
                  </span>
                )}
              </span>
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
