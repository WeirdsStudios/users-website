# QA · Fase D — rama `feat/users-fotos-v1`

> Fecha: 2026-11-24 · Base: `origin/main` `1d7b54c` (producción) · Build local de producción, Supabase ficticio en línea.
> Alcance: las capturas 1–12 de [`PLAN_FOTOS_V1.md`](PLAN_FOTOS_V1.md) cerradas (la 11, testimonios, sin cambios). En esta fase no se cambia diseño ni copy: solo se revisa, se mide y se corrigen errores técnicos evidentes.

## 1. Resumen

- **Sin errores bloqueantes.** En las 13 combinaciones de página y ancho:
  - no hay scroll horizontal, ni imágenes rotas;
  - no hay errores ni avisos de consola, ni respuestas ≥ 400;
  - no queda ninguna animación activa con reduced-motion.
- **Enlaces:** los 25 enlaces internos de la home y de las 4 páginas responden 200 y todas las anclas existen. Ningún enlace visible de esas páginas lleva a `/productos`.
- **Teclado:** la home tiene 60 paradas de foco en 1440, todas con contorno visible y en orden.
- **Precios:** idénticos a producción en 12 páginas. `lib/` (Motor, `site-config`), Supabase, CRM, portal, auth, middleware y env no cambian.
- **Corregido en esta fase** (dos commits, sin cambio visual):
  - `934ce8d`: el botón «¿Necesitas ayuda?» se anunciaba con un nombre que no contenía su texto visible (WCAG 2.5.3).
  - `71f02b4`: el valor de la clave ficticia de Supabase estaba escrito en 3 archivos de docs y scripts. Sigue en el historial local (ver §5).
- **Hallazgos de diseño o contenido** (no corregidos, por regla de la fase):
  - los botones flotantes tapan texto en la primera pantalla;
  - en 1024×900 el H1 del Hero queda casi fuera de la primera pantalla;
  - las etiquetas pequeñas sobre fondo claro no llegan a AA de contraste;
  - los enlaces en texto se distinguen solo por color.
  - El detalle está en §2.

## 2. Hallazgos

Las capturas están fuera del repo, en la carpeta de capturas de la sesión (`capturas/qa/`), y se citan por nombre.

| # | Severidad | Dónde | Qué pasa | Captura | Estado |
|---|---|---|---|---|---|
| 1 | Media | Todas las páginas · 360–1024 | Los flotantes «¿Necesitas ayuda?» (abajo a la izquierda) y WhatsApp tapan texto en la primera pantalla. En 360×780 tapan la línea «Web Activa desde $12,900 MXN · plataformas y apps según alcance» del Hero; en 1024×900, el H1 «Tecnología para…». Ya pasaba en producción; con el Hero nuevo cae sobre texto clave. | `flotantes-360x780.png`, `flotantes-1024x900.png` | Decisión (diseño) |
| 2 | Media | Home · 1024×900 (tablet horizontal, portátil pequeño) | La foto ocupa casi toda la primera pantalla: del H1 solo asoma una línea y los CTAs quedan bajo el pliegue. En 1440 y en móvil no pasa. | `flotantes-1024x900.png`, `hoja-home-1024-1.png` | Decisión (diseño) |
| 3 | Media · a11y | Home («Cómo construimos», «Cómo trabajamos»), `/nosotros` | Las etiquetas de 10–11 px en `text-[#0A0A0A]/50` sobre fondo claro miden 3.6–3.7:1 (AA pide 4.5). Ya estaba en `main`, repetido en 6 componentes. Propuesta: `/60` (≈ 5.1:1). | axe | Decisión (color) |
| 4 | Media · a11y | Home (Niveles: «Alcance comparable: Las Frescas / Greek Gym / Llevelín»), `/nosotros`, `/contacto`, `/soluciones/*` | Los enlaces en verde dentro de un párrafo no tienen subrayado; solo se distinguen por color (1.6–2.5:1 frente al texto; WCAG 1.4.1). Es un patrón de todo el sitio, ya en `main`. Propuesta: subrayado permanente. | axe | Decisión (diseño) |
| 5 | Baja · a11y | Todas | El botón flotante de WhatsApp está fuera de cualquier landmark (axe «region»). | axe | Pendiente |
| 6 | Baja · a11y | Todas | El botón de WhatsApp se puede enfocar con Tab durante su primer 1.2 s, cuando aún es invisible (`opacity: 0`). Ya estaba en `main`. | — | Pendiente |
| 7 | Baja | Home · 768 y 1024 (Casos) | La ubicación de la tarjeta se corta con elipsis: «GIMNASIO Y FITNESS · PUE…», «SERVICIOS PARA EVENTOS · …». | `hoja-home-768-2.png`, `hoja-home-1024-1.png` | Decisión (copy/diseño) |
| 8 | Baja | Home · 768 (Capas) | La rejilla tiene 2 columnas y 3 tarjetas: «Control» queda sola, con una celda vacía gris a su lado. | `hoja-home-768-1.png` | Decisión (diseño) |
| 9 | Baja | `/soluciones` · 390 | «Suele partir de Web Activa, desde $12,900» deja «MXN» solo en la línea siguiente (también con $24,900). | `hoja-soluciones-390-1.png` | Decisión (tipografía) |
| 10 | Baja | `/nosotros` | La tarjeta de Haza sigue con el avatar de iniciales «HM», mientras que la home ya usa la ilustración (B3). | `hoja-nosotros-390-1.png` | Decisión (contenido) |
| 11 | Info | `/ayuda` (enlazada desde el pie) | Muestra «Ver productos USERS →» y «Productos USERS →» hacia `/productos` (que responde 200). Está fuera de las 5 páginas revisadas y va con el pendiente de `/productos`. | — | Decisión |
| 12 | Info | Hero · escritorio retina | Se sirven 1536 px para 2592 necesarios: el original mide 1536 px. Es el único caso blando según la auditoría de B5 (§19 de `LINEA_BASE_V1.md`). | — | Pendiente (foto) |
| 13 | Info · repo | `components/sections/`, `public/imgs/` | 18 componentes de sección no se importan en ninguna parte. Hay 41 imágenes sin uso (26.6 MB) y otras 3 que solo usa un componente muerto (`Manifesto`). Ver §5. | — | No se borra nada |
| ✔ | Corregido | Todas | `label-content-name-mismatch`: el botón «¿Necesitas ayuda?» se anunciaba «Abrir el Centro de Atención». Ahora es «¿Necesitas ayuda? Abrir el Centro de Atención». | axe | `934ce8d` |
| ✔ | Corregido | `LINEA_BASE_V1.md`, `REDESIGN_BRIEF.md`, `scripts/perf/README.md` | La clave ficticia de Supabase aparecía con su valor literal; ahora es un marcador. | — | `71f02b4` |

**Visual sin incidencias:**
- Home en 360, 390, 768, 1024 y 1440.
- `/nosotros`, `/proyectos`, `/soluciones` y `/contacto` en 390 y 1440.
- No hay texto cortado salvo el #7, ni desbordes, solapamientos fuera de los flotantes, ni huecos salvo el #8.

## 3. Enlaces, accesibilidad y consola

**Enlaces internos** (home + 4 páginas; menú, pie, CTAs, tarjetas, «Ver caso»):
- 25 rutas únicas, todas 200 (`/`, las 5 páginas, `/analisis`, 5 soluciones, 3 casos, `/centro-de-atencion`, `/ayuda`, 3 artículos, `/blog`, `/aviso-de-privacidad`).
- Las anclas `/#proceso`, `/#niveles`, `/#soporte` y `/ayuda#despues` existen.
- Ningún enlace visible lleva a `/productos`.
- También hay 4 enlaces a `wa.me` y 1 `mailto:`.

**Teclado (home):**
- 1440: 60 paradas, todas con contorno visible (2 px #4cfc0f o el anillo del navegador), sin elementos invisibles y sin saltos hacia atrás.
- 390: 56 paradas. El único salto hacia atrás es el esperado del pie en dos columnas (Soluciones → Proyectos). La única parada invisible es el hallazgo #6.

**Reduced-motion:**
- Con movimiento, la única animación activa es `flotar` (círculos del cierre).
- Con `prefers-reduced-motion: reduce` no queda ninguna: 0 en todas las páginas y anchos.

**axe-core** (WCAG 2.0/2.1/2.2 A y AA, más best-practice):

| Página | Violaciones |
|---|---|
| `/` (390 y 1440) | color-contrast ×2 (#3), link-in-text-block ×3 (#4), region ×1 (#5), label-content-name-mismatch ×1 (✔ corregido) |
| `/nosotros` | color-contrast ×1, link-in-text-block ×2, region ×1, label-content-name-mismatch ×1 (✔) |
| `/proyectos` | region ×1, label-content-name-mismatch ×1 (✔) |
| `/soluciones` | region ×1, label-content-name-mismatch ×1 (✔) |
| `/contacto` | link-in-text-block ×3, region ×1, label-content-name-mismatch ×1 (✔) |

**Consola:** 0 errores y 0 avisos (hidratación, imágenes u otros) en las 13 cargas: home ×5 anchos y 4 páginas ×2 anchos. Tampoco hay peticiones fallidas.

## 4. Rendimiento

Una sola tanda:
- **Lighthouse móvil simulado** (Lantern: 150 ms, 1.6 Mbps, CPU 4×), 3 corridas por página. Se intercalaron local y producción página a página.
- **Prueba C de interacción**, solo en local. No se corre contra producción porque recorre el Motor (`/analisis`).
- **Máquina estable:** `benchmarkIndex` de 3103 a 3132 en todas las corridas.

**Cuidado al comparar con producción.** El build local se sirve por **HTTP/1.1** y `www.users.mx` por **h2 desde la CDN**. Lantern simula la multiplexación de h2, y en la misma página con el mismo elemento LCP el «render delay» pasa de unos 1650 ms (producción) a unos 2350 ms (local). Ejemplo: `/nosotros` mide 2.79 s en local y 2.22 s en producción, con el mismo texto como LCP y el mismo peso. Por eso, la comparación justa de LCP es contra la línea base **local** (`main` medido igual, [`LINEA_BASE_V1.md`](LINEA_BASE_V1.md)). Contra producción, CLS, TBT y peso sí se pueden comparar.

| Página | Métrica | Rama (local) | Producción `www.users.mx` | Línea base local (`main`) |
|---|---|---|---|---|
| **Home** | LCP · A | 3.61 s (3.61–3.62); elemento: foto del Hero | 1.87 s (1.87–2.27); elemento: texto | 3.09 s (V1; elemento: texto) |
| | CLS | 0 | 0 | 0 |
| | TBT | 15 ms | 18 ms | 36 ms |
| | Peso total | 531 KB (JS 239 · img 144) | 548 KB (JS 249 · img 162) | 394 KB (JS 247 · img 3) |
| | Puntaje | 90 | 100 | 94 |
| | INP · C (real, 390 táctil) | 80 ms de mediana, máx. 80 | — | 96 ms de mediana, máx. 416 |
| | LCP · C (real) | 1.32 s | — | 0.86 s |
| **`/nosotros`** | LCP · A | 2.79 s | 2.22 s | 2.85 s (A1b) |
| | CLS / TBT | 0 / 14 ms | 0 / 147 ms | 0 / 44 ms |
| | Peso | 360 KB | 362 KB | 363 KB |
| **`/proyectos`** | LCP · A | 3.55 s (3.55–3.63) | 2.98 s (2.93–3.09) | — |
| | CLS / TBT | 0 / 14 ms | 0 / 40 ms | — |
| | Peso | 535 KB | 532 KB | — |
| **`/soluciones`** | LCP · A | 2.64 s | 2.19 s | — |
| | CLS / TBT | 0 / 14 ms | 0 / 34 ms | — |
| | Peso | 369 KB | 375 KB | — |
| `/analisis` (referencia) | INP · C | 96 ms de mediana, máx. 120 | — | 136–160 ms de mediana |

**Lectura:**
- **CLS:** 0 en todo.
- **TBT:** igual o mejor que producción en las 4 páginas.
- **INP:** dentro de presupuesto (≤ 200 ms) y mejor que la línea base.
- **Peso de la home:** 531 KB, por debajo de producción (548 KB). Producción no difiere los pósters de Casos y la rama sí. Frente a `main` local son +137 KB, por las fotos de B1–B5, todas aceptadas.
- **LCP de la home:**
  - Su elemento pasa a ser la foto del Hero (antes era texto).
  - En simulado sube de 3.09 a 3.61 s, por encima del presupuesto de 2.5 s; ya estaba por encima en `main` (3.09 s).
  - En real (C) es 1.32 s.
  - El LCP simulado de 3.54–3.62 s es el que se aceptó en B2.
- **`/proyectos` y `/soluciones`:** no tienen cambios de diseño en la rama. Su diferencia con producción coincide con la del protocolo.
- **Pendiente:** medir el preview de Vercel (h2 y CDN, igual que producción) para tener la comparación directa.

## 5. Integridad del repo

**Diff contra `origin/main`:** 59 archivos, +3988 / −609 (con los commits de esta fase).

Fuera de `components/`, de `app/` de páginas públicas, de `public/imgs`, de `docs` y de `next.config.ts` solo aparecen:
- `app/not-found.tsx`: el enlace sugerido «Productos USERS» pasa a «Contacto» (A1).
- `app/layout.tsx` y `app/globals.css`: se quita `SmoothScroll`, se añade `data-scroll-behavior` y la animación `flotar`.
- `scripts/perf/*`: scripts de medición; no se ejecutan en el sitio.
- `components/sections/MotorCTA.tsx`: es la sección de marketing del Motor en la home (copy y layout). La lógica del Motor (`lib/motor/`, `app/analisis/`) no cambia.

**No hay cambios** en `lib/`, `supabase/`, `app/analisis`, `app/crm`, `app/admin`, `app/cuenta`, `app/acceso`, `app/auth`, `app/api`, middleware/proxy ni `.env`.

**Secretos:**
- No hay `.env` rastreado ni en ningún commit de la rama.
- No hay claves reales.
- El valor de la clave ficticia de Supabase:
  - estaba escrito en 3 archivos, ya corregidos en `71f02b4`;
  - sigue en el historial local de 3 commits (`447793a`, `77a9b05`, `0b61a0c`);
  - no está en ningún mensaje de commit;
  - no está en `origin/feat/editorial-homepage`.
- La rama `feat/users-fotos-v1` no está publicada. Limpiar el historial exige reescribirlo (rebase); queda como decisión.
- Las menciones a `service_role` son de las migraciones SQL de `main` (nombres de rol, no claves).

**Precios:** idénticos a `origin/main` en el código (`lib/site-config.ts` y `lib/motor/` sin cambios) y en el HTML servido, comparado con producción:

| Página | Local = producción |
|---|---|
| `/` | $12,900 ×7 · $24,900 ×2 · $39,900 ×2 |
| `/soluciones` | $12,900 ×7 · $24,900 ×4 · $39,900 ×4 |
| `/soluciones/desarrollo-web` | $12,900 ×11 · $399 ×2 |
| `/ayuda` | $1,290 · $12,900 ×4 · $24,900 · $39,900 · $399 |
| `/nosotros`, `/proyectos`, `/contacto`, `/centro-de-atencion` y las otras 4 soluciones | $12,900, mismas cuentas |

**Imágenes de `public/imgs` sin uso** (no se borran):
- **41 archivos, 26.6 MB:**
  - `bg/`: `bg-img`, `bg-img-2`, `img-100`, `img-119`, `img-98`, `scene`, `sec-1-portrait`
  - `clients/`: `greekgym`, `lasfrescas`, `llevelin`, `logo-brand-01…05`, `usersmx.svg`
  - `hero/`: `img-84`, `sec-1-alien`, `sec-1-bg-lines`, `sec-1-portrait`, `sec-1-shape-25`
  - `portfolio/`: `bg-img-7`, `sec-3-project-1…5`
  - `services/`: `sec-4-service-1`, `sec-4-service-2`
  - `team/`: `avatar-1…3`, `img-124`, `img-17`, `img-82`, `sec-6-member-1…4`
  - `video/`: `greekgym-admin-still`, `greekgym-still`
- **Además:**
  - `bg/bg-img-3.webp` (5.6 MB) no tiene referencia.
  - `hero/bg-img-3.webp`, `bg/bg-img2.webp` y `hero/img-97.webp` solo los usa `Manifesto`, que no se importa.
- **Componentes de sección sin importar:** Blog, Capacidades, CasoDestacado, ClientLogos, Differentiators, FAQ, Manifesto, Mantenimiento, Oferta, Portfolio, Process, Productos, ProductosUsers, Progresion, Services, StackVisual, Team y TrustStrip.

**Los 10 archivos más pesados de `public/`:**

| KB | Archivo | ¿Se usa? |
|---|---|---|
| 5763 | `imgs/hero/bg-img-3.webp` | Solo en `Manifesto` (no importado) |
| 5763 | `imgs/bg/bg-img-3.webp` | No |
| 5637 | `imgs/hero/img-84.webp` | No |
| 4412 | `imgs/bg/img-98.webp` | No |
| 4240 | `imgs/hero/sec-1-portrait.webp` | No |
| 4240 | `imgs/bg/sec-1-portrait.webp` | No |
| 2793 | `imgs/video/greekgym.mp4` | Sí (caso Greek Gym) |
| 2265 | `imgs/bg/img-100.webp` | No |
| 2180 | `imgs/team/img-82.webp` | No |
| 2076 | `imgs/bg/bg-img2.webp` | Solo en `Manifesto` (no importado) |

**`_staging/`:**
- No está en git en ningún commit (`git log --all` vacío).
- Lo ignora `.git/info/exclude`, que es local; no hay regla en `.gitignore`.

## 6. Pendientes de decisión

De [`PLAN_FOTOS_V1.md`](PLAN_FOTOS_V1.md) §6, siguen abiertos:
1. Precios finales y la investigación de precios. No se cambió ninguno.
2. Destino de `/productos` (sigue publicada; además la enlaza `/ayuda`, hallazgo #11). Va junto con el sitemap, que la sigue incluyendo, y con el chat y la Central de Ayuda (`lib/knowledge-base.ts` menciona ACTIIVA y MEDIICA).
3. `FAQ.tsx` (no se renderiza) contradice las condiciones de los planes de seguimiento.
4. Precio del Centro de Atención (no se publica).
5. Imagen del Motor: si se quiere, una captura nueva con una cuenta ficticia.
6. Foto del Hero de 2600–3000 px para escritorio retina (hallazgo #12).
7. Marcas de terceros incidentales en `card-funcion` y `card-presencia`.
8. La ilustración de «Quién responde» muestra «ACTIVA», Apple y Square.

Nuevos de esta fase:

9. Los botones flotantes tapan texto en la primera pantalla (#1). Opciones: subirlos o ocultarlos mientras el Hero está a la vista, o reservar margen inferior en el Hero.
10. Hero en 1024×900 (#2): la foto deja el H1 y los CTAs bajo el pliegue.
11. Contraste de las etiquetas `#0A0A0A/50` (#3): proponer `/60`.
12. Subrayado permanente de los enlaces en texto (#4).
13. Ajustes menores: el botón de WhatsApp en un landmark y no enfocable mientras es invisible (#5, #6); elipsis de la ubicación en Casos (#7); celda vacía en Capas a 768 (#8); «MXN» solo en una línea (#9); avatar «HM» en `/nosotros` (#10).
14. Limpieza del repo: 18 componentes muertos y unos 36 MB de imágenes sin uso en `public/` (#13). Se borra solo con OK.
15. El valor de la clave ficticia sigue en el historial local de 3 commits: reescribir (rebase) o dejarlo. No es un secreto real.
16. El peso de la home creció frente a producción por las fotos (ver §4). Se aceptó slice por slice (B2 +90 KB, B5 +19 KB).

## 7. Veredicto

**Sí, lista para un preview.** No hay errores técnicos abiertos que lo impidan:
- no hay scroll horizontal, imágenes rotas ni errores de consola;
- todos los enlaces responden 200 y nada visible lleva a `/productos` desde las páginas revisadas;
- CLS es 0, INP y TBT están dentro de presupuesto y los precios no cambian;
- no se tocó ninguna zona protegida y no hay `.env` ni claves.

El preview sirve para decidir con el sitio real delante:
- **Antes de pasar a producción:**
  - los flotantes que tapan texto en la primera pantalla (#1);
  - el Hero en 1024×900 (#2);
  - el contraste de las etiquetas (#3);
  - el subrayado de los enlaces en texto (#4).
- **Mediciones:** volver a medir el LCP en el preview, con h2 y CDN, para compararlo de verdad con producción.
- **Historial:** decidir qué hacer con la clave ficticia en el historial local (#15 de §6) antes de publicar la rama.

## 8. Correcciones (tras la aprobación de la fase D)

Decisiones de Haza:
- La fase D queda aprobada.
- Los botones flotantes se quedan como están; con ellos se cierran también los hallazgos #1, #5 y #6.
- El historial no se reescribe: la clave es un valor inventado (#15).
- Todo lo demás se corrige, un commit por punto, sin borrar imágenes ni componentes sin uso.

| # | Hallazgo | Corrección | Commit |
|---|---|---|---|
| 2 | Hero en 1024×900: el H1 y los CTAs quedaban bajo el pliegue | En el layout apilado (< 1280) la foto tiene altura máxima: `max(12rem, min(58svh, 100svh − 26rem))`, con `object-cover` centrado en la laptop (`50% 70%`). En teléfonos en vertical y en 768×1024 el tope no actúa. | `4638e42` |
| 3 | Etiquetas `#0A0A0A/50` a 3.66:1 | Pasan a `/60`: 5.14:1 sobre #F7F7F5 y 5.25:1 sobre blanco. Mismo cambio en los 6 componentes que las usan. | `a1ddbfd` |
| 4 | Enlaces en texto, solo con color | Subrayado permanente con `underline-offset-[3px]` y decoración verde al 50 %, completa al pasar el cursor. Solo enlaces dentro de párrafos: Niveles, `/nosotros`, `/contacto` y las 5 soluciones. Menús, botones y tarjetas no cambian. | `23cfcba` |
| 7 | La ubicación de Casos se cortaba con «…» | Se quita `truncate`. Si no cabe, «· Ciudad de México» baja entera a la línea siguiente. | `039221d` |
| 8 | Capas a 768: celda vacía | Entre 640 y 1023 px la última tarjeta impar ocupa las 2 columnas, con la foto en 21:9 y su `sizes` al doble de ancho. | `158bb88` |
| 9 | `/soluciones` a 390: «MXN» solo en una línea | La etiqueta de precio va en un `span` con `whitespace-nowrap`. El texto y los precios no cambian. | `49d0117` |
| 10 | `/nosotros` con el avatar «HM» | La figura de la home (imagen, alt «Ilustración de Haza Munguía…» y pie «Imágenes generadas con IA») se extrae a `QuienRespondeFoto` en `Equipo.tsx` y se reutiliza en `/nosotros`, encima de la tarjeta. | `8cfe12b` |
| 11 | `/ayuda`: «Ver productos USERS →» | `AyudaClient` deja de pintar los enlaces relacionados que van a `/productos`: eran 3, dos «Ver productos USERS» y un «Productos USERS». La base de conocimiento del chat (`lib/knowledge-base.ts`) no cambia, y la categoría «Productos USERS» con sus 3 respuestas sigue en `/ayuda`, como contenido pendiente de la decisión sobre `/productos`. | `1c3f0d1` |

**Verificación** (una tanda, sobre el build de producción local):
- **Lint y build** en verde.
- **Hero.** Fin de los CTAs dentro del primer pantallazo en todos los tamaños pedidos:

  | Pantalla | Foto | Fin de los CTAs | Pantallazo |
  |---|---|---|---|
  | 390×844 | 260 px, entera | 658 px | 844 |
  | 768×1024 | 512 px, entera | 866 px | 1024 |
  | 1024×768 | 352 px | 760 px | 768 |
  | 1024×900 | 484 px | 892 px | 900 |

  En 1440 y 1280 no cambia (foto de fondo).
  - **1024×900:** la laptop y las tarjetas se ven completas.
  - **1024×768:** el recorte de 352 px no alcanza para la laptop entera. Se pierden el borde superior de la pantalla y el pie de las tarjetas. Es el precio de que entren el H1 y los botones.
  - **Fuera de lo pedido:** en pantallas muy bajas (360×640, móvil en horizontal) el bloque de texto ya no cabía antes del cambio, y sigue sin caber.
- **axe** (WCAG 2.x A/AA + best-practice) en 390 y 1440, en `/`, `/nosotros`, `/proyectos`, `/soluciones`, `/contacto`, `/ayuda` y las 5 soluciones:
  - solo queda `region` ×1, el botón flotante de WhatsApp, que se mantiene por decisión;
  - `color-contrast` y `link-in-text-block` pasan a 0.
- **Consola:** 0 errores y 0 avisos en esas páginas. No hay scroll horizontal.
- **Teclado:** el recorrido de foco sigue igual: 60 paradas en 1440 y 56 en 390.
- **Precios:** ninguna cifra «$N,NNN MXN» partida en `/soluciones` en 360 ni en 390. El detector sí encuentra los dos casos en producción.
- **Capturas** (fuera del repo, `capturas/corr-final/`):
  - `hero-<ancho>x<alto>`;
  - `capas-{390,768,1440}`, `casos-{390,768,1024,1440}`, `niveles-*`;
  - `nosotros-quien-*`, `soluciones-*`, `contacto-enlaces-*` y `ayuda-productos-*`.

**Pendientes que siguen abiertos:** del §6 siguen los puntos 1–8, 14 y 16.
