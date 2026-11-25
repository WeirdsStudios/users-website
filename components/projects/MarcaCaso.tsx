import Image from "next/image"

/**
 * Casos sin captura todavía (Framestein, PITAHAYA): la zona de imagen se
 * rellena con el color de la marca y su logo centrado con aire alrededor.
 * El nombre no se repite aquí; va en el texto de la tarjeta. Es un lugar
 * reservado: cuando lleguen las capturas o el video de la demo, el caso pasa
 * a usar su `preview` y esto deja de mostrarse.
 *
 *   · Framestein: fondo #A3C21A (el verde del logo), logo.png de 150 px
 *     mostrado a ~96 px con esquinas redondeadas (80 en móvil).
 *   · PITAHAYA: fondo #EC6295 (su rosa), logo horizontal crema (SVG, sin
 *     optimizar: next/image no procesa SVG) a 60 % del ancho, máx. 220 px.
 *
 * Compartido por la Home (CasosHome) y /proyectos (C8b).
 */
const MARCA: Record<
  string,
  { src: string; width: number; height: number; fondo: string; caja: string; sizes: string; svg?: boolean }
> = {
  framestein: {
    src: "/imgs/projects/framestein/logo.png",
    width: 150,
    height: 150,
    fondo: "bg-[#A3C21A]",
    caja: "size-20 md:size-24 rounded-[14px] overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.18)]",
    sizes: "96px",
  },
  pitahaya: {
    src: "/imgs/projects/pitahaya/logo-horizontal-cream.svg",
    width: 1352,
    height: 325,
    fondo: "bg-[#EC6295]",
    caja: "w-[60%] max-w-[220px]",
    sizes: "220px",
    svg: true,
  },
}

/** Panel decorativo (aria-hidden): ocupa todo su contenedor posicionado. */
export default function MarcaCaso({ slug }: { slug: string }) {
  const m = MARCA[slug]
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 flex items-center justify-center p-4 ${m?.fondo ?? "grid-tech bg-[#0A0A0A]"}`}
    >
      {m && (
        <span className={`block shrink-0 ${m.caja}`}>
          <Image
            src={m.src}
            alt=""
            width={m.width}
            height={m.height}
            loading="lazy"
            unoptimized={m.svg}
            sizes={m.sizes}
            className="block w-full h-auto"
          />
        </span>
      )}
    </div>
  )
}
