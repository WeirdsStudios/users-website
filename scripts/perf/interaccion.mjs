// LCP, CLS e INP con interacciones reales y throttling aplicado.
//
//   node scripts/perf/interaccion.mjs <baseUrl> <etiqueta> [repeticiones=3]
//
// Condiciones (iguales a la línea base del Slice 1):
//   390×844 táctil, UA Android de entrada, red 150 ms · 1.6 Mbps · 750 kbps,
//   CPU 4×. INP = interacción más lenta de la corrida (con < 50 interacciones
//   es el criterio de web-vitals). /analisis: no se envía nada.
import { createRequire } from "node:module"
import { tmpdir } from "node:os"
import { join } from "node:path"

const TOOLS = process.env.PERF_TOOLS || join(process.env.TMPDIR || tmpdir(), "users-perf-tools")
const { chromium } = createRequire(join(TOOLS, "noop.js"))("playwright-core")
const [, , BASE, TAG, REPS = "3"] = process.argv

const OBSERVADORES = `
  window.__m = { lcp: 0, lcpEl: "", cls: 0, ev: {} };
  new PerformanceObserver(l => { for (const e of l.getEntries()) { window.__m.lcp = e.startTime; window.__m.lcpEl = (e.element && e.element.tagName) || "" } }).observe({ type: "largest-contentful-paint", buffered: true });
  new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__m.cls += e.value }).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver(l => { for (const e of l.getEntries()) if (e.interactionId) { const k = e.interactionId, p = window.__m.ev[k]; if (!p || e.duration > p.d) window.__m.ev[k] = { d: e.duration, t: e.name, tg: (e.target && e.target.getAttribute && (e.target.getAttribute("aria-label") || e.target.textContent || "").trim().slice(0, 30)) || "" } } }).observe({ type: "event", durationThreshold: 16, buffered: true });
`

async function corrida(path, pasos) {
  const browser = await chromium.launch({ channel: "chrome", headless: true })
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "es-MX",
    userAgent: "Mozilla/5.0 (Linux; Android 14; SM-A065M) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Mobile Safari/537.36",
  })
  await ctx.addInitScript(OBSERVADORES)
  const page = await ctx.newPage()
  const cdp = await ctx.newCDPSession(page)
  await cdp.send("Network.enable")
  await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 })
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 })
  await page.goto(BASE + path, { waitUntil: "load", timeout: 120000 })
  await page.waitForTimeout(1500)
  for (const paso of pasos) {
    try { await paso(page) } catch (e) { console.error("paso fallido:", e.message.split("\n")[0]) }
    await page.waitForTimeout(700)
  }
  const m = await page.evaluate(() => window.__m)
  await browser.close()
  const ints = Object.values(m.ev).sort((a, b) => b.d - a.d)
  return { lcp: Math.round(m.lcp), lcpEl: m.lcpEl, cls: +m.cls.toFixed(4), inp: ints.length ? Math.round(ints[0].d) : 0, n: ints.length, peor: ints[0] ? `${ints[0].t} ${Math.round(ints[0].d)} ms "${ints[0].tg}"` : "" }
}

const HOME = [
  (p) => p.tap('button[aria-label="Abrir menú"]'),
  (p) => p.tap('button[aria-label="Cerrar menú"]'),
  (p) => p.mouse.wheel(0, 900),
  (p) => p.tap("main h2 >> nth=1"),
  (p) => p.mouse.wheel(0, 1600),
  (p) => p.tap("main p >> nth=8"),
]
const ANALISIS = [
  (p) => p.tap("main input >> nth=0"),
  (p) => p.keyboard.type("Prueba QA", { delay: 60 }),
  (p) => p.tap("main button >> nth=2"),
  (p) => p.tap("main button >> nth=3"),
  (p) => p.tap("main button >> nth=4"),
]

const res = { home: [], analisis: [] }
for (let i = 0; i < +REPS; i++) {
  res.home.push(await corrida("/", HOME))
  res.analisis.push(await corrida("/analisis", ANALISIS))
}
const med = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)]
for (const [k, r] of Object.entries(res)) {
  console.log(TAG, k, JSON.stringify({
    LCP_mediana: med(r.map((x) => x.lcp)), CLS_max: Math.max(...r.map((x) => x.cls)),
    INP_mediana: med(r.map((x) => x.inp)), INP_max: Math.max(...r.map((x) => x.inp)),
    interacciones: r.map((x) => x.n), elementoLCP: r[0].lcpEl, peores: r.map((x) => x.peor),
  }))
}
