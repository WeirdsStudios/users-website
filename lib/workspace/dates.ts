const zone = "America/Mexico_City"

export function localDay(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(now)
  return ["year", "month", "day"].map((part) => parts.find((item) => item.type === part)?.value).join("-")
}

export function relativeDay(day: string, days: number) {
  const date = new Date(`${day}T12:00:00Z`)
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}

export function shortDay(day: string) {
  return new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(`${day}T12:00:00Z`))
}

export function readableToday(now = new Date()) {
  return new Intl.DateTimeFormat("es-MX", { weekday: "long", month: "long", day: "numeric", timeZone: zone }).format(now)
}

export function messageDate(timestamp: string) {
  const date = new Date(timestamp)
  return Number.isFinite(date.valueOf())
    ? new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeStyle: "short", timeZone: zone }).format(date)
    : "Fecha sin registrar"
}

export function safeExternalUrl(input: string | null) {
  if (!input) return null
  try {
    const url = new URL(input)
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null
  } catch {
    return null
  }
}
