"use client"

/**
 * «Saltar al contenido» (C14).
 *
 * Cada página define su propio <main id="contenido"> (20 archivos), así que
 * no hay un lugar común donde poner tabIndex={-1}. Lo hace el skip link al
 * activarse: marca el destino con tabindex="-1" y le pasa el foco. Así el
 * foco queda en <main> (los lectores de pantalla empiezan a leer ahí) y el
 * siguiente Tab cae en el primer elemento del contenido.
 *
 * Sin JavaScript sigue siendo un enlace a #contenido, como antes. El destino
 * no muestra contorno al recibir el foco (globals.css): no es un control.
 */
export default function SkipLink() {
  return (
    <a
      href="#contenido"
      className="skip-link"
      onClick={() => {
        const destino = document.getElementById("contenido")
        if (!destino) return
        if (!destino.hasAttribute("tabindex")) destino.setAttribute("tabindex", "-1")
        destino.focus({ preventScroll: true })
      }}
    >
      Saltar al contenido
    </a>
  )
}
