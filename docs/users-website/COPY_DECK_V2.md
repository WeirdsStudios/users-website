# COPY DECK V2 — Todo el sitio, con el catálogo aprobado

> Fecha: 2026-11-25 · Reemplaza a `COPY_DECK_V1.md`. **Estado: aprobado por Haza el 2026-11-25 con los ajustes del §12.** Implementa: Claude Code.
> Base: `CATALOGO_SERVICIOS_V2.md` (nombres, precios, extras y consultoría aprobados), `COPY_INVENTORY.md` y las decisiones ya tomadas (ver §0).
> Método: el mismo de la home, aplicado a todo el sitio. Se conserva el diseño actual (negro y verde neón), se reestructuran secciones, se agregan imágenes y se reescribe el copy en lenguaje natural, pensado para convertir.
> **[CONFIRMAR]** = dato que solo Haza puede validar; si no es verdad, no se publica.

**Estado de aprobación:** todo aprobado salvo lo marcado **[PENDIENTE]** (lista en el §11). Los cambios de esta ronda están en el §12.

---

## 0. Decisiones ya cerradas (no se vuelven a discutir)

- **Niveles y precios (IVA incluido, siempre):** Sitio Funcional desde $8,900 · Plataforma desde $18,900 · App a medida a cotizar tras diagnóstico (sin precio de lista). "Web Activa" deja de existir como nombre.
- **Consultoría:** 5 servicios aprobados (Diagnóstico $1,490 · Pon precio y arma tu oferta $2,490 · Plan de marketing a 90 días $3,490 · Revisión de tu sitio o tienda $1,990 · Acompañamiento mensual $2,490/mes) con abono al proyecto si contratas en 30 días.
- **Extras** aprobados (página adicional $690, segunda función $3,500, cobro Mercado Pago $1,900, carga de productos $590 por 25, correo profesional $790, identidad básica $2,900, exprés +30%, hora adicional $600).
- **Cobro en línea con Mercado Pago:** ya construido (ACTIIVA y CotizaPro); se puede nombrar.
- **Vocabulario (D1 = b):** "niveles" solo para los tres puntos de inicio; las tarjetas Presencia / Función / Control son las tres cosas que combina todo proyecto.
- **Llevelín:** está en operación y se puede mostrar como tal.
- **Productos (ACTIIVA, MEDIICA):** se separan de users.mx. Se retiran de la web, el menú, el sitemap y el chat.
- **Slogan:** "Siempre contigo, siempre creciendo." **Mensaje central:** "Creamos sitios web que ayudan a vender más y operar mejor."
- **Sin nombres propios en el sitio:** donde decía Haza ahora dice «un experto». Botón: **Escríbele a un experto**.
- **Casos:** cinco proyectos visibles y probables en vivo; cada uno lleva su estado real (**En operación** o **Demo en vivo**). Ver §7.
- **Factura (CFDI):** sí se emite. **$399/mes (sitios) y desde $1,290/mes (sistemas)** incluyen IVA.
- **Tiempos:** Sitio Funcional 3 a 5 semanas; Plataforma 6 a 8.
- **Tienda sencilla:** hasta 10 productos. Más de 10, o cuentas de clientes, ya es Plataforma.
- **Respaldo del equipo:** varios años de experiencia combinada en diseño, desarrollo, marketing, estrategia de negocio para pymes y gestión de producto. Sin títulos ni certificaciones que no existan.
- **Pagos en 3 partes para Plataforma:** no se ofrece por ahora; rige 60/40 para todo.

---

## 1. Voz y sistema de botones

**Voz:** tú, natural y directo; frases cortas; resultado antes que función; nada de "soluciones integrales" ni jerga técnica; cifras solo si son reales. USERS habla siempre en plural. **El sitio no usa nombres propios de personas**: donde antes decía el nombre del fundador ahora dice «un experto». Excepción: aviso de privacidad y textos legales, que sí identifican al responsable.

**Equipo:** nunca cifras de personas. Fórmula aprobada: «Especialistas en diseño, marketing, estrategia y desarrollo, apoyados en herramientas de inteligencia artificial para entregarte más rápido y a un precio justo. Cada entrega la revisa una persona experta.» Respaldo: «Varios años de experiencia combinada en diseño, desarrollo, marketing, estrategia de negocio para pymes y gestión de producto.» La cifra sale de las personas que de verdad colaboran: si cambia la lista de expertos (§14), cambia la cifra.

| Botón | Texto único en todo el sitio | Destino |
|---|---|---|
| Principal | **Analizar mi negocio** (en la sección del Motor: **Analizar mi negocio gratis**) | `/analisis` |
| Humano | **Platicarlo por WhatsApp** | WhatsApp, siempre |
| Experto | **Escríbele a un experto** | WhatsApp |
| Consultoría | **Reservar mi sesión** | WhatsApp con mensaje específico (§5) |
| Casos | **Ver el caso →** | `/proyectos/[slug]` |

Quedan retirados: "Hablar con nosotros", "Hablar con USERS", "Contar mi caso por WhatsApp", "Escribir por WhatsApp", "Ver qué nivel necesito", "Escríbele a Haza".

---

## 2. HOME (`/`) — orden y textos

**Orden propuesto de secciones:** 1 Hero · 2 Franja de prueba · 3 ¿Qué necesitas? · 4 Cómo construimos · 5 Cómo empezamos · 6 Consultoría (teaser) · 7 Lo acordamos por escrito · 8 Casos · 9 Así es trabajar con nosotros · 10 Quién lo construye · 11 Después de publicar · 12 Motor · 13 Testimonios · 14 Preguntas frecuentes · 15 Cierre.

### 2.1 Hero
- Insignia, H1 y párrafo: **se quedan** («Tecnología para vender más y operar mejor» / «Sitios web y apps que trabajan para tu negocio.»).
- Botones: **Analizar mi negocio →** y **Platicarlo por WhatsApp**.
- Línea de precio: **«Desde $8,900 MXN, IVA incluido · Pagas 60% al iniciar y 40% cuando apruebas el resultado»**.

### 2.2 Franja de prueba (nueva)
**«Hecho por USERS: Greek Gym · Las Frescas · Llevelín · Framestein · PITAHAYA»**, cada nombre enlaza a su caso. Los dos últimos llevan la marca «Demo» (ver §7). Ya no dice «en operación» para los cinco, porque no todos lo están.

### 2.3 ¿Qué necesitas? (nueva)
Eyebrow: **Empieza por aquí**. H2: **«No necesitas saber de tecnología.»** Párrafo: **«Dinos qué quieres lograr y te decimos qué te conviene.»**

| Tarjeta (lo que dice el cliente) | Ejemplo | Nivel y precio |
|---|---|---|
| Quiero que mis clientes me pidan cita en línea | Consultorio, taller, despacho | Sitio Funcional · desde $8,900 |
| Quiero vender mis productos en línea | Tienda de ropa, repostería (hasta 10 productos) | Sitio Funcional · desde $8,900 |
| Quiero dejar de cotizar por mensaje | Imprenta, eventos, instalaciones | Sitio Funcional · desde $8,900 |
| Quiero administrar socios, accesos y cobros | Gimnasio, club, academia | Plataforma · desde $18,900 |
| Quiero mi propia plataforma: clientes con cuenta y yo con panel de control | Salón, clínica, distribuidor | Plataforma · desde $18,900 |
| Quiero un sistema que funcione como mi negocio | Producción, punto de venta propio | App a medida · a cotizar |
| Quiero ordenar mi negocio antes de invertir | Cualquier negocio | Consultoría · desde $1,490 |
| No sé qué necesito | — | **Analizar mi negocio** (gratis) |

Nota bajo la cuadrícula: **«Todos los precios incluyen IVA. A veces la respuesta honesta es que todavía no necesitas construir nada, y te lo decimos.»**

### 2.4 Cómo construimos (`Capas.tsx`)
- Eyebrow, H2 y título de tarjetas: se quedan.
- **Párrafo (D1 = b):** **«Todo proyecto combina estas tres cosas. Te orientamos para que sepas hasta dónde llegar según la etapa de tu negocio.»**

| Tarjeta | Texto propuesto |
|---|---|
| Presencia | «Tu sitio y tu marca: lo primero que ve quien llega desde una búsqueda, tu tarjeta o tu Instagram. Explica bien tu negocio y da confianza para que lo que sigue funcione, no solo se ve bonito.» |
| Función | «Algo útil que pasa ahí mismo: cotizar, reservar, pedir o dejar una solicitud completa. Es el tiempo que hoy se te va contestando lo mismo por mensaje.» |
| Control | «Tu panel: ves las solicitudes que entran y cambias lo importante sin depender de nadie.» |

### 2.5 Cómo empezamos (`Niveles.tsx`)
Eyebrow, H2 y párrafo: se quedan («Tres puntos de inicio» / «No son paquetes cerrados…»).

| Tarjeta | Para quién (una línea) | Qué resuelve (una línea) | Precio |
|---|---|---|---|
| **Sitio Funcional** | «Para negocios que quieren verse profesionales, resolver algo concreto en línea —recibir citas, cotizar o vender— y administrarlo desde su propio panel.» | «Un sitio con una función útil que trabaja por ti: catálogo, tienda sencilla de hasta 10 productos, cotizador o solicitud de citas.» | **Desde $8,900 MXN, IVA incluido** |
| **Plataforma** | «Para negocios con equipo, clientes recurrentes o varias sucursales que ya no caben en una hoja de cálculo.» | «Sitio, panel y cuentas conectados: socios, accesos, cobros, reservas o ventas en un solo lugar.» | **Desde $18,900 MXN, IVA incluido** |
| **App a medida** | «Para negocios que operan distinto y a los que ninguna herramienta de catálogo les queda.» | «Una aplicación construida alrededor de tu proceso. Antes hacemos un diagnóstico.» | **A cotizar, tras un diagnóstico** |

Viñetas visibles (lenguaje del negocio): «Cuentas y permisos por puesto» · «Procesos hechos a tu manera» · «Tus datos y tableros para decidir» · «Cuentas y perfiles para tu equipo y tus clientes» · «Cobra con Mercado Pago» (en Sitio Funcional con tienda).
Botones: **Ver cuál me conviene →** (`/analisis`) y **Platicarlo por WhatsApp**.
Nota final: «Dominio y hosting incluidos el primer año. El seguimiento mensual es opcional y el sitio sigue funcionando si no lo contratas.» (se queda).

### 2.6 Consultoría (teaser nuevo)
Eyebrow: **Antes de invertir**. H2: **«Ordena tu negocio antes de invertir en tecnología.»** Párrafo: **«Sesiones con un experto para decidir qué vender, a cuánto y cómo promoverlo. Siempre sales con un plan por escrito.»** Chips: «Consultoría desde $1,490» · «Precios y oferta» · «Plan de marketing» · «Revisión de tu sitio». Botón: **Ver la consultoría →** (`/consultoria`).

### 2.7 Lo acordamos por escrito (nueva)
Eyebrow: **Sin sorpresas**. H2: **«Lo acordamos por escrito antes de empezar.»**

| Título | Texto |
|---|---|
| Pagas por etapas | 60% al iniciar y 40% cuando apruebas el resultado. El pago final no se libera hasta que lo apruebas. |
| Precio final | Todos los precios incluyen IVA. Lo que ves es lo que pagas, y el alcance queda por escrito. |
| Tres rondas de revisión | El alcance acordado incluye 3 rondas. Si aparece algo nuevo, se cotiza antes de construirlo. |
| Dominio y hosting incluidos | Dominio y hosting incluidos el primer año. El sitio sigue funcionando si no contratas seguimiento. |
| Acompañamiento inicial | Soporte el primer mes después de publicar. |

Un solo botón: **Analizar mi negocio**.

### 2.8 Casos (`CasosHome.tsx` / `lib/projects.ts`)
H2 nuevo: **«Cinco proyectos, cinco problemas distintos»**. Cada tarjeta lleva una etiqueta de estado visible: **En operación** o **Demo en vivo** (§7).
Fila 1, en operación:
- **Greek Gym:** «Su sitio, sus socios y su caja, en un solo sistema.» (Plataforma)
- **Las Frescas:** «El cliente arma su cotización antes de escribirles.» (Sitio Funcional)
- **Llevelín:** «Un punto de venta que funciona igual en caja, autocobro y mostradores.» (App a medida)

Fila 2, demos en vivo:
- **Framestein:** «El cliente arma su cotización a su medida y paga en línea.» (Sitio Funcional con cobro en línea)
- **PITAHAYA:** «Las clientas reservan su cita, tienen su perfil y el estudio administra todo desde un panel.» (Plataforma)

Botón de cada tarjeta: **Ver el caso →**; en las demos, además, **Probar la demo ↗**.

### 2.9 Así es trabajar con nosotros (`ComoTrabajamos.tsx`)
H2: **«Así es trabajar con nosotros»**. Cinco pasos (Entendemos, Diseñamos, Construimos, Lanzamos, Seguimos) con la misma redacción de V1: «Platicamos de tu negocio antes de proponer nada» · «Ves el diseño antes de que se programe (3 rondas incluidas)» · «Avanzamos por partes y ves cada avance» · «Publicamos con dominio y hosting; apruebas antes del pago final» · «Medimos qué funciona y ajustamos». Línea de tiempos: **«Tiempos típicos: de 3 a 5 semanas un sitio funcional; de 6 a 8 una plataforma.»** (confirmado)

### 2.10 Quién lo construye (`Equipo.tsx`)
H2 y párrafo se quedan. **Se quita** la firma con nombre. **Se añade:** «Varios años de experiencia combinada en diseño, desarrollo, marketing, estrategia de negocio para pymes y gestión de producto.», la fórmula del equipo (§1) y la fila **«Los expertos que nos acompañan»** (cinco tarjetas sin nombres, §14). Botón: **Escríbele a un experto**. Pie obligatorio en ilustraciones: «Imágenes generadas con IA».

### 2.11 Después de publicar, Motor y Testimonios
Se quedan. Motor: «En 5 pasos, un diagnóstico de qué le falta a tu negocio y por dónde empezar.» Testimonios: Alexis N. (Greek Gym) y Mariana Lara (Las Frescas) como están.

### 2.12 Preguntas frecuentes (nueva, `<details>` nativo, texto visible en el HTML)
1. **¿Cuánto cuesta?** «Un Sitio Funcional empieza en $8,900 MXN, una Plataforma en $18,900. La App a medida se cotiza después de un diagnóstico de tu proceso. Los precios incluyen IVA. El precio final depende de lo que tu negocio necesite y lo recibes por escrito antes de empezar.»
2. **¿Cómo se paga?** «60% al iniciar y 40% cuando apruebas el resultado.»
3. **¿Cuánto tarda?** «Un sitio funcional suele tomar entre 3 y 5 semanas. Una plataforma, entre 6 y 8.»
4. **¿Y si ya tengo página o redes sociales?** «No empezamos de cero. Las redes ayudan a que te vean, pero no arman cotizaciones, no cobran en línea ni te dan un panel con tus datos.»
5. **¿Necesito saber de tecnología?** «No. Hablamos de tu negocio, no de tecnología. Tú aportas la información; nosotros definimos la estructura y lo que dice cada sección.»
6. **¿Puedo cobrar en línea?** «Sí. Trabajamos con Mercado Pago, donde ya tenemos proyectos funcionando. La tienda sencilla entra en el Sitio Funcional.»
7. **¿Me dan factura?** «Sí. Emitimos factura (CFDI). Nos envías tus datos fiscales al pagar y la recibes por correo.»
8. **¿Qué pasa después de publicar?** «Incluye soporte el primer mes. Después puedes contratar un plan de seguimiento ($399 MXN/mes para sitios y desde $1,290 MXN/mes para sistemas, IVA incluido). El plan es opcional: el sitio sigue funcionando si no lo contratas.»

### 2.13 Cierre y metadata
- Cierre «¿Empezamos?»: textos se quedan; botón **Platicarlo por WhatsApp**; slogan se queda.
- **Title:** «USERS — Sitios web y software para vender más y operar mejor». **Description:** «Sitios web, plataformas y apps para negocios mexicanos que quieren vender más y operar mejor. Precios con IVA incluido y propuesta por escrito antes de empezar.»

---

## 3. `/soluciones` (índice)
- H1 y párrafo: se quedan.
- Bloque de precios: tres líneas con los nombres nuevos: «Sitio Funcional desde $8,900 MXN · Plataforma desde $18,900 MXN, con IVA incluido · App a medida a cotizar tras un diagnóstico.» Nota: «Son puntos de partida, no paquetes cerrados: el precio final depende de lo que tu negocio necesite.»
- Bloque nuevo **«¿Qué necesitas?»** (las mismas 8 tarjetas de §2.3).
- Tarjetas de las 5 soluciones: etiquetas visibles del catálogo (las URLs no cambian): «Sitio web que te consigue clientes» · «Cotizador en línea» · «Portal para tus clientes» · «Sistema a tu medida» · «Punto de venta a tu manera». Añadir sexta tarjeta: **«Consultoría»** → `/consultoria`.
- "Suele partir de…" se actualiza a los nombres y precios nuevos (se genera desde `siteConfig`, no a mano).
- Bloque de respaldo: **«Lo que ofrecemos ya funciona: Greek Gym, Las Frescas y Llevelín en operación, y puedes probar en vivo Framestein y PITAHAYA.»** Botón: **Ver los proyectos →**.
- Bloque «Para quién es USERS»: «Para negocios que ya venden y quieren que una parte de su operación funcione mejor. Si apenas estás empezando, probablemente te convenga algo más sencillo, y te lo diremos.»
- **Metadata:** title «Soluciones — qué podemos construir para tu negocio | USERS»; description «Sitios web, plataformas, apps a medida, cotizadores y consultoría para negocios mexicanos. Precios desde $8,900 MXN con IVA incluido.»

---

## 4. Páginas de solución (5) — cambios por página

Regla común: H1 de resultado, mismos botones (**Analizar mi negocio** y **Platicarlo por WhatsApp**), bloque de precio con el nivel y "IVA incluido", y mención del nivel que sigue cuando el cliente necesite más. Los FAQ y los bloques narrativos actuales **se quedan** (ya son naturales). Cambia solo lo siguiente:

| Página | H1 propuesto | Bloque de precio (nuevo) |
|---|---|---|
| `desarrollo-web` | «Sitios web que atienden a tus clientes y trabajan por ti» | «**Sitio Funcional desde $8,900 MXN, IVA incluido.** Incluye sitio, panel, dominio y hosting el primer año, y una función útil: catálogo, tienda sencilla de hasta 10 productos con Mercado Pago, cotizador o solicitud de citas. Si tu catálogo pasa de 10 productos o necesitas cuentas de usuario, ya es Plataforma.» |
| `cotizadores-digitales` | «Un cotizador para dejar de contestar lo mismo por WhatsApp» | «**Un cotizador entra en el Sitio Funcional desde $8,900 MXN, IVA incluido.** Si además necesitas cuentas o panel de clientes, hablamos de Plataforma desde $18,900.» |
| `portales-para-clientes` | «Portales para que tus clientes resuelvan sin escribirte» (se queda) | «**Plataforma desde $18,900 MXN, IVA incluido.** Cuentas para tus clientes, historial, estado de pedidos y documentos.» |
| `software-a-medida` | «Aplicaciones web construidas alrededor de cómo funciona tu negocio» (se queda) | «**App a medida: a cotizar tras un diagnóstico de tu proceso.**» (sustituye la línea actual «Desde $39,900…») |
| `punto-de-venta-a-medida` | «Un punto de venta que funciona como tu operación» | «**App a medida: a cotizar tras un diagnóstico.** Si tu caso es sencillo (una caja y un inventario), se puede resolver dentro de una Plataforma.» |

Enlaces cruzados: al pie de cada página, añadir **«¿No sabes cuál necesitas? Empieza por la consultoría»** → `/consultoria`.
**Metadescriptions:** actualizar para mencionar «desde $8,900 MXN con IVA incluido» donde corresponda (se generan desde `siteConfig`).

---

## 5. `/consultoria` (página nueva)

**Metadata.** Title: «Consultoría para micro y pequeñas empresas | USERS». Description: «Sesiones para ordenar tu negocio: diagnóstico, precios y oferta, plan de marketing y revisión de tu sitio. Desde $1,490 MXN con IVA incluido. Siempre con un plan por escrito.»

**Hero.** Eyebrow: **Consultoría**. H1: **«Ordena tu negocio antes de invertir en tecnología.»** Párrafo: **«Sesiones con un experto de USERS para decidir qué vender, a cuánto, cómo promoverlo y qué sí vale la pena construir. Siempre sales con un plan por escrito.»** Botones: **Reservar mi sesión** (WhatsApp) y **Analizar mi negocio gratis** (`/analisis`). Imagen: ver §9.

**Cinco servicios (tarjetas con precio visible, todos con IVA incluido)**
| Servicio | Para quién | Qué te llevas | Precio |
|---|---|---|---|
| **Sesión de estrategia** | «Si sientes que vendes menos de lo que podrías y no sabes por dónde empezar.» | Sesión de 90 minutos y un plan de una página con lo primero que conviene arreglar. | $1,490 |
| **Pon precio y arma tu oferta** | «Si no estás seguro de cuánto cobrar o de qué paquetes ofrecer.» | 2 sesiones y una hoja con tus precios, paquetes y márgenes. | $2,490 |
| **Plan de marketing a 90 días** | «Si publicas pero no ves clientes nuevos.» | Un plan con WhatsApp como canal principal, Google Maps, redes y calendario de contenido. | $3,490 |
| **Revisión de tu sitio o tienda** | «Si ya tienes sitio o tienda y no convierte.» | Una auditoría con la lista de mejoras ordenada por impacto. | $1,990 |
| **Acompañamiento mensual** | «Si quieres a alguien que te ayude a decidir cada mes.» | 2 sesiones de 60 minutos al mes y consultas por escrito durante la semana. | $2,490/mes |

**Cómo funciona (3 pasos, aprobado):** 1 «Nos escribes por WhatsApp y platicamos tu caso.» · 2 «Agendamos la sesión.» · 3 «Recibes tu plan por escrito.» Modalidad, pago, plazos y garantía: propuesta en el §13.

**Si después quieres construirlo:** «Si contratas un Sitio Funcional o una Plataforma dentro de los 30 días siguientes, lo que pagaste de consultoría se descuenta del proyecto.»

**Quién te atiende (aprobado):** «Un experto de USERS: diseño UX/UI y desarrollo, respaldado por un equipo con varios años de experiencia combinada en diseño, desarrollo, marketing, estrategia de negocio para pymes y gestión de producto.» Debajo, **«Los expertos que nos acompañan»**: cinco tarjetas **sin nombres**, solo especialidad (ver §14). No se publica ningún título, certificación o cargo que no exista; lo que respalda el trabajo son los proyectos. Foto: ilustración "Quién responde" con el pie «Imágenes generadas con IA», hasta que haya fotos reales.

**Honestidad:** «Si lo que necesitas es una herramienta estándar o todavía no necesitas tecnología, te lo decimos.»

**Preguntas frecuentes (5)**
1. **¿Necesito tener un sitio?** «No. Muchas sesiones son antes de tener sitio.»
2. **¿Qué pasa si no me sirve?** «Si en la Sesión de estrategia no te llevas un plan claro, te devolvemos tu pago. En los demás servicios, ajustamos tu plan sin costo durante los 7 días siguientes.» (§13)
3. **¿Cuánto dura cada servicio?** Según la tabla. Entregables siempre por escrito.
4. **¿Cuándo recibo mi plan?** «Entre 2 y 5 días hábiles después de tu última sesión, según el servicio.» (§13)
5. **¿Me dan factura?** «Sí. Emitimos factura (CFDI).»

**Cierre:** «¿Platicamos?» + **Reservar mi sesión** (WhatsApp, mensaje: «Hola, vi la consultoría en users.mx y quiero reservar una sesión.»).

---

## 6. `/nosotros`
| Bloque | Cambio |
|---|---|
| H1 | Se queda: «Construimos tecnología web que hace algo por tu negocio». |
| Párrafo inicial | «USERS es un estudio mexicano de tecnología web. Trabajamos con negocios que ya venden y quieren profesionalizar una parte concreta de su operación: lo que ve el cliente, lo que usa el equipo, o las dos cosas.» |
| Presencia, función y control (cierre) | «Las tres están en todo proyecto. Lo que cambia de un punto de inicio a otro es hasta dónde llegan Función y Control: así se reparten en Sitio Funcional, Plataforma y App a medida.» |
| Nuevo párrafo (voz de USERS) | «Además de construir, ayudamos a decidir: con consultoría para ordenar tu oferta, tus precios y tu marketing antes de invertir.» + enlace **Ver la consultoría →** |
| "Hablas directamente…" | Pasa a «Hablas directamente con un experto de USERS», sin firma con nombre. Añadir la fila «Los expertos que nos acompañan» y el pie «Imágenes generadas con IA». |
| "Lo que acordamos antes de empezar" | Se queda; añadir «Todos los precios incluyen IVA.» |
| CTA final | **Platicarlo por WhatsApp** → WhatsApp (corrige el ⚠ de `/contacto`). |
| Metadata title | «Nosotros — quién responde por tu proyecto \| USERS» |

---

## 7. `/proyectos` y los cinco casos

**Regla de estado (se muestra, no se esconde).** Cada proyecto lleva una etiqueta:
- **En operación:** lo usa un negocio hoy (Greek Gym, Las Frescas, Llevelín).
- **Demo en vivo:** funciona y se puede probar, pero todavía no está en operación (Framestein, PITAHAYA).
Los cinco se ven igual de cuidados (misma tarjeta, misma página de detalle, capturas o video, enlace en vivo). Lo único que cambia es la etiqueta. Para las demos no se publican testimonios, cifras ni la palabra «cliente», hasta que exista uno.
*Por qué así:* cumple tu meta (que todos vean algo en vivo) y evita que alguien pruebe una demo, pida hablar con quien la usa y descubra que se presentó como operando. Quita fuerza a la confianza más de lo que la da. Si una demo pasa a operación, se cambia la etiqueta y se agrega su resultado real.

**Índice.** H1 y párrafo se quedan. Cada tarjeta muestra el nivel («Plataforma», «Sitio Funcional», «App a medida») como referencia de tamaño y el estado. En `lib/projects.ts` se añade `status: "operacion" | "demo"` y se actualiza la regla del archivo (hoy dice que solo entra trabajo hecho para un cliente).

**Casos en operación.** El H2 **«Qué demuestra este caso»** pasa a **«Qué cambió para el negocio»**, redactado desde el cliente y **sin cifras que no se puedan comprobar** (regla vigente de `lib/projects.ts`). Testimonios: Greek Gym (Alexis N.) y Las Frescas (Mariana Lara); Llevelín no tiene todavía y no se inventa. Las Frescas: botón «Ver el sitio en vivo ↗».

**Framestein (demo en vivo) — Sitio Funcional con cobro en línea.**
- Resumen: «Un cotizador a la medida del cliente, con pago en línea al aceptar.»
- Secciones: Contexto · Reto (cotizar a mano consume tiempo y se pierden ventas) · Qué construimos (cotizador personalizado, resumen de la cotización, pago en línea) · **Qué puedes probar** (lista de lo que hace la demo) · **Probar la demo ↗**.
- **[PENDIENTE]** giro/tipo de negocio, URL pública y qué pasos de la demo funcionan hoy.

**PITAHAYA (demo en vivo) — Plataforma.**
- Resumen: «Reserva de citas con perfil de clienta y un panel para administrar la agenda.»
- Secciones: Contexto (estudio de belleza) · Reto (agenda por mensajes, sin historial) · Qué construimos (reserva de citas, perfil de usuario, panel de gestión) · **Qué puedes probar** · **Probar la demo ↗**.
- **[PENDIENTE]** confirmar qué funciona hoy (solo se describe lo que se puede probar), verificar que `pitahaya.vercel.app` abra sin inicio de sesión de Vercel y que no muestre datos reales de clientas (usar datos de prueba).

**Qué conviene empezar a registrar para tener resultados reales** (nada se publica hasta que sea un dato real):
| Proyecto | Dato a registrar |
|---|---|
| Greek Gym | Qué dejó de hacerse a mano (cobros, accesos, inventario) y desde cuándo; si el equipo ya no captura dos veces. |
| Las Frescas | Cotizaciones recibidas ya armadas contra mensajes sueltos; si el cliente se queja menos de «cuánto cuesta». |
| Llevelín | Qué puntos de venta lo usan hoy y si el corte de caja ya sale del sistema. |
| Framestein / PITAHAYA | Primera cotización pagada / primera cita reservada por una persona real, con permiso para citarla. |

**Cierre del caso:** «¿Tu negocio tiene un problema parecido?» se queda, con **Platicarlo por WhatsApp**.

---

## 8. `/contacto`, ayuda, chat, blog, legales y rutas técnicas
- **`/contacto`:** el párrafo inicial se queda. «Escribir por WhatsApp» → **Platicarlo por WhatsApp**. «¿Con quién hablo?» → «Con quien construye el proyecto, no con un intermediario.» Añadir cuarta ruta: **«Quiero una sesión de consultoría»** → WhatsApp con mensaje específico. En «¿Cómo se paga?» y «¿Desde cuánto?»: precios nuevos con IVA incluido. No prometer tiempo de respuesta hasta confirmarlo **[CONFIRMAR]**.
- **`/ayuda` y base de conocimiento del chat (`lib/knowledge-base.ts`):** actualizar nombres y precios; corregir los 3 ⚠ del inventario (ancla `#proceso`, «Cotizar seguimiento →» y «Cotizar →» que hoy llevan al Motor); retirar la categoría «Productos USERS» y toda mención de ACTIIVA/MEDIICA; añadir consultoría y extras.
- **`/productos`:** se retira del menú, del sitemap y del chat. La ruta redirige a `/soluciones`. El botón «Quiero probar ACTIIVA» desaparece.
- **Blog (4 artículos):** el contenido se queda. Actualizar los CTA al final (**Analizar mi negocio** y **Platicarlo por WhatsApp**) y cualquier mención de "Web Activa" o de precios.
- **`/aviso-de-privacidad`:** se queda; revisión legal fuera de este deck.
- **`/analisis` (Motor), `/centro-de-atencion`, `/acceso`, 404:** solo actualizar nombres de niveles, precios y botones cuando aparezcan. El Motor deberá recomendar los nuevos nombres.
- **Global (header, footer, flotantes):** menú «Soluciones · Consultoría · Proyectos · Nosotros · Contacto»; en el pie, «Sitio Funcional desde $8,900 MXN, IVA incluido». Los botones flotantes del móvil se quedan.
- **`llms.txt`, sitemap, JSON-LD y metadatos:** regenerar desde `siteConfig` con nombres y precios nuevos; añadir `/consultoria`, `/proyectos/framestein` y `/proyectos/pitahaya`. En el JSON-LD y `llms.txt`, quitar el nombre de personas (queda solo la organización).
- **Motor de Análisis (`/analisis`):** ajustes y agregados en `docs/users-website/MOTOR_AUDITORIA_V1.md` (se implementa junto con el §10, paso 6).

---

## 9. Imágenes para el resto del sitio (opción A: reutilizar lo aprobado)
| Página | Imagen | Origen |
|---|---|---|
| `/soluciones` (tarjetas) | Una por solución | `servicio-web-activa` (Sitio Funcional), `card-funcion`, `card-control`, `servicio-plataforma`, `servicio-app-a-medida`; para Consultoría: imagen nueva |
| Páginas de solución | Cabecera con la misma imagen de la tarjeta | Las mismas |
| `/consultoria` (hero) | **Imagen nueva:** una persona dueña de negocio y un asesor revisando un plan sobre un mostrador, ambiente cálido | IA con pie «Imágenes generadas con IA», o foto de stock con licencia **[PENDIENTE]** |
| `/nosotros` | `quien-responde-haza` y círculos de negocios | Ya existen |
| `/proyectos` y casos | Capturas y pósters existentes | Ya existen |
| Framestein y PITAHAYA | Capturas (o un clip corto) de la demo en móvil y escritorio, 4 a 6 por caso | **[PENDIENTE]** se toman de las demos en vivo con datos de prueba |
| `/contacto` | Sin foto (página de acción) | — |
Renombrar `servicio-web-activa.webp` a `servicio-sitio-funcional.webp` junto con el cambio de nombre.

---

## 10. Orden de implementación (después de aprobar)
1. `lib/site-config.ts` y `lib/solutions.ts`: nombres, precios, IVA incluido, alcance de cada nivel y extras; `OfferId` `web-activa` → `sitio-funcional`.
2. Sistema de botones y los ⚠ del inventario.
3. Home completa (§2).
4. `/soluciones` y las 5 páginas (§3 y §4).
5. `/consultoria` (§5) y menú.
6. `/nosotros`, `/proyectos` (con `status` y los dos casos nuevos), `/contacto` (§6 a §8) y Motor de Análisis (`MOTOR_AUDITORIA_V1.md`).
7. Retiro de `/productos`; chat, `llms.txt`, sitemap y metadatos.
8. Imágenes (§9).
9. Revisión final y checklist de pre-publicación.

## 11. Pendientes reales (lo único que falta de ti)
1. **Framestein:** URL pública, tipo de negocio y qué funciona hoy en la demo.
2. **PITAHAYA:** qué funciona hoy, que la URL abra sin login y que use datos de prueba.
3. **Capturas** de las dos demos.
4. **Imagen del hero de `/consultoria`:** IA con pie «Imágenes generadas con IA» o foto de stock con licencia.

(Cerrados en la ronda 2: consultoría §13, expertos §14 y Motor `MOTOR_AUDITORIA_V1.md`, listo para implementar.)

## 12. Registro de cambios de esta ronda (2026-11-25)
- «Escríbele a Haza» → **«Escríbele a un experto»**; todo «Haza» del sitio → «un experto» (voz plural, sin firmas con nombre).
- Casos: de 3 a 5, con estado visible (En operación / Demo en vivo) y sin resultados inventados (§7).
- Cerrados: CFDI sí; $399 y $1,290 con IVA; tiempos 3–5 y 6–8 semanas; tienda sencilla hasta 10 productos; credenciales (experiencia combinada, sin cifras); fórmula de colaboradores; «cómo funciona» de 3 pasos; quién te atiende; FAQ de consultoría.
- Nuevo: «Los expertos que nos acompañan» (§14, sin nombres).
- Nuevo: auditoría del Motor en archivo aparte.

**Ronda 2 (2026-11-25):** tiempos 3–5 y 6–8 semanas; presencial sin costo de traslado en CDMX y zona metropolitana (solo se cobra fuera); acompañamiento mensual sin cupo; cinco expertos sin nombres; Motor aprobado y especificado al detalle.

## 13. Consultoría: modalidad, pago y políticas (aprobado con ajustes, ronda 2)
| Tema | Propuesta |
|---|---|
| Modalidad | Videollamada por defecto. También presencial: sin costo de traslado en CDMX y su zona metropolitana; fuera de ella, el traslado se acuerda y se cobra antes de confirmar. |
| Pago | 100% al reservar (no aplica 60/40). Acompañamiento mensual: se cobra por adelantado cada mes y puedes cancelar antes del siguiente cobro. |
| Reprogramar | Gratis hasta 24 horas antes, una vez. |
| Garantía | **Sesión de estrategia:** si al terminar no te llevas un plan claro, te devolvemos tu pago. **Los demás:** ajustes sin costo a tu plan escrito durante 7 días. |
| Entrega del plan | Sesión de estrategia: 2 días hábiles · Precio y oferta: 3 · Plan de marketing: 5 · Revisión de sitio o tienda: 5 · Acompañamiento: resumen por escrito de cada sesión en 24 horas. |
| Cupo del acompañamiento | Sin límite por ahora; se pondrá cuando haya demanda que lo justifique. La página no dice «cupos limitados». |
| Abono | Se mantiene: lo pagado se descuenta si contratas Sitio Funcional o Plataforma en 30 días. |
| Factura | Sí (CFDI). |

## 14. Los expertos que nos acompañan (aprobado, sin nombres)
Fila de cinco tarjetas en `/consultoria`, `/nosotros` y la sección «Quién lo construye» de la home. Cada tarjeta: ícono o ilustración neutra («Imágenes generadas con IA»), título de especialidad y una línea de lo que hace por tu proyecto. Sin nombres, sin años por persona (la experiencia combinada se dice una sola vez, sin cifras, arriba de la fila).

| Tarjeta | Una línea para el cliente |
|---|---|
| **Experta en diseño y UI** | «Cuida cómo se ve y se siente tu sitio, para que transmita confianza.» |
| **Experta en marketing y creación de contenido** | «Define qué decir y dónde, para que tu mensaje llegue a quien lo necesita.» |
| **Experto en gestión de proyectos y backend** | «Organiza los tiempos y construye lo que hay detrás: datos, cuentas y pagos.» |
| **Experto en UX, Product Management, estrategia de negocio y desarrollo fullstack multiplataforma** | «Convierte lo que tu negocio necesita en un producto claro y lo construye de punta a punta.» |
| **Experto en redes y servidores** | «Mantiene tu sitio rápido, seguro y siempre en línea.» |

Regla: las tarjetas describen especialidades reales del equipo. Si cambia alguien, se cambia la tarjeta y la cifra de años.



## 15. Ajustes de la ronda 3 (2026-11-25)
- **Precios:** Plataforma **desde $18,900** (antes $24,900). App a medida **sin precio de lista: «A cotizar tras un diagnóstico de tu proceso»** (antes desde $59,900). El Sitio Funcional no cambia ($8,900).
- **Botones:** el botón de Niveles es «Analizar mi negocio» (sin excepciones al sistema de botones).
- **¿Qué necesitas?:** tarjetas separadas, banner de foto arriba con encuadre por imagen y etiqueta de nivel.
- **Estados de caso:** además de «En operación» y «Demo en vivo» existe **«En desarrollo»** (PITAHAYA hasta que su reserva funcione de punta a punta).
- **Fotos de «Quién te atiende»:** en páginas distintas a la Home se usan recortes distintos de la ilustración «Quién responde» (§9), nunca la misma imagen repetida.
