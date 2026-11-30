import { siteConfig } from "@/lib/site-config"

/**
 * «Por qué USERS» (PLAN_OPTIMIZACION_V1, fase 2). Sustituye en la Home a la
 * sección de los tres pilares: la tesis va como título, los pilares en una
 * línea y el comparativo frente a las alternativas que el dueño ya conoce.
 *
 * Tono: compara casos de uso, no calidades (misma regla que la respuesta del
 * chat sobre Wix y freelance). No se descalifica a nadie: cada alternativa
 * dice cuándo sí conviene.
 */
const { payment } = siteConfig.terms

const OPCIONES: { titulo: string; texto: string; destacada?: true }[] = [
  {
    titulo: "Una plantilla (Wix, Shopify)",
    texto:
      "Conviene si necesitas una página de presentación y la vas a mantener tú. Cuando el sitio tiene que cotizar con tus reglas o dar acceso a tus clientes, se llena de parches.",
  },
  {
    titulo: "Un freelancer",
    texto:
      "Suele salir más barato al inicio. Lo que cambia es quién responde si algo falla, quién mantiene el hosting y qué pasa si la persona deja de estar disponible.",
  },
  {
    titulo: "Una agencia",
    texto:
      "Cubre todo, pero tratas con un vendedor y pagas su estructura, y quien programa no es quien escuchó cómo funciona tu negocio.",
  },
  {
    titulo: "USERS",
    texto: `Precio con IVA desde el inicio, una herramienta útil incluida, el ${payment.onDelivery}% final hasta que apruebas y trato directo con quien construye tu proyecto.`,
    destacada: true,
  },
]

export default function PorQueUsers() {
  return (
    <section
      id="por-que-users"
      aria-labelledby="por-que-users-titulo"
      className="bg-[#0A0A0A] text-white py-12 lg:py-20 border-t border-[#1A1A1A]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#4cfc0f]">
            Por qué USERS
          </span>
          <h2
            id="por-que-users-titulo"
            className="text-[1.6rem] sm:text-3xl lg:text-[2.5rem] font-bold leading-[1.15] mt-3 text-balance tracking-tight"
          >
            Una página que solo informa deja el trabajo donde estaba.
          </h2>
          <p className="text-[#B0B0B0] text-[15px] lg:text-lg mt-4 leading-relaxed">
            Todo proyecto combina tres cosas: lo que ve tu cliente, lo que puede
            hacer ahí mismo y lo que tú administras desde tu panel. Así se compara
            con lo que probablemente ya consideraste:
          </p>
        </div>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#1F1F1F] border border-[#1F1F1F] mt-8 lg:mt-10">
          {OPCIONES.map((o) => (
            <li
              key={o.titulo}
              className={o.destacada ? "bg-[#0E1A0A] p-5 sm:p-6 lg:p-7 ring-1 ring-inset ring-[#4cfc0f]/50" : "bg-[#0A0A0A] p-5 sm:p-6 lg:p-7"}
            >
              <h3 className={`text-lg font-bold tracking-tight ${o.destacada ? "text-[#4cfc0f]" : "text-white"}`}>
                {o.titulo}
              </h3>
              <p className="text-[#B0B0B0] text-sm mt-2 leading-relaxed">{o.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
