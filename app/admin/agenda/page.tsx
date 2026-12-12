import Link from "next/link"
import { CrmShell } from "@/app/crm/CrmShell"
import { WorkspaceCard } from "@/components/workspace/Frame"
import { requireStaffIdentity } from "@/lib/account-auth"
import { agendaCategories, defaultCategories, getAgenda, getAgendaSettings, horizons } from "@/lib/workspace/agenda"
import { readableToday, shortDay } from "@/lib/workspace/dates"
import { saveAgendaSettings } from "./actions"

export default async function AgendaPage() {
  const staff = await requireStaffIdentity("/admin/agenda")
  const settings = await getAgendaSettings(staff.userId)
  const agenda = await getAgenda(staff.userId, settings)
  const groups = [
    { title: "Vencidos", items: agenda.items.filter((item) => item.date && item.date < agenda.today) },
    { title: "Hoy", items: agenda.items.filter((item) => item.date === agenda.today) },
    { title: "Próximos", items: agenda.items.filter((item) => item.date && item.date > agenda.today) },
  ]
  return <CrmShell email={staff.email} title="Agenda" description={readableToday()}>
    <div className="grid items-start gap-4 xl:grid-cols-[1fr_19rem]">
      <div className="space-y-4">
        {groups.map(({ title, items }) => <WorkspaceCard key={title} title={title} description={`${items.length} en el periodo`}>
          {items.map((item) => <Link className="workspace-row" href={item.href} key={`${item.category}:${item.id}`} prefetch={false}>
            <div className="min-w-0 flex-1"><p className="break-words font-semibold">{item.title}</p><p className="text-xs text-zinc-600">{agendaCategories[item.category]}</p></div>
            {item.date && <span className="text-right text-xs">{shortDay(item.date)}</span>}
          </Link>)}
          {!items.length && <p className="workspace-empty">Sin compromisos en este bloque.</p>}
        </WorkspaceCard>)}
      </div>
      <WorkspaceCard title="Mi agenda" description={`${agenda.pendingTasks} tareas pendientes asignadas a ti`}>
        <form className="grid gap-3 text-sm" action={saveAgendaSettings}>
          <label className="grid gap-1 font-semibold">Periodo
            <select name="horizon" defaultValue={settings.horizon} className="min-h-10 rounded-lg border bg-white p-2">
              {horizons.map((value) => <option key={value} value={value}>{value === 1 ? "Hasta hoy" : `${value} días, desde hoy`}</option>)}
            </select>
          </label>
          <fieldset className="space-y-1">
            <legend className="font-semibold">Qué mostrar</legend>
            {defaultCategories.map((key) => <label key={key} className="flex min-h-8 items-center gap-2">
              <input type="checkbox" name="categories" value={key} defaultChecked={settings.categories.includes(key)} />{agendaCategories[key]}
            </label>)}
          </fieldset>
          <label className="flex min-h-8 items-center gap-2"><input type="checkbox" name="daily" defaultChecked={settings.dailyDigest} />Resumen de la mañana en Avisos</label>
          <button className="workspace-action">Guardar preferencias</button>
        </form>
      </WorkspaceCard>
    </div>
  </CrmShell>
}
