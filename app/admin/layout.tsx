import type { Metadata, Viewport } from "next"

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  manifest: "/users-admin.webmanifest",
  appleWebApp: { capable: true, title: "USERS Agencia", statusBarStyle: "default" },
  icons: { apple: [{ url: "/users-app/icon-192.png" }] },
}

export const viewport: Viewport = { themeColor: "#f4f6f2", viewportFit: "cover" }

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children
}
