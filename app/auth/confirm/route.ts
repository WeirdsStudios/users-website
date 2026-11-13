import type { EmailOtpType } from "@supabase/supabase-js"
import { type NextRequest, NextResponse } from "next/server"
import { resolveConfirmDestination } from "@/lib/auth-recovery"
import { createSupabaseServerClient } from "@/lib/supabase/server"

export async function GET(request: NextRequest) {
  const tokenHash = request.nextUrl.searchParams.get("token_hash")
  const type = request.nextUrl.searchParams.get("type") as EmailOtpType | null
  const redirectTo = request.nextUrl.clone()
  redirectTo.search = ""

  if (tokenHash && type) {
    const supabase = await createSupabaseServerClient()
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type })
    if (!error) {
      // `recovery` va siempre a la pantalla de nueva contraseña; el resto
      // (invitaciones) conserva su `next`. Ver lib/auth-recovery.ts.
      redirectTo.pathname = resolveConfirmDestination(type, request.nextUrl.searchParams.get("next"))
      return NextResponse.redirect(redirectTo)
    }
  }

  redirectTo.pathname = "/acceso"
  redirectTo.searchParams.set("error", "enlace-invalido")
  return NextResponse.redirect(redirectTo)
}
