import Link from "next/link"
import Image from "next/image"
import { focoCirculo } from "@/lib/encuadre"
import type { Metadata } from "next"
import {
  ClipboardCheck,
  Tag,
  Megaphone,
  ScanSearch,
  CalendarClock,
  Video,
  Wallet,
  RotateCcw,
  FileText,
  ShieldCheck,
  PiggyBank,
  Scale,
  CircleHelp,
  Clock,
  Receipt,
  type LucideIcon,
} from "lucide-react"
import Header from "@/components/site/Header"
import Footer from "@/components/site/Footer"
import FotoEquipo from "@/components/sections/FotoEquipo"
import ExpertosFila from "@/components/sections/ExpertosFila"
import PreguntasFrecuentes from "@/components/sections/PreguntasFrecuentes"
import {
  siteConfig,
  defaultOgImage,
  ogComun,
  getConsultoria,
  monto,
  priceLabel,
  type ConsultoriaId,
} from "@/lib/site-config"
import { getWhatsAppLink, getWhatsAppLinkServicio } from "@/lib/whatsapp"
import { CTA } from "@/lib/cta"

/**
 * /consultoria (COPY_DECK_V2 §5, §13 y §14). Textos del deck tal cual;
 * nombres y precios de siteConfig.consultoria.
 *
 * IMÁGENES: el hero usa circulos/circulo-10 (foto de stock, sin crédito
 * visible, igual que el resto del sitio) mientras no exista la imagen nueva
 * del §9. «Quién te atiende» usa equipo-03-pizarron (C7, stock).
 */
const SESION = getConsultoria("sesion-estrategia")
const DESCRIPTION = `Sesiones para ordenar tu negocio: sesión de estrategia, precios y oferta, plan de marketing y revisión de tu sitio. Desde ${priceLabel(SESION.priceIncIva)} con IVA incluido. Siempre con un plan por escrito.`
const TITLE = "Consultoría para micro y pequeñas empresas | USERS"

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/consultoria" },
  openGraph: {
    ...ogComun,
    images: [defaultOgImage],
    title: TITLE,
    description: DESCRIPTION,
    url: "/consultoria",
  },
}

/** Tabla del §5. El nombre y el precio salen de siteConfig. */
const SERVICIOS: { id: ConsultoriaId; icono: LucideIcon; paraQuien: string; teLlevas: string }[] = [
  {
    id: "sesion-estrategia",
    icono: ClipboardCheck,
    paraQuien: "Si sientes que vendes menos de lo que podrías y no sabes por dónde empezar.",
    teLlevas: "Sesión de 90 minutos y un plan de una página con lo primero que conviene arreglar.",
  },
  {
    id: "precio-oferta",
    icono: Tag,
    paraQuien: "Si no estás seguro de cuánto cobrar o de qué paquetes ofrecer.",
    teLlevas: "2 sesiones y una hoja con tus precios, paquetes y márgenes.",
  },
  {
    id: "marketing-90",
    icono: Megaphone,
    paraQuien: "Si publicas pero no ves clientes nuevos.",
    teLlevas: "Un plan con WhatsApp como canal principal, Google Maps, redes y calendario de contenido.",
  },
  {
    id: "revision-sitio",
    icono: ScanSearch,
    paraQuien: "Si ya tienes sitio o tienda y no convierte.",
    teLlevas: "Una auditoría con la lista de mejoras ordenada por impacto.",
  },
  {
    id: "acompanamiento",
    icono: CalendarClock,
    paraQuien: "Si quieres a alguien que te ayude a decidir cada mes.",
    teLlevas: "2 sesiones de 60 minutos al mes y consultas por escrito durante la semana.",
  },
]

const PASOS = [
  "Nos escribes por WhatsApp y platicamos tu caso.",
  "Agendamos la sesión.",
  "Recibes tu plan por escrito.",
]

/** §13, redacción tal cual salvo «Pago» (C5b: sin «no aplica 60/40»). */
const CONDICIONES: { tema: string; icono: LucideIcon; texto: string }[] = [
  {
    tema: "Modalidad",
    icono: Video,
    texto:
      "Videollamada por defecto. También presencial: sin costo de traslado en CDMX y su zona metropolitana; fuera de ella, el traslado se acuerda y se cobra antes de confirmar.",
  },
  {
    tema: "Pago",
    icono: Wallet,
    texto:
      "Pagas el 100 % al reservar. Acompañamiento mensual: se cobra por adelantado cada mes y puedes cancelar antes del siguiente cobro.",
  },
  { tema: "Reprogramar", icono: RotateCcw, texto: "Gratis hasta 24 horas antes, una vez." },
  {
    tema: "Entrega del plan",
    icono: FileText,
    texto:
      "Sesión de estrategia: 2 días hábiles · Precio y oferta: 3 · Plan de marketing: 5 · Revisión de sitio o tienda: 5 · Acompañamiento: resumen por escrito de cada sesión en 24 horas.",
  },
  {
    tema: "Garantía",
    icono: ShieldCheck,
    texto:
      "Sesión de estrategia: si al terminar no te llevas un plan claro, te devolvemos tu pago. Los demás: ajustes sin costo a tu plan escrito durante 7 días.",
  },
]

const nombre = (id: ConsultoriaId) => getConsultoria(id).nombre

/**
 * FAQ del §5. La 3 no trae redacción en el deck («Según la tabla»): se arma
 * con las duraciones que da la tabla y, para Plan de marketing y Revisión,
 * la línea aprobada en C5b.
 */
const PREGUNTAS = [
  { q: "¿Necesito tener un sitio?", a: "No. Muchas sesiones son antes de tener sitio." },
  {
    q: "¿Qué pasa si no me sirve?",
    a: "Si en la Sesión de estrategia no te llevas un plan claro, te devolvemos tu pago. En los demás servicios, ajustamos tu plan sin costo durante los 7 días siguientes.",
  },
  {
    q: "¿Cuánto dura cada servicio?",
    a: `${nombre("sesion-estrategia")}: una sesión de 90 minutos. ${nombre("precio-oferta")}: 2 sesiones. ${nombre("acompanamiento")}: 2 sesiones de 60 minutos al mes. En el Plan de marketing y la Revisión te confirmamos el tiempo al agendar. Los entregables siempre van por escrito.`,
  },
  {
    q: "¿Cuándo recibo mi plan?",
    a: "Entre 2 y 5 días hábiles después de tu última sesión, según el servicio.",
  },
  { q: "¿Me dan factura?", a: "Sí. Emitimos factura (CFDI)." },
]
const ICONOS_FAQ: LucideIcon[] = [CircleHelp, ShieldCheck, Clock, FileText, Receipt]

const BOTON_PRINCIPAL =
  "group w-full sm:w-auto whitespace-nowrap bg-[#4cfc0f] text-black font-bold px-6 py-4 text-[15px] inline-flex items-center justify-center gap-2.5 transition-all hover:shadow-[0_0_32px_rgba(76,252,15,0.4)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
const BOTON_SECUNDARIO =
  "group w-full sm:w-auto whitespace-nowrap border border-[#2E2E2E] text-white font-semibold px-6 py-4 text-[15px] inline-flex items-center justify-center gap-2.5 transition-colors hover:border-[#4cfc0f] hover:text-[#4cfc0f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f]"

const EYEBROW = "font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#4cfc0f]"
const H2 = "text-[1.6rem] sm:text-3xl lg:text-[2.5rem] font-bold leading-[1.15] mt-3 text-balance tracking-tight"

/**
 * JSON-LD: migas y un Service con los cinco servicios como Offer, precio en
 * MXN con IVA incluido (el acompañamiento, por mes). Cifras de siteConfig.
 */
const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Consultoría", item: `${siteConfig.url}/consultoria` },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Consultoría para micro y pequeñas empresas",
    serviceType: "Consultoría de negocio",
    url: `${siteConfig.url}/consultoria`,
    areaServed: { "@type": "Country", name: "México" },
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios de consultoría",
      itemListElement: siteConfig.consultoria.services.map((s) => ({
        "@type": "Offer",
        name: s.nombre,
        url: `${siteConfig.url}/consultoria`,
        price: s.priceIncIva,
        priceCurrency: "MXN",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: s.priceIncIva,
          priceCurrency: "MXN",
          valueAddedTaxIncluded: true,
          ...(s.mensual ? { unitText: "MES", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" } } : {}),
        },
      })),
    },
  },
]

export default function ConsultoriaPage() {
  const reservar = getWhatsAppLink("consultoriaPagina")
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <Header />
      <main id="contenido" className="bg-[#0A0A0A] text-white">
        {/* ── Hero ── */}
        <header className="relative pt-28 pb-12 lg:pt-36 lg:pb-20 overflow-hidden">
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
              <span className="text-[#9E9E9E]">Consultoría</span>
            </nav>

            <div className="lg:grid lg:grid-cols-12 lg:gap-12 lg:items-center mt-5">
              <div className="lg:col-span-6">
                <p className={EYEBROW}>Consultoría</p>
                <h1 className="text-[1.85rem] sm:text-4xl lg:text-[3rem] font-bold leading-[1.12] mt-3 text-balance tracking-tight">
                  Ordena tu negocio antes de invertir en tecnología.
                </h1>
                <p className="text-[#B0B0B0] text-[15px] lg:text-lg mt-4 lg:mt-5 max-w-xl leading-relaxed">
                  Sesiones con un experto de USERS para decidir qué vender, a cuánto,
                  cómo promoverlo y qué sí vale la pena construir. Siempre sales con
                  un plan por escrito.
                </p>
                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mt-7">
                  <a href={reservar} target="_blank" rel="noopener noreferrer" className={BOTON_PRINCIPAL}>
                    {CTA.reservar}
                  </a>
                  <Link href="/analisis" className={BOTON_SECUNDARIO}>
                    {CTA.analizarGratis}
                    <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
                  </Link>
                </div>
                <p className="font-mono text-[11px] text-[#8A8A8A] mt-5">
                  Desde{" "}
                  <span className="text-white whitespace-nowrap">
                    {siteConfig.consultoria.label("sesion-estrategia")}
                  </span>
                </p>
              </div>
              {/* Primer pantallazo en escritorio: carga prioritaria. */}
              <div className="lg:col-span-6 mt-8 lg:mt-0">
                <div className="relative aspect-[3/2] rounded-2xl overflow-hidden ring-1 ring-white/10 bg-[#111]">
                  <Image
                    src="/imgs/circulos/circulo-10.webp"
                    alt="Dueña de negocio platicando con una asesora que revisa información en una tableta"
                    fill
                    loading="eager"
                    fetchPriority="high"
                    sizes="(min-width: 1280px) 592px, (min-width: 1024px) 46vw, 92vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* ── Cinco servicios ── */}
        <section aria-labelledby="servicios" className="py-12 lg:py-20 border-t border-[#1A1A1A]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <h2 id="servicios" className={H2}>
              Cinco servicios
            </h2>
            <p className="text-[#B0B0B0] text-[15px] lg:text-lg mt-3">Todos con IVA incluido.</p>
            {/* Cinco tarjetas sin hueco: 3 + 2 en escritorio (rejilla de 6) y,
                en dos columnas, la última a todo el ancho. */}
            <ul className="grid sm:grid-cols-2 lg:grid-cols-6 gap-px bg-[#1F1F1F] border border-[#1F1F1F] mt-8 lg:mt-12">
              {SERVICIOS.map((s, i) => {
                const c = getConsultoria(s.id)
                return (
                  <li
                    key={s.id}
                    className={`bg-[#0A0A0A] p-5 sm:p-6 lg:p-7 flex flex-col ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${i === SERVICIOS.length - 1 ? "sm:col-span-2" : ""}`}
                  >
                    <span
                      aria-hidden="true"
                      className="flex items-center justify-center size-11 rounded-full border border-[#4cfc0f]/40 text-[#4cfc0f]"
                    >
                      <s.icono className="size-5" strokeWidth={1.75} />
                    </span>
                    <h3 className="text-lg lg:text-xl font-bold mt-4 tracking-tight">{c.nombre}</h3>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8A8A] mt-4">
                      Para quién
                    </p>
                    <p className="text-[#D4D4D4] text-sm mt-1.5 leading-relaxed">«{s.paraQuien}»</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8A8A] mt-4">
                      Qué te llevas
                    </p>
                    <p className="text-[#B0B0B0] text-sm mt-1.5 leading-relaxed flex-1">{s.teLlevas}</p>
                    <p className="flex flex-wrap items-baseline gap-x-1.5 mt-5 pt-4 border-t border-[#1F1F1F]">
                      <span className="text-2xl font-bold tnum">{monto(c.priceIncIva)}</span>
                      <span className="font-mono text-[11px] text-[#B0B0B0]">
                        MXN{c.mensual ? "/mes" : ""}, IVA incluido
                      </span>
                    </p>
                    <a
                      href={getWhatsAppLinkServicio(c.nombre)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${BOTON_SECUNDARIO} mt-4`}
                    >
                      {CTA.reservar}
                      <span className="sr-only">: {c.nombre}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        {/* ── Cómo funciona: infografía de 3 pasos ── */}
        <section aria-labelledby="como-funciona" className="py-12 lg:py-20 border-t border-[#1A1A1A]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <h2 id="como-funciona" className={H2}>
              Cómo funciona
            </h2>
            <ol className="relative grid gap-8 lg:grid-cols-3 lg:gap-6 mt-10 lg:mt-14">
              {/* La línea que une los círculos: vertical en móvil, horizontal desde lg. */}
              <span
                aria-hidden="true"
                className="absolute left-6 top-6 bottom-6 w-px bg-[#4cfc0f]/35 lg:left-[16.66%] lg:right-[16.66%] lg:top-6 lg:bottom-auto lg:w-auto lg:h-px"
              />
              {PASOS.map((paso, i) => (
                <li key={paso} className="relative flex items-center gap-5 lg:flex-col lg:text-center lg:gap-4">
                  <span className="relative z-[1] flex items-center justify-center size-12 shrink-0 rounded-full bg-[#4cfc0f] text-black font-bold text-lg tnum">
                    {i + 1}
                  </span>
                  <span className="text-[15px] lg:text-lg font-semibold text-white max-w-xs leading-snug">
                    {paso}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Condiciones claras (§13) ── */}
        <section aria-labelledby="condiciones" className="py-12 lg:py-20 border-t border-[#1A1A1A]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <p className={EYEBROW}>Sin sorpresas</p>
            <h2 id="condiciones" className={H2}>
              Condiciones claras
            </h2>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-[#1F1F1F] border border-[#1F1F1F] mt-8 lg:mt-12">
              {CONDICIONES.map((c) => (
                <li key={c.tema} className="bg-[#0A0A0A] p-5 lg:p-6">
                  <span
                    aria-hidden="true"
                    className="flex items-center justify-center size-10 rounded-full border border-[#4cfc0f]/40 text-[#4cfc0f]"
                  >
                    <c.icono className="size-[18px]" strokeWidth={1.75} />
                  </span>
                  <h3 className="text-base font-bold mt-4">{c.tema}</h3>
                  <p className="text-[#B0B0B0] text-sm mt-2 leading-relaxed">{c.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Si después quieres construirlo + honestidad ── */}
        <section aria-labelledby="construirlo" className="py-12 lg:py-20 border-t border-[#1A1A1A]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid gap-4 lg:grid-cols-2 lg:gap-6">
            <div className="border border-[#4cfc0f]/30 bg-[#0E0E0E] p-6 lg:p-8 flex gap-5">
              <span
                aria-hidden="true"
                className="flex items-center justify-center size-12 shrink-0 rounded-full bg-[#4cfc0f] text-black"
              >
                <PiggyBank className="size-6" strokeWidth={1.75} />
              </span>
              <div>
                <h2 id="construirlo" className="text-xl lg:text-2xl font-bold tracking-tight">
                  Si después quieres construirlo
                </h2>
                <p className="text-[#B0B0B0] text-[15px] mt-3 leading-relaxed">
                  Si contratas un Sitio Funcional o una Plataforma dentro de los{" "}
                  {siteConfig.consultoria.abonoDias} días siguientes, lo que pagaste de
                  consultoría se descuenta del proyecto.
                </p>
                <Link
                  href="/soluciones"
                  className="inline-flex items-center gap-2 min-h-11 mt-3 text-sm font-semibold text-white border-b-2 border-[#4cfc0f] hover:text-[#4cfc0f] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4cfc0f]"
                >
                  Ver las soluciones
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <div className="border border-[#1F1F1F] bg-[#0E0E0E] p-6 lg:p-8 flex gap-5 items-start">
              <span
                aria-hidden="true"
                className="flex items-center justify-center size-12 shrink-0 rounded-full border border-[#4cfc0f]/40 text-[#4cfc0f]"
              >
                <Scale className="size-6" strokeWidth={1.75} />
              </span>
              <p className="text-white text-lg lg:text-xl font-semibold leading-snug">
                Si lo que necesitas es una herramienta estándar o todavía no necesitas
                tecnología, te lo decimos.
              </p>
            </div>
          </div>
        </section>

        {/* ── Quién te atiende (§5) + expertos (§14) ── */}
        <section aria-labelledby="quien-atiende" className="py-12 lg:py-20 border-t border-[#1A1A1A]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-10 xl:gap-x-14">
              {/* C7: foto de equipo propia de esta página (la Home usa el
                  collage «Quién responde»). Stock, sin crédito visible. */}
              <FotoEquipo
                id="equipo-03-pizarron"
                sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 92vw"
                className="lg:col-start-8 lg:col-span-5 lg:row-start-1 lg:self-center"
              />
              <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-center">
                <h2 id="quien-atiende" className={H2}>
                  Quién te atiende
                </h2>
                <p className="text-[#B0B0B0] text-[15px] lg:text-lg mt-4 leading-relaxed max-w-xl">
                  Un experto de USERS: diseño UX/UI y desarrollo, con más de 10 años de
                  oficio, respaldado por un equipo con más de 50 años de experiencia
                  combinada en diseño, desarrollo, marketing, estrategia de negocio para
                  pymes y gestión de producto.
                </p>
              </div>
            </div>
            <ExpertosFila conExperiencia={false} className="mt-12 lg:mt-16" />
          </div>
        </section>

        <PreguntasFrecuentes
          preguntas={PREGUNTAS}
          iconos={ICONOS_FAQ}
          whatsappHref={reservar}
        />

        {/* ── Cierre ── */}
        <section aria-labelledby="platicamos" className="py-16 lg:py-24 border-t border-[#1A1A1A]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8">
            <span className="relative block size-20 lg:size-24 shrink-0 rounded-full overflow-hidden ring-1 ring-white/10 bg-[#111]">
              <Image
                src="/imgs/circulos/circulo-03.webp"
                alt="Dueña de una cafetería sonriendo en su local"
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 144px, 120px"
                className="object-cover"
                style={{ objectPosition: focoCirculo("/imgs/circulos/circulo-03.webp") }}
              />
            </span>
            <div>
              <h2 id="platicamos" className="text-[1.85rem] sm:text-4xl lg:text-[3rem] font-bold leading-[1.12] tracking-tight">
                ¿Platicamos?
              </h2>
              <a href={reservar} target="_blank" rel="noopener noreferrer" className={`${BOTON_PRINCIPAL} mt-5`}>
                {CTA.reservar}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
