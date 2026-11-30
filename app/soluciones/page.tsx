import Link from "next/link"
import type { Metadata } from "next"
import Header from "@/components/site/Header"
import Footer from "@/components/site/Footer"
import { getSolution } from "@/lib/solutions"
import { siteConfig, defaultOgImage, ogComun, tienePrecio, priceLabel } from "@/lib/site-config"
import type { OfferId } from "@/lib/site-config"
import QueNecesitas from "@/components/sections/QueNecesitas"
import PorQueUsers from "@/components/sections/PorQueUsers"
import AcordamosPorEscrito from "@/components/sections/AcordamosPorEscrito"
import PreguntasFrecuentes from "@/components/sections/PreguntasFrecuentes"
import { OBJECIONES_SOLUCIONES } from "@/lib/objeciones"
import { getWhatsAppLinkTexto, mensajeParaRuta } from "@/lib/whatsapp"
import { CASOS, PROJECT_STATUS_FRASE, demoPublica, tienePagina } from "@/lib/projects"

/** COPY_DECK_V2 §3. La cifra sale de siteConfig. */
const DESCRIPTION = `Sitios web, plataformas, apps a medida, cotizadores y consultoría para negocios mexicanos. Desde ${siteConfig.pricing.startingPriceLabel} con IVA incluido.`

export const metadata: Metadata = {
  title: "Soluciones — qué podemos construir para tu negocio | USERS",
  description: DESCRIPTION,
  alternates: { canonical: "/soluciones" },
  openGraph: {
    ...ogComun,
    images: [defaultOgImage],
    title: "Soluciones — qué podemos construir para tu negocio | USERS",
    description: DESCRIPTION,
    url: "/soluciones",
  },
}

/** «A, B y C». */
function enLista(nombres: string[]): string {
  return nombres.length < 2 ? nombres.join("") : `${nombres.slice(0, -1).join(", ")} y ${nombres.at(-1)}`
}

/**
 * Bloque de respaldo (§3), armado desde lib/projects para que los nombres y
 * el estado no se desincronicen. La mitad de las demos («puedes probar en
 * vivo…») solo se dice de las demos con URL pública (demoPublica): desde
 * C20, Framestein y PITAHAYA.
 */
const EN_OPERACION = CASOS.filter((c) => c.status === "operacion").map((c) => c.name)
// C11b: lo que está en pruebas se dice aparte, nunca «en operación».
const EN_PRUEBAS = CASOS.filter((c) => c.status === "pruebas").map((c) => c.name)
const DEMOS_ABIERTAS = CASOS.filter((c) => demoPublica(c) !== null).map((c) => c.name)
const RESPALDO =
  `Lo que ofrecemos ya funciona: ${enLista(EN_OPERACION)} en operación` +
  (EN_PRUEBAS.length
    ? `; ${enLista(EN_PRUEBAS)}: ${PROJECT_STATUS_FRASE.pruebas.charAt(0).toLowerCase()}${PROJECT_STATUS_FRASE.pruebas.slice(1)}`
    : "") +
  (DEMOS_ABIERTAS.length ? `, y puedes probar en vivo ${enLista(DEMOS_ABIERTAS)}.` : ".")

/** Sexta tarjeta: solo cuando /consultoria exista (siteConfig.consultoria.pagina). */
const CONSULTORIA_PAGINA = siteConfig.consultoria.pagina

/** Orden de las soluciones: de lo más sencillo a lo más a la medida. */
const ORDEN = ["desarrollo-web", "cotizadores-digitales", "portales-para-clientes", "punto-de-venta-a-medida", "software-a-medida"]

const EXTRA = (nombre: string) => siteConfig.extras.menu.find((e) => e.nombre.startsWith(nombre))
const conPrecio = (nombre: string, texto: string, sufijo = "") => {
  const e = EXTRA(nombre)
  return e?.precio ? `${texto}: ${priceLabel(e.precio)}${sufijo}` : texto
}
/** «Sube el precio si agregas…», por nivel. */
const SUBE: Record<OfferId, string[]> = {
  "sitio-funcional": [
    conPrecio("Segunda función", "Una segunda herramienta sin cuentas de usuario"),
    conPrecio("Página adicional", "Páginas adicionales", " cada una"),
    conPrecio("Carga de productos", "Que carguemos tus productos con fotos", " por cada 25"),
    "Más de 10 productos o cuentas para tus clientes: ya es Plataforma",
  ],
  plataforma: [
    "Funciones fuera de la solución que elegiste",
    "Varias sucursales con inventario y roles propios",
    "Integraciones con otros sistemas que ya usas",
  ],
  "app-a-medida": [
    "No hay punto de partida fijo: se cotiza por el proceso que tiene que sostener, después de revisarlo contigo",
  ],
}

export default function SolucionesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Soluciones", item: `${siteConfig.url}/soluciones` },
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
        <header className="relative pt-28 pb-10 lg:pt-36 lg:pb-14 overflow-hidden">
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
              <span className="text-[#9E9E9E]">Soluciones</span>
            </nav>

            <h1 className="text-[1.85rem] sm:text-4xl lg:text-[3rem] font-bold leading-[1.12] mt-5 max-w-3xl text-balance tracking-tight">
              ¿Qué podemos construir para tu negocio?
            </h1>
            <p className="text-[#B0B0B0] text-[15px] lg:text-lg mt-4 lg:mt-5 max-w-2xl leading-relaxed">
              Varias formas de resolver un problema concreto. Empieza por la que
              se parezca más a lo que te está costando trabajo hoy.
            </p>

            {/* La escalera, para que el visitante sitúe el precio antes de
                entrar a una solución concreta. Los niveles viven en
                siteConfig.offers; aquí no se escribe ninguna cifra. */}
            <ul className="flex flex-wrap gap-2 mt-6">
              {siteConfig.offers.map((offer) => (
                <li
                  key={offer.id}
                  className="border border-[#242424] bg-[#0E0E0E] px-3 py-2 flex items-baseline gap-2"
                >
                  <span className="text-sm font-semibold text-white">{offer.name}</span>
                  <span className="font-mono text-[11px] text-[#8A8A8A]">
                    {tienePrecio(offer.id) ? (
                      <>
                        desde <span className="whitespace-nowrap">{siteConfig.pricing.offerLabel(offer.id)}</span>
                      </>
                    ) : (
                      "a cotizar tras revisar tu proceso"
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-[#8A8A8A] text-[13px] mt-3 max-w-2xl leading-relaxed">
              Precios con IVA incluido. Son puntos de partida, no paquetes
              cerrados: el precio final depende de lo que tu negocio necesite.
            </p>
          </div>
        </header>

        {/* Las mismas 8 tarjetas de la home (§2.3). */}
        <div className="border-t border-[#1A1A1A]">
          <QueNecesitas />
        </div>

        {/* Un solo eje de decisión (plan V1, fase 3): las soluciones en el
            orden en que un negocio suele necesitarlas, sin agruparlas por
            área. Cada tarjeta abre con la frase del cliente. */}
        <section aria-labelledby="que-construimos" className="py-10 lg:py-14 border-t border-[#1A1A1A]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 lg:grid lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 id="que-construimos" className="text-xl lg:text-2xl font-bold tracking-tight">
                Qué podemos construir
              </h2>
              <p className="text-[#8A8A8A] text-sm mt-2 leading-relaxed max-w-xs">
                Empieza por la frase que se parezca a lo que te pasa hoy.
              </p>
            </div>
            <ul className="lg:col-span-8 mt-5 lg:mt-0 space-y-3">
              {ORDEN.map((slug) => getSolution(slug)).filter((x): x is NonNullable<typeof x> => Boolean(x)).map((solution) => (
                <li key={solution.slug}>
                      <Link
                        href={`/soluciones/${solution.slug}`}
                        className="group block border border-[#222] bg-[#0E0E0E] p-5 lg:p-6 transition-colors hover:border-[#4cfc0f]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4cfc0f]"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="text-lg font-bold group-hover:text-[#4cfc0f] transition-colors">
                              {solution.name}
                            </h3>
                            {/* La intención en primera persona: el visitante se
                                reconoce en la frase antes de leer la oferta. */}
                            <p className="text-[#4cfc0f] text-sm mt-1.5 italic">
                              «{solution.intent}»
                            </p>
                            <p className="text-[#B0B0B0] text-sm mt-2.5 leading-relaxed max-w-xl">
                              {solution.teaser}
                            </p>
                            {/* Solo cuando el nivel es previsible. Donde el
                                alcance decide, no se insinúa uno. */}
                            {solution.startsAt && (
                              <p className="font-mono text-[11px] text-[#8A8A8A] mt-3">
                                Suele partir de{" "}
                                <span className="text-white">
                                  {siteConfig.offers.find((o) => o.id === solution.startsAt)?.name}
                                </span>
                                {tienePrecio(solution.startsAt) ? (
                                  <>
                                    , desde{" "}
                                    {/* La cifra y «MXN» no se separan entre líneas
                                        (QA fase D: en 390 «MXN» quedaba solo). */}
                                    <span className="whitespace-nowrap">
                                      {siteConfig.pricing.offerLabelIva(solution.startsAt)}
                                    </span>
                                  </>
                                ) : (
                                  ", a cotizar tras revisar tu proceso"
                                )}
                              </p>
                            )}
                          </div>
                          <span className="text-[#4cfc0f] shrink-0 mt-1" aria-hidden="true">→</span>
                        </div>
                      </Link>
                    </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Qué entra en cada punto de partida y qué lo mueve (plan V1, fase 3).
            Cifras de siteConfig.extras; nada escrito a mano. */}
        <section aria-labelledby="que-entra" className="py-10 lg:py-14 border-t border-[#1A1A1A]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <h2 id="que-entra" className="text-xl lg:text-2xl font-bold tracking-tight max-w-3xl text-balance">
              Qué entra en el «desde» y qué mueve el precio
            </h2>
            <p className="text-[#8A8A8A] text-sm mt-2 leading-relaxed max-w-2xl">
              Todo lo que quede fuera del punto de partida se cotiza por escrito
              antes de construirlo. Precios con IVA incluido.
            </p>
            <ul className="grid lg:grid-cols-3 gap-px bg-[#1F1F1F] border border-[#1F1F1F] mt-6">
              {siteConfig.offers.map((offer) => (
                <li key={offer.id} className="bg-[#0A0A0A] p-5 sm:p-6 lg:p-7 flex flex-col">
                  <h3 className="text-lg font-bold tracking-tight">{offer.name}</h3>
                  <p className="font-mono text-[11px] text-[#B0B0B0] mt-1">
                    {tienePrecio(offer.id) ? `Desde ${siteConfig.pricing.offerLabelIva(offer.id)}` : "A cotizar tras revisar tu proceso"}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4cfc0f] mt-5">Entra</p>
                  <ul className="mt-2 space-y-1.5">
                    {offer.scope.map((x) => (
                      <li key={x} className="text-[#B0B0B0] text-sm leading-relaxed">· {x}</li>
                    ))}
                  </ul>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8A8A] mt-5">Sube el precio si agregas</p>
                  <ul className="mt-2 space-y-1.5 flex-1">
                    {SUBE[offer.id].map((x) => (
                      <li key={x} className="text-[#B0B0B0] text-sm leading-relaxed">· {x}</li>
                    ))}
                  </ul>
                  {offer.comparableCase && tienePagina(offer.comparableCase.slug) && (
                    <Link
                      href={`/proyectos/${offer.comparableCase.slug}`}
                      className="mt-5 text-sm text-white underline decoration-[#4cfc0f]/50 underline-offset-[3px] hover:text-[#4cfc0f] py-1.5 inline-block"
                    >
                      Ejemplo real: {offer.comparableCase.name} →
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Vienen de la Home (decisión de Haza, 2026-11-29). */}
        <PorQueUsers />
        <AcordamosPorEscrito />

        {/* Sexta tarjeta (§3), con los textos del teaser de la home (§2.6). */}
        {CONSULTORIA_PAGINA && (
          <section aria-labelledby="area-consultoria" className="py-10 lg:py-14 border-t border-[#1A1A1A]">
            <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 lg:grid lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <h2 id="area-consultoria" className="text-xl lg:text-2xl font-bold tracking-tight">
                  Antes de invertir
                </h2>
                <p className="text-[#8A8A8A] text-sm mt-2 leading-relaxed max-w-xs">
                  Ordena tu negocio antes de invertir en tecnología.
                </p>
              </div>
              <div className="lg:col-span-8 mt-5 lg:mt-0">
                <Link
                  href={CONSULTORIA_PAGINA}
                  className="group block border border-[#222] bg-[#0E0E0E] p-5 lg:p-6 transition-colors hover:border-[#4cfc0f]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4cfc0f]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold group-hover:text-[#4cfc0f] transition-colors">
                        Consultoría
                      </h3>
                      <p className="text-[#B0B0B0] text-sm mt-2.5 leading-relaxed max-w-xl">
                        Sesiones con un experto para decidir qué vender, a cuánto y
                        cómo promoverlo. Siempre sales con un plan por escrito.
                      </p>
                      <p className="font-mono text-[11px] text-[#8A8A8A] mt-3">
                        Consultoría desde{" "}
                        <span className="whitespace-nowrap">
                          {siteConfig.consultoria.label("sesion-estrategia")}
                        </span>
                      </p>
                    </div>
                    <span className="text-[#4cfc0f] shrink-0 mt-1" aria-hidden="true">→</span>
                  </div>
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Respaldo */}
        <section aria-labelledby="evidencia" className="py-12 lg:py-16 border-t border-[#1A1A1A]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <h2 id="evidencia" className="text-xl lg:text-2xl font-bold tracking-tight max-w-3xl text-balance">
              {RESPALDO}
            </h2>
            <Link
              href="/proyectos"
              className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-white border-b-2 border-[#4cfc0f] pb-2 pt-2 transition-colors hover:text-[#4cfc0f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4cfc0f]"
            >
              Ver los proyectos
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        {/* Para quién es USERS (§3) */}
        <section aria-labelledby="para-quien" className="py-12 lg:py-16 border-t border-[#1A1A1A]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <h2 id="para-quien" className="text-xl lg:text-2xl font-bold tracking-tight">
              Para quién es USERS
            </h2>
            <p className="text-[#B0B0B0] text-[15px] lg:text-lg mt-3 max-w-2xl leading-relaxed">
              Para negocios que ya venden y quieren que una parte de su operación
              funcione mejor. Si apenas vas empezando, tenemos justo lo que necesitas y te lo
              diremos.
            </p>
          </div>
        </section>

        {/* Objeciones de compra, donde se elige nivel (Fase 6) */}
        <PreguntasFrecuentes
          id="dudas"
          titulo="Antes de elegir un nivel"
          preguntas={OBJECIONES_SOLUCIONES}
          iconos={[]}
          whatsappHref={getWhatsAppLinkTexto(mensajeParaRuta("/soluciones"))}
        />
      </main>
      <Footer />
    </>
  )
}
