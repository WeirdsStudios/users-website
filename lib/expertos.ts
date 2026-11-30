/**
 * Los expertos que nos acompañan (COPY_DECK_V2 §14) y la fórmula del equipo
 * (§1). Fuente única para la home, /nosotros y /consultoria.
 *
 * REGLA: sin nombres y sin años por persona. Las tarjetas describen
 * especialidades reales; si cambia alguien, cambia su tarjeta y la cifra de
 * experiencia combinada, que se dice una sola vez arriba de la fila.
 */
/**
 * Quién responde por cada proyecto (PLAN_OPTIMIZACION_V1, D1): nombre real.
 * La foto real sustituye a la ilustración cuando Haza la entregue.
 */
export const RESPONSABLE = {
  nombre: "Haza Munguía",
  rol: "Fundador de USERS · diseño UX/UI, estrategia y desarrollo",
} as const

export const EQUIPO_FORMULA =
  "Especialistas en diseño, marketing, estrategia y desarrollo, apoyados en herramientas de inteligencia artificial para entregarte más rápido y a un precio justo. Cada entrega la revisa una persona experta."

export const EQUIPO_EXPERIENCIA =
  "Varios años de experiencia combinada en diseño, desarrollo, marketing, estrategia de negocio para pymes y gestión de producto."

export const EXPERTOS: { especialidad: string; linea: string }[] = [
  {
    especialidad: "Experta en diseño y UI",
    linea: "Cuida cómo se ve y se siente tu sitio, para que transmita confianza.",
  },
  {
    especialidad: "Experta en marketing y creación de contenido",
    linea: "Define qué decir y dónde, para que tu mensaje llegue a quien lo necesita.",
  },
  {
    especialidad: "Experto en gestión de proyectos y backend",
    linea: "Organiza los tiempos y construye lo que hay detrás: datos, cuentas y pagos.",
  },
  {
    especialidad:
      "Experto en estrategia de negocio, diseño de producto y desarrollo",
    linea: "Convierte lo que tu negocio necesita en un producto claro y lo construye de punta a punta.",
  },
  {
    especialidad: "Experto en redes y servidores",
    linea: "Mantiene tu sitio rápido, seguro y siempre en línea.",
  },
]
