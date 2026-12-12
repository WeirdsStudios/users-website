import "server-only"

import { notFound, redirect } from "next/navigation"
import { isStaffEmail, type AccountIdentity } from "@/lib/account-auth"
import { createAdminClient } from "@/lib/supabase-admin"
import { createSupabaseServerClient } from "@/lib/supabase/server"
import { DOCUMENT_BUCKET, EXPEDIENTES, EXPEDIENTES_ADMIN, isUuid, mexicoDate, type DocumentKind } from "./shared"

const VERSION_FIELDS = "id, version, verification_code, reference, title, customer, scope, terms, currency, subtotal, tax, total, valid_until, published_at, revoked_at"
const CASE_FIELDS = "id, crm_quote_id, trusted_channel, next_milestone, milestone_on, closed_at"
const DOCUMENT_FIELDS = "id, kind, title, uploaded_at, object_key, content_type, bytes"
const BANK_FIELDS = "version, expires_at, attempts, issued_at, confirmed_at, object_key"

export interface QuoteVersion {
  id: string
  version: number
  verification_code: string
  reference: string
  title: string
  customer: string
  scope: string
  terms: string
  currency: string
  subtotal: number
  tax: number
  total: number
  valid_until: string
  published_at: string
  revoked_at: string | null
}

export interface QuoteCase {
  id: string
  crm_quote_id: string
  trusted_channel: string
  next_milestone: string
  milestone_on: string | null
  closed_at: string | null
}

export interface QuoteDocument {
  id: string
  kind: DocumentKind
  title: string
  uploaded_at: string
  object_key: string
  content_type: "application/pdf" | "application/xml"
  bytes: number
}

export interface QuoteBank {
  version: number
  expires_at: string
  attempts: number
  issued_at: string
  confirmed_at: string | null
  object_key: string
}

export async function getQuoteIdentity(): Promise<AccountIdentity | null> {
  const supabase = await createSupabaseServerClient()
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error || !user?.email || !user.email_confirmed_at) return null
  return { userId: user.id, email: user.email.toLowerCase() }
}

export async function requireQuoteStaff() {
  const identity = await getQuoteIdentity()
  if (!identity) redirect(`/acceso?next=${EXPEDIENTES_ADMIN}`)
  if (!isStaffEmail(identity.email)) notFound()
  return identity
}

export async function requireQuoteCustomer() {
  const identity = await getQuoteIdentity()
  if (!identity) redirect(`/acceso?next=${EXPEDIENTES}`)
  return identity
}

export async function hasQuoteAccess(id: string, identity: AccountIdentity) {
  if (!isUuid(id)) return false
  const { data, error } = await createAdminClient().rpc("users_quote_open", {
    p_case: id, p_user: identity.userId, p_actor: identity.email,
  })
  if (error) throw new Error("No se pudo verificar el acceso al expediente.")
  return data === true
}

export async function getPublicVerification(code: string) {
  if (!isUuid(code)) return null
  const database = createAdminClient()
  const { data, error } = await database.from("users_quote_versions")
    .select("case_id, reference, version, valid_until, revoked_at").eq("verification_code", code).maybeSingle()
  if (error) throw new Error("El servicio de verificación no está disponible.")
  if (!data) return null
  const { data: latest, error: latestError } = await database.from("users_quote_versions")
    .select("version").eq("case_id", data.case_id).order("version", { ascending: false }).limit(1).single()
  if (latestError) throw new Error("El servicio de verificación no está disponible.")
  return {
    reference: data.reference as string,
    version: data.version as number,
    validUntil: data.valid_until as string,
    status: data.revoked_at ? "revoked" : data.version !== latest.version ? "superseded" :
      data.valid_until < mexicoDate() ? "expired" : "valid",
  } as const
}

async function readQuoteCase(id: string) {
  if (!isUuid(id)) notFound()
  const database = createAdminClient()
  const [record, versions, documents, bank] = await Promise.all([
    database.from("users_quote_cases").select(CASE_FIELDS).eq("id", id).maybeSingle(),
    database.from("users_quote_versions").select(VERSION_FIELDS).eq("case_id", id).order("version", { ascending: false }),
    database.from("users_quote_documents").select(DOCUMENT_FIELDS).eq("case_id", id).order("uploaded_at"),
    database.from("users_quote_bank_versions").select(BANK_FIELDS).eq("case_id", id).order("version", { ascending: false }).limit(1).maybeSingle(),
  ])
  if (record.error || versions.error || documents.error || bank.error) throw new Error("No se pudo cargar el expediente.")
  if (!record.data) notFound()
  return {
    record: record.data as QuoteCase,
    versions: (versions.data ?? []) as QuoteVersion[],
    documents: (documents.data ?? []) as QuoteDocument[],
    bank: bank.data ? { ...bank.data as QuoteBank, canConfirm: !bank.data.confirmed_at && bank.data.attempts < 5 && Date.parse(bank.data.expires_at) > Date.now() } : null,
  }
}

export async function readCustomerQuoteCase(id: string, identity: AccountIdentity) {
  if (!(await hasQuoteAccess(id, identity))) notFound()
  const dossier = await readQuoteCase(id)
  if (!dossier.versions.length) notFound()
  return dossier
}

export async function readStaffQuoteCase(id: string) {
  await requireQuoteStaff()
  const dossier = await readQuoteCase(id)
  const database = createAdminClient()
  const [access, source] = await Promise.all([
    database.from("users_quote_access").select("user_id, email, granted_at, revoked_at").eq("case_id", id).order("granted_at"),
    database.from("crm_quotes").select("reference,title,subtotal,tax,valid_until").eq("id", dossier.record.crm_quote_id).single(),
  ])
  if (access.error || source.error) throw new Error("No se pudo cargar la administración del expediente.")
  return { ...dossier, access: access.data ?? [], source: source.data }
}

export async function listCustomerQuoteCases(identity: AccountIdentity) {
  const database = createAdminClient()
  const { data: grants, error } = await database.from("users_quote_access").select("case_id")
    .eq("user_id", identity.userId).eq("email", identity.email).is("revoked_at", null)
  if (error) throw new Error("No se pudieron cargar tus expedientes.")
  if (!grants.length) return []
  const { data: versions, error: versionError } = await database.from("users_quote_versions")
    .select("case_id, reference, title, version").in("case_id", grants.map(({ case_id }) => case_id))
    .order("version", { ascending: false })
  if (versionError) throw new Error("No se pudieron cargar tus expedientes.")
  const latest = new Map<string, { case_id: string; title: string; reference: string }>()
  for (const version of versions) {
    if (!latest.has(version.case_id)) latest.set(version.case_id, version)
  }
  return Array.from(latest.values())
}

export async function readDocument(objectKey: string) {
  const { data, error } = await createAdminClient().storage.from(DOCUMENT_BUCKET).download(objectKey)
  if (error || !data) throw new Error("No se pudo recuperar un archivo del expediente.")
  return Buffer.from(await data.arrayBuffer())
}
