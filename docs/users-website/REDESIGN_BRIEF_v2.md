# REDESIGN_BRIEF_v2 — users.mx

> Versión 2 del brief maestro. **Extiende y, donde haya conflicto, reemplaza** a `REDESIGN_BRIEF.md` (no se modifica el original).
> Lo que el v2 no menciona, sigue vigente tal como está en el original (stack, reglas de git, reglas de assets, límites de autorización).
> Fecha: 2026-11-15 · Autor de las decisiones: Haza Munguía · Estrategia: Claude (chat) · Implementación: Claude Code

---

## 0. Qué cambió respecto al v1 (léelo primero)

1. **El sitio ya no se apoya en casos de clientes.** Hay poco historial. La prueba del sitio es el **Motor de Análisis** (producto real de USERS) y una historia impecable, no un portafolio.
2. **El momento wow de la cortina metálica revela una pregunta real del Motor**, no una captura de un sistema de cliente.
3. **El producto cambia de "sitio web por $12k" a planes mensuales acumulativos** (Vende → Ordena → Equipo → A medida), sin cuota de arranque.
4. **El diferenciador es una frase**: *"Te damos un espacio para optimizar tu operación y tus ventas, no solo para tener página."* Todo el copy se ordena alrededor de ella.
5. **El Motor v2 recomienda el plan** a partir de las respuestas que ya da el usuario, y se amplía con una rama para startups/emprendedores.
6. **Públicos prioritarios, en este orden**: emprendedores y vendedores pequeños que quieren vender en línea → pequeñas empresas con operación manual → startups. (Es quien realmente escribe a USERS hoy.)

---

## 1. Misión del rediseño

Un sitio editorial, de nivel premio de diseño 2027, que **convierta** a PyMEs, emprendedores y startups mexicanas.
Conversión primaria: **empezar el Motor de Análisis (`/analisis`)**. Secundaria: **WhatsApp +52 56 1293 4010**.
Si una decisión de diseño compite con la conversión, gana la conversión. Si compite con la verdad, gana la verdad.

## 2. Principios no negociables (se suman a los del v1)

- **Cero invención.** No cifras, clientes, testimonios, premios, plazos ni capacidades que no estén respaldados. Lo no verificado se escribe en condicional o no se escribe.
- **Cero claims de ahorro/ROI** ("aumenta tus ventas 40 %") salvo que Haza aporte datos propios.
- **Tono**: tú, directo, cálido, sin jerga de software ("optimizar", "ecosistema", "soluciones"). Se habla de cobros, citas, pedidos, inventario, WhatsApp, cierre de caja.
- **Precios visibles.** Hay evidencia de que la transparencia de precio aumenta la confianza; el sitio muestra planes y precios.
- **Cortina primero, contenido después**: el titular y el botón principal se renderizan en servidor y son visibles sin JS.
- **Las etiquetas de evidencia** `[sólida] / [proveedor] / [inferencia]` del reporte de investigación se respetan al usar cualquier dato; **ningún dato `[inferencia]` o `[proveedor]` se publica como hecho en el sitio**.

## 3. Espina narrativa (storytelling)

Tesis en una línea: **la mayoría de los negocios mexicanos no necesitan "una página"; necesitan dejar de operar con cuadernos, WhatsApp suelto y memoria.**

Arco del home (cada sección responde una pregunta del visitante):

1. *¿Esto es para mí?* → Hero con la pregunta real del Motor.
2. *¿Entienden mi negocio?* → Pantalla "¿Qué tipo de negocio tienes?" (8 giros), lenguaje de su día a día.
3. *¿Qué cambia de verdad?* → Antes/después de la operación (no de la web): cobros, agenda, inventario, pedidos.
4. *¿Cómo funciona?* → Pasos simples: respondes → recibes diagnóstico → eliges plan → arrancamos.
5. *¿Cuánto cuesta?* → Los 4 planes acumulativos, precios visibles.
6. *¿Por qué ustedes?* → Diferenciador: espacio para operar y vender, mensual, sin letra chica, con seguimiento.
7. *¿Qué tan en serio es?* → Evidencia honesta y pequeña (ver §9).
8. *¿Qué pasa si dudo?* → FAQ real (pagos, contrato, qué incluye, qué no).
9. *¿Qué hago ahora?* → Cierre: "Analizar mi negocio" + WhatsApp.

## 4. Productos y precios (DECISIÓN CERRADA)

Planes **acumulativos**: cada uno = el anterior + un bloque. **Sin cuota de arranque en ninguno.** Precios mensuales (IVA: ver §12).

| Plan | Qué incluye | Mensual | Tope de horas (contrato) |
|---|---|---|---|
| **Vende** | Presencia online completa: catálogo, ventas en línea, pagos en línea, gestión de envíos, panel administrativo, botón de WhatsApp | **$790** | 6 h |
| **Ordena** | Todo Vende + caja, cotizador/reservas, inventario, reportes | **$1,500** | 12 h |
| **Equipo** | Todo Ordena + perfiles de usuario, sucursales, corte de caja | **$3,900** | 18 h |
| **A medida** | Integraciones, portal de clientes, app | **desde $7,500**, cotizable | según cotización |

Reglas de producto:

- **Las horas son un tope de contrato, no se publican en el sitio** y no son acumulables entre meses. En el sitio se habla de *"seguimiento y mejoras continuas"*, no de horas.
- **Hora extra**: $600 MXN (solo contrato / cotización; no en el sitio).
- **Pagos**: preferir **SPEI / domiciliación**; tarjeta opcional (comisiones 3–4 %, y el efectivo/transferencia domina). El sitio no promete "paga con cualquier tarjeta".
- **No se adopta "precio fundador"** por ahora.
- El copy dice qué ES cada plan en términos de operación ("cobra, agenda y controla tu inventario"), no listas de funciones técnicas.

## 5. Hero (Slice 2) — la cortina que revela el Motor

- **Mecánica**: la cortina metálica (CSS puro: `clip-path`, `@starting-style`, `animation-timeline` donde haya soporte, View Transitions con `<ViewTransition>` de React). Al "subir", revela **la primera pregunta real del Motor** ya interactiva.
- **Debe funcionar sin JS, con `prefers-reduced-motion` y con Save-Data**: estado final estático (cortina arriba, pregunta visible).
- **LCP = titular de texto renderizado en servidor.** Sin video como LCP. Video, si se usa, es extra opcional y **nunca** controlado por scroll.
- **Botón principal siempre en la primera pantalla**: "Analizar mi negocio". WhatsApp, secundario y discreto.
- **Un solo verde intenso** (Señal `#4CFC0F`) como marcatextos/área, nunca como texto sobre claro (contraste 1.21:1).
- **Prohibido** (lo que se rechazó en D3.1): fondo negro + verde neón, etiquetas en mayúsculas con tracking, numeración 01/02/03 decorativa, ventanas falsas con puntitos, flechas "→" como decoración.
- Titular: propuesta inicial (Haza aprueba o ajusta en el Slice 2):
  *"Deja de operar con cuadernos y WhatsApp. Cuéntanos cómo vendes y te decimos qué te falta."* — **borrador, no final.**
- **Meta de rendimiento (Android barato, 4G prepago)**: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. Medir, no suponer.

## 6. Motor de Análisis v2 (Slice 3) — AUTORIZADO a modificar

**Autorización explícita de Haza**: se puede cambiar todo lo necesario del Motor (`lib/motor/*`, `app/analisis/*`, componentes del Motor). Debe ser un súper wow y responder las inquietudes reales de PyMEs, emprendedores y startups.

**Sigue requiriendo autorización específica y separada** (no asumir): cambios de **esquema de Supabase**, variables de entorno, configuración de Resend, Vercel/deploy, CRM/portal/auth/APIs ajenas al Motor.
Si guardar campos nuevos exige cambiar esquema, **parar y reportar**; mientras tanto, los campos nuevos viajan solo en cliente/diagnóstico o en un campo JSON ya existente si lo hay (verificar, no suponer).

### 6.1 Cambios de contenido
- **Pregunta de etapa/tipo** (nueva, al inicio): "¿En qué punto estás?" → *Aún no vendo / Vendo por redes y WhatsApp / Tengo un negocio establecido / Tengo una startup o producto digital*. Define la rama (startup/emprendedor vs. negocio establecido).
- **Rama startup/emprendedor**: preguntas sobre validación, canal de venta, y qué necesita para vender ya (catálogo, cobro, envío). Sin jerga de inversionistas.
- **Pregunta opcional de disposición a pagar** (rangos mensuales, con "prefiero no decir"): sirve para recopilar datos reales, ya que **no existe estudio mexicano** sobre esto. Nunca obligatoria.
- `revenue` sigue siendo opcional (`prefiero-no`); **el precio NO depende de ventas** (decisión cerrada).
- Mantener los ids existentes (`businessName, industry, size, revenue, hasWebsite, acquisition, closeProcess, manualWork, tools, customerAsks, priority, timeline`) salvo necesidad justificada; documentar cualquier cambio.

### 6.2 Recomendación de plan (a partir de respuestas existentes)
Reglas iniciales (ajustables con datos reales):
- **Vende**: vende productos y quiere vender en línea; equipo chico o solo; sin sitio o solo redes; prioridad `vender-mas`.
- **Ordena**: tiene local/servicio con cobros, agenda, inventario o reportes manuales; cotiza a mano.
- **Equipo**: 6+ personas, varias sucursales o varias personas con distintas tareas.
- **A medida**: no encaja en los anteriores o pide integraciones/portal/app.
- El diagnóstico muestra **el plan recomendado con su precio** y explica *por qué* con las propias respuestas del usuario ("dijiste que cobras a mano y llevas inventario en cuaderno…"). Siempre permitir ver los otros planes.

### 6.3 Precarga desde la segunda pantalla
- El giro elegido en la home pasa al Motor por **parámetro de URL**; en el Motor aparece **como respondido y editable**, nunca oculto.

### 6.4 Honestidad del copy
- No prometer duración ("unos 8 minutos") si no se midió; usar "5 pasos · 12 preguntas" mientras sean ciertos (actualizar el conteo si cambia).
- Diagnóstico se calcula **en el navegador**; no decir "análisis con IA" salvo que sea cierto.
- Dejar claro qué datos se guardan y que se notifica a USERS; sin registro previo.

## 7. Arquitectura del home v2 (9 secciones)

1. Hero + cortina + pregunta del Motor
2. ¿Qué tipo de negocio tienes? (8 giros → precarga el Motor)
3. Antes / después de la operación (cuadernos y WhatsApp → un solo lugar)
4. Cómo funciona (4 pasos simples)
5. Planes (Vende · Ordena · Equipo · A medida), precios visibles, lectura acumulativa explícita
6. Por qué USERS (el diferenciador; mensual, seguimiento, sin letra chica)
7. Evidencia honesta (ver §9)
8. Preguntas frecuentes reales
9. Cierre: "Analizar mi negocio" + WhatsApp

Cada sección: copy, móvil, escritorio, CTA y métrica de éxito definida **antes** de implementarse (el reporte de investigación trae la base).

## 8. Sistema visual (se mantiene del v1)

Señal `#4CFC0F` (solo área/marcatextos) · Tinta `#0F140C` · Papel `#F3F0E8` · Monte `#0E2A14` · Hoja `#1A6600` · Piedra `#5C5A52` · Liquen `#A8B3A0`.
Tipografía propuesta: **Big Shoulders + Archivo** → **medir peso real de woff2**; si no cabe en presupuesto, bajar pesos/subconjuntos antes que sacrificar LCP. `display: "optional"`.
Sin librerías de animación nuevas. **Auditar `components/site/SmoothScroll.tsx`** en el Slice 1 (decidir: quitar, o justificar su costo y su compatibilidad con scroll-driven animations y reduced-motion).

## 9. Evidencia sin depender de clientes

- **Greek Gym** (publicado) y **Las Frescas** (publicado): pueden mencionarse con hechos verificables, como pieza pequeña, nunca como "casos de éxito" con métricas inventadas.
- **Llevelín**: "próximo lanzamiento", **sin URL**.
- **El propio Motor** es la prueba principal: el visitante la experimenta en vez de leerla.
- **Testimonios**: solo con autorización escrita del cliente y texto real; si no hay, la sección no los muestra.
- **Foto/rostro de Haza**: pendiente de decisión (ver §12). No usar `fotos-haza` mientras esté en la lista de prohibidos del v1.
- Assets prohibidos/restringidos del v1 siguen igual (Gemini, stock, `posLlevelin.mp4`, `sysadmingym.mp4`, `llevelin/reporte*`; `motor-analisis.webp` restringido).

## 10. Plan de trabajo por slices (parar y reportar al terminar cada uno)

| Slice | Contenido | Autorización |
|---|---|---|
| **1** | Fundamentos: tokens de color/tipografía, medición de fuentes, auditoría de `SmoothScroll`, línea base de rendimiento en móvil | Código de front únicamente |
| **2** | Hero con cortina + primera pregunta del Motor (estado estático incluido) | Front |
| **3** | Motor v2: etapa/startup, recomendación de plan, precarga por URL, pregunta opcional de pago | Motor autorizado; **esquema/env/Resend/Vercel NO** |
| **4** | Secciones 2–4 y 6–7 del home | Front |
| **5** | Planes, FAQ y cierre | Front |
| **Producto** | Pista aparte: Vende → Ordena → Equipo (reutilización de código de clientes previos). Se define con un brief propio; **no se mezcla con el rediseño del sitio** | A definir |

Reglas de ejecución (del v1, resumidas): un slice a la vez; commits pequeños; **sin push, merge ni deploy**; `git status` antes de empezar; nada de `reset --hard`, `clean`, `checkout --`; sin secretos ni PII; AA de accesibilidad, objetivos táctiles ≥ 44 px, `prefers-reduced-motion` respetado. Rama: `feat/editorial-homepage` (confirmar HEAD antes de empezar; el último conocido es `3af9622`).

## 11. Medición

- Conversión primaria: sesiones que **inician** el Motor / sesiones del home; y Motor **completado** / iniciado.
- Secundaria: clics a WhatsApp.
- Técnica: LCP, INP, CLS en datos de campo si hay; si no, en laboratorio móvil con throttling 4G.
- No declarar mejora sin comparación contra la línea base del Slice 1.

## 12. Decisiones abiertas (NO resolver por cuenta propia; preguntar a Haza)

1. **Permanencia**: recomendación de **12 meses mínimos** por el tope de horas sin cuota de arranque. Pendiente de decidir.
2. **IVA y facturación**: ¿precios con o sin IVA? ¿se factura? Mientras no se decida, el sitio **no** dice "IVA incluido" ni "+ IVA".
3. **Cláusula de "uso razonable"** y exclusiones (comisiones de pasarelas, costos de terceros, dominios) — definir en contrato, no en el sitio.
4. **Economía de horas**: con topes de 6/12/18 h y sin arranque, el ingreso por hora usado al tope sería ≈ $132 / $125 / $217; el piso deseado era ≈ $400/h. Es una **inversión asumida por Haza**, a revisar tras los primeros 3 clientes.
5. **Capacidad**: ~45 h de entrega al mes ⇒ ~7 clientes Vende, o ~3–4 Ordena, o ~2–3 Equipo si usan el tope completo. Definir cuándo se cierra el cupo o se contrata apoyo.
6. Foto/rostro de Haza en el sitio · testimonios (autorización) · titular final del hero.

## 13. Qué debe reportar Claude Code al terminar cada slice

1. Qué cambió (archivos) y qué **no** se tocó.
2. Evidencia: capturas móviles + escritorio, y medición de rendimiento (antes/después).
3. Qué copy es borrador y requiere aprobación.
4. Cualquier cosa que haya requerido autorización y se haya detenido.
5. Siguiente slice propuesto — **sin empezarlo**.
