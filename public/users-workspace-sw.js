const APP = new URL(self.registration.scope).pathname.startsWith("/admin") ? "/admin" : "/cuenta";
const INBOX = APP + "/avisos";

self.addEventListener("push", (event) => {
  event.waitUntil(self.registration.showNotification("USERS", {
    body: "Tienes una actualización en tu panel.",
    icon: "/users-app/icon-192.png",
    tag: "users-workspace" + APP,
    data: { path: INBOX },
  }));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const target = new URL(INBOX, self.location.origin);
    const sameApp = windows.find((client) => {
      const url = new URL(client.url);
      return url.origin === target.origin && (url.pathname === APP || url.pathname.startsWith(APP + "/"));
    });
    if (sameApp) {
      const next = await sameApp.navigate(target.href);
      if (next) return next.focus();
    }
    return self.clients.openWindow(target.href);
  })());
});

self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate" || event.request.method !== "GET") return;
  event.respondWith(fetch(event.request).catch(() => new Response(
    '<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>USERS sin conexión</title><body style="font:16px system-ui;background:#f4f6f2;color:#142014;padding:2rem"><h1>Estás sin conexión</h1><p>Vuelve a conectar para abrir tu panel.</p><a href="' + APP + '">Intentar de nuevo</a></body></html>',
    { status: 503, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } },
  )));
});
