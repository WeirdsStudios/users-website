import { COMMERCIAL_OFFERS, getOffer, type OfferId } from "@/lib/site-config"

/**
 * Compatibilidad con los ids de nivel que ya están guardados.
 *
 * El nivel de entrada se llamaba "Web Activa" (`web-activa`) y ahora es
 * "Sitio Funcional" (`sitio-funcional`). Los leads del Motor, los eventos de
 * analítica y los correos anteriores al cambio siguen trayendo el id viejo:
 * todo lo que LEE un id guardado pasa por aquí antes de mostrarlo o contarlo.
 *
 * Este mapa es el único lugar donde puede aparecer el id viejo.
 */
const LEGACY: Record<string, OfferId> = {
  "web-activa": "sitio-funcional",
}

const VIGENTES = new Set<string>(COMMERCIAL_OFFERS.map((o) => o.id))

/** Id vigente para un id guardado. `null` si no es un nivel conocido. */
export function normalizeOfferId(id: string | null | undefined): OfferId | null {
  if (!id) return null
  if (VIGENTES.has(id)) return id as OfferId
  return LEGACY[id] ?? null
}

/** Nombre legible del nivel ("Sitio Funcional"), o `null` si no hay nivel. */
export function offerDisplayName(id: string | null | undefined): string | null {
  const vigente = normalizeOfferId(id)
  return vigente ? getOffer(vigente).name : null
}
