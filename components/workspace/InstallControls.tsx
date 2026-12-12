"use client"

import { useEffect, useState } from "react"
import { Bell, ChevronDown, Download, Smartphone } from "lucide-react"
import type { Audience } from "@/lib/workspace/notices"

type InstallEvent = Event & { prompt: () => Promise<unknown>; userChoice: Promise<{ outcome: string }> }
type WorkerState = { supported: boolean; standalone: boolean; registered: ServiceWorkerRegistration | null; publicKey: string | null; active: boolean; loading: boolean; deviceRegistered: boolean | null }

function bytes(key: string) {
  return Uint8Array.from(atob(key.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(key.length / 4) * 4, "=")), (char) => char.charCodeAt(0))
}

function sameKey(subscription: PushSubscription, expected: Uint8Array) {
  const actual = subscription.options.applicationServerKey
  return actual && new Uint8Array(actual).length === expected.length &&
    new Uint8Array(actual).every((value, index) => value === expected[index])
}

export function InstallControls({ audience, unread }: { audience: Audience; unread: number }) {
  const scope = audience === "staff" ? "/admin" : "/cuenta"
  const [install, setInstall] = useState<InstallEvent | null>(null)
  const [help, setHelp] = useState(false)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState("")
  const [worker, setWorker] = useState<WorkerState>({
    supported: false, standalone: false, registered: null, publicKey: null, active: false, loading: true, deviceRegistered: null,
  })

  useEffect(() => {
    let disposed = false
    const readyToInstall = (event: Event) => {
      event.preventDefault()
      setInstall(event as InstallEvent)
    }
    const wasInstalled = () => {
      setInstall(null)
      setWorker((previous) => ({ ...previous, standalone: true }))
    }
    window.addEventListener("beforeinstallprompt", readyToInstall)
    window.addEventListener("appinstalled", wasInstalled)
    async function refresh() {
      const standalone = window.matchMedia("(display-mode: standalone)").matches ||
        (navigator as Navigator & { standalone?: boolean }).standalone === true
      const supported = "Notification" in window && "serviceWorker" in navigator && "PushManager" in window
      let registered = null
      let publicKey = null
      let deviceRegistered = null
      try {
        if ("serviceWorker" in navigator) registered = await navigator.serviceWorker.register("/users-workspace-sw.js", { scope })
        const status = await fetch("/api/workspace/push", { cache: "no-store" })
        if (status.ok) {
          const value = await status.json()
          publicKey = value.publicKey
          const subscription = await registered?.pushManager?.getSubscription()
          if (subscription && publicKey) {
            const check = await fetch("/api/workspace/push", {
              method: "POST", headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ action: "status", audience, endpoint: subscription.endpoint }),
            })
            if (check.ok) deviceRegistered = (await check.json()).active === true
          } else deviceRegistered = false
        }
      } catch {
        // Installation remains available when push support or configuration is absent.
      }
      if (!disposed) setWorker({
        supported, standalone, registered, publicKey, loading: false,
        active: supported && Notification.permission === "granted",
        deviceRegistered,
      })
    }
    void refresh()
    return () => {
      disposed = true
      window.removeEventListener("beforeinstallprompt", readyToInstall)
      window.removeEventListener("appinstalled", wasInstalled)
    }
  }, [audience, scope])

  useEffect(() => {
    const device = navigator as Navigator & { setAppBadge?: (count: number) => Promise<void>; clearAppBadge?: () => Promise<void> }
    if (unread) void device.setAppBadge?.(unread).catch(() => undefined)
    else void device.clearAppBadge?.().catch(() => undefined)
  }, [unread])

  async function installApp() {
    if (!install) {
      setHelp((previous) => !previous)
      return
    }
    try {
      await install.prompt()
      await install.userChoice
    } finally {
      setInstall(null)
    }
  }

  async function changePush(action: "subscribe" | "remove" | "test") {
    if (!worker.registered?.pushManager || busy) return
    setBusy(true)
    setNotice("")
    try {
      const manager = worker.registered.pushManager
      let subscription: PushSubscription | null
      if (action === "subscribe") {
        if (!worker.publicKey) return
        // iOS requires this call directly from the user gesture.
        const permission = await Notification.requestPermission()
        if (permission !== "granted") {
          setNotice("La app necesita permiso de notificaciones. Puedes habilitarlo en los ajustes del dispositivo.")
          return
        }
        const key = bytes(worker.publicKey)
        subscription = await manager.getSubscription()
        if (subscription && !sameKey(subscription, key)) {
          await subscription.unsubscribe()
          subscription = null
        }
        subscription ??= await manager.subscribe({ userVisibleOnly: true, applicationServerKey: key })
      } else {
        subscription = await manager.getSubscription()
      }
      if (!subscription) {
        setWorker((previous) => ({ ...previous, deviceRegistered: false }))
        setNotice("Este dispositivo todavía no tiene avisos activados.")
        return
      }
      const response = await fetch("/api/workspace/push", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, audience, endpoint: subscription.endpoint, publicKey: worker.publicKey }),
      })
      if (!response.ok) {
        if (action === "test" && response.status === 410) {
          await subscription.unsubscribe()
          setWorker((previous) => ({ ...previous, deviceRegistered: false }))
          setNotice("La suscripción venció. Activa los avisos de nuevo.")
          return
        }
        if (action === "subscribe" && response.status === 409) {
          // A previous account on this browser can still own the old endpoint.
          await subscription.unsubscribe()
          setWorker((previous) => ({ ...previous, deviceRegistered: false }))
          setNotice("El dispositivo tenía una suscripción de otra cuenta. Activa los avisos una vez más.")
          return
        }
        setNotice("No se completó el cambio. Revisa tu conexión y vuelve a intentar.")
        return
      }
      if (action === "remove") await subscription.unsubscribe()
      if (action !== "test") setWorker((previous) => ({ ...previous, active: Notification.permission === "granted", deviceRegistered: action === "subscribe" }))
      setNotice(action === "test" ? "Notificación de prueba enviada al dispositivo." :
        action === "subscribe" ? "Avisos activados en este dispositivo." : "Avisos desactivados en este dispositivo.")
    } catch {
      setNotice("No se pudo actualizar este dispositivo. Intenta desde la app instalada y revisa los permisos.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <section className="workspace-card">
        <div className="workspace-icon"><Smartphone size={19} aria-hidden="true" /></div>
        <h2 className="mt-3 text-lg font-bold tracking-tight">Instalar USERS</h2>
        <p className="mt-1 text-sm leading-6 text-[#596458]">
          {worker.standalone ? "Estás usando USERS desde su app." : "Abre el panel desde un icono en tu pantalla de inicio."}
        </p>
        {!worker.standalone && <button type="button" className="workspace-secondary mt-3" onClick={installApp} aria-expanded={install ? undefined : help}>
          {install ? <Download size={17} aria-hidden="true" /> : <ChevronDown size={17} aria-hidden="true" />}
          {install ? "Instalar app" : "Cómo instalarla"}
        </button>}
        {help && !worker.standalone && <dl className="mt-3 space-y-3 text-sm leading-6 text-[#596458]">
          <div><dt className="font-bold text-[#141814]">iPhone · Safari</dt><dd>Abre Compartir → Agregar a pantalla de inicio. Activa «Abrir como app web» si aparece la opción.</dd></div>
          <div><dt className="font-bold text-[#141814]">Android · Chrome</dt><dd>Abre el menú → Instalar o crear acceso directo → Instalar.</dd></div>
        </dl>}
      </section>
      <section className="workspace-card">
        <div className="workspace-icon"><Bell size={19} aria-hidden="true" /></div>
        <h2 className="mt-3 text-lg font-bold tracking-tight">Avisos en este dispositivo</h2>
        <p className="mt-1 text-sm leading-6 text-[#596458]">Recibe una alerta cuando haya una actualización en el panel.</p>
        {worker.loading ? <p className="mt-3 text-sm text-[#596458]">Comprobando compatibilidad…</p> :
          !worker.supported ? <p className="mt-3 text-sm text-[#596458]">En iPhone, abre la app desde la pantalla de inicio para activar los avisos.</p> :
          !worker.publicKey ? <p className="mt-3 text-sm text-[#596458]">Los avisos push están pendientes de habilitar en este entorno.</p> : (
            <div className="mt-3 flex flex-wrap gap-2">
              {worker.active && worker.deviceRegistered ? <>
                <button className="workspace-secondary" type="button" disabled={busy} onClick={() => changePush("test")}>Enviar prueba</button>
                <button className="workspace-secondary" type="button" disabled={busy} onClick={() => changePush("remove")}>Desactivar</button>
              </> : <button className="workspace-action" type="button" disabled={busy || !worker.registered} onClick={() => changePush("subscribe")}>Activar avisos</button>}
            </div>
          )}
        {notice && <p role="status" className="mt-3 text-sm text-[#315428]">{notice}</p>}
      </section>
    </div>
  )
}
