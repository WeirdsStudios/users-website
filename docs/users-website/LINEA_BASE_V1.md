# Línea base V1 — home de producción antes de PLAN_FOTOS_V1

> Fecha: 2026-11-23 · Rama `feat/users-fotos-v1` · Commit medido: `6848ec4` (Slice A0).
> Todo slice de [`PLAN_FOTOS_V1.md`](PLAN_FOTOS_V1.md) se compara contra estas cifras, con el **mismo método**. Regla: no empeorar LCP, INP ni CLS.

## 1. Qué se midió

`origin/main` (`1d7b54c`, el diseño de producción) más los commits que preparan la medición:

| Commit | Efecto en la home |
|---|---|
| `3174572` (de 1f75c7a) | Sin `SmoothScroll`; `scroll-behavior: smooth` solo sin reduced-motion. En móvil no se activaba, así que no cambia la medición |
| `aab7532` (de 2cd7680) | Los posters de video de `CasosHome` se piden a 800 px de distancia, no al cargar |
| resto | Solo documentación y `scripts/perf/` |

No incluye nada del rediseño descartado (`feat/editorial-homepage`): ni tokens, ni fuentes, ni Hero.

## 2. Método

El mismo de [`LINEA_BASE_RENDIMIENTO.md`](LINEA_BASE_RENDIMIENTO.md) §1, con los scripts de [`scripts/perf/`](../../scripts/perf/README.md) (Lighthouse 12.8.2 y playwright-core 1.65.1 fuera del repo).

Se usó un build de producción local con variables de Supabase **ficticias en línea**. No se creó ni se leyó ningún `.env`, y el home no consulta Supabase:

```bash
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321 \
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=local-preview \
SUPABASE_SECRET_KEY=sb_secret_dummy_local_qa \
  sh -c 'npm run build && npm run start -- -p 3117'
```

`SUPABASE_SECRET_KEY` (también ficticia) es obligatoria: sin ella el build falla al prerenderizar `/admin/cotizaciones` y `/crm/clientes`.

| Prueba | Comando | Condiciones |
|---|---|---|
| A · Lighthouse simulado | `lighthouse.sh v1-home http://localhost:3117/ 5 simulate` | Lantern: RTT 150 ms, 1.6 Mbps, CPU 4×. Mediana de 5 corridas |
| B · Lighthouse aplicado | `lighthouse.sh v1-home-dt http://localhost:3117/ 3 devtools` | Throttling real. Mediana de 3 corridas |
| C · Interacción real | `node interaccion.mjs http://localhost:3117 v1-a0 3` | 390×844 táctil, Android, 150 ms / 1.6 Mbps, CPU 4×. 3 corridas |

## 3. Resultados — home `/`

| Métrica | A · simulado | B · aplicado | C · real | Presupuesto |
|---|---|---|---|---|
| LCP | **3.09 s** (3.09–3.44) ✗ | **1.71 s** (1.71–1.72) | **0.86 s** | ≤ 2.5 s |
| FCP | 0.91 s | 1.71 s | — | — |
| CLS | **0** | 0 | **0** | ≤ 0.1 |
| TBT | 36 ms (un pico aislado de 6.5 s) | 80 ms | — | — |
| INP | — | — | **96 ms** de mediana; máx. 416 ms en una corrida | ≤ 200 ms |
| Puntaje | 94 | 99 | — | — |

**Peso de la home (transferido):**

| Recurso | KB |
|---|---|
| **Total** | **394** |
| JavaScript | 247 |
| Imágenes | 3 |
| Fuentes | 68 (DM Sans + JetBrains Mono) |
| CSS | 14 |
| HTML | 31 |

- **Elemento LCP:** el párrafo de apoyo del Hero (`<p class="text-[#9E9E9E] …">`), es decir, texto.
- **Fases del LCP (A):** TTFB 464 ms y "render delay" de 2 980 ms. Como en la línea base anterior, el retraso viene del JavaScript global (≈247 KB), no de ninguna imagen.
- **INP:** el máximo de 416 ms aparece en una sola corrida (un `click`). Las otras dos dan 96 y 88 ms. Con el ruido de ±100 ms conocido, la cifra para comparar es la mediana.

### `/analisis` (solo referencia; la medición no toca el Motor)

| LCP · C | INP · C |
|---|---|
| 1.86 s | 144 ms de mediana, máx. 216 ms. La interacción más lenta sigue siendo elegir "Servicios profesionales" |

## 4. Comparación con la línea base anterior

Contra [`LINEA_BASE_RENDIMIENTO.md`](LINEA_BASE_RENDIMIENTO.md) §2 (home de producción en `3af9622`, mismo método):

| Home móvil | Anterior (§2) | V1 | Cambio |
|---|---|---|---|
| LCP · A simulado | 3.94 s (2.89–4.56) | 3.09 s (3.09–3.44) | −0.85 s |
| LCP · B aplicado | 2.12 s | 1.71 s | −0.41 s |
| LCP · C real | 0.88–1.18 s | 0.86 s | Dentro del ruido |
| CLS | 0 | 0 | — |
| TBT · A / B | 49 / 311 ms | 36 / 80 ms | −13 / −231 ms |
| INP · C mediana | 184–192 ms | 96 ms | Dentro del ruido (±100 ms); no se atribuye |
| Peso total | 554 KB | **394 KB** | **−160 KB** |
| Imágenes / fuentes / JS | 163 / 68 / 247 KB | **3** / 68 / 247 KB | −160 KB en imágenes |
| Elemento LCP | párrafo del Hero | párrafo del Hero | igual |

- **La bajada de peso sale de `aab7532`**: los posters de `CasosHome` ya no se descargan al cargar la página (eran 160 KB antes del LCP, ver `LINEA_BASE_RENDIMIENTO.md` §7). JS, fuentes, CSS y HTML no cambian.
- La mejora del LCP simulado es coherente con eso: hay menos bytes compitiendo con el JS en la red modelada. El LCP real (C) ya era bajo y no cambia.
- **Lo que no cumple** el presupuesto es el LCP simulado (3.09 s > 2.5 s). Su causa es el JavaScript global, no la home, y queda fuera del alcance de PLAN_FOTOS_V1. En la Fase B, la foto del Hero no debe convertirse en el elemento LCP ni sumar retraso: ≤ 90 KB, con `fetchPriority="high"`.

## 5. Presupuesto para las fases siguientes

Tomando esta línea base:

- LCP · A ≤ 3.09 s, B ≤ 1.71 s y C ≤ 0.86 s, más el ruido de la medición. No aceptar una subida sostenida.
- CLS = 0. Toda imagen nueva necesita dimensiones o `aspect-ratio` reservados.
- INP · C con mediana ≤ 200 ms.
- Peso: fotos añadidas a la primera carga ≤ 120 KB, es decir, ≤ 514 KB en total en la Fase B.

## 6. Slices A1 y A1b: productos fuera de la home, del menú y de las páginas internas

Mismo método y mismos scripts que en el §2. Commits medidos:
- A1: `3ce3d35`. La home sin `ProductosUsers`, y el menú y el pie sin "Productos".
- A1b: `ca2b54b`. `/nosotros`, `/proyectos`, `/soluciones` y `/soluciones/software-a-medida` sin los CTA de ACTIIVA; la tarjeta de la 404 → Contacto; área táctil de 44 px en "Central de Ayuda".

| Home móvil | V1 (§3) | A1 | A1b | Cambio |
|---|---|---|---|---|
| LCP · A simulado | 3.09 s (3.09–3.44) | 3.09 s (3.09–3.09) | 3.09 s (3.09–3.10) | — |
| LCP · B aplicado | 1.71 s | 1.71 s | 1.70 s | — |
| LCP · C real | 0.86 s | 0.87 s | 0.87 s | Dentro del ruido |
| CLS (A, B y C) | 0 | 0 | 0 | — |
| TBT · A / B | 36 / 80 ms | 42 / 83 ms | 41 / 83 ms | Dentro del ruido |
| INP · C mediana (máx.) | 96 ms (416) | 112 ms (120) | 112 ms (112) | Dentro del ruido (±100 ms) |
| Peso total | 394 KB | 389 KB | 389 KB | −5 KB |
| HTML | 31 KB | 28 KB | 28 KB | −3 KB: la sección ya no se renderiza |
| JS / imágenes / fuentes / CSS | 247 / 3 / 68 / 14 KB | igual | igual | — |
| Elemento LCP | párrafo del Hero | igual | igual | — |

- **Sin regresión.** Quitar la sección solo reduce el HTML. Su logo de ACTIIVA ya se cargaba de forma diferida, así que el peso en imágenes no cambia.
- El máximo de 416 ms de INP en V1 era una corrida aislada. En A1 y A1b, las tres corridas quedan entre 104 y 120 ms.
- **`/analisis`** (referencia, sin cambios de código): LCP · C 1.86 s; INP · C 152–160 ms de mediana, máx. 224–232 ms. Igual que en V1.
- **`/nosotros`** (primera medición; no hay cifra anterior con este método): LCP · A 2.85 s (2.85–2.86), CLS 0, TBT 44 ms y 363 KB en total (JS 234, HTML 18). Queda como referencia para los slices siguientes.

## 7. Slice A2: casos de la home en cuadrícula compacta

Mismo método. Commit medido: `dd98998`. `CasosHome` muestra el póster como imagen fija diferida en lugar del video, sin resumen, pie de foto ni barra de navegador.

| Home móvil | A1b (§6) | A2 | Cambio |
|---|---|---|---|
| LCP · A simulado | 3.09 s (3.09–3.10) | 3.09 s (2.91–3.09) | — |
| LCP · B aplicado | 1.70 s | 1.72 s | Dentro del ruido |
| LCP · C real | 0.87 s | 0.92 s | Dentro del ruido |
| CLS (A, B y C) | 0 | 0 | — |
| TBT · A / B | 41 / 83 ms | 38 / 81 ms | — |
| INP · C mediana (máx.) | 112 ms (112) | 96 ms (152) | Dentro del ruido (±100 ms) |
| Peso total | 389 KB | 381 KB | −8 KB |
| JS | 247 KB | 239 KB | −8 KB: `LazyVideo` ya no está en la home |
| Imágenes / fuentes / CSS / HTML | 3 / 68 / 14 / 28 KB | 3 / 68 / 15 / 28 KB | — |
| Elemento LCP | párrafo del Hero | igual | — |

- **Ningún póster ni video se pide en la carga inicial.** Lo comprobé en las 5 corridas de A: en la red no hay `poster`, `_next/image`, `.webm` ni `.mp4`. Las imágenes usan `loading="lazy"`.
- **Al bajar hasta la sección**, las tres capturas optimizadas pesan unos 23 KB en móvil (384 px de ancho) y 72 KB en escritorio (828 px). Antes se pedían los tres pósters originales (162 KB) y después empezaban los videos, de varios MB.
- **Alto de la sección `#proyectos`**: 1 867 → 798 px en 390 y 879 → 761 px en 1440.
- **`/analisis`** (referencia): LCP · C 1.88 s; INP · C 144 ms de mediana y máx. 216 ms. Igual que antes.

## 8. Slice A3: "Cómo trabajamos" como flujo con conector

Mismo método. Commit medido: `0a594a1` (incluye `51c1631`, que solo cambia el orden de los casos en la home). `ComoTrabajamos` pasa a un flujo de 5 nodos con íconos SVG inline renderizados en el servidor.

| Home móvil | A2 (§7) | A3 | Cambio |
|---|---|---|---|
| LCP · A simulado | 3.09 s (2.91–3.09) | 3.09 s (3.09–3.09) | — |
| LCP · B aplicado | 1.72 s | 1.72 s | — |
| LCP · C real | 0.92 s | 0.94 s | Dentro del ruido |
| CLS (A, B y C) | 0 | 0 | — |
| TBT · A / B | 38 / 81 ms | 34 / 79 ms | — |
| INP · C mediana (máx.) | 96 ms (152) | 96 ms (112) | — |
| Peso total | 381 KB | 384 KB | +3 KB |
| HTML | 28 KB | 30 KB | +2 KB: los 5 íconos y los conectores en SVG inline |
| JS / imágenes / fuentes / CSS | 239 / 3 / 68 / 15 KB | igual | Mismos archivos JS que antes del cambio |
| Elemento LCP | párrafo del Hero | igual | — |

- **Una primera versión importaba `lucide-react`**: subía el JS a 247 KB y el total a 392 KB (+11 KB). En la versión 1.26 sus íconos son componentes de cliente y mandan su código al navegador aunque se usen desde un componente de servidor. Se sustituyeron por SVG inline con los mismos trazos.
- **Alto de `#proceso`**: 1 179 → 994 px en 390 y 922 → 601 px en 1440 (624 px en 1024).
- **`/nosotros`** usa el mismo componente: LCP · A 2.84 s, CLS 0 y 357 KB en total (JS 226, HTML 19), frente a los 363 KB del §6.
- **`/analisis`** (referencia): LCP · C 1.88 s; INP · C 136 ms de mediana y máx. 208 ms.

## 9. Slice A4: postventa como línea de tiempo de tres servicios

Mismo método. Commit medido: `8f6e969`. `CentroAtencion` pasa a una línea de tiempo que arranca en el lanzamiento y de la que salen tres caminos paralelos: Centro de Atención, Planes de seguimiento y Cambios y evolución. Los íconos son SVG inline renderizados en el servidor.

| Home móvil | A3 (§8) | A4 | Cambio |
|---|---|---|---|
| LCP · A simulado | 3.09 s (3.09–3.09) | 3.09 s (3.09–3.09) | — |
| LCP · B aplicado | 1.72 s | 1.71 s | — |
| LCP · C real | 0.94 s | 0.92 s | Dentro del ruido |
| CLS (A, B y C) | 0 | 0 | — |
| TBT · A / B | 34 / 79 ms | 34 / 80 ms | — |
| INP · C mediana (máx.) | 96 ms (112) | 96 ms (112) | — |
| Peso total | 384 KB | 386 KB | +2 KB |
| HTML | 30 KB | 31 KB | +1 KB: riel, íconos y el "para quién" de cada plan |
| JS / imágenes / fuentes / CSS | 239 / 3 / 68 / 15 KB | igual | Mismos archivos JS que antes del cambio |
| Elemento LCP | párrafo del Hero | igual | — |

- **Alto de `#soporte`**: 1 377 → 1 431 px en 390 y 777 → 862 px en 1440.
  - Lo que se gana en claridad cuesta algo de altura: la fila del riel, la etiqueta de cuándo aplica y el «para quién» de cada plan.
  - Una primera versión medía 1 630 px en móvil. Para bajarla, en móvil se quitaron la columna de nodos (el ícono pasó a la tarjeta) y la frase «Mantén tu proyecto acompañado».
- **Precios sin cambios**: el HTML sigue mostrando $399 y Desde $1,290 MXN/mes, leídos de `siteConfig`.
- **`/analisis`** (referencia): LCP · C 1.86 s; INP · C 136 ms de mediana y máx. 200 ms.

## 10. Slice A5: sección del Motor de Análisis

Mismo método. Commit medido: `bff7a00`. `MotorCTA` pasa a tener un titular verificable, una línea de apoyo, tres puntos y el CTA, sin la captura vieja del Motor.

| Home móvil | A4 (§9) | A5 | Cambio |
|---|---|---|---|
| LCP · A simulado | 3.09 s (3.09–3.09) | 3.09 s (2.92–3.10) | — |
| LCP · B aplicado | 1.71 s | 1.71 s | — |
| LCP · C real | 0.92 s | 0.94 s | Dentro del ruido |
| CLS (A, B y C) | 0 | 0 | — |
| TBT · A / B | 34 / 80 ms | 35 / 76 ms | — |
| INP · C mediana (máx.) | 96 ms (112) | 96 ms (96) | Sin empeorar |
| Peso total | 386 KB | 385 KB | −1 KB |
| JS / imágenes / fuentes / CSS / HTML | 239 / 3 / 68 / 15 / 31 KB | igual | Mismos archivos JS |
| Elemento LCP | párrafo del Hero | igual | — |

- **Texto de `#analisis`**: de 112 a 64 palabras.
- **Alto de la sección**: 1 024 → 531 px en 390 y 790 → 431 px en 1440.
- **La captura `motor-analisis.webp` ya no se pide** al bajar hasta la sección. Ya era diferida, así que no cambia el peso inicial. Al bajar se ahorran unos 60–90 KB, según el ancho.
- **`/analisis`** (referencia, sin cambios de código): LCP · C 1.86 s; INP · C 144 ms de mediana y máx. 208 ms.

## 11. Slice B1: foto de ambiente en el Hero

Mismo método. Commit medido: `2a48d01`. El Hero agrega detrás la foto `hero-negocio-local`, oscurecida con un overlay CSS. El resto del Hero no cambia.

| Home móvil | A5 (§10) | B1 | Cambio |
|---|---|---|---|
| LCP · A simulado | 3.09 s (2.92–3.10) | 3.09 s (3.09–3.10) | +3 ms, dentro del ruido |
| LCP · B aplicado | 1.71 s | 1.71 s | — |
| LCP · C real | 0.94 s | 0.92–0.97 s (4 corridas) | Dentro de +0.2 s |
| CLS (A, B y C) | 0 | 0 | — |
| TBT · A / B | 35 / 76 ms | 28 / 79 ms | — |
| INP · C mediana (máx.) | 96 ms (96) | 96–112 ms (112) | Ver nota |
| Peso total | 385 KB | 407 KB | +22 KB |
| JS / imágenes / fuentes / CSS / HTML | 239 / 3 / 68 / 15 / 31 KB | 239 / 23 / 68 / 15 / 31 KB | Mismos archivos JS |
| Elemento LCP | párrafo del Hero | igual | — |

- **La foto que se sirve**: 21 KB en 750 px, 23 KB en 828 px y 26 KB en escritorio. El archivo del repo es de 960 px, con desenfoque leve y WebP 60 (25 KB).
- **Intentos que no pasaron el presupuesto**:
  - Con el original de 1280 px y `fetchPriority="high"`: +62 KB en móvil, 111 KB en escritorio y LCP · A de 3.34 s.
  - Con la versión ligera y prioridad alta: LCP · A de 3.31 s.
  - Sin prioridad: 3.17 s.
  - Se quedó `fetchPriority="low"` con `loading="eager"`.
- **INP**: el peor caso es abrir el menú móvil. Dio 112 ms en 3 de 4 corridas, contra 96 ms en A5 (en A4 el máximo ya había sido 112). Pasar la foto a su propia capa (`transform-gpu`) no lo cambió de forma medible y se quitó. Sigue en "bueno" (< 200 ms).
- **Contraste contra el fondo real** (píxel más claro detrás de cada línea): peor caso de 4.99:1 (insignia `#8A8A8A`, 390) y de 6.4:1 en el párrafo `#9E9E9E`. En A5 eran 5.26:1 y 6.76:1.

## 12. Slice B1b: la foto del Hero se nota, y la frase central

Mismo método. Commit medido: `f54c5c1`, sobre `b8c4874` (foto y overlay) y `6515737` (párrafo «Creamos sitios web que ayudan a vender más y operar mejor.»).

| Home móvil | B1 (§11) | B1b | Cambio |
|---|---|---|---|
| LCP · A simulado | 3.09 s | 3.09 s (2.84–3.10) | Tope 3.15 s |
| LCP · B aplicado | 1.71 s | 1.70 s | — |
| LCP · C real | 0.92–0.97 s | 0.92–0.93 s | — |
| CLS (A, B y C) | 0 | 0 | — |
| TBT · A / B | 28 / 79 ms | 41 / 82 ms | — |
| INP · C mediana (máx.) | 96–112 ms (112) | 112 ms (112) | Misma banda; peor caso: abrir el menú |
| Peso total | 407 KB | 407 KB | +22 KB sobre A5 (tope +80) |
| Imágenes | 23 KB | 23 KB | La foto móvil pesa 19.9 KB |
| Elemento LCP | párrafo del Hero | `<h1>` | El párrafo nuevo es más corto |

**Foto servida por tamaño** (optimizador de Next, q75):

| Pantalla | Archivo | Peso |
|---|---|---|
| < 640 | `hero-artesanias-movil.webp` (250 px) | 19.9 KB |
| 640–1023 | `hero-artesanias-tablet.webp` (550 px) | 49.7 KB |
| ≥ 1024 | `hero-artesanias-escritorio.webp` (840 px, con reflejo) | 42.6 KB |

**Contraste AA**, contra el píxel más claro real detrás de cada línea. Es el peor caso por grupo; el menú solo se ve en ≥ 1024.

| Ancho | Insignia | Titular | Párrafo | Botones | Precio | StackVisual | Menú | Peor |
|---|---|---|---|---|---|---|---|---|
| 1440 | 5.23 | 12.49 | 6.79 | 15.24 | 4.81 | 5.40 | 7.28 | **4.81** |
| 1024 | 4.99 | 11.53 | 6.74 | 15.24 | 5.01 | 5.41 | 7.91 | **4.99** |
| 768 | 5.11 | 11.91 | 6.21 | 15.24 | 5.49 | 5.50 | — | **5.11** |
| 390 | 4.90 | 12.17 | 6.34 | 15.24 | 5.02 | 5.63 | — | **4.90** |
| 360 | 4.93 | 11.36 | 6.48 | 15.24 | 5.02 | 5.63 | — | **4.93** |

- **Menú móvil abierto** (390 y 360): es un panel blanco sin foto detrás; su peor contraste es 5.33 («Central de Ayuda»).
- **Sin scroll horizontal** en ninguno de los cinco anchos.
- **LCP simulado y peso de la foto móvil.** Con la foto móvil de 330 px (~30 KB) el LCP · A daba 3.17 s.
  - Se descartó, midiendo, que la causa fuera el párrafo nuevo, el halo con sombra o los srcSet en el HTML.
  - A partir de ~21 KB de foto, el LCP · A salta de 3.09 a 3.17 s.
  - Se redujo el recorte móvil a 250 px (WebP 55).

## 13. Slice B1c: la laptop con los módulos como foto del Hero

Mismo método, una sola tanda de medición. Commit medido: `a244b5a` (más `5300e6d`, que habilita calidad 60 en el optimizador). Topes de B1c: LCP · A ≤ 3.3 s; LCP · C ≤ A5 + 0.3 s; peso ≤ A5 + 120 KB.

| Home móvil | A5 (§10) | B1c | Tope |
|---|---|---|---|
| LCP · A simulado | 3.09 s | 3.16 s (3.10–3.16) | 3.3 s ✔ |
| LCP · B aplicado | 1.71 s | 3.49 s | — |
| LCP · C real | 0.94 s | 2.22 s (2.22–2.23) | 1.24 s ✘ |
| CLS (A, B y C) | 0 | 0 | 0 ✔ |
| TBT · A / B | — | 14 / 16 ms | — |
| INP · C mediana (máx.) | 96 ms (96) | 64 ms (88) | — |
| Peso total | 385 KB | 436 KB | 505 KB ✔ |
| Imágenes | — | 56 KB | — |
| Elemento LCP | párrafo del Hero | la foto (`<img>`, fetchPriority low) | — |

- **Por qué sube el LCP real.** La foto pasó a ser el elemento más grande del primer viewport y, con `fetchPriority="low"` (como se pidió), se descarga después de lo crítico. El texto sigue pintándose igual de pronto; lo que llega más tarde es la foto.
- **JS:** mismo peso (239 KB). Cambian los hashes de los chunks porque `StackVisual` salió de la home.

**Foto servida** (calidad 60, `sizes="(min-width: 1280px) 75vw, 100vw"`):

| Caso | Ancho pedido | Peso |
|---|---|---|
| Móvil de Lighthouse (412 px, DPR 1.75) | 750 | 53.9 KB |
| Móvil 390 px, DPR 2 | 828 | 62.5 KB |
| Móvil DPR 3 | 1200 | 102 KB |
| Escritorio 1440, DPR 1 | 1080 | 91.8 KB |
| Tablet 768, DPR 2 / escritorio DPR 2 | 1536 (original) | 167 KB |

**Contraste AA**, contra el píxel más claro real detrás de cada línea (peor caso por grupo; el menú horizontal solo existe en ≥ 1024):

| Ancho | Layout | Insignia | Titular | Párrafo | Botones | Precio | Menú | Peor |
|---|---|---|---|---|---|---|---|---|
| 1440 | foto de fondo | 5.08 | 11.98 | 6.14 | 15.24 | 4.70 | 6.16 | **4.70** |
| 1024 | apilado | 5.49 | 13.18 | 7.16 | 15.24 | 5.65 | 17.77 | **5.49** |
| 768 | apilado | 5.46 | 13.39 | 6.99 | 15.24 | 5.62 | — | **5.46** |
| 390 | apilado | 5.42 | 13.39 | 7.17 | 15.24 | 5.73 | — | **5.42** |
| 360 | apilado | 5.42 | 13.41 | 7.11 | 15.24 | 5.73 | — | **5.42** |

- **Menú móvil abierto** (390 y 360): su peor contraste es 5.33.
- **Sin scroll horizontal** en ningún ancho.

## 14. Slice B1d: texto nuevo y foto del Hero en calidad alta

Mismo método, una sola tanda de medición.
- **Commits medidos:** `adca8b7` (texto) y `ed688ca` (foto).
- **Foto:** fuente original sin recomprimir, servida en AVIF a calidad 85 (WebP de respaldo), sin estirar en escritorio y con `fetchPriority="high"`.
- **Topes de B1d:**
  - LCP · A ≤ 3.3 s;
  - LCP · C ≤ 1.3 s;
  - peso ≤ A5 + 180 KB.

| Home móvil | A5 (§10) | B1c (§13) | B1d | Tope |
|---|---|---|---|---|
| LCP · A simulado | 3.09 s | 3.16 s | 3.39 s (3.32–3.39) | 3.3 s ✘ |
| LCP · B aplicado | 1.71 s | 3.49 s | 1.96 s | — |
| LCP · C real | 0.94 s | 2.22 s | 1.50 s (1.49–1.50) | 1.3 s ✘ |
| CLS (A, B y C) | 0 | 0 | 0 | 0 ✔ |
| TBT · A / B | — | 14 / 16 ms | 35 / 77 ms | — |
| INP · C mediana (máx.) | 96 ms (96) | 64 ms (88) | 112 ms (112) | — |
| Peso total | 385 KB | 436 KB | 424 KB | 565 KB ✔ |
| Imágenes | — | 56 KB | 44 KB | — |
| Elemento LCP | párrafo | la foto | la foto | — |

**Foto servida** (calidad 85; el ancho real de la fuente es 1536 px):

| Caso | Ancho | AVIF | WebP (respaldo) |
|---|---|---|---|
| Móvil 390, DPR 1 | 640 | 31.8 KB | 77.3 KB |
| Móvil de Lighthouse (412, DPR 1.75) | 750 | 41.7 KB | 98.9 KB |
| Móvil 390, DPR 2 | 828 | 49.2 KB | 116.5 KB |
| Escritorio 1440, DPR 1 y 2 | 1536 | 137.6 KB | 318.2 KB |

- **Comparación de formatos.** En un recorte al 100 % de la laptop, WebP 80 y AVIF 85 se ven iguales. A 1536 px, WebP 80 pesa 240 KB y AVIF 85, 135 KB.
- **AVIF para todo el sitio.** `formats` de Next es global, así que también las demás imágenes se sirven en AVIF.

**Contraste AA**, contra el píxel más claro real detrás de cada línea (peor caso por grupo):

| Ancho | Insignia | Titular | Párrafo | Botones | Precio | Menú | Peor |
|---|---|---|---|---|---|---|---|
| 1440 | 5.02 | 12.11 | 6.28 | 15.24 | 4.80 | 5.83 | **4.80** |
| 1024 | 5.49 | 13.18 | 7.20 | 15.24 | 5.65 | 17.77 | **5.49** |
| 768 | 5.46 | 13.30 | 6.99 | 15.24 | 5.62 | — | **5.46** |
| 390 | 5.42 | 13.48 | 7.21 | 15.24 | 5.73 | — | **5.42** |
| 360 | 5.42 | 13.39 | 7.11 | 15.24 | 5.73 | — | **5.42** |

- **Menú móvil abierto:** su peor contraste es 5.33.
- **Sin scroll horizontal** en ningún ancho.

## 15. Slice B1e: foto arriba del texto en móvil y tablet

Mismo método, una sola tanda de medición. Commit medido: `57d6e8c`.
- **Topes nuevos** (decididos al aprobar B1d): LCP · A ≤ 3.5 s y LCP · C ≤ 1.6 s.
- **Escritorio** (≥ 1280): sin cambios.

| Home móvil | A5 (§10) | B1d (§14) | B1e | Tope |
|---|---|---|---|---|
| LCP · A simulado | 3.09 s | 3.39 s | 3.24 s (3.16–3.24) | 3.5 s ✔ |
| LCP · B aplicado | 1.71 s | 1.96 s | 1.90 s | — |
| LCP · C real | 0.94 s | 1.50 s | 1.30 s (1.30–1.30) | 1.6 s ✔ |
| CLS (A, B y C) | 0 | 0 | 0 | 0 ✔ |
| TBT · A / B | — | 35 / 77 ms | 15 / 17 ms | — |
| INP · C mediana (máx.) | 96 ms (96) | 112 ms (112) | 64–80 ms (80) | — |
| Peso total | 385 KB | 424 KB | 418 KB | 565 KB ✔ |
| Imágenes | — | 44 KB | 37 KB | — |
| Elemento LCP | párrafo | la foto | la foto | — |

**Foto servida** (AVIF):

| Caso | Ancho · calidad | Peso |
|---|---|---|
| Móvil DPR 1 (< 640 px) | 640 · 75 | 26.4 KB |
| Móvil DPR ≥ 1.75 (tope de 750 px) | 750 · 75 | 34.8 KB |
| Tablet 1024, DPR 1 | 1080 · 85 | 74.1 KB |
| Tablet 768 con DPR 2, y escritorio | 1536 · 85 | 137.6 KB |

**Contraste AA**, contra el píxel más claro real (peor caso por grupo):

| Ancho | Insignia | Titular | Párrafo | Botones | Precio | Menú | Peor |
|---|---|---|---|---|---|---|---|
| 1440 | 5.02 | 12.11 | 6.28 | 15.24 | 4.80 | 5.83 | **4.80** |
| 1024 | 5.73 | 14.37 | 7.39 | 15.24 | 5.73 | 17.77 | **5.73** |
| 768 | 5.73 | 14.37 | 7.39 | 15.24 | 5.73 | — | **5.73** |
| 390 | 5.68 | 14.37 | 7.39 | 15.24 | 5.73 | — | **5.68** |
| 360 | 5.59 | 14.31 | 7.39 | 15.24 | 5.73 | — | **5.59** |

- **Texto sobre negro.** En el layout apilado, el logo, el menú hamburguesa y todo el texto quedan sobre negro: la foto empieza bajo el header.
- **Menú móvil abierto:** su peor contraste es 5.33.
- **Sin scroll horizontal** en ningún ancho.
- **AVIF en el resto del sitio.** Las imágenes que pasan por el optimizador son los posters de Casos (Greek Gym, Las Frescas, Llevelin) y las miniaturas del blog.
  - En un recorte al 100 % no se distinguen de WebP, y pesan entre 15 y 45 % menos.
  - Los posters de Greek Gym y Las Frescas tienen 1.4–1.8 dB menos de PSNR que en WebP, sin diferencia visible.
  - Los logos son SVG y no pasan por el optimizador.

## 16. Slice B2: imágenes en las tarjetas de Capas y Niveles

Mismo método, una sola tanda de medición, sobre el commit de B2.
- **Decisión** (al revisar B2): se acepta el peso.
  - Nuevos topes: peso total ≤ +100 KB frente a B1e y LCP real ≤ 1.6 s. Se acepta el LCP simulado de 3.54 s.
  - Se probó `fetchPriority="low"` en las 6 fotos, sin JS. El LCP simulado quedó en 3.54 s (3.52–3.54), sin mejora, y se retiró.
- **Qué cambia:** una imagen decorativa (alt="") arriba de cada tarjeta de `#como-funciona` (Capas) y de `#niveles` (Niveles).
  - Va a sangre, en 16:9 y con `next/image` lazy.
  - En móvil, como máximo 160 px de alto. En Niveles, con una sola columna (640–1023 px), como máximo 208 px y con encuadre al 20 % para no cortar caras.
- **Imágenes:** stock con licencia, copiadas tal cual.
  - El usuario aprobó usarlas aunque muestran caras y marcas (Nike, iMin, la tienda del editor).

| Home móvil | B1e (§15) | B2 | Tope del slice |
|---|---|---|---|
| LCP · A simulado | 3.24 s | 3.54 s (3.54–3.54) | aceptado |
| LCP · B aplicado | 1.90 s | 1.87 s | — |
| LCP · C real | 1.30 s | 1.19–1.30 s | 1.6 s ✔ |
| CLS (A, B y C) | 0 | 0 | 0 ✔ |
| TBT · A / B | 15 / 17 ms | 15 / 18 ms | — |
| INP · C mediana (máx.) | 64–80 ms (80) | 56–80 ms (80) | — |
| Peso total · A | 418 KB | 508 KB (+90) | B1e + 100 KB ✔ |
| Peso total · B | 418 KB | 492 KB (+74) | B1e + 100 KB ✔ |
| Imágenes · A | 37 KB | 125 KB | — |

**Por qué sube la carga inicial.** El lazy nativo de Chrome no espera al viewport: se adelanta unos 1250 px en 4G y unos 2500 px en conexiones lentas.
- En Lighthouse (412 px, DPR 1.75) se descargan 5 de las 6 imágenes a los 65 ms, junto con la foto del Hero. Son 88 KB y retrasan el LCP simulado 0.3 s.
- `content-visibility:auto` no ayuda: Chrome considera relevante el contenido a ~1100 px o más del viewport.
- Evitarlo exige JS (un IntersectionObserver), y se decidió no usarlo.

**Peso servido por imagen** (AVIF, q75):

| Caso | Ancho | Rango |
|---|---|---|
| Móvil 390, DPR 1 | 640 | 7.6–15.5 KB |
| Móvil 390, DPR 2 | 828 | 10.8–22.4 KB (tope 25 ✔) |
| Escritorio 1440, DPR 1 | 640 | 7.6–15.5 KB |
| Escritorio 1440, DPR 2 | 828 | 10.8–22.4 KB (tope 45 ✔) |
| Tablet 768, DPR 2 (Niveles, una columna) | 1200 | 16.7–39.9 KB |

**Bajando hasta las dos secciones:**
- Móvil 390, DPR 2: 91.9 KB de imágenes en la carga inicial (Hero y 3 de Capas) y 50 KB más al bajar (Niveles).
- Escritorio 1440, DPR 2: las 6 imágenes bajan en la carga inicial (109 KB) y al bajar solo entran los posters de Casos (47.5 KB, igual que en B1e).

**Layout:**
- En 390, Capas pasa de 1284 a 1764 px de alto y Niveles de 2504 a 2984 px.
- En 1440 hay 3 columnas, con imágenes de 404 × 227 px.
- No hay scroll horizontal en 390, 768 ni 1440.

## 17. Slice B3: «Quién responde por tu proyecto» con la ilustración de Haza

Una sola tanda de medición. Commits medidos: `779ecd6` y `0f4533e`.

**Qué cambia en `components/sections/Equipo.tsx`** (solo la home):
- El avatar «HM» se sustituye por `quien-responde-haza.webp`, un collage generado con IA de 1536×1024, sin recorte. Debajo lleva el pie visible «Imágenes generadas con IA» y el alt es «Ilustración de Haza Munguía, fundador de USERS, trabajando con negocios».
- Se agrega la línea «Trabajo con colaboradores especialistas en diseño, mercadotecnia y desarrollo, según lo que necesite tu proyecto.»
- El titular, el párrafo y el CTA no cambian.
- En móvil y tablet, la foto va primero, a todo el ancho. En escritorio, el texto queda a la izquierda y la foto con la tarjeta a la derecha.

**Marcas en la imagen:**
- USERS (en una pantalla), «ACTIVA» (una app en pantalla), Greek Gym, «Mi Chulita · Salsas artesanales», la manzana de Apple y un soporte de POS tipo Square.
- Mi Chulita figuraba en `REDESIGN_BRIEF.md` como «No usar sin nueva autorización». El usuario la autorizó para esta imagen al aprobar el plan de B3.

**`/nosotros`** no usa este componente: tiene un bloque propio y no se tocó. Contiene «USERS trabaja hoy con esta estructura. Cuando crezca, lo diremos aquí», que queda pendiente de revisar junto a la línea de colaboradores.

| Home móvil | B2 (§16) | B3 | Tope |
|---|---|---|---|
| LCP · A simulado | 3.54 s | 3.54 s (3.54–3.54) | aceptado en B2 |
| LCP · B aplicado | 1.87 s | 1.86 s | — |
| LCP · C real | 1.19–1.30 s | 1.30–1.31 s | 1.6 s ✔ |
| CLS (A, B y C) | 0 | 0 | 0 ✔ |
| TBT · A / B | 15 / 18 ms | 15 / 18 ms | — |
| INP · C (máx.) | 80 ms | 80 ms | — |
| Peso total · A / B | 508 / 492 KB | 509 / 493 KB (+1 KB de HTML) | B2 + 5 KB ✔ |

La foto no entra en la carga inicial en ningún ancho, porque la sección está muy abajo.

**Peso servido de la foto** (AVIF, q75, al bajar):

| Caso | Ancho | Peso | Tope |
|---|---|---|---|
| Móvil 390, DPR 1 | 640 | 19.2 KB | 50 KB ✔ |
| Móvil 390, DPR 2 | 828 | 27.3 KB | 50 KB ✔ |
| Escritorio 1440, DPR 1 | 640 | 19.2 KB | 90 KB ✔ |
| Escritorio 1440, DPR 2 | 1080 | 39.3 KB | 90 KB ✔ |
| Tablet 768, DPR 2 | 1536 | 66.2 KB | — |

**Accesibilidad:**
- El pie (#B0B0B0 sobre #0A0A0A, 11 px) tiene un contraste de 9.13:1.
- El enlace de la tarjeta muestra un foco visible con teclado: contorno sólido de 2 px en #4cfc0f.
- La sección no tiene animaciones.
- No hay scroll horizontal en 390, 768 ni 1440.

## 18. Slice B4: cierre «¿Empezamos?» con círculos flotantes y el slogan

Una sola tanda de medición. Commits medidos: `1881eb5` y `b40629d`.

**Qué cambia:**
- `components/sections/FinalCTA.tsx` lleva círculos decorativos con fotos de negocios (`alt=""` y `aria-hidden`), sin pisar el texto ni los botones.
- Se agrega el slogan «Siempre contigo, siempre creciendo.» al final de la sección y como línea corta en el pie, bajo la descripción de marca.
- El titular, el texto, los CTAs y la línea de contacto no cambian.

**Círculos:**
- Entran 9 de 10. `circulo-06` queda fuera porque es una imagen de IA con una persona.
- Por debajo de 1280 px van 5 círculos de 60 a 80 px, en dos franjas: una sobre el titular y otra bajo el slogan.
- Desde 1280 px van los 9, de 64 a 140 px, en la franja libre a la derecha del bloque.
- La flotación es solo CSS (`@keyframes flotar`, `translateY` de 8 px, de 8 a 14 s por círculo) y no usa `will-change`.
- Con `prefers-reduced-motion` no hay animación: verificado, `animationName` queda en `none`.

**Peso y red** (AVIF, lazy, DPR 2):

| Ancho | Círculos pedidos | Peso por círculo | Total | En la carga inicial |
|---|---|---|---|---|
| 390 / 768 / 1024 | 5 (los 4 ocultos no se piden) | 1.5–4.4 KB | 16.0 KB | 0 |
| 1440 | 9 | 1.3–6.9 KB | 36.5 KB | 0 |

Tope: 12 KB por círculo ✔.

**Separación del texto:** ningún círculo pisa texto ni botones en 390, 1024 ni 1440. La separación mínima, ya contando los 8 px de flotación, es de 14 px en 390 y de 32 px en 1440. Como el texto sigue sobre negro liso, su contraste no cambia; el slogan, #4cfc0f sobre #0A0A0A, mide unos 15:1. No hay scroll horizontal (`overflow-x: clip`).

| Home móvil | B3 (§17) | B4 | Tope |
|---|---|---|---|
| LCP · A simulado | 3.54 s | 3.54 s (3.54–3.54) | aceptado en B2 |
| LCP · B aplicado | 1.86 s | 1.84 s | — |
| LCP · C real | 1.30–1.31 s | 1.29–1.32 s | 1.6 s ✔ |
| CLS (A, B y C) | 0 | 0 | 0 ✔ |
| TBT · A / B | 15 / 18 ms | 15 / 20 ms | — |
| INP · C (máx.) | 80 ms | 72 ms | — |
| Peso total · A / B | 509 / 493 KB | 512 / 496 KB (+3 KB de HTML) | B3 + 5 KB ✔ |

**Ajustes de B3 incluidos en este turno:**
- `c6fdcea`: el enlace de la tarjeta de Haza cabe en una línea en 390. En 360 baja a dos líneas, pero la flecha sigue pegada a la última palabra.
- `a31a6b4`: `/nosotros` suma la línea de colaboradores y conserva «USERS trabaja hoy con esta estructura…», por decisión del usuario.

## 19. Slice B5: calidad de imágenes

Una sola tanda de medición. Commits medidos: `22b740b`, `7d04eb1` y `f4b48ab`.

**Qué cambia:**
- **Fuentes nuevas.** Las fuentes de tarjetas, servicios, «Quién responde» y círculos se sustituyen, con los mismos nombres, por las de `_staging/users-fotos-hq/`. Son copias byte a byte.
  - Tarjetas y servicios: 1600 px (antes 1200).
  - «Quién responde»: 1536 px.
  - Círculos: 1000 px (antes 640); `circulo-09` mide 800 px y es vertical.
  - Las proporciones no cambian, así que `width`/`height` siguen valiendo y CLS sigue en 0.
  - `circulo-06` sigue fuera y el Hero no se toca.
- **`quality={85}`** en esas cuatro familias. 85 ya estaba admitida en `images.qualities`, así que no se agrega nada; el formato sigue siendo AVIF.
- **`sizes` de los círculos.** `object-cover` pinta la foto a diámetro × proporción (3:2 → 1.5), y `sizes` ahora declara ese ancho pintado. Antes declaraba el diámetro: un círculo de 140 px recibía 384 px en DPR 2 para 420 pintados.
- **`sizes` de los pósters de casos** (`CasosHome.tsx`). En móvil la caja es estrecha y alta y el póster se pinta a unos 86vw, pero `sizes` pedía 40vw: en DPR 2 llegaban 384 px para 664 necesarios. Ahora es `(min-width: 1280px) 440px, (min-width: 768px) 36vw, 90vw`. Su calidad no cambia (75).

**Auditoría de las imágenes de la home** (después de B5):
- **Mostrado:** caja en px CSS. Entre paréntesis va el ancho pintado cuando `object-cover` lo agranda.
- **Servido:** px reales que llegan, es decir, el `w` pedido limitado al original.
- **✗:** el ancho servido queda por debajo de mostrado × DPR.

| Imagen | Mostrado 390 (pintado) | Servido 390 · DPR 1/2/3 | Mostrado 1440 (pintado) | Servido 1440 · DPR 1/2/3 | KB DPR 2 · 390/1440 | ≥ mostrado × DPR |
|---|---|---|---|---|---|---|
| imagotipo_user_black.svg | 38×28 (SVG) | vector / vector / vector | 43×32 (SVG) | vector / vector / vector | 4.3 / 4.3 | ✔ |
| hero-laptop-original | 390×260 | 640 / 750 / 750 | 1296×820 | 1536 / 1536 / 1536 | 34 / 134.4 | ✗ 390·DPR2, 390·DPR3, 1440·DPR2, 1440·DPR3 |
| card-presencia | 348×160 | 640 / 828 / 1200 | 404×227 | 640 / 828 / 1600 | 17.9 / 17.9 | ✔ |
| card-funcion | 348×160 | 640 / 828 / 1200 | 404×227 | 640 / 828 / 1600 | 27.2 / 27.2 | ✔ |
| card-control | 348×160 | 640 / 828 / 1200 | 404×227 | 640 / 828 / 1600 | 26 / 26 | ✔ |
| servicio-web-activa | 348×160 | 640 / 828 / 1200 | 404×227 (418) | 640 / 828 / 1600 | 28 / 28 | ✗ 1440·DPR2 |
| servicio-plataforma | 348×160 | 640 / 828 / 1200 | 404×227 | 640 / 828 / 1600 | 20.7 / 20.7 | ✔ |
| servicio-app-a-medida | 348×160 | 640 / 828 / 1200 | 404×227 | 640 / 828 / 1600 | 12.5 / 12.5 | ✔ |
| greekgym-poster | 131×187 (332) | 384 / 750 / 960 | 387×241 (429) | 640 / 960 / 960 | 14.4 / 25.1 | ✗ 390·DPR3, 1440·DPR3 |
| lasfrescas-poster | 131×151 (268) | 384 / 750 / 960 | 387×241 (429) | 640 / 960 / 960 | 11.5 / 20.7 | ✗ 1440·DPR3 |
| preview-poster | 131×169 (268) | 384 / 750 / 960 | 387×241 | 640 / 960 / 960 | 15.7 / 23.8 | ✗ 1440·DPR3 |
| quien-responde-haza | 390×260 | 640 / 828 / 1200 | 474×317 | 640 / 1080 / 1536 | 32 / 46 | ✔ |
| circulo-04 | 72×72 (110) | 128 / 256 / 384 | 140×140 (209) | 256 / 640 / 640 | 5.1 / 16.2 | ✔ |
| circulo-07 | 80×80 (121) | 128 / 256 / 384 | 112×112 (168) | 256 / 384 / 640 | 4.9 / 8.3 | ✔ |
| circulo-01 | 60×60 (91) | 96 / 256 / 384 | 96×96 (144) | 256 / 384 / 640 | 5 / 9.1 | ✔ |
| circulo-05 | 64×64 (96) | 96 / 256 / 384 | 80×80 (121) | 128 / 256 / 384 | 4.4 / 4.4 | ✔ |
| circulo-03 | 76×76 (116) | 128 / 256 / 384 | 120×120 (180) | 256 / 384 / 640 | 5.1 / 8.3 | ✔ |
| imagotipo_user.svg | 43×32 (SVG) | vector / vector / vector | 43×32 (SVG) | vector / vector / vector | 4.2 / 4.2 | ✔ |
| circulo-02 | — | — | 72×72 (102) | 128 / 256 / 384 | — / 4.9 | ✔ |
| circulo-08 | — | — | 64×64 (96) | 96 / 256 / 384 | — / 3.2 | ✔ |
| circulo-09 | — | — | 88×88 | 96 / 256 / 384 | — / 6.4 | ✔ |
| circulo-10 | — | — | 104×104 (156) | 256 / 384 / 640 | — / 4.3 | ✔ |

**Favicons:**
- `favicon.svg` es vectorial y pesa 0.6 KB.
- `favicon.ico` y `apple-icon` no los pide la página.

**Lectura de la auditoría.** Con el criterio del slice (en DPR 2 y 3, servido ≥ 2× lo pintado) cumplen todas las imágenes salvo el Hero:
- **`servicio-web-activa` en 1440 · DPR 2:** recibe 828 de 830 px, el 99.8 %; no se nota.
- **Pósters en DPR 3:** quedan limitados por su original de 960 px, pero cumplen ≥ 2×.
- **Hero (sin tocar, por instrucción):** en 1440 · DPR 2 recibe 1536 px para 2592; está limitado por el original de 1536 px y es la única que puede verse blanda en pantallas retina de escritorio. En 390 · DPR 2 recibe 750 para 780 (96 %). Necesitaría un original más grande; queda fuera de B5.

**Antes y después** (DPR 2; el «antes» con quality 75 y fuentes de 640/1200 px):

| | Antes | Después | Tope |
|---|---|---|---|
| Círculo de 140 px (1440) | 384 px · 6.9 KB | 640 px · 16.2 KB | ≤ 25 KB ✔ |
| Círculos de 390 | 128–256 px · 1.5–4.4 KB | 256 px · 4.4–5.1 KB | ≤ 25 KB ✔ |
| Tarjetas y servicios | 828 px · 10.8–22.4 KB | 828 px · 12.5–28.0 KB | ≤ 60 KB ✔ |
| «Quién responde» (1440) | 1080 px · 39.3 KB | 1080 px · 46.0 KB | ≤ 110 KB ✔ |
| Pósters (390) | 384 px · 4.6–6.5 KB | 750 px · 11.5–15.7 KB | — |

**Medición** (home móvil):

| | B4 (§18) | B5 | Tope |
|---|---|---|---|
| Peso total · A / B | 512 / 496 KB | 531 / 512 KB (+19 / +16 KB) | B4 + 5 KB ✗ |
| Imágenes en la carga · A | 122.6 KB | 141.6 KB | — |
| LCP · A simulado | 3.54 s | 3.62 s (3.25–3.63) | ver nota |
| LCP · B aplicado | 1.84 s | 1.90 s | — |
| LCP · C real | 1.29–1.32 s | 1.18–1.20 s | 1.6 s ✔ |
| CLS (A, B y C) | 0 | 0 | 0 ✔ |
| TBT · A / B | 15 / 20 ms | 34 / 74 ms | ver nota |
| INP · C (máx.) | 72 ms | 88–96 ms | — |

- **`/analisis`** (referencia, sin cambios de código): LCP · C 1.86 s; INP · C 136–144 ms de mediana y máx. 200 ms, igual que antes.

**Peso: el tope de +5 KB no se cumple.**
- Lighthouse emula una conexión lenta y, con ella, Chrome descarga desde el inicio las imágenes lazy que están a menos de unos 2500 px del viewport. En la home móvil eso incluye las 3 tarjetas y 2 de los servicios.
- Con quality 85 y las fuentes nuevas, esas 5 imágenes pasan de 88.0 a 107.0 KB (+19 KB). Los pósters y los círculos no entran en esa carga.
- En un navegador real a 390 · DPR 2, las imágenes de la carga inicial suben de 96.8 a 109.9 KB.
- Queda pendiente de decisión entre dos opciones:
  - aceptar el peso, porque la calidad es la prioridad;
  - volver a quality 75 en tarjetas y servicios conservando las fuentes nuevas.

**TBT y LCP simulado: no son comparables con B4.**
- El `benchmarkIndex` de Lighthouse en esta tanda es 1892, frente a unos 3080 en B3 y B4: la máquina rindió un 38 % menos de CPU.
- Las tareas largas son las mismas, en los mismos chunks de JS, que no cambiaron (`0xxb57l4aplbq.js` pasa de 70–86 a 110–122 ms), y no aparece trabajo de decodificación de imágenes en el hilo principal.
- Por regla de una sola tanda, no se repite la medición.
