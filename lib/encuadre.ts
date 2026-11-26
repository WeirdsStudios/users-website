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

/**
 * Fotos de equipo para los bloques «quién te atiende» fuera de la Home (C7).
 * La Home conserva el collage «Quién responde».
 *
 *   · equipo-*: stock de Unsplash, sin crédito visible (créditos en
 *     docs/users-website/PLAN_FOTOS_V1.md).
 *   · haza-*: retratos generados con IA; llevan «Imágenes generadas con IA».
 *
 * Regla: más fotos de equipo que retratos, y nunca dos retratos en la misma
 * página. haza-01 es solo de reserva.
 *
 * `foco` es el punto que se conserva si un marco recorta la foto (rostros y
 * pantallas completos); en su proporción original no se recorta nada.
 */
export type FotoEquipoId =
  | "equipo-01-reunion"
  | "equipo-02-codigo"
  | "equipo-03-pizarron"
  | "haza-01"
  | "contacto-experto"

export const FOTOS_EQUIPO: Record<
  FotoEquipoId,
  { src: string; width: number; height: number; alt: string; foco: string; ia: boolean }
> = {
  "equipo-01-reunion": {
    src: "/imgs/team/equipo-01-reunion.webp",
    width: 1600,
    height: 1066,
    alt: "Dos personas en una mesa de trabajo revisando un proyecto en sus laptops",
    foco: "65% 40%",
    ia: false,
  },
  "equipo-02-codigo": {
    src: "/imgs/team/equipo-02-codigo.webp",
    width: 1600,
    height: 1066,
    alt: "Desarrollador frente a una pantalla con código",
    // Hero de /nosotros (C9): el código a la izquierda y la cabeza a la
    // derecha; si un marco la recorta, se conservan los dos.
    foco: "60% 45%",
    ia: false,
  },
  "equipo-03-pizarron": {
    src: "/imgs/team/equipo-03-pizarron.webp",
    width: 1600,
    height: 1067,
    alt: "Dos personas trazando wireframes y notas en un pizarrón",
    foco: "65% 40%",
    ia: false,
  },
  "haza-01": {
    src: "/imgs/team/haza-01.webp",
    width: 1200,
    height: 1200,
    alt: "Ilustración de un experto de USERS sonriendo en una oficina",
    foco: "50% 30%",
    ia: true,
  },
  "contacto-experto": {
    src: "/imgs/team/contacto-experto.webp",
    width: 1024,
    height: 1024,
    alt: "Ilustración de un experto de USERS sonriendo en su oficina, con la laptop en las piernas y anotando en una tableta",
    foco: "45% 30%",
    ia: true,
  },
}
