/**
 * Catálogo de soluciones a medida. Fuente única para /soluciones, el sitemap,
 * los enlaces internos y llms.txt.
 *
 * Cada entrada existe porque responde una pregunta comercial que ninguna otra
 * responde. Si dos páginas contestaran lo mismo, se fusionan — la decisión y
 * el porqué quedan anotados en `whyItExists`.
 *
 * DESCARTADAS a propósito:
 *  · /sistemas-para-negocios — misma intención que software-a-medida.
 *  · /sistemas-de-reservas   — sin evidencia suficiente para sostener que
 *    somos especialistas en motores de reservación completos.
 *
 * PRECIOS: nunca se escriben a mano aquí. El precio de entrada vive en
 * `siteConfig.pricing` y se interpola, porque una metadescription con la cifra
 * copiada se queda desactualizada en silencio: no la ve nadie del equipo al
 * navegar el sitio, solo Google.
 */

import { siteConfig, tienePrecio, A_COTIZAR, type OfferId } from "@/lib/site-config"

/**
 * «desde $9,800 MXN con IVA incluido» (COPY_DECK_V2 §4), para metadescripciones.
 * Sin precio de lista (App a medida): «a cotizar tras un diagnóstico de tu proceso».
 */
function desdeConIva(id: OfferId): string {
  return tienePrecio(id)
    ? `desde ${siteConfig.pricing.offerLabel(id)} con IVA incluido`
    : A_COTIZAR.toLowerCase()
}

export type SolutionArea = "presencia" | "operacion" | "clientes"

export interface Solution {
  slug: string
  /** Nombre corto para navegación y listados. */
  name: string
  area: SolutionArea
  /** La pregunta del visitante que esta página contesta. */
  intent: string
  /** Una línea para el hub y los enlaces internos. */
  teaser: string
  /** Por qué merece URL propia. Documenta la decisión anticanibalización. */
  whyItExists: string
  /** Slugs de casos que respaldan esta solución. */
  cases: string[]
  /**
   * Nivel de la escalera desde el que suele partir esta solución.
   *
   * Es una orientación, no una regla: un cotizador puede resolverse dentro de
   * un Sitio Funcional o requerir una plataforma según el alcance. Se omite cuando
   * el nivel depende demasiado del caso como para insinuar uno.
   */
  startsAt?: OfferId
  /** Botón secundario con contexto (plan V1, fase 3). */
  cta: string
  /** Mensaje precargado de WhatsApp desde esta solución. */
  whatsapp: string
  metaTitle: string
  metaDescription: string
}

export const AREAS: Record<SolutionArea, { label: string; body: string }> = {
  presencia: {
    label: "Presencia",
    body: "Lo que ve quien te busca, te encuentra o recibe tu tarjeta.",
  },
  operacion: {
    label: "Operación",
    body: "Las herramientas con las que tu equipo trabaja todos los días.",
  },
  clientes: {
    label: "Clientes",
    body: "Lo que tus clientes pueden resolver por su cuenta.",
  },
}

export const SOLUTIONS: Solution[] = [
  {
    slug: "desarrollo-web",
    cta: "Cotizar mi sitio",
    whatsapp: "Hola, vi en users.mx los sitios web y quiero cotizar uno para mi negocio.",
    name: "Sitio web que te consigue clientes",
    area: "presencia",
    intent: "Necesito una página web para mi negocio.",
    teaser:
      "Sitios, landing pages, catálogos y tiendas en línea que además resuelven algo concreto y se administran desde tu panel.",
    whyItExists:
      "Es la puerta de entrada más buscada y la única que responde «quiero una página». Las demás páginas asumen que el visitante ya sabe que necesita software.",
    cases: ["las-frescas", "framestein"],
    startsAt: "sitio-funcional",
    metaTitle: "Desarrollo web para PyMEs en México | USERS",
    metaDescription: `Sitios web para negocios en México que cotizan, agendan o venden por ti, con un panel para administrarlo. Sitio Funcional ${desdeConIva("sitio-funcional")}.`,
  },
  {
    slug: "software-a-medida",
    cta: "Platicar sobre mi proyecto",
    whatsapp: "Hola, vi en users.mx el software a medida y quiero platicar sobre un sistema para mi negocio.",
    /**
     * La URL conserva "software-a-medida" —tiene valor de búsqueda e
     * indexación— pero el nombre visible es el comercial. El vocabulario SEO
     * ("software a medida", "desarrollo web a medida") vive en metadata y en
     * el cuerpo de la página, donde sirve sin contradecir cómo vendemos.
     */
    name: "Sistema a tu medida",
    area: "operacion",
    intent: "Quiero dejar de operar con Excel y herramientas sueltas.",
    teaser:
      "Aplicaciones web con cuentas, roles y flujos propios, construidas alrededor de cómo trabaja tu negocio.",
    whyItExists:
      "Es la categoría amplia de operación. Responde la decisión previa —¿herramienta existente o desarrollo propio?— que ninguna página específica plantea.",
    cases: ["greek-gym", "llevelin"],
    startsAt: "app-a-medida",
    metaTitle: "Software a medida para empresas y PyMEs | USERS",
    metaDescription: `Software a medida en México: sistemas y herramientas internas hechas alrededor de cómo opera tu negocio. App a medida ${desdeConIva("app-a-medida")}.`,
  },
  {
    slug: "punto-de-venta-a-medida",
    cta: "Platicar sobre mi punto de venta",
    whatsapp: "Hola, vi en users.mx el punto de venta a medida y quiero platicar cómo cobramos hoy.",
    name: "Punto de venta a tu manera",
    area: "operacion",
    intent: "Los puntos de venta que existen no encajan con cómo operamos.",
    teaser:
      "Sistemas de punto de venta para operaciones que cobran en varios lugares y de varias formas: cajas, autocobro y mostradores de atención.",
    whyItExists:
      "Especialización concreta de software a medida, con una intención de búsqueda propia y un caso dedicado (Llevelín). Quien busca «punto de venta» no busca «software a medida».",
    cases: ["llevelin"],
    /** App a medida (COPY_DECK_V2 §4). La página aclara que un caso sencillo
     *  —una caja y un inventario— puede resolverse dentro de una Plataforma. */
    startsAt: "app-a-medida",
    metaTitle: "Desarrollo de punto de venta a medida | USERS",
    metaDescription: `Punto de venta a medida para negocios con reglas propias o varios puntos de atención en México. App a medida ${desdeConIva("app-a-medida")}.`,
  },
  {
    slug: "cotizadores-digitales",
    cta: "Quiero un cotizador así",
    whatsapp: "Hola, vi en users.mx los cotizadores en línea y quiero uno para dejar de cotizar por mensaje.",
    name: "Cotizador en línea",
    area: "clientes",
    intent: "Pierdo mucho tiempo cotizando por WhatsApp.",
    teaser:
      "Herramientas para que el cliente estructure lo que necesita antes de iniciar la conversación.",
    whyItExists:
      "Captura un dolor operativo muy específico —cotizar a mano, una y otra vez— que no aparece en ninguna otra página.",
    cases: ["las-frescas"],
    /** Un cotizador es la función que incluye un Sitio Funcional
     *  (CATALOGO_SERVICIOS_V2 §3); con cuentas o panel de clientes ya es
     *  Plataforma, y eso lo dice la página. */
    startsAt: "sitio-funcional",
    metaTitle: "Cotizadores digitales para negocios | USERS",
    metaDescription: `Cotizadores en línea: tu cliente arma lo que necesita antes de escribirte y te llega la solicitud completa. Sitio Funcional ${desdeConIva("sitio-funcional")}.`,
  },
  {
    slug: "portales-para-clientes",
    cta: "Cotizar mi plataforma",
    whatsapp: "Hola, vi en users.mx los portales para clientes y quiero cotizar una plataforma.",
    name: "Portal para tus clientes",
    area: "clientes",
    intent: "Quiero que mis clientes resuelvan cosas sin escribirme.",
    teaser:
      "Espacios donde tus clientes consultan, solicitan o gestionan lo suyo sin depender de un mensaje.",
    whyItExists:
      "Responde la necesidad de autoservicio continuo —cuenta, historial, estado—, distinta de una cotización puntual o de un sitio informativo.",
    cases: ["pitahaya"],
    startsAt: "plataforma",
    metaTitle: "Portales para clientes y autoservicio | USERS",
    metaDescription: `Portales donde tus clientes consultan, solicitan y gestionan su cuenta sin escribirte por WhatsApp. Plataforma ${desdeConIva("plataforma")}.`,
  },
]

export function getSolution(slug: string): Solution | undefined {
  return SOLUTIONS.find((s) => s.slug === slug)
}

export function solutionsByArea(area: SolutionArea): Solution[] {
  return SOLUTIONS.filter((s) => s.area === area)
}
