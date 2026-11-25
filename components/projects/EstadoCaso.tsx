import { PROJECT_STATUS_LABEL, type ProjectStatus } from "@/lib/projects"

/**
 * Chip de estado de un caso (C11b). El texto sale siempre de
 * lib/projects · PROJECT_STATUS_LABEL; aquí solo vive el estilo:
 *   · operacion  → borde gris, texto blanco
 *   · pruebas    → borde gris medio, texto claro
 *   · demo       → verde de marca
 *   · desarrollo → borde punteado
 * Lo usan la Home (CasosHome), /proyectos y la página de cada caso.
 */
const ESTILO: Record<ProjectStatus, string> = {
  operacion: "text-white border-[#333]",
  pruebas: "text-[#D4D4D4] border-[#555]",
  demo: "text-[#4cfc0f] border-[#4cfc0f]/40",
  desarrollo: "text-[#B0B0B0] border-dashed border-[#555]",
}

export default function EstadoCaso({ status }: { status: ProjectStatus }) {
  return <span className={`border px-1.5 py-0.5 ${ESTILO[status]}`}>{PROJECT_STATUS_LABEL[status]}</span>
}
