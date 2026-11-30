/**
 * Pruebas de las fases 5–9 del plan de optimización: objeciones, mensajes de
 * WhatsApp por página, eventos de cierre del CRM, casos y blog.
 *
 *   npm test
 */
import { test } from "node:test"
import assert from "node:assert/strict"
import { OBJECIONES, OBJECIONES_HOME, OBJECIONES_CONTACTO, OBJECIONES_SOLUCIONES } from "@/lib/objeciones"
import { mensajeParaRuta } from "@/lib/whatsapp"
import { EVENTO_POR_ETAPA } from "@/lib/crm-etapas"
import { BLOG_POSTS } from "@/lib/blog"
import { PROJECTS } from "@/lib/projects"
import { siteConfig } from "@/lib/site-config"

test("objeciones: toda objeción tiene pregunta y respuesta", () => {
  for (const [id, o] of Object.entries(OBJECIONES)) {
    assert.ok(o.q.trim().length > 5, `${id}: pregunta vacía`)
    assert.ok(o.a.trim().length > 20, `${id}: respuesta vacía`)
  }
})

test("objeciones: Home, Contacto y Soluciones cubren las cinco clave", () => {
  const clave = ["propiedad", "anio2", "wix", "fuera", "noApruebo"]
  for (const k of clave) {
    assert.ok(OBJECIONES_HOME.includes(OBJECIONES[k]), `Home sin ${k}`)
  }
  assert.ok(OBJECIONES_CONTACTO.length > 0)
  assert.ok(OBJECIONES_SOLUCIONES.length > 0)
})

test("objeciones: el año 2 no da cifras; se define en la reunión de contratación (D16)", () => {
  const r = OBJECIONES.anio2.a
  assert.ok(!/\$\s?\d/.test(r), "no debe dar ninguna cifra")
  assert.ok(r.includes("reunión de contratación"))
})

test("whatsapp: el mensaje cambia según la página", () => {
  const rutas = ["/", "/contacto", "/soluciones", "/soluciones/cotizadores-digitales", "/proyectos", "/proyectos/las-frescas", "/blog", "/calculadora"]
  const mensajes = new Set(rutas.map(mensajeParaRuta))
  assert.equal(mensajes.size, rutas.length, "cada ruta tiene su propio mensaje")
  assert.ok(mensajeParaRuta("/proyectos/las-frescas").includes("users.mx/proyectos/las-frescas"))
  assert.equal(mensajeParaRuta(null), mensajeParaRuta("/"))
  assert.equal(mensajeParaRuta("/contacto/?x=1"), mensajeParaRuta("/contacto"))
  assert.ok(mensajeParaRuta("/ruta-desconocida").length > 10)
})

test("crm: cada etapa de cierre produce su evento", () => {
  assert.equal(EVENTO_POR_ETAPA.qualified, "lead_qualified")
  assert.equal(EVENTO_POR_ETAPA.proposal, "proposal_sent")
  assert.equal(EVENTO_POR_ETAPA.won, "deal_closed")
  assert.equal(EVENTO_POR_ETAPA.lost, "deal_lost")
  assert.equal(EVENTO_POR_ETAPA.new, undefined)
})

test("casos: sin cifras inventadas mientras no haya datos reales (D8)", () => {
  for (const p of PROJECTS) {
    if (!p.resultado) continue
    // Tiempos confirmados por Haza (2026-11-30): greek-gym (aprox. 16 semanas), las-frescas (6 semanas).
    if (p.slug !== "greek-gym" && p.slug !== "las-frescas") assert.ok(!p.resultado.tiempo, `${p.slug}: tiempo sin dato confirmado`)
    assert.ok(!p.resultado.inversion, `${p.slug}: inversión sin dato confirmado`)
    // Testimonios con permiso (Haza, 2026-11-30): framestein y pitahaya.
    if (p.slug !== "framestein" && p.slug !== "pitahaya") assert.ok(!p.resultado.testimonio, `${p.slug}: testimonio sin dato confirmado`)
  }
})

test("blog: slugs únicos y artículos completos", () => {
  const slugs = BLOG_POSTS.map((p) => p.slug)
  assert.equal(new Set(slugs).size, slugs.length)
  for (const p of BLOG_POSTS) {
    assert.ok(p.title.length > 10 && p.sections.length >= 3, p.slug)
    assert.ok((p.metaDescription ?? p.intro).length <= 160, `${p.slug}: meta > 160`)
  }
})

test("blog: las cifras de precio y tiempo coinciden con la configuración", () => {
  const sf = siteConfig.pricing.offerLabel("sitio-funcional")
  const nuevos = BLOG_POSTS.filter((p) => p.slug.startsWith("cuanto-cuesta") || p.slug.startsWith("cotizador-en-linea"))
  assert.equal(nuevos.length, 2)
  for (const p of nuevos) {
    const texto = p.sections.map((s) => s.body).join(" ")
    assert.ok(texto.includes(sf), `${p.slug}: debe citar ${sf}`)
  }
  // Todo monto en pesos que aparezca debe ser uno de los precios publicados.
  const publicados = new Set(
    [siteConfig.pricing.offerLabel("sitio-funcional"), siteConfig.pricing.offerLabel("plataforma")].map((x) => x.replace(/\D/g, ""))
  )
  for (const p of BLOG_POSTS.filter((x) => x.publishedAt >= "2026-11-30")) {
    const texto = [p.intro, ...p.sections.map((s) => s.body)].join(" ")
    for (const m of texto.matchAll(/\$\s?([\d,]+)/g)) {
      assert.ok(publicados.has(m[1].replace(/\D/g, "")), `${p.slug}: monto no publicado $${m[1]}`)
    }
  }
})
