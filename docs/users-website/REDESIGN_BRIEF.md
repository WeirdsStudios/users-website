# USERS.MX — Brief maestro del rediseño

> Documento de contexto para cualquier sesión de Claude Code (o persona) que
> trabaje en el rediseño de users.mx. Léelo completo antes de proponer o
> programar nada. Complementa —no sustituye— a `PRODUCT_DIRECTION.md`,
> `DESIGN_DIRECTION.md`, `CONTENT_ARCHITECTURE.md`, `ENGINEERING_RULES.md`,
> `IMPLEMENTATION_ROADMAP.md` y `ASSET_MANIFEST.md`.
>
> Fecha: 2026-11-15 · Rama: `feat/editorial-homepage` · HEAD `3af9622`

---

## 0. La misión en una frase

Construir un sitio que **provoque un momento "wow" en los primeros segundos
—en móvil y en desktop— y que convierta ese asombro en una acción concreta**:
que el dueño de un negocio inicie el análisis de su negocio (`/analisis`) o
escriba por WhatsApp.

El wow no es decoración: es **demostrar antes de explicar**. Quien entra debe
sentir "esta gente construye tecnología de verdad, y la puede construir para
mi negocio" antes de leer un solo párrafo.

---

## 1. Quién es USERS

- **Qué es:** estudio de tecnología para PyMEs mexicanas. Diseña y desarrolla
  sitios y experiencias comerciales, sistemas de gestión, plataformas
  digitales, puntos de venta, aplicaciones y herramientas operativas,
  portales de clientes e integraciones.
- **Quién lo dirige:** Haza Munguía (fundador). Presentación humana y cercana,
  no "CEO corporativo".
- **Concepto creativo (fijo):** **Tecnología para negocios reales.**
- **Headline aprobado (fijo):** *Tu negocio ya funciona. Hagamos que tu
  tecnología esté a la altura.*
- **Público:** dueños de negocios que **ya operan y ya venden** (gimnasios,
  restaurantes, tiendas, servicios, eventos, clínicas, B2B). No son técnicos.
  Llegan desde anuncios, recomendaciones, Google o WhatsApp, muchos desde el
  celular. Quieren saber rápido: ¿esto es para mí?, ¿lo han hecho antes?,
  ¿cuánto me va a costar/complicar?, ¿con quién hablo?
- **Lo que NO es:** una agencia que vende "páginas web" por catálogo. La
  conversación parte de problemas y resultados de negocio, no de una lista de
  servicios técnicos.
- **Voz:** español de México, directo, cálido, sin jerga técnica, sin
  promesas infladas. Verbos concretos. Habla de *tu negocio*, *tus clientes*,
  *tu caja*, *tus cotizaciones*, no de "soluciones digitales integrales".

### Separación comercial (no negociable)

ACTIIVA, ADA, WBTF Platform y USERS Core **no son productos de USERS.mx** y
no aparecen en la home. (Hoy el sitio todavía los muestra: `ProductosUsers`
presenta ACTIIVA como "software propio" y `/productos` también — es deuda a
corregir, no un patrón a seguir.) El usuario ha dicho que USERS "también
desarrolla productos propios"; cómo y si se comunica eso es una **decisión
abierta** (ver §12).

---

## 2. Objetivo de negocio y medición

| Prioridad | Conversión | Destino |
|---|---|---|
| Primaria | Iniciar y completar el Motor de Análisis | `/analisis` (5 pasos, 12 preguntas, diagnóstico en navegador, guarda lead y notifica por Resend) |
| Secundaria | Conversación directa | WhatsApp +52 56 1293 4010 (`lib/whatsapp.ts`) |
| Terciaria | Explorar evidencia | `/proyectos` y `/proyectos/[slug]` |

Analítica existente (no romper): Vercel Analytics, Speed Insights, GA4 y Meta
Pixel, todos cargados **después del consentimiento** (`components/consent/*`,
`components/analytics/*`). Cualquier sección nueva debe poder medir: vista de
sección, clic en CTA primario, clic en WhatsApp, interacción con el momento
wow.

---

## 3. Evidencia real disponible (lo único que se puede mostrar)

Fuente de verdad de los casos: `lib/projects.ts`. Nada de cifras de negocio
que no se puedan comprobar; se describe **alcance funcional**.

### Greek Gym — PUBLICADO — https://greekgym.mx
- Gimnasio con dos sucursales en Puebla.
- Construido: sitio público (sucursales, disciplinas, coaches, membresías) +
  reservas de clase por WhatsApp + **sistema administrativo** con tres
  perfiles (Super Admin, Admin de sucursal, Cajero/Recepcionista), punto de
  venta, catálogo de productos y membresías, inventario y corte de caja.
- Idea fuerza: *las dos caras del mismo negocio, la pública y la interna*.
- Material: video del sitio (35.7 s), video del sistema admin (38.2 s),
  stills, 3 capturas reales del sitio en alta (1674 px) en los originales.
- Cuidado: no debe dominar visualmente el sitio (el borrador anterior lo hizo).

### Las Frescas — PUBLICADO — https://lasfrescas.vercel.app
- Barras de paletas y snacks para eventos, CDMX.
- Construido: sitio comercial + catálogo + **cotizador interactivo**
  (el cliente configura su barra antes de escribir) + solicitud de servicio.
- Idea fuerza: *una cotización que antes era una conversación larga por
  WhatsApp ahora la arma el cliente solo*.
- Material: video del recorrido completo (58.8 s, 960×540), poster.

### Llevelín — DESARROLLO TERMINADO / PRÓXIMO LANZAMIENTO — sin URL pública
- Supermercado nuevo en México (con app de delivery propia).
- Construido por USERS: **punto de venta** para cajas, autocobro e islas de
  atención (venta por peso).
- Siempre etiquetado como "próximo lanzamiento". **No inventar URL, no
  enlazar, no presentarlo como producción pública.**
- Material: clips de caja, inventario, preview (960×602). El clip de
  *reporte* muestra cifras de prueba: **no usar como métrica**. El material
  no muestra autocobro ni islas: no etiquetarlo así.

### No usar sin nueva autorización
Mi Chulita, Sigma, Hot Legs Cardio (logos existen, relación sin confirmar).

### Testimonios
`components/sections/Testimonials.tsx` tiene dos (Greek Gym "Alexis N." y Las
Frescas) en versión editada. Solo se usan si son reales y autorizados;
confirmar antes de darles protagonismo.

---

## 4. Inventario de recursos visuales

Originales (no modificar nunca, no copiar en masa):
`/Users/hazamunguia/Desktop/WBTF/WebAssetsUsers`
(los documentos viejos citan `~/Desktop/WebAssetsUsers`: esa ruta ya no
existe). Derivados web, solo los que se usen, dentro de `public/`.

| Estado | Recursos |
|---|---|
| ✅ Usables (reales) | `public/imgs/video/{greekgym,greekgym-admin,lasfrescas}.{mp4,webm}` + posters/stills · `public/imgs/projects/llevelin/{caja,inventario,preview}.{mp4,webm,-poster.webp}` · originales `seleccion-greekgym/*.png` (1674×889) · logos `public/imgs/clients/{greekgym,lasfrescas,llevelin}.webp` · marca `public/logos/imagotipo_user*.svg`, `isotipo_user*.svg` |
| ⚠️ Con restricción | `llevelin/reporte*` (cifras de prueba) · `motor-analisis.webp` (datos ficticios de demo: válido solo dentro de MotorCTA, no como evidencia de cliente) |
| ⛔ Prohibidos | `fotos-haza/*` (generadas por IA) · `Gemini_Generated_Image_*`, `unnamed.jpg` (IA) · `bg-img-7.webp` (mockup) · `videos/posLlevelin.mp4` y `videos/sysadmingym.mp4` (composición IA/stock + prototipo de Figma) · todo `imagenes/*`, `pexels-*`, `img-*`, `sec-1-portrait*`, `bg-img-3*` (stock) · captura de testimonios de VidaClínica/CotizaPro |

**Carencias que limitan el wow:** no existe fotografía real de negocios,
clientes ni de Haza. Los videos/capturas reales están a 960 px (se ven suaves
en retina). Se recomienda: (a) recapturar los 3 proyectos a 1920 px y grabar
videos limpios de 6–10 s por momento clave; (b) sesión fotográfica real
(Haza trabajando, negocios de clientes, manos usando el POS). Mientras no
existan, **el wow tiene que salir de tipografía, interacción y movimiento de
interfaces reales — nunca de imágenes generadas**.

---

## 5. Lo que ya se intentó y por qué no funcionó (aprendizaje obligatorio)

Intento D3.1 (sin commit, en `components/sections/Hero.tsx` + tokens en
`app/globals.css`): fondo carbón, verde como acento, titular grande, collage
asimétrico de tres capturas con leyendas monoespaciadas numeradas 01/02/03,
etiquetas "Publicado / Próximo lanzamiento". El usuario lo rechazó: **correcto
pero predecible, sin momento wow**.

Diagnóstico con la guía de frontend-design: el resultado cae en casi todos
los *defaults* que hoy delatan una página generada:

- casi negro + un único verde ácido como acento;
- eyebrow en mayúsculas con tracking amplio sobre el titular;
- etiquetas en monoespaciada para metadatos, unidas con separadores;
- numeración 01/02/03 sobre contenido que **no es secuencia**;
- flecha "→" pegada a cada botón;
- capturas en marcos con bordes finos (estética "portafolio de agencia");
- un solo color de acento en una palabra/punto del titular.

**Regla para el siguiente intento:** el verde `#4cfc0f` es la marca (está en
el logo) y se queda, pero su *uso* debe ser característico de USERS, no el
cliché "fondo negro + neón". Cada elemento estructural (número, etiqueta,
borde) debe codificar información real o desaparecer.

---

## 6. Qué significa "momento wow" aquí (criterios verificables)

1. **Ocurre en los primeros 3 segundos** sin que el usuario tenga que
   descubrirlo, y se entiende sin leer.
2. **Es sobre el negocio del visitante, no sobre nosotros.** Lo ideal es que
   el visitante *haga algo* (elegir su giro, tocar, arrastrar, escribir) y la
   página responda con evidencia real relevante.
3. **Usa material real** (interfaces y videos de proyectos reales, la marca
   USERS, tipografía). Cero imágenes generadas, cero dashboards inventados.
4. **Funciona igual de bien en móvil** (diseñado para el pulgar, no reducido
   del desktop) y degrada con elegancia con `prefers-reduced-motion`, sin JS
   o en conexiones lentas.
5. **Conduce a la conversión**: el momento wow termina en (o es) el inicio del
   análisis.
6. **No castiga el rendimiento**: LCP < 2.5 s en 4G móvil, CLS < 0.1, INP <
   200 ms. Nada pesado antes del primer contenido útil.
7. **Uno solo y orquestado.** Un momento memorable; el resto del sitio
   tranquilo y disciplinado. Nada de fade-up en cada sección.

### Conceptos candidatos (a validar con la investigación — §11)

- **A. "Tu negocio, por fuera y por dentro."** El hero muestra la cara
  pública de un negocio real (sitio de Las Frescas / Greek Gym) y, con scroll
  o gesto, la "abre" para revelar el sistema que lo opera (cotizador, POS,
  admin). Literaliza lo que USERS hace: la parte que ve tu cliente y la que
  usa tu equipo.
- **B. "El análisis empieza en el hero."** La primera pantalla pregunta
  *¿Qué tipo de negocio tienes?* (las mismas opciones del Motor: restaurante,
  tienda, servicios, fitness, clínica, eventos, B2B…). Al elegir, la página se
  reconfigura: titular, caso real más cercano y el problema típico de ese
  giro; el CTA continúa el análisis con lo ya respondido. Wow + conversión en
  el mismo gesto. *Requiere tocar el Motor para aceptar datos precargados →
  necesita autorización (hoy `/analisis` no lee parámetros).*
- **C. "Una jornada de un negocio real."** Narrativa por scroll de un día de
  operación (llega un cliente → cotiza/reserva → paga en caja → el dueño ve
  su corte) contada con clips reales de los tres proyectos, como un
  documental de interfaz.

La investigación debe decidir cuál (o qué combinación) ofrece más wow y más
conversión para este público, con qué técnica y con qué costo de rendimiento.

---

## 7. Estado técnico (lo que hay que saber antes de programar)

- **Stack:** Next.js `^16.3.5` (App Router, Turbopack), React 19.2, TS,
  Tailwind v4 (config solo en CSS, `app/globals.css`), shadcn base-nova sobre
  `@base-ui/react` (no Radix), Supabase SSR, Vercel.
- **Next 16 tiene cambios de ruptura:** consultar
  `node_modules/next/dist/docs/` antes de escribir código. Ej.: en
  `next/image`, `priority` está obsoleto → usar `preload` o
  `loading="eager"` + `fetchPriority="high"`.
- **Fuentes:** DM Sans + JetBrains Mono vía `next/font/google` con
  `display: "optional"` (decisión deliberada contra CLS en `app/layout.tsx`).
  Cambiar de tipografía es posible (el brief lo pide distintivo), pero
  manteniendo la estrategia anti-CLS.
- **Tokens:** `app/globals.css` tiene tokens shadcn neutros y, sin commit,
  un bloque `@theme` de marca (`ink`, `ink-2`, `ink-3`, `line`, `paper`,
  `quiet`, `signal`). Los componentes viejos hardcodean ~900 colores
  (`#4cfc0f` ×420): migrar gradualmente, nunca en masa.
- **Animación:** sin librerías de animación instaladas (solo `tw-animate-css`).
  Existe `components/site/SmoothScroll.tsx` (scroll suavizado propio).
  Opciones sin dependencias: CSS scroll-driven animations
  (`animation-timeline: view()/scroll()`), View Transitions API,
  `IntersectionObserver`, `<video>` controlado por scroll. **Añadir GSAP,
  Motion, Lenis, Three.js, Rive, Lottie, etc. requiere justificación y
  autorización explícita** (`ENGINEERING_RULES.md` → Dependencies).
- **Header:** `components/site/Header.tsx`, fijo, transparente sobre el hero y
  blanco al hacer scroll; nav Soluciones · Proyectos · Productos · Nosotros ·
  Contacto + CTA verde + WhatsApp.
- **Componentes reutilizables:** `components/ui/{MediaFrame,LazyVideo,
  BrowserFrame,GhostButton,EditorialCover}`. Código muerto (sin imports) en
  `components/sections/`: Blog, Capacidades, CasoDestacado, ClientLogos,
  Differentiators, FAQ, Manifesto, Mantenimiento, Oferta, Portfolio, Process,
  Productos, Progresion, Services, StackVisual, Team, TrustStrip, y
  `components/ui/ProjectAsset`.
- **Home actual (`app/page.tsx`):** Header, Hero, Capas, Niveles (precios —
  excluido por dirección), CasosHome, ProductosUsers (ACTIIVA — excluido),
  ComoTrabajamos, Equipo, CentroAtencion (soporte — excluido), MotorCTA,
  Testimonials, FinalCTA, Footer, `AuthHashRedirect` (no quitar).
- **Rutas públicas:** `/`, `/analisis`, `/soluciones` (+ cotizadores-digitales,
  desarrollo-web, portales-para-clientes, punto-de-venta-a-medida,
  software-a-medida), `/proyectos` (+ greek-gym, llevelin, las-frescas),
  `/productos`, `/nosotros`, `/contacto`, `/blog` (+ slugs), `/ayuda`,
  `/centro-de-atencion`, `/aviso-de-privacidad`, `/hola`, `/llms.txt`.
  SEO: `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, JSON-LD en layout.
- **Desarrollo local:** no hay `.env.local`. Para ver la home en local hay que
  pasar variables **ficticias** solo al proceso
  (`NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:9
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_dummy
  SUPABASE_SECRET_KEY=<valor-ficticio>`; la última solo para `next build`).
  Puertos 3000–3002 y 543xx ocupados por otros proyectos (CotizaPRO,
  ACTIIVA): usar otro (p. ej. 3117). Nunca tocar esos stacks.
- **Verificación visual obligatoria:** Playwright MCP (guarda capturas dentro
  del repo: moverlas al scratchpad y borrar `.playwright-mcp/` al terminar).
  Revisar 375, 390, 768, 1024, 1440, 1920.

---

## 8. Reglas no negociables

1. **No inventar:** contenido, métricas, testimonios, logos, interfaces,
   capacidades, URLs. Si falta, se marca como pendiente.
2. **No tocar sin autorización específica:** Supabase (schema/migraciones/
   Auth), CRM (`app/crm`), portal (`app/cuenta`), auth (`app/acceso`,
   `app/auth`), APIs, Motor de Análisis, formularios, variables de entorno,
   Vercel, WBTF Platform, USERS Core, ACTIIVA, ADA.
3. **Git:** revisar `git status` antes de editar; preservar cambios ajenos;
   nunca `reset --hard`, `clean`, `checkout --`; commits pequeños solo con lo
   del slice; **no push, no merge, no deploy sin autorización explícita.**
4. **Slice por slice:** detenerse y reportar al final de cada uno; no avanzar
   sin aprobación.
5. **Assets:** originales intocables; solo derivados usados; revisar
   `ASSET_MANIFEST.md` antes de usar cualquiera.
6. **Seguridad/privacidad:** nunca imprimir secretos, claves, cookies ni PII
   de leads.
7. **Accesibilidad y calidad:** AA de contraste, foco visible, objetivos
   táctiles ≥ 44 px, sin overflow horizontal, `prefers-reduced-motion`,
   navegable con teclado, dimensiones reservadas (sin CLS).

---

## 9. Arquitectura de la home (borrador a refinar con la investigación)

Orden emocional aprobado: **comprensión → deseo → confianza → evidencia →
conversión.** Cada sección tiene un solo trabajo y un siguiente paso claro.

| # | Sección | Trabajo | CTA |
|---|---|---|---|
| 1 | Hero / momento wow | Entender USERS en < 10 s y sentir "esto es para mí" | Analizar mi negocio · (WhatsApp) |
| 2 | Prueba inmediata | Negocios reales que ya confían (compacta) | — |
| 3 | Qué cambia en tu negocio | Tres resultados, no servicios: *que te encuentren* · *que operes mejor* · *que tus clientes hagan más* | Ver ejemplo real |
| 4 | Evidencia: proyectos reales | Greek Gym, Las Frescas, Llevelín con el mismo peso; por fuera y por dentro | Ver el proyecto |
| 5 | Cómo trabajamos | Entendemos → Diseñamos → Construimos → Acompañamos; baja el miedo a "esto va a ser complicado" | Empezar por el análisis |
| 6 | Quién está detrás | Haza, humano y cercano (bloqueado hasta tener foto real) | Escribirle por WhatsApp |
| 7 | Testimonios | Solo reales y autorizados (puede omitirse) | — |
| 8 | Objeciones / FAQ | Costo, tiempos, "ya tengo algo", "no soy técnico" | — |
| 9 | Cierre | "Analicemos tu negocio" | Analizar mi negocio · WhatsApp |

Fuera de la home por dirección actual: precios (`Niveles`), soporte
detallado (`CentroAtencion`), ACTIIVA/productos internos (`ProductosUsers`).

---

## 10. Sistema visual: punto de partida y libertad

Fijo: logo/imagotipo USERS, verde `#4cfc0f` como color de marca, respeto a
`DESIGN_DIRECTION.md` (editorial, documental, humano, tangible, preciso;
interfaces reales; espacio negativo; tipografía protagonista; sin SaaS
genérico, sin glassmorphism, sin grids de cards, sin pills de relleno).

Libre (y se espera una propuesta con criterio, no defaults):
- tipografía display (DM Sans es neutra; se puede proponer otra con carácter,
  sin regresión de CLS);
- relación claro/oscuro entre secciones (no está obligado a ser todo negro);
- forma de usar el verde como firma (no como "neón sobre negro");
- sistema de movimiento (un momento orquestado, interacciones que responden
  al usuario).

Proceso exigido para cualquier propuesta visual (guía frontend-design):
1. Plan compacto: paleta (4–6 hex con nombre), tipografías y roles, layout en
   prosa + wireframe ASCII, principios.
2. Revisar el plan contra este brief y contra los *defaults* de §5; corregir
   lo genérico y explicar el cambio.
3. Construir. 4. Capturar y criticar en móvil y desktop. 5. Quitar un
   accesorio antes de entregar.

---

## 11. Plan de investigación profunda (antes de diseñar)

Preguntas que la investigación debe responder con fuentes:

1. **Referentes de wow:** ¿qué sitios de estudios de tecnología/producto y de
   empresas de software (premiados en Awwwards, FWA, CSSDA, Godly, SiteInspire
   2024–2026) logran un momento memorable en móvil *y* desktop con material
   real de producto? ¿Qué técnica usan y qué costo de rendimiento tiene?
2. **Hero interactivo vs. hero narrativo:** evidencia sobre heros
   interactivos/personalizados (elige tu industria, quiz, demo en vivo) frente
   a heros estáticos en conversión B2B/PyME.
3. **Conversión para PyMEs en México/LatAm:** rol de WhatsApp como CTA,
   confianza (casos, fundador visible, testimonios), mostrar o no precios,
   longitud de formularios/quiz como lead magnet, objeciones típicas.
4. **Arquitectura de landing de servicios que convierte:** orden de
   secciones, densidad de CTA, prueba social, FAQ, "cómo trabajamos",
   benchmarks de agencias/estudios que venden a PyMEs.
5. **Técnica sin dependencias:** estado 2026 de CSS scroll-driven animations,
   View Transitions, video controlado por scroll, `IntersectionObserver` en
   Safari/Chrome/Firefox móviles; cuándo sí vale la pena una librería.
6. **Rendimiento del wow:** presupuestos de LCP/INP para heros con video o
   interacción en móvil; patrones de carga progresiva.
7. **Tipografía y color con carácter** para una marca tecnológica mexicana
   con verde eléctrico, evitando los clichés actuales.

Entregable de la investigación: un plan **sección por sección** (objetivo,
contenido real, copy propuesto, visual/interacción, comportamiento móvil vs.
desktop, CTA, métrica) + recomendación de concepto wow + lista de assets a
producir + decisiones para el usuario.

---

## 12. Decisiones abiertas para Haza

1. Concepto wow (A, B, C o combinación) — tras la investigación.
2. ¿Se autoriza modificar el Motor para aceptar respuestas precargadas desde
   el hero (concepto B)?
3. ¿Se autoriza alguna dependencia de animación si la investigación lo
   justifica?
4. ¿Se cambia la tipografía display?
5. ¿"Productos propios" se comunica en la home? ¿Cuáles y cómo, sin
   contradecir la separación de ACTIIVA/ADA/WBTF/USERS Core?
6. ¿Precios o rangos visibles? (Hoy la dirección dice que no.)
7. Producción de material: recaptura en alta de los 3 proyectos, clips
   cortos, sesión fotográfica real (Haza y negocios).
8. Testimonios: ¿los dos actuales son reales y están autorizados?
9. Qué hacer con el intento D3.1 sin commit (descartarlo o usarlo como base
   técnica de tokens).
