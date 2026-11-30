/**
 * Pruebas del Motor de Análisis — MOTOR_AUDITORIA_V1 §8.
 *
 *   npm test
 *
 * Runner: `node:test` ejecutado con `tsx` (resuelve TypeScript y el alias
 * `@/`). No hay framework de pruebas en el proyecto y no hace falta uno.
 *
 * REGLA (§8): si una prueba no da lo esperado, NO se cambia la prueba para
 * que pase. Se reporta el caso con sus respuestas y se propone el ajuste a la
 * regla. Por eso cada perfil está escrito completo: las respuestas clave son
 * las del spec y el resto es lo que ese negocio contestaría, decidido antes
 * de correr las pruebas.
 */
import { test } from "node:test"
import assert from "node:assert/strict"
import { diagnose, casoComparableSlug } from "@/lib/motor/diagnose"
import {
  QUESTIONS,
  STEPS,
  answeredSummary,
  isStepComplete,
  pruneHidden,
  questionsForStep,
  type Answers,
} from "@/lib/motor/questions"
import { ORIGENES, analisisHref, resolverOrigen } from "@/lib/motor/origen"
import { mensajeWhatsApp, resumenCompartible } from "@/lib/motor/share"
import { calcularCosto } from "@/lib/motor/costo"
import { normalizeOfferId } from "@/lib/offer-id"
import { getProject } from "@/lib/projects"
import { siteConfig } from "@/lib/site-config"

/** Defaults comunes del §8. */
const BASE: Answers = {
  businessName: "Negocio de prueba",
  size: "2-5",
  revenue: "prefiero-no",
  timeline: "normal",
  pricingClarity: "claro",
}
const perfil = (a: Answers): Answers => ({ ...BASE, ...a })

const PERFILES: Record<string, Answers> = {
  "1 · Tienda de ropa sin sitio": perfil({
    industry: "retail", hasWebsite: "no", acquisition: ["redes", "whatsapp"],
    closeProcess: "manual-todo", manualWork: ["inventario"], tools: "excel",
    customerAsks: ["catalogo", "precios"], siteDoes: ["vender"], catalogSize: "hasta10",
    priority: "vender-mas",
  }),
  // La misma tienda, con más de 10 productos: solo cambia catalogSize.
  "2 · Tienda con muchos productos": perfil({
    industry: "retail", hasWebsite: "no", acquisition: ["redes", "whatsapp"],
    closeProcess: "manual-todo", manualWork: ["inventario"], tools: "excel",
    customerAsks: ["catalogo", "precios"], siteDoes: ["vender"], catalogSize: "mas10",
    priority: "vender-mas",
  }),
  "3 · Imprenta que cotiza a mano": perfil({
    industry: "servicios", hasWebsite: "viejo", acquisition: ["recomendacion", "whatsapp"],
    closeProcess: "manual-cotiza", manualWork: ["clientes"], tools: "excel",
    customerAsks: ["precios"], siteDoes: ["cotizar"], priority: "vender-mas",
  }),
  // La misma imprenta, que además quiere cobrar en línea.
  "4 · Cotizador con pago en línea": perfil({
    industry: "servicios", hasWebsite: "viejo", acquisition: ["recomendacion", "whatsapp"],
    closeProcess: "manual-cotiza", manualWork: ["clientes"], tools: "excel",
    customerAsks: ["precios", "pago"], siteDoes: ["cotizar", "vender"], catalogSize: "hasta10",
    priority: "vender-mas",
  }),
  "5 · Consultorio con solicitud de cita": perfil({
    industry: "salud", hasWebsite: "redes", acquisition: ["recomendacion"],
    closeProcess: "manual-todo", manualWork: ["agenda"], tools: "excel",
    customerAsks: ["disponibilidad", "horarios"], siteDoes: ["citas"], priority: "atender-mejor",
  }),
  "6 · Gimnasio con socios, accesos y cobros": perfil({
    industry: "fitness", hasWebsite: "redes", acquisition: ["redes", "recomendacion"],
    closeProcess: "manual-todo", manualWork: ["cobros"], tools: "excel",
    customerAsks: ["precios", "disponibilidad"], siteDoes: ["panel_equipo", "cuentas_clientes"],
    priority: "menos-manual",
  }),
  "7 · Estudio de belleza con agenda y perfiles": perfil({
    industry: "belleza", hasWebsite: "redes", acquisition: ["redes", "whatsapp"],
    closeProcess: "manual-todo", manualWork: ["agenda", "recordatorios"], tools: "papel",
    customerAsks: ["disponibilidad", "precios"], siteDoes: ["reservar", "cuentas_clientes"],
    priority: "atender-mejor",
  }),
  "8 · Producción con 4+ procesos manuales": perfil({
    industry: "b2b", size: "6-20", hasWebsite: "viejo", acquisition: ["recomendacion"],
    closeProcess: "manual-cotiza", manualWork: ["cobros", "inventario", "reportes", "clientes"],
    tools: "apps", customerAsks: ["estado", "precios"], siteDoes: ["informar"],
    priority: "menos-manual",
  }),
  "9 · No sabe por dónde empezar": perfil({
    industry: "otro", hasWebsite: "redes", acquisition: ["recomendacion", "redes"],
    closeProcess: "manual-todo", manualWork: ["clientes"], tools: "excel",
    customerAsks: ["precios", "horarios"], siteDoes: ["informar"], priority: "no-se",
  }),
  "10 · Dudas de precios": perfil({
    industry: "servicios", hasWebsite: "viejo", acquisition: ["recomendacion", "redes"],
    closeProcess: "manual-cotiza", manualWork: ["clientes"], tools: "excel",
    customerAsks: ["precios"], siteDoes: ["cotizar"], pricingClarity: "duda",
    priority: "vender-mas",
  }),
  "11 · Todo ordenado, quiere crecer": perfil({
    industry: "servicios", hasWebsite: "si", acquisition: ["google", "recomendacion", "redes"],
    closeProcess: "automatizado", manualWork: ["ninguno"], tools: "sistema",
    customerAsks: ["pocas"], siteDoes: ["informar"], priority: "crecer",
  }),
  // El negocio de la prueba 11, que además pide que sus clientes entren con su cuenta.
  "13 · Negocio ordenado que pide cuentas": perfil({
    industry: "servicios", hasWebsite: "si", acquisition: ["google", "recomendacion", "redes"],
    closeProcess: "automatizado", manualWork: ["ninguno"], tools: "sistema",
    customerAsks: ["pocas"], siteDoes: ["cuentas_clientes"], priority: "crecer",
  }),
}

const dx = (nombre: string) => diagnose(PERFILES[nombre], "TEST")
const consultoriaIds = (nombre: string) => dx(nombre).recomendacion.consultoria?.map((c) => c.id) ?? []
const casoEsperado = (slug: string) => {
  const p = getProject(slug)
  return p ? { slug: p.slug, name: p.name, status: p.status } : undefined
}

// ── §8: tabla de perfiles ────────────────────────────────────────────────────

test("1 · Tienda de ropa sin sitio → Sitio Funcional con tienda sencilla, sin caso", () => {
  const r = dx("1 · Tienda de ropa sin sitio").recomendacion
  assert.equal(r.offer, "sitio-funcional")
  assert.equal(r.funcion, "tienda")
  assert.equal(r.title, "Un sitio con tienda sencilla para vender desde ya")
  assert.equal(r.caso, undefined)
  assert.equal(casoComparableSlug(PERFILES["1 · Tienda de ropa sin sitio"], r), null)
  assert.equal(dx("1 · Tienda de ropa sin sitio").inversion.detalle, "Hasta 10 productos.")
})

test("2 · Tienda con muchos productos → Plataforma (tienda completa)", () => {
  const r = dx("2 · Tienda con muchos productos").recomendacion
  assert.equal(r.offer, "plataforma", `salió ${r.offer} · ${r.funcion ?? r.variante} · «${r.title}»`)
  assert.equal(r.variante, "tienda")
  assert.equal(r.title, "Una tienda completa, con cuentas de clientes e inventario")
})

test("3 · Imprenta que cotiza a mano → Sitio Funcional con cotizador; caso las-frescas", () => {
  const nombre = "3 · Imprenta que cotiza a mano"
  const r = dx(nombre).recomendacion
  assert.equal(r.offer, "sitio-funcional")
  assert.equal(r.funcion, "cotizador")
  assert.equal(casoComparableSlug(PERFILES[nombre], r), "las-frescas")
  assert.deepEqual(r.caso, casoEsperado("las-frescas"))
  assert.equal(r.caso?.status, "operacion")
})

test("4 · Cotizador con pago en línea → Sitio Funcional + segunda función; caso framestein", () => {
  const nombre = "4 · Cotizador con pago en línea"
  const r = dx(nombre).recomendacion
  assert.equal(r.offer, "sitio-funcional")
  assert.ok(
    r.body.includes(`La segunda función se suma como extra (${siteConfig.extras.segundaFuncionLabel}).`),
    `el cuerpo no menciona la segunda función: «${r.body}»`
  )
  assert.equal(casoComparableSlug(PERFILES[nombre], r), "framestein")
  // framestein todavía no está en lib/projects.ts: la regla lo elige, pero el
  // bloque no se muestra hasta que exista (no se inventan enlaces).
  assert.deepEqual(r.caso, casoEsperado("framestein"))
})

test("5 · Consultorio con solicitud de cita → Sitio Funcional, solicitud de cita", () => {
  const r = dx("5 · Consultorio con solicitud de cita").recomendacion
  assert.equal(r.offer, "sitio-funcional")
  assert.equal(r.funcion, "cita")
})

test("6 · Gimnasio → Plataforma (gimnasio); sin caso comparable (Greek Gym es App a medida); nunca ACTIIVA", () => {
  const nombre = "6 · Gimnasio con socios, accesos y cobros"
  const d = dx(nombre)
  const r = d.recomendacion
  assert.equal(r.offer, "plataforma")
  assert.equal(r.variante, "gimnasio")
  assert.equal(r.title, "Una plataforma para gestionar tu gimnasio")
  assert.equal(casoComparableSlug(PERFILES[nombre], r), null)
  assert.ok(!r.caso)
  assert.doesNotMatch(JSON.stringify(d), /actiiva/i)
})

test("7 · Estudio de belleza con agenda y perfiles → Plataforma (reservas); caso pitahaya", () => {
  const nombre = "7 · Estudio de belleza con agenda y perfiles"
  const r = dx(nombre).recomendacion
  assert.equal(r.offer, "plataforma")
  assert.equal(r.variante, "reservas")
  assert.equal(r.title, "Una plataforma de reservas con perfil de cliente y panel de gestión")
  assert.equal(casoComparableSlug(PERFILES[nombre], r), "pitahaya")
  assert.deepEqual(r.caso, casoEsperado("pitahaya"))
})

test("8 · Producción con 4+ procesos manuales → App a medida; caso llevelin", () => {
  const d = dx("8 · Producción con 4+ procesos manuales")
  assert.equal(d.recomendacion.offer, "app-a-medida")
  assert.deepEqual(d.recomendacion.caso, casoEsperado("llevelin"))
  // C11b (cambio de especificación autorizado): Llevelín está en pruebas,
  // de uso interno; nunca «en operación».
  assert.equal(d.recomendacion.caso?.status, "pruebas")
  // C6 (cambio de especificación autorizado): App a medida sin precio de lista.
  assert.equal(d.inversion.desde, "A cotizar tras revisar tu proceso")
  assert.equal(d.inversion.detalle, null)
})

test("9 · No sabe por dónde empezar → nivel coherente + «Sesión de estrategia»", () => {
  const d = dx("9 · No sabe por dónde empezar")
  const r = d.recomendacion
  assert.ok(r.offer === null || siteConfig.offers.some((o) => o.id === r.offer))
  assert.equal(r.consultoria?.[0]?.id, "sesion-estrategia")
  assert.equal(r.consultoria?.[0]?.nombre, "Sesión de estrategia")
})

test("10 · Dudas de precios → «Pon precio y arma tu oferta»", () => {
  const ids = consultoriaIds("10 · Dudas de precios")
  assert.ok(ids.includes("precio-oferta"), `consultoría sugerida: ${ids.join(", ") || "ninguna"}`)
  const s = dx("10 · Dudas de precios").recomendacion.consultoria!.find((c) => c.id === "precio-oferta")!
  assert.equal(s.porQue, "Dijiste que dudas de tus precios.")
})

test("11 · Todo ordenado, quiere crecer → no_custom + «Acompañamiento mensual»", () => {
  const d = dx("11 · Todo ordenado, quiere crecer")
  assert.equal(d.recomendacion.category, "no_custom")
  assert.equal(d.recomendacion.offer, null)
  assert.ok(consultoriaIds("11 · Todo ordenado, quiere crecer").includes("acompanamiento"))
})

test("12 · Lead viejo: normalizeOfferId('web-activa') → 'sitio-funcional'", () => {
  assert.equal(normalizeOfferId("web-activa"), "sitio-funcional")
  assert.equal(normalizeOfferId("sitio-funcional"), "sitio-funcional")
  assert.equal(normalizeOfferId("plataforma"), "plataforma")
  assert.equal(normalizeOfferId("otra-cosa"), null)
  assert.equal(normalizeOfferId(null), null)
})

test("13 · Negocio ordenado que pide cuentas → no no_custom; Plataforma", () => {
  const r = dx("13 · Negocio ordenado que pide cuentas").recomendacion
  assert.notEqual(r.category, "no_custom")
  assert.equal(r.offer, "plataforma", `salió ${r.offer} · ${r.funcion ?? r.variante} · «${r.title}»`)
})

// ── Reglas transversales del spec ────────────────────────────────────────────

test("ningún diagnóstico menciona ACTIIVA, Web Activa ni un producto propio", () => {
  for (const [nombre, a] of Object.entries(PERFILES)) {
    assert.doesNotMatch(JSON.stringify(diagnose(a, "T")), /actiiva|mediica|web activa|web-activa/i, nombre)
  }
})

test("los precios salen de siteConfig y dicen IVA incluido", () => {
  for (const [nombre, a] of Object.entries(PERFILES)) {
    const d = diagnose(a, "T")
    const offer = d.recomendacion.offer
    if (offer) assert.equal(d.inversion.desde, siteConfig.pricing.offerLabelIva(offer), nombre)
    for (const c of d.recomendacion.consultoria ?? [])
      assert.equal(c.precio, siteConfig.consultoria.label(c.id), nombre)
  }
})

test("consultoría: como máximo dos y nunca un bloque vacío", () => {
  for (const [nombre, a] of Object.entries(PERFILES)) {
    const c = diagnose(a, "T").recomendacion.consultoria
    assert.ok(c === undefined || (c.length >= 1 && c.length <= 2), nombre)
  }
})

test("showIf: «cuántos productos» solo existe para quien vende", () => {
  const sinVender: Answers = { siteDoes: ["cotizar"] }
  const vende: Answers = { siteDoes: ["vender"] }
  assert.ok(!questionsForStep(4, sinVender).some((q) => q.id === "catalogSize"))
  assert.ok(questionsForStep(4, vende).some((q) => q.id === "catalogSize"))

  // Oculta no es obligatoria; visible sí. (Paso 4 completo salvo lo que se prueba.)
  const paso4 = { hasWebsite: "no", customerAsks: ["precios"], timeline: "normal" }
  assert.equal(isStepComplete(4, { ...paso4, siteDoes: ["cotizar"] }), true)
  assert.equal(isStepComplete(4, { ...paso4, siteDoes: ["vender"] }), false)
  assert.equal(isStepComplete(4, { ...paso4, siteDoes: ["vender"], catalogSize: "hasta10" }), true)

  // Oculta no se envía ni pesa en el diagnóstico.
  const quitoVender = { siteDoes: ["cotizar"], catalogSize: "mas10" }
  assert.equal(pruneHidden(quitoVender).catalogSize, undefined)
})

test("cada pregunta declara a qué dimensión alimenta", () => {
  for (const q of QUESTIONS) assert.ok(q.feeds.length > 0, q.id)
})

// ── Fase 4: el nuevo orden del cuestionario ──────────────────────────────────

/** Lo mínimo que exige el cuestionario: nada de tamaño, ingresos ni nombre. */
const SOLO_OBLIGATORIAS: Answers = {
  industry: "servicios", priority: "vender-mas", pricingClarity: "claro",
  acquisition: ["recomendacion", "whatsapp"], closeProcess: "manual-cotiza",
  manualWork: ["clientes"], tools: "excel", hasWebsite: "viejo",
  customerAsks: ["precios"], siteDoes: ["cotizar"], timeline: "normal",
}

test("Fase 4 · el orden es giro → mejorar → cómo trabajas → qué necesitas → opcionales", () => {
  assert.equal(STEPS.length, 5)
  const paso = (id: string) => QUESTIONS.find((q) => q.id === id)!.step
  assert.equal(paso("industry"), 1)
  assert.equal(paso("priority"), 2)
  assert.ok(paso("manualWork") === 3 && paso("acquisition") === 3)
  assert.ok(paso("siteDoes") === 4 && paso("timeline") === 4)
  // Lo que se siente personal va al final y es opcional.
  for (const id of ["size", "revenue", "businessName"]) {
    assert.equal(paso(id), 5, id)
    assert.equal(QUESTIONS.find((q) => q.id === id)!.required, false, id)
  }
  // Toda pregunta cae en un paso que existe y todo paso tiene preguntas.
  for (const q of QUESTIONS) assert.ok(q.step >= 1 && q.step <= STEPS.length, q.id)
  for (const s of STEPS) assert.ok(questionsForStep(s.n, SOLO_OBLIGATORIAS).length > 0, `paso ${s.n}`)
})

test("Fase 4 · el diagnóstico se ve sin tamaño, ingresos, nombre ni datos de contacto", () => {
  for (const s of STEPS) assert.equal(isStepComplete(s.n, SOLO_OBLIGATORIAS), true, `paso ${s.n}`)
  assert.equal(isStepComplete(5, {}), true) // el paso 5 se puede pasar en blanco
  const d = diagnose(SOLO_OBLIGATORIAS, "TEST")
  assert.ok(d.headline.length > 0)
  assert.ok(d.recomendacion.title.length > 0)
  assert.match(d.ref, /^TEST$/)
})

test("Fase 4 · sin dato de equipo no se supone equipo: no salta a App a medida", () => {
  const procesos = perfil({
    industry: "b2b", hasWebsite: "viejo", acquisition: ["recomendacion"],
    closeProcess: "manual-cotiza", manualWork: ["cobros", "inventario", "reportes", "clientes"],
    tools: "apps", customerAsks: ["estado", "precios"], siteDoes: ["informar"], priority: "menos-manual",
  })
  const conEquipo = diagnose({ ...procesos, size: "6-20" }, "T").recomendacion.offer
  const sinDato = diagnose({ ...procesos, size: undefined }, "T").recomendacion.offer
  assert.equal(conEquipo, "app-a-medida")
  assert.notEqual(sinDato, "app-a-medida")
})

test("Fase 4 · el resumen bajo «Paso X de 5» dice lo contestado sin el nombre del negocio", () => {
  assert.deepEqual(answeredSummary(1, {}), [])
  assert.deepEqual(answeredSummary(1, { industry: "retail" }), ["Tienda o comercio"])
  assert.deepEqual(answeredSummary(3, { manualWork: ["agenda", "cobros"] }), ["2 opciones"])
  assert.deepEqual(answeredSummary(5, { businessName: "Taquería Secreta" }), [])
})

test("Fase 4 · ?desde= solo marca respuestas que existen y nunca datos del negocio", () => {
  for (const [slug, o] of Object.entries(ORIGENES)) {
    for (const [id, valor] of Object.entries(o.prefill)) {
      const q = QUESTIONS.find((x) => x.id === id)
      assert.ok(q, `${slug}: la pregunta ${id} no existe`)
      assert.ok(!["industry", "size", "revenue", "businessName"].includes(id), `${slug}: marca ${id}`)
      for (const v of Array.isArray(valor) ? valor : [valor])
        assert.ok(q!.options?.some((op) => op.value === v), `${slug}: ${id}=${v} no es una opción`)
    }
  }
  assert.equal(resolverOrigen("cotizadores-digitales")?.origen.etiqueta, "Cotizadores digitales")
  assert.equal(resolverOrigen("  COTIZADORES-DIGITALES ")?.slug, "cotizadores-digitales")
  assert.equal(resolverOrigen("__proto__"), null)
  assert.equal(resolverOrigen("no-existe"), null)
  assert.equal(analisisHref("pitahaya"), "/analisis?desde=pitahaya")
  assert.equal(analisisHref("greek-gym"), "/analisis")
  assert.equal(analisisHref(), "/analisis")
})

test("Fase 4 · el mensaje de WhatsApp lleva giro, prioridad, nivel y referencia; no ingresos ni nombre", () => {
  const a = { ...PERFILES["3 · Imprenta que cotiza a mano"], businessName: "Imprenta Secreta", revenue: "500k+" }
  const d = diagnose(a, "DX-ABC12")
  const msg = mensajeWhatsApp(d, a, "Cotizadores digitales")
  assert.match(msg, /Negocio: Servicios profesionales/)
  assert.match(msg, new RegExp(`Prioridad: ${d.prioridad.label}`))
  assert.match(msg, /Nivel sugerido: Sitio Funcional/)
  assert.match(msg, /Referencia: DX-ABC12/)
  assert.match(msg, /Vengo de: Cotizadores digitales/)
  assert.doesNotMatch(msg, /Secreta|500|ingres/i)
  assert.doesNotMatch(resumenCompartible(d, a), /Quiero platicar/)
})

test("Fase 4 · calculadora: solo multiplica lo que la persona escribe", () => {
  const vacio = calcularCosto({ horasSemana: null, valorHora: null, perdidosMes: null, ticket: null, porcentajeCompra: null })
  assert.equal(vacio.vacio, true)
  assert.equal(vacio.totalAnio, 0)
  const r = calcularCosto({ horasSemana: 10, valorHora: 100, perdidosMes: 10, ticket: 1000, porcentajeCompra: 20 })
  assert.equal(r.tiempoMes, Math.round(10 * 4.33 * 100))
  assert.equal(r.ventasMes, 2000)
  assert.equal(r.totalAnio, r.totalMes * 12)
  // Un porcentaje de 500 no infla el resultado: se acota a 100.
  assert.equal(calcularCosto({ horasSemana: null, valorHora: null, perdidosMes: 1, ticket: 100, porcentajeCompra: 500 }).ventasMes, 100)
  // Negativos y NaN valen cero.
  assert.equal(calcularCosto({ horasSemana: -5, valorHora: 100, perdidosMes: NaN, ticket: 100, porcentajeCompra: 50 }).vacio, true)
})
