import { siteConfig, getOffer, monto, priceLabel } from "@/lib/site-config"

/**
 * Preguntas frecuentes de la home (COPY_DECK_V2 §2.12).
 *
 * <details> nativo: la respuesta está en el HTML aunque esté cerrada, así que
 * la leen buscadores y lectores de pantalla, y no hace falta JavaScript. El
 * JSON-LD FAQPage usa exactamente las mismas preguntas y respuestas.
 *
 * Cifras desde siteConfig: precios de entrada, porcentajes de pago, tiempos y
 * planes de seguimiento.
 */
const { pricing, terms, maintenancePlans } = siteConfig
const plan = (id: string) => maintenancePlans.find((p) => p.id === id)!.price
const t = terms.timelines

export const PREGUNTAS: { q: string; a: string }[] = [
  {
    q: "¿Cuánto cuesta?",
    a: `Un Sitio Funcional empieza en ${pricing.offerLabel("sitio-funcional")}, una Plataforma en ${monto(getOffer("plataforma").startingPrice)} y una App a medida en ${monto(getOffer("app-a-medida").startingPrice)}. Todos los precios incluyen IVA. El precio final depende de lo que tu negocio necesite y lo recibes por escrito antes de empezar.`,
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
    a: "Sí. Trabajamos con Mercado Pago, donde ya tenemos proyectos funcionando. La tienda sencilla entra en el Sitio Funcional.",
  },
  {
    q: "¿Me dan factura?",
    a: "Sí. Emitimos factura (CFDI). Nos envías tus datos fiscales al pagar y la recibes por correo.",
  },
  {
    q: "¿Qué pasa después de publicar?",
    a: `Incluye soporte el primer mes. Después puedes contratar un plan de seguimiento (${priceLabel(plan("sitio"))}/mes para sitios y desde ${priceLabel(plan("sistemas"))}/mes para sistemas, IVA incluido) o llevar el hosting por tu cuenta.`,
  },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: PREGUNTAS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
}

export default function PreguntasFrecuentes() {
  return (
    <section
      id="preguntas"
      aria-labelledby="preguntas-titulo"
      className="bg-[#F7F7F5] py-12 lg:py-20 border-t border-[#E2E2DE]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2
              id="preguntas-titulo"
              className="text-[1.6rem] sm:text-3xl lg:text-[2.5rem] font-bold text-[#0A0A0A] leading-[1.15] text-balance tracking-tight"
            >
              Preguntas frecuentes
            </h2>
          </div>

          <div className="lg:col-span-8 mt-6 lg:mt-0 border-t border-[#D8D8D2]">
            {PREGUNTAS.map(({ q, a }) => (
              <details key={q} className="group border-b border-[#D8D8D2]">
                <summary className="flex items-center justify-between gap-4 py-4 lg:py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-[15px] lg:text-base font-semibold text-[#0A0A0A] hover:text-[#1F7A00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F7A00]">
                  {q}
                  <span
                    aria-hidden="true"
                    className="font-mono text-lg leading-none text-[#1F7A00] shrink-0 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="text-[#4A4A4A] text-sm lg:text-[15px] leading-relaxed pb-5 pr-8 max-w-prose">
                  {a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
