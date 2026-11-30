/**
 * Sistema de botones (COPY_DECK_V2 §1). Un texto por intención, en todo el
 * sitio; el destino va con el texto y no se mezcla:
 *
 *   analizar / analizarGratis → /analisis (la versión «gratis» solo en la
 *                               sección del Motor)
 *   whatsapp                  → WhatsApp, siempre
 *   experto                   → WhatsApp
 *   reservar                  → WhatsApp con mensaje de la consultoría
 *   verCaso                   → /proyectos/[slug]; la flecha la pinta el
 *                               componente como <span aria-hidden>
 *   verProyecto               → /proyectos/[slug] desde la tira «Hecho
 *                               por USERS» de la Home (C19)
 *
 * Retirados: «Hablar con nosotros», «Hablar con USERS», «Contar mi caso por
 * WhatsApp», «Escribir por WhatsApp», «Ver qué nivel necesito» y el botón
 * con el nombre del fundador. El sitio no usa nombres de personas.
 */
export const CTA = {
  analizar: "Ver qué necesita mi negocio",
  analizarGratis: "Empezar mi diagnóstico gratis",
  whatsapp: "Platicarlo por WhatsApp",
  experto: "Escríbele a un experto",
  reservar: "Reservar mi sesión",
  verCaso: "Ver el caso",
  verProyecto: "Ver proyecto",
} as const

/**
 * Enlace secundario de las demos en vivo (COPY_DECK_V2 §2.8 y §7). Externo:
 * la flecha ↗ la pinta el componente. Solo aparece si la demo tiene URL.
 */
export const CTA_DEMO = "Probar la demo"
