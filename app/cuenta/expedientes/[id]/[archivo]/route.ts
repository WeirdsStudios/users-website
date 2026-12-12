import { zipSync, strToU8 } from "fflate"
import { isStaffEmail } from "@/lib/account-auth"
import { getQuoteIdentity, readCustomerQuoteCase, readStaffQuoteCase, readDocument, type QuoteDocument, type QuoteVersion } from "@/lib/expedientes/server"
import { makeQuotePdf } from "@/lib/expedientes/pdf"
import { isUuid, mexicoDate, officialVerificationUrl, privateHeaders } from "@/lib/expedientes/shared"

export const runtime = "nodejs"

function response(body: Uint8Array<ArrayBufferLike>, name: string, type: string) {
  const bytes = Uint8Array.from(body)
  const stream = new Blob([bytes]).stream()
  return new Response(stream, {
    headers: {
      ...privateHeaders,
      "Content-Type": type,
      "Content-Disposition": `attachment; filename="${name.replace(/[^a-zA-Z0-9._-]/g, "-")}"`,
    },
  })
}

function missing() {
  return new Response("Archivo no disponible", { status: 404, headers: privateHeaders })
}

function quoteName(quote: QuoteVersion) {
  return `${quote.reference.replace(/[^a-zA-Z0-9_-]/g, "-")}-v${quote.version}.pdf`
}

function documentName(document: QuoteDocument) {
  const title = document.title.normalize("NFKD").replace(/[^a-zA-Z0-9 _-]/g, "").trim()
  return `${title || document.kind}-${document.id}.${document.content_type === "application/pdf" ? "pdf" : "xml"}`
}

export async function GET(_request: Request, { params }: { params: Promise<{ id: string; archivo: string }> }) {
  const { id, archivo } = await params
  if (!isUuid(id)) return missing()
  const actor = await getQuoteIdentity()
  if (!actor) return missing()

  const { record, versions, documents, bank } = isStaffEmail(actor.email)
    ? await readStaffQuoteCase(id)
    : await readCustomerQuoteCase(id, actor)
  const latest = versions[0]
  if (!latest) return missing()

  if (archivo === "instrucciones-bancarias.pdf") {
    if (!bank?.confirmed_at || record.closed_at || latest.revoked_at || latest.valid_until < mexicoDate()) return missing()
    return response(await readDocument(bank.object_key), `instrucciones-bancarias-v${bank.version}.pdf`, "application/pdf")
  }
  if (archivo === "expediente.zip") {
    if (!record.closed_at) return missing()
    const files: Record<string, Uint8Array> = {
      "expediente.txt": strToU8(`USERS · ${latest.reference}\nCerrado: ${record.closed_at}\n\n` +
        versions.map((version) => `${quoteName(version)} — ${officialVerificationUrl(version.verification_code)}`).join("\n") + "\n"),
    }
    for (const version of versions) files[`Cotizaciones/${quoteName(version)}`] = await makeQuotePdf(version)
    for (const document of documents) files[`Documentos/${documentName(document)}`] = await readDocument(document.object_key)
    if (bank?.confirmed_at) {
      files[`Archivo-historico/instrucciones-bancarias-v${bank.version}.pdf`] = await readDocument(bank.object_key)
    }
    return response(zipSync(files, { level: 0 }), `${latest.reference}-expediente.zip`, "application/zip")
  }

  const version = versions.find((item) => item.id === archivo.replace(/\.pdf$/, ""))
  if (version) return response(await makeQuotePdf(version), quoteName(version), "application/pdf")
  const document = documents.find((item) => item.id === archivo)
  if (document) return response(await readDocument(document.object_key), documentName(document), document.content_type)
  return missing()
}
