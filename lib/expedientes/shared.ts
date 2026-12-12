export const EXPEDIENTES = "/cuenta/expedientes"
export const EXPEDIENTES_ADMIN = "/admin/expedientes"
export const DOCUMENT_BUCKET = "users-quote-private"
export const MAX_DOCUMENT_BYTES = 4_000_000

export const DOCUMENT_KINDS = {
  contract: "Contrato",
  order: "Orden de compra",
  invoice: "Factura / CFDI",
  payment_evidence: "Evidencia de pago",
  delivery: "Entrega y garantía",
  other: "Otro documento",
} as const

export type DocumentKind = keyof typeof DOCUMENT_KINDS

export const privateHeaders = {
  "Cache-Control": "private, no-store, max-age=0",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
}

export function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)
}

export function officialVerificationUrl(code: string) {
  return `https://www.users.mx/verificar/${code}`
}

export function mexicoDate() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Mexico_City", year: "numeric", month: "2-digit", day: "2-digit",
  }).format()
}

export function displayDate(value: string) {
  const calendarDate = value.length === 10
  return new Intl.DateTimeFormat("es-MX", { dateStyle: "long", timeZone: calendarDate ? "UTC" : "America/Mexico_City" })
    .format(new Date(calendarDate ? `${value}T12:00:00Z` : value))
}

export function displayMoney(value: number, currency: string) {
  return new Intl.NumberFormat("es-MX", { style: "currency", currency, currencyDisplay: "code" }).format(value)
}
