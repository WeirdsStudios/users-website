import { redirect } from "next/navigation"
import { getAccountIdentity } from "@/lib/account-auth"
import NewPasswordForm from "./NewPasswordForm"

export default async function NewPasswordPage() {
  // Sin la sesión que crea /auth/confirm no hay nada que recuperar.
  const identity = await getAccountIdentity()
  if (!identity) redirect("/acceso?error=enlace-invalido")

  return (
    <main id="contenido" className="min-h-screen bg-zinc-950 px-5 py-16 text-white">
      <section className="mx-auto max-w-md rounded-2xl border border-zinc-800 bg-zinc-900 p-7 shadow-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#4cfc0f]">
          USERS · acceso seguro
        </p>
        <h1 className="mt-4 text-3xl font-bold">Nueva contraseña</h1>
        <p className="mt-3 text-sm leading-6 text-zinc-400">
          Crea una contraseña nueva para {identity.email}.
        </p>
        <NewPasswordForm />
      </section>
    </main>
  )
}
