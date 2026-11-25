/**
 * Puntos de encuadre (object-position) de las fotos recortadas, en un solo
 * lugar (C5b). Criterio: ninguna cara cortada por la mitad ni cabeza sin
 * frente; se ve la persona y lo que hace (pantalla, celular, mostrador).
 * Valores ajustados viendo el recorte real, no a ojo sobre la foto entera.
 *
 *   · BANNER: franjas ~2:1 de «¿Qué necesitas?» (140 px de alto en
 *     escritorio, 112 en móvil).
 *   · CIRCULO: recortes cuadrados (círculos del cierre, teaser de
 *     consultoría, «¿Otra duda?», cierre de /consultoria).
 *
 * Una foto sin entrada se centra (50% 50%).
 */
export const FOCO_BANNER: Record<string, string> = {
  "/imgs/circulos/circulo-03.webp": "50% 15%",
  "/imgs/cards/card-presencia.webp": "50% 40%",
  "/imgs/circulos/circulo-08.webp": "50% 40%",
  "/imgs/circulos/circulo-01.webp": "50% 30%",
  "/imgs/circulos/circulo-05.webp": "70% 32%",
  // Su cara está en el borde derecho: con 50% quedaba fuera del recorte.
  "/imgs/cards/card-funcion.webp": "90% 18%",
  "/imgs/cards/card-control.webp": "55% 40%",
}

export const FOCO_CIRCULO: Record<string, string> = {
  "/imgs/circulos/circulo-01.webp": "55% 40%",
  "/imgs/circulos/circulo-02.webp": "60% 40%",
  "/imgs/circulos/circulo-03.webp": "40% 35%",
  "/imgs/circulos/circulo-04.webp": "55% 40%",
  "/imgs/circulos/circulo-05.webp": "65% 40%",
  "/imgs/circulos/circulo-07.webp": "55% 32%",
  "/imgs/circulos/circulo-09.webp": "50% 25%",
  "/imgs/circulos/circulo-10.webp": "55% 60%",
}

export const focoBanner = (src: string) => FOCO_BANNER[src] ?? "50% 50%"
export const focoCirculo = (src: string) => FOCO_CIRCULO[src] ?? "50% 50%"

/**
 * Avatares chicos (48–64 px) que deben leerse como una cara: además del
 * punto focal, un acercamiento hacia ese punto. Solo object-position no
 * basta: en un círculo así la persona entera queda diminuta.
 */
export const ZOOM_CARA: Record<string, number> = {
  "/imgs/circulos/circulo-07.webp": 1.5,
}

export function estiloCara(src: string) {
  const foco = focoCirculo(src)
  const zoom = ZOOM_CARA[src] ?? 1
  return {
    objectPosition: foco,
    ...(zoom !== 1 ? { transform: `scale(${zoom})`, transformOrigin: foco } : {}),
  }
}
