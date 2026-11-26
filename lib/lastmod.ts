import { execFileSync } from "node:child_process"

/**
 * lastmod del sitemap (C12): la fecha real del último commit que tocó los
 * archivos de cada página, con `git log -1 --format=%cI -- <archivos>`.
 *
 * Solo corre en build (el sitemap es estático). Si git no está disponible
 * —por ejemplo, un entorno de build sin la carpeta .git— o el archivo no
 * tiene historial, se usa la fecha de build. Nunca una fecha escrita a mano.
 */
export const FECHA_BUILD = new Date()

const cache = new Map<string, Date>()

/** Fecha del commit más reciente que tocó cualquiera de `archivos`. */
export function ultimoCommit(...archivos: string[]): Date {
  const clave = archivos.join("|")
  const guardada = cache.get(clave)
  if (guardada) return guardada
  let fecha = FECHA_BUILD
  try {
    const salida = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...archivos], {
      cwd: process.cwd(),
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim()
    if (salida) fecha = new Date(salida)
  } catch {
    // Sin git: fecha de build.
  }
  cache.set(clave, fecha)
  return fecha
}
