import Image from "next/image"
import { estiloCara } from "@/lib/encuadre"
import {
  DollarSign,
  CreditCard,
  Clock,
  Globe,
  HelpCircle,
  ShoppingCart,
  FileText,
  LifeBuoy,
  ShieldCheck,
  CalendarClock,
  Scale,
  MapPin,
  ThumbsUp,
  type LucideIcon,
} from "lucide-react"
import { siteConfig, montoDe, priceLabel } from "@/lib/site-config"
import { getWhatsAppLink } from "@/lib/whatsapp"
import { CTA } from "@/lib/cta"
import { OBJECIONES_HOME } from "@/lib/objeciones"

/**
 * Preguntas frecuentes de la home (COPY_DECK_V2 §2.12).
 *
 * <details> nativo: la respuesta está en el HTML aunque esté cerrada, así que
 * la leen buscadores y lectores de pantalla, y no hace falta JavaScript. El
 * JSON-LD FAQPage usa exactamente las mismas preguntas y respuestas.
 *
 * Cifras desde siteConfig: precios de entrada, porcentajes de pago, tiempos y
 * planes de seguimiento.
 *
 * VISUAL (C4): icono pequeño por pregunta (decorativo) y, en la columna del
 * título, la tarjeta «¿Otra duda?» con foto en círculo y el botón de
 * WhatsApp. En móvil la tarjeta va después de las preguntas (orden del DOM);
 * desde lg ocupa el hueco bajo el título.
 */
const { pricing, terms, maintenancePlans } = siteConfig
const plan = (id: string) => maintenancePlans.find((p) => p.id === id)!.price
const t = terms.timelines

/** «¿Otra duda?»: persona atendiendo por teléfono (C6), encuadrada en la cara. */
const FOTO_DUDA = "/imgs/circulos/circulo-07.webp"

export const PREGUNTAS: { q: string; a: string }[] = [
  {
    q: "¿Cuánto cuesta?",
    a: `Un Sitio Funcional empieza en ${pricing.offerLabel("sitio-funcional")}, una Plataforma en ${montoDe("plataforma")}. La App a medida se cotiza después de revisar tu proceso. Los precios incluyen IVA. El precio final depende de lo que tu negocio necesite y lo recibes por escrito antes de empezar.`,
  },
  {
    q: "¿Cómo se paga?",
    a: `${terms.payment.upfront}% al iniciar y ${terms.payment.onDelivery}% cuando apruebas el resultado.`,
  },
  {
    q: "¿Cuánto tarda?",
    a: `Un sitio funcional suele tomar entre ${t["sitio-funcional"].min} y ${t["sitio-funcional"].max} semanas. Una plataforma, entre ${t.plataforma.min} y ${t.plataforma.max}.`,
  },
  {
    q: "¿Y si ya tengo página o redes sociales?",
    a: "No empezamos de cero. Las redes ayudan a que te vean, pero no arman cotizaciones, no cobran en línea ni te dan un panel con tus datos.",
  },
  {
    q: "¿Necesito saber de tecnología?",
    a: "No. Hablamos de tu negocio, no de tecnología. Tú aportas la información; nosotros definimos la estructura y lo que dice cada sección.",
  },
  {
    q: "¿Puedo cobrar en línea?",
    a: "Sí. Trabajamos con Mercado Pago, donde ya tenemos proyectos funcionando. La tienda sencilla, de hasta 10 productos, entra en el Sitio Funcional; con más de 10 o con cuentas de clientes, pasa a Plataforma.",
  },
  {
    q: "¿Me dan factura?",
    a: "Sí. Emitimos factura (CFDI). Nos envías tus datos fiscales al pagar y la recibes por correo.",
  },
  {
    q: "¿Qué pasa después de publicar?",
    a: `Incluye soporte el primer mes. Después puedes contratar un plan de seguimiento (${priceLabel(plan("sitio"))}/mes para sitios y desde ${priceLabel(plan("sistemas"))}/mes para sistemas, IVA incluido). El plan es opcional: el sitio sigue funcionando si no lo contratas.`,
  },
  // Objeciones de compra (Fase 6): donde la gente decide, no solo en Ayuda.
  ...OBJECIONES_HOME.map(({ q, a }) => ({ q, a })),
]

/** Un icono por pregunta, en el mismo orden que PREGUNTAS. */
// Mismo orden que PREGUNTAS: las 8 de siempre y luego las 5 objeciones de OBJECIONES_HOME.
const ICONOS: LucideIcon[] = [
  DollarSign, CreditCard, Clock, Globe, HelpCircle, ShoppingCart, FileText, LifeBuoy,
  ShieldCheck, ThumbsUp, CalendarClock, Scale, MapPin,
]

function faqJsonLd(preguntas: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preguntas.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  }
}

/**
 * Sin props, son las preguntas de la home. /consultoria (C5) pasa las suyas,
 * sus iconos y el enlace de WhatsApp de «¿Otra duda?».
 */
export default function PreguntasFrecuentes({
  preguntas = PREGUNTAS,
  iconos = ICONOS,
  whatsappHref = getWhatsAppLink("faq"),
  titulo = "Preguntas frecuentes",
  id = "preguntas",
}: {
  preguntas?: { q: string; a: string }[]
  iconos?: LucideIcon[]
  whatsappHref?: string
  /** Título de la sección y ancla; Contacto y /soluciones usan los suyos. */
  titulo?: string
  id?: string
} = {}) {
  const jsonLd = faqJsonLd(preguntas)
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="bg-[#F7F7F5] py-12 lg:py-20 border-t border-[#E2E2DE]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12">
          <div className="lg:col-span-4 lg:row-start-1">
            <h2
              id={`${id}-titulo`}
              className="text-[1.6rem] sm:text-3xl lg:text-[2.5rem] font-bold text-[#0A0A0A] leading-[1.15] text-balance tracking-tight"
            >
              {titulo}
            </h2>
          </div>

          <div className="lg:col-span-8 lg:col-start-5 lg:row-start-1 lg:row-span-2 mt-6 lg:mt-0 border-t border-[#D8D8D2]">
            {preguntas.map(({ q, a }, i) => {
              const Icono = iconos[i] ?? HelpCircle
              return (
              <details key={q} className="group border-b border-[#D8D8D2]">
                <summary className="flex items-center justify-between gap-4 py-4 lg:py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-[15px] lg:text-base font-semibold text-[#0A0A0A] hover:text-[#1F7A00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F7A00]">
                  <span className="flex items-center gap-3">
                    <Icono aria-hidden="true" className="size-4 shrink-0 text-[#1F7A00]" strokeWidth={2} />
                    {q}
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-lg leading-none text-[#1F7A00] shrink-0 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="text-[#4A4A4A] text-sm lg:text-[15px] leading-relaxed pb-5 pl-7 pr-8 max-w-prose">
                  {a}
                </p>
              </details>
              )
            })}
          </div>

          {/* ¿Otra duda? */}
          <div className="lg:col-span-4 lg:row-start-2 lg:self-start mt-8 bg-white border border-[#E2E2DE] p-5 lg:p-6 flex items-start gap-4">
            <span className="relative block size-12 sm:size-16 shrink-0 rounded-full overflow-hidden bg-[#E2E2DE]">
              <Image
                src={FOTO_DUDA}
                alt="Hombre sonriendo mientras atiende una llamada frente a su laptop"
                fill
                loading="lazy"
                // Foto 3:2 en un círculo, con acercamiento de 1.5 (ZOOM_CARA):
                // se pinta a ~2.25 × el diámetro.
                sizes="(min-width: 640px) 144px, 108px"
                className="object-cover"
                style={estiloCara(FOTO_DUDA)}
              />
            </span>
            <div className="min-w-0">
              <p className="text-base font-bold text-[#0A0A0A]">¿Otra duda?</p>
              <p className="text-[#4A4A4A] text-sm mt-1 leading-relaxed">
                Si tu pregunta no está aquí, escríbenos y lo platicamos.
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 bg-[#0A0A0A] text-white font-semibold px-5 py-3 text-sm inline-flex items-center justify-center gap-2 transition-colors hover:bg-[#1F7A00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F7A00]"
              >
                {CTA.whatsapp}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
