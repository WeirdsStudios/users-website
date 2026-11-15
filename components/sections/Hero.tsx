import { QUESTIONS, STEPS } from "@/lib/motor/questions"
import { getWhatsAppLink } from "@/lib/whatsapp"
import { rotulo } from "@/app/fonts/rediseno"
import HeroPregunta from "./HeroPregunta"

/**
 * Hero v2 — la cortina que revela el Motor (REDESIGN_BRIEF_v2 §5, Slice 2).
 *
 * Un local mexicano abriendo: la franja de rótulo arriba, el titular pintado
 * en la pared y, en el vano, una cortina metálica que sube una vez y deja ver
 * la primera pregunta real del Motor sobre el único campo verde de la página.
 *
 * Reglas que sostienen este archivo:
 *   · El titular es texto renderizado en servidor y es el LCP. Nada lo tapa
 *     ni lo anima.
 *   · El botón "Analizar mi negocio" está fuera de la cortina: se ve desde el
 *     primer pintado, con o sin JavaScript.
 *   · Sin JS, con prefers-reduced-motion o con Save-Data se ve el estado
 *     final, quieto (ver Hero.module.css y AHORRO_DE_DATOS).
 *   · La pregunta, su paso y los conteos se leen de lib/motor/questions.ts:
 *     si el Motor cambia, el Hero lo refleja sin editarlo aquí.
 *   · El diseño debe verse bien con la fuente de respaldo: en 4G lento la
 *     primera visita puede no alcanzar a Big Shoulders (`display: optional`).
 *   · El texto corrido usa todavía la fuente base del sitio (DM Sans), no
 *     Archivo: mientras el resto del home siga en DM Sans, cargar ambas suma
 *     34 KB antes del LCP (medido). Archivo entra cuando cambie la base.
 *
 * La franja superior en Monte existe por compatibilidad con el Header, que no
 * se modifica en este slice: arriba de todo es transparente con logo y menú
 * blancos, y sobre Papel serían invisibles.
 */

const PRIMERA = QUESTIONS[0]
const PASO = STEPS.find((s) => s.n === PRIMERA.step)
const CAMPO_DE_TEXTO = PRIMERA.kind === "text" || PRIMERA.kind === "email" || PRIMERA.kind === "tel"

/**
 * Save-Data no tiene media query que funcione hoy. Este script en línea corre
 * antes de que el navegador pinte el Hero y, si la persona pidió ahorrar
 * datos, apaga la animación. Inyecta un <style> en vez de tocar atributos de
 * <html>, que React administra.
 */
const AHORRO_DE_DATOS = `try{var c=navigator.connection;if(c&&c.saveData){var s=document.createElement("style");s.textContent="[data-cortina]{animation:none!important}";document.head.appendChild(s)}}catch(e){}`

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-titulo"
      className={`${rotulo.variable} bg-papel text-tinta`}
    >
      <script dangerouslySetInnerHTML={{ __html: AHORRO_DE_DATOS }} />

      {/* Franja del rótulo: queda detrás del Header transparente. */}
      <div aria-hidden="true" className="h-16 bg-monte lg:h-20" />

      <div className="mx-auto max-w-7xl px-5 pt-8 pb-12 sm:px-6 sm:pt-10 lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-12 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="lg:col-span-7">
          <h1
            id="hero-titulo"
            className="max-w-[13ch] font-rotulo text-rotulo-1 font-extrabold text-balance"
          >
            Deja de operar con cuadernos y WhatsApp.
          </h1>
          <p className="mt-5 max-w-[34ch] text-lg leading-relaxed sm:text-xl lg:mt-7">
            Cuéntanos cómo vendes y te decimos qué te falta.
          </p>
        </div>

        <div className="mt-8 lg:col-span-5 lg:mt-0">
          {CAMPO_DE_TEXTO ? (
            <HeroPregunta
              preguntaId={PRIMERA.id}
              pregunta={PRIMERA.label}
              placeholder={PRIMERA.placeholder}
              paso={`Paso ${PRIMERA.step} de ${STEPS.length}: ${PASO?.title ?? ""}`}
              tipoCampo={PRIMERA.kind as "text" | "email" | "tel"}
            />
          ) : (
            // Si el Motor cambia su primera pregunta a una de opciones (Slice
            // 3), el Hero no la imita a medias: muestra solo la entrada.
            <a
              href="/analisis"
              className="flex min-h-14 w-full items-center justify-center bg-tinta px-6 text-lg font-semibold text-papel"
            >
              Analizar mi negocio
            </a>
          )}

          <p className="mt-3 text-[15px] text-piedra">
            Gratis y sin registro. Son {STEPS.length} pasos y {QUESTIONS.length} preguntas.
          </p>
          <p className="mt-2 flex flex-wrap items-center gap-x-1.5 text-[15px]">
            ¿Prefieres escribirnos?
            <a
              href={getWhatsAppLink("hero")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center font-semibold text-hoja underline decoration-2 underline-offset-4 hover:decoration-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hoja"
            >
              Mándanos un WhatsApp
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
