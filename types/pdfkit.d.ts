declare module "pdfkit" {
  export default class PDFDocument {
    constructor(options?: {
      size?: string
      margin?: number
      info?: { Title?: string; Author?: string; CreationDate?: Date; ModDate?: Date }
    })
    on(event: "data", listener: (chunk: Buffer) => void): this
    on(event: "error", listener: (error: Error) => void): this
    on(event: "end", listener: () => void): this
    font(name: string): this
    fontSize(size: number): this
    fillColor(color: string): this
    text(text: string, options?: { width?: number; lineGap?: number; link?: string }): this
    text(text: string, x: number, y: number, options?: { width?: number; link?: string }): this
    moveDown(lines?: number): this
    rect(x: number, y: number, width: number, height: number): this
    fill(color?: string): this
    end(): void
  }
}
