import "server-only"

import { after } from "next/server"
import { recordWorkspaceNotice } from "./notices"

export function scheduleWorkspaceNotice(notice: Parameters<typeof recordWorkspaceNotice>[0]) {
  after(async () => {
    try {
      if (!(await recordWorkspaceNotice(notice))) console.error("No se pudo entregar un aviso de USERS.")
    } catch {
      console.error("No se pudo registrar un aviso de USERS.")
    }
  })
}
