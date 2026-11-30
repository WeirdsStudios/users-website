/**
 * Proyectos construidos por USERS. Fuente única para /proyectos,
 * /proyectos/[slug], el bloque de casos de la home, el sitemap y el caso
 * comparable del Motor de Análisis.
 *
 * REGLA: aquí entra trabajo construido por USERS que se puede ver funcionando,
 * y cada proyecto declara su estado real en `status` (COPY_DECK_V2 §7):
 *   · "operacion" → lo usa un negocio hoy. Puede llevar testimonio y lo que
 *     cambió para el negocio.
 *   · "pruebas" → software para un cliente real, ya en pruebas con él, sin
 *     versión pública (C11b: Llevelín). Nunca se dice «en operación» ni
 *     lleva demo.
 *   · "demo" → funciona y se puede probar, pero todavía no lo opera un
 *     negocio. Sin testimonios, sin cifras y sin la palabra «cliente» hasta
 *     que exista uno. La etiqueta se muestra siempre; no se esconde.
 *   · "desarrollo" → se está construyendo; todavía no se puede probar de
 *     punta a punta (COPY_DECK_V2 §15). Nunca lleva «Probar la demo».
 * Los productos propios (siteConfig.products) no entran aquí.
 *
 * REGLA: nada de cifras de negocio (ingresos, transacciones, sucursales…) que
 * no podamos comprobar. Se describe alcance funcional, que sí es verificable.
 *
 * DOS LISTAS
 *   · PROJECTS: casos con página de detalle. De aquí salen /proyectos/[slug],
 *     el sitemap, llms.txt y el caso comparable del Motor.
 *   · DEMOS_SIN_PAGINA: demos que ya se muestran en la home pero cuya página
 *     todavía no existe (se crea en la fase de /proyectos). No enlazan a
 *     ningún lado y no llevan captura hasta tenerla real. Cuando su página
 *     exista, la entrada pasa a PROJECTS con su detalle completo.
 *   · CASOS: las dos juntas, en el orden de la home (COPY_DECK_V2 §2.8).
 */

import type { MediaSlot } from "@/lib/media"
import type { OfferId } from "@/lib/site-config"

/** @deprecated Usa MediaSlot. Se mantiene el alias para no romper imports. */
export type ProjectAsset = MediaSlot

/** Estado real del proyecto. Ver la regla al inicio del archivo. */
export type ProjectStatus = "operacion" | "pruebas" | "demo" | "desarrollo"

/** Etiqueta del chip de estado (Home, /proyectos, caso, Motor). */
export const PROJECT_STATUS_LABEL: Record<ProjectStatus, string> = {
  operacion: "En operación",
  pruebas: "En pruebas con el cliente",
  demo: "Demo en vivo",
  desarrollo: "En desarrollo",
}

/**
 * Marca corta que llevaba la franja «Hecho por USERS». Sin uso desde C19:
 * el estado solo se muestra en /proyectos y en cada caso. Se conserva.
 */
export const PROJECT_STATUS_CORTO: Record<ProjectStatus, string | null> = {
  operacion: null,
  pruebas: "En pruebas",
  demo: "Demo",
  desarrollo: "En desarrollo",
}

/**
 * El estado dicho en una frase, donde una etiqueta entre paréntesis no
 * alcanza (Motor, respaldo de /soluciones).
 */
export const PROJECT_STATUS_FRASE: Record<ProjectStatus, string> = {
  operacion: "Un proyecto en operación",
  pruebas: "Un proyecto ya en pruebas con el cliente",
  demo: "Una demo en vivo",
  desarrollo: "Un proyecto en desarrollo",
}

/** URL de demo que se puede mostrar: solo si el caso es una demo y tiene URL. */
export function demoPublica(c: ProjectCard): string | null {
  return c.status === "demo" && c.demoUrl ? c.demoUrl : null
}

/** Lo que necesita una tarjeta de caso, tenga o no página de detalle. */
export interface ProjectCard {
  slug: string
  name: string
  status: ProjectStatus
  /** Nivel de la escalera como referencia de tamaño (COPY_DECK_V2 §7). */
  nivel: OfferId
  /** Una línea para la tarjeta de la home (COPY_DECK_V2 §2.8). */
  lineaHome: string
  /**
   * Alcance: qué hicimos, en etiquetas cortas y en lenguaje natural (C8b).
   * Se muestra bajo el nombre en la Home, en /proyectos y en la página del
   * caso. Sin nombres de personas.
   */
  scope: string[]
  /**
   * Demo pública que se puede probar sin iniciar sesión. `null` mientras no
   * esté confirmada: «Probar la demo ↗» solo aparece cuando hay URL.
   */
  demoUrl?: string | null
  preview?: MediaSlot
}

export interface ResultadoCaso {
  /** Cómo se trabajaba antes. Una frase, de un hecho real. */
  antes?: string
  /** Cómo se trabaja ahora. */
  ahora?: string
  /** Tiempo de entrega real: «5 semanas». */
  tiempo?: string
  /** Rango de inversión real, con IVA: «$9,800 a $12,000 MXN, IVA incluido». */
  inversion?: string
  /** Testimonio textual con permiso de quien lo dijo. */
  testimonio?: { texto: string; autor: string; cargo?: string }
}

export interface Project extends ProjectCard {
  /** Giro, para el índice y los breadcrumbs. */
  industry: string
  location?: string
  /** Una línea: qué se construyó. Se usa en home e índice. */
  built: string
  /** Una línea: qué problema se digitalizó. */
  summary: string
  /** Aclaración del estado en la página del caso (p. ej. por qué no hay demo). */
  notaEstado?: string
  externalUrl?: string
  externalLabel?: string

  // ── Página de detalle ──
  context: string
  challenge: string
  solution: { label: string; body: string }[]
  /** Qué demuestra este caso sobre las capacidades de USERS. */
  demonstrates: string[]
  assets: MediaSlot[]
  /**
   * Clip corto para la rejilla de casos.
   *
   * En la home y en /proyectos el material se ve pequeño y compite con otras
   * dos tarjetas: ahí conviene un fragmento breve que se entienda de un
   * vistazo, no la escena completa de la página de detalle. Si no se define,
   * se usa el primer asset.
   */
  preview?: MediaSlot

  /**
   * Demos (C19): el panel privado que la demo pública no muestra, lo que se
   * puede probar en ella, la nota al pie y la galería de capturas. Opcionales:
   * los casos en operación no los usan.
   */
  panel?: { titulo: string; texto: string; beneficios: string[]; nota: string }
  puedesProbar?: string[]
  /** Aclaración bajo «Qué puedes probar» (C20, Framestein). */
  notaEntorno?: string
  notaDemo?: string
  /** Capturas. Ninguna repite el póster de un video de la misma página. */
  galeria?: { src: string; alt: string; ancho: number; alto: number; movil?: boolean }[]

  /**
   * Lo que cambió, en la plantilla única de casos (Fase 5, D8): Reto → Qué
   * hicimos → Qué cambió → Tiempo → Inversión → Testimonio. Reto y «qué
   * hicimos» ya salen de `challenge` y `solution`. Todo aquí es OPCIONAL y se
   * pinta solo si existe: un campo vacío no se muestra ni se rellena con una
   * estimación. Cifras de tiempo e inversión solo las que Haza confirme.
   */
  resultado?: ResultadoCaso

  /** Slugs de /soluciones que este caso respalda. */
  solutions: string[]
  metaTitle: string
  metaDescription: string
}

export const PROJECTS: Project[] = [
  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: "greek-gym",
    name: "Greek Gym",
    status: "operacion",
    nivel: "app-a-medida",
    lineaHome: "Su sitio, sus socios y su caja, en un solo sistema.",
    industry: "Gimnasio y fitness",
    location: "Puebla",
    built: "Sitio público + experiencia del socio + sistema administrativo",
    summary:
      "Un gimnasio con tres sucursales necesitaba que su sitio, sus socios y su caja dejaran de ser tres mundos separados.",
    scope: ["Sitio web", "Reserva de clases", "Software a la medida", "3 sucursales"],
    externalUrl: "https://greekgym.mx",
    externalLabel: "greekgym.mx",

    context:
      "Greek Gym opera tres sucursales en Puebla con disciplinas, coaches y planes de membresía distintos en cada una. Su presencia digital tenía que atraer socios nuevos, pero por dentro el equipo necesitaba una herramienta para cobrar, controlar inventario y llevar la caja del día.",
    challenge:
      "Casi todo negocio de servicios tiene dos caras digitales que suelen construirse por separado y nunca se hablan: la que ve el cliente y la que usa el equipo para operar. Cuando eso pasa, la información se duplica, se contradice y alguien termina capturándola dos veces a mano.",
    solution: [
      {
        label: "Presencia",
        body: "Sitio público con las tres sucursales, las disciplinas, los coaches y los planes de membresía. Es lo que encuentra quien busca un gimnasio en Puebla.",
      },
      {
        label: "Clientes",
        body: "Los socios reservan su clase por el mismo WhatsApp que ya usaban, sin instalar nada ni aprender otra aplicación.",
      },
      {
        label: "Operación",
        body: "Sistema administrativo con tres perfiles de acceso, punto de venta, catálogo de productos y membresías, control de inventario y corte de caja.",
      },
    ],
    demonstrates: [
      "Construimos las dos caras del mismo negocio: la pública y la interna.",
      "El software se adapta a cómo opera el negocio, incluyendo permisos distintos por puesto.",
      "Una integración puede apoyarse en herramientas que el cliente ya usa, como WhatsApp.",
    ],
    assets: [
      {
        video: "greekgym",
        badge: "Sitio",
        caption: "Sitio público — greekgym.mx",
        alt: "Recorrido por el sitio público de Greek Gym: sucursales, disciplinas y membresías",
      },
      {
        video: "greekgym-admin",
        badge: "Sistema",
        caption: "Sistema administrativo — perfiles de acceso y punto de venta",
        alt: "Recorrido por el sistema administrativo de Greek Gym: perfiles de acceso, catálogo y cobro",
      },
    ],

    solutions: ["desarrollo-web", "software-a-medida", "portales-para-clientes"],
    resultado: {
      antes: "El sitio, los socios y la caja eran tres mundos separados.",
      ahora: "Las dos caras del negocio se construyeron juntas: sitio con reservas y sistema administrativo con roles, punto de venta e inventario.",
      // Dato dado por Haza (2026-11-30): sitio, punto de venta y sistema de gestión con admin y superadmin.
      tiempo: "Aprox. 16 semanas (sitio, punto de venta y sistema de gestión)",
    },
    metaTitle: "Greek Gym — sitio web, reservas y sistema administrativo | USERS",
    metaDescription:
      "Greek Gym, gimnasio con tres sucursales en Puebla: sitio público, reservas y sistema administrativo con roles, punto de venta e inventario.",
  },

  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: "llevelin",
    name: "Llevelín",
    // C11b: punto de venta de uso interno, ya en pruebas; nunca tendrá
    // versión pública.
    status: "pruebas",
    nivel: "app-a-medida",
    lineaHome: "Un punto de venta que funciona igual en caja, autocobro y mostradores.",
    industry: "Supermercado",
    built: "Punto de venta para cajas, autocobro e islas de atención",
    summary:
      "Un supermercado no cobra en un solo lugar ni de una sola forma. Construimos un punto de venta, ya en pruebas en el supermercado, para la caja, el autocobro y los mostradores donde se despacha y se pesa.",
    notaEstado: "Es un software interno, por eso no tiene demo pública.",
    scope: ["Punto de venta a la medida"],

    context:
      "Llevelín es un supermercado nuevo en México. Vende en piso como cualquier supermercado y además tiene su propia app de delivery. USERS desarrolló su sistema de punto de venta.",
    challenge:
      "Un supermercado no tiene un punto de cobro: tiene varios, y cada uno funciona distinto. La caja necesita velocidad con un cajero experto. El autocobro lo opera un cliente que nunca vio el sistema y no puede equivocarse. Y en las islas —salchichonería, frutas y verduras— se despacha a granel, se pesa y se etiqueta antes de cobrar. Un mismo producto no se vende igual en los tres lugares.",
    solution: [
      {
        label: "Cajas",
        body: "El flujo principal de cobro, pensado para volumen: que el cajero pueda trabajar rápido durante toda la jornada sin pelearse con la interfaz.",
      },
      {
        label: "Autocobro",
        body: "El mismo sistema en modo autoservicio, operado directamente por el cliente. Cambia lo que se muestra, lo que se permite y cómo se resuelve un error.",
      },
      {
        label: "Islas de atención",
        body: "Funciones adicionales para los mostradores donde se atiende y se despacha —salchichonería, frutas y verduras— con venta por peso, no por pieza escaneada.",
      },
    ],
    demonstrates: [
      "Un mismo sistema puede tener modos distintos según quién lo usa y dónde: cajero, cliente o personal de mostrador.",
      "Construimos un punto de venta con varias formas de cobro.",
      "El desarrollo se organiza alrededor de cómo vende el negocio, incluso cuando vende de varias formas a la vez.",
    ],
    /**
     * Material real, grabado sobre el sistema en pruebas.
     *
     * Los tres clips salen de una misma sesión de 2:08 y se cortaron por
     * escena: venta, inventario y reporte. Ninguno se etiqueta como autocobro
     * ni como isla de atención — esas partes del proyecto existen y están
     * descritas en el texto, pero este material no las muestra, y poner la
     * etiqueta encima sería fabricar evidencia.
     *
     * QUÉ SE DEJÓ FUERA: la pantalla de corte de caja. Lista los cortes por
     * cajero con identificadores que siguen el patrón de un RFC de persona
     * física (cuatro letras y fecha de nacimiento). Es dato fiscal de personas
     * reales y no se publica. El reporte de ventas cuenta lo mismo —control
     * del día y del mes— sin identificar a nadie.
     *
     * `preview` es el clip corto para la rejilla de casos; los otros tres
     * viven en la página del proyecto.
     */
    preview: {
      video: "preview",
      dir: "projects/llevelin",
      badge: "Caja",
      caption: "Cobro en caja — el flujo principal de la jornada",
      alt: "Punto de venta de Llevelín registrando productos en una venta",
    },

    assets: [
      {
        video: "caja",
        dir: "projects/llevelin",
        badge: "Caja",
        caption: "Cobro en caja — del carrito al cambio a devolver",
        alt: "Punto de venta de Llevelín: carrito, método de pago y cálculo del cambio",
      },
      {
        video: "inventario",
        dir: "projects/llevelin",
        badge: "Inventario",
        caption: "Inventario — alta de producto y existencias",
        alt: "Pantalla de inventario de Llevelín con listado de productos y alta de uno nuevo",
      },
      {
        video: "reporte",
        dir: "projects/llevelin",
        badge: "Reporte",
        caption: "Reporte de ventas — el día y el mes contra su meta",
        alt: "Reporte de ventas de Llevelín con totales del día, balance mensual y tickets",
      },
    ],

    solutions: ["punto-de-venta-a-medida", "software-a-medida"],
    metaTitle: "Llevelín — punto de venta para cajas, autocobro e islas | USERS",
    metaDescription:
      "Llevelín, supermercado: un punto de venta para cajas, autocobro e islas de atención con venta por peso, en pruebas con el cliente.",
  },

  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: "las-frescas",
    name: "Las Frescas",
    status: "operacion",
    nivel: "sitio-funcional",
    lineaHome: "El cliente arma su cotización antes de escribirles.",
    industry: "Servicios para eventos",
    location: "Ciudad de México",
    built: "Sitio web + cotizador digital",
    summary:
      "Cada cotización empezaba con una conversación manual por WhatsApp. Ahora el cliente arma lo que necesita antes de escribir.",
    scope: ["Logo", "Identidad", "Estrategia", "Plataforma", "Sitio con cotizador"],
    externalUrl: "https://lasfrescas.vercel.app",

    context:
      "Las Frescas monta barras de paletas y snacks para eventos y ferias. Cada evento es distinto: cambia el número de invitados, los productos y el tipo de barra. Eso hacía que cotizar fuera una conversación larga, repetida decenas de veces al mes.",
    challenge:
      "Cuando cotizar depende de una conversación, el negocio solo puede atender tantas cotizaciones como mensajes alcance a responder. Además, muchas de esas conversaciones terminan sin compra, después de haber consumido tiempo real de alguien.",
    solution: [
      {
        label: "Presencia",
        body: "Sitio que explica el servicio, muestra el catálogo y responde de entrada las preguntas que antes se hacían por mensaje.",
      },
      {
        label: "Cotizador",
        body: "El cliente configura su barra —productos, cantidad, tipo de evento— y obtiene una estimación antes de contactar.",
      },
    ],
    demonstrates: [
      "Un proceso comercial que dependía de conversación manual puede volverse digital sin perder el trato cercano.",
      "El cliente llega a la conversación con la decisión avanzada, no desde cero.",
    ],
    /**
     * La grabación existente ya recorre el flujo completo: descubrir → elegir →
     * configurar → cotizar → contactar. Si más adelante se graba una versión
     * enfocada solo en el cotizador, se añade como segundo slot con la misma
     * convención de archivos.
     */
    assets: [
      {
        video: "lasfrescas",
        badge: "Cotizador",
        caption: "Del catálogo al cotizador",
        alt: "Recorrido por el sitio de Las Frescas y su cotizador de barras para eventos",
      },
    ],

    solutions: ["cotizadores-digitales", "desarrollo-web"],
    resultado: {
      antes: "Cada cotización empezaba con una conversación manual por WhatsApp.",
      ahora: "El cliente arma lo que necesita antes de escribir y llega a la conversación con la decisión avanzada.",
      // Dato dado por Haza (2026-11-30).
      tiempo: "6 semanas",
    },
    metaTitle: "Las Frescas — sitio web y cotizador digital | USERS",
    metaDescription:
      "Las Frescas: un cotizador en línea donde el cliente arma su barra para eventos antes de escribir. Así quedó su proceso de cotización.",
  },
  // ───────────────────────────────────────────────────────────────────────────
  {
    // C19: demo en vivo con datos de ejemplo.
    // C20: demoUrl verificada el 27-11-2026: responde 200 sin pedir inicio de
    // sesión de Vercel.
    slug: "framestein",
    name: "Framestein",
    status: "demo",
    nivel: "sitio-funcional",
    lineaHome: "Un cotizador de piezas impresas en 3D, con vista previa del modelo.",
    industry: "Impresión 3D personalizada",
    built: "Sitio con cotizador 3D + panel de gestión",
    summary:
      "Un cotizador de piezas impresas en 3D, con vista previa del modelo y un panel para gestionar las solicitudes y los pedidos.",
    scope: ["Sitio web de cotización", "Panel de gestión", "Seguimiento"],
    demoUrl: "https://framestein.vercel.app",
    externalLabel: "framestein.vercel.app",

    context: "Un taller de impresión 3D personalizada que cotizaba por mensajes sueltos.",
    challenge: "Cada pieza es distinta, y cotizar a mano consume tiempo y deja solicitudes sin respuesta.",
    solution: [
      {
        label: "Sitio con cotizador",
        body: "Un sitio donde quien solicita sube su archivo 3D, manda fotos de un boceto o describe su idea; configura forma, texto, medidas, material, color y acabado viendo la pieza en 3D, y recibe un estimado al instante. El taller revisa la solicitud antes de confirmar la cotización.",
      },
    ],
    panel: {
      titulo: "El panel del taller",
      texto:
        "Cada solicitud llega a un panel privado con aviso de nueva solicitud. Ahí el taller filtra por estado, origen y responsable; abre el detalle con tipo de pieza, uso, cantidad, material, color, acabado y notas; descarga los modelos (STL, OBJ, 3MF y GLB); marca la solicitud como revisada, asigna responsable, agrega notas y ve la línea de tiempo. Después emite la cotización, la comparte con un enlace para que quien solicita la acepte, y da seguimiento al pedido: confirmar, iniciar trabajo, marcar como completado, registrar pagos y consultar el historial.",
      beneficios: [
        "Todas las solicitudes en un solo lugar",
        "Cada una con su responsable y su historial",
        "Cotización y pedido conectados",
        "Sin depender de mensajes sueltos",
      ],
      nota: "El panel de gestión es privado y no forma parte de la demo pública. Podemos mostrártelo en una sesión.",
    },
    puedesProbar: [
      "Elegir cómo empezar: archivo 3D, fotos de un boceto o solo una idea.",
      "Configurar un llavero personalizado con forma y texto.",
      "Cambiar material y color y ver el precio actualizarse.",
      "Enviar la solicitud de cotización.",
    ],
    notaEntorno: "La demo es un entorno de prueba: no genera pedidos ni cobros reales.",
    notaDemo: "Esta demo usa datos de ejemplo.",
    demonstrates: [],
    /**
     * Clip de la rejilla (Home y /proyectos): el mismo video y póster de la
     * página del caso, con la etiqueta del marco. Sin esto la tarjeta caía a
     * la marca (logo) en vez de mostrar la demo.
     */
    preview: {
      video: "preview",
      dir: "projects/framestein",
      poster: "captura-05.webp",
      ancho: 1280,
      alto: 590,
      autoplay: false,
      badge: "Cotizador 3D",
      caption: "Recorrido por la demo: de elegir cómo empezar a enviar la solicitud",
      alt: "Recorrido por la demo de Framestein: configurador de un llavero con vista en 3D, cambio de material y color con el precio actualizado y envío de la solicitud",
    },
    /** Video tal como llegó (C19): no se edita ni se vuelve a codificar. */
    assets: [
      {
        video: "preview",
        dir: "projects/framestein",
        // C20: el póster es captura-05 (llavero en TPU rojo), así que esa
        // captura no entra en la galería; poster.webp queda sin uso.
        poster: "captura-05.webp",
        ancho: 1280,
        alto: 590,
        autoplay: false,
        badge: "Cotizador",
        caption: "Recorrido por la demo: de elegir cómo empezar a enviar la solicitud",
        alt: "Recorrido por la demo de Framestein: las formas de empezar, el configurador de un llavero con vista en 3D, el cambio de material y color con el precio actualizado y el envío de la solicitud",
      },
    ],
    /**
     * Una imagen no se repite en la misma página: captura-05 es el póster del
     * video, así que no entra. captura-03 vuelve (C20).
     */
    galeria: [
      {
        src: "/imgs/projects/framestein/captura-01.webp",
        ancho: 1400,
        alto: 644,
        alt: "Inicio de la demo con las tres formas de comenzar —archivo 3D, fotos o boceto, o solo una idea— y el principio de la sección de materiales",
      },
      {
        src: "/imgs/projects/framestein/captura-02.webp",
        ancho: 1400,
        alto: 644,
        alt: "Sección de la demo con lo que ofrece el taller —revisión humana, precio claro, material honesto y archivos privados— y las preguntas frecuentes",
      },
      {
        src: "/imgs/projects/framestein/captura-03.webp",
        ancho: 1400,
        alto: 644,
        alt: "Pantalla para elegir con qué empezar —archivo 3D o fotos y boceto, o contar la idea— y el acceso al configurador del llavero personalizado",
      },
      {
        src: "/imgs/projects/framestein/captura-04.webp",
        ancho: 1400,
        alto: 644,
        alt: "Configurador de un llavero personalizado: vista en 3D con medidas, opciones de forma y texto, y el resumen de la estimación con el botón Solicitar cotización",
      },
      {
        src: "/imgs/projects/framestein/captura-06.webp",
        ancho: 1400,
        alto: 644,
        alt: "Pantalla de solicitud enviada: el taller revisa la pieza antes de mandar la cotización formal",
      },
    ],

    solutions: [],
    // Testimonio dado por Haza (2026-11-30); ortografía corregida, sin cambiar palabras.
    resultado: {
      testimonio: {
        texto:
          "Ha sido fácil familiarizarnos con el panel de gestión, ya empezamos a migrar a nuestros clientes a la plataforma y ya empezamos a utilizarlo con clientes de confianza. Nos dieron un respiro enorme para dedicarnos a lo nuestro.",
        autor: "Jonathan Ayala",
        cargo: "Framestein",
      },
    },
    metaTitle: "Framestein — cotizador de piezas impresas en 3D | USERS",
    metaDescription:
      "Demo en vivo de un cotizador para un taller de impresión 3D: vista previa del modelo, estimado al instante y panel para gestionar pedidos.",
  },
  // ───────────────────────────────────────────────────────────────────────────
  {
    // C19: demo en vivo con datos de ejemplo. Sin panel del estudio ni
    // confirmación del estudio en los textos: la demo no los muestra.
    // demoUrl verificada el 27-11-2026: responde 200 sin pedir inicio de
    // sesión de Vercel.
    slug: "pitahaya",
    name: "PITAHAYA",
    status: "demo",
    nivel: "plataforma",
    lineaHome: "Reserva de citas en línea, con cuenta para cada clienta.",
    industry: "Estudio de belleza",
    built: "Reserva de citas + cuenta de clienta + app instalable",
    summary: "Reserva de citas en línea, con cuenta para cada clienta y programa de visitas.",
    scope: ["Logo", "Identidad", "Estrategia", "Plataforma", "Reserva de citas", "Perfil de clienta"],
    demoUrl: "https://pitahaya.vercel.app",
    externalLabel: "pitahaya.vercel.app",

    context: "Un estudio de belleza de uñas, pestañas y cejas que agendaba por mensajes.",
    challenge: "Agenda por mensajes, sin historial de citas ni forma de reagendar sola.",
    solution: [
      {
        label: "Reserva y cuenta",
        body: "Reserva en cuatro pasos: servicio, diseño, día y hora, y cortesía de la casa. Cada persona tiene su cuenta con sus próximas citas, su historial y su programa de visitas con descuentos, y puede reagendar o cancelar. Se instala como app en el celular.",
      },
    ],
    puedesProbar: [
      "Elegir servicio y diseño.",
      "Escoger día y horario en el calendario.",
      "Agregar notas y confirmar la cita.",
      "Entrar a «Mi cuenta» para ver citas e historial.",
      "Reagendar o cancelar.",
      "Instalar la app.",
    ],
    notaDemo: "Esta demo usa datos de ejemplo.",
    demonstrates: [],
    /**
     * Clip de la rejilla (Home y /proyectos): el video de escritorio de la
     * página del caso, con la etiqueta del marco.
     */
    preview: {
      video: "preview",
      dir: "projects/pitahaya",
      poster: "poster.webp",
      ancho: 1280,
      alto: 592,
      autoplay: false,
      badge: "Reservas",
      caption: "La demo en escritorio: servicios, reserva y «Mi cuenta»",
      alt: "Recorrido por la demo de PITAHAYA en escritorio: lista de servicios, reserva paso a paso y la sección Mi cuenta",
    },
    /** Videos tal como llegaron (C19): no se editan ni se vuelven a codificar. */
    assets: [
      {
        video: "preview",
        dir: "projects/pitahaya",
        poster: "poster.webp",
        ancho: 1280,
        alto: 592,
        autoplay: false,
        badge: "Escritorio",
        caption: "La demo en escritorio: servicios, reserva y «Mi cuenta»",
        alt: "Recorrido por la demo de PITAHAYA en escritorio: lista de servicios, reserva paso a paso con servicio, diseño, día y hora y cortesía, y la sección Mi cuenta con la opción de instalar la app",
      },
      {
        video: "movil",
        dir: "projects/pitahaya",
        poster: "poster-movil.webp",
        ancho: 400,
        alto: 866,
        autoplay: false,
        movil: true,
        badge: "Celular",
        caption: "La misma demo en el celular",
        alt: "Recorrido por la demo de PITAHAYA en el celular: servicios y diseños, entrada a la cuenta, reserva de una cita y la lista de próximas citas con las opciones para reagendar o cancelar",
      },
    ],
    /**
     * Fuera de la galería:
     *   · captura-escritorio-03 y captura-movil-02: idénticas, píxel a píxel,
     *     a los pósters de los dos videos.
     *   · captura-escritorio-05, captura-escritorio-06, captura-movil-03 y
     *     captura-movil-04: muestran nombres de personas («Haza», «Karina»),
     *     y el sitio no publica nombres.
     */
    galeria: [
      {
        src: "/imgs/projects/pitahaya/captura-escritorio-01.webp",
        ancho: 1400,
        alto: 648,
        alt: "Lista de servicios de la demo —manicure, uñas acrílicas, pedicure, pestañas y cejas— con su duración y su precio",
      },
      {
        src: "/imgs/projects/pitahaya/captura-escritorio-02.webp",
        ancho: 1400,
        alto: 648,
        alt: "Cortesía de la casa con las bebidas para elegir al agendar, y el programa de visitas que suma un charm por cita",
      },
      {
        src: "/imgs/projects/pitahaya/captura-escritorio-04.webp",
        ancho: 1400,
        alto: 648,
        alt: "Paso de día y hora: calendario del mes con los días sin servicio tachados, horarios disponibles y el resumen de la cita",
      },
      {
        src: "/imgs/projects/pitahaya/captura-movil-01.webp",
        ancho: 600,
        alto: 1298,
        movil: true,
        alt: "La lista de servicios en el celular, con el botón para agendar",
      },
      {
        src: "/imgs/projects/pitahaya/captura-movil-05.webp",
        ancho: 600,
        alto: 1298,
        movil: true,
        alt: "Mi cuenta en el celular: próximas citas con los botones Reagendar y Cancelar cita",
      },
    ],

    solutions: [],
    // Testimonio dado por Haza (2026-11-30); ortografía corregida, sin cambiar palabras.
    resultado: {
      testimonio: {
        texto: "Mi programa de citas y recompensas ya tienen un nuevo hogar. Y es hermoso y fácil de usar.",
        autor: "Karina Romero",
        cargo: "PITAHAYA",
      },
    },
    metaTitle: "PITAHAYA — reserva de citas en línea para un estudio de belleza | USERS",
    metaDescription:
      "Demo en vivo para un estudio de belleza: reserva de citas en línea, cuenta para cada clienta con su historial, instalable como app.",
  },
]

/**
 * Demos en vivo sin página de detalle todavía (COPY_DECK_V2 §7). Solo lo que
 * el deck aprueba para la tarjeta. Hoy vacía: Framestein y PITAHAYA ya tienen
 * página (C19). Se conserva para la próxima demo que llegue sin material.
 */
export const DEMOS_SIN_PAGINA: ProjectCard[] = []

/** Orden de la home: los dos en operación, Llevelín (en pruebas), después las dos demos. */
const ORDEN_HOME = ["greek-gym", "las-frescas", "llevelin", "framestein", "pitahaya"]
const posHome = (slug: string) => {
  const i = ORDEN_HOME.indexOf(slug)
  return i === -1 ? ORDEN_HOME.length : i
}

/** Todos los casos que se muestran, con o sin página. */
export const CASOS: ProjectCard[] = [...PROJECTS, ...DEMOS_SIN_PAGINA].sort(
  (a, b) => posHome(a.slug) - posHome(b.slug),
)

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}

/** ¿El caso tiene página de detalle? Solo entonces se enlaza. */
export function tienePagina(slug: string): boolean {
  return PROJECTS.some((p) => p.slug === slug)
}
