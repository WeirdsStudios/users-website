import Link from "next/link"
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
 */
type Tarjeta = {
  dice: string
  ejemplo: string | null
  href: string | null
} & ({ nivel: OfferId } | { consultoria: true } | { motor: true })

const DIAGNOSTICO = getConsultoria("diagnostico-experto")

const TARJETAS: Tarjeta[] = [
  {
    dice: "Quiero que me encuentren y me escriban",
    ejemplo: "Consultorio, taller, despacho",
    nivel: "sitio-funcional",
    href: "/soluciones/desarrollo-web",
  },
  {
    dice: "Quiero vender mis productos en línea",
    ejemplo: "Tienda de ropa, repostería (hasta 50 productos)",
    nivel: "sitio-funcional",
    href: "/soluciones/desarrollo-web",
  },
  {
    dice: "Quiero dejar de cotizar por mensaje",
    ejemplo: "Imprenta, eventos, instalaciones",
    nivel: "sitio-funcional",
    href: "/soluciones/cotizadores-digitales",
  },
  {
    dice: "Quiero administrar socios, accesos y cobros",
    ejemplo: "Gimnasio, club, academia",
    nivel: "plataforma",
    href: "/soluciones/portales-para-clientes",
  },
  {
    dice: "Quiero que mis clientes reserven o consulten lo suyo",
    ejemplo: "Salón, clínica, distribuidor",
    nivel: "plataforma",
    href: "/soluciones/portales-para-clientes",
  },
  {
    dice: "Quiero un sistema que funcione como mi negocio",
    ejemplo: "Producción, punto de venta propio",
    nivel: "app-a-medida",
    href: "/soluciones/software-a-medida",
  },
  {
    dice: "Quiero ordenar mi negocio antes de invertir",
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
