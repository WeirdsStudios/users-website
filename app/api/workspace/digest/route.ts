import { staffEmails } from "@/lib/account-auth"
import { findAuthUserByEmail } from "@/lib/account-directory"
import { getAgenda, getAgendaSettings } from "@/lib/workspace/agenda"
import { recordWorkspaceNotice } from "@/lib/workspace/notices"

export const dynamic = "force-dynamic"
const headers = { "Cache-Control": "no-store" }

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ ok: false }, { status: 401, headers })
  }
  const results = await Promise.allSettled([...staffEmails()].map(async (email) => {
    const staff = await findAuthUserByEmail(email)
    if (!staff) return true
    const settings = await getAgendaSettings(staff.id)
    if (!settings.dailyDigest) return true
    const agenda = await getAgenda(staff.id, settings)
    const today = agenda.items.filter((item) => item.date === agenda.today).length
    const overdue = agenda.items.filter((item) => item.date && item.date < agenda.today).length
    return recordWorkspaceNotice({
      audience: "staff", recipientUserId: staff.id, dedupeKey: `daily:${agenda.today}:${staff.id}`,
      title: "Tu agenda de hoy", detail: `${today} para hoy · ${overdue} vencidos · ${agenda.pendingTasks} tareas pendientes`,
      href: "/admin/agenda",
    })
  }))
  const ok = results.every((result) => result.status === "fulfilled" && result.value)
  return Response.json({ ok }, { status: ok ? 200 : 503, headers })
}
