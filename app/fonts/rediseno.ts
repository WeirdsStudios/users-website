import localFont from "next/font/local"
import { Archivo } from "next/font/google"

/**
 * Tipografía del rediseño v2 (REDESIGN_BRIEF_v2 §8).
 *
 * Vive en su propio módulo y NO en el layout raíz: next/font precarga una
 * fuente en las rutas cuyo árbol la importa. Así el home precarga solo lo que
 * su primera pantalla necesita, y el resto del sitio (que aún usa DM Sans) no
 * paga bytes de más. Quien la use aplica `.variable` en su contenedor y las
 * utilidades `font-rotulo` / `font-texto` de globals.css la resuelven.
 *
 * Medición y criterio: docs/users-website/LINEA_BASE_RENDIMIENTO.md §4.
 */

/**
 * Big Shoulders, instancia fija opsz 72 · 800 · latin (14 KB), alojada aquí
 * porque next/font/google no puede fijar el eje opsz (sin él sirve la óptica
 * de texto; con él, el rango completo de 57 KB). Licencia OFL junto al
 * archivo.
 *
 * Precargada: es la fuente del titular, que es el LCP. Con `optional`, si en
 * 4G lento no llega a tiempo, la primera visita se queda con el respaldo y
 * no hay salto de diseño; el Hero está diseñado para verse bien con él.
 */
export const rotulo = localFont({
  src: "./big-shoulders-rotulo-800-latin.woff2",
  weight: "800",
  style: "normal",
  variable: "--ff-rotulo",
  display: "optional",
  preload: true,
  fallback: ["Arial Narrow", "Arial", "sans-serif"],
})

/**
 * Archivo variable, solo eje wght (34 KB). Todavía sin uso: debe entrar como
 * reemplazo de DM Sans en la fuente base del sitio, no convivir con ella. En
 * el Slice 2 se midió que usarla solo en el Hero agregaba 34 KB antes del LCP.
 */
export const texto = Archivo({
  subsets: ["latin"],
  variable: "--ff-texto",
  display: "optional",
  preload: false,
})
