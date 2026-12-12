"use server"

import { createHash, randomBytes, randomUUID } from "node:crypto"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { createAdminClient } from "@/lib/supabase-admin"
import { requireQuoteStaff } from "@/lib/expedientes/server"
import {
  DOCUMENT_BUCKET, DOCUMENT_KINDS, EXPEDIENTES, EXPEDIENTES_ADMIN, MAX_DOCUMENT_BYTES,
  isUuid, mexicoDate,
} from "@/lib/expedientes/shared"
import { findAuthUserByEmail } from "@/lib/account-directory"

export type ActionState = { error?: string; notice?: string; code?: string; link?: string }

const read = (form: FormData, key: string) => String(form.get(key) ?? "").trim()
const failure = (error: string): ActionState => ({ error })
const validLength = (value: string, min: number, max: number) => value.length >= min && value.length <= max
const validDate = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value
const validMoney = (value: string) => /^\d{1,10}(\.\d{1,2})?$/.test(value)

function refresh(id: string) {
  revalidatePath(EXPEDIENTES_ADMIN)
  revalidatePath(`${EXPEDIENTES_ADMIN}/${id}`)
  revalidatePath(EXPEDIENTES)
  revalidatePath(`${EXPEDIENTES}/${id}`)
}

export async function createCase(_state: ActionState, form: FormData): Promise<ActionState> {
  const staff = await requireQuoteStaff()
  const quote = read(form, "quote")
  const channel = read(form, "channel")
  const milestone = read(form, "milestone")
  const date = read(form, "date")
  if (!isUuid(quote) || !validLength(channel, 3, 200) || !validLength(milestone, 1, 600) || (date && !validDate(date))) {
    return failure("Selecciona una cotización y captura el canal conocido y el siguiente hito.")
  }
  const { data, error } = await createAdminClient().from("users_quote_cases")
    .insert({ crm_quote_id: quote, trusted_channel: channel, next_milestone: milestone, milestone_on: date || null, created_by: staff.userId })
    .select("id").single()
  if (error?.code === "23505") return failure("Esta cotización ya tiene un expediente.")
  if (error || !data) return failure("No se pudo crear el expediente.")
  refresh(data.id)
  redirect(`${EXPEDIENTES_ADMIN}/${data.id}`)
}

export async function publishVersion(id: string, _state: ActionState, form: FormData): Promise<ActionState> {
  const staff = await requireQuoteStaff()
  const title = read(form, "title")
  const scope = read(form, "scope")
  const terms = read(form, "terms")
  const subtotal = read(form, "subtotal")
  const tax = read(form, "tax")
  const validUntil = read(form, "validUntil")
  if (!isUuid(id) || !validLength(title, 1, 200) || !validLength(scope, 1, 2500) || !validLength(terms, 1, 2500)
    || !validMoney(subtotal) || !validMoney(tax) || Number(subtotal) + Number(tax) > 9_999_999_999.99
    || !validDate(validUntil) || validUntil < mexicoDate()) {
    return failure("Revisa el alcance, las condiciones, los importes y la fecha de vigencia.")
  }
  const { error } = await createAdminClient().rpc("users_quote_publish", {
    p_case: id, p_staff: staff.userId, p_title: title, p_scope: scope, p_terms: terms,
    p_subtotal: subtotal, p_tax: tax, p_valid_until: validUntil,
  })
  if (error) return failure("No se pudo publicar la versión. Revisa que el expediente siga abierto.")
  refresh(id)
  return { notice: "Versión publicada. Su PDF con QR ya está disponible." }
}

export async function revokeVersion(id: string, version: string) {
  const staff = await requireQuoteStaff()
  if (!isUuid(id) || !isUuid(version)) return
  const { error } = await createAdminClient().rpc("users_quote_revoke_version", {
    p_case: id, p_version: version, p_staff: staff.userId,
  })
  if (error) throw new Error("No se pudo retirar la versión.")
  refresh(id)
}

export async function updateMilestone(id: string, _state: ActionState, form: FormData): Promise<ActionState> {
  await requireQuoteStaff()
  const milestone = read(form, "milestone")
  const date = read(form, "date")
  if (!isUuid(id) || !validLength(milestone, 1, 600) || (date && !validDate(date))) return failure("Revisa el hito y la fecha.")
  const { data, error } = await createAdminClient().from("users_quote_cases")
    .update({ next_milestone: milestone, milestone_on: date || null }).eq("id", id).is("closed_at", null).select("id").maybeSingle()
  if (error || !data) return failure("No se pudo actualizar el hito.")
  refresh(id)
  return { notice: "Hito actualizado." }
}

export async function grantAccess(id: string, _state: ActionState, form: FormData): Promise<ActionState> {
  const staff = await requireQuoteStaff()
  const email = read(form, "email").toLowerCase()
  if (!isUuid(id) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return failure("Captura el correo individual del cliente.")
  }
  const database = createAdminClient()
  const { data: dossier, error: dossierError } = await database.from("users_quote_cases").select("id").eq("id", id).maybeSingle()
  if (dossierError || !dossier) return failure("El expediente ya no está disponible.")

  let user
  let link: string | undefined
  try {
    user = await findAuthUserByEmail(email)
    if (!user || !user.email_confirmed_at || form.get("mode") === "recovery") {
      const kind = user ? "recovery" : "invite"
      const { data, error } = await database.auth.admin.generateLink({
        type: kind, email, options: { redirectTo: "https://www.users.mx/cuenta/configurar" },
      })
      if (error || !data.user || !data.properties?.hashed_token) return failure("No se pudo preparar el enlace de acceso.")
      user = data.user
      const setup = new URL("https://www.users.mx/cuenta/expedientes/activar")
      setup.searchParams.set("token_hash", data.properties.hashed_token)
      setup.searchParams.set("type", kind)
      link = setup.href
    }
  } catch {
    return failure("No se pudo comprobar el correo en el servicio de acceso.")
  }

  const { error } = await database.from("users_quote_access").upsert({
    case_id: id, user_id: user.id, email, granted_by: staff.userId, granted_at: new Date().toISOString(), revoked_at: null, revoked_by: null,
  }, { onConflict: "case_id,user_id" })
  if (error) return failure("No se pudo dar acceso al expediente.")
  refresh(id)
  return {
    notice: link ? "Acceso registrado. Copia este enlace de un solo uso y entrégalo al titular de ese correo." : "Acceso activado para el correo registrado.",
    link: link ?? `https://www.users.mx${EXPEDIENTES}/${id}`,
  }
}

export async function revokeAccess(id: string, user: string) {
  const staff = await requireQuoteStaff()
  if (!isUuid(id) || !isUuid(user)) return
  const { error } = await createAdminClient().from("users_quote_access")
    .update({ revoked_at: new Date().toISOString(), revoked_by: staff.userId })
    .eq("case_id", id).eq("user_id", user).is("revoked_at", null)
  if (error) throw new Error("No se pudo revocar el acceso.")
  refresh(id)
}

async function privateFile(id: string, form: FormData, allowXml: boolean) {
  const file = form.get("file")
  if (!(file instanceof File) || !file.size || file.size > MAX_DOCUMENT_BYTES) return null
  const buffer = Buffer.from(await file.arrayBuffer())
  const isPdf = buffer.subarray(0, 5).toString() === "%PDF-"
  const isXml = allowXml && /\.xml$/i.test(file.name) && /^\s*<\??[A-Za-z_]/.test(buffer.subarray(0, 128).toString("utf8"))
  if (!isPdf && !isXml) return null
  const contentType = isPdf ? "application/pdf" : "application/xml"
  const objectKey = `${id}/${randomUUID()}.${isPdf ? "pdf" : "xml"}`
  const { error } = await createAdminClient().storage.from(DOCUMENT_BUCKET).upload(objectKey, buffer, { contentType, upsert: false })
  if (error) throw new Error("No se pudo guardar el archivo privado.")
  return { objectKey, contentType, bytes: file.size }
}

export async function addDocument(id: string, _state: ActionState, form: FormData): Promise<ActionState> {
  const staff = await requireQuoteStaff()
  const kind = read(form, "kind")
  const title = read(form, "title")
  if (!isUuid(id) || !Object.hasOwn(DOCUMENT_KINDS, kind) || !validLength(title, 1, 160)) return failure("Revisa el tipo y el nombre del documento.")
  const database = createAdminClient()
  const { data } = await database.from("users_quote_cases").select("id").eq("id", id).is("closed_at", null).maybeSingle()
  if (!data) return failure("El expediente ya no admite documentos.")
  const file = await privateFile(id, form, kind === "invoice")
  if (!file) return failure("Selecciona un PDF de hasta 4 MB. Para CFDI también se admite XML.")
  const { error } = await database.rpc("users_quote_add_document", {
    p_case: id, p_staff: staff.userId, p_kind: kind, p_title: title,
    p_object: file.objectKey, p_type: file.contentType, p_size: file.bytes,
  })
  if (error) {
    // Only remove a file when the database explicitly rejected the transaction.
    if (["P0001", "P0002", "23514"].includes(error.code)) await database.storage.from(DOCUMENT_BUCKET).remove([file.objectKey])
    return failure("No se agregó el documento. Revisa el estado del expediente y el límite de archivos.")
  }
  refresh(id)
  return { notice: "Documento agregado." }
}

export async function issueBankInstructions(id: string, _state: ActionState, form: FormData): Promise<ActionState> {
  const staff = await requireQuoteStaff()
  if (!isUuid(id) || form.get("accepted") !== "on") {
    return failure("Confirma que usarás el canal conocido para entregar el código.")
  }
  const database = createAdminClient()
  const { data } = await database.from("users_quote_cases").select("id").eq("id", id).is("closed_at", null).maybeSingle()
  if (!data) return failure("El expediente ya no admite instrucciones bancarias.")
  const file = await privateFile(id, form, false)
  if (!file) return failure("Adjunta el PDF actualizado de instrucciones, de hasta 4 MB.")
  const code = randomBytes(8).toString("hex").toUpperCase()
  const { error } = await database.rpc("users_quote_issue_bank", {
    p_case: id, p_staff: staff.userId, p_object: file.objectKey,
    p_digest: createHash("sha256").update(code).digest("hex"),
  })
  if (error) {
    if (["P0001", "P0002", "23514"].includes(error.code)) await database.storage.from(DOCUMENT_BUCKET).remove([file.objectKey])
    return failure("No se pudo registrar la nueva versión de instrucciones.")
  }
  refresh(id)
  return { code, notice: "Instrucciones pendientes. Entrega este código por el canal registrado. Vence en 48 horas y solo se muestra aquí." }
}

export async function closeCase(id: string, _state: ActionState, form: FormData): Promise<ActionState> {
  await requireQuoteStaff()
  if (!isUuid(id) || form.get("accepted") !== "on") return failure("Confirma que el expediente está listo para el cliente.")
  const { data, error } = await createAdminClient().rpc("users_quote_close", { p_case: id })
  if (error || !data) return failure("Revisa que exista una cotización publicada y que las instrucciones bancarias estén confirmadas, si las registraste.")
  refresh(id)
  return { notice: "Expediente cerrado. El cliente puede descargar el ZIP." }
}
