"use client"

import { useRef } from "react"
import Form from "next/form"
import { trackEvent } from "@/lib/analytics/track"
import styles from "./Hero.module.css"

/**
 * La primera pregunta real del Motor, dentro del vano de la cortina.
 *
 * Funciona sin JavaScript: es un formulario GET a /analisis y el botón se ve
 * desde el primer pintado (está fuera de la cortina).
 *
 * El campo NO lleva `name` a propósito: el nombre de un negocio puede ser el
 * de una persona ("Consultorio Dra. …") y no debe viajar en la URL ni quedar
 * en analítica o bitácoras. Con JavaScript, el nombre pasa al borrador que el
 * propio Motor ya restaura desde sessionStorage, así que el Motor abre con la
 * respuesta escrita y editable. Nada sale del navegador.
 *
 * ACOPLAMIENTO CONOCIDO: la clave y la forma del borrador son las de
 * app/analisis/MotorClient.tsx (DRAFT_KEY, { step, answers }), que no las
 * exporta. El Slice 3 (Motor v2, precarga por URL) debe reemplazar esto por
 * una API explícita del Motor.
 */
const BORRADOR_MOTOR = "users-motor-v2"

interface Props {
  preguntaId: string
  pregunta: string
  placeholder?: string
  paso: string
  tipoCampo: "text" | "email" | "tel"
}

export default function HeroPregunta({ preguntaId, pregunta, placeholder, paso, tipoCampo }: Props) {
  const campo = useRef<HTMLInputElement>(null)

  const alEnviar = () => {
    // Sin preventDefault: <Form> sigue y navega a /analisis del lado del cliente.
    const valor = campo.current?.value.trim()
    if (valor) {
      try {
        const previo = JSON.parse(sessionStorage.getItem(BORRADOR_MOTOR) ?? "{}") as {
          step?: number
          answers?: Record<string, unknown>
        }
        sessionStorage.setItem(
          BORRADOR_MOTOR,
          JSON.stringify({
            step: previo.step ?? 1,
            answers: { ...(previo.answers ?? {}), [preguntaId]: valor },
          }),
        )
      } catch {
        /* sin almacenamiento: el Motor simplemente vuelve a preguntar */
      }
    }
    trackEvent("cta_analysis_clicked", { page_path: "/", surface: "home", cta: "hero_pregunta" })
  }

  return (
    <Form action="/analisis" onSubmit={alEnviar} className="w-full">
      <div className={styles.vano}>
        <div className="px-5 pt-6 pb-7 sm:px-7 sm:pt-7 sm:pb-8">
          <p className="text-sm font-semibold">{paso}</p>
          <label
            htmlFor="hero-pregunta"
            className="mt-2 block font-rotulo text-rotulo-3 font-extrabold text-balance"
          >
            {pregunta}
          </label>
          <input
            ref={campo}
            id="hero-pregunta"
            type={tipoCampo}
            placeholder={placeholder}
            autoComplete="organization"
            enterKeyHint="go"
            maxLength={80}
            className="mt-4 block h-14 w-full border-2 border-tinta bg-papel px-4 text-lg text-tinta placeholder:text-piedra focus:outline-3 focus:outline-offset-2 focus:outline-tinta"
          />
        </div>
        <div aria-hidden="true" data-cortina="" className={styles.lamina} />
      </div>

      <button
        type="submit"
        className="mt-4 flex min-h-14 w-full items-center justify-center bg-tinta px-6 text-lg font-semibold text-papel transition-colors hover:bg-monte focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-hoja"
      >
        Analizar mi negocio
      </button>
    </Form>
  )
}
