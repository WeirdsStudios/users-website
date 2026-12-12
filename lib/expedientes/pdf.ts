import "server-only"

import PDFDocument from "pdfkit"
import { toQR } from "toqr"
import type { QuoteVersion } from "./server"
import { displayDate, displayMoney, officialVerificationUrl } from "./shared"

export function makeQuotePdf(version: QuoteVersion): Promise<Buffer> {
  const url = officialVerificationUrl(version.verification_code)
  const date = new Date(version.published_at)
  const doc = new PDFDocument({
    size: "LETTER",
    margin: 54,
    info: { Title: `${version.reference} · v${version.version}`, Author: "USERS", CreationDate: date, ModDate: date },
  })

  const result = new Promise<Buffer>((resolve, reject) => {
    const chunks: Buffer[] = []
    doc.on("data", (chunk: Buffer) => chunks.push(chunk))
    doc.on("error", reject)
    doc.on("end", () => resolve(Buffer.concat(chunks)))
  })

  doc.rect(0, 0, 612, 151).fill("#121212")
  doc.font("Helvetica-Bold").fontSize(25).fillColor("#61f92a").text("USERS", 54, 39)
  doc.fontSize(17).fillColor("#ffffff").text("Cotización verificable", 54, 76)
  doc.font("Helvetica").fontSize(10).fillColor("#dddddd").text(`${version.reference}  ·  Versión ${version.version}`, 54, 105)

  const matrix = toQR(url)
  const size = Math.sqrt(matrix.length)
  const scale = 2
  const qrX = 462
  const qrY = 23
  doc.rect(qrX, qrY, (size + 8) * scale, (size + 8) * scale).fill("#ffffff")
  matrix.forEach((dark, index) => {
    if (dark) {
      doc.rect(qrX + (4 + index % size) * scale, qrY + (4 + Math.floor(index / size)) * scale, scale, scale).fill("#000000")
    }
  })

  doc.font("Helvetica-Bold").fontSize(19).fillColor("#171717").text(version.title, 54, 180, { width: 504 })
  doc.moveDown(0.55).font("Helvetica").fontSize(11).text(`Para ${version.customer}`)
  doc.text(`Vigente hasta el ${displayDate(version.valid_until)}`).moveDown()
  doc.font("Helvetica-Bold").text("Alcance")
  doc.font("Helvetica").text(version.scope, { lineGap: 3 }).moveDown()
  doc.font("Helvetica-Bold").text("Condiciones comerciales")
  doc.font("Helvetica").text(version.terms, { lineGap: 3 }).moveDown()
  doc.text(`Subtotal  ${displayMoney(version.subtotal, version.currency)}`)
  doc.text(`Impuestos  ${displayMoney(version.tax, version.currency)}`)
  doc.font("Helvetica-Bold").fontSize(14).text(`Total  ${displayMoney(version.total, version.currency)}`).moveDown()
  doc.font("Helvetica").fontSize(9).fillColor("#424242").text("Verifica el folio, la versión y la vigencia en el sitio oficial de USERS.")
  doc.fillColor("#166534").text(url, { link: url })
  doc.end()
  return result
}
