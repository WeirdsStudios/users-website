import { siteConfig, tienePrecio, A_COTIZAR, CONSULTORIA, ivaLabel } from "@/lib/site-config"
import { SOLUTIONS } from "@/lib/solutions"
import { CASOS, PROJECT_STATUS_LABEL, getProject } from "@/lib/projects"

/**
 * llms.txt — contexto para asistentes de IA (ChatGPT, Perplexity, Gemini, Copilot).
 *
 * Se genera desde `lib/site-config.ts` en tiempo de build en vez de mantenerse
 * como archivo estático: así los precios nunca pueden quedar desincronizados
 * del resto del sitio, que fue justo lo que pasó antes. Sin sección de
 * productos propios (C12).
 *
 * Contenido: factual y corto. Sin lenguaje publicitario ni keyword stuffing —
 * un LLM lo cita literalmente, así que cada afirmación debe ser verdadera.
 */
export const dynamic = "force-static"

function buildLlmsTxt(): string {
  const { name, url, description, contact, pricing, offers } = siteConfig

  const solutionLines = SOLUTIONS.map(
    (s) => `- ${s.name} (${url}/soluciones/${s.slug}): ${s.teaser}`
  ).join("\n")

  // Los cinco casos (CASOS), cada uno con su estado. Solo los que tienen
  // página llevan URL; los demás no se inventan.
  const caseLines = CASOS.map((c) => {
    const p = getProject(c.slug)
    if (!p) return `- ${c.name} — ${c.lineaHome} Estado: ${PROJECT_STATUS_LABEL[c.status]}.`
    const where = p.location ? `, ${p.location}` : ""
    return `- ${p.name} (${url}/proyectos/${p.slug}) — ${p.industry}${where}. ${p.built}. ${p.summary} Estado: ${PROJECT_STATUS_LABEL[p.status]}.`
  }).join("\n")

  const consultoriaLines = CONSULTORIA.map(
    (c) => `- ${c.nombre}: ${siteConfig.consultoria.label(c.id)}.`
  ).join("\n")

  const offerLines = offers
    .map(
      (o) =>
        `- ${o.name} — ${tienePrecio(o.id) ? `desde ${pricing.offerLabelIva(o.id)}` : A_COTIZAR.charAt(0).toLowerCase() + A_COTIZAR.slice(1)}. ${o.forWhom} ${o.notIncluded}`
    )
    .join("\n")

  return `# ${name} (${url})

${name} es una empresa mexicana que desarrolla soluciones digitales para PyMEs.
${description}

No es una agencia de plantillas: cada proyecto parte del análisis del negocio
del cliente y se construye a la medida de su operación real.

## Soluciones a medida

Trabajo construido alrededor de las necesidades de un cliente concreto.

${solutionLines}

## Casos

${caseLines}

## Cómo se compone una solución USERS

Todo proyecto se apoya en tres pilares: presencia (lo que ve el cliente),
función (algo útil que puede hacer ahí mismo) y control (el panel desde el que
el negocio lo administra). El proyecto más pequeño ya incluye los tres; lo que
cambia entre niveles es hasta dónde llegan las dos últimas.

## Niveles y precio

Tres niveles, cada uno con un punto de partida. No son paquetes cerrados: el
alcance define la cotización final.

${offerLines}

Todos los precios incluyen IVA.

Los planes de seguimiento posteriores al lanzamiento comienzan desde
${ivaLabel(pricing.maintenanceFrom, true)}, y son opcionales.

Sitio Funcional incluye dominio y hosting el primer año. Al terminar ese año el
cliente puede seguir con el plan de seguimiento o hacerse cargo directamente
del dominio y el hosting. En plataformas y apps la infraestructura depende del
proyecto.

El tabulador detallado no es público.

## Consultoría

Sesiones con un experto de ${name} para decidir qué vender, a cuánto, cómo
promoverlo y qué sí vale la pena construir, con un plan por escrito. Se paga
el 100% al reservar. Más información en ${url}/consultoria.

${consultoriaLines}

## Motor de Análisis de Negocio

Herramienta gratuita de diagnóstico en 5 pasos y 12 preguntas, disponible en
${url}/analisis. Devuelve un diagnóstico con prioridades por área, qué conviene
construir primero, qué puede esperar y desde dónde parte la inversión. No cotiza
el proyecto: el alcance exacto se revisa después con una persona. No requiere
registro ni tarjeta para ver el resultado.

## Proceso de trabajo

1. Descubrimiento y estrategia
2. Prototipo y diseño
3. Desarrollo ágil con entregas parciales visibles
4. Lanzamiento y optimización

## La empresa

USERS es un estudio mexicano de desarrollo. Trabaja con una estructura
founder-led: la persona que entiende el negocio del cliente es la misma que
define qué se construye y responde por la entrega. Quién responde, cómo se
trabaja y en qué condiciones están en ${url}/nosotros.

Condiciones de proyecto vigentes: pagos ${siteConfig.terms.payment.upfront}/${siteConfig.terms.payment.onDelivery}
(${siteConfig.terms.payment.upfront}% al iniciar, ${siteConfig.terms.payment.onDelivery}% al aprobar el resultado), el pago final se libera
cuando el cliente aprueba; ${siteConfig.terms.revisionRounds} rondas de revisión dentro del alcance acordado; alcance,
tiempos y condiciones por escrito antes de arrancar; el proyecto pagado es del
cliente; soporte incluido el primer mes después de publicar.

## Contacto directo

Cuatro rutas, en ${url}/contacto: el Motor de Análisis si el negocio todavía no
sabe qué necesita, WhatsApp si ya lo sabe, correo, o una sesión de consultoría.
No hay formulario largo ni
tiempo de respuesta publicado; la atención humana ocurre en el horario indicado
abajo.

## Recursos

- Blog (${url}/blog): notas sobre cómo decidir qué construir, cuándo conviene
  desarrollar y cuándo no.
- Central de Ayuda (${url}/ayuda): respuestas sobre cómo empezar un proyecto,
  qué pasa durante y después del lanzamiento, planes de seguimiento y ajustes.

## Contacto

- Email: ${contact.email}
- WhatsApp: ${contact.whatsappDisplay}
- Ubicación: ${contact.city}, México
- Horario: ${contact.hours}

## Clientes objetivo

PyMEs mexicanas: restaurantes, gimnasios, consultorios, comercios, servicios
profesionales y negocios locales que necesitan presencia digital, sistemas para
operar o herramientas para sus propios clientes.

## Tecnología

Next.js, TypeScript, Tailwind CSS, Supabase/PostgreSQL.
`
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  })
}
