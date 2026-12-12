import "server-only"

import { createPrivateKey, sign } from "node:crypto"

const allowedHosts = new Set(["fcm.googleapis.com", "updates.push.services.mozilla.com", "web.push.apple.com"])

export function validatePushEndpoint(value: unknown) {
  if (typeof value !== "string" || value.length > 2048) return null
  try {
    const url = new URL(value)
    if (url.protocol !== "https:" || url.username || url.password || url.hash || url.port || url.pathname === "/") return null
    if (!allowedHosts.has(url.hostname) && !url.hostname.endsWith(".push.apple.com")) return null
    return url
  } catch {
    return null
  }
}

export function getPushConfig() {
  const publicKey = process.env.USERS_VAPID_PUBLIC_KEY?.trim() ?? ""
  const privateKey = process.env.USERS_VAPID_PRIVATE_KEY?.trim() ?? ""
  if (!/^[A-Za-z0-9_-]{87}$/.test(publicKey) || !/^[A-Za-z0-9_-]{43}$/.test(privateKey)) return null
  const publicBytes = Buffer.from(publicKey, "base64url")
  if (publicBytes.length !== 65 || publicBytes[0] !== 4) return null
  return { publicKey, privateKey, subject: "mailto:hola@users.mx", publicBytes }
}

export function makeVapidHeader(origin: string, config: NonNullable<ReturnType<typeof getPushConfig>>, now = Date.now()) {
  const key = createPrivateKey({
    format: "jwk",
    key: {
      kty: "EC", crv: "P-256",
      x: config.publicBytes.subarray(1, 33).toString("base64url"),
      y: config.publicBytes.subarray(33, 65).toString("base64url"),
      d: config.privateKey,
    },
  })
  const base64 = (value: object) => Buffer.from(JSON.stringify(value)).toString("base64url")
  const message = `${base64({ typ: "JWT", alg: "ES256" })}.${base64({ aud: origin, exp: Math.floor(now / 1000) + 3600, sub: config.subject })}`
  const signature = sign("sha256", Buffer.from(message), { key, dsaEncoding: "ieee-p1363" }).toString("base64url")
  return `vapid t=${message}.${signature}, k=${config.publicKey}`
}

export async function sendDevicePush(endpoint: string, publicKey: string): Promise<"sent" | "expired" | "unavailable"> {
  const url = validatePushEndpoint(endpoint)
  const config = getPushConfig()
  if (!url || !config || publicKey !== config.publicKey) return "unavailable"
  try {
    const response = await fetch(url, {
      method: "POST", redirect: "error", signal: AbortSignal.timeout(4200),
      headers: { Authorization: makeVapidHeader(url.origin, config), TTL: "900", Urgency: "normal", Topic: "users-workspace" },
    })
    if (response.status === 404 || response.status === 410) return "expired"
    return response.ok ? "sent" : "unavailable"
  } catch {
    return "unavailable"
  }
}
