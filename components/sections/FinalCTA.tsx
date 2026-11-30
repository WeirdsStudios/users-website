import Link from "next/link"
import Image from "next/image"
import { focoCirculo } from "@/lib/encuadre"
import type { CSSProperties } from "react"
import { siteConfig } from "@/lib/site-config"
import { getWhatsAppLink } from "@/lib/whatsapp"
import { CTA } from "@/lib/cta"
import { RESPONSABLE } from "@/lib/expertos"

/**
 * Cierre. Responde "ya entendí qué hacen, ¿qué hago ahora?" con dos rutas
 * según qué tan definido tenga el visitante lo que necesita — sin copy
 * genérico de transformación digital.
 *
 * CÍRCULOS (PLAN_FOTOS_V1 · B4)
 * Fotos de negocios reales en círculos que flotan alrededor del bloque, nunca
 * detrás del texto ni de los botones. Decorativos (alt="", aria-hidden).
 *   · < 1280: 5 círculos pequeños en dos franjas (sobre el titular y bajo el
 *     cierre), dentro del padding de la sección.
 *   · ≥ 1280: 9 círculos en la franja libre a la derecha del bloque, que mide
 *     max-w-3xl; se posicionan desde el centro de la sección (50% + N px).
 * Los 4 de escritorio van en display:none por debajo de 1280: una imagen lazy
 * sin caja no se descarga. Flotación solo con CSS (.flotar en globals.css).
 * circulo-06 queda fuera: es una imagen de IA con una persona.
 *
 * NITIDEZ (B5)
 * Las fotos son horizontales y object-cover las agranda hasta cubrir el
 * cuadrado: la imagen pintada mide diámetro × proporción de ancho (3:2 → 1.5).
 * `sizes` declara ese ancho pintado, no el diámetro; si no, el navegador pide
 * un archivo 1.5 veces más estrecho de lo que necesita y el círculo se ve
 * blando. quality 85: aquí la calidad manda sobre los KB.
 */

/** Ancho ÷ alto de cada foto: 02 es 1000×714 y 09 es vertical (cubre a lo ancho). */
const PROPORCION: Record<string, number> = { "02": 1.4, "09": 1 }
const pintado = (c: Circulo, d: number) => Math.ceil(d * (PROPORCION[c.n] ?? 1.5))

type Circulo = {
  n: string
  /** Posición y diámetro por breakpoint (relativos a la sección). */
  cls: string
  /** Diámetro en móvil/tablet y en escritorio, para `sizes`. */
  movil?: number
  escritorio: number
  dur: number
  delay: number
}

/**
 * C8: solo 04 y 09. Las demás fotos de círculo ya salen en la Home
 * (¿Qué necesitas?, Acordamos, teaser de consultoría, «¿Otra duda?») y una
 * foto no se repite dentro de una página. Siete huecos en escritorio y tres
 * en móvil hasta tener fotos nuevas.
 */
const CIRCULOS: Circulo[] = [
  { n: "04", movil: 72, escritorio: 140, dur: 11, delay: -2, cls: "top-[40px] left-[6%] size-[72px] xl:top-[120px] xl:left-[calc(50%+200px)] xl:size-[140px]" },
  { n: "09", movil: 76, escritorio: 120, dur: 12, delay: -4, cls: "bottom-[24px] right-[14%] size-[76px] xl:bottom-auto xl:right-auto xl:top-[340px] xl:left-[calc(50%+300px)] xl:size-[120px]" },
]

export default function FinalCTA() {
  return (
    <section
      id="contacto"
      className="relative overflow-x-clip bg-[#0A0A0A] text-white pt-36 pb-32 sm:pt-40 sm:pb-36 xl:py-28 border-t border-[#1A1A1A]"
    >
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        {CIRCULOS.map((c) => (
          <span
            key={c.n}
            className={`flotar absolute rounded-full overflow-hidden bg-[#111] ring-1 ring-white/10 ${c.cls}`}
            style={{ "--flotar-dur": `${c.dur}s`, "--flotar-delay": `${c.delay}s` } as CSSProperties}
          >
            <Image
              src={`/imgs/circulos/circulo-${c.n}.webp`}
              alt=""
              fill
              loading="lazy"
              quality={85}
              sizes={c.movil ? `(min-width: 1280px) ${pintado(c, c.escritorio)}px, ${pintado(c, c.movil)}px` : `${pintado(c, c.escritorio)}px`}
              className="object-cover"
              style={{ objectPosition: focoCirculo(`/imgs/circulos/circulo-${c.n}.webp`) }}
            />
          </span>
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <h2 className="text-[1.75rem] sm:text-3xl lg:text-5xl font-bold leading-[1.1] max-w-2xl text-balance tracking-tight">
          Dos formas de empezar. Ninguna te compromete.
        </h2>
        <p className="text-[#9E9E9E] text-base lg:text-lg mt-5 max-w-xl leading-relaxed">
          Antes de pagar un peso recibes por escrito qué incluye, cuánto cuesta
          y cuándo se entrega. Trabajamos con negocios de todo México, también
          por videollamada.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-12 max-w-3xl">
          {/* Ruta 1 — no sabe qué necesita */}
          <div className="border border-[#4cfc0f]/40 bg-[#111] p-7 flex flex-col">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#4cfc0f]">
              Todavía no sé qué necesito
            </p>
            <p className="text-[#9E9E9E] text-sm mt-3 leading-relaxed">
              Haz el diagnóstico gratuito en 5 pasos y ve tu resultado en
              pantalla. No te pedimos teléfono ni correo para mostrártelo.
            </p>
            <ul className="text-[#B0B0B0] text-sm mt-3 space-y-1.5 flex-1">
              <li>· Lo primero que conviene resolver, y por qué</li>
              <li>· Lo que puede esperar</li>
              <li>· Un punto de partida de inversión, o la recomendación honesta de no construir todavía</li>
            </ul>
            <Link
              href="/analisis"
              className="group bg-[#4cfc0f] text-black font-bold px-6 py-3.5 text-sm inline-flex items-center justify-center gap-2.5 mt-6 transition-all hover:shadow-[0_0_24px_rgba(76,252,15,0.35)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {CTA.analizar}
              <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Ruta 2 — ya sabe qué necesita */}
          <div className="border border-[#2A2A2A] p-7 flex flex-col">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#888]">
              Ya sé qué quiero
            </p>
            <p className="text-[#9E9E9E] text-sm mt-3 leading-relaxed flex-1">
              Mándanos tu giro y qué te está costando trabajo. Te responde{" "}
              {RESPONSABLE.nombre}, quien construye tu proyecto.
            </p>
            <a
              href={getWhatsAppLink("hero")}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#444] text-white font-semibold px-6 py-3.5 text-sm inline-flex items-center justify-center gap-2.5 mt-6 transition-colors hover:border-[#4cfc0f] hover:text-[#4cfc0f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cfc0f]"
            >
              {CTA.whatsapp}
            </a>
          </div>
        </div>

        <p className="text-[#8A8A8A] text-sm mt-10">
          <Link
            href="/contacto"
            className="text-white hover:text-[#4cfc0f] transition-colors underline underline-offset-4"
          >
            Otras formas de contacto
          </Link>{" "}
          · {siteConfig.contact.hours} · {siteConfig.contact.city} ·{" "}
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="hover:text-white transition-colors underline underline-offset-4 inline-block py-1.5"
          >
            {siteConfig.contact.email}
          </a>
        </p>

        {/* Slogan aprobado (B4). */}
        <p className="text-[#4cfc0f] text-lg lg:text-xl font-semibold tracking-tight mt-8">
          Siempre contigo, siempre creciendo.
        </p>
      </div>
    </section>
  )
}
