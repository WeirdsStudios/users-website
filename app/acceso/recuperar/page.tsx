import Link from "next/link"
import RecoverForm from "./RecoverForm"

export default function RecoverPage() {
  return (
    <main id="contenido" className="min-h-screen bg-zinc-950 px-5 py-16 text-white">
      <section className="mx-auto max-w-md rounded-2xl border border-zinc-800 bg-zinc-900 p-7 shadow-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#4cfc0f]">
          USERS · acceso seguro
        </p>
        <h1 className="mt-4 text-3xl font-bold">Recupera tu acceso</h1>
        <p className="mt-3 text-sm leading-6 text-zinc-400">
          Escribe el correo de tu cuenta y te enviaremos un enlace para crear una nueva contraseña.
        </p>
        <RecoverForm />
        <Link className="mt-6 inline-block text-sm text-zinc-400 underline" href="/acceso">
          Volver a iniciar sesión
        </Link>
      </section>
    </main>
  )
}
