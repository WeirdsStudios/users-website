// Capturas de la primera pantalla a 390 y 1440 px.
//
//   node scripts/perf/capturas.mjs <url> <carpeta-salida> [prefijo]
//
// Variables opcionales:
//   MOVIMIENTO=reduce   emula prefers-reduced-motion
//   JS=off              desactiva JavaScript (estado sin hidratar)
//   ESPERA=ms           espera antes de capturar (por defecto 2500)
//   COMPLETA=1          captura la página completa, no solo la primera pantalla
import { createRequire } from "node:module"
import { mkdirSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

const TOOLS = process.env.PERF_TOOLS || join(process.env.TMPDIR || tmpdir(), "users-perf-tools")
const { chromium } = createRequire(join(TOOLS, "noop.js"))("playwright-core")
const [, , URL, OUT, PREFIJO = "captura"] = process.argv
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({ channel: "chrome" })
for (const [w, h, movil] of [[390, 844, true], [1440, 900, false]]) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: h }, deviceScaleFactor: movil ? 2 : 1, isMobile: movil, hasTouch: movil,
    reducedMotion: process.env.MOVIMIENTO === "reduce" ? "reduce" : "no-preference",
    javaScriptEnabled: process.env.JS !== "off", locale: "es-MX",
  })
  const page = await ctx.newPage()
  await page.goto(URL, { waitUntil: "networkidle" })
  await page.waitForTimeout(+(process.env.ESPERA || 2500))
  const ruta = join(OUT, `${PREFIJO}-${w}.png`)
  await page.screenshot({ path: ruta, fullPage: process.env.COMPLETA === "1" })
  console.log(ruta)
  await ctx.close()
}
await browser.close()
