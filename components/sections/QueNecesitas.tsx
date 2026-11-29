import Link from "next/link"
import Image from "next/image"
import { Sparkles } from "lucide-react"
import { siteConfig, getOffer, getConsultoria, monto, tienePrecio, montoDe, type OfferId } from "@/lib/site-config"
import { CTA } from "@/lib/cta"
import { focoBanner } from "@/lib/encuadre"

/**
 * «¿Qué necesitas?» (COPY_DECK_V2 §2.3): ocho tarjetas escritas como lo dice
 * el cliente, cada una con su nivel y precio. Las cifras salen de siteConfig.
 *
 * ENLACES. Cada tarjeta lleva a la página de solución de su nivel, con el
 * mismo criterio que el Motor (MOTOR_AUDITORIA_V1 §4.5). La de consultoría
 * enlaza solo cuando /consultoria exista (siteConfig.consultoria.pagina); la
 * última va al Motor.
 *
 * FOTOS (C4b, C5b): banner a todo el ancho arriba de cada tarjeta, 112 px
 * de alto en móvil y 140 desde lg (~2:1), con un degradado negro abajo y
 * las esquinas superiores de la tarjeta. La del Motor es un banner verde
 * con Sparkles. Fotos de stock ya aprobadas en public/imgs, sin crédito
 * visible (misma convención que los círculos del cierre). Bajo el pliegue:
 * lazy. En una franja tan ancha object-cover ajusta la foto al ancho de la
 * tarjeta, así que `sizes` es el ancho de la tarjeta; el alto fijo evita
 * cualquier salto de layout.
 */
/** El encuadre de cada foto vive en lib/encuadre (FOCO_BANNER). */
type Foto = {
  src: string
  alt: string
}

/**
 * Ancho de la tarjeta: 1 columna, 2 desde sm, 4 desde lg (máx. 1216/4).
 * En móvil se declaran 320 px (un poco menos que el ancho real) y calidad
 * 50: las franjas quedan dentro del umbral de carga diferida de Chrome y se
 * bajan con la página; a tamaño y calidad completos sumaban +108 KB a la
 * home (medición C4b).
 */
const SIZES = "(min-width: 1024px) 304px, (min-width: 640px) 48vw, 320px"

type Tarjeta = {
  dice: string
  ejemplo: string | null
  href: string | null
  foto?: Foto
} & ({ nivel: OfferId } | { consultoria: true } | { motor: true })

const SESION = getConsultoria("sesion-estrategia")

const TARJETAS: Tarjeta[] = [
  {
    dice: "Quiero que mis clientes me pidan cita en línea",
    foto: { src: "/imgs/circulos/circulo-05.webp", alt: "Cosmetóloga atendiendo a una clienta en su cabina" },
    ejemplo: "Consultorio, taller, despacho",
    nivel: "sitio-funcional",
    href: "/soluciones/desarrollo-web",
  },
  {
    dice: "Quiero vender mis productos en línea",
    foto: { src: "/imgs/cards/card-presencia.webp", alt: "Persona revisando en su laptop la tienda en línea de su negocio" },
    ejemplo: "Tienda de ropa, repostería (hasta 10 productos)",
    nivel: "sitio-funcional",
    href: "/soluciones/desarrollo-web",
  },
  {
    dice: "Quiero dejar de cotizar por mensaje",
    foto: { src: "/imgs/circulos/circulo-08.webp", alt: "Persona revisando un pedido en su celular frente a la computadora" },
    ejemplo: "Imprenta, eventos, instalaciones",
    nivel: "sitio-funcional",
    href: "/soluciones/cotizadores-digitales",
  },
  {
    dice: "Quiero administrar socios, accesos y cobros",
    foto: { src: "/imgs/circulos/circulo-01.webp", alt: "Recepcionista atendiendo a una clienta en la recepción de un estudio" },
    ejemplo: "Gimnasio, club, academia",
    nivel: "plataforma",
    href: "/soluciones/portales-para-clientes",
  },
  {
    dice: "Quiero mi propia plataforma: clientes con cuenta y yo con panel de control",
    foto: { src: "/imgs/circulos/circulo-03.webp", alt: "Dueña de una cafetería sonriendo en su local" },
    ejemplo: "Salón, clínica, distribuidor",
    nivel: "plataforma",
    href: "/soluciones/portales-para-clientes",
  },
  {
    dice: "Quiero un sistema que funcione como mi negocio",
    foto: { src: "/imgs/cards/card-funcion.webp", alt: "Persona registrando un pedido en la pantalla táctil del punto de venta de un café" },
    ejemplo: "Producción, punto de venta propio",
    nivel: "app-a-medida",
    href: "/soluciones/software-a-medida",
  },
  {
    dice: "Quiero ordenar mi negocio antes de invertir",
    foto: { src: "/imgs/cards/card-control.webp", alt: "Dueña de una tienda de ropa trabajando en su laptop" },
    ejemplo: "Cualquier negocio",
    consultoria: true,
    href: siteConfig.consultoria.pagina,
  },
  {
    dice: "No sé qué necesito",
    ejemplo: null,
    motor: true,
    href: "/analisis",
  },
]

/**
 * Etiqueta de nivel sobre el banner (C5b), cuatro estilos distintos con los
 * tokens del sitio. Los de contorno llevan un fondo oscuro translúcido para
 * leerse sobre cualquier foto. El nivel ya no se repite en el pie.
 */
const CHIP: Record<OfferId | "consultoria", string> = {
  "sitio-funcional": "bg-[#4cfc0f] text-black",
  plataforma: "bg-[#F7F7F5] text-black",
  "app-a-medida": "border border-[#4cfc0f] text-[#4cfc0f] bg-black/65",
  consultoria: "border border-white text-white bg-black/65",
}

function Chip({ t }: { t: Tarjeta }) {
  const clave = "nivel" in t ? t.nivel : "consultoria" in t ? "consultoria" : null
  if (!clave) return null
  const texto = clave === "consultoria" ? "Consultoría" : getOffer(clave).name
  return (
    <span
      className={`absolute top-3 left-3 z-[1] font-mono text-[10px] font-bold uppercase tracking-[0.12em] leading-none px-2 py-1.5 rounded-[6px] ${CHIP[clave]}`}
    >
      {texto}
    </span>
  )
}

/** El precio pesa más que el resto del pie (C5b). */
const PRECIO = "whitespace-nowrap font-sans text-[15px] lg:text-base font-bold text-white"

function Nivel({ t }: { t: Tarjeta }) {
  if ("nivel" in t) {
    // App a medida no tiene precio de lista (COPY_DECK_V2 §15).
    if (!tienePrecio(t.nivel)) return <span className={PRECIO}>a cotizar</span>
    return (
      <>
        desde <span className={PRECIO}>{montoDe(t.nivel)}</span>
      </>
    )
  }
  if ("consultoria" in t) {
    return (
      <>
        desde <span className={PRECIO}>{monto(SESION.priceIncIva)}</span>
      </>
    )
  }
  return (
    <>
      <span className="text-[13px] font-bold">{CTA.analizar}</span> (gratis)
    </>
  )
}

export default function QueNecesitas() {
  return (
    <section
      id="que-necesitas"
      aria-labelledby="que-necesitas-titulo"
      className="bg-[#0A0A0A] text-white py-12 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#4cfc0f]">
            Empieza por aquí
          </span>
          <h2
            id="que-necesitas-titulo"
            className="text-[1.6rem] sm:text-3xl lg:text-[2.5rem] font-bold leading-[1.15] mt-3 text-balance tracking-tight"
          >
            No necesitas saber de tecnología.
          </h2>
          <p className="text-[#B0B0B0] text-[15px] lg:text-lg mt-4 leading-relaxed">
            Dinos qué quieres lograr y te decimos qué te conviene.
          </p>
        </div>

        {/* C5b: cada tarjeta es una pieza propia (gap de 16 px, radio de 14 px,
            fondo un poco más claro que la sección y borde tenue). El banner
            hereda las esquinas superiores por el overflow-hidden de la
            tarjeta. Hover/focus: sube 2 px y el borde pasa a verde. */}
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 lg:mt-12">
          {TARJETAS.map((t) => {
            const destacada = "motor" in t
            const contenido = (
              <>
                {t.foto ? (
                  <span className="relative block h-[112px] lg:h-[140px] shrink-0 overflow-hidden bg-[#111]">
                    <Image
                      src={t.foto.src}
                      alt={t.foto.alt}
                      fill
                      loading="lazy"
                      sizes={SIZES}
                      quality={50}
                      className="object-cover"
                      style={{ objectPosition: focoBanner(t.foto.src) }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/70 to-transparent"
                    />
                    <Chip t={t} />
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex items-center justify-center h-[112px] lg:h-[140px] shrink-0 bg-[#4cfc0f] text-black"
                  >
                    <Sparkles className="size-7 lg:size-8" strokeWidth={1.75} />
                  </span>
                )}
                <span className="flex flex-col flex-1 p-5 lg:p-6">
                  <span className="text-[15px] lg:text-base font-bold leading-snug text-white">
                    {t.dice}
                  </span>
                  {t.ejemplo && (
                    <span className="block text-[#8A8A8A] text-[13px] mt-2 leading-relaxed">
                      {t.ejemplo}
                    </span>
                  )}
                  <span
                    className={`flex items-baseline justify-between gap-3 mt-auto pt-5 font-mono text-[11px] leading-relaxed ${destacada ? "text-[#4cfc0f]" : "text-[#9A9A9A]"}`}
                  >
                    <span>
                      <Nivel t={t} />
                    </span>
                    {t.href && (
                      <span className="text-[#4cfc0f] shrink-0" aria-hidden="true">
                        →
                      </span>
                    )}
                  </span>
                </span>
              </>
            )
            const caja = "flex flex-col h-full rounded-[14px] overflow-hidden border border-white/[0.08] bg-[#121212]"
            return (
              <li key={t.dice}>
                {t.href ? (
                  <Link
                    href={t.href}
                    className={`${caja} motion-safe:transition-[transform,border-color] motion-safe:duration-200 hover:border-[#4cfc0f] motion-safe:hover:-translate-y-0.5 focus-visible:border-[#4cfc0f] motion-safe:focus-visible:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f]`}
                  >
                    {contenido}
                  </Link>
                ) : (
                  <div className={caja}>{contenido}</div>
                )}
              </li>
            )
          })}
        </ul>

        <p className="text-[#8A8A8A] text-[13px] mt-6 max-w-2xl leading-relaxed">
          Todos los precios incluyen IVA. A veces la respuesta honesta es que
          todavía no necesitas construir nada, y te lo decimos.
        </p>
      </div>
    </section>
  )
}
