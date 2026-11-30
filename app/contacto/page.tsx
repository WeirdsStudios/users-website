import FotoEquipo from "@/components/sections/FotoEquipo"
import Link from "next/link"
import type { Metadata } from "next"
import Header from "@/components/site/Header"
import Footer from "@/components/site/Footer"
import { siteConfig, defaultOgImage, ogComun, A_COTIZAR } from "@/lib/site-config"
import { getWhatsAppLink, getWhatsAppLlamada } from "@/lib/whatsapp"
import SolicitudForm from "@/components/contact/SolicitudForm"
import PreguntasFrecuentes from "@/components/sections/PreguntasFrecuentes"
import { OBJECIONES_CONTACTO } from "@/lib/objeciones"
import { CTA } from "@/lib/cta"

/**
 * Contacto, organizado por intención y no por formulario.
 *
 * POR QUÉ NO HAY FORMULARIO LARGO: el sitio ya tiene dos mecanismos que
 * funcionan —el Motor, que además devuelve algo útil, y WhatsApp, que es donde
 * este comprador ya conversa—. Un formulario genérico de "nombre, empresa,
 * mensaje" no añade nada: pide más y devuelve menos.
 *
 * Las cuatro rutas están ordenadas por qué tan definido tiene el visitante lo
 * que necesita, no por lo que a nosotros nos conviene. La cuarta (C10) es
 * reservar una sesión de consultoría.
 *
 * TIEMPO DE RESPUESTA. Se muestra el horario de atención humana (definido en
 * siteConfig) y, solo cuando `contact.responseTime` tiene un valor, el plazo
 * comprometido. Prometer "respondemos en 24 h" sin poder sostenerlo es la
 * clase de promesa que el resto del sitio evita: hasta que Haza lo confirme,
 * el campo está vacío y no se muestra nada.
 *
 * LLAMADA DE 15 MINUTOS (D7). Con `contact.agendaUrl` va directo a la agenda;
 * sin él se pide por WhatsApp, que ya funciona hoy.
 *
 * SOLICITUD (D11). Formulario corto propio para quien ya sabe qué quiere. Las
 * cuatro rutas de arriba siguen siendo la entrada recomendada.
 */

const TITLE = "Contacto — hablemos de lo que necesitas"
const DESCRIPTION =
  "Cómo empezar con USERS: diagnóstico gratuito si no sabes qué necesitas, WhatsApp o correo si ya lo sabes, o una sesión de consultoría."

export const metadata: Metadata = {
  title: `${TITLE} | USERS`,
  description: DESCRIPTION,
  alternates: { canonical: "/contacto" },
  openGraph: {
    ...ogComun,
    images: [defaultOgImage],
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteConfig.url}/contacto`,
  },
}

/**
 * Qué pasa después de escribir.
 *
 * Los cuatro pasos describen el proceso que ya existe —el paso 1 de
 * ComoTrabajamos es "hablamos de tu negocio antes de proponer nada"— sin
 * añadir plazos, llamadas gratuitas ni número de propuestas.
 */
const DESPUES = [
  { n: "01", t: "Nos cuentas qué necesitas", d: "Por el canal que prefieras. Si ya hiciste el análisis, con la referencia basta." },
  { n: "02", t: "Revisamos si USERS encaja", d: "A veces la respuesta honesta es que todavía no necesitas construir nada, y lo decimos." },
  { n: "03", t: "Definimos el alcance inicial", d: "Qué entra, qué no y por dónde conviene empezar." },
  { n: "04", t: "Recibes una propuesta", d: "Con el alcance, los tiempos y las condiciones por escrito." },
]

export default function ContactoPage() {
  const { contact, terms } = siteConfig

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        name: TITLE,
        description: DESCRIPTION,
        url: `${siteConfig.url}/contacto`,
        isPartOf: { "@type": "WebSite", name: siteConfig.wordmark, url: siteConfig.url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Contacto", item: `${siteConfig.url}/contacto` },
        ],
      },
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
        {/* ── Encabezado ── */}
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
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="text-[#9E9E9E]">Contacto</span>
            </nav>

            <h1 className="text-[1.85rem] sm:text-4xl lg:text-[3rem] font-bold leading-[1.12] mt-5 max-w-3xl text-balance tracking-tight">
              Hablemos de lo que necesitas
            </h1>
            <p className="text-[#B0B0B0] text-[15px] lg:text-lg mt-4 lg:mt-5 max-w-2xl leading-relaxed">
              Elige por dónde te acomoda empezar. No hay filtro de ventas:
              todas las rutas llegan a la misma persona.
              {contact.responseTime ? ` Respondemos ${contact.responseTime}.` : ""}
            </p>
          </div>
        </header>

        {/* ── Las cuatro rutas ── En 2 × 2 hasta xl: cuatro columnas en 1024
            dejan cada tarjeta demasiado estrecha. */}
        <section aria-labelledby="rutas" className="py-10 lg:py-16 border-t border-[#1A1A1A]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <h2 id="rutas" className="sr-only">
              Formas de contactar a USERS
            </h2>

            <ul className="grid sm:grid-cols-2 xl:grid-cols-4 gap-px bg-[#1F1F1F] border border-[#1F1F1F]">
              {/* A — todavía no sabe qué necesita */}
              <li className="bg-[#0E0E0E] p-5 sm:p-6 lg:p-7 flex flex-col relative corner-marks">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#8A8A8A]">
                    01
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#4cfc0f] border border-[#4cfc0f]/30 px-2 py-1">
                    Recomendado
                  </span>
                </div>
                <h3 className="text-xl font-bold mt-4 tracking-tight">
                  Todavía no sé qué necesito
                </h3>
                <p className="text-[#B0B0B0] text-sm mt-3 leading-relaxed flex-1">
                  Contesta 5 pasos sobre tu negocio y recibe un diagnóstico con
                  prioridades, qué conviene construir primero y desde dónde parte
                  la inversión. Sin registro y sin hablar con nadie.
                </p>
                <Link
                  href="/analisis"
                  className="group bg-[#4cfc0f] text-black font-bold px-5 py-3.5 text-sm inline-flex items-center justify-center gap-2 mt-6 transition-all hover:shadow-[0_0_28px_rgba(76,252,15,0.35)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {CTA.analizar}
                  <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
                </Link>
                <p className="font-mono text-[11px] text-[#8A8A8A] mt-3">Gratis · 5 pasos · sin dejar tu teléfono</p>
              </li>

              {/* B — ya sabe */}
              <li className="bg-[#0A0A0A] p-5 sm:p-6 lg:p-7 flex flex-col">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#8A8A8A]">
                  02
                </span>
                <h3 className="text-xl font-bold mt-4 tracking-tight">Ya sé qué necesito</h3>
                <p className="text-[#B0B0B0] text-sm mt-3 leading-relaxed flex-1">
                  Cuéntanos qué tienes en mente y te decimos si podemos ayudarte
                  y cómo. Es el camino más directo si ya tienes claro el problema.
                </p>
                <a
                  href={getWhatsAppLink("contacto")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#2E2E2E] text-white font-semibold px-5 py-3.5 text-sm inline-flex items-center justify-center gap-2 mt-6 transition-colors hover:border-[#4cfc0f] hover:text-[#4cfc0f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f]"
                >
                  {CTA.whatsapp}
                </a>
                <p className="font-mono text-[11px] text-[#8A8A8A] mt-3">
                  {contact.whatsappDisplay}
                </p>
              </li>

              {/* C — correo */}
              <li className="bg-[#0A0A0A] p-5 sm:p-6 lg:p-7 flex flex-col">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#8A8A8A]">
                  03
                </span>
                <h3 className="text-xl font-bold mt-4 tracking-tight">Prefiero correo</h3>
                <p className="text-[#B0B0B0] text-sm mt-3 leading-relaxed flex-1">
                  Si tienes un documento, un brief o simplemente prefieres
                  escribir con calma, este es el canal.
                </p>
                <a
                  href={`mailto:${contact.email}`}
                  className="border border-[#2E2E2E] text-white font-semibold px-5 py-3.5 text-sm inline-flex items-center justify-center gap-2 mt-6 transition-colors hover:border-[#4cfc0f] hover:text-[#4cfc0f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f]"
                >
                  {contact.email}
                </a>
                <p className="font-mono text-[11px] text-[#8A8A8A] mt-3">{contact.city}, México</p>
              </li>

              {/* D — consultoría (C10). Texto de la página /consultoria. */}
              <li className="bg-[#0A0A0A] p-5 sm:p-6 lg:p-7 flex flex-col">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#8A8A8A]">
                  04
                </span>
                <h3 className="text-xl font-bold mt-4 tracking-tight">
                  Quiero una sesión de consultoría
                </h3>
                <p className="text-[#B0B0B0] text-sm mt-3 leading-relaxed flex-1">
                  Sesiones con un experto de USERS para decidir qué vender, a
                  cuánto, cómo promoverlo y qué sí vale la pena construir.
                  Siempre sales con un plan por escrito.
                </p>
                <a
                  href={getWhatsAppLink("consultoriaPagina")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#2E2E2E] text-white font-semibold px-5 py-3.5 text-sm inline-flex items-center justify-center gap-2 mt-6 transition-colors hover:border-[#4cfc0f] hover:text-[#4cfc0f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f]"
                >
                  {CTA.whatsapp}
                </a>
                <p className="font-mono text-[11px] text-[#8A8A8A] mt-3">
                  {siteConfig.consultoria.pagina ? (
                    <Link
                      href={siteConfig.consultoria.pagina}
                      className="hover:text-white underline decoration-[#333] underline-offset-[3px] transition-colors"
                    >
                      Ver las sesiones
                    </Link>
                  ) : (
                    contact.whatsappDisplay
                  )}
                </p>
              </li>
            </ul>
          </div>
        </section>

        {/* ── Solicitud corta y llamada de 15 minutos (Fase 7) ── */}
        <section aria-labelledby="solicitud" className="py-12 lg:py-20 border-t border-[#1A1A1A]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 lg:grid lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#4cfc0f]">
                Si ya sabes qué quieres
              </span>
              <h2 id="solicitud" className="text-xl lg:text-2xl font-bold tracking-tight mt-3">
                Cuéntanos y te escribimos
              </h2>
              <p className="text-[#B0B0B0] text-sm mt-4 leading-relaxed">
                Tres datos y una frase. Sin presupuesto obligatorio y sin que
                tengas que describir tecnología.
                {contact.responseTime ? ` Respondemos ${contact.responseTime}.` : ""}
              </p>

              <div className="border border-[#242424] bg-[#0E0E0E] p-5 mt-7">
                <p className="text-white font-semibold">¿Prefieres hablar?</p>
                <p className="text-[#8A8A8A] text-sm mt-1.5 leading-relaxed">
                  Una llamada de 15 minutos para ver si podemos ayudarte. Sin compromiso.
                </p>
                <a
                  href={contact.agendaUrl ?? getWhatsAppLlamada()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex border border-[#2E2E2E] text-white font-semibold px-5 py-3 text-sm mt-4 transition-colors hover:border-[#4cfc0f] hover:text-[#4cfc0f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f]"
                >
                  {contact.agendaUrl ? "Agendar 15 minutos" : "Pedir una llamada de 15 minutos"}
                </a>
                <p className="font-mono text-[10px] text-[#8A8A8A] mt-3">
                  {contact.agendaUrl ? "Eliges el horario en el calendario." : "La acordamos por WhatsApp."}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 mt-8 lg:mt-0 border border-[#242424] bg-[#0E0E0E] p-5 lg:p-7">
              <SolicitudForm responseTime={contact.responseTime} />
            </div>
          </div>
        </section>

        {/* ── Qué pasa después ── */}
        <section aria-labelledby="despues" className="py-12 lg:py-20 border-t border-[#1A1A1A]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 lg:grid lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#4cfc0f]">
                Sin sorpresas
              </span>
              <h2 id="despues" className="text-xl lg:text-2xl font-bold tracking-tight mt-3">
                Qué pasa después de escribir
              </h2>
              <p className="text-[#8A8A8A] text-sm mt-4 leading-relaxed">
                Atendemos {contact.supportDaysLabel.toLowerCase()} de{" "}
                {contact.supportHours.from} a {contact.supportHours.to} h, hora
                del centro de México. Fuera de ese horario, tu mensaje queda
                registrado.
              </p>
              {/* C7: retrato (IA, con su pie). Es el único retrato de la
                  página: nunca dos en la misma. */}
              <FotoEquipo
                id="contacto-experto"
                sizes="(min-width: 1280px) 380px, (min-width: 1024px) 30vw, 92vw"
                className="mt-6 max-w-sm lg:max-w-none"
              />
            </div>

            <ol className="lg:col-span-8 mt-6 lg:mt-0 border-t border-[#1F1F1F]">
              {DESPUES.map((paso) => (
                <li
                  key={paso.n}
                  className="border-b border-[#1F1F1F] py-4 flex items-baseline gap-4"
                >
                  <span className="font-mono text-[11px] tnum text-[#4cfc0f] w-6 shrink-0">
                    {paso.n}
                  </span>
                  <div>
                    <h3 className="text-[15px] font-bold leading-snug">{paso.t}</h3>
                    <p className="text-[#B0B0B0] text-sm mt-1 leading-relaxed">{paso.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Condiciones, resumidas ──
            Quien llega aquí está a un mensaje de escribir: las dudas que lo
            frenan son estas tres. Montos y porcentajes salen de siteConfig. */}
        <section aria-labelledby="condiciones-contacto" className="py-12 lg:py-16 border-t border-[#1A1A1A]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <h2
              id="condiciones-contacto"
              className="text-xl lg:text-2xl font-bold tracking-tight"
            >
              Antes de que preguntes
            </h2>
            <dl className="grid sm:grid-cols-3 gap-px bg-[#1F1F1F] border border-[#1F1F1F] mt-6">
              <div className="bg-[#0A0A0A] p-5 lg:p-6">
                <dt className="text-[15px] font-bold">¿Cómo se paga?</dt>
                <dd className="text-[#B0B0B0] text-sm mt-2 leading-relaxed">
                  {terms.payment.upfront}% al iniciar y {terms.payment.onDelivery}% al
                  aprobar el resultado. La consultoría se paga 100% al reservar.
                </dd>
              </div>
              <div className="bg-[#0A0A0A] p-5 lg:p-6">
                <dt className="text-[15px] font-bold">¿Desde cuánto?</dt>
                <dd className="text-[#B0B0B0] text-sm mt-2 leading-relaxed">
                  Sitio Funcional desde {siteConfig.pricing.offerLabelIva("sitio-funcional")}.
                  Plataforma desde {siteConfig.pricing.offerLabelIva("plataforma")}. App
                  a medida: {A_COTIZAR.charAt(0).toLowerCase() + A_COTIZAR.slice(1)}.{" "}
                  <Link
                    href="/#niveles"
                    className="text-[#4cfc0f] underline decoration-[#4cfc0f]/50 underline-offset-[3px] hover:decoration-[#4cfc0f]"
                  >
                    Ver los tres niveles
                  </Link>
                  .
                </dd>
              </div>
              <div className="bg-[#0A0A0A] p-5 lg:p-6">
                <dt className="text-[15px] font-bold">¿Con quién hablo?</dt>
                <dd className="text-[#B0B0B0] text-sm mt-2 leading-relaxed">
                  Con quien construye el proyecto, no con un intermediario.
                </dd>
              </div>
            </dl>

            <p className="text-white text-base lg:text-lg font-semibold mt-8 max-w-2xl leading-snug">
              Antes de pagar un peso recibes por escrito qué incluye, cuánto
              cuesta y cuándo se entrega.
            </p>

            <p className="text-[#8A8A8A] text-sm mt-6 max-w-2xl leading-relaxed">
              ¿Ya eres cliente y necesitas ayuda con un proyecto existente? El{" "}
              <Link
                href="/centro-de-atencion"
                className="text-[#4cfc0f] underline decoration-[#4cfc0f]/50 underline-offset-[3px] hover:decoration-[#4cfc0f]"
              >
                Centro de Atención
              </Link>{" "}
              está disponible a cualquier hora.
            </p>
          </div>
        </section>

        {/* ── Objeciones, en el punto donde se decide (Fase 6) ── */}
        <PreguntasFrecuentes
          id="dudas"
          titulo="Lo que casi todos preguntan antes de escribir"
          preguntas={OBJECIONES_CONTACTO}
          iconos={[]}
          whatsappHref={getWhatsAppLink("contacto")}
        />
      </main>
      <Footer />
    </>
  )
}
