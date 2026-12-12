import { EXPEDIENTES, EXPEDIENTES_ADMIN } from "@/lib/expedientes/shared"

export function safeAccountDestination(value: unknown) {
  if (value === "/admin" || value === "/crm") return "/admin"
  if (value === "/admin/agenda") return value
  if (value === EXPEDIENTES || value === EXPEDIENTES_ADMIN) return value
  return "/cuenta"
}
