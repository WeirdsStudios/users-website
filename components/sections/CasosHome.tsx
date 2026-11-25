import Link from "next/link"
import Image from "next/image"
import { PROJECTS } from "@/lib/projects"
import { mediaSources } from "@/lib/media"
import { CTA } from "@/lib/cta"

/**
 * Bloque de evidencia de la home.
 *
 * Los tres casos reciben el mismo tratamiento: captura, giro, qué se
 * construyó y enlace al caso. La narrativa completa vive en /proyectos y en
 * /proyectos/[slug], no aquí.
 *
 * PLAN_FOTOS_V1 · A2 (captura 4): cuadrícula compacta que cabe en una
 * pantalla. En vez del video se usa su póster como imagen fija con carga
 * diferida —los videos se quedan en la página de cada caso— y salen de la
 * home el resumen, el pie de foto y la barra de navegador. En móvil cada
 * tarjeta es horizontal (captura a la izquierda) para que las tres quepan sin
 * apretarse; desde md son tres columnas verticales.
 */

/**
 * Alto real de cada póster (todos miden 960 de ancho) y su texto alternativo.
 * El `alt` de lib/projects describe el video ("Recorrido por…"); aquí se
 * muestra una imagen fija, así que se describe la captura.
 */
const POSTER: Record<string, { alto: number; alt: string }> = {
  "greek-gym": { alto: 540, alt: "Portada del sitio de Greek Gym en greekgym.mx" },
  llevelin: { alto: 602, alt: "Punto de venta de Llevelín registrando productos en una venta" },
  "las-frescas": {
    alto: 540,
    alt: "Portada del sitio de Las Frescas en lasfrescas.vercel.app, con el botón para personalizar la barra",
  },
}

/**
 * Orden en la home, independiente del de lib/projects (que usan /proyectos y
 * el sitemap). Un caso nuevo que no esté aquí aparece al final.
 */
const ORDEN = ["greek-gym", "las-frescas", "llevelin"]
const pos = (slug: string) => {
  const i = ORDEN.indexOf(slug)
  return i === -1 ? ORDEN.length : i
}
const CASOS = [...PROJECTS].sort((a, b) => pos(a.slug) - pos(b.slug))

export default function CasosHome() {
  return (
    <section
      id="proyectos"
      aria-labelledby="casos-titulo"
      className="bg-[#0A0A0A] text-white py-12 lg:py-20 border-t border-[#1A1A1A]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#4cfc0f]">
              Trabajo real
            </span>
            <h2
              id="casos-titulo"
              className="text-[1.6rem] sm:text-3xl lg:text-[2.5rem] font-bold leading-[1.15] mt-3 text-balance tracking-tight"
            >
              Tres negocios, tres problemas distintos
            </h2>
          </div>
          {/* El ::before amplía el área táctil a 44 px sin mover el subrayado. */}
          <Link
            href="/proyectos"
            className="relative before:absolute before:inset-x-0 before:-inset-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A9A9A] border-b border-[#333] pb-1.5 pt-1.5 hover:text-white hover:border-[#4cfc0f] motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4cfc0f]"
          >
            Ver todos →
          </Link>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-5 lg:gap-6 mt-6 lg:mt-10">
          {CASOS.map((project) => {
            const slot = project.preview ?? project.assets[0]
            const poster = POSTER[project.slug]
            return (
              <li key={project.slug}>
                {/* Toda la tarjeta es clicable con el ::after de "Ver caso":
                    un solo enlace por caso, con área táctil amplia. */}
                <article className="relative h-full flex md:flex-col border border-[#252525] bg-[#0E0E0E] hover:border-[#4cfc0f] focus-within:border-[#4cfc0f] motion-safe:transition-colors">
                  <div className="relative w-[38%] shrink-0 overflow-hidden border-r border-[#252525] md:w-full md:aspect-[16/10] md:border-r-0 md:border-b">
                    {slot.video && poster && (
                      <Image
                        src={mediaSources(slot).poster}
                        alt={poster.alt}
                        width={960}
                        height={poster.alto}
                        // object-cover agranda el póster: en móvil la caja es
                        // estrecha y alta y se pinta a ~86vw de ancho; en
                        // columnas, ~1.11 × la caja (póster 16:9 en caja 16:10).
                        sizes="(min-width: 1280px) 440px, (min-width: 768px) 36vw, 90vw"
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover object-left-top"
                      />
                    )}
                    {slot.badge && (
                      <span className="absolute top-0 right-0 font-mono text-[9px] uppercase tracking-[0.14em] bg-[#4cfc0f] text-black px-2 py-1">
                        {slot.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col flex-1 min-w-0 p-3.5 md:p-5">
                    {/* Sin truncate (QA fase D): en 768 y 1024 la ubicación
                        se cortaba con «…». Ahora pasa a la línea siguiente
                        entera, con su separador, en vez de partirse. */}
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8A8A8A]">
                      {project.industry}
                      {project.location && (
                        <span className="hidden md:inline">
                          {" "}
                          <span className="whitespace-nowrap">· {project.location}</span>
                        </span>
                      )}
                    </p>
                    <h3 className="text-lg lg:text-xl font-bold mt-1">{project.name}</h3>
                    <p className="text-[13px] lg:text-sm font-semibold text-[#4cfc0f] mt-1.5 leading-snug flex-1">
                      {project.built}
                    </p>

                    <Link
                      href={`/proyectos/${project.slug}`}
                      className="after:absolute after:inset-0 inline-flex items-center gap-2 min-h-11 mt-2 md:mt-3 text-sm font-semibold text-white border-b-2 border-[#4cfc0f] self-start hover:text-[#4cfc0f] motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4cfc0f]"
                    >
                      {CTA.verCaso}
                      <span className="sr-only"> de {project.name}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
