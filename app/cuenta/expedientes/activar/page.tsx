import ActivateForm from "./ActivateForm"

export default async function ActivateQuoteAccess({
  searchParams,
}: { searchParams: Promise<{ token_hash?: string; type?: string }> }) {
  const params = await searchParams
  const token = typeof params.token_hash === "string" ? params.token_hash : ""
  const type = typeof params.type === "string" ? params.type : ""
  const valid = /^[A-Za-z0-9_-]{16,256}$/.test(token) && (type === "invite" || type === "recovery")

  return (
    <main id="contenido" className="min-h-[65vh] bg-zinc-950 px-5 py-16 text-white">
      <section className="mx-auto max-w-md rounded-2xl border border-zinc-800 bg-zinc-900 p-7">
        <h1 className="text-3xl font-bold">Activa tu acceso</h1>
        <p className="mt-3 text-sm leading-6 text-zinc-300">
          {valid ? "Confirma el enlace que recibiste para configurar tu contraseña." : "Solicita a USERS un enlace válido para activar tu expediente."}
        </p>
        {valid && <ActivateForm token={token} type={type} />}
      </section>
    </main>
  )
}
