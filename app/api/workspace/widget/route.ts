import { getAccountIdentity, isStaffEmail } from "@/lib/account-auth"
import { agendaCategories, getAgenda, getAgendaSettings } from "@/lib/workspace/agenda"

export const dynamic = "force-dynamic"
const headers = { "Cache-Control": "private, no-store" }

export async function GET() {
  const identity = await getAccountIdentity()
  if (!identity || !isStaffEmail(identity.email)) return Response.json({ ok: false }, { status: 401, headers })
  try {
    const agenda = await getAgenda(identity.userId, await getAgendaSettings(identity.userId), { nextCommitment: true })
    const next = agenda.items[0]
    return Response.json({
      pendingTasks: agenda.pendingTasks,
      commitment: next ? { label: agendaCategories[next.category], date: next.date } : null,
      refreshedAt: new Date().toISOString(),
    }, { headers })
  } catch {
    return Response.json({ ok: false }, { status: 503, headers })
  }
}
