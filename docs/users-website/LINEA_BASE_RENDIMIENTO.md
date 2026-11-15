# Línea base de rendimiento y fundamentos — Slice 1 (REDESIGN_BRIEF_v2)

> Fecha: 2026-11-15 · Rama `feat/editorial-homepage` · Base medida: commit `3af9622` (home actual, sin cambios visuales).
> Todo slice posterior se compara contra estas cifras, con el **mismo método** (§11 del brief v2: "no declarar mejora sin comparación").

## 1. Método

Build de producción local (`next build` + `next start -p 3117`) con variables de Supabase **ficticias** (no se usa `.env.local` ni ninguna credencial). El home no consulta Supabase al renderizar.

| Prueba | Herramienta | Condiciones |
|---|---|---|
| A · Lighthouse simulado | Lighthouse 12.8.2, `--form-factor=mobile --throttling-method=simulate` | Modelo Lantern: RTT 150 ms, 1.6 Mbps, CPU 4×. 5 corridas, mediana |
| B · Lighthouse aplicado | Igual, `--throttling-method=devtools` | Throttling real de red y CPU en Chrome. 3 corridas, mediana |
| C · Interacción real | Playwright + Chrome, PerformanceObserver (`largest-contentful-paint`, `layout-shift`, `event` ≥ 16 ms) | 390×844 táctil, UA Android (Galaxy A06), red 150 ms / 1.6 Mbps / 750 kbps, CPU 4×. 3 corridas |

Interacciones de la prueba C:
- **Home:** abrir y cerrar el menú, desplazar, tocar un titular y un párrafo.
- **`/analisis`:** tocar el campo, escribir "Prueba QA" y tocar tres opciones de giro. **No se envía nada.**

INP = interacción más lenta de cada corrida, que con menos de 50 interacciones es el criterio de web-vitals.

**Datos de campo:** no se obtuvieron. La API de PageSpeed Insights respondió 429 (cuota anónima agotada) y Vercel Speed Insights no se consultó (Vercel fuera de alcance). Si Haza puede, conviene anotar aquí el p75 móvil de Speed Insights para `/` y `/analisis`.

## 2. Resultados — línea base (antes de cambiar nada)

### Home `/`

| Métrica | A · simulado | B · aplicado | C · interacción real | Presupuesto v2 |
|---|---|---|---|---|
| LCP | **3.94 s** (2.89–4.56) ✗ | 2.12 s (1.92–2.12) | 0.88–1.18 s | ≤ 2.5 s |
| CLS | 0 | 0 | 0 | ≤ 0.1 |
| TBT | 49 ms (un pico de 2.4 s) | 311 ms | — | — |
| INP | — | — | **184–192 ms** mediana, máx. 336 ms | ≤ 200 ms |
| Peso total | 554 KB: JS 247 · imágenes 163 · fuentes 68 · CSS 15 · HTML 31 | | | |

- **Elemento LCP:** el párrafo de apoyo del Hero (`<p class="text-[#9E9E9E]…">`), es decir, texto.
- **Sin throttling** el LCP observado es de 187 ms, igual que el FCP. Los 3.9 s de A salen del modelo Lantern: en sus fases, todo es "render delay" (~3.5 s), atribuido al JS que arranca antes del LCP. Con throttling real (B) el LCP cumple, pero con poco margen.
- **Producción** (`www.users.mx`, rama `main`, Lighthouse simulado, 3 corridas) da LCP 3.36 s, TBT 210 ms y el mismo elemento LCP. Es coherente con la medición local.
- **INP:** la interacción más lenta es el primer toque (`pointerdown`) sobre el botón del menú, ya muy cerca de 200 ms.

### Motor `/analisis` (solo referencia: el Motor es del Slice 3)

| Métrica | A · simulado | C · interacción real |
|---|---|---|
| LCP | 2.70 s | 1.86–2.01 s |
| INP | — | **248–440 ms** de mediana entre dos tandas ✗. La más lenta siempre es tocar un giro ("Servicios profesionales") |

### Ruido de la medición

Entre tandas idénticas, el INP de laboratorio varió hasta ±100 ms (en `/analisis`, de 248 a 440 ms sin cambios de código). Diferencias menores a eso **no** cuentan como mejora ni como regresión. Para afirmar un cambio hacen falta más corridas o datos de campo.

## 3. Después del Slice 1 (mismo método)

| Home | A · simulado | B · aplicado | C · real |
|---|---|---|---|
| LCP | 4.08 s (3.93–4.13) | 2.01 s | 0.92 s |
| CLS | 0 | 0 | 0 |
| INP | — | — | 128 ms de mediana, máx. 152 ms |

- **Sin regresión:** todas las diferencias caen dentro del ruido descrito arriba. El INP más bajo no se atribuye a este slice, porque `SmoothScroll` ya no se activaba en móvil.
- **Sin cambio visual:** las capturas de 390 y 1440 px de la primera pantalla tienen 0 píxeles distintos contra producción.
- **Fuentes:** el home sigue descargando solo DM Sans y JetBrains Mono (68 KB). Las nuevas no se descargan hasta que algún elemento las usa.

## 4. Tipografía: peso real (woff2, subconjunto latin)

| Configuración | KB |
|---|---|
| DM Sans variable (actual) | 36.1 |
| JetBrains Mono 400/500/700 (actual, un solo archivo variable) | 30.6 |
| Big Shoulders, una instancia estática (opsz 14 por defecto) | 14.4 |
| **Big Shoulders, instancia fija opsz 72 · 800** (la de rótulo) | **13.9** |
| Big Shoulders, variable wght (opsz 14) | 35.6 |
| Big Shoulders, variable opsz + wght | 56.9 |
| Archivo 400 estática | 14.3 |
| **Archivo variable wght** | **34.1** |
| Archivo variable wdth + wght | 88.0 |

**Presupuesto propuesto:** las fuentes en ruta crítica no superan lo que se descarga hoy (68 KB), con tope duro de 100 KB.

**Instalado:** Big Shoulders opsz 72 · 800 (alojada en `app/fonts/`, licencia OFL al lado) y Archivo variable wght. Suman **48 KB**, es decir, −20 KB frente a hoy, si en el Slice 2 o posteriores reemplazan a DM Sans y JetBrains Mono.

- `next/font/google` no puede fijar `opsz`: sin el eje entrega la óptica de texto y con el eje, el rango completo (57 KB). Por eso Big Shoulders va con `next/font/local`.
- Un segundo peso de rótulo costaría otros ~14 KB.

**Pendiente para el Slice 2:**
- Con `display: "optional"`, en 4G lento la primera visita puede pintar la fuente de respaldo (Arial Narrow o Arial) y quedarse con ella. El wow no puede depender de la tipografía.
- Revisar las mayúsculas acentuadas (Á, É, Ñ) con un interlineado de 0.92.

## 5. Auditoría de `components/site/SmoothScroll.tsx` → **eliminado**

Era un desplazamiento suavizado propio: un listener de `wheel` **no pasivo** con `preventDefault()` en `window` y un bucle de `requestAnimationFrame` que llama a `window.scrollTo` en cada fotograma. Solo se activaba con puntero fino (escritorio) y sin `prefers-reduced-motion`.

| Hallazgo | Evidencia (Chrome, 1440 px) |
|---|---|
| Recorría menos de la mitad de lo que el usuario desplaza (`SPEED_FACTOR 0.55` + suavizado) | 1000 px de rueda → **458 px** (después: 1000) |
| Bloqueaba la rueda en todo contenedor interno con scroll: el chat de soporte (`SupportChat`), el banner de consentimiento (`max-h-[90dvh] overflow-y-auto`) y las barras laterales del CRM y del portal | `scrollTop` de un contenedor de prueba: **0** (después: 600). Mientras tanto, la ventana se desplazaba |
| Bloqueaba el desplazamiento horizontal con trackpad en esos contenedores | `scrollLeft`: **0** (después: 300) |
| Forzaba el desplazamiento al hilo principal (listener no pasivo) y competía con `scroll-behavior: smooth` del `<html>`, porque `scrollTo` hereda el comportamiento suave | Por inspección de código |
| No aportaba nada al público objetivo: en móvil no se activaba | Sin diferencia en móvil |

**Decisión:** quitarlo. Su costo (usabilidad, accesibilidad, contenedores rotos, hilo principal) no tiene beneficio para un público que es mayoritariamente móvil. Además, el Slice 2 usará animaciones CSS ligadas al scroll (`animation-timeline`), que corren mejor con el desplazamiento nativo del compositor.

**Ajustes relacionados** (compatibilidad con reduced-motion y Next 16):
- `scroll-behavior: smooth` ahora solo aplica con `prefers-reduced-motion: no-preference`. Antes se aplicaba a todos.
- Se añadió `data-scroll-behavior="smooth"` a `<html>`. En Next 16, sin ese atributo, la navegación entre rutas también se animaba al volver arriba ([upgrading/version-16 → "Scroll Behavior Override"](../../node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md)).

## 6. Cómo repetir la medición

Los scripts están en [`scripts/perf/`](../../scripts/perf/README.md) desde el Slice 2. Las herramientas se instalan fuera del repo con `setup.sh` y no cambian `package.json`.

## 7. Slice 2: Hero con cortina (mismo método, mismos scripts)

El "antes" se volvió a medir el mismo día con `scripts/perf/` sobre el estado del Slice 1 (`a156a83`). Coincide con la §2.

| Home móvil | Antes (Slice 1) | Después (Slice 2) | Cambio |
|---|---|---|---|
| LCP · A simulado | 4.08 s (4.00–4.09) | **3.11 s** (2.74–3.12) | **−0.97 s** |
| LCP · B aplicado | 1.80 s | 1.68 s | −0.12 s |
| LCP · C real | 0.92 s | 0.82 s | −0.10 s |
| Elemento LCP | párrafo del Hero viejo | **`h1` del titular** (texto en servidor) | — |
| FCP · A simulado | 0.91 s | 1.06 s | +0.15 s: precarga de Big Shoulders (14 KB) |
| CLS | 0 | 0 | — |
| INP · C real | 160 ms (máx. 200) | 72 ms (máx. 112) | Dentro del ruido; no se atribuye |
| Peso total | 554 KB | **410 KB** | −144 KB |
| Imágenes / fuentes / JS | 163 / 68 / 247 KB | **3 / 82 / 249 KB** | |

### De dónde sale la mejora

Se aisló bloqueando recursos en Lighthouse (3 corridas por variante):

| Variante | LCP simulado |
|---|---|
| Hero nuevo tal cual | 4.32 s. Peor que antes, porque sumaba Big Shoulders y Archivo a DM Sans y JetBrains Mono |
| + sin los posters de `CasosHome` | 3.40 s |
| + sin Archivo | 3.18 s |

Cambios aplicados:

1. **Posters diferidos solo en `CasosHome`** (`diferirPoster`). El atributo `poster` de un `<video>` se descarga al cargar la página aunque el video esté varias pantallas abajo: eran 160 KB antes del LCP. Ahora se piden a 800 px de distancia. En las páginas de detalle no cambia nada.
2. **El texto corrido del Hero sigue en DM Sans.** Archivo debe entrar como reemplazo de la fuente base de todo el sitio, no convivir con ella (+34 KB).

### Lo que falta para LCP ≤ 2.5 s en el simulado

Lo que queda son unos **249 KB de JavaScript** del sitio completo: React, el router y las islas globales (Header, consentimiento, chat de soporte, analítica). No es del Hero. Con throttling real el LCP ya cumple (1.68 s).

### `/analisis` (sin cambios de código en el Motor)

INP de 104–248 ms entre tandas. La interacción más lenta sigue siendo elegir el giro. Corresponde al Slice 3.
