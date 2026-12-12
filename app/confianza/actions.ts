"use server"

import { redirect } from "next/navigation"
import { isUuid } from "@/lib/expedientes/shared"

export async function verifyQuote(form: FormData) {
  const input = String(form.get("code") ?? "").trim()
  const code = input.match(/^https:\/\/(?:www\.)?users\.mx\/verificar\/([a-f0-9-]+)\/?$/i)?.[1] ?? input
  if (isUuid(code)) redirect(`/verificar/${code.toLowerCase()}`)
  redirect("/confianza?error=codigo")
}
