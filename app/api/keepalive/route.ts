import { NextRequest, NextResponse } from "next/server"
import { createAdminClient } from "@/lib/supabase-admin"
import { rateLimited } from "@/lib/api-guard"

/**
 * Ping diario para que Supabase no pause el proyecto por inactividad (plan
 * gratuito: se pausa tras una semana sin actividad). Lo llama la tarea
 * programada de `vercel.json`.
 *
 * Hace una consulta mínima (solo cuenta filas) y no devuelve datos. Si existe
 * la variable `CRON_SECRET`, Vercel la envía como `Authorization: Bearer …` y
 * aquí se exige; sin ella el endpoint funciona igual, porque no expone nada.
 *
 * Cuando el proyecto pase a Pro este endpoint y la tarea pueden quitarse.
 */
export const dynamic = "force-dynamic"

export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false }, { status: 401 })
  }
  if (rateLimited(req)) {
    return NextResponse.json({ ok: false }, { status: 429 })
  }
  try {
    const { error } = await createAdminClient()
      .from("analisis_negocio")
      .select("id", { count: "exact", head: true })
    if (error) {
      console.error("[keepalive] Supabase:", error)
      return NextResponse.json({ ok: false }, { status: 503, headers: { "Cache-Control": "no-store" } })
    }
    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } })
  } catch (err) {
    console.error("[keepalive] excepción:", err)
    return NextResponse.json({ ok: false }, { status: 503, headers: { "Cache-Control": "no-store" } })
  }
}
