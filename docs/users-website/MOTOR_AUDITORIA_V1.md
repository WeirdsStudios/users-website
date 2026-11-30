# Motor de Análisis — especificación final (V1.2)

> Fecha: 2026-11-25 · Estado: **APROBADO por Haza** (ronda 2). Base: código de `feat/users-fotos-v1` (`lib/motor/*`, `components/motor/DiagnosisView.tsx`, `app/analisis/*`, `app/api/analisis/*`) contra `CATALOGO_SERVICIOS_V2.md` y `COPY_DECK_V2.md`.
> Implementa Claude Code con `PROMPT_CC_MOTOR.md`. Este documento es la fuente de verdad: textos, reglas y pruebas.

## 1. Veredicto

El Motor está bien construido (cada pregunta alimenta una dimensión, el diagnóstico es explicable, no inventa cifras). Pero fue escrito para la escalera vieja y no conoce lo nuevo: no sabe que existe la consultoría, no distingue una tienda sencilla de una plataforma, sigue recomendando ACTIIVA y su regla de Plataforma no es la del catálogo.

**Qué no se toca:** los 5 pasos, las 6 dimensiones, los 4 estados, el cálculo en el navegador, que los datos de contacto se pidan después del resultado, el rechazo a inventar cifras de ROI, `podriaEscalar`, y la regla «cada pregunta declara `feeds`».

## 2. Correcciones obligatorias

| # | Hallazgo | Dónde | Ajuste |
|---|---|---|---|
| 1 | `web-activa` en `OfferId`, 12 puntos de `diagnose.ts`, `types.ts`, `analytics/events.ts` y en leads ya guardados. | `lib/site-config.ts`, `lib/motor/*`, `lib/analytics/events.ts` | Renombrar a `sitio-funcional`. Los leads viejos guardan `"web-activa"`: crear `normalizeOfferId()` (`web-activa` → `sitio-funcional`) y usarla en CRM, correo y embudo. |
| 2 | Precios viejos (12,900 y 39,900). | `lib/site-config.ts` | Sitio Funcional 8,900 · Plataforma 18,900 · App a medida sin precio de lista (`null`). Añadir `offerLabelIva(id)` → «$8,900 MXN, IVA incluido»; para App a medida devuelve «A cotizar tras revisar tu proceso». (Ajuste 2026-11-25.) |
| 3 | ACTIIVA como recomendación (`category: "product"`). | `diagnose.ts`, `types.ts`, `DiagnosisView.tsx`, `MotorClient.tsx`, `calcular/route.ts`, `lib/whatsapp.ts` | Quitar el bloque, el campo `product`, la nota «está en desarrollo» y la clave `actiiva`. Dejar de enviar `producto`; la columna histórica se conserva. Fitness pasa por las reglas normales (ver §4.3). |
| 4 | La regla Plataforma no es la del catálogo. | `necesitaCapaPrivada()` | Reescribir según §4.1. |
| 5 | No existe la tienda sencilla. | `funcionAcotada()` | Añadirla (§4.2). |
| 6 | Enlaces de «Por dónde empezar» incoherentes (operación siempre → software a medida). | `buildOpportunities()` | Enlace según `rec.offer` (§4.5). |
| 7 | Textos con nombres viejos. | `diagnose.ts` | Usar los textos del §5. |
| 8 | Botones fuera del sistema. | `DiagnosisView.tsx`, `MotorClient.tsx` | «Platicar mi diagnóstico con un experto» y «Platicarlo por WhatsApp». |
| 9 | Metadata dice «12 preguntas». | `app/analisis/layout.tsx` | Quitar el número o calcularlo de `QUESTIONS.length`. |
| 10 | El correo interno muestra el id crudo. | `calcular/route.ts` | Nombre legible del nivel y consultoría sugerida. |
| 11 | La API **descarta** cualquier campo que no esté en `CAMPOS_NEGOCIO`. | `calcular/route.ts` | Añadir `siteDoes`, `catalogSize` y `pricingClarity`; si no, las respuestas nuevas se pierden al guardar el lead. |

## 3. Preguntas nuevas y opciones nuevas

Todas declaran `feeds`. Se añade `showIf?: (a: Answers) => boolean` al tipo `Question`; `questionsForStep`, `requiredForStep` e `isStepComplete` deben respetarlo (una pregunta oculta no es obligatoria ni se envía).

**P-A · `siteDoes`** — paso 4 (Tus clientes) · multi · obligatoria · `feeds: presencia, clientes, operacion`
- Pregunta: **«¿Qué quieres que haga tu sitio por ti?»**
- Por qué: «Lo que elijas define qué tan grande es el proyecto: una sola función cabe en un sitio; varias, o cuentas de usuario, piden una plataforma.»
- Opciones: `informar` Que me encuentren y me contacten · `cotizar` Que el cliente cotice solo · `vender` Vender y cobrar en línea · `citas` Recibir solicitudes de cita · `reservar` Reservas con calendario y recordatorios · `cuentas_clientes` Que mis clientes entren con su cuenta · `panel_equipo` Que mi equipo administre con permisos por puesto

**P-B · `catalogSize`** — paso 4 · single · obligatoria solo si `siteDoes` incluye `vender` (`showIf`) · `feeds: clientes, escalabilidad`
- Pregunta: **«Más o menos, ¿cuántos productos venderías?»**
- Opciones: `hasta10` Hasta 10 · `mas10` Más de 10

**P-C · `pricingClarity`** — paso 5 (Prioridad), antes de `priority` · single · obligatoria · `feeds: adquisicion, escalabilidad`
- Pregunta: **«¿Qué tan claro tienes cuánto cobrar y qué ofrecer?»**
- Por qué: «A veces el primer paso no es construir nada, sino ordenar precios y oferta.»
- Opciones: `claro` Lo tengo claro · `duda` Dudo de mis precios o de mis paquetes · `margen` No sé cuánto me deja cada venta

**Opciones nuevas en preguntas existentes**
- `industry`: `belleza` Belleza y bienestar · `educacion` Educación y academias (añadir también a `GIRO_LABEL`: «negocio de belleza», «negocio educativo»).
- `priority`: `no-se` **No sé por dónde empezar**.
- `customerAsks`: `pago` **Quieren pagar o apartar en línea**.

Señales nuevas en `collectSignals()` (cada una con su frase de evidencia):
- `pricingClarity = duda` → adquisicion +2 «Dudas de tus precios o de tus paquetes, y eso frena que cierres ventas con seguridad.»
- `pricingClarity = margen` → adquisicion +2, escalabilidad +2 «No sabes cuánto te deja cada venta, así que crecer a ciegas es un riesgo.»
- `siteDoes` con 2 o más funciones además de `informar` → clientes +1 «Quieres que tu sitio haga varias cosas a la vez.»
- `customerAsks = pago` → clientes +1 «Tus clientes quieren pagar o apartar sin pedirte datos por mensaje.»
- `priority = no-se` → ninguna dimensión; solo dispara consultoría (§6).

## 4. Reglas de recomendación

### 4.1 Nivel (Sitio Funcional vs Plataforma vs App a medida)
Definiciones: `funciones` = opciones de `siteDoes` distintas de `informar`. `cuentas` = `siteDoes` incluye `cuentas_clientes`, `panel_equipo` o `reservar`. `muchos` = `catalogSize === "mas10"`.

`necesitaCapaPrivada()` devuelve true si: `cuentas`, o `muchos`, o `funciones >= 3`, o (reglas actuales) `customerAsks` incluye `estado`, o 2+ procesos persistentes a mano, o 1 persistente con operación en prioridad y 3+ procesos, o operación en prioridad con equipo de 6 o más.
**Lo pedido explícitamente gana sobre «presencia primero»:** si `cuentas`, `muchos` o `funciones >= 3` es true, no se aplica `presenciaPrimero`; quien lo pidió lo pidió, aunque no tenga sitio todavía. (Ajuste V1.2, 2026-11-25: se agregan `muchos` y `funciones >= 3` a la regla, que antes solo cubría `cuentas`; lo detectó la prueba 2.)
**Lo pedido explícitamente gana sobre «no hay nada que construir»:** el resultado `no_custom` no se emite si `siteDoes` incluye cualquier opción distinta de `informar` (cuentas, ventas, reservas, cotizar, citas, catálogo, captación). Un negocio ordenado que pide algo concreto recibe la recomendación de ese nivel, nunca «nada que construir». (Ajuste V1.2.)
- 2 funciones sin cuentas y sin productos de más → **Sitio Funcional**, y el cuerpo menciona la segunda función como extra: «La segunda función se suma como extra ($3,500 MXN, IVA incluido).» (el precio sale de `siteConfig`, no se escribe a mano).
- `evidenciaDeApp()` no cambia.

### 4.2 Función del Sitio Funcional (`funcionAcotada`), en este orden
1. `siteDoes` incluye `vender` y no `muchos` → corta «Tienda sencilla con Mercado Pago» · larga «una tienda sencilla de hasta 10 productos con cobro por Mercado Pago».
2. `cotizar`, o `customerAsks` incluye `precios`, o `closeProcess = manual-cotiza` → cotizador (texto actual).
3. `citas`, o `customerAsks` incluye `disponibilidad` → solicitud de cita (texto actual).
4. `customerAsks` incluye `catalogo` → catálogo administrable (texto actual).
5. Si no hay señal: captación de solicitudes (texto actual).

### 4.3 Fitness (sin ACTIIVA)
Se elimina el bloque de producto. `industry = fitness` se evalúa con las reglas normales; si el resultado es Plataforma, título y cuerpo son los del §5.3 (gestión de gimnasios). Nunca aparece «ACTIIVA» en el resultado.

### 4.4 Caso comparable
`Recommendation` añade `caso?: { slug, name, status }` (`status` viene de `lib/projects.ts`: `operacion`, `pruebas`, `demo` o `desarrollo`). Un caso en `pruebas` se presenta como «Un proyecto de uso interno, ya en pruebas», nunca «en operación»:
- Sitio Funcional con cotizador → `las-frescas` (operación).
- Sitio Funcional con cotizador y cobro en línea → `framestein` (demo).
- Plataforma de gestión / gimnasio → `greek-gym` (operación).
- Plataforma con reservas o citas con perfil → `pitahaya` (demo).
- App a medida → `llevelin` (en pruebas · uso interno).
- Tienda sencilla → sin caso (aún no hay): no se muestra bloque.
Si el slug no existe todavía en `projects.ts`, no se muestra nada (no inventar enlaces).

### 4.5 Enlaces de «Por dónde empezar» (`buildOpportunities`)
Por dimensión y `rec.offer`: presencia → `/soluciones/desarrollo-web`; adquisición → `/soluciones/cotizadores-digitales`; clientes → `/soluciones/portales-para-clientes` si la oferta es Plataforma, si no `/soluciones/cotizadores-digitales`; operación y tecnología → `/soluciones/portales-para-clientes` si Plataforma, `/soluciones/software-a-medida` si App a medida, `/soluciones/desarrollo-web` si Sitio Funcional; escalabilidad sin enlace. Con `offer === null` no se enlaza nada de venta; solo `/consultoria` cuando aplique.

## 5. Textos finales del resultado

### 5.1 Sitio Funcional
- **Tienda sencilla.** Título: «Un sitio con tienda sencilla para vender desde ya». Cuerpo: «Quieres vender en línea y tu catálogo cabe en una tienda sencilla: hasta 10 productos, con cobro por Mercado Pago y un panel para administrar tus pedidos. Es una sola función, así que entra en el Sitio Funcional.» Fase inicial: «Sitio con tu marca y tus productos» · «Carrito y cobro con Mercado Pago» · «Tu panel para pedidos y productos». Evolución: «Más de 10 productos o cuentas de clientes (pasaría a Plataforma)» · «Un cotizador o catálogo como segunda función».
- **Cotizador, cita, catálogo y captación:** se conservan los textos actuales cambiando «Web Activa» por «Sitio Funcional» y quitando «Presencia pública…» donde aparezca.

### 5.2 Plataforma (título · cuerpo)
- **Cuentas o estado del pedido:** «Una plataforma donde tu cliente entre y resuelva solo» · «Pediste que tus clientes o tu equipo entren con su cuenta, y eso ya no cabe en un sitio con una sola función: necesita cuentas, permisos y un registro que siga ahí cada vez que entren.»
- **Más de 10 productos:** «Una tienda completa, con cuentas de clientes e inventario» · «Con más de 10 productos conviene una tienda con cuentas de clientes, historial de compras e inventario, no una tienda sencilla.»
- **Reservas o citas con perfil:** «Una plataforma de reservas con perfil de cliente y panel de gestión» · «Reservas con calendario, un perfil para cada cliente y un panel para administrar la agenda.»
- **Operación pesada:** textos actuales, con «Plataforma» (ya están bien).

### 5.3 Gimnasio o club (Plataforma)
Título: «Una plataforma para gestionar tu gimnasio». Cuerpo: «Socios, accesos, cobros y ventas en un solo lugar, con un sitio que atrae a los nuevos. Es el tipo de proyecto que ya resolvimos con Greek Gym.» Fase inicial: «Acceso para socios y equipo» · «Membresías, cobros y ventas» · «Sitio público conectado». Evolución: «Varias sucursales» · «Tableros y reportes».

### 5.4 Resultado «no hay nada que construir»
Se conserva el texto actual. Si además se dispara una consultoría (§6), debajo aparece su bloque.

### 5.5 Bloque «Punto de partida»
- Mostrar «Nivel recomendado», el nombre y «Desde $X MXN, IVA incluido».
- App a medida: en lugar de «Desde $X», mostrar «A cotizar tras revisar tu proceso.» (no hay precio de lista).
- Tienda sencilla: añadir «Hasta 10 productos.»
- Nota general (se conserva) más: «Todos los precios incluyen IVA.»

### 5.6 Botones y cierre
- Botón del cierre: **«Platicar mi diagnóstico con un experto →»**.
- WhatsApp: **«Platicarlo por WhatsApp»**; el mensaje precargado conserva el formato actual y termina «Quiero platicar este diagnóstico con un experto.»
- Si hay caso comparable: «Mira un proyecto parecido: {nombre} ({En operación | Demo en vivo})» con enlace a `/proyectos/{slug}`.

## 6. Salida nueva: consultoría

`Recommendation` añade `consultoria?: { id, nombre, precio, esMensual, porQue }[]` (máximo 2). Los precios y nombres salen de `siteConfig` (nuevo bloque `consultoria`: 5 servicios con `priceIncIva`), nunca escritos en el Motor.

| Servicio | Se sugiere cuando |
|---|---|
| Sesión de estrategia ($1,490) | `priority = no-se`, o la recomendación es «nada que construir» y `pricingClarity` ≠ `claro`. |
| Pon precio y arma tu oferta ($2,490) | `pricingClarity` es `duda` o `margen`. |
| Plan de marketing a 90 días ($3,490) | Adquisición en prioridad **y** (ya tiene sitio, o invierte en publicidad). |
| Revisión de tu sitio o tienda ($1,990) | `hasWebsite` es `si` o `viejo` **y** (adquisición o clientes en prioridad). |
| Acompañamiento mensual ($2,490/mes) | Recomendación «nada que construir» y `priority` es `crecer` u `ordenar`. Sin cupo limitado. |

Orden de prioridad: el de la tabla; se muestran como máximo dos. Si ninguna regla se cumple, no hay bloque (nunca se rellena).

**Bloque en pantalla** (después de «Nuestra recomendación inicial», antes de «Punto de partida»):
- Eyebrow: **Si quieres ordenar antes de construir**
- Por servicio: nombre, precio «$X MXN, IVA incluido» (o «/mes»), y una línea de por qué (la `porQue`, con la evidencia: «Dijiste que dudas de tus precios.»).
- Si la oferta es Sitio Funcional o Plataforma: «Si después contratas el proyecto dentro de 30 días, lo que pagues de consultoría se descuenta.»
- Botón **«Reservar mi sesión»** → WhatsApp con «Hola, vi la consultoría en users.mx y quiero reservar «{nombre}». Mi referencia del diagnóstico es {ref}.» y enlace «Conocer la consultoría →» a `/consultoria`.

## 7. Correo, CRM y analítica
- El correo interno muestra el nombre del nivel, la consultoría sugerida y el caso comparable; quita `producto`.
- Se guarda `consultoria` (ids) y `caso` (slug) en el mismo JSONB `diagnostico`; no hay migración.
- Evento `analysis_completed`: añadir `consultoria` (ids separados por coma o «ninguna»); `offer` pasa por `normalizeOfferId()`.
- CRM y `app/crm/leads`: mostrar el nombre legible del nivel con la misma función.

## 8. Pruebas (hoy no existe ninguna)
Archivo de pruebas por tabla para `diagnose()`. Defaults comunes: `size 2-5`, `revenue prefiero-no`, `timeline normal`, `pricingClarity claro`.

| # | Perfil | Respuestas clave | Esperado |
|---|---|---|---|
| 1 | Tienda de ropa sin sitio | retail · no · `siteDoes [vender]` · `catalogSize hasta10` | Sitio Funcional, función tienda sencilla, sin caso comparable |
| 2 | Tienda con muchos productos | retail · `[vender]` · `mas10` | Plataforma (tienda completa) |
| 3 | Imprenta que cotiza a mano | servicios · viejo · `closeProcess manual-cotiza` · `[cotizar]` | Sitio Funcional con cotizador; caso `las-frescas` |
| 4 | Cotizador con pago en línea | servicios · `[cotizar, vender]` · `hasta10` | Sitio Funcional + mención de segunda función; caso `framestein` |
| 5 | Consultorio con solicitud de cita | salud · redes · `[citas]` | Sitio Funcional, solicitud de cita |
| 6 | Gimnasio con socios, accesos y cobros | fitness · `[panel_equipo, cuentas_clientes]` · cobros a mano | Plataforma (gimnasio); caso `greek-gym`; **nunca** ACTIIVA |
| 7 | Estudio de belleza con agenda y perfiles | belleza · `[reservar, cuentas_clientes]` | Plataforma (reservas); caso `pitahaya` |
| 8 | Producción con 4+ procesos manuales | b2b · equipo 6-20 · apps sueltas · 4 procesos | App a medida; caso `llevelin` |
| 9 | No sabe por dónde empezar | `priority no-se` | Cualquier nivel coherente **y** consultoría «Sesión de estrategia» |
| 10 | Dudas de precios | `pricingClarity duda` | Consultoría «Pon precio y arma tu oferta» |
| 11 | Todo ordenado, quiere crecer | tools sistema · manual ninguno · `priority crecer` | `no_custom` + consultoría «Acompañamiento mensual» |
| 12 | Lead viejo | oferta guardada `"web-activa"` | `normalizeOfferId` → `sitio-funcional` |
| 13 | Negocio ordenado que pide cuentas | tools sistema · manual ninguno · `[cuentas_clientes]` | **No** `no_custom`; Plataforma |

**Regla para las pruebas:** si una prueba no da lo esperado, no se cambia la prueba para que pase: se reporta el caso con las respuestas y se propone el ajuste a la regla.

## 9. Criterio de «terminado»
`npx tsc --noEmit`, `npm run lint` y las pruebas del Motor pasan; ninguna aparición de «Web Activa», «web-activa» (fuera del mapa de compatibilidad), «ACTIIVA» o «producto» en `lib/motor`, `components/motor`, `app/analisis` y `app/api/analisis`; el flujo completo se recorre en el navegador con tres perfiles distintos.

## 10. Fase 4 — flujo del Diagnóstico (cambios)

- **Pasos (5):** 1 Tu negocio (giro) · 2 Qué quieres mejorar (prioridad, claridad de precios) · 3 Cómo trabajas hoy (clientes, cierre, trabajo a mano, herramientas) · 4 Qué necesitas (sitio actual, qué preguntan, qué haría el sitio, productos, urgencia) · 5 Para ajustar el resultado, **opcional** (equipo, ingresos, nombre del negocio al final).
- **Sin tamaño de equipo** no se supone equipo: la regla de App a medida exige un equipo declarado distinto de «solo yo».
- **Sin datos de contacto** nunca para ver el resultado; el contacto solo se pide al enviar el lead.
- **Antes de empezar:** pantalla con un ejemplo (rotulado como tal) del resultado.
- **Resultado:** «Resolver hoy» (oportunidad 1) / «Dejar para después» (el resto); con `offer = null` se muestra «Todavía no construyas nada» y las columnas lo dicen en vez de rellenar.
- **PDF:** `window.print()` con estilos de impresión (`.motor-print` en globals.css). **Compartir:** `navigator.share` o copiar; el resumen no lleva nombre del negocio ni ingresos (`lib/motor/share.ts`).
- **`?desde=<slug>`** (`lib/motor/origen.ts`): marca la respuesta probable (nunca giro/tamaño/ingresos), lo dice en pantalla y viaja a analítica (`solution`/`project`) y al lead (`diagnostico.desde`, solo slugs conocidos).
- **Calculadora** (`/calculadora`, `lib/motor/costo.ts`): sin valores por defecto, sin comparar con precios de USERS, resultado «hipotético». Eventos nuevos: `analysis_exported`, `calculator_used`.
- Borrador en `sessionStorage` pasó a `users-motor-v4`.

