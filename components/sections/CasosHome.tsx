import Link from "next/link"
import Image from "next/image"
import { CASOS, PROJECT_STATUS_LABEL, demoPublica, getProject, tienePagina } from "@/lib/projects"
import { mediaSources } from "@/lib/media"
import { offerDisplayName } from "@/lib/offer-id"
import { CTA, CTA_DEMO } from "@/lib/cta"

/**
 * Bloque de evidencia de la home.
 *
 * COPY_DECK_V2 §2.8 y §7: cinco casos con el mismo tratamiento; lo único que
 * cambia es la etiqueta de estado, que siempre se ve («En operación» o «Demo
 * en vivo»). Cada tarjeta: nivel, nombre, una línea y enlace al caso. Las
 * demos sin página (lib/projects · DEMOS_SIN_PAGINA) no enlazan todavía, y
 * sin captura real se muestra una tarjeta tipográfica con su nombre, nunca
 * una imagen inventada. «Probar la demo ↗» solo aparece si hay URL.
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
 * Casos sin captura (C6): la zona de imagen se rellena con el color de la
 * marca y el logo va centrado con aire alrededor. El nombre ya no se repite
 * ahí; queda solo en el texto de abajo. Nunca hacen de captura.
 *   · Framestein: fondo #A3C21A (el verde del logo), logo.png de 150 px
 *     mostrado a ~96 px con esquinas redondeadas (80 en móvil, donde la
 *     zona mide ~130 px de ancho).
 *   · PITAHAYA: fondo #EC6295 (su rosa), logo horizontal crema (SVG, sin
 *     optimizar: next/image no procesa SVG) a 60 % del ancho, máx. 220 px.
 */
const LOGO: Record<
  string,
  { src: string; width: number; height: number; fondo: string; caja: string; sizes: string; svg?: boolean }
> = {
  framestein: {
    src: "/imgs/projects/framestein/logo.png",
    width: 150,
    height: 150,
    fondo: "bg-[#A3C21A]",
    caja: "size-20 md:size-24 rounded-[14px] overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.18)]",
    sizes: "96px",
  },
  pitahaya: {
    src: "/imgs/projects/pitahaya/logo-horizontal-cream.svg",
    width: 1352,
    height: 325,
    fondo: "bg-[#EC6295]",
    caja: "w-[60%] max-w-[220px]",
    sizes: "220px",
    svg: true,
  },
}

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
              Cinco proyectos, cinco problemas distintos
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
            const detalle = getProject(project.slug)
            const slot = detalle ? (detalle.preview ?? detalle.assets[0]) : undefined
            const poster = POSTER[project.slug]
            const conPagina = tienePagina(project.slug)
            const demo = project.status === "demo"
            const desarrollo = project.status === "desarrollo"
            // «Probar la demo ↗» solo en demos con URL; nunca en desarrollo.
            const demoUrl = demoPublica(project)
            return (
              <li key={project.slug}>
                {/* Con página, toda la tarjeta es clicable con el ::after de
                    "Ver el caso": un solo enlace por caso, con área táctil
                    amplia. Sin página, la tarjeta no enlaza. */}
                <article
                  className={`relative h-full flex md:flex-col border border-[#252525] bg-[#0E0E0E]${conPagina ? " hover:border-[#4cfc0f] focus-within:border-[#4cfc0f] motion-safe:transition-colors" : ""}`}
                >
                  <div className="relative w-[38%] shrink-0 overflow-hidden border-r border-[#252525] md:w-full md:aspect-[16/10] md:border-r-0 md:border-b">
                    {/* Sin captura real: color de la marca y su logo. Decorativo:
                        el nombre se lee en el texto de la tarjeta. */}
                    {!slot && (
                      <div
                        aria-hidden="true"
                        className={`absolute inset-0 flex items-center justify-center p-4 ${LOGO[project.slug]?.fondo ?? "grid-tech bg-[#0A0A0A]"}`}
                      >
                        {LOGO[project.slug] && (
                          <span className={`block shrink-0 ${LOGO[project.slug].caja}`}>
                            <Image
                              src={LOGO[project.slug].src}
                              alt=""
                              width={LOGO[project.slug].width}
                              height={LOGO[project.slug].height}
                              loading="lazy"
                              unoptimized={LOGO[project.slug].svg}
                              sizes={LOGO[project.slug].sizes}
                              className="block w-full h-auto"
                            />
                          </span>
                        )}
                      </div>
                    )}
                    {slot?.video && poster && (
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
                    {slot?.badge && (
                      <span className="absolute top-0 right-0 font-mono text-[9px] uppercase tracking-[0.14em] bg-[#4cfc0f] text-black px-2 py-1">
                        {slot.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col flex-1 min-w-0 p-3.5 md:p-5">
                    {/* Estado real, siempre visible (§7), y el nivel como
                        referencia de tamaño. Va en la columna de texto y no
                        sobre la captura, donde chocaba con su etiqueta en
                        móvil. */}
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.12em]">
                      <span
                        className={`border px-1.5 py-0.5 ${demo ? "text-[#4cfc0f] border-[#4cfc0f]/40" : desarrollo ? "text-[#B0B0B0] border-dashed border-[#555]" : "text-white border-[#333]"}`}
                      >
                        {PROJECT_STATUS_LABEL[project.status]}
                      </span>
                      <span className="text-[#8A8A8A]">{offerDisplayName(project.nivel)}</span>
                    </p>
                    <h3 className="text-lg lg:text-xl font-bold mt-1">{project.name}</h3>
                    <p className="text-[13px] lg:text-sm font-semibold text-[#4cfc0f] mt-1.5 leading-snug flex-1">
                      {project.lineaHome}
                    </p>

                    {(conPagina || demoUrl) && (
                      <div className="flex flex-wrap items-center gap-x-5 mt-2 md:mt-3">
                        {conPagina && (
                          <Link
                            href={`/proyectos/${project.slug}`}
                            className="after:absolute after:inset-0 inline-flex items-center gap-2 min-h-11 text-sm font-semibold text-white border-b-2 border-[#4cfc0f] self-start hover:text-[#4cfc0f] motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4cfc0f]"
                          >
                            {CTA.verCaso}
                            <span className="sr-only"> de {project.name}</span>
                            <span aria-hidden="true">→</span>
                          </Link>
                        )}
                        {demoUrl && (
                          <a
                            href={demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative z-[1] inline-flex items-center gap-1.5 min-h-11 text-sm font-semibold text-[#9A9A9A] hover:text-white motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4cfc0f]"
                          >
                            {CTA_DEMO}
                            <span className="sr-only"> de {project.name} (se abre en otra pestaña)</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </div>
                    )}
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
