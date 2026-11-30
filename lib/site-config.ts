/**
 * Fuente única de verdad para la información comercial de USERS.
 *
 * Todo dato que (a) aparece repetido en el sitio, (b) debe permanecer
 * consistente y (c) puede cambiar por decisión comercial vive aquí.
 * El copy de cada sección NO vive aquí — solo los datos.
 *
 * Al cambiar `startingPrice`, corre `npm run build`: llms.txt se regenera
 * desde este archivo, así que no hay que sincronizarlo a mano.
 */

export type ProductStatus = "in-development" | "live"

export interface MaintenancePlan {
  id: string
  name: string
  forWhat: string
  price: number
  priceNote: string
  /** true = el precio es un punto de partida, no una tarifa cerrada. */
  isFrom?: boolean
  features: readonly string[]
  highlight: boolean
}

/**
 * Los tres niveles con los que USERS vende.
 *
 * NO son paquetes cerrados. Cada uno declara un punto de partida y un alcance
 * representativo; el precio final sale del alcance real. Por eso cada nivel
 * lleva `notIncluded`: el "desde" tiene que decir también qué NO implica, o se
 * lee como una lista de funciones incluidas.
 *
 * El orden del arreglo es el orden comercial: entrada → operación → a medida.
 * `pricing.startingPrice` se deriva del primero, así que el precio de entrada
 * del sitio no puede desincronizarse de la escalera.
 */
export type OfferId = "sitio-funcional" | "plataforma" | "app-a-medida"

export interface CommercialOffer {
  id: OfferId
  name: string
  /**
   * Punto de partida. Nunca el precio de un proyecto concreto.
   * null = sin precio de lista: se cotiza tras un diagnóstico (App a medida,
   * decisión del 2026-11-25, COPY_DECK_V2 §15).
   */
  startingPrice: number | null
  /** Una línea: para quién es. */
  forWhom: string
  /** Una línea: qué problema resuelve. */
  solves: string
  /** Alcance representativo, no lista de entregables cerrada. */
  scope: readonly string[]
  /** Qué NO implica el "desde". Obligatorio: sin esto el precio miente. */
  notIncluded: string
  /**
   * Caso cuyo ALCANCE se parece a este nivel. Es una referencia de tamaño,
   * no una reetiquetación: estos proyectos se entregaron antes de que
   * existiera esta escalera y se describen en /proyectos como lo que fueron.
   *
   * Es el caso por defecto del nivel (MOTOR_AUDITORIA_V1 §4.4). El Motor
   * afina la elección según la función recomendada —cotizador con cobro,
   * reservas— y solo muestra un caso si su slug existe en `lib/projects.ts`.
   */
  comparableCase?: { slug: string; name: string }
}

export interface Product {
  name: string
  /** Vertical que atiende. Es el mensaje comercial, no el estado técnico. */
  vertical: string
  /** "in-development" oculta el CTA externo hasta que el destino esté terminado. */
  status: ProductStatus
  url: string
  urlLabel: string
  description: string
  tags: readonly string[]
}

/** "$9,800 MXN". Un solo formateador para toda cifra comercial. */
export function priceLabel(amount: number, currency = "MXN"): string {
  return `${monto(amount)} ${currency}`
}

/** "$18,900": la cifra sola, para tarjetas y chips donde el copy omite la moneda. */
export function monto(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`
}

/**
 * "$9,800 MXN, IVA incluido" · con `mensual`: "$2,490 MXN/mes, IVA incluido".
 * Todos los precios de USERS incluyen IVA (CATALOGO_SERVICIOS_V2 §2).
 */
export function ivaLabel(amount: number, mensual = false, currency = "MXN"): string {
  return `${priceLabel(amount, currency)}${mensual ? "/mes" : ""}, IVA incluido`
}

/**
 * La escalera comercial de USERS.
 *
 * PRINCIPIO QUE LA SOSTIENE: una solución USERS combina presencia (lo que ve
 * el cliente), función (algo útil que puede hacer) y control (lo que el
 * negocio administra). Los tres niveles no se distinguen por "cuántas
 * páginas", sino por hasta dónde llega la función y el control.
 *
 * El nivel de entrada ya no es un sitio informativo. Esa es la diferencia
 * comercial respecto del modelo anterior.
 */
export const COMMERCIAL_OFFERS = [
  {
    id: "sitio-funcional",
    name: "Sitio Funcional",
    startingPrice: 9800,
    forWhom:
      "Para negocios que quieren verse profesionales, resolver algo concreto en línea —recibir citas, cotizar o vender— y administrarlo desde su propio panel.",
    solves:
      "Un sitio con tu marca, una función útil —catálogo, tienda sencilla de hasta 10 productos, cotizador o solicitud de citas— y un panel para administrarla.",
    scope: [
      "Sitio responsivo, con estructura y contenido trabajados",
      "Base técnica de SEO y analítica",
      "Contacto y WhatsApp",
      "Dominio y hosting el primer año",
      "Una herramienta funcional acotada",
      "Tienda sencilla con cobro por Mercado Pago",
      "Tu panel para administrar lo anterior",
    ],
    notIncluded:
      "Incluye una herramienta acotada, definida contigo al arrancar. Herramientas adicionales, integraciones o mayor complejidad se cotizan aparte.",
    comparableCase: { slug: "las-frescas", name: "Las Frescas" },
  },
  {
    id: "plataforma",
    name: "Plataforma",
    startingPrice: 18900,
    forWhom:
      "Para negocios con equipo, clientes recurrentes o varias sucursales que ya no caben en una hoja de cálculo.",
    solves:
      "Sitio, panel y cuentas conectados: socios, accesos, cobros, reservas o ventas en un solo lugar.",
    scope: [
      "Todo lo de Sitio Funcional",
      "Cuentas y perfiles para tu equipo y tus clientes",
      "Portal de clientes o de socios",
      "Reservas, membresías o pedidos",
      "Inventario, caja o punto de venta",
      "Roles, permisos y varias sucursales",
    ],
    notIncluded:
      "Son ejemplos de lo que una plataforma puede incluir, no una lista que entre completa en el precio de entrada. El alcance define la cotización.",
    comparableCase: { slug: "pitahaya", name: "PITAHAYA" },
  },
  {
    id: "app-a-medida",
    name: "App a medida",
    startingPrice: null,
    forWhom:
      "Para negocios que operan distinto y a los que ninguna herramienta de catálogo les queda.",
    solves:
      "Una aplicación construida alrededor de tu proceso. Antes lo revisamos contigo.",
    scope: [
      "Aplicación web construida sobre tu proceso",
      "Cuentas y permisos por puesto",
      "Procesos hechos a tu manera",
      "Tus datos y tableros para decidir",
      "Automatizaciones e integraciones",
      "Se instala en el celular como una app",
    ],
    notIncluded:
      "El punto de partida no incluye todo lo anterior: una app a medida se cotiza por el proceso que tiene que sostener.",
    comparableCase: { slug: "greek-gym", name: "Greek Gym" },
  },
] as const satisfies readonly CommercialOffer[]

/**
 * Consultoría para micro y pequeñas empresas (CATALOGO_SERVICIOS_V2 §9).
 *
 * Es el paso humano y de pago; el Motor de Análisis es el gratis y
 * automático. El Motor puede sugerir hasta dos de estos servicios, pero sus
 * nombres y precios salen de aquí, nunca del Motor.
 */
export type ConsultoriaId =
  | "sesion-estrategia"
  | "precio-oferta"
  | "marketing-90"
  | "revision-sitio"
  | "acompanamiento"

export interface ConsultoriaService {
  id: ConsultoriaId
  nombre: string
  /** Precio final, con IVA incluido. */
  priceIncIva: number
  /** true = se cobra cada mes. */
  mensual: boolean
}

export const CONSULTORIA = [
  { id: "sesion-estrategia", nombre: "Sesión de estrategia", priceIncIva: 1490, mensual: false },
  { id: "precio-oferta", nombre: "Pon precio y arma tu oferta", priceIncIva: 2490, mensual: false },
  { id: "marketing-90", nombre: "Plan de marketing a 90 días", priceIncIva: 3490, mensual: false },
  { id: "revision-sitio", nombre: "Revisión de tu sitio o tienda", priceIncIva: 1990, mensual: false },
  { id: "acompanamiento", nombre: "Acompañamiento mensual", priceIncIva: 2490, mensual: true },
] as const satisfies readonly ConsultoriaService[]

export function getConsultoria(id: ConsultoriaId): ConsultoriaService {
  const s = CONSULTORIA.find((c) => c.id === id)
  if (!s) throw new Error(`Servicio de consultoría desconocido: ${id}`)
  return s
}

export function getOffer(id: OfferId): CommercialOffer {
  const offer = COMMERCIAL_OFFERS.find((o) => o.id === id)
  if (!offer) throw new Error(`Oferta desconocida: ${id}`)
  return offer
}

/** Niveles con precio de lista (hoy: Sitio Funcional y Plataforma). */
export type PricedOfferId = Extract<(typeof COMMERCIAL_OFFERS)[number], { startingPrice: number }>["id"]

/** Lo que se dice en lugar de un precio cuando el nivel no tiene precio de lista. */
export const A_COTIZAR = "A cotizar tras revisar tu proceso"

/** true si el nivel tiene precio de lista. */
export function tienePrecio(id: OfferId): id is PricedOfferId {
  return getOffer(id).startingPrice !== null
}

/** "$18,900" de un nivel con precio de lista. */
export function montoDe(id: PricedOfferId): string {
  return monto(getOffer(id).startingPrice as number)
}

const DAY_NAMES = [
  "Domingo",
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
] as const

/**
 * Convierte los días de atención en el texto que ve una persona.
 * Días consecutivos se escriben como rango ("Lunes a sábado"); días sueltos
 * se enumeran. Así el copy nunca puede desincronizarse del cálculo.
 */
function formatDayRange(days: readonly number[]): string {
  if (days.length === 0) return "Sin atención programada"
  if (days.length === 7) return "Todos los días"

  const sorted = [...days].sort((a, b) => a - b)
  const consecutive = sorted.every((d, i) => i === 0 || d === sorted[i - 1] + 1)

  if (consecutive && sorted.length > 1) {
    return `${DAY_NAMES[sorted[0]]} a ${DAY_NAMES[sorted[sorted.length - 1]].toLowerCase()}`
  }
  return sorted.map((d) => DAY_NAMES[d]).join(", ")
}

/**
 * Imagen social por defecto.
 *
 * `app/opengraph-image.tsx` la genera, pero Next solo la inyecta cuando la
 * página no declara su propio bloque `openGraph`. Casi todas lo declaran para
 * fijar título y descripción, y al hacerlo perdían la imagen: al compartir un
 * proyecto o una solución en WhatsApp salía sin miniatura. Se declara aquí
 * para no repetir la URL en catorce archivos.
 */
export const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "USERS — desarrollo web y software para PyMEs en México",
}

/**
 * Campos de Open Graph que toda página repite (C12). Next reemplaza el
 * `openGraph` del layout cuando una página define el suyo, así que sin esto
 * siteName, locale y type se perdían en cada página.
 */
export const ogComun = {
  siteName: "users.mx",
  locale: "es_MX",
  type: "website" as const,
}

export const siteConfig = {
  name: "USERS",
  /** Marca como se escribe en el sitio y en metadata. */
  wordmark: "users.mx",
  /**
   * Dominio canónico. Tiene que ser exactamente el que sirve contenido: el
   * apex users.mx responde 308 hacia www, así que apuntar los canonical al
   * apex los mandaba a una URL que redirige. La marca escrita sigue siendo
   * "users.mx" — eso vive en `wordmark`, esto es solo la URL.
   */
  url: "https://www.users.mx",
  locale: "es_MX",

  description:
    "Desarrollo web y software para PyMEs en México: sitios que cotizan, agendan o venden, y sistemas para operar tu negocio.",
  shortDescription: "Desarrollo web y software para PyMEs en México",

  contact: {
    email: "hola@users.mx",
    /** Formato E.164 sin signos, como lo requiere wa.me */
    whatsapp: "5215612934010",
    /** Mismo número en formato legible para humanos. */
    whatsappDisplay: "+52 56 1293 4010",
    /** Usado en el JSON-LD de Organization. */
    telephone: "+525612934010",
    /**
     * Tiempo de respuesta comprometido (D7). `null` hasta que Haza lo defina:
     * mientras no exista, el sitio muestra solo el horario de atención y no
     * promete un plazo que nadie ha confirmado. Al escribirlo aquí aparece solo
     * en Contacto («Respondemos {…}»).
     */
    responseTime: "en menos de 24 horas" as string | null,
    /**
     * Agenda de 15 minutos con Google Calendar (D7). `null` hasta tener el
     * enlace de citas; sin él, «Llamada de 15 minutos» se pide por WhatsApp.
     */
    agendaUrl: "https://calendar.app.google/EncSnbvjyrcEL7N26" as string | null,
    city: "Ciudad de México",
    country: "MX",
    /**
     * Ventana de atención humana. El Centro automatizado responde siempre;
     * esto solo determina cuándo puede escalarse a una persona.
     *
     * `days` son índices de `Date.getDay()` (0 = domingo). Es la única
     * definición: tanto el cálculo de disponibilidad como el texto que se
     * muestra salen de aquí. Antes el texto decía una cosa y el motor
     * evaluaba otra constante, y podían separarse sin que nadie lo notara.
     */
    supportHours: { from: "09:00", to: "16:00", timezone: "America/Mexico_City" },
    supportDays: [1, 2, 3, 4, 5, 6] as readonly number[],
    get supportDaysLabel() {
      return formatDayRange(this.supportDays)
    },
    get hours() {
      return `${this.supportDaysLabel}, ${this.supportHours.from} a ${this.supportHours.to} hrs`
    },
  },

  /**
   * Responsable de los datos personales.
   *
   * USERS opera hoy como persona física en RESICO. NO existe todavía ninguna
   * sociedad: no debe aparecer una razón social que no está constituida.
   * Cuando se constituya, se cambia aquí y el aviso se actualiza solo.
   *
   * El RFC se publica solo en el pie del sitio (decisión D12 de Haza); el
   * aviso de privacidad no lo repite.
   */
  legal: {
    responsable: "Hazael Guillermo Munguía Alba",
    figura: "Persona física con actividad empresarial",
    /** D12: publicado en el pie por decisión de Haza (2026-11-29). */
    rfc: "MUAH930614K04",
    regimen: "Régimen Simplificado de Confianza (RESICO)",
    domicilio:
      "Av. Central Sta. Clara #1, Jardines de Sta. Clara, C.P. 55450, Ecatepec de Morelos, Estado de México, México",
    correoPrivacidad: "privacidad@users.mx",
    /** Meses que se conserva un prospecto sin conversión. */
    retencionProspectosMeses: 12,
  },

  /**
   * Los tres niveles con los que se vende. Ver COMMERCIAL_OFFERS arriba.
   * Se expone aquí para que el sitio tenga un solo punto de acceso.
   */
  offers: COMMERCIAL_OFFERS,

  pricing: {
    currency: "MXN",
    /**
     * Punto de entrada del sitio = punto de entrada de Sitio Funcional. Se deriva,
     * no se escribe: si cambia la escalera, cambia el sitio entero —Hero,
     * footer, metadata, llms.txt, Centro de Atención y el resultado del Motor.
     */
    get startingPrice() {
      return COMMERCIAL_OFFERS[0].startingPrice
    },
    /** "$9,800 MXN" — usar siempre esto en vez de escribirlo a mano. */
    get startingPriceLabel() {
      return priceLabel(this.startingPrice, this.currency)
    },
    /** "$18,900 MXN" de un nivel con precio de lista. */
    offerLabel(id: PricedOfferId) {
      return priceLabel(getOffer(id).startingPrice as number, this.currency)
    },
    /**
     * "$9,800 MXN, IVA incluido". El mismo monto, dicho como se cobra. Sin
     * precio de lista (App a medida): «A cotizar tras un diagnóstico de tu
     * proceso». Quien lo use no antepone «desde» sin mirar `tienePrecio`.
     */
    offerLabelIva(id: OfferId) {
      const precio = getOffer(id).startingPrice
      return precio === null ? A_COTIZAR : ivaLabel(precio, false, this.currency)
    },
    maintenanceFrom: 399,
    get maintenanceFromLabel() {
      return `${priceLabel(this.maintenanceFrom, this.currency)}/mes`
    },
  },

  /**
   * Consultoría. Ver CONSULTORIA arriba.
   *
   * `abonoDias`: si el cliente contrata un Sitio Funcional o una Plataforma
   * dentro de ese plazo, lo pagado de consultoría se descuenta del proyecto.
   */
  consultoria: {
    services: CONSULTORIA,
    abonoDias: 30,
    /**
     * Página de consultoría. `null` mientras no exista la ruta: el Motor y
     * cualquier otra superficie solo enlazan cuando aquí hay una URL, para no
     * mandar a nadie a un 404. Al publicar /consultoria, se pone "/consultoria".
     */
    pagina: "/consultoria" as string | null,
    label(id: ConsultoriaId) {
      const s = getConsultoria(id)
      return ivaLabel(s.priceIncIva, s.mensual)
    },
  },

  /**
   * Extras del Sitio Funcional (CATALOGO_SERVICIOS_V2 §8), con IVA incluido.
   *
   * `segundaFuncion` la cita el Motor cuando la persona pide dos funciones.
   * `menu` es el menú completo aprobado (2026-11-25); desde C11 lo publican
   * la Central de Ayuda y el chat. `precio: null` = no es un monto fijo
   * (la entrega exprés es un porcentaje: va en `etiqueta`).
   */
  extras: {
    segundaFuncion: 3500,
    get segundaFuncionLabel() {
      return ivaLabel(this.segundaFuncion)
    },
    get menu(): { nombre: string; precio: number | null; etiqueta?: string; regla: string }[] {
      return [
        { nombre: "Página adicional", precio: 690, regla: "Informativa, con diseño y contenido" },
        {
          nombre: "Segunda función ligera (por ejemplo, cotizador además de catálogo)",
          precio: this.segundaFuncion,
          regla: "Sin cuentas de usuario; si las necesita, ya es Plataforma",
        },
        { nombre: "Cobro con Mercado Pago en un sitio que no es tienda", precio: 1900, regla: "Para cobros simples, como anticipos o servicios" },
        { nombre: "Carga de productos con fotos (por cada 25)", precio: 590, regla: "La hacemos nosotros" },
        { nombre: "Correo profesional (@tunegocio.mx)", precio: 790, regla: "Configuración inicial" },
        { nombre: "Identidad básica (logo, colores y tipografía)", precio: 2900, regla: "Para quien no tiene marca" },
        { nombre: "Entrega exprés", precio: null, etiqueta: "+30 %", regla: "Solo si la agenda lo permite" },
        { nombre: "Hora adicional fuera de las 3 revisiones", precio: 600, regla: "Siempre cotizada antes de hacerla" },
      ]
    },
  },

  /**
   * Planes de seguimiento posteriores al lanzamiento.
   *
   * Escalan por *qué* se mantiene, no por cuántos cambios se permiten: un
   * sistema con base de datos y usuarios cuesta más de sostener que un sitio
   * de contenido.
   *
   * El plan de Sistemas es un "desde": no se anuncian tiempos de respuesta,
   * horas incluidas ni frecuencia de respaldo porque esas condiciones aún no
   * están definidas comercialmente. Cuando lo estén, se pueden concretar aquí.
   */
  maintenancePlans: [
    {
      id: "sitio",
      name: "Sitio",
      forWhat: "Para sitios web, landing pages y catálogos",
      price: 399,
      priceNote: "MXN/mes",
      features: [
        "Hosting, dominio y certificado de seguridad",
        "Respaldos periódicos",
        "Actualizaciones de seguridad",
        "Cambios de contenido acordados",
        "Soporte por WhatsApp",
      ],
      highlight: false,
    },
    {
      id: "sistemas",
      name: "Sistemas",
      forWhat: "Para software con usuarios, cobros o base de datos",
      price: 1290,
      priceNote: "MXN/mes",
      /**
       * "Desde" y "según alcance" son deliberados: las condiciones concretas
       * (tiempos de respuesta, frecuencia de respaldo, horas incluidas) todavía
       * no están definidas comercialmente, así que se enuncian como lo que el
       * plan *puede incluir* y no como una promesa cerrada.
       */
      isFrom: true,
      features: [
        "Infraestructura y hosting del sistema",
        "Monitoreo",
        "Respaldos",
        "Actualizaciones de seguridad y dependencias",
        "Soporte",
        "Ajustes evolutivos",
      ],
      highlight: true,
    },
  ] as MaintenancePlan[],

  /**
   * Condiciones comerciales del proyecto.
   *
   * DE DÓNDE SALEN: estaban vivas en el Centro de Atención (pagos, contrato,
   * condiciones) y otras solo en componentes que ya nadie renderiza —FAQ.tsx,
   * Mantenimiento.tsx—, es decir invisibles para quien visita el sitio pese a
   * seguir siendo política real. Se suben aquí para que las páginas las citen
   * desde un solo lugar en vez de resucitar código muerto.
   *
   * REGLA: aquí solo entra lo que se puede sostener frente a un cliente. Lo
   * que no esté decidido no se inventa: simplemente no está.
   */
  terms: {
    payment: {
      upfront: 60,
      onDelivery: 40,
      get label() {
        return `${this.upfront}% al iniciar · ${this.onDelivery}% al entregar`
      },
      note: "El pago final se libera cuando apruebas el resultado, no antes.",
    },
    /** El pago final depende de la aprobación del cliente. */
    approvalGuarantee:
      "No se libera el pago final hasta que apruebes el proyecto. Si algo no cumple lo acordado, seguimos ajustando.",
    /** Rondas de revisión incluidas en el alcance acordado. */
    revisionRounds: 3,
    /** Tiempos típicos en semanas (COPY_DECK_V2 §0, confirmados). */
    timelines: {
      "sitio-funcional": { min: 3, max: 5 },
      plataforma: { min: 6, max: 8 },
    },
    /** Soporte incluido después de publicar, antes de cualquier plan. */
    supportIncludedMonths: 1,
    /** Se escribe antes de arrancar. */
    writtenScope:
      "Antes de arrancar dejamos por escrito el alcance, los tiempos y las condiciones acordadas.",
    /** Lo que se sale de lo acordado no entra en silencio. */
    scopeChanges:
      "Si a media obra aparece algo que no estaba contemplado, se cotiza aparte antes de construirlo.",
  },

  /**
   * Qué pasa con el dominio y el hosting. Política decidida, no ambigüedad.
   *
   * Sitio Funcional incluye dominio y hosting el primer año. Al terminar ese año
   * el camino es seguir con el plan de seguimiento, que es opcional: el sitio
   * no se apaga si no se contrata.
   *
   * Se enuncia así a propósito. "Después del primer año se renueva" deja al
   * cliente suponiendo que el sitio se cae si no paga mantenimiento, y eso no
   * es cierto: el mantenimiento es opcional, la infraestructura es un costo
   * que alguien tiene que cubrir.
   */
  infrastructure: {
    includedFirstYear: "Dominio y hosting incluidos el primer año",
    afterFirstYear: [
      {
        id: "seguimiento",
        title: "Seguir con el plan de seguimiento",
        body: "USERS mantiene dominio, hosting, respaldos y actualizaciones, y tú sigues con soporte.",
      },
    ],
    /** Lo que NO hay que dejar suponer. */
    clarification:
      "El sitio no deja de funcionar si no contratas seguimiento: el plan es opcional.",
    /** Plataformas y apps no caben en una cifra única. */
    platformNote:
      "En plataformas y apps la infraestructura depende del proyecto: usuarios, datos y disponibilidad no cuestan igual en todos los casos.",
  },

  /**
   * Productos propios de USERS. Cambiar `status` a "live" es todo lo que hace
   * falta para activar el enlace externo en el sitio.
   *
   * La lista es la oferta VIGENTE. Un producto que no se está ofreciendo no se
   * anuncia como pausado ni como próximo: simplemente no está aquí. Anunciar
   * ausencias no vende nada y obliga a explicar por qué.
   */
  products: [
    {
      name: "ACTIIVA",
      vertical: "Fitness",
      status: "in-development",
      url: "https://actiiva.mx",
      urlLabel: "actiiva.mx",
      description:
        "Plataforma para gimnasios boutique, estudios fitness y entrenadores: membresías, reservas y cobros en un solo lugar.",
      tags: ["Producto propio", "Fitness", "Membresías", "Reservas"],
    },
  ] as Product[],

  /** Solo perfiles que existen realmente. Vacío hasta que los haya. */
  social: [] as { platform: string; url: string }[],
} as const

export type SiteConfig = typeof siteConfig
