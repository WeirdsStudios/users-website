// Auditoría: ninguna foto se repite dentro de la misma página (C8).
//
//   npm run qa:fotos                       → contra http://localhost:3000
//   npm run qa:fotos -- http://localhost:3117
//
// Requiere el sitio levantado (npm run build && npm run start) y
// playwright-core en $PERF_TOOLS o $TMPDIR/users-perf-tools (scripts/perf/setup.sh).
//
// Qué hace, por cada ruta pública (las del sitemap, más /preguntas-frecuentes
// si existe), a 1280 px:
//   1. Recorre la página completa para que carguen las imágenes lazy.
//   2. Junta cada <img> visible y cada background-image (url(...)).
//   3. Reduce cada una a su archivo de origen: /_next/image?url=X → X, sin
//      query ni dominio. Así un recorte, otro tamaño o un zoom de la misma
//      foto cuentan como la misma.
//   4. Reporta los archivos que aparecen más de una vez.
//
// Solo cuenta fotos (raster dentro de /imgs/). Quedan fuera los SVG (logos e
// íconos de marca), que se repiten a propósito: logo del menú y del pie.
// Una <img> oculta (display:none en este ancho) no cuenta como «aparece».
//
// Sale con código 1 si alguna página tiene duplicados.

import { createRequire } from "node:module"
import { join } from "node:path"
import { tmpdir } from "node:os"

const TOOLS = process.env.PERF_TOOLS || join(process.env.TMPDIR || tmpdir(), "users-perf-tools")
const { chromium } = createRequire(join(TOOLS, "noop.js"))("playwright-core")

const BASE = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "")
const ANCHO = 1280
const EXTRA = ["/preguntas-frecuentes"]

/** Rutas del sitemap, re-escritas contra BASE. */
async function rutas() {
  const xml = await (await fetch(`${BASE}/sitemap.xml`)).text()
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
  for (const r of EXTRA) {
    const res = await fetch(BASE + r, { redirect: "manual" })
    if (res.status === 200) urls.push(r)
  }
  return [...new Set(urls)]
}

/** /_next/image?url=%2Fimgs%2Fx.webp&w=640 → /imgs/x.webp */
function origen(src) {
  try {
    const u = new URL(src, BASE)
    if (u.pathname.startsWith("/_next/image")) {
      const real = u.searchParams.get("url")
      if (real) return new URL(real, BASE).pathname
    }
    return u.pathname
  } catch {
    return src
  }
}

const esFoto = (p) => p.startsWith("/imgs/") && !/\.svg$/i.test(p)

const browser = await chromium.launch({ channel: "chrome" })
const ctx = await browser.newContext({
  viewport: { width: ANCHO, height: 900 },
  locale: "es-MX",
  reducedMotion: "reduce",
})
const page = await ctx.newPage()

let conDuplicados = 0
const resumen = []
for (const ruta of await rutas()) {
  await page.goto(BASE + ruta, { waitUntil: "networkidle" })
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 60))
    }
    scrollTo(0, 0)
  })
  await page.waitForLoadState("networkidle")

  const encontradas = await page.evaluate(() => {
    const visible = (el) => {
      const cs = getComputedStyle(el)
      return el.getClientRects().length > 0 && cs.visibility !== "hidden" && cs.display !== "none"
    }
    const out = []
    for (const img of document.images) {
      if (!visible(img)) continue
      out.push({ src: img.currentSrc || img.src, donde: img.alt || img.closest("section")?.getAttribute("aria-labelledby") || "" })
    }
    for (const el of document.querySelectorAll("body *")) {
      const bg = getComputedStyle(el).backgroundImage
      if (!bg || bg === "none") continue
      for (const m of bg.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
        if (visible(el)) out.push({ src: m[1], donde: "background-image" })
      }
    }
    return out
  })

  const porOrigen = new Map()
  for (const { src, donde } of encontradas) {
    const o = origen(src)
    if (!esFoto(o)) continue
    porOrigen.set(o, [...(porOrigen.get(o) ?? []), donde])
  }
  const repetidas = [...porOrigen].filter(([, usos]) => usos.length > 1)
  resumen.push({ ruta, unicas: porOrigen.size, repetidas: repetidas.length })
  if (repetidas.length) {
    conDuplicados++
    console.log(`✗ ${ruta}`)
    for (const [o, usos] of repetidas) console.log(`    ${o} ×${usos.length}  (${usos.join(" | ")})`)
  }
}
await browser.close()

console.log("\nFotos únicas por página:")
for (const r of resumen) console.log(`  ${String(r.unicas).padStart(3)}  ${r.repetidas ? "✗" : "✓"} ${r.ruta}`)
console.log(conDuplicados ? `\n${conDuplicados} página(s) con fotos repetidas.` : "\n0 duplicados.")
process.exit(conDuplicados ? 1 : 0)
