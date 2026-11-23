import Link from "next/link"
import { siteConfig } from "@/lib/site-config"
import { getWhatsAppLink } from "@/lib/whatsapp"

/**
 * Postventa: una línea de tiempo, tres caminos.
 *
 * PROBLEMA QUE RESUELVE
 * El Centro de Atención, los planes de seguimiento y los cambios fuera de
 * plan se leían como una sola cosa difusa. Después se separaron en tres
 * tarjetas de anchos y estructuras distintas, y aun así había que leer cada
 * una para entender en qué se diferenciaban.
 *
 * PLAN_FOTOS_V1 · A4 (capturas 8 y 9): una línea de tiempo que arranca en el
 * lanzamiento y de la que salen tres caminos paralelos —no pasos sucesivos,
 * por eso no hay flechas entre ellos—. Las tres tarjetas comparten estructura
 * (cuándo aplica, nombre, qué es, para quién, precio o condición y su CTA):
 * así lo que las distingue es el contenido. Todo el texto, los precios y el
 * horario salen del sitio actual (siteConfig); no se agregó ninguna condición.
 *
 * El "24/7" se refiere al centro automatizado. La atención de un especialista
 * tiene horario, y va al lado para que no se lea como atención humana a toda
 * hora.
 *
 * NO SE LLAMA "COTIZADOR" al tercero a propósito: USERS vende cotizadores
 * digitales como producto, y usar la misma palabra para dos cosas distintas
 * dentro de la misma página confunde.
 */

/**
 * Trazos de Lucide (licencia ISC) copiados como SVG inline: headset,
 * calendar-sync y circle-plus. No se importa lucide-react: sus íconos son
 * componentes de cliente y añaden JS a la página (medido en A3).
 */
const ICONOS = {
  centro: [
    "M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z",
    "M21 16v2a4 4 0 0 1-4 4h-5",
  ],
  seguimiento: [
    "M11 10v4h4",
    "m11 14 1.535-1.605a5 5 0 0 1 8 1.5",
    "M16 2v4",
    "m21 18-1.535 1.605a5 5 0 0 1-8-1.5",
    "M21 22v-4h-4",
    "M21 8.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4.3",
    "M3 10h4",
    "M8 2v4",
  ],
  cambios: ["M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0", "M8 12h8", "M12 8v8"],
}

function Icono({ trazos, className }: { trazos: string[]; className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {trazos.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

/**
 * Parada en el riel. Desde lg es un nodo de 40 px con el ícono; en móvil, un
 * marcador pequeño —el ícono va dentro de la tarjeta— para que las tarjetas
 * usen todo el ancho y la sección no se alargue.
 */
function Parada({ trazos }: { trazos: string[] }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="lg:hidden absolute -left-6 top-6 w-2.5 h-2.5 bg-[#0A0A0A] border-2 border-[#4cfc0f]"
      />
      <span
        aria-hidden="true"
        className="hidden lg:flex relative lg:ml-6 items-center justify-center w-10 h-10 bg-[#0A0A0A] border border-[#333] text-[#4cfc0f] shrink-0"
      >
        <Icono trazos={trazos} className="w-5 h-5" />
      </span>
    </>
  )
}

/** Ícono pequeño en el encabezado de la tarjeta, solo en móvil. */
function IconoMovil({ trazos }: { trazos: string[] }) {
  return <Icono trazos={trazos} className="lg:hidden w-4 h-4 text-[#4cfc0f] shrink-0" />
}

const tarjeta = "flex-1 flex flex-col border bg-[#0E0E0E] p-4 lg:p-6"
const etiqueta = "font-mono text-[10px] uppercase tracking-[0.16em]"
const nombre = "text-lg lg:text-xl font-bold mt-1.5 lg:mt-2 tracking-tight"
const franja = "border-t border-[#242424] mt-3 pt-3 lg:mt-4 lg:pt-4"
const enlace =
  "inline-flex items-center gap-2 min-h-11 mt-3 lg:mt-5 text-sm font-semibold text-white border-b-2 border-[#4cfc0f] self-start hover:text-[#4cfc0f] motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4cfc0f]"

export default function CentroAtencion() {
  const { supportHours, supportDaysLabel } = siteConfig.contact
  const [planSitio, planSistemas] = siteConfig.maintenancePlans

  return (
    <section
      id="soporte"
      aria-labelledby="soporte-titulo"
      className="bg-[#0A0A0A] text-white py-12 lg:py-20 border-t border-[#1A1A1A]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#4cfc0f]">
            Después del lanzamiento
          </span>
          <h2
            id="soporte-titulo"
            className="text-[1.6rem] sm:text-3xl lg:text-[2.5rem] font-bold leading-[1.15] mt-3 text-balance tracking-tight"
          >
            Después de publicar, seguimos ahí
          </h2>
          <p className="text-[#B0B0B0] text-[15px] lg:text-lg mt-4 leading-relaxed">
            Tres caminos distintos, según lo que necesites: atención,
            acompañamiento o un cambio nuevo.
          </p>
        </div>

        <div className="relative mt-8 lg:mt-16">
          {/* Riel de la línea de tiempo: vertical en móvil, horizontal desde
              lg. Termina en una punta: después del lanzamiento el tiempo sigue. */}
          <span
            aria-hidden="true"
            className="absolute left-1 top-2.5 bottom-0 w-0.5 bg-[#333] text-[#333] lg:left-1 lg:right-0 lg:top-[19px] lg:bottom-auto lg:w-auto lg:h-0.5"
          >
            <svg viewBox="0 0 10 8" className="lg:hidden absolute -bottom-px left-1/2 -translate-x-1/2 w-2.5 h-2">
              <path d="M0 0h10L5 8z" fill="currentColor" />
            </svg>
            <svg viewBox="0 0 8 10" className="hidden lg:block absolute -right-px top-1/2 -translate-y-1/2 w-2 h-2.5">
              <path d="M0 0l8 5-8 5z" fill="currentColor" />
            </svg>
          </span>

          {/* Punto de partida. El eyebrow ya dice "Después del lanzamiento".
              Desde lg, el punto queda sobre el riel y la etiqueta encima, para
              que las tres tarjetas usen todo el ancho. */}
          <div
            aria-hidden="true"
            className="relative flex items-center gap-3.5 h-5 lg:absolute lg:left-0 lg:top-0 lg:block"
          >
            <span className="flex w-2.5 lg:absolute lg:left-0 lg:top-[15px]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#4cfc0f]" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8A8A] whitespace-nowrap lg:absolute lg:left-0 lg:-top-7">
              Lanzamiento
            </span>
          </div>

          <ol className="relative mt-4 pl-6 space-y-4 lg:pl-0 lg:mt-0 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-6">
            {/* ── 1. Centro de Atención ── */}
            <li className="relative lg:flex lg:flex-col lg:gap-4">
              <Parada trazos={ICONOS.centro} />
              <article className={`${tarjeta} corner-marks relative border-[#4cfc0f]/40`}>
                <div className="flex items-center gap-2">
                  <IconoMovil trazos={ICONOS.centro} />
                  <span className={`${etiqueta} text-[#4cfc0f]`}>01</span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] bg-[#4cfc0f] text-black px-2 py-1">
                    24/7
                  </span>
                </div>
                <h3 className={nombre}>Centro de Atención USERS</h3>
                <p className="text-[#B0B0B0] text-sm mt-2 leading-relaxed">
                  Responde preguntas, orienta, ayuda a diagnosticar y deja
                  preparada tu solicitud.
                </p>
                <p className="text-[#8A8A8A] text-[13px] mt-2 leading-relaxed">
                  Para dudas, orientación, ajustes y problemas de tus proyectos
                  USERS.
                </p>

                <dl className={`${franja} space-y-2.5 flex-1`}>
                  <div className="flex items-baseline gap-1.5">
                    <dt className="text-sm font-semibold text-white">Centro automatizado</dt>
                    <dd className="text-[#B0B0B0] text-[13px]">· siempre</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-white">Especialista USERS</dt>
                    <dd className="text-[#B0B0B0] text-[13px] mt-0.5 leading-relaxed">
                      {supportDaysLabel}, {supportHours.from}–{supportHours.to} h,
                      hora del centro de México. Fuera de ese horario tu
                      solicitud queda registrada.
                    </dd>
                  </div>
                </dl>

                <Link
                  href="/centro-de-atencion"
                  className="bg-[#4cfc0f] text-black font-bold px-5 min-h-11 py-3 text-sm inline-flex items-center justify-center gap-2.5 mt-4 lg:mt-5 hover:opacity-90 motion-safe:transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Abrir Centro de Atención
                  <span aria-hidden="true">→</span>
                </Link>
              </article>
            </li>

            {/* ── 2. Planes de seguimiento ── */}
            <li className="relative lg:flex lg:flex-col lg:gap-4">
              <Parada trazos={ICONOS.seguimiento} />
              <article className={`${tarjeta} border-[#242424]`}>
                <p className={`${etiqueta} text-[#8A8A8A] flex items-center gap-2`}>
                  <IconoMovil trazos={ICONOS.seguimiento} />
                  02 · Mes a mes · opcional
                </p>
                <h3 className={nombre}>Planes de seguimiento</h3>
                <p className="text-[#B0B0B0] text-sm mt-2 leading-relaxed">
                  Según alcance puede incluir
                  infraestructura, monitoreo, respaldos, actualizaciones,
                  soporte y ajustes evolutivos.
                </p>
                <p className="text-[#8A8A8A] text-[13px] mt-2 leading-relaxed">
                  Mensual, opcional y sin contrato forzoso.
                </p>

                <dl className={`${franja} space-y-2.5 flex-1`}>
                  {[planSitio, planSistemas].map((plan) => (
                    <div key={plan.id} className="flex items-baseline justify-between gap-3">
                      <dt className="min-w-0">
                        <span className="text-sm font-semibold text-white">{plan.name}</span>
                        <span className="block text-[#8A8A8A] text-[12px] mt-0.5 leading-snug">
                          {plan.forWhat}
                        </span>
                      </dt>
                      <dd className="flex items-baseline gap-1 shrink-0">
                        {plan.isFrom && (
                          <span className="font-mono text-[10px] text-[#8A8A8A]">Desde</span>
                        )}
                        <span className="text-base font-bold tnum">
                          ${plan.price.toLocaleString("en-US")}
                        </span>
                        <span className="font-mono text-[10px] text-[#8A8A8A]">{plan.priceNote}</span>
                      </dd>
                    </div>
                  ))}
                </dl>

                <Link href="/ayuda#despues" className={enlace}>
                  Conocer el seguimiento
                  <span aria-hidden="true">→</span>
                </Link>
              </article>
            </li>

            {/* ── 3. Cambios y evolución ── */}
            <li className="relative lg:flex lg:flex-col lg:gap-4">
              <Parada trazos={ICONOS.cambios} />
              <article className={`${tarjeta} border-[#242424]`}>
                <p className={`${etiqueta} text-[#8A8A8A] flex items-center gap-2`}>
                  <IconoMovil trazos={ICONOS.cambios} />
                  03 · Cuando quieras algo nuevo
                </p>
                <h3 className={nombre}>Cambios y evolución</h3>
                <p className="text-[#B0B0B0] text-sm mt-2 leading-relaxed">
                  Una sección, una integración o una funcionalidad que se sale
                  del seguimiento habitual.
                </p>

                <div className={`${franja} flex-1`}>
                  <p>
                    <span className="text-base font-bold">Se cotiza aparte,</span>{" "}
                    <span className="text-[#B0B0B0] text-[13px]">según alcance.</span>
                  </p>
                </div>

                {/* Va a WhatsApp y no al Motor: quien ya es cliente sabe lo que
                    necesita y hacerle responder un diagnóstico de negocio otra
                    vez sería fricción sin propósito. */}
                <a
                  href={getWhatsAppLink("soporte")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={enlace}
                >
                  Cotizar un cambio
                  <span aria-hidden="true">→</span>
                </a>
              </article>
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}
