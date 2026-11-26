import Link from "next/link"
import type { Metadata } from "next"
import Header from "@/components/site/Header"
import Footer from "@/components/site/Footer"
import MediaFrame from "@/components/ui/MediaFrame"
import FotoEquipo from "@/components/sections/FotoEquipo"
import { CASOS, demoPublica, getProject, tienePagina, type ProjectStatus } from "@/lib/projects"
import EstadoCaso from "@/components/projects/EstadoCaso"
import { offerDisplayName } from "@/lib/offer-id"
import MarcaCaso from "@/components/projects/MarcaCaso"
import AlcanceCaso from "@/components/projects/AlcanceCaso"
import { siteConfig, defaultOgImage, ogComun } from "@/lib/site-config"
import { CTA, CTA_DEMO } from "@/lib/cta"

/**
 * Descripción armada desde lib/projects (C12): cinco casos, cada uno con su
 * estado real, para que no se desincronice al cambiar uno.
 */
const POR_ESTADO = (s: ProjectStatus) => CASOS.filter((c) => c.status === s).map((c) => c.name)
const DESCRIPTION = [
  `${POR_ESTADO("operacion").join(" y ")} en operación`,
  ...POR_ESTADO("pruebas").map((n) => `${n}, de uso interno y en pruebas`),
  ...POR_ESTADO("demo").map((n) => `${n}, demo en vivo`),
  ...POR_ESTADO("desarrollo").map((n) => `${n}, en desarrollo`),
].join("; ")
const DESCRIPCION_LARGA = `Cinco proyectos construidos por USERS: ${DESCRIPTION}.`

export const metadata: Metadata = {
  title: "Proyectos — sistemas y experiencias que ya construimos | USERS",
  description: DESCRIPCION_LARGA,
  alternates: { canonical: "/proyectos" },
  openGraph: {
    ...ogComun,
      images: [defaultOgImage],
    title: "Proyectos — sistemas y experiencias que ya construimos | USERS",
    description: DESCRIPCION_LARGA,
    url: "/proyectos",
  },
}

export default function ProyectosPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Proyectos", item: `${siteConfig.url}/proyectos` },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="contenido" className="bg-[#0A0A0A] text-white">
        {/* Encabezado */}
        <section className="relative pt-28 pb-10 lg:pt-36 lg:pb-16 overflow-hidden">
          <div
            aria-hidden="true"
            className="grid-tech absolute inset-0 pointer-events-none"
            style={{
              maskImage: "radial-gradient(ellipse 90% 60% at 50% 0%, #000 30%, transparent 100%)",
              WebkitMaskImage: "radial-gradient(ellipse 90% 60% at 50% 0%, #000 30%, transparent 100%)",
            }}
          />
          <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <nav aria-label="Ruta de navegación" className="font-mono text-[11px] text-[#8A8A8A]">
              <Link href="/" className="hover:text-white transition-colors py-1.5 inline-block">
                Inicio
              </Link>
              <span className="mx-2 text-[#8A8A8A]" aria-hidden="true">/</span>
              <span className="text-[#9A9A9A]">Proyectos</span>
            </nav>

            {/* C7: foto de equipo a la derecha en escritorio; en móvil, bajo
                el texto. Está en el primer pantallazo: carga prioritaria. */}
            <div className="lg:grid lg:grid-cols-12 lg:gap-12 lg:items-center">
              <div className="lg:col-span-7">
                <h1 className="text-[1.85rem] sm:text-4xl lg:text-[3rem] font-bold leading-[1.12] mt-5 max-w-3xl text-balance tracking-tight">
                  Sistemas y experiencias que ya construimos
                </h1>
                <p className="text-[#9E9E9E] text-[15px] lg:text-lg mt-4 lg:mt-5 max-w-2xl leading-relaxed">
                  Cinco negocios distintos, cinco problemas distintos.
                </p>
              </div>
              <FotoEquipo
                id="equipo-02-codigo"
                prioridad
                sizes="(min-width: 1280px) 460px, (min-width: 1024px) 38vw, 92vw"
                className="lg:col-span-5 mt-8 lg:mt-5"
              />
            </div>
          </div>
        </section>

        {/* Listado */}
        <section aria-label="Casos de cliente" className="pb-14 lg:pb-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            {/* C8b: los cinco casos, en el orden de la Home (CASOS). Los que
                no tienen página ni captura (Framestein, PITAHAYA) muestran el
                color de su marca en el mismo marco —espacio reservado para
                sus capturas y video— y sin «Ver el caso»: el enlace aparece
                solo cuando exista la ruta (tienePagina) o la URL de la demo
                (demoPublica). */}
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {CASOS.map((caso, i) => {
                const project = getProject(caso.slug)
                const slot = project ? (project.preview ?? project.assets[0]) : undefined
                const conPagina = tienePagina(caso.slug)
                const demoUrl = demoPublica(caso)
                return (
                  <li key={caso.slug}>
                    <article className="h-full flex flex-col">
                      {/* Mismo marco, misma barra y misma caja para todos:
                          lo que debe distinguirlos es el trabajo, no el formato
                          del material disponible. */}
                      {slot ? (
                        <MediaFrame
                          slot={slot}
                          urlLabel={project?.externalLabel ?? project?.industry}
                          uniform
                        />
                      ) : (
                        <figure>
                          <div className="relative corner-marks border border-[#282828] bg-[#0D0D0D] overflow-hidden">
                            <div className="bg-[#141414] px-3 py-2 flex items-center gap-2 border-b border-[#222]">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#3A3A3A]" />
                              <span className="w-1.5 h-1.5 rounded-full bg-[#3A3A3A]" />
                              <span className="w-1.5 h-1.5 rounded-full bg-[#3A3A3A]" />
                            </div>
                            <div className="relative aspect-[16/10] overflow-hidden">
                              <MarcaCaso slug={caso.slug} />
                            </div>
                          </div>
                        </figure>
                      )}

                      {/* Estado real, siempre visible (§7), y el nivel como
                          referencia de tamaño: igual que en la Home. */}
                      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.12em] mt-4">
                        <EstadoCaso status={caso.status} />
                        <span className="text-[#8A8A8A]">{offerDisplayName(caso.nivel)}</span>
                      </p>

                      <div className="flex items-baseline gap-3 mt-3">
                        <span className="font-mono text-[11px] tnum text-[#4cfc0f]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h2 className="text-xl font-bold">{caso.name}</h2>
                          {project && (
                            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8A8A8A] mt-1.5">
                              {project.industry}
                              {project.location ? ` · ${project.location}` : ""}
                            </p>
                          )}
                        </div>
                      </div>

                      <AlcanceCaso scope={caso.scope} className="mt-3" />

                      <p className="text-sm font-semibold text-[#4cfc0f] mt-3">{project?.built ?? caso.lineaHome}</p>
                      <p className="text-[#B0B0B0] text-sm mt-2 leading-relaxed flex-1">
                        {project?.summary}
                      </p>

                      {(conPagina || demoUrl) && (
                        <div className="flex flex-wrap items-center gap-x-5 mt-4">
                          {conPagina && (
                            <Link
                              href={`/proyectos/${caso.slug}`}
                              className="inline-flex items-center gap-2 text-sm font-semibold text-white border-b-2 border-[#4cfc0f] pb-2 pt-2 self-start transition-colors hover:text-[#4cfc0f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4cfc0f]"
                            >
                              {CTA.verCaso}
                              <span className="sr-only"> de {caso.name}</span>
                              <span aria-hidden="true">→</span>
                            </Link>
                          )}
                          {demoUrl && (
                            <a
                              href={demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 min-h-11 text-sm font-semibold text-[#9A9A9A] hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4cfc0f]"
                            >
                              {CTA_DEMO}
                              <span className="sr-only"> de {caso.name} (se abre en otra pestaña)</span>
                              <span aria-hidden="true">↗</span>
                            </a>
                          )}
                        </div>
                      )}
                    </article>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
