import type { Metadata, Viewport } from "next"

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  manifest: "/users-cuenta.webmanifest",
  appleWebApp: { capable: true, title: "Mi USERS", statusBarStyle: "default" },
  icons: { apple: [{ url: "/users-app/icon-192.png" }] },
}

export const viewport: Viewport = { themeColor: "#f4f6f2", viewportFit: "cover" }

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return children
}
