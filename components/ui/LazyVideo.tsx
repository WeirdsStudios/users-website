"use client"

import { useEffect, useRef, useState } from "react"
import { trackEvent } from "@/lib/analytics/track"

interface LazyVideoProps {
  /** Nombre base: "greekgym" → .webm + .mp4 + -poster.webp */
  name: string
  /** Carpeta bajo /imgs. Por defecto "video". */
  dir?: string
  label?: string
  className?: string
  /**
   * Pide el póster solo cuando el video se acerca a la pantalla.
   *
   * El atributo `poster` se descarga al cargar la página aunque el video esté
   * muy abajo: en el home eran 160 KB antes del LCP (medido en
   * docs/users-website/LINEA_BASE_RENDIMIENTO.md). Es opcional y apagado por
   * defecto, porque donde el video está en la primera pantalla el póster sí
   * debe llegar cuanto antes. Sin JavaScript, el póster diferido no aparece.
   */
  diferirPoster?: boolean
  /** Controles nativos (reproducir, pausar, pantalla completa). Ver abajo. */
  controles?: boolean
  /** id del texto que describe la grabación (aria-describedby). */
  describedBy?: string
  /** Ruta completa del póster si no sigue la convención `<name>-poster.webp`. */
  poster?: string
  /** Tamaño real del video (reserva la caja antes de cargar). */
  ancho?: number
  alto?: number
  /**
   * false (C19): no se reproduce solo. El observador solo la pausa al salir
   * de pantalla, y la visualización se cuenta cuando la persona le da play.
   */
  autoplay?: boolean
}

/**
 * Carga la grabación solo cuando la card está por entrar en pantalla y la
 * pausa al salir. Sin esto, las tres grabaciones de la home se descargaban
 * al abrir la página (~3.3 MB) aunque el visitante nunca bajara hasta ellas.
 *
 * Hasta ese momento se muestra el póster, que además es lo que ve quien tiene
 * el autoplay bloqueado (iOS en modo de bajo consumo) o pidió menos animación.
 *
 * Accesibilidad (C13):
 * - Las <source> están siempre en el DOM. Antes se insertaban al entrar en
 *   pantalla; sin ellas (fuera de pantalla, con «reducir movimiento» o sin
 *   JavaScript) Chrome exponía el video como «No es posible reproducir los
 *   archivos multimedia», deshabilitado, y eso leía el lector de pantalla.
 *   `preload="none"` sigue evitando la descarga hasta que se reproduce.
 * - Con `controles`, el visitante puede pausar la grabación en bucle
 *   (WCAG 2.2.2). Si la pausa él, el observador ya no la reanuda.
 * - Siempre en silencio: las grabaciones no tienen pista de audio.
 */
export default function LazyVideo({
  name,
  dir = "video",
  label,
  className = "",
  diferirPoster = false,
  controles = false,
  describedBy,
  poster,
  ancho = 960,
  alto = 540,
  autoplay = true,
}: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const [verPoster, setVerPoster] = useState(!diferirPoster)

  useEffect(() => {
    const el = ref.current
    if (!diferirPoster || !el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVerPoster(true)
          io.disconnect()
        }
      },
      // Con margen amplio para que el póster ya esté cuando el video entra.
      { rootMargin: "800px" }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [diferirPoster])

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Respetar la preferencia del sistema: si pide menos movimiento, se queda
    // el póster (con controles, puede reproducirlo él mismo).
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    // Una sola vez por montaje: al hacer scroll de ida y vuelta el observador
    // dispara varias veces, y eso no son varias visualizaciones.
    let reported = false
    // Pausa del visitante vs. pausa del observador al salir de pantalla.
    let pausaInterna = false
    let pausadoPorUsuario = false
    const onPause = () => {
      if (!pausaInterna) pausadoPorUsuario = true
      pausaInterna = false
    }
    const onPlay = () => {
      pausadoPorUsuario = false
      if (!autoplay && !reported) {
        reported = true
        trackEvent("project_media_started", { project: name, page_path: window.location.pathname })
      }
    }
    el.addEventListener("pause", onPause)
    el.addEventListener("play", onPlay)

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!autoplay || pausadoPorUsuario) return
          if (!reported) {
            reported = true
            trackEvent("project_media_started", { project: name, page_path: window.location.pathname })
          }
          el.play().catch(() => {
            /* autoplay bloqueado: se queda el póster, no es un error */
          })
        } else if (!el.paused) {
          pausaInterna = true
          el.pause()
        }
      },
      { rootMargin: "200px" }
    )

    io.observe(el)
    return () => {
      io.disconnect()
      el.removeEventListener("pause", onPause)
      el.removeEventListener("play", onPlay)
    }
  }, [name, autoplay])

  return (
    <video
      ref={ref}
      className={className}
      poster={verPoster ? (poster ?? `/imgs/${dir}/${name}-poster.webp`) : undefined}
      width={ancho}
      height={alto}
      muted
      loop
      playsInline
      preload="none"
      controls={controles}
      aria-label={label}
      aria-describedby={describedBy}
    >
      <source src={`/imgs/${dir}/${name}.webm`} type="video/webm" />
      <source src={`/imgs/${dir}/${name}.mp4`} type="video/mp4" />
    </video>
  )
}
