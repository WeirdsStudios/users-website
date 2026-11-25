import Link from "next/link"
import Image from "next/image"
import { Sparkles } from "lucide-react"
import { siteConfig, getOffer, getConsultoria, monto, type OfferId } from "@/lib/site-config"
import { CTA } from "@/lib/cta"

/**
 * «¿Qué necesitas?» (COPY_DECK_V2 §2.3): ocho tarjetas escritas como lo dice
 * el cliente, cada una con su nivel y precio. Las cifras salen de siteConfig.
 *
 * ENLACES. Cada tarjeta lleva a la página de solución de su nivel, con el
 * mismo criterio que el Motor (MOTOR_AUDITORIA_V1 §4.5). La de consultoría
 * enlaza solo cuando /consultoria exista (siteConfig.consultoria.pagina); la
 * última va al Motor.
 *
 * FOTOS (C4): una foto en círculo arriba de cada tarjeta, 48 px en móvil y
 * 64 px desde sm; la del Motor es un icono en círculo verde. Fotos de stock
 * ya aprobadas en public/imgs, sin crédito visible (misma convención que los
 * círculos del cierre, PLAN_FOTOS_V1 §pendientes). Van bajo el pliegue: lazy.
 * `sizes` declara el ancho pintado, no el diámetro: object-cover agranda una
 * foto 3:2 hasta 1.5 × el diámetro (mismo criterio que FinalCTA, B5).
 */
type Foto = {
  src: string
  alt: string
  width: number
  height: number
  /** Encuadre dentro del círculo. */
  pos?: string
}

const SIZES_3x2 = "(min-width: 640px) 96px, 72px"
const SIZES_VERTICAL = "(min-width: 640px) 64px, 48px"

type Tarjeta = {
  dice: string
  ejemplo: string | null
  href: string | null
  foto?: Foto
} & ({ nivel: OfferId } | { consultoria: true } | { motor: true })

const DIAGNOSTICO = getConsultoria("diagnostico-experto")

const TARJETAS: Tarjeta[] = [
  {
    dice: "Quiero que me encuentren y me escriban",
    foto: { src: "/imgs/circulos/circulo-03.webp", alt: "Dueña de una cafetería sonriendo en su local", width: 1000, height: 667, pos: "38% 40%" },
    ejemplo: "Consultorio, taller, despacho",
    nivel: "sitio-funcional",
    href: "/soluciones/desarrollo-web",
  },
  {
    dice: "Quiero vender mis productos en línea",
    foto: { src: "/imgs/cards/card-presencia.webp", alt: "Persona revisando en su laptop la tienda en línea de su negocio", width: 1600, height: 1067, pos: "55% 50%" },
    ejemplo: "Tienda de ropa, repostería (hasta 50 productos)",
    nivel: "sitio-funcional",
    href: "/soluciones/desarrollo-web",
  },
  {
    dice: "Quiero dejar de cotizar por mensaje",
    foto: { src: "/imgs/circulos/circulo-08.webp", alt: "Persona revisando un pedido en su celular frente a la computadora", width: 1000, height: 667 },
    ejemplo: "Imprenta, eventos, instalaciones",
    nivel: "sitio-funcional",
    href: "/soluciones/cotizadores-digitales",
  },
  {
    dice: "Quiero administrar socios, accesos y cobros",
    foto: { src: "/imgs/circulos/circulo-01.webp", alt: "Recepcionista atendiendo a una clienta en la recepción de un estudio", width: 1000, height: 667, pos: "60% 40%" },
    ejemplo: "Gimnasio, club, academia",
    nivel: "plataforma",
    href: "/soluciones/portales-para-clientes",
  },
  {
    dice: "Quiero que mis clientes reserven o consulten lo suyo",
    foto: { src: "/imgs/circulos/circulo-05.webp", alt: "Cosmetóloga atendiendo a una clienta en su cabina", width: 1000, height: 667, pos: "70% 40%" },
    ejemplo: "Salón, clínica, distribuidor",
    nivel: "plataforma",
    href: "/soluciones/portales-para-clientes",
  },
  {
    dice: "Quiero un sistema que funcione como mi negocio",
    foto: { src: "/imgs/circulos/circulo-09.webp", alt: "Arquitecto revisando una maqueta en su estudio", width: 800, height: 1132, pos: "50% 30%" },
    ejemplo: "Producción, punto de venta propio",
    nivel: "app-a-medida",
    href: "/soluciones/software-a-medida",
  },
  {
    dice: "Quiero ordenar mi negocio antes de invertir",
    foto: { src: "/imgs/cards/card-control.webp", alt: "Dueña de una tienda de ropa trabajando en su laptop", width: 1600, height: 1069, pos: "60% 50%" },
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

function Nivel({ t }: { t: Tarjeta }) {
  if ("nivel" in t) {
    const o = getOffer(t.nivel)
    return (
      <>
        {o.name} · desde <span className="whitespace-nowrap">{monto(o.startingPrice)}</span>
      </>
    )
  }
  if ("consultoria" in t) {
    return (
      <>
        Consultoría · desde <span className="whitespace-nowrap">{monto(DIAGNOSTICO.priceIncIva)}</span>
      </>
    )
  }
  return (
    <>
      <span className="font-bold">{CTA.analizar}</span> (gratis)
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

        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#1F1F1F] border border-[#1F1F1F] mt-8 lg:mt-12">
          {TARJETAS.map((t) => {
            const destacada = "motor" in t
            const contenido = (
              <>
                {t.foto ? (
                  <span className="relative block size-12 sm:size-16 shrink-0 rounded-full overflow-hidden bg-[#111] ring-1 ring-white/10 mb-4">
                    <Image
                      src={t.foto.src}
                      alt={t.foto.alt}
                      fill
                      loading="lazy"
                      sizes={t.foto.height > t.foto.width ? SIZES_VERTICAL : SIZES_3x2}
                      className="object-cover"
                      style={t.foto.pos ? { objectPosition: t.foto.pos } : undefined}
                    />
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex items-center justify-center size-12 sm:size-16 shrink-0 rounded-full bg-[#4cfc0f] text-black mb-4"
                  >
                    <Sparkles className="size-5 sm:size-6" strokeWidth={2} />
                  </span>
                )}
                <span className="text-[15px] lg:text-base font-bold leading-snug text-white">
                  {t.dice}
                </span>
                {t.ejemplo && (
                  <span className="block text-[#8A8A8A] text-[13px] mt-2 leading-relaxed">
                    {t.ejemplo}
                  </span>
                )}
                <span
                  className={`flex items-baseline justify-between gap-3 mt-auto pt-5 font-mono text-[11px] leading-relaxed ${destacada ? "text-[#4cfc0f]" : "text-[#D4D4D4]"}`}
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
              </>
            )
            const caja = `flex flex-col h-full min-h-[9.5rem] p-5 lg:p-6 ${destacada ? "bg-[#0E0E0E]" : "bg-[#0A0A0A]"}`
            return (
              <li key={t.dice}>
                {t.href ? (
                  <Link
                    href={t.href}
                    className={`${caja} transition-colors hover:bg-[#111] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#4cfc0f]`}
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
