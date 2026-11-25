# COPY DECK V2 — Todo el sitio, con el catálogo aprobado

> Fecha: 2026-11-25 · Reemplaza a `COPY_DECK_V1.md`. Aprueba: Haza Munguía. Implementa: Claude Code, solo después de la aprobación.
> Base: `CATALOGO_SERVICIOS_V2.md` (nombres, precios, extras y consultoría aprobados), `COPY_INVENTORY.md` y las decisiones ya tomadas (ver §0).
> Método: el mismo de la home, aplicado a todo el sitio. Se conserva el diseño actual (negro y verde neón), se reestructuran secciones, se agregan imágenes y se reescribe el copy en lenguaje natural, pensado para convertir.
> **[CONFIRMAR]** = dato que solo Haza puede validar; si no es verdad, no se publica.

**Cómo aprobarlo:** responde por bloque con ✔ (aprobado), ✎ (aprobado con cambios) o ✘ (se queda como hoy).

---

## 0. Decisiones ya cerradas (no se vuelven a discutir)

- **Niveles y precios (IVA incluido, siempre):** Sitio Funcional desde $8,900 · Plataforma desde $24,900 · App a medida desde $59,900 tras diagnóstico. "Web Activa" deja de existir como nombre.
- **Consultoría:** 5 servicios aprobados (Diagnóstico $1,490 · Pon precio y arma tu oferta $2,490 · Plan de marketing a 90 días $3,490 · Revisión de tu sitio o tienda $1,990 · Acompañamiento mensual $2,490/mes) con abono al proyecto si contratas en 30 días.
- **Extras** aprobados (página adicional $690, segunda función $3,500, cobro Mercado Pago $1,900, carga de productos $590 por 25, correo profesional $790, identidad básica $2,900, exprés +30%, hora adicional $600).
- **Cobro en línea con Mercado Pago:** ya construido (ACTIIVA y CotizaPro); se puede nombrar.
- **Vocabulario (D1 = b):** "niveles" solo para los tres puntos de inicio; las tarjetas Presencia / Función / Control son las tres cosas que combina todo proyecto.
- **Llevelín:** está en operación y se puede mostrar como tal.
- **Productos (ACTIIVA, MEDIICA):** se separan de users.mx. Se retiran de la web, el menú, el sitemap y el chat.
- **Slogan:** "Siempre contigo, siempre creciendo." **Mensaje central:** "Creamos sitios web que ayudan a vender más y operar mejor."

---

## 1. Voz y sistema de botones

**Voz:** tú, natural y directo; frases cortas; resultado antes que función; nada de "soluciones integrales" ni jerga técnica; cifras solo si son reales. USERS habla en plural; Haza habla en primera persona **solo** en su sección y en `/consultoria`.

**Equipo:** nunca "nuestro equipo" ni cifras de personas. Fórmula vigente: "Trabajo con colaboradores especialistas en diseño, mercadotecnia y desarrollo, según lo que necesite tu proyecto." **[REVISAR]** que sea literalmente cierta con las personas que de verdad colaboran; si parte del trabajo es con herramientas de IA, la frase debe decirlo de forma verdadera.

| Botón | Texto único en todo el sitio | Destino |
|---|---|---|
| Principal | **Analizar mi negocio** (en la sección del Motor: **Analizar mi negocio gratis**) | `/analisis` |
| Humano | **Platicarlo por WhatsApp** | WhatsApp, siempre |
| Haza | **Escríbele a Haza** | WhatsApp |
| Consultoría | **Reservar mi sesión** | WhatsApp con mensaje específico (§5) |
| Casos | **Ver el caso →** | `/proyectos/[slug]` |

Quedan retirados: "Hablar con nosotros", "Hablar con USERS", "Contar mi caso por WhatsApp", "Escribir por WhatsApp", "Ver qué nivel necesito".

---

## 2. HOME (`/`) — orden y textos

**Orden propuesto de secciones:** 1 Hero · 2 Franja de prueba · 3 ¿Qué necesitas? · 4 Cómo construimos · 5 Cómo empezamos · 6 Consultoría (teaser) · 7 Lo acordamos por escrito · 8 Casos · 9 Así es trabajar con nosotros · 10 Quién lo construye · 11 Después de publicar · 12 Motor · 13 Testimonios · 14 Preguntas frecuentes · 15 Cierre.

### 2.1 Hero
- Insignia, H1 y párrafo: **se quedan** («Tecnología para vender más y operar mejor» / «Sitios web y apps que trabajan para tu negocio.»).
- Botones: **Analizar mi negocio →** y **Platicarlo por WhatsApp**.
- Línea de precio: **«Desde $8,900 MXN, IVA incluido · Pagas 60% al iniciar y 40% cuando apruebas el resultado»**.

### 2.2 Franja de prueba (nueva)
**«Trabajo real en operación: Greek Gym · Las Frescas · Llevelín»**, cada nombre enlaza a su caso.

### 2.3 ¿Qué necesitas? (nueva)
Eyebrow: **Empieza por aquí**. H2: **«No necesitas saber de tecnología.»** Párrafo: **«Dinos qué quieres lograr y te decimos qué te conviene.»**

| Tarjeta (lo que dice el cliente) | Ejemplo | Nivel y precio |
|---|---|---|
| Quiero que me encuentren y me escriban | Consultorio, taller, despacho | Sitio Funcional · desde $8,900 |
| Quiero vender mis productos en línea | Tienda de ropa, repostería | Sitio Funcional · desde $8,900 |
| Quiero dejar de cotizar por mensaje | Imprenta, eventos, instalaciones | Sitio Funcional · desde $8,900 |
| Quiero administrar socios, accesos y cobros | Gimnasio, club, academia | Plataforma · desde $24,900 |
| Quiero que mis clientes reserven o consulten lo suyo | Salón, clínica, distribuidor | Plataforma · desde $24,900 |
| Quiero un sistema que funcione como mi negocio | Producción, punto de venta propio | App a medida · desde $59,900 |
| Quiero ordenar mi negocio antes de invertir | Cualquier negocio | Consultoría · desde $1,490 |
| No sé qué necesito | — | **Analizar mi negocio** (gratis) |

Nota bajo la cuadrícula: **«Todos los precios incluyen IVA. A veces la respuesta honesta es que todavía no necesitas construir nada, y te lo decimos.»**

### 2.4 Cómo construimos (`Capas.tsx`)
- Eyebrow, H2 y título de tarjetas: se quedan.
- **Párrafo (D1 = b):** **«Todo proyecto combina estas tres cosas. Te orientamos para que sepas hasta dónde llegar según la etapa de tu negocio.»**

| Tarjeta | Texto propuesto |
|---|---|
| Presencia | «Lo primero que ve quien te busca en Google, escanea tu tarjeta o llega desde tu Instagram. Explica bien tu negocio y lleva a la persona a contactarte, no solo se ve bonito.» |
| Función | «Algo útil que pasa ahí mismo: cotizar, reservar, pedir o dejar una solicitud completa. Es el tiempo que hoy se te va contestando lo mismo por mensaje.» |
| Control | «Tu panel: ves las solicitudes que entran y cambias lo importante sin depender de nadie.» |

### 2.5 Cómo empezamos (`Niveles.tsx`)
Eyebrow, H2 y párrafo: se quedan («Tres puntos de inicio» / «No son paquetes cerrados…»).

| Tarjeta | Para quién (una línea) | Qué resuelve (una línea) | Precio |
|---|---|---|---|
| **Sitio Funcional** | «Para negocios que quieren verse profesionales y tener un beneficio concreto: que los encuentren, que pidan o que cobren en línea.» | «Un sitio con una función útil que trabaja por ti: catálogo, tienda sencilla, cotizador o solicitud de citas.» | **Desde $8,900 MXN, IVA incluido** |
| **Plataforma** | «Para negocios con equipo, clientes recurrentes o varias sucursales que ya no caben en una hoja de cálculo.» | «Sitio, panel y cuentas conectados: socios, accesos, cobros, reservas o ventas en un solo lugar.» | **Desde $24,900 MXN, IVA incluido** |
| **App a medida** | «Para negocios que operan distinto y a los que ninguna herramienta de catálogo les queda.» | «Una aplicación construida alrededor de tu proceso. Antes hacemos un diagnóstico.» | **Desde $59,900 MXN, IVA incluido** |

Viñetas visibles (lenguaje del negocio): «Cuentas y permisos por puesto» · «Procesos hechos a tu manera» · «Tus datos y tableros para decidir» · «Cuentas y perfiles para tu equipo y tus clientes» · «Cobra con Mercado Pago» (en Sitio Funcional con tienda).
Botones: **Ver cuál me conviene →** (`/analisis`) y **Platicarlo por WhatsApp**.
Nota final: «Dominio y hosting incluidos el primer año. El seguimiento mensual es opcional y el sitio sigue funcionando si no lo contratas.» (se queda).

### 2.6 Consultoría (teaser nuevo)
Eyebrow: **Antes de invertir**. H2: **«Ordena tu negocio antes de invertir en tecnología.»** Párrafo: **«Sesiones con Haza para decidir qué vender, a cuánto y cómo promoverlo. Siempre sales con un plan por escrito.»** Chips: «Diagnóstico desde $1,490» · «Precios y oferta» · «Plan de marketing» · «Revisión de tu sitio». Botón: **Ver la consultoría →** (`/consultoria`).

### 2.7 Lo acordamos por escrito (nueva)
Eyebrow: **Sin sorpresas**. H2: **«Lo acordamos por escrito antes de empezar.»**

| Título | Texto |
|---|---|
| Pagas por etapas | 60% al iniciar y 40% cuando apruebas el resultado. El pago final no se libera hasta que lo apruebas. |
| Precio final | Todos los precios incluyen IVA. Lo que ves es lo que pagas, y el alcance queda por escrito. |
| Tres rondas de revisión | El alcance acordado incluye 3 rondas. Si aparece algo nuevo, se cotiza antes de construirlo. |
| Lo que pagaste es tuyo | El proyecto es tuyo, incluidos sus datos. Si algún día trabajas con alguien más, coordinamos la entrega. |
| Sin ataduras | Dominio y hosting incluidos el primer año. El sitio sigue funcionando si no contratas seguimiento. |
| Acompañamiento inicial | Soporte el primer mes después de publicar. |

Un solo botón: **Analizar mi negocio**.

### 2.8 Casos (`CasosHome.tsx` / `lib/projects.ts`)
H2 «Tres negocios, tres problemas distintos» se queda. Línea de cada tarjeta:
- **Greek Gym:** «Su sitio, sus socios y su caja, en un solo sistema.» (Plataforma)
- **Las Frescas:** «El cliente arma su cotización antes de escribirles.» (Sitio Funcional)
- **Llevelín:** «Un punto de venta que funciona igual en caja, autocobro y mostradores.» (App a medida)
Botón de cada tarjeta: **Ver el caso →**.

### 2.9 Así es trabajar con nosotros (`ComoTrabajamos.tsx`)
H2: **«Así es trabajar con nosotros»**. Cinco pasos (Entendemos, Diseñamos, Construimos, Lanzamos, Seguimos) con la misma redacción de V1: «Platicamos de tu negocio antes de proponer nada» · «Ves el diseño antes de que se programe (3 rondas incluidas)» · «Avanzamos por partes y ves cada avance» · «Publicamos con dominio y hosting; apruebas antes del pago final» · «Medimos qué funciona y ajustamos». Línea de tiempos: **«Tiempos típicos: de 3 a 6 semanas un sitio funcional; de 6 a 14 una plataforma.»** **[CONFIRMAR]** tiempos del Sitio Funcional.

### 2.10 Quién lo construye (`Equipo.tsx`)
H2, párrafo y línea de colaboradores se quedan. Añadir firma «— Haza» y botón **Escríbele a Haza**. Pie obligatorio: «Imágenes generadas con IA».

### 2.11 Después de publicar, Motor y Testimonios
Se quedan. Motor: «En 5 pasos, un diagnóstico de qué le falta a tu negocio y por dónde empezar.» Testimonios: Alexis N. (Greek Gym) y Mariana Lara (Las Frescas) como están.

### 2.12 Preguntas frecuentes (nueva, `<details>` nativo, texto visible en el HTML)
1. **¿Cuánto cuesta?** «Un Sitio Funcional empieza en $8,900 MXN, una Plataforma en $24,900 y una App a medida en $59,900. Todos los precios incluyen IVA. El precio final depende de lo que tu negocio necesite y lo recibes por escrito antes de empezar.»
2. **¿Cómo se paga?** «60% al iniciar y 40% cuando apruebas el resultado.»
3. **¿Cuánto tarda?** «Un sitio funcional suele tomar entre 3 y 6 semanas. Una plataforma, entre 6 y 14.»
4. **¿Y si ya tengo página o redes sociales?** «No empezamos de cero. Las redes ayudan a que te vean, pero no arman cotizaciones, no cobran en línea ni te dan un panel con tus datos.»
5. **¿Necesito saber de tecnología?** «No. Hablamos de tu negocio, no de tecnología. Tú aportas la información; nosotros definimos la estructura y lo que dice cada sección.»
6. **¿Puedo cobrar en línea?** «Sí. Trabajamos con Mercado Pago, donde ya tenemos proyectos funcionando. La tienda sencilla entra en el Sitio Funcional.»
7. **¿Me dan factura?** **[CONFIRMAR]** respuesta real sobre facturación (CFDI).
8. **¿Qué pasa después de publicar?** «Incluye soporte el primer mes. Después puedes contratar un plan de seguimiento ($399 MXN/mes para sitios, IVA incluido) o llevar el hosting por tu cuenta.» **[CONFIRMAR]** que $399 ya incluye IVA.

### 2.13 Cierre y metadata
- Cierre «¿Empezamos?»: textos se quedan; botón **Platicarlo por WhatsApp**; slogan se queda.
- **Title:** «USERS — Sitios web y software para vender más y operar mejor». **Description:** «Sitios web, plataformas y apps para negocios mexicanos que quieren vender más y operar mejor. Precios con IVA incluido y propuesta por escrito antes de empezar.»

---

## 3. `/soluciones` (índice)
- H1 y párrafo: se quedan.
- Bloque de precios: tres líneas con los nombres nuevos: «Sitio Funcional desde $8,900 MXN · Plataforma desde $24,900 MXN · App a medida desde $59,900 MXN, todos con IVA incluido.» Nota: «Son puntos de partida, no paquetes cerrados: el precio final depende de lo que tu negocio necesite.»
- Bloque nuevo **«¿Qué necesitas?»** (las mismas 8 tarjetas de §2.3).
- Tarjetas de las 5 soluciones: etiquetas visibles del catálogo (las URLs no cambian): «Sitio web que te consigue clientes» · «Cotizador en línea» · «Portal para tus clientes» · «Sistema a tu medida» · «Punto de venta a tu manera». Añadir sexta tarjeta: **«Consultoría»** → `/consultoria`.
- "Suele partir de…" se actualiza a los nombres y precios nuevos (se genera desde `siteConfig`, no a mano).
- Bloque de respaldo: **«Lo que ofrecemos ya funciona en negocios reales: Greek Gym, Las Frescas y Llevelín.»** Botón: **Ver los proyectos →**.
- Bloque «Para quién es USERS»: «Para negocios que ya venden y quieren que una parte de su operación funcione mejor. Si apenas estás empezando, probablemente te convenga algo más sencillo, y te lo diremos.»
- **Metadata:** title «Soluciones — qué podemos construir para tu negocio | USERS»; description «Sitios web, plataformas, apps a medida, cotizadores y consultoría para negocios mexicanos. Precios desde $8,900 MXN con IVA incluido.»

---

## 4. Páginas de solución (5) — cambios por página

Regla común: H1 de resultado, mismos botones (**Analizar mi negocio** y **Platicarlo por WhatsApp**), bloque de precio con el nivel y "IVA incluido", y mención del nivel que sigue cuando el cliente necesite más. Los FAQ y los bloques narrativos actuales **se quedan** (ya son naturales). Cambia solo lo siguiente:

| Página | H1 propuesto | Bloque de precio (nuevo) |
|---|---|---|
| `desarrollo-web` | «Sitios web que atienden a tus clientes y trabajan por ti» | «**Sitio Funcional desde $8,900 MXN, IVA incluido.** Incluye sitio, panel, dominio y hosting el primer año, y una función útil: catálogo, tienda sencilla con Mercado Pago, cotizador o solicitud de citas. Si necesitas cuentas de usuario, ya es Plataforma.» |
| `cotizadores-digitales` | «Un cotizador para dejar de contestar lo mismo por WhatsApp» | «**Un cotizador entra en el Sitio Funcional desde $8,900 MXN, IVA incluido.** Si además necesitas cuentas o panel de clientes, hablamos de Plataforma desde $24,900.» |
| `portales-para-clientes` | «Portales para que tus clientes resuelvan sin escribirte» (se queda) | «**Plataforma desde $24,900 MXN, IVA incluido.** Cuentas para tus clientes, historial, estado de pedidos y documentos.» |
| `software-a-medida` | «Aplicaciones web construidas alrededor de cómo funciona tu negocio» (se queda) | «**App a medida desde $59,900 MXN, IVA incluido, tras un diagnóstico de tu proceso.**» (sustituye la línea actual «Desde $39,900…») |
| `punto-de-venta-a-medida` | «Un punto de venta que funciona como tu operación» | «**App a medida desde $59,900 MXN, IVA incluido, tras diagnóstico.** Si tu caso es sencillo (una caja y un inventario), se puede resolver dentro de una Plataforma.» |

Enlaces cruzados: al pie de cada página, añadir **«¿No sabes cuál necesitas? Empieza por la consultoría»** → `/consultoria`.
**Metadescriptions:** actualizar para mencionar «desde $8,900 MXN con IVA incluido» donde corresponda (se generan desde `siteConfig`).

---

## 5. `/consultoria` (página nueva)

**Metadata.** Title: «Consultoría para micro y pequeñas empresas | USERS». Description: «Sesiones para ordenar tu negocio: diagnóstico, precios y oferta, plan de marketing y revisión de tu sitio. Desde $1,490 MXN con IVA incluido. Siempre con un plan por escrito.»

**Hero.** Eyebrow: **Consultoría**. H1: **«Ordena tu negocio antes de invertir en tecnología.»** Párrafo: **«Sesiones conmigo para decidir qué vender, a cuánto, cómo promoverlo y qué sí vale la pena construir. Siempre sales con un plan por escrito.»** Botones: **Reservar mi sesión** (WhatsApp) y **Analizar mi negocio gratis** (`/analisis`). Imagen: ver §9.

**Cinco servicios (tarjetas con precio visible, todos con IVA incluido)**
| Servicio | Para quién | Qué te llevas | Precio |
|---|---|---|---|
| **Diagnóstico con Haza** | «Si sientes que vendes menos de lo que podrías y no sabes por dónde empezar.» | Sesión de 90 minutos y un plan de una página con lo primero que conviene arreglar. | $1,490 |
| **Pon precio y arma tu oferta** | «Si no estás seguro de cuánto cobrar o de qué paquetes ofrecer.» | 2 sesiones y una hoja con tus precios, paquetes y márgenes. | $2,490 |
| **Plan de marketing a 90 días** | «Si publicas pero no ves clientes nuevos.» | Un plan con WhatsApp como canal principal, Google Maps, redes y calendario de contenido. | $3,490 |
| **Revisión de tu sitio o tienda** | «Si ya tienes sitio o tienda y no convierte.» | Una auditoría con la lista de mejoras ordenada por impacto. | $1,990 |
| **Acompañamiento mensual** | «Si quieres a alguien que te ayude a decidir cada mes.» | 2 sesiones de 60 minutos al mes y consultas por escrito durante la semana. Cupos limitados. | $2,490/mes |

**Cómo funciona (3 pasos):** 1 «Me escribes por WhatsApp y platicamos tu caso.» · 2 «Agendamos la sesión.» · 3 «Recibes tu plan por escrito.» **[CONFIRMAR]** modalidad (en línea, presencial o ambas).

**Si después quieres construirlo:** «Si contratas un Sitio Funcional o una Plataforma dentro de los 30 días siguientes, lo que pagaste de consultoría se descuenta del proyecto.»

**Quién te atiende:** «Haza Munguía, diseñador UX/UI y desarrollador. Más de 10 años en diseño, UX/UI, branding y desarrollo web.» **[CONFIRMAR]** qué experiencia en marketing y estrategia de negocio quieres afirmar; no se publica nada que no sea verdad. Foto: ilustración "Quién responde" con el pie «Imágenes generadas con IA», hasta que haya foto real.

**Honestidad:** «Si lo que necesitas es una herramienta estándar o todavía no necesitas tecnología, te lo digo.»

**Preguntas frecuentes (5)**
1. **¿Necesito tener un sitio?** «No. Muchas sesiones son antes de tener sitio.»
2. **¿Qué pasa si no me sirve?** **[CONFIRMAR]** política (por ejemplo, ajuste sin costo de lo entregado).
3. **¿Cuánto dura cada servicio?** Según la tabla. Entregables siempre por escrito.
4. **¿Cuándo recibo mi plan?** **[CONFIRMAR]** plazo de entrega del documento.
5. **¿Me dan factura?** **[CONFIRMAR]**.

**Cierre:** «¿Platicamos?» + **Reservar mi sesión** (WhatsApp, mensaje: «Hola, vi la consultoría en users.mx y quiero reservar una sesión.»).

---

## 6. `/nosotros`
| Bloque | Cambio |
|---|---|
| H1 | Se queda: «Construimos tecnología web que hace algo por tu negocio». |
| Párrafo inicial | «USERS es un estudio mexicano de tecnología web. Trabajamos con negocios que ya venden y quieren profesionalizar una parte concreta de su operación: lo que ve el cliente, lo que usa el equipo, o las dos cosas.» |
| Presencia, función y control (cierre) | «Las tres están en todo proyecto. Lo que cambia de un punto de inicio a otro es hasta dónde llegan Función y Control: así se reparten en Sitio Funcional, Plataforma y App a medida.» |
| Nuevo párrafo (voz de USERS) | «Además de construir, ayudamos a decidir: con consultoría para ordenar tu oferta, tus precios y tu marketing antes de invertir.» + enlace **Ver la consultoría →** |
| "Hablas directamente…" | Se queda, con «— Haza» y pie «Imágenes generadas con IA». |
| "Lo que acordamos antes de empezar" | Se queda; añadir «Todos los precios incluyen IVA.» |
| CTA final | **Platicarlo por WhatsApp** → WhatsApp (corrige el ⚠ de `/contacto`). |
| Metadata title | «Nosotros — quién responde por tu proyecto \| USERS» |

---

## 7. `/proyectos` y los tres casos
- Índice: H1 y párrafo se quedan. Cada tarjeta muestra el nivel («Plataforma», «Sitio Funcional», «App a medida») como referencia de tamaño, no como etiqueta nueva del proyecto: los casos se entregaron antes de esta escalera.
- En cada caso, el H2 **«Qué demuestra este caso»** pasa a **«Qué cambió para el negocio»**, redactado desde el cliente. **[CONFIRMAR]** por caso: 2 o 3 cambios reales (tiempo ahorrado, pedidos, errores evitados). Si no hay número, se redacta sin cifra; nunca se inventa.
- Testimonio repetido en la página del caso: Greek Gym (Alexis N.) y Las Frescas (Mariana Lara). Llevelín no lo tiene todavía: no se inventa.
- Las Frescas: botón «Ver lasfrescas.vercel.app ↗» → **«Ver el sitio en vivo ↗»** mientras no exista dominio propio **[CONFIRMAR]**.
- CTA de cierre del caso: «¿Tu negocio tiene un problema parecido?» se queda, con **Platicarlo por WhatsApp**.

---

## 8. `/contacto`, ayuda, chat, blog, legales y rutas técnicas
- **`/contacto`:** el párrafo inicial se queda. «Escribir por WhatsApp» → **Platicarlo por WhatsApp**. «¿Con quién hablo?» → «Con quien construye el proyecto, no con un intermediario.» Añadir cuarta ruta: **«Quiero una sesión de consultoría»** → WhatsApp con mensaje específico. En «¿Cómo se paga?» y «¿Desde cuánto?»: precios nuevos con IVA incluido. No prometer tiempo de respuesta hasta confirmarlo **[CONFIRMAR]**.
- **`/ayuda` y base de conocimiento del chat (`lib/knowledge-base.ts`):** actualizar nombres y precios; corregir los 3 ⚠ del inventario (ancla `#proceso`, «Cotizar seguimiento →» y «Cotizar →» que hoy llevan al Motor); retirar la categoría «Productos USERS» y toda mención de ACTIIVA/MEDIICA; añadir consultoría y extras.
- **`/productos`:** se retira del menú, del sitemap y del chat. La ruta redirige a `/soluciones`. El botón «Quiero probar ACTIIVA» desaparece.
- **Blog (4 artículos):** el contenido se queda. Actualizar los CTA al final (**Analizar mi negocio** y **Platicarlo por WhatsApp**) y cualquier mención de "Web Activa" o de precios.
- **`/aviso-de-privacidad`:** se queda; revisión legal fuera de este deck.
- **`/analisis` (Motor), `/centro-de-atencion`, `/acceso`, 404:** solo actualizar nombres de niveles, precios y botones cuando aparezcan. El Motor deberá recomendar los nuevos nombres.
- **Global (header, footer, flotantes):** menú «Soluciones · Consultoría · Proyectos · Nosotros · Contacto»; en el pie, «Sitio Funcional desde $8,900 MXN, IVA incluido». Los botones flotantes del móvil se quedan.
- **`llms.txt`, sitemap, JSON-LD y metadatos:** regenerar desde `siteConfig` con nombres y precios nuevos; añadir `/consultoria`.

---

## 9. Imágenes para el resto del sitio (opción A: reutilizar lo aprobado)
| Página | Imagen | Origen |
|---|---|---|
| `/soluciones` (tarjetas) | Una por solución | `servicio-web-activa` (Sitio Funcional), `card-funcion`, `card-control`, `servicio-plataforma`, `servicio-app-a-medida`; para Consultoría: imagen nueva |
| Páginas de solución | Cabecera con la misma imagen de la tarjeta | Las mismas |
| `/consultoria` (hero) | **Imagen nueva:** una persona dueña de negocio y un asesor revisando un plan sobre un mostrador, ambiente cálido | IA con pie «Imágenes generadas con IA», o foto de stock con licencia **[PENDIENTE]** |
| `/nosotros` | `quien-responde-haza` y círculos de negocios | Ya existen |
| `/proyectos` y casos | Capturas y pósters existentes | Ya existen |
| `/contacto` | Sin foto (página de acción) | — |
Renombrar `servicio-web-activa.webp` a `servicio-sitio-funcional.webp` junto con el cambio de nombre.

---

## 10. Orden de implementación (después de aprobar)
1. `lib/site-config.ts` y `lib/solutions.ts`: nombres, precios, IVA incluido, alcance de cada nivel y extras; `OfferId` `web-activa` → `sitio-funcional`.
2. Sistema de botones y los ⚠ del inventario.
3. Home completa (§2).
4. `/soluciones` y las 5 páginas (§3 y §4).
5. `/consultoria` (§5) y menú.
6. `/nosotros`, `/proyectos`, `/contacto` (§6 a §8).
7. Retiro de `/productos`; chat, `llms.txt`, sitemap y metadatos.
8. Imágenes (§9).
9. Revisión final y checklist de pre-publicación.

## 11. Lo que necesito de ti (marcado [CONFIRMAR] arriba)
Facturación (CFDI); $399 y $1,290 con IVA; tiempos del Sitio Funcional; tope de productos de la tienda sencilla; modalidad y política de la consultoría; credenciales de marketing y estrategia; resultados reales por caso; dominio de Las Frescas; revisión de la frase de colaboradores.
