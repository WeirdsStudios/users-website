# Inventario de copy y de acciones

> Generado el 2026-11-24 sobre la rama `feat/users-fotos-v1` (build de producción local, 1440 px, reduced-motion).
> Método: un script de Playwright recorre cada ruta y extrae el texto renderizado (titulares, párrafos, botones, etiquetas, microcopy, `alt`, `aria-label`, placeholders), los enlaces, los formularios y la metadata. Después cruza cada texto con el código (`app/`, `components/`, `lib/`) y anota el archivo y la línea donde aparece. **Solo documenta; no cambia nada.**

**Cómo leerlo**
- **Orden:** los bloques siguen el orden de la pantalla de arriba abajo. Dentro de cada bloque se sigue el orden de lectura del DOM: en rejillas, tarjeta por tarjeta.
- **Mayúsculas:** salen como se ven. Muchas etiquetas están en minúsculas en el código y las pone en mayúsculas el CSS (`uppercase`).
- **Fuente:** `archivo:línea` es la primera coincidencia, priorizando la página y lo que importa. `(+N)` indica que el mismo texto aparece en N archivos más; antes de editarlo conviene buscarlo (ver `DONDE_EDITAR_TEXTOS.md`).
- **«— (dinámico)»:** el texto se arma en el código (precios de `lib/site-config.ts`, fechas, contadores) o no se encontró literal.
- **Precios:** salen siempre de `lib/site-config.ts` y se insertan con `siteConfig.pricing`.
- **Avisos:** ⚠ marca un enlace roto, uno que apunta a `/productos`, una URL externa dudosa o un texto que no coincide con su destino. ℹ marca algo que solo conviene saber.

## Resumen

- **Rutas inventariadas:** 25, más los componentes globales (header, menú móvil, footer, flotantes, chat y banner de cookies).
- **Avisos ⚠:** 5 filas. Detalle abajo.

- `/nosotros` · «Hablar con USERS» → /contacto · ⚠ mismo texto, otro destino: en el resto del sitio «Hablar con USERS» lleva a WhatsApp (10×)
- `/proyectos/las-frescas` · «Ver lasfrescas.vercel.app ↗» → https://lasfrescas.vercel.app · ⚠ URL externa dudosa: lasfrescas.vercel.app (dominio de despliegue, no del cliente)
- `/ayuda` · «Cómo trabajamos →» → /#como-trabajamos · ⚠ enlace roto: ancla #como-trabajamos NO existe
- `/ayuda` · «Cotizar seguimiento →» → /analisis · ⚠ El texto promete cotizar el seguimiento; el destino es el Motor de Análisis, que diagnostica proyectos nuevos y no cotiza planes de seguimiento.
- `/ayuda` · «Cotizar →» → /analisis · ⚠ El texto dice «Cotizar»; el destino es el Motor de Análisis, que da una referencia de inversión, no una cotización.

## 0. Componentes globales

Se ven en todas las rutas públicas (salvo donde se indica). En las secciones por ruta no se repiten; solo se listan si cambian.

### 0.1 Enlace «Saltar al contenido»

Texto: «Saltar al contenido» → `#contenido` (visible solo al enfocarlo con Tab) · `app/layout.tsx:109`.

### 0.2 Header (escritorio, 1440)

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Imagen | alt: USERS — inicio · `/logos/imagotipo_user.svg` | `components/site/Header.tsx:70` |
| 2 | aria-label | nav: Principal | `components/site/Header.tsx:79 (+9)` |
| 3 | Enlace | Soluciones | `components/site/Footer.tsx:50 (+24)` |
| 4 | Enlace | Proyectos | `components/site/Footer.tsx:68 (+45)` |
| 5 | Enlace | Nosotros | `components/site/Footer.tsx:98 (+21)` |
| 6 | Enlace | Contacto | `components/site/Footer.tsx:19 (+27)` |
| 7 | Enlace | Analizar mi negocio | `components/site/Footer.tsx:101 (+10)` |

**Acciones del header:**

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| USERS — inicio | `/` | No | Header | 200 |  |
| Soluciones | `/soluciones` | No | Header | 200 |  |
| Proyectos | `/proyectos` | No | Header | 200 |  |
| Nosotros | `/nosotros` | No | Header | 200 |  |
| Contacto | `/contacto` | No | Header | 200 |  |
| Analizar mi negocio | `/analisis` | No | Header | 200 |  |

### 0.3 Menú móvil (390, abierto con «Abrir menú»)

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Imagen | alt: USERS — inicio · `/logos/imagotipo_user_black.svg` | `components/site/Header.tsx:70` |
| 2 | Enlace *(oculto en 1440)* | Soluciones | `components/site/Footer.tsx:50 (+24)` |
| 3 | Enlace *(oculto en 1440)* | Proyectos | `components/site/Footer.tsx:68 (+45)` |
| 4 | Enlace *(oculto en 1440)* | Nosotros | `components/site/Footer.tsx:98 (+21)` |
| 5 | Enlace *(oculto en 1440)* | Contacto | `components/site/Footer.tsx:19 (+27)` |
| 6 | Enlace *(oculto en 1440)* | Analizar mi negocio | `components/site/Footer.tsx:101 (+10)` |
| 7 | aria-label | button: Cerrar menú | `components/site/Header.tsx:110` |
| 8 | aria-label | nav: Principal móvil | `components/site/Header.tsx:139` |
| 9 | Enlace | Soluciones | `components/site/Footer.tsx:50 (+24)` |
| 10 | Enlace | Proyectos | `components/site/Footer.tsx:68 (+45)` |
| 11 | Enlace | Nosotros | `components/site/Footer.tsx:98 (+21)` |
| 12 | Enlace | Contacto | `components/site/Footer.tsx:19 (+27)` |
| 13 | Enlace | Analizar mi negocio | `components/site/Footer.tsx:101 (+10)` |
| 14 | Enlace | Hablar por WhatsApp | `components/site/Header.tsx:165` |
| 15 | Enlace | Central de Ayuda | `components/site/Footer.tsx:11 (+10)` |

**Acciones del menú móvil:**

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| USERS — inicio | `/` | No | Header | 200 |  |
| Soluciones | `/soluciones` | No | Header | 200 |  |
| Proyectos | `/proyectos` | No | Header | 200 |  |
| Nosotros | `/nosotros` | No | Header | 200 |  |
| Contacto | `/contacto` | No | Header | 200 |  |
| Analizar mi negocio | `/analisis` | No | Header | 200 |  |
| Hablar por WhatsApp | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, vi users.mx y me interesa cotizar un proyecto para mi negocio.» | Sí | Header |  |  |
| Central de Ayuda | `/ayuda` | No | Header | 200 |  |

### 0.4 Footer

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Imagen | alt: USERS · `/logos/imagotipo_user.svg` | `app/layout.tsx:41 (+63)` |
| 2 | Párrafo | Desarrollo web y software para PyMEs en México. | `lib/site-config.ts:216` |
| 3 | Párrafo | Siempre contigo, siempre creciendo. | `components/site/Footer.tsx:32 (+1)` |
| 4 | Párrafo | Ciudad de México, México hola@users.mx | `lib/site-config.ts:263` |
| 5 | aria-label | nav: Pie de página | `components/site/Footer.tsx:47 (+2)` |
| 6 | H2 | SOLUCIONES | `components/site/Footer.tsx:50 (+24)` |
| 7 | Elemento de lista | Desarrollo web | `app/layout.tsx:41 (+15)` |
| 8 | Elemento de lista | App a medida | `lib/site-config.ts:132 (+9)` |
| 9 | Elemento de lista | Punto de venta a medida | `lib/solutions.ts:102` |
| 10 | Elemento de lista | Cotizadores digitales | `lib/solutions.ts:118 (+1)` |
| 11 | Elemento de lista | Portales para clientes | `lib/solutions.ts:134 (+1)` |
| 12 | H2 | PROYECTOS | `components/site/Footer.tsx:68 (+45)` |
| 13 | Elemento de lista | Greek Gym | `lib/blog.ts:131 (+13)` |
| 14 | Elemento de lista | Llevelín | `lib/projects.ts:117 (+7)` |
| 15 | Elemento de lista | Las Frescas | `lib/blog.ts:88 (+9)` |
| 16 | Elemento de lista | Ver todos | `components/site/Footer.tsx:86 (+2)` |
| 17 | H2 | EMPRESA | `components/site/Footer.tsx:94 (+12)` |
| 18 | Elemento de lista | Nosotros | `components/site/Footer.tsx:98 (+21)` |
| 19 | Elemento de lista | Contacto | `components/site/Footer.tsx:19 (+27)` |
| 20 | Elemento de lista | Cómo trabajamos | `components/site/Footer.tsx:100 (+10)` |
| 21 | Elemento de lista | Analizar mi negocio | `components/site/Footer.tsx:101 (+10)` |
| 22 | Elemento de lista | Central de Ayuda | `components/site/Footer.tsx:11 (+10)` |
| 23 | H2 | ESCRIBIMOS | `components/site/Footer.tsx:118 (+2)` |
| 24 | Elemento de lista | Por qué tu negocio necesita más qu… | `lib/blog.ts:45` |
| 25 | Elemento de lista | De un gimnasio en Ecatepec al desa… | `lib/blog.ts:104` |
| 26 | Elemento de lista | El costo real de no tener un siste… | `lib/blog.ts:149` |
| 27 | Elemento de lista | Ver el blog | `components/site/Footer.tsx:136` |
| 28 | Párrafo | users.mx © 2026 | — (dinámico) |
| 29 | Enlace | Aviso de privacidad | `components/site/Footer.tsx:156 (+3)` |
| 30 | Botón | Preferencias de cookies | `components/site/Footer.tsx:159 (+3)` |
| 31 | Párrafo | Web Activa desde $12,900 MXN | `components/site/Footer.tsx:162 (+4)` |

**Acciones del footer:**

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| hola@users.mx | `mailto:hola@users.mx` | No | Footer | mailto |  |
| Desarrollo web | `/soluciones/desarrollo-web` | No | Footer | 200 |  |
| App a medida | `/soluciones/software-a-medida` | No | Footer | 200 |  |
| Punto de venta a medida | `/soluciones/punto-de-venta-a-medida` | No | Footer | 200 |  |
| Cotizadores digitales | `/soluciones/cotizadores-digitales` | No | Footer | 200 |  |
| Portales para clientes | `/soluciones/portales-para-clientes` | No | Footer | 200 |  |
| Greek Gym | `/proyectos/greek-gym` | No | Footer | 200 |  |
| Llevelín | `/proyectos/llevelin` | No | Footer | 200 |  |
| Las Frescas | `/proyectos/las-frescas` | No | Footer | 200 |  |
| Ver todos | `/proyectos` | No | Footer | 200 |  |
| Nosotros | `/nosotros` | No | Footer | 200 |  |
| Contacto | `/contacto` | No | Footer | 200 |  |
| Cómo trabajamos | `/#proceso` | No | Footer | 200 |  |
| Analizar mi negocio | `/analisis` | No | Footer | 200 |  |
| Central de Ayuda | `/ayuda` | No | Footer | 200 |  |
| Por qué tu negocio necesita más qu… | `/blog/por-que-tu-negocio-necesita-mas-que-un-sitio-web-bonito` | No | Footer | 200 |  |
| De un gimnasio en Ecatepec al desa… | `/blog/de-un-gimnasio-en-ecatepec-al-desarrollo-de-actiiva` | No | Footer | 200 |  |
| El costo real de no tener un siste… | `/blog/el-costo-real-de-no-tener-un-sistema-de-gestion-para-tu-negocio` | No | Footer | 200 |  |
| Ver el blog | `/blog` | No | Footer | 200 |  |
| Aviso de privacidad | `/aviso-de-privacidad` | No | Footer | 200 |  |

### 0.5 Botones flotantes («¿Necesitas ayuda?» y WhatsApp)

No aparecen en `/analisis` ni en `/centro-de-atencion` (el de ayuda) ni en `/acceso`.

**¿Necesitas ayuda? Abrir el Centro de Atención**

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | button: ¿Necesitas ayuda? Abrir el Centro de Atención | `components/support/SupportWidget.tsx:107` |
| 2 | Botón | ¿Necesitas ayuda? | `components/support/SupportWidget.tsx:106` |

**Contactar por WhatsApp**

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | a: Contactar por WhatsApp | `components/site/WhatsAppButton.tsx:45` |
| 2 | Enlace | Escríbenos por WhatsApp | `components/site/WhatsAppButton.tsx:71 (+3)` |

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Escríbenos por WhatsApp *(aria-label: Contactar por WhatsApp)* | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, vengo de users.mx y quiero saber más de sus servicios.» | Sí | Global fijo · Contactar por WhatsApp |  |  |

### 0.6 Chat de ayuda (panel abierto desde «¿Necesitas ayuda?», estado inicial)

Las respuestas del chat salen de `lib/knowledge-base.ts` (las mismas entradas que la Central de Ayuda, § /ayuda) y de `lib/support/`. Aquí, solo lo que se ve al abrir.

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | div: Centro de Atención USERS | `components/support/SupportChat.tsx:15 (+5)` |
| 2 | Párrafo | CENTRO DE ATENCIÓN | `components/support/SupportChat.tsx:15 (+20)` |
| 3 | aria-label | button: Cerrar el Centro de Atención | `components/support/SupportWidget.tsx:75` |
| 4 | Párrafo | CENTRO DISPONIBLE · ESPECIALISTA FUERA DE HORARIO | `components/support/SupportChat.tsx:215` |
| 5 | H2 | ¿En qué podemos ayudarte? | `components/support/SupportChat.tsx:236 (+1)` |
| 6 | Párrafo | Empieza por lo más común o escribe tu consulta. El Centro te orienta de inmediato y, cuando haga falta, te conecta con nuestro equipo. | `components/support/SupportChat.tsx:240` |
| 7 | Elemento de lista | Algo dejó de funcionar | `components/support/SupportChat.tsx:39 (+1)` |
| 8 | Elemento de lista | Necesito cambiar un texto | `components/support/SupportChat.tsx:44 (+1)` |
| 9 | Elemento de lista | Quiero agregar una función | `components/support/SupportChat.tsx:49` |
| 10 | Elemento de lista | Perdí un acceso | `components/support/SupportChat.tsx:52 (+1)` |
| 11 | Elemento de lista | Cómo van mis avances | `components/support/SupportChat.tsx:53` |
| 12 | Elemento de lista | Quiero hablar con alguien | `components/support/SupportChat.tsx:56` |
| 13 | Etiqueta *(solo lector de pantalla)* | Escribe tu consulta | `components/support/SupportChat.tsx:240` |
| 14 | Placeholder | Escribe tu consulta… | `components/support/SupportChat.tsx:372` |
| 15 | Botón | Enviar | `components/support/SupportChat.tsx:383 (+4)` |
| 16 | Párrafo | No compartas contraseñas ni información sensible. | `components/support/SupportChat.tsx:388` |
| 17 | Botón | Abrir Centro de Atención | `components/support/SupportChat.tsx:397 (+1)` |

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | button: Cerrar el Centro de Atención | `components/support/SupportWidget.tsx:75` |
| 2 | Botón | Cerrar | `components/support/SupportChat.tsx:19 (+7)` |

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | a: Contactar por WhatsApp | `components/site/WhatsAppButton.tsx:45` |
| 2 | Enlace | Escríbenos por WhatsApp | `lib/knowledge-base.ts:120 (+3)` |

### 0.7 Banner de cookies (primera visita) y panel de preferencias

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Párrafo | Usamos cookies para que el sitio funcione y, si nos lo permites, para medir cómo se usa y mostrarte nuestros anuncios. Aviso de privacidad | `components/consent/ConsentBanner.tsx:206` |
| 2 | Botón | Aceptar | `components/consent/ConsentBanner.tsx:18 (+1)` |
| 3 | Botón | Rechazar | `components/consent/ConsentBanner.tsx:18 (+2)` |
| 4 | Botón | Preferencias | `components/consent/ConsentBanner.tsx:16 (+4)` |

**Panel «Preferencias»:**

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Preferencias de cookies | `components/consent/ConsentBanner.tsx:105 (+3)` |
| 2 | Párrafo | Elige qué quieres permitir. Puedes cambiarlo cuando quieras desde el pie de página. | `components/consent/ConsentBanner.tsx:108` |
| 3 | Párrafo | Necesarias | `components/consent/ConsentBanner.tsx:116` |
| 4 | Párrafo | Hacen que el sitio funcione: recordar tu conversación con el Centro de Atención y el borrador del Motor de Análisis. No se comparten con nadie. | `components/consent/ConsentBanner.tsx:118` |
| 5 | Texto | SIEMPRE | `components/consent/ConsentBanner.tsx:124 (+24)` |
| 6 | Texto | Medición | `components/consent/ConsentBanner.tsx:132 (+6)` |
| 7 | Texto | Nos dice qué páginas se ven y qué botones se usan, para mejorar el sitio. Nunca guardamos lo que escribes. | `components/consent/ConsentBanner.tsx:134` |
| 8 | Texto | Publicidad | `components/consent/ConsentBanner.tsx:150 (+4)` |
| 9 | Texto | Permite a Meta y Google saber que visitaste el sitio, para mostrarte nuestros anuncios y medir si funcionan. | `components/consent/ConsentBanner.tsx:152` |
| 10 | Botón | Guardar preferencias | `components/consent/ConsentBanner.tsx:173` |
| 11 | Botón | Rechazar opcionales | `components/consent/ConsentBanner.tsx:180` |
| 12 | Párrafo | Más detalle en el aviso de privacidad. | `components/consent/ConsentBanner.tsx:185` |
| 13 | Enlace | aviso de privacidad | `components/consent/ConsentBanner.tsx:187 (+3)` |

## 1. `/`

Archivo de la página: `app/page.tsx` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### Tecnología para vender más y operar mejor

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Imagen | alt vacío (decorativa) · `/imgs/hero/hero-laptop-original.webp` | `components/sections/Hero.tsx:37` |
| 2 | Texto | WEB, PLATAFORMAS Y APPS · NEGOCIOS MEXICANOS | `components/sections/Hero.tsx:108` |
| 3 | H1 | Tecnología para vender más y operar mejor | `components/sections/Hero.tsx:113` |
| 4 | Párrafo | Sitios web y apps que trabajan para tu negocio. | `components/sections/Hero.tsx:117` |
| 5 | Enlace | Analizar mi negocio → | `components/sections/FinalCTA.tsx:112 (+10)` |
| 6 | Enlace | Hablar con nosotros | `components/sections/Hero.tsx:136 (+2)` |
| 7 | Párrafo | Web Activa desde $12,900 MXN \| plataformas y apps según alcance | `components/sections/Hero.tsx:150` |

#### Sistemas web para pequeñas y medianas empresas (#como-funciona)

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Texto | CÓMO CONSTRUIMOS | `components/sections/Capas.tsx:62 (+1)` |
| 2 | H2 | Sistemas web para pequeñas y medianas empresas | `components/sections/Capas.tsx:68` |
| 3 | Párrafo | Te ofrecemos tres niveles de soluciones. Analizamos tu empresa y te orientamos para que sepas cuál le aporta más a tu negocio según la etapa en la que esté. | `components/sections/Capas.tsx:71` |
| 4 | Imagen | alt vacío (decorativa) · `/imgs/cards/card-presencia.webp` | — (dinámico) |
| 5 | Texto | 01 | — (dinámico) |
| 6 | H3 | Presencia | `components/sections/Capas.tsx:6 (+14)` |
| 7 | Párrafo | Lo que ve tu cliente. | `components/sections/Capas.tsx:31` |
| 8 | Párrafo | El lugar al que llega quien te buscó en Google, escaneó tu tarjeta o vio tu Instagram. Construido para explicar el negocio y generar contacto, no solo para verse bien. | `components/sections/Capas.tsx:33` |
| 9 | Elemento de lista | Desarrollo web → | `components/sections/ComoTrabajamos.tsx:84 (+15)` |
| 10 | Imagen | alt vacío (decorativa) · `/imgs/cards/card-funcion.webp` | — (dinámico) |
| 11 | Texto | 02 | — (dinámico) |
| 12 | H3 | Función | `components/sections/Capas.tsx:6 (+9)` |
| 13 | Párrafo | Algo útil que puede hacer ahí mismo. | `components/sections/Capas.tsx:40` |
| 14 | Párrafo | Cotizar, reservar, pedir, consultar o dejar una solicitud completa. Es la parte que te devuelve el tiempo que hoy se va en contestar lo mismo por mensaje. | `components/sections/Capas.tsx:42` |
| 15 | Elemento de lista | Cotizadores digitales → | `lib/solutions.ts:118 (+1)` |
| 16 | Elemento de lista | Portales para clientes → | `lib/solutions.ts:134 (+1)` |
| 17 | Imagen | alt vacío (decorativa) · `/imgs/cards/card-control.webp` | — (dinámico) |
| 18 | Texto | 03 | — (dinámico) |
| 19 | H3 | Control | `components/sections/Capas.tsx:6 (+12)` |
| 20 | Párrafo | Lo que tú administras. | `components/sections/Capas.tsx:49` |
| 21 | Párrafo | Tu panel: las solicitudes que entran, el contenido clave y la actividad del sitio. Sin depender de nosotros para cada cambio. | `components/sections/Capas.tsx:51` |
| 22 | Elemento de lista | App a medida → | `components/sections/Capas.tsx:17 (+9)` |
| 23 | Elemento de lista | Punto de venta a medida → | `lib/solutions.ts:102` |
| 24 | Enlace | Ver todas las soluciones → | `components/sections/Capas.tsx:137 (+1)` |

#### Tres puntos de inicio (#niveles)

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Texto | CÓMO EMPEZAMOS | `components/sections/Niveles.tsx:35` |
| 2 | H2 | Tres puntos de inicio | `components/sections/Niveles.tsx:41` |
| 3 | Párrafo | No son paquetes cerrados. Cada uno es un punto de partida que se adapta a las necesidades de tu negocio. | `components/sections/Niveles.tsx:44` |
| 4 | Imagen | alt vacío (decorativa) · `/imgs/servicios/servicio-web-activa.webp` | — (dinámico) |
| 5 | Elemento de lista | 01 PUNTO DE ENTRADA Web Activa Desde $12,900 MXN Negocios que ya venden y necesitan que su presencia digital deje de ser un folleto. Lo que hoy se resuelve contestando los mismos mensajes: precios, disponibilidad, catálogo, solicitudes. + Sitio responsivo, con estructura y contenido trabajados + Base técnica de SEO y analítica + Contacto y WhatsApp + Dominio y hosting el primer año + Una herramienta funcional acotada + Tu panel para administrar lo anterior Incluye una herramienta acotada, definida contigo al arrancar. Herramientas adicionales, integraciones o mayor complejidad se cotizan aparte. Alcance comparable: Las Frescas | `lib/site-config.ts:95 (+1)` |
| 6 | Imagen | alt vacío (decorativa) · `/imgs/servicios/servicio-plataforma.webp` | — (dinámico) |
| 7 | Elemento de lista | 02 Plataforma Desde $24,900 MXN Negocios con equipo, clientes recurrentes o varias sucursales que ya no caben en una hoja de cálculo. Cuando además del sitio público hace falta una capa privada donde el equipo o los clientes entren y trabajen. + Todo lo de Web Activa + Acceso con cuentas y perfiles + Portal de clientes o de socios + Reservas, membresías o pedidos + Inventario, caja o punto de venta + Roles, permisos y varias sucursales Son ejemplos de lo que una plataforma puede incluir, no una lista que entre completa en el precio de entrada. El alcance define la cotización. Alcance comparable: Greek Gym | `lib/site-config.ts:115` |
| 8 | Imagen | alt vacío (decorativa) · `/imgs/servicios/servicio-app-a-medida.webp` | — (dinámico) |
| 9 | Elemento de lista | 03 App a medida Desde $39,900 MXN Negocios cuya operación no se parece a la de nadie más y no encaja en una herramienta de catálogo. Cuando el proceso del negocio es el producto y el software tiene que construirse alrededor de él. + Aplicación web construida sobre tu proceso + Autenticación y roles + Flujos de trabajo propios + Base de datos y tableros + Automatizaciones e integraciones + Instalable en el dispositivo (PWA) El punto de partida no incluye todo lo anterior: una app a medida se cotiza por el proceso que tiene que sostener. Alcance comparable: Llevelín | `lib/site-config.ts:135` |
| 10 | Enlace | Ver qué nivel necesito → | `components/sections/Niveles.tsx:133` |
| 11 | Enlace | Contar mi caso por WhatsApp | `components/sections/Niveles.tsx:142` |
| 12 | Párrafo | Dominio y hosting incluidos el primer año en Web Activa. El sitio no deja de funcionar si no contratas seguimiento: el plan es opcional y la infraestructura se puede llevar por tu cuenta. | `lib/site-config.ts:403` |

#### Tres negocios, tres problemas distintos (#proyectos)

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Texto | TRABAJO REAL | `components/sections/CasosHome.tsx:57 (+2)` |
| 2 | H2 | Tres negocios, tres problemas distintos | `components/sections/CasosHome.tsx:63` |
| 3 | Enlace | VER TODOS → | `components/sections/CasosHome.tsx:71 (+2)` |
| 4 | Imagen | alt: Portada del sitio de Greek Gym en greekgym.mx · `/imgs/video/greekgym-poster.webp` | `components/sections/CasosHome.tsx:27` |
| 5 | Elemento de lista | SITIO GIMNASIO Y FITNESS · PUEBLA Greek Gym Sitio público + experiencia del socio + sistema administrativo Ver caso de Greek Gym → | `lib/projects.ts:63` |
| 6 | Imagen | alt: Portada del sitio de Las Frescas en lasfrescas.vercel.app, con el botón para personalizar la barra · `/imgs/video/lasfrescas-poster.webp` | `components/sections/CasosHome.tsx:31` |
| 7 | Elemento de lista | COTIZADOR SERVICIOS PARA EVENTOS · CIUDAD DE MÉXICO Las Frescas Sitio web + cotizador digital Ver caso de Las Frescas → | `lib/projects.ts:209 (+1)` |
| 8 | Imagen | alt: Punto de venta de Llevelín registrando productos en una venta · `/imgs/projects/llevelin/preview-poster.webp` | `components/sections/CasosHome.tsx:28 (+1)` |
| 9 | Elemento de lista | CAJA SUPERMERCADO Llevelín Punto de venta para cajas, autocobro e islas de atención Ver caso de Llevelín → | `lib/projects.ts:119` |

#### Qué pasa si trabajas con nosotros (#proceso)

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Texto | CÓMO TRABAJAMOS | `app/page.tsx:18 (+10)` |
| 2 | H2 | Qué pasa si trabajas con nosotros | `components/sections/ComoTrabajamos.tsx:106 (+1)` |
| 3 | Elemento de lista | 01 Entendemos Hablamos de tu negocio antes de proponer nada. | `components/sections/ComoTrabajamos.tsx:50 (+1)` |
| 4 | Elemento de lista | 02 Diseñamos Te mostramos el diseño antes de programar. Recibes: estructura y flujo para revisar y ajustar. | `components/sections/ComoTrabajamos.tsx:56` |
| 5 | Elemento de lista | 03 Construimos Desarrollamos por partes. Recibes: avances visibles del proyecto. | `components/sections/ComoTrabajamos.tsx:64` |
| 6 | Elemento de lista | 04 Lanzamos Configuramos dominio y hosting. Apruebas antes del pago final. Recibes: el proyecto publicado y cómo usarlo. | `components/sections/ComoTrabajamos.tsx:70` |
| 7 | Elemento de lista | 05 Seguimos Medimos qué funciona y ajustamos. | `components/sections/ComoTrabajamos.tsx:77 (+1)` |
| 8 | Párrafo | LO QUE ENTRA EN CADA PROYECTO, SEGÚN LO QUE NECESITE | `components/sections/ComoTrabajamos.tsx:182` |
| 9 | Elemento de lista | Estrategia de negocio | `components/sections/ComoTrabajamos.tsx:82 (+3)` |
| 10 | Elemento de lista | Diseño de producto y UX | `components/sections/ComoTrabajamos.tsx:83 (+1)` |
| 11 | Elemento de lista | Desarrollo web y de software | `components/sections/ComoTrabajamos.tsx:84 (+1)` |
| 12 | Elemento de lista | Cloud y redes | `components/sections/ComoTrabajamos.tsx:85 (+1)` |
| 13 | Elemento de lista | Identidad visual | `components/sections/ComoTrabajamos.tsx:86 (+2)` |
| 14 | Elemento de lista | SEO y medición | `components/sections/ComoTrabajamos.tsx:87 (+1)` |

#### Hablas directamente con quien lo construye (#equipo)

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Imagen | alt: Ilustración de Haza Munguía, fundador de USERS, trabajando con negocios · `/imgs/team/quien-responde-haza.webp` | `components/sections/Equipo.tsx:51` |
| 2 | Pie de imagen | Imágenes generadas con IA | `components/sections/Equipo.tsx:35` |
| 3 | Texto | QUIÉN RESPONDE POR TU PROYECTO | `components/sections/Equipo.tsx:89 (+1)` |
| 4 | H2 | Hablas directamente con quien lo construye | `components/sections/Equipo.tsx:95 (+1)` |
| 5 | Párrafo | No hay un vendedor que promete y alguien más que después interpreta. La persona que entiende tu negocio es la misma que define qué se construye y responde por la entrega. | `components/sections/Equipo.tsx:98` |
| 6 | Párrafo | Trabajo con colaboradores especialistas en diseño, mercadotecnia y desarrollo, según lo que necesite tu proyecto. | `components/sections/Equipo.tsx:103 (+1)` |
| 7 | H3 | Haza Munguía | `components/sections/Equipo.tsx:10 (+2)` |
| 8 | Párrafo | ESTRATEGIA Y DESARROLLO | `components/sections/Equipo.tsx:68 (+2)` |
| 9 | Párrafo | Traduce el problema del negocio en qué se construye y en qué orden. | `components/sections/Equipo.tsx:69 (+1)` |
| 10 | Enlace | CÓMO TRABAJAMOS Y EN QUÉ CONDICIONES → | `components/sections/Equipo.tsx:131 (+1)` |

#### Después de publicar, seguimos ahí (#soporte)

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Texto | DESPUÉS DEL LANZAMIENTO | `components/sections/CentroAtencion.tsx:119 (+5)` |
| 2 | H2 | Después de publicar, seguimos ahí | `components/sections/CentroAtencion.tsx:125` |
| 3 | Párrafo | Tres caminos distintos, según lo que necesites: atención, acompañamiento o un cambio nuevo. | `components/sections/CentroAtencion.tsx:128` |
| 4 | Elemento de lista | 01 24/7 Centro de Atención USERS Responde preguntas, orienta, ayuda a diagnosticar y deja preparada tu solicitud. Para dudas, orientación, ajustes y problemas de tus proyectos USERS. Centro automatizado · siempre Especialista USERS Lunes a sábado, 09:00–16:00 h, hora del centro de México. Fuera de ese horario tu solicitud queda registrada. Abrir Centro de Atención → | `components/sections/CentroAtencion.tsx:177` |
| 5 | Elemento de lista | 02 · MES A MES · OPCIONAL Planes de seguimiento Según alcance puede incluir infraestructura, monitoreo, respaldos, actualizaciones, soporte y ajustes evolutivos. Mensual, opcional y sin contrato forzoso. Sitio Para sitios web, landing pages y catálogos $399 MXN/mes Sistemas Para software con usuarios, cobros o base de datos Desde $1,290 MXN/mes Conocer el seguimiento → | `components/sections/CentroAtencion.tsx:216` |
| 6 | Elemento de lista | 03 · CUANDO QUIERAS ALGO NUEVO Cambios y evolución Una sección, una integración o una funcionalidad que se sale del seguimiento habitual. Se cotiza aparte, según alcance. Cotizar un cambio → | `components/sections/CentroAtencion.tsx:263` |

#### En 5 pasos, un diagnóstico de qué le falta a tu negocio y por dónde em (#analisis)

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Texto | GRATIS · SIN COMPROMISO | `components/sections/MotorCTA.tsx:40` |
| 2 | H2 | En 5 pasos, un diagnóstico de qué le falta a tu negocio y por dónde empezar. | `components/sections/MotorCTA.tsx:44` |
| 3 | Párrafo | Lo ves en pantalla al terminar. Sin hablar con nadie hasta que tú quieras. | `components/sections/MotorCTA.tsx:51` |
| 4 | Elemento de lista | Qué te falta y qué resolver primero | `components/sections/MotorCTA.tsx:31` |
| 5 | Elemento de lista | Qué puede esperar | `components/sections/MotorCTA.tsx:16 (+4)` |
| 6 | Elemento de lista | Una referencia de inversión, o si conviene cotizar | `components/sections/MotorCTA.tsx:31` |
| 7 | Enlace | Analizar mi negocio gratis → | `components/sections/MotorCTA.tsx:79` |
| 8 | Párrafo | 12 preguntas, todas menos una de opción múltiple · sin registro ni tarjeta | `components/sections/MotorCTA.tsx:88` |

#### Lo que dicen nuestros clientes

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Lo que dicen nuestros clientes | `components/sections/Testimonials.tsx:56` |
| 2 | Párrafo | Comentarios de clientes, editados para mayor claridad. | `components/sections/Testimonials.tsx:59` |
| 3 | Cita | Administrábamos el gimnasio en tres lugares distintos: el sitio por un lado, los socios por otro y la caja aparte. Ahora es un solo sistema. | `components/sections/Testimonials.tsx:34` |
| 4 | Pie de imagen | AN Alexis N. Greek Gym · Puebla | `components/sections/Testimonials.tsx:36 (+1)` |
| 5 | Cita | Antes casi toda cotización empezaba desde cero por mensaje. Ahora nuestros clientes revisan opciones y arman lo que necesitan antes de escribirnos. | `components/sections/Testimonials.tsx:45` |
| 6 | Pie de imagen | ML Mariana Lara Copropietaria · Las Frescas | `components/sections/Testimonials.tsx:47` |

#### ¿Empezamos? (#contacto)

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | ¿Empezamos? | `components/sections/FinalCTA.tsx:91` |
| 2 | Párrafo | Si ya sabes qué necesitas, escríbenos y lo platicamos. Si todavía no lo tienes claro, el análisis te da un punto de partida en unos minutos. | `components/sections/FinalCTA.tsx:94` |
| 3 | Párrafo | NO SÉ POR DÓNDE EMPEZAR | `components/sections/FinalCTA.tsx:102` |
| 4 | Párrafo | Contesta 5 pasos sobre tu negocio y recibe un diagnóstico con prioridades y un punto de partida de inversión. | `components/sections/FinalCTA.tsx:105` |
| 5 | Enlace | Analizar mi negocio → | `components/sections/FinalCTA.tsx:112 (+10)` |
| 6 | Párrafo | YA SÉ QUÉ NECESITO | `components/sections/FinalCTA.tsx:120 (+1)` |
| 7 | Párrafo | Cuéntanos qué tienes en mente y te decimos si podemos ayudarte y cómo. | `components/sections/FinalCTA.tsx:123 (+1)` |
| 8 | Enlace | Escribir por WhatsApp | `components/sections/FinalCTA.tsx:132 (+2)` |
| 9 | Párrafo | Otras formas de contacto · Lunes a sábado, 09:00 a 16:00 hrs · Ciudad de México · hola@users.mx | `components/sections/FinalCTA.tsx:142` |
| 10 | Párrafo | Siempre contigo, siempre creciendo. | `components/sections/FinalCTA.tsx:155 (+1)` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | users.mx — Desarrollo web y software para PyMEs en México | `app/layout.tsx:41 (+10)` |
| description | Desarrollo web y software para PyMEs en México. Construimos la presencia digital, los sistemas para operar el negocio y las experiencias que usan sus clientes. | `lib/site-config.ts:216` |
| og:title | users.mx — Desarrollo web y software para PyMEs en México | `app/layout.tsx:41 (+10)` |
| og:description | Desarrollo web y software para PyMEs en México. Construimos la presencia digital, los sistemas para operar el negocio y las experiencias que usan sus clientes. | `lib/site-config.ts:216` |
| og:image | /opengraph-image?a4cdc7a4d273288a | `app/opengraph-image.tsx` |
| canonical | / | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Analizar mi negocio → | `/analisis` | No | Tecnología para vender más y operar mejor | 200 |  |
| Hablar con nosotros | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, vi users.mx y me interesa cotizar un proyecto para mi negocio.» | Sí | Tecnología para vender más y operar mejor |  |  |
| Desarrollo web → | `/soluciones/desarrollo-web` | No | Sistemas web para pequeñas y medianas empresas (#como-funciona) | 200 |  |
| Cotizadores digitales → | `/soluciones/cotizadores-digitales` | No | Sistemas web para pequeñas y medianas empresas (#como-funciona) | 200 |  |
| Portales para clientes → | `/soluciones/portales-para-clientes` | No | Sistemas web para pequeñas y medianas empresas (#como-funciona) | 200 |  |
| App a medida → | `/soluciones/software-a-medida` | No | Sistemas web para pequeñas y medianas empresas (#como-funciona) | 200 |  |
| Punto de venta a medida → | `/soluciones/punto-de-venta-a-medida` | No | Sistemas web para pequeñas y medianas empresas (#como-funciona) | 200 |  |
| Ver todas las soluciones → | `/soluciones` | No | Sistemas web para pequeñas y medianas empresas (#como-funciona) | 200 |  |
| Las Frescas | `/proyectos/las-frescas` | No | Tres puntos de inicio (#niveles) | 200 |  |
| Greek Gym | `/proyectos/greek-gym` | No | Tres puntos de inicio (#niveles) | 200 |  |
| Llevelín | `/proyectos/llevelin` | No | Tres puntos de inicio (#niveles) | 200 |  |
| Ver qué nivel necesito → | `/analisis` | No | Tres puntos de inicio (#niveles) | 200 |  |
| Contar mi caso por WhatsApp | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, vi users.mx y me interesa cotizar un proyecto para mi negocio.» | Sí | Tres puntos de inicio (#niveles) |  |  |
| VER TODOS → | `/proyectos` | No | Tres negocios, tres problemas distintos (#proyectos) | 200 |  |
| Ver caso de Greek Gym → | `/proyectos/greek-gym` | No | Tres negocios, tres problemas distintos (#proyectos) | 200 |  |
| Ver caso de Las Frescas → | `/proyectos/las-frescas` | No | Tres negocios, tres problemas distintos (#proyectos) | 200 |  |
| Ver caso de Llevelín → | `/proyectos/llevelin` | No | Tres negocios, tres problemas distintos (#proyectos) | 200 |  |
| CÓMO TRABAJAMOS Y EN QUÉ CONDICIONES → | `/nosotros` | No | Hablas directamente con quien lo construye (#equipo) | 200 |  |
| Abrir Centro de Atención → | `/centro-de-atencion` | No | Después de publicar, seguimos ahí (#soporte) | 200 |  |
| Conocer el seguimiento → | `/ayuda#despues` | No | Después de publicar, seguimos ahí (#soporte) | 200 |  |
| Cotizar un cambio → | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, necesito ayuda con un proyecto que USERS desarrolló.» | Sí | Después de publicar, seguimos ahí (#soporte) | externo |  |
| Analizar mi negocio gratis → | `/analisis` | No | En 5 pasos, un diagnóstico de qué le falta a tu negocio y por dónde em (#analisis) | 200 |  |
| Analizar mi negocio → | `/analisis` | No | ¿Empezamos? (#contacto) | 200 |  |
| Escribir por WhatsApp | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, vi users.mx y me interesa cotizar un proyecto para mi negocio.» | Sí | ¿Empezamos? (#contacto) |  |  |
| Otras formas de contacto | `/contacto` | No | ¿Empezamos? (#contacto) | 200 |  |
| hola@users.mx | `mailto:hola@users.mx` | No | ¿Empezamos? (#contacto) | mailto |  |

## 2. `/nosotros`

Archivo de la página: `app/nosotros/page.tsx` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### Construimos tecnología web que hace algo por tu negocio

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Ruta de navegación | `app/nosotros/page.tsx:110 (+11)` |
| 2 | Enlace | Inicio | `app/nosotros/page.tsx:62 (+24)` |
| 3 | Texto | Nosotros | `app/nosotros/page.tsx:12 (+21)` |
| 4 | H1 | Construimos tecnología web que hace algo por tu negocio | `app/nosotros/page.tsx:119` |
| 5 | Párrafo | USERS es un estudio mexicano de desarrollo. Trabajamos con negocios que ya venden y necesitan profesionalizar una parte concreta de su operación: lo que ve el cliente, lo que el equipo usa por dentro, o las dos cosas. | `app/nosotros/page.tsx:122` |

#### Un sitio que solo informa deja el trabajo donde estaba

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Texto | POR QUÉ EXISTIMOS | `app/nosotros/page.tsx:130` |
| 2 | H2 | Un sitio que solo informa deja el trabajo donde estaba | `app/nosotros/page.tsx:138 (+1)` |
| 3 | Párrafo | La mayoría de los negocios con los que hablamos ya tiene presencia de algún tipo. Lo que no tiene es una que trabaje: siguen contestando los mismos mensajes, cotizando a mano y anotando en una hoja de cálculo lo que el sitio podría registrar solo. | `app/nosotros/page.tsx:143` |
| 4 | Párrafo | Por eso el proyecto más pequeño que hacemos no es un folleto digital. Combina tres capas, y esa es la diferencia con comprar una página. | `app/nosotros/page.tsx:149` |

#### Presencia, función y control

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Presencia, función y control | `app/nosotros/page.tsx:161 (+1)` |
| 2 | Elemento de lista | 01 Presencia Lo que ve tu cliente cuando te busca y te encuentra. | `app/nosotros/page.tsx:165` |
| 3 | Elemento de lista | 02 Función Algo útil que puede hacer ahí mismo: cotizar, reservar, pedir, consultar. | `app/nosotros/page.tsx:166 (+2)` |
| 4 | Elemento de lista | 03 Control Tu panel: las solicitudes que entran y el contenido clave, sin depender de nosotros. | `app/nosotros/page.tsx:167 (+2)` |
| 5 | Párrafo | Las tres están en todo proyecto. Lo que cambia entre niveles es hasta dónde llegan las dos últimas — así se reparten en Web Activa, Plataforma y App a medida. | `app/nosotros/page.tsx:177` |

#### Qué pasa si trabajas con nosotros

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Texto | CÓMO TRABAJAMOS | `app/nosotros/page.tsx:18 (+10)` |
| 2 | H2 | Qué pasa si trabajas con nosotros | `components/sections/ComoTrabajamos.tsx:106 (+1)` |
| 3 | Elemento de lista | 01 Entendemos Hablamos de tu negocio antes de proponer nada. | `components/sections/ComoTrabajamos.tsx:50 (+1)` |
| 4 | Elemento de lista | 02 Diseñamos Te mostramos el diseño antes de programar. Recibes: estructura y flujo para revisar y ajustar. | `components/sections/ComoTrabajamos.tsx:56` |
| 5 | Elemento de lista | 03 Construimos Desarrollamos por partes. Recibes: avances visibles del proyecto. | `components/sections/ComoTrabajamos.tsx:64` |
| 6 | Elemento de lista | 04 Lanzamos Configuramos dominio y hosting. Apruebas antes del pago final. Recibes: el proyecto publicado y cómo usarlo. | `components/sections/ComoTrabajamos.tsx:70` |
| 7 | Elemento de lista | 05 Seguimos Medimos qué funciona y ajustamos. | `components/sections/ComoTrabajamos.tsx:77 (+1)` |
| 8 | Párrafo | LO QUE ENTRA EN CADA PROYECTO, SEGÚN LO QUE NECESITE | `components/sections/ComoTrabajamos.tsx:182` |
| 9 | Elemento de lista | Estrategia de negocio | `components/sections/ComoTrabajamos.tsx:82 (+3)` |
| 10 | Elemento de lista | Diseño de producto y UX | `components/sections/ComoTrabajamos.tsx:83 (+1)` |
| 11 | Elemento de lista | Desarrollo web y de software | `components/sections/ComoTrabajamos.tsx:84 (+1)` |
| 12 | Elemento de lista | Cloud y redes | `components/sections/ComoTrabajamos.tsx:85 (+1)` |
| 13 | Elemento de lista | Identidad visual | `components/sections/ComoTrabajamos.tsx:86 (+2)` |
| 14 | Elemento de lista | SEO y medición | `components/sections/ComoTrabajamos.tsx:87 (+1)` |

#### Hablas directamente con quien lo construye

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Texto | QUIÉN RESPONDE POR TU PROYECTO | `app/nosotros/page.tsx:200 (+1)` |
| 2 | H2 | Hablas directamente con quien lo construye | `app/nosotros/page.tsx:206 (+1)` |
| 3 | Párrafo | No hay una cadena de vendedor, ejecutivo de cuenta y desarrollador. La persona que entiende tu negocio en la primera conversación es la misma que define qué se construye y responde por la entrega. | `app/nosotros/page.tsx:209` |
| 4 | Párrafo | Para un proyecto de este tamaño eso no es un detalle: es lo que evita que el contexto se pierda entre personas y que lo acordado en una junta llegue distinto a quien programa. | `app/nosotros/page.tsx:215` |
| 5 | Párrafo | Trabajo con colaboradores especialistas en diseño, mercadotecnia y desarrollo, según lo que necesite tu proyecto. | `app/nosotros/page.tsx:220 (+1)` |
| 6 | Párrafo | USERS trabaja hoy con esta estructura. Cuando crezca, lo diremos aquí — no antes. | `app/nosotros/page.tsx:224` |
| 7 | Imagen | alt: Ilustración de Haza Munguía, fundador de USERS, trabajando con negocios · `/imgs/team/quien-responde-haza.webp` | `components/sections/Equipo.tsx:51` |
| 8 | Pie de imagen | Imágenes generadas con IA | `components/sections/Equipo.tsx:35` |
| 9 | H3 | Haza Munguía | `app/nosotros/page.tsx:68 (+2)` |
| 10 | Párrafo | ESTRATEGIA Y DESARROLLO | `app/nosotros/page.tsx:68 (+2)` |
| 11 | Párrafo | Traduce el problema del negocio en qué se construye y en qué orden. | `app/nosotros/page.tsx:239 (+1)` |

#### La misma base sostiene un sitio, un portal y un punto de venta

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Texto | POR QUÉ WEB | `app/nosotros/page.tsx:18` |
| 2 | H2 | La misma base sostiene un sitio, un portal y un punto de venta | `app/nosotros/page.tsx:255` |
| 3 | Párrafo | Nos especializamos en tecnología web porque con ella podemos construir lo público y lo interno sin cambiar de mundo a medio camino. No es que lo demás esté mal: es que así el negocio puede empezar por una parte y sumar la siguiente sin tirar lo anterior. | `app/nosotros/page.tsx:258` |
| 4 | Elemento de lista | Se abre desde el navegador Tu equipo y tus clientes entran desde computadora, tablet o celular sin descargar ni actualizar nada. | `app/nosotros/page.tsx:50` |
| 5 | Elemento de lista | Se actualiza en un solo lugar Publicamos una vez y todos ven la versión nueva. No hay que perseguir a nadie para que instale. | `app/nosotros/page.tsx:53` |
| 6 | Elemento de lista | Crece sin rehacerse La misma base que sostiene un sitio público sostiene después un portal, un panel o un punto de venta. | `app/nosotros/page.tsx:58` |
| 7 | Elemento de lista | Se instala cuando conviene Si el uso lo justifica, la aplicación puede quedar en la pantalla de inicio del teléfono y abrirse como cualquier otra. | `app/nosotros/page.tsx:62` |

#### Lo que ya construimos

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Lo que ya construimos | `app/nosotros/page.tsx:279 (+1)` |
| 2 | Elemento de lista | GIMNASIO Y FITNESS Greek Gym Sitio público + experiencia del socio + sistema administrativo | `lib/projects.ts:63` |
| 3 | Elemento de lista | SUPERMERCADO Llevelín Punto de venta para cajas, autocobro e islas de atención | `lib/projects.ts:119` |
| 4 | Elemento de lista | SERVICIOS PARA EVENTOS Las Frescas Sitio web + cotizador digital | `lib/projects.ts:209 (+1)` |

#### Lo que acordamos antes de empezar

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Texto | EN QUÉ CONDICIONES | `app/nosotros/page.tsx:19 (+2)` |
| 2 | H2 | Lo que acordamos antes de empezar | `app/nosotros/page.tsx:313` |
| 3 | Término | Pagos | `app/nosotros/page.tsx:319 (+7)` |
| 4 | Definición | 60% al iniciar · 40% al entregar. El pago final se libera cuando apruebas el resultado, no antes. | `lib/site-config.ts:370 (+1)` |
| 5 | Término | Aprobación | `app/nosotros/page.tsx:325 (+3)` |
| 6 | Definición | No se libera el pago final hasta que apruebes el proyecto. Si algo no cumple lo acordado, seguimos ajustando. | `lib/site-config.ts:374` |
| 7 | Término | Revisiones | `app/nosotros/page.tsx:331 (+2)` |
| 8 | Definición | El alcance acordado incluye 3 rondas de revisión. Si a media obra aparece algo que no estaba contemplado, se cotiza aparte antes de construirlo. | `lib/site-config.ts:387` |
| 9 | Término | Por escrito | `app/nosotros/page.tsx:338 (+5)` |
| 10 | Definición | Antes de arrancar dejamos por escrito el alcance, los tiempos y las condiciones acordadas. | `lib/site-config.ts:381` |
| 11 | Término | El proyecto es tuyo | `app/nosotros/page.tsx:344` |
| 12 | Definición | El proyecto que pagaste es tuyo, incluidos sus datos. Si algún día trabajas con alguien más, coordinamos la entrega de lo que corresponda. | `lib/site-config.ts:384` |
| 13 | Término | Después de publicar | `app/nosotros/page.tsx:19 (+7)` |
| 14 | Definición | Incluye soporte el primer mes. Los planes de seguimiento son opcionales y se pueden cancelar — así funciona el seguimiento. | `app/nosotros/page.tsx:350` |
| 15 | Párrafo | Dominio y hosting incluidos el primer año en Web Activa. El sitio no deja de funcionar si no contratas seguimiento: el plan es opcional y la infraestructura se puede llevar por tu cuenta. | `lib/site-config.ts:403` |

#### ¿Quieres ver qué te conviene construir primero?

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | ¿Quieres ver qué te conviene construir primero? | `app/nosotros/page.tsx:380` |
| 2 | Párrafo | El análisis te da un punto de partida en unos minutos, sin hablar con nadie hasta que tú quieras. | `app/nosotros/page.tsx:383` |
| 3 | Enlace | Analizar mi negocio → | `app/nosotros/page.tsx:391 (+10)` |
| 4 | Enlace | Hablar con USERS | `app/nosotros/page.tsx:398 (+1)` |
| 5 | Párrafo | Lunes a sábado, 09:00 a 16:00 hrs · Ciudad de México · WhatsApp | `lib/projects.ts:208 (+3)` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | Nosotros — quién está detrás de USERS \| USERS | `app/nosotros/page.tsx:12 (+21)` |
| description | USERS es un estudio mexicano de tecnología web: sitios, plataformas y aplicaciones construidas alrededor de cómo opera cada negocio. Quién responde, cómo trabajamos y en qué condiciones. | `app/nosotros/page.tsx:32` |
| og:title | Nosotros — quién está detrás de USERS | `app/nosotros/page.tsx:12 (+21)` |
| og:description | USERS es un estudio mexicano de tecnología web: sitios, plataformas y aplicaciones construidas alrededor de cómo opera cada negocio. Quién responde, cómo trabajamos y en qué condiciones. | `app/nosotros/page.tsx:32` |
| og:image | /opengraph-image | `app/opengraph-image.tsx` |
| canonical | /nosotros | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx · AboutPage: Nosotros — quién está detrás de USERS · BreadcrumbList | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Inicio | `/` | No | Construimos tecnología web que hace algo por tu negocio | 200 |  |
| así se reparten en Web Activa, Plataforma y App a medida | `/#niveles` | No | Presencia, función y control | 200 |  |
| GIMNASIO Y FITNESS Greek Gym Sitio público + experiencia del socio + sistema administrativo | `/proyectos/greek-gym` | No | Lo que ya construimos | 200 |  |
| SUPERMERCADO Llevelín Punto de venta para cajas, autocobro e islas de atención | `/proyectos/llevelin` | No | Lo que ya construimos | 200 |  |
| SERVICIOS PARA EVENTOS Las Frescas Sitio web + cotizador digital | `/proyectos/las-frescas` | No | Lo que ya construimos | 200 |  |
| así funciona el seguimiento | `/#soporte` | No | Lo que acordamos antes de empezar | 200 |  |
| Analizar mi negocio → | `/analisis` | No | ¿Quieres ver qué te conviene construir primero? | 200 |  |
| Hablar con USERS | `/contacto` | No | ¿Quieres ver qué te conviene construir primero? | 200 | ⚠ mismo texto, otro destino: en el resto del sitio «Hablar con USERS» lleva a WhatsApp (10×) |
| WhatsApp | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, vengo de users.mx y quiero saber más de sus servicios.» | Sí | ¿Quieres ver qué te conviene construir primero? |  |  |

## 3. `/proyectos`

Archivo de la página: `app/proyectos/page.tsx` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### Sistemas y experiencias que ya construimos

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Ruta de navegación | `app/proyectos/page.tsx:52 (+11)` |
| 2 | Enlace | Inicio | `app/proyectos/page.tsx:28 (+24)` |
| 3 | Texto | Proyectos | `app/proyectos/page.tsx:10 (+45)` |
| 4 | H1 | Sistemas y experiencias que ya construimos | `app/proyectos/page.tsx:10` |
| 5 | Párrafo | Tres negocios distintos, tres problemas distintos. Ninguno necesitaba lo mismo. | `app/proyectos/page.tsx:64` |

#### Casos de cliente

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | section: Casos de cliente | `app/proyectos/page.tsx:71 (+2)` |
| 2 | Elemento de lista | greekgym.mx SITIO Sitio público — greekgym.mx 01 Greek Gym GIMNASIO Y FITNESS · PUEBLA Sitio público + experiencia del socio + sistema administrativo Un gimnasio con dos sucursales necesitaba que su sitio, sus socios y su caja dejaran de ser tres mundos separados. Ver caso → | `lib/projects.ts:63` |
| 3 | Video | video Recorrido por el sitio público de Greek Gym: sucursales, disciplinas y membresías | `lib/projects.ts:98` |
| 4 | Elemento de lista | Supermercado CAJA Cobro en caja — el flujo principal de la jornada 02 Llevelín SUPERMERCADO Punto de venta para cajas, autocobro e islas de atención Un supermercado no cobra en un solo lugar ni de una sola forma. Construimos un punto de venta que funciona igual en la caja, en el autocobro y en los mostradores donde se despacha y se pesa. Ver caso → | `lib/projects.ts:169` |
| 5 | Video | video Punto de venta de Llevelín registrando productos en una venta | `lib/projects.ts:170 (+1)` |
| 6 | Elemento de lista | lasfrescas.vercel.app COTIZADOR Del catálogo al cotizador — lasfrescas.vercel.app 03 Las Frescas SERVICIOS PARA EVENTOS · CIUDAD DE MÉXICO Sitio web + cotizador digital Cada cotización empezaba con una conversación manual por WhatsApp. Ahora el cliente arma lo que necesita antes de escribir. Ver caso → | `lib/projects.ts:244` |
| 7 | Video | video Recorrido por el sitio de Las Frescas y su cotizador de barras para eventos | `lib/projects.ts:245 (+1)` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | Proyectos — sistemas y experiencias que ya construimos \| USERS | `app/proyectos/page.tsx:10 (+45)` |
| description | Casos reales de USERS: sitio web y sistema administrativo para Greek Gym, punto de venta para el supermercado Llevelín y cotizador digital para Las Frescas. | `app/proyectos/page.tsx:12` |
| og:title | Proyectos — sistemas y experiencias que ya construimos \| USERS | `app/proyectos/page.tsx:10 (+45)` |
| og:description | Casos reales de desarrollo web y software para PyMEs mexicanas: Greek Gym, Llevelín y Las Frescas. | `app/proyectos/page.tsx:18` |
| og:image | /opengraph-image | `app/opengraph-image.tsx` |
| canonical | /proyectos | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx · BreadcrumbList | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Inicio | `/` | No | Sistemas y experiencias que ya construimos | 200 |  |
| Ver caso → | `/proyectos/greek-gym` | No | Casos de cliente | 200 |  |
| Ver caso → | `/proyectos/llevelin` | No | Casos de cliente | 200 |  |
| Ver caso → | `/proyectos/las-frescas` | No | Casos de cliente | 200 |  |

## 4. `/proyectos/greek-gym`

Archivo de la página: `app/proyectos/[slug]/page.tsx`, `lib/projects.ts` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### Greek Gym

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Ruta de navegación | `app/proyectos/[slug]/page.tsx:88 (+11)` |
| 2 | Enlace | Inicio | `app/proyectos/[slug]/page.tsx:57 (+24)` |
| 3 | Enlace | Proyectos | `app/proyectos/[slug]/page.tsx:28 (+45)` |
| 4 | Texto | Greek Gym | `lib/projects.ts:60 (+13)` |
| 5 | Párrafo | GIMNASIO Y FITNESS · PUEBLA | `lib/projects.ts:61 (+1)` |
| 6 | H1 | Greek Gym | `lib/projects.ts:60 (+13)` |
| 7 | Párrafo | Sitio público + experiencia del socio + sistema administrativo | `lib/projects.ts:63` |
| 8 | Párrafo | Un gimnasio con dos sucursales necesitaba que su sitio, sus socios y su caja dejaran de ser tres mundos separados. | `lib/projects.ts:65` |
| 9 | Elemento de lista | Sitio web | `lib/projects.ts:66 (+9)` |
| 10 | Elemento de lista | Reservas | `lib/projects.ts:66 (+14)` |
| 11 | Elemento de lista | Punto de venta | `lib/projects.ts:66 (+15)` |
| 12 | Elemento de lista | Roles y permisos | `lib/projects.ts:66 (+2)` |
| 13 | Elemento de lista | Multisucursal | `lib/projects.ts:66 (+1)` |

#### Material del proyecto

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | section: Material del proyecto | `app/proyectos/[slug]/page.tsx:127` |
| 2 | Texto | greekgym.mx | `lib/projects.ts:67 (+2)` |
| 3 | Video | video Recorrido por el sitio público de Greek Gym: sucursales, disciplinas y membresías | `lib/projects.ts:98` |
| 4 | Texto | SITIO | `app/proyectos/[slug]/page.tsx:57 (+73)` |
| 5 | Pie de imagen | Sitio público — greekgym.mx | `lib/projects.ts:97` |
| 6 | Texto | greekgym.mx | `lib/projects.ts:67 (+2)` |
| 7 | Video | video Recorrido por el sistema administrativo de Greek Gym: perfiles de acceso, catálogo y cobro | `lib/projects.ts:104` |
| 8 | Texto | SISTEMA | `lib/projects.ts:63 (+34)` |
| 9 | Pie de imagen | Sistema administrativo — perfiles de acceso y punto de venta | `lib/projects.ts:103` |

#### El negocio y el reto

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | El negocio y el reto | `app/proyectos/[slug]/page.tsx:155` |
| 2 | Párrafo | Greek Gym opera dos sucursales en Puebla con disciplinas, coaches y planes de membresía distintos en cada una. Su presencia digital tenía que atraer socios nuevos, pero por dentro el equipo necesitaba una herramienta para cobrar, controlar inventario y llevar la caja del día. | `lib/projects.ts:71` |
| 3 | Párrafo | Casi todo negocio de servicios tiene dos caras digitales que suelen construirse por separado y nunca se hablan: la que ve el cliente y la que usa el equipo para operar. Cuando eso pasa, la información se duplica, se contradice y alguien termina capturándola dos veces a mano. | `lib/projects.ts:73` |

#### Qué construimos

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Qué construimos | `app/proyectos/[slug]/page.tsx:169 (+4)` |
| 2 | Término | PRESENCIA | `lib/projects.ts:71 (+14)` |
| 3 | Definición | Sitio público con las dos sucursales, las disciplinas, los coaches y los planes de membresía. Es lo que encuentra quien busca un gimnasio en Puebla. | `lib/projects.ts:77` |
| 4 | Término | CLIENTES | `lib/projects.ts:7 (+28)` |
| 5 | Definición | Los socios reservan su clase por el mismo WhatsApp que ya usaban, sin instalar nada ni aprender otra aplicación. | `lib/projects.ts:81` |
| 6 | Término | OPERACIÓN | `lib/projects.ts:84 (+24)` |
| 7 | Definición | Sistema administrativo con tres perfiles de acceso, punto de venta, catálogo de productos y membresías, control de inventario y corte de caja. | `lib/projects.ts:85` |

#### Qué demuestra este caso

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Qué demuestra este caso | `app/proyectos/[slug]/page.tsx:197 (+1)` |
| 2 | Elemento de lista | — Construimos las dos caras del mismo negocio: la pública y la interna. | `lib/projects.ts:89` |
| 3 | Elemento de lista | — El software se adapta a cómo opera el negocio, incluyendo permisos distintos por puesto. | `lib/projects.ts:90` |
| 4 | Elemento de lista | — Una integración puede apoyarse en herramientas que el cliente ya usa, como WhatsApp. | `lib/projects.ts:91` |
| 5 | Párrafo | SOLUCIONES QUE RESPALDA ESTE CASO | `app/proyectos/[slug]/page.tsx:214` |
| 6 | Elemento de lista | Desarrollo web → | `lib/site-config.ts:199 (+15)` |
| 7 | Elemento de lista | App a medida → | `lib/site-config.ts:132 (+9)` |
| 8 | Elemento de lista | Portales para clientes → | `lib/solutions.ts:134 (+1)` |

#### ¿Tu negocio tiene un problema parecido?

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | ¿Tu negocio tiene un problema parecido? | `app/proyectos/[slug]/page.tsx:239` |
| 2 | Enlace | Analizar mi negocio → | `app/proyectos/[slug]/page.tsx:246 (+10)` |
| 3 | Enlace | Hablar con nosotros | `app/proyectos/[slug]/page.tsx:255 (+2)` |
| 4 | Enlace | Ver greekgym.mx ↗ | `components/sections/CasoDestacado.tsx:105` |

#### Otros proyectos

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Otros proyectos | `app/proyectos/[slug]/page.tsx:273 (+1)` |
| 2 | Párrafo | OTROS PROYECTOS | `app/proyectos/[slug]/page.tsx:273 (+1)` |
| 3 | Elemento de lista | Llevelín Punto de venta para cajas, autocobro e islas de atención → | `lib/projects.ts:119` |
| 4 | Elemento de lista | Las Frescas Sitio web + cotizador digital → | `lib/projects.ts:209 (+1)` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | Greek Gym — sitio web, reservas y sistema administrativo \| USERS | `lib/projects.ts:60 (+13)` |
| description | Cómo construimos para Greek Gym el sitio público, las reservas por WhatsApp y el sistema administrativo con roles, punto de venta e inventario para sus dos sucursales en Puebla. | `lib/projects.ts:111` |
| og:title | Greek Gym — sitio web, reservas y sistema administrativo \| USERS | `lib/projects.ts:60 (+13)` |
| og:description | Cómo construimos para Greek Gym el sitio público, las reservas por WhatsApp y el sistema administrativo con roles, punto de venta e inventario para sus dos sucursales en Puebla. | `lib/projects.ts:111` |
| og:image | /opengraph-image | `app/opengraph-image.tsx` |
| canonical | /proyectos/greek-gym | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx · BreadcrumbList | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Inicio | `/` | No | Greek Gym | 200 |  |
| Proyectos | `/proyectos` | No | Greek Gym | 200 |  |
| Desarrollo web → | `/soluciones/desarrollo-web` | No | Qué demuestra este caso | 200 |  |
| App a medida → | `/soluciones/software-a-medida` | No | Qué demuestra este caso | 200 |  |
| Portales para clientes → | `/soluciones/portales-para-clientes` | No | Qué demuestra este caso | 200 |  |
| Analizar mi negocio → | `/analisis` | No | ¿Tu negocio tiene un problema parecido? | 200 |  |
| Hablar con nosotros | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, vi users.mx y me interesa cotizar un proyecto para mi negocio.» | Sí | ¿Tu negocio tiene un problema parecido? |  |  |
| Ver greekgym.mx ↗ | `https://greekgym.mx` | Sí | ¿Tu negocio tiene un problema parecido? | externo (200) |  |
| Llevelín Punto de venta para cajas, autocobro e islas de atención → | `/proyectos/llevelin` | No | Otros proyectos | 200 |  |
| Las Frescas Sitio web + cotizador digital → | `/proyectos/las-frescas` | No | Otros proyectos | 200 |  |

## 5. `/proyectos/las-frescas`

Archivo de la página: `app/proyectos/[slug]/page.tsx`, `lib/projects.ts` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### Las Frescas

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Ruta de navegación | `app/proyectos/[slug]/page.tsx:88 (+11)` |
| 2 | Enlace | Inicio | `app/proyectos/[slug]/page.tsx:57 (+24)` |
| 3 | Enlace | Proyectos | `app/proyectos/[slug]/page.tsx:28 (+45)` |
| 4 | Texto | Las Frescas | `lib/projects.ts:206 (+9)` |
| 5 | Párrafo | SERVICIOS PARA EVENTOS · CIUDAD DE MÉXICO | `lib/projects.ts:207 (+1)` |
| 6 | H1 | Las Frescas | `lib/projects.ts:206 (+9)` |
| 7 | Párrafo | Sitio web + cotizador digital | `lib/projects.ts:209` |
| 8 | Párrafo | Cada cotización empezaba con una conversación manual por WhatsApp. Ahora el cliente arma lo que necesita antes de escribir. | `lib/projects.ts:211` |
| 9 | Elemento de lista | Sitio web | `lib/projects.ts:66 (+9)` |
| 10 | Elemento de lista | Cotizador | `lib/projects.ts:209 (+17)` |
| 11 | Elemento de lista | Catálogo | `lib/projects.ts:85 (+13)` |

#### Material del proyecto

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | section: Material del proyecto | `app/proyectos/[slug]/page.tsx:127` |
| 2 | Texto | lasfrescas.vercel.app | `lib/projects.ts:213 (+3)` |
| 3 | Video | video Recorrido por el sitio de Las Frescas y su cotizador de barras para eventos | `lib/projects.ts:245 (+1)` |
| 4 | Texto | COTIZADOR | `lib/projects.ts:209 (+17)` |
| 5 | Pie de imagen | Del catálogo al cotizador — lasfrescas.vercel.app | `lib/projects.ts:244` |

#### El negocio y el reto

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | El negocio y el reto | `app/proyectos/[slug]/page.tsx:155` |
| 2 | Párrafo | Las Frescas monta barras de paletas y snacks para eventos y ferias. Cada evento es distinto: cambia el número de invitados, los productos y el tipo de barra. Eso hacía que cotizar fuera una conversación larga, repetida decenas de veces al mes. | `lib/projects.ts:217` |
| 3 | Párrafo | Cuando cotizar depende de una conversación, el negocio solo puede atender tantas cotizaciones como mensajes alcance a responder. Además, muchas de esas conversaciones terminan sin compra, después de haber consumido tiempo real de alguien. | `lib/projects.ts:219` |

#### Qué construimos

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Qué construimos | `app/proyectos/[slug]/page.tsx:169 (+4)` |
| 2 | Término | PRESENCIA | `lib/projects.ts:71 (+14)` |
| 3 | Definición | Sitio que explica el servicio, muestra el catálogo y responde de entrada las preguntas que antes se hacían por mensaje. | `lib/projects.ts:223` |
| 4 | Término | COTIZADOR | `lib/projects.ts:209 (+17)` |
| 5 | Definición | El cliente configura su barra —productos, cantidad, tipo de evento— y obtiene una estimación antes de contactar. | `lib/projects.ts:227` |

#### Qué demuestra este caso

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Qué demuestra este caso | `app/proyectos/[slug]/page.tsx:197 (+1)` |
| 2 | Elemento de lista | — Un proceso comercial que dependía de conversación manual puede volverse digital sin perder el trato cercano. | `lib/projects.ts:231` |
| 3 | Elemento de lista | — El cliente llega a la conversación con la decisión avanzada, no desde cero. | `lib/projects.ts:232` |
| 4 | Párrafo | SOLUCIONES QUE RESPALDA ESTE CASO | `app/proyectos/[slug]/page.tsx:214` |
| 5 | Elemento de lista | Cotizadores digitales → | `lib/solutions.ts:118 (+1)` |
| 6 | Elemento de lista | Desarrollo web → | `lib/site-config.ts:199 (+15)` |

#### ¿Tu negocio tiene un problema parecido?

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | ¿Tu negocio tiene un problema parecido? | `app/proyectos/[slug]/page.tsx:239` |
| 2 | Enlace | Analizar mi negocio → | `app/proyectos/[slug]/page.tsx:246 (+10)` |
| 3 | Enlace | Hablar con nosotros | `app/proyectos/[slug]/page.tsx:255 (+2)` |
| 4 | Enlace | Ver lasfrescas.vercel.app ↗ | — (dinámico) |

#### Otros proyectos

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Otros proyectos | `app/proyectos/[slug]/page.tsx:273 (+1)` |
| 2 | Párrafo | OTROS PROYECTOS | `app/proyectos/[slug]/page.tsx:273 (+1)` |
| 3 | Elemento de lista | Greek Gym Sitio público + experiencia del socio + sistema administrativo → | `lib/projects.ts:63` |
| 4 | Elemento de lista | Llevelín Punto de venta para cajas, autocobro e islas de atención → | `lib/projects.ts:119` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | Las Frescas — sitio web y cotizador digital \| USERS | `lib/projects.ts:206 (+9)` |
| description | Cómo USERS convirtió el proceso de cotización manual de Las Frescas en un cotizador digital: el cliente configura su barra para eventos antes de iniciar la conversación. | `lib/projects.ts:252` |
| og:title | Las Frescas — sitio web y cotizador digital \| USERS | `lib/projects.ts:206 (+9)` |
| og:description | Cómo USERS convirtió el proceso de cotización manual de Las Frescas en un cotizador digital: el cliente configura su barra para eventos antes de iniciar la conversación. | `lib/projects.ts:252` |
| og:image | /opengraph-image | `app/opengraph-image.tsx` |
| canonical | /proyectos/las-frescas | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx · BreadcrumbList | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Inicio | `/` | No | Las Frescas | 200 |  |
| Proyectos | `/proyectos` | No | Las Frescas | 200 |  |
| Cotizadores digitales → | `/soluciones/cotizadores-digitales` | No | Qué demuestra este caso | 200 |  |
| Desarrollo web → | `/soluciones/desarrollo-web` | No | Qué demuestra este caso | 200 |  |
| Analizar mi negocio → | `/analisis` | No | ¿Tu negocio tiene un problema parecido? | 200 |  |
| Hablar con nosotros | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, vi users.mx y me interesa cotizar un proyecto para mi negocio.» | Sí | ¿Tu negocio tiene un problema parecido? |  |  |
| Ver lasfrescas.vercel.app ↗ | `https://lasfrescas.vercel.app` | Sí | ¿Tu negocio tiene un problema parecido? | externo (200) | ⚠ URL externa dudosa: lasfrescas.vercel.app (dominio de despliegue, no del cliente) |
| Greek Gym Sitio público + experiencia del socio + sistema administrativo → | `/proyectos/greek-gym` | No | Otros proyectos | 200 |  |
| Llevelín Punto de venta para cajas, autocobro e islas de atención → | `/proyectos/llevelin` | No | Otros proyectos | 200 |  |

## 6. `/proyectos/llevelin`

Archivo de la página: `app/proyectos/[slug]/page.tsx`, `lib/projects.ts` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### Llevelín

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Ruta de navegación | `app/proyectos/[slug]/page.tsx:88 (+11)` |
| 2 | Enlace | Inicio | `app/proyectos/[slug]/page.tsx:57 (+24)` |
| 3 | Enlace | Proyectos | `app/proyectos/[slug]/page.tsx:28 (+45)` |
| 4 | Texto | Llevelín | `lib/projects.ts:117 (+7)` |
| 5 | Párrafo | SUPERMERCADO | `lib/projects.ts:118 (+5)` |
| 6 | H1 | Llevelín | `lib/projects.ts:117 (+7)` |
| 7 | Párrafo | Punto de venta para cajas, autocobro e islas de atención | `lib/projects.ts:119` |
| 8 | Párrafo | Un supermercado no cobra en un solo lugar ni de una sola forma. Construimos un punto de venta que funciona igual en la caja, en el autocobro y en los mostradores donde se despacha y se pesa. | `lib/projects.ts:121` |
| 9 | Elemento de lista | Punto de venta | `lib/projects.ts:66 (+15)` |
| 10 | Elemento de lista | Autocobro | `lib/projects.ts:119 (+4)` |
| 11 | Elemento de lista | Islas de atención | `lib/projects.ts:119 (+1)` |
| 12 | Elemento de lista | Venta por peso | `lib/projects.ts:122 (+1)` |
| 13 | Elemento de lista | Retail | `lib/projects.ts:122 (+2)` |

#### Material del proyecto

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | section: Material del proyecto | `app/proyectos/[slug]/page.tsx:127` |
| 2 | Texto | Supermercado | `lib/projects.ts:118 (+5)` |
| 3 | Video | video Punto de venta de Llevelín: carrito, método de pago y cálculo del cambio | `lib/projects.ts:179` |
| 4 | Texto | CAJA | `lib/projects.ts:65 (+19)` |
| 5 | Pie de imagen | Cobro en caja — del carrito al cambio a devolver | `lib/projects.ts:178` |
| 6 | Texto | Supermercado | `lib/projects.ts:118 (+5)` |
| 7 | Video | video Pantalla de inventario de Llevelín con listado de productos y alta de uno nuevo | `lib/projects.ts:186` |
| 8 | Texto | INVENTARIO | `lib/projects.ts:71 (+10)` |
| 9 | Pie de imagen | Inventario — alta de producto y existencias | `lib/projects.ts:185` |
| 10 | Texto | Supermercado | `lib/projects.ts:118 (+5)` |
| 11 | Video | video Reporte de ventas de Llevelín con totales del día, balance mensual y tickets | `lib/projects.ts:193` |
| 12 | Texto | REPORTE | `lib/projects.ts:151 (+6)` |
| 13 | Pie de imagen | Reporte de ventas — el día y el mes contra su meta | `lib/projects.ts:192` |

#### El negocio y el reto

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | El negocio y el reto | `app/proyectos/[slug]/page.tsx:155` |
| 2 | Párrafo | Llevelín es un supermercado nuevo en México. Vende en piso como cualquier supermercado y además tiene su propia app de delivery. USERS desarrolló su sistema de punto de venta. | `lib/projects.ts:125` |
| 3 | Párrafo | Un supermercado no tiene un punto de cobro: tiene varios, y cada uno funciona distinto. La caja necesita velocidad con un cajero experto. El autocobro lo opera un cliente que nunca vio el sistema y no puede equivocarse. Y en las islas —salchichonería, frutas y verduras— se despacha a granel, se pesa y se etiqueta antes de cobrar. Un mismo producto no se vende igual en los tres lugares. | `lib/projects.ts:127` |

#### Qué construimos

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Qué construimos | `app/proyectos/[slug]/page.tsx:169 (+4)` |
| 2 | Término | CAJAS | `lib/projects.ts:119 (+3)` |
| 3 | Definición | El flujo principal de cobro, pensado para volumen: que el cajero pueda trabajar rápido durante toda la jornada sin pelearse con la interfaz. | `lib/projects.ts:131` |
| 4 | Término | AUTOCOBRO | `lib/projects.ts:119 (+4)` |
| 5 | Definición | El mismo sistema en modo autoservicio, operado directamente por el cliente. Cambia lo que se muestra, lo que se permite y cómo se resuelve un error. | `lib/projects.ts:135` |
| 6 | Término | ISLAS DE ATENCIÓN | `lib/projects.ts:119 (+1)` |
| 7 | Definición | Funciones adicionales para los mostradores donde se atiende y se despacha —salchichonería, frutas y verduras— con venta por peso, no por pieza escaneada. | `lib/projects.ts:139` |

#### Qué demuestra este caso

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Qué demuestra este caso | `app/proyectos/[slug]/page.tsx:197 (+1)` |
| 2 | Elemento de lista | — Un mismo sistema puede tener modos distintos según quién lo usa y dónde: cajero, cliente o personal de mostrador. | `lib/projects.ts:143` |
| 3 | Elemento de lista | — Construimos software para operación física de alto volumen, no solo interfaces de oficina. | `lib/projects.ts:144` |
| 4 | Elemento de lista | — El desarrollo se organiza alrededor de cómo vende el negocio, incluso cuando vende de varias formas a la vez. | `lib/projects.ts:145` |
| 5 | Párrafo | SOLUCIONES QUE RESPALDA ESTE CASO | `app/proyectos/[slug]/page.tsx:214` |
| 6 | Elemento de lista | Punto de venta a medida → | `lib/solutions.ts:102` |
| 7 | Elemento de lista | App a medida → | `lib/site-config.ts:132 (+9)` |

#### ¿Tu negocio tiene un problema parecido?

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | ¿Tu negocio tiene un problema parecido? | `app/proyectos/[slug]/page.tsx:239` |
| 2 | Enlace | Analizar mi negocio → | `app/proyectos/[slug]/page.tsx:246 (+10)` |
| 3 | Enlace | Hablar con nosotros | `app/proyectos/[slug]/page.tsx:255 (+2)` |

#### Otros proyectos

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Otros proyectos | `app/proyectos/[slug]/page.tsx:273 (+1)` |
| 2 | Párrafo | OTROS PROYECTOS | `app/proyectos/[slug]/page.tsx:273 (+1)` |
| 3 | Elemento de lista | Greek Gym Sitio público + experiencia del socio + sistema administrativo → | `lib/projects.ts:63` |
| 4 | Elemento de lista | Las Frescas Sitio web + cotizador digital → | `lib/projects.ts:209 (+1)` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | Llevelín — punto de venta para cajas, autocobro e islas \| USERS | `lib/projects.ts:117 (+7)` |
| description | Punto de venta desarrollado por USERS para el supermercado Llevelín: un mismo sistema operando en cajas, en autocobro y en islas de atención con venta por peso. | `lib/projects.ts:200` |
| og:title | Llevelín — punto de venta para cajas, autocobro e islas \| USERS | `lib/projects.ts:117 (+7)` |
| og:description | Punto de venta desarrollado por USERS para el supermercado Llevelín: un mismo sistema operando en cajas, en autocobro y en islas de atención con venta por peso. | `lib/projects.ts:200` |
| og:image | /opengraph-image | `app/opengraph-image.tsx` |
| canonical | /proyectos/llevelin | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx · BreadcrumbList | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Inicio | `/` | No | Llevelín | 200 |  |
| Proyectos | `/proyectos` | No | Llevelín | 200 |  |
| Punto de venta a medida → | `/soluciones/punto-de-venta-a-medida` | No | Qué demuestra este caso | 200 |  |
| App a medida → | `/soluciones/software-a-medida` | No | Qué demuestra este caso | 200 |  |
| Analizar mi negocio → | `/analisis` | No | ¿Tu negocio tiene un problema parecido? | 200 |  |
| Hablar con nosotros | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, vi users.mx y me interesa cotizar un proyecto para mi negocio.» | Sí | ¿Tu negocio tiene un problema parecido? |  |  |
| Greek Gym Sitio público + experiencia del socio + sistema administrativo → | `/proyectos/greek-gym` | No | Otros proyectos | 200 |  |
| Las Frescas Sitio web + cotizador digital → | `/proyectos/las-frescas` | No | Otros proyectos | 200 |  |

## 7. `/soluciones`

Archivo de la página: `app/soluciones/page.tsx` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### ¿Qué podemos construir para tu negocio?

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Ruta de navegación | `app/soluciones/page.tsx:52 (+11)` |
| 2 | Enlace | Inicio | `app/soluciones/page.tsx:29 (+24)` |
| 3 | Texto | Soluciones | `app/soluciones/page.tsx:9 (+24)` |
| 4 | H1 | ¿Qué podemos construir para tu negocio? | `app/soluciones/page.tsx:61` |
| 5 | Párrafo | Cinco formas de resolver un problema concreto. Empieza por la que se parezca más a lo que te está costando trabajo hoy. | `app/soluciones/page.tsx:64` |
| 6 | Elemento de lista | Web Activa desde $12,900 MXN | `components/site/Footer.tsx:162 (+4)` |
| 7 | Elemento de lista | Plataforma desde $24,900 MXN | — (dinámico) |
| 8 | Elemento de lista | App a medida desde $39,900 MXN | `lib/site-config.ts:132 (+9)` |
| 9 | Párrafo | Puntos de partida, no paquetes cerrados: el alcance define la cotización. | `app/soluciones/page.tsx:85 (+1)` |

#### Presencia

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Presencia | `app/soluciones/page.tsx:22 (+14)` |
| 2 | Párrafo | Lo que ve quien te busca, te encuentra o recibe tu tarjeta. | `lib/solutions.ts:52` |
| 3 | Elemento de lista | Desarrollo web «Necesito una página web para mi negocio.» Sitios, landing pages, catálogos y tiendas en línea que además resuelven algo concreto y se administran desde tu panel. Suele partir de Web Activa, desde $12,900 MXN → | `lib/solutions.ts:71` |

#### Operación

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Operación | `lib/blog.ts:13 (+24)` |
| 2 | Párrafo | Las herramientas con las que tu equipo trabaja todos los días. | `lib/solutions.ts:56` |
| 3 | Elemento de lista | App a medida «Quiero dejar de operar con Excel y herramientas sueltas.» Aplicaciones web con cuentas, roles y flujos propios, construidas alrededor de cómo trabaja tu negocio. Suele partir de App a medida, desde $39,900 MXN → | `lib/solutions.ts:89` |
| 4 | Elemento de lista | Punto de venta a medida «Los puntos de venta que existen no encajan con cómo operamos.» Sistemas de punto de venta para operaciones que cobran en varios lugares y de varias formas: cajas, autocobro y mostradores de atención. → | `lib/solutions.ts:104` |

#### Clientes

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Clientes | `app/soluciones/page.tsx:11 (+28)` |
| 2 | Párrafo | Lo que tus clientes pueden resolver por su cuenta. | `lib/solutions.ts:60` |
| 3 | Elemento de lista | Cotizadores digitales «Pierdo mucho tiempo cotizando por WhatsApp.» Herramientas para que el cliente estructure lo que necesita antes de iniciar la conversación. → | `lib/solutions.ts:122` |
| 4 | Elemento de lista | Portales para clientes «Quiero que mis clientes resuelvan cosas sin escribirme.» Espacios donde tus clientes consultan, solicitan o gestionan lo suyo sin depender de un mensaje. Suele partir de Plataforma, desde $24,900 MXN → | `lib/solutions.ts:136` |

#### Cada solución está respaldada por trabajo entregado

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Cada solución está respaldada por trabajo entregado | `app/soluciones/page.tsx:162` |
| 2 | Párrafo | 5 soluciones · 3 casos de cliente | `app/soluciones/page.tsx:165` |
| 3 | Enlace | Ver los proyectos → | `app/soluciones/page.tsx:171` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | Soluciones — qué podemos construir para tu negocio \| USERS | `app/soluciones/page.tsx:9 (+24)` |
| description | Desarrollo web, software a medida, puntos de venta, cotizadores y portales para clientes. Cinco formas de resolver un problema concreto de tu negocio. | `app/soluciones/page.tsx:11` |
| og:title | Soluciones — qué podemos construir para tu negocio \| USERS | `app/soluciones/page.tsx:9 (+24)` |
| og:description | Desarrollo web, software a medida, puntos de venta, cotizadores y portales para clientes. | `app/soluciones/page.tsx:11` |
| og:image | /opengraph-image | `app/opengraph-image.tsx` |
| canonical | /soluciones | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx · BreadcrumbList | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Inicio | `/` | No | ¿Qué podemos construir para tu negocio? | 200 |  |
| Desarrollo web «Necesito una página web para mi negocio.» Sitios, landing pages, catálogos y tiendas en línea que además resuelven algo concreto y se administran desde tu panel. Suele partir de Web Activa, desde $12,900 MXN → | `/soluciones/desarrollo-web` | No | Presencia | 200 |  |
| App a medida «Quiero dejar de operar con Excel y herramientas sueltas.» Aplicaciones web con cuentas, roles y flujos propios, construidas alrededor de cómo trabaja tu negocio. Suele partir de App a medida, desde $39,900 MXN → | `/soluciones/software-a-medida` | No | Operación | 200 |  |
| Punto de venta a medida «Los puntos de venta que existen no encajan con cómo operamos.» Sistemas de punto de venta para operaciones que cobran en varios lugares y de varias formas: cajas, autocobro y mostradores de atención. → | `/soluciones/punto-de-venta-a-medida` | No | Operación | 200 |  |
| Cotizadores digitales «Pierdo mucho tiempo cotizando por WhatsApp.» Herramientas para que el cliente estructure lo que necesita antes de iniciar la conversación. → | `/soluciones/cotizadores-digitales` | No | Clientes | 200 |  |
| Portales para clientes «Quiero que mis clientes resuelvan cosas sin escribirme.» Espacios donde tus clientes consultan, solicitan o gestionan lo suyo sin depender de un mensaje. Suele partir de Plataforma, desde $24,900 MXN → | `/soluciones/portales-para-clientes` | No | Clientes | 200 |  |
| Ver los proyectos → | `/proyectos` | No | Cada solución está respaldada por trabajo entregado | 200 |  |

## 8. `/soluciones/desarrollo-web`

Archivo de la página: `app/soluciones/desarrollo-web/page.tsx` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### Desarrollo web para negocios que necesitan algo más que una página bon

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Ruta de navegación | `components/solutions/SolutionShell.tsx:66 (+11)` |
| 2 | Enlace | Inicio | `components/site/Header.tsx:14 (+24)` |
| 3 | Enlace | Soluciones | `app/soluciones/desarrollo-web/page.tsx:20 (+24)` |
| 4 | Texto | Desarrollo web | `app/soluciones/desarrollo-web/page.tsx:74 (+15)` |
| 5 | Párrafo | WEB ACTIVA | `app/soluciones/desarrollo-web/page.tsx:30 (+15)` |
| 6 | H1 | Desarrollo web para negocios que necesitan algo más que una página bonita | `app/soluciones/desarrollo-web/page.tsx:74` |
| 7 | Párrafo | Para negocios mexicanos que ya venden y necesitan que su sitio trabaje. Toda web que entregamos sale activa: explica el negocio, resuelve algo concreto para tu cliente y te deja un panel para administrarla. | `app/soluciones/desarrollo-web/page.tsx:75` |
| 8 | Enlace | Analizar mi negocio → | `components/site/Footer.tsx:101 (+10)` |
| 9 | Enlace | Hablar con USERS | `components/solutions/SolutionShell.tsx:102 (+1)` |
| 10 | Párrafo | Desde $12,900 MXN · Greek Gym y Las Frescas empezaron aquí · ver los casos | `app/soluciones/desarrollo-web/page.tsx:83` |

#### Qué forma toma, según lo que el negocio necesite

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Qué forma toma, según lo que el negocio necesite | `app/soluciones/desarrollo-web/page.tsx:98` |
| 2 | Elemento de lista | 01 Sitio corporativo Explica el negocio, muestra servicios y genera contacto. Es el punto de llegada de quien te buscó en Google o recibió tu tarjeta. | `app/soluciones/desarrollo-web/page.tsx:46` |
| 3 | Elemento de lista | 02 Landing page Una sola página enfocada en una campaña o un servicio. Útil cuando envías tráfico de anuncios y necesitas medir qué convierte. | `app/soluciones/desarrollo-web/page.tsx:51` |
| 4 | Elemento de lista | 03 Catálogo digital Tu inventario o tus servicios navegables, sin necesidad de vender en línea. Muchos negocios necesitan mostrar, no cobrar. | `app/soluciones/desarrollo-web/page.tsx:56` |
| 5 | Elemento de lista | 04 Tienda en línea Cuando el negocio sí vende directo y necesita carrito, pagos y control de pedidos. | `app/soluciones/desarrollo-web/page.tsx:61` |
| 6 | Párrafo | En todos los casos incluimos la estructura de contenido, el diseño, el desarrollo, la base técnica de SEO y analítica, una herramienta funcional acotada, tu panel de administración y dominio y hosting incluidos el primer año. Las integraciones —pagos, reservas, correo, herramientas que ya uses— se definen según el proyecto. | `app/soluciones/desarrollo-web/page.tsx:110` |

#### Toda web que entregamos sale activa

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Toda web que entregamos sale activa | `app/soluciones/desarrollo-web/page.tsx:75` |
| 2 | Párrafo | Antes el camino era: primero el sitio, las herramientas después. Ya no trabajamos así. Un sitio que solo informa deja el trabajo donde estaba —contestando los mismos mensajes— y obliga a una segunda inversión para resolver lo que ya dolía. | `app/soluciones/desarrollo-web/page.tsx:128` |
| 3 | Párrafo | Por eso el proyecto más pequeño que hacemos ya incluye las tres capas. Lo que se define contigo es cuál es esa función y hasta dónde llega. | `app/soluciones/desarrollo-web/page.tsx:134` |
| 4 | Elemento de lista | 01 PRESENCIA Un sitio que explica el negocio, se encuentra en Google y genera contacto. | `app/soluciones/desarrollo-web/page.tsx:145` |
| 5 | Elemento de lista | 02 FUNCIÓN Una herramienta acotada que resuelve lo que hoy se pregunta por mensaje. | `app/soluciones/desarrollo-web/page.tsx:149` |
| 6 | Elemento de lista | 03 CONTROL Tu panel: las solicitudes que entran, el contenido clave y la actividad del sitio. | `app/soluciones/desarrollo-web/page.tsx:153 (+1)` |
| 7 | H3 | LA HERRAMIENTA INCLUIDA PUEDE SER | `app/soluciones/desarrollo-web/page.tsx:172` |
| 8 | Elemento de lista | Cotizador sencillo | `app/soluciones/desarrollo-web/page.tsx:176` |
| 9 | Elemento de lista | Solicitud de cita o reserva | `app/soluciones/desarrollo-web/page.tsx:177 (+1)` |
| 10 | Elemento de lista | Formulario inteligente | `app/soluciones/desarrollo-web/page.tsx:178` |
| 11 | Elemento de lista | Catálogo administrable | `app/soluciones/desarrollo-web/page.tsx:179 (+1)` |
| 12 | Elemento de lista | Configurador simple | `app/soluciones/desarrollo-web/page.tsx:180` |
| 13 | Elemento de lista | Flujo de pedidos | `app/soluciones/desarrollo-web/page.tsx:181` |
| 14 | Elemento de lista | Calculadora | `app/soluciones/desarrollo-web/page.tsx:182` |
| 15 | Elemento de lista | Calificación de prospectos | `app/soluciones/desarrollo-web/page.tsx:183` |
| 16 | Párrafo | Se incluye una, elegida contigo al definir el proyecto. Sumar más herramientas, integraciones o complejidad se cotiza aparte. | `app/soluciones/desarrollo-web/page.tsx:194` |

#### Webs que ya están funcionando

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Webs que ya están funcionando | `app/soluciones/desarrollo-web/page.tsx:206` |
| 2 | Enlace | SITIO PÚBLICO CON DOS SUCURSALES Disciplinas, coaches y planes de membresía de dos ubicaciones distintas, en un sitio que después se conectó con su sistema interno. Caso Greek Gym → | `app/soluciones/desarrollo-web/page.tsx:213 (+1)` |
| 3 | Enlace | SITIO + HERRAMIENTA COMERCIAL Además de explicar el servicio, el sitio incorpora un cotizador que estructura la solicitud antes de que empiece la conversación. Caso Las Frescas → | `app/soluciones/desarrollo-web/page.tsx:219` |

#### Cuánto cuesta

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Cuánto cuesta | `app/soluciones/desarrollo-web/page.tsx:230 (+5)` |
| 2 | Párrafo | Web Activa desde $12,900 MXN | `app/soluciones/desarrollo-web/page.tsx:235 (+4)` |
| 3 | Párrafo | Ese es el punto de entrada, no el precio de cualquier sitio. El costo final depende del contenido, del número de secciones, de la herramienta que se incluya y de las integraciones que necesite. Una landing y una tienda en línea no cuestan lo mismo. | `app/soluciones/desarrollo-web/page.tsx:239` |
| 4 | Párrafo | Incluye una herramienta acotada, definida contigo al arrancar. Herramientas adicionales, integraciones o mayor complejidad se cotizan aparte. | `lib/site-config.ts:107` |
| 5 | H3 | DOMINIO Y HOSTING | `app/soluciones/desarrollo-web/page.tsx:248 (+5)` |
| 6 | Párrafo | Dominio y hosting incluidos el primer año. Al terminar ese año puedes seguir con el plan de seguimiento ($399 MXN/mes) o hacerte cargo del dominio y el hosting por tu cuenta. | `lib/site-config.ts:403` |
| 7 | Párrafo | El sitio no deja de funcionar si no contratas seguimiento: el plan es opcional y la infraestructura se puede llevar por tu cuenta. | `lib/site-config.ts:418` |
| 8 | Párrafo | El Motor de Análisis te dice por dónde conviene empezar con tus datos, en unos minutos y sin hablar con nadie. | `app/soluciones/desarrollo-web/page.tsx:269` |

#### Preguntas frecuentes

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Preguntas frecuentes | `components/solutions/SolutionShell.tsx:149 (+1)` |
| 2 | Término | ¿Cuánto tarda un sitio web? | `app/soluciones/desarrollo-web/page.tsx:279` |
| 3 | Definición | Un sitio informativo suele tomar entre 3 y 5 semanas. Si lleva cotizador, reservas o alguna integración, entre 6 y 14 semanas. Lo definimos con precisión en la propuesta, después del análisis. | `app/soluciones/desarrollo-web/page.tsx:280` |
| 4 | Término | ¿Puedo empezar con una web y crecer después? | `app/soluciones/desarrollo-web/page.tsx:283` |
| 5 | Definición | Sí, y es el camino más común. Tu Web Activa ya incluye una herramienta y tu panel; a partir de ahí se pueden sumar cuentas de usuario, reservas, inventario o punto de venta sin rehacer lo construido. Cuando el proceso del negocio es lo que hay que sostener, el paso siguiente es una app a medida. | `app/soluciones/desarrollo-web/page.tsx:286` |
| 6 | Término | ¿Qué puedo administrar desde mi panel? | `app/soluciones/desarrollo-web/page.tsx:302` |
| 7 | Definición | Las solicitudes que entran por el sitio, la herramienta que se incluyó y el contenido clave que definimos contigo al arrancar —los textos y secciones que de verdad cambian—, además de la actividad básica del sitio. No es un editor de cada pixel de la página: es el control de lo que un negocio necesita mover sin depender de nosotros. | `app/soluciones/desarrollo-web/page.tsx:303` |
| 8 | Término | ¿Quién escribe los textos y consigue las fotos? | `app/soluciones/desarrollo-web/page.tsx:306` |
| 9 | Definición | Nosotros definimos la estructura y qué debe decir cada sección; tú aportas la información del negocio. Si no tienes textos ni fotos listas, lo resolvemos juntos durante el proceso — no necesitas tenerlo todo desde el día uno. | `app/soluciones/desarrollo-web/page.tsx:307` |
| 10 | Término | ¿El sitio va a aparecer en Google? | `app/soluciones/desarrollo-web/page.tsx:310` |
| 11 | Definición | Entregamos la base técnica que Google necesita: estructura, metadatos, velocidad, versión móvil y sitemap. Aparecer en los primeros lugares depende además de la competencia de tu sector y del trabajo de contenido posterior, que es un esfuerzo continuo y no una casilla que se marca al lanzar. | `app/soluciones/desarrollo-web/page.tsx:311` |

#### ¿Lo platicamos?

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | ¿Lo platicamos? | `components/solutions/SolutionShell.tsx:180` |
| 2 | Párrafo | Si ya sabes qué necesitas, escríbenos. Si no, el análisis te da un punto de partida con un estimado en unos minutos. | `components/solutions/SolutionShell.tsx:183` |
| 3 | Enlace | Analizar mi negocio → | `components/site/Footer.tsx:101 (+10)` |
| 4 | Enlace | Hablar con USERS | `components/solutions/SolutionShell.tsx:102 (+1)` |

#### Otras soluciones

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Otras soluciones | `components/solutions/SolutionShell.tsx:169` |
| 2 | Párrafo | OTRAS SOLUCIONES | `components/solutions/SolutionShell.tsx:169` |
| 3 | Elemento de lista | App a medida Quiero dejar de operar con Excel y herramientas sueltas. → | `lib/solutions.ts:89` |
| 4 | Elemento de lista | Punto de venta a medida Los puntos de venta que existen no encajan con cómo operamos. → | `lib/solutions.ts:104` |
| 5 | Elemento de lista | Cotizadores digitales Pierdo mucho tiempo cotizando por WhatsApp. → | `lib/solutions.ts:120` |
| 6 | Elemento de lista | Portales para clientes Quiero que mis clientes resuelvan cosas sin escribirme. → | `lib/solutions.ts:136` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | Desarrollo web para PyMEs en México \| USERS | `lib/solutions.ts:76` |
| description | Desarrollo web para negocios que necesitan que su sitio explique, genere contacto y pueda conectarse después con sus sistemas. Proyectos desde $12,900 MXN. | `app/soluciones/desarrollo-web/page.tsx:74 (+1)` |
| og:title | Desarrollo web para PyMEs en México \| USERS | `lib/solutions.ts:76` |
| og:description | Desarrollo web para negocios que necesitan que su sitio explique, genere contacto y pueda conectarse después con sus sistemas. Proyectos desde $12,900 MXN. | `app/soluciones/desarrollo-web/page.tsx:74 (+1)` |
| og:image | /opengraph-image | `app/opengraph-image.tsx` |
| canonical | /soluciones/desarrollo-web | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx · BreadcrumbList | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Inicio | `/` | No | Desarrollo web para negocios que necesitan algo más que una página bon | 200 |  |
| Soluciones | `/soluciones` | No | Desarrollo web para negocios que necesitan algo más que una página bon | 200 |  |
| Analizar mi negocio → | `/analisis` | No | Desarrollo web para negocios que necesitan algo más que una página bon | 200 |  |
| Hablar con USERS | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, vi users.mx y me interesa cotizar un proyecto para mi negocio.» | Sí | Desarrollo web para negocios que necesitan algo más que una página bon |  |  |
| ver los casos | `/proyectos` | No | Desarrollo web para negocios que necesitan algo más que una página bon | 200 |  |
| SITIO PÚBLICO CON DOS SUCURSALES Disciplinas, coaches y planes de membresía de dos ubicaciones distintas, en un sitio que después se conectó con su sistema interno. Caso Greek Gym → | `/proyectos/greek-gym` | No | Webs que ya están funcionando | 200 |  |
| SITIO + HERRAMIENTA COMERCIAL Además de explicar el servicio, el sitio incorpora un cotizador que estructura la solicitud antes de que empiece la conversación. Caso Las Frescas → | `/proyectos/las-frescas` | No | Webs que ya están funcionando | 200 |  |
| Motor de Análisis | `/analisis` | No | Cuánto cuesta | 200 |  |
| app a medida | `/soluciones/software-a-medida` | No | Preguntas frecuentes | 200 |  |
| Analizar mi negocio → | `/analisis` | No | ¿Lo platicamos? | 200 |  |
| Hablar con USERS | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, vi users.mx y me interesa cotizar un proyecto para mi negocio.» | Sí | ¿Lo platicamos? |  |  |
| App a medida Quiero dejar de operar con Excel y herramientas sueltas. → | `/soluciones/software-a-medida` | No | Otras soluciones | 200 |  |
| Punto de venta a medida Los puntos de venta que existen no encajan con cómo operamos. → | `/soluciones/punto-de-venta-a-medida` | No | Otras soluciones | 200 |  |
| Cotizadores digitales Pierdo mucho tiempo cotizando por WhatsApp. → | `/soluciones/cotizadores-digitales` | No | Otras soluciones | 200 |  |
| Portales para clientes Quiero que mis clientes resuelvan cosas sin escribirme. → | `/soluciones/portales-para-clientes` | No | Otras soluciones | 200 |  |

## 9. `/soluciones/cotizadores-digitales`

Archivo de la página: `app/soluciones/cotizadores-digitales/page.tsx` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### Cotizadores digitales para convertir una conversación en un proceso

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Ruta de navegación | `components/solutions/SolutionShell.tsx:66 (+11)` |
| 2 | Enlace | Inicio | `components/site/Header.tsx:14 (+24)` |
| 3 | Enlace | Soluciones | `app/soluciones/cotizadores-digitales/page.tsx:20 (+24)` |
| 4 | Texto | Cotizadores digitales | `app/soluciones/cotizadores-digitales/page.tsx:61 (+1)` |
| 5 | Párrafo | CLIENTES | `app/soluciones/cotizadores-digitales/page.tsx:60 (+28)` |
| 6 | H1 | Cotizadores digitales para convertir una conversación en un proceso | `app/soluciones/cotizadores-digitales/page.tsx:61` |
| 7 | Párrafo | Si cada cotización empieza desde cero por WhatsApp, tu capacidad de vender está limitada por cuántos mensajes alcances a responder. Un cotizador cambia dónde empieza esa conversación. | `app/soluciones/cotizadores-digitales/page.tsx:62` |
| 8 | Enlace | Analizar mi negocio → | `components/site/Footer.tsx:101 (+10)` |
| 9 | Enlace | Hablar con USERS | `components/solutions/SolutionShell.tsx:102 (+1)` |
| 10 | Párrafo | En operación · cotizador de Las Frescas | `app/soluciones/cotizadores-digitales/page.tsx:70` |

#### Dónde empieza la conversación

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Dónde empieza la conversación | `app/soluciones/cotizadores-digitales/page.tsx:80` |
| 2 | Párrafo | SIN COTIZADOR | `app/soluciones/cotizadores-digitales/page.tsx:86` |
| 3 | Elemento de lista | 01 «Hola, ¿cuánto cuesta?» | `app/soluciones/cotizadores-digitales/page.tsx:90` |
| 4 | Elemento de lista | 02 «Depende, ¿para cuántas personas?» | `app/soluciones/cotizadores-digitales/page.tsx:91` |
| 5 | Elemento de lista | 03 «¿Qué fecha sería?» | `app/soluciones/cotizadores-digitales/page.tsx:92` |
| 6 | Elemento de lista | 04 «¿Qué productos quieres incluir?» | `app/soluciones/cotizadores-digitales/page.tsx:93` |
| 7 | Elemento de lista | 05 …y hasta aquí todavía no hay una cotización. | `app/soluciones/cotizadores-digitales/page.tsx:94` |
| 8 | Párrafo | Se repite completa con cada persona que pregunta, incluidas las que no van a comprar. | `app/soluciones/cotizadores-digitales/page.tsx:105` |
| 9 | Párrafo | CON COTIZADOR | `app/soluciones/cotizadores-digitales/page.tsx:112` |
| 10 | Elemento de lista | 01 El cliente elige lo que necesita en el sitio. | `app/soluciones/cotizadores-digitales/page.tsx:116` |
| 11 | Elemento de lista | 02 Configura cantidad, fecha y opciones. | `app/soluciones/cotizadores-digitales/page.tsx:117` |
| 12 | Elemento de lista | 03 Ve una estimación o envía su solicitud. | `app/soluciones/cotizadores-digitales/page.tsx:118` |
| 13 | Elemento de lista | 04 Te escribe con la decisión ya tomada. | `app/soluciones/cotizadores-digitales/page.tsx:119` |
| 14 | Párrafo | La conversación empieza donde antes terminaba. | `app/soluciones/cotizadores-digitales/page.tsx:130` |

#### No todos los negocios pueden dar un precio en pantalla

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | No todos los negocios pueden dar un precio en pantalla | `app/soluciones/cotizadores-digitales/page.tsx:142` |
| 2 | Párrafo | Y forzarlo es peor que no tenerlo: un precio automático mal calculado genera expectativas que luego hay que desmentir. Por eso construimos dos cosas distintas según el caso. | `app/soluciones/cotizadores-digitales/page.tsx:145` |
| 3 | Elemento de lista | 01 Cotizador orientativo El cliente configura lo que quiere y ve una estimación en pantalla. Funciona cuando el precio se puede calcular con reglas claras: cantidad, tipo de producto, fecha. Sirve si tus precios siguen una lógica que puedes escribir. | `app/soluciones/cotizadores-digitales/page.tsx:41` |
| 4 | Elemento de lista | 02 Solicitud estructurada El cliente arma lo que necesita, pero en vez de un precio recibe una confirmación, y tú recibes toda la información ya ordenada para cotizar. Sirve si tu precio depende de variables que no se pueden cerrar sin hablar. | `app/soluciones/cotizadores-digitales/page.tsx:47` |

#### Las Frescas

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Texto | lasfrescas.vercel.app | `app/soluciones/cotizadores-digitales/page.tsx:173 (+3)` |
| 2 | Video | video Recorrido por el sitio de Las Frescas y su cotizador de barras para eventos | `app/soluciones/cotizadores-digitales/page.tsx:172 (+1)` |
| 3 | Párrafo | CASO · SERVICIOS PARA EVENTOS | `app/soluciones/cotizadores-digitales/page.tsx:179` |
| 4 | H2 | Las Frescas | `app/soluciones/cotizadores-digitales/page.tsx:70 (+9)` |
| 5 | Párrafo | Montan barras de paletas y snacks para eventos. Cada evento cambia: invitados, productos, tipo de barra. Eso convertía cada cotización en una conversación larga, repetida decenas de veces al mes. | `app/soluciones/cotizadores-digitales/page.tsx:185` |
| 6 | Párrafo | Ahora el cliente arma su barra en el sitio y llega a la conversación con la decisión avanzada. | `app/soluciones/cotizadores-digitales/page.tsx:191` |
| 7 | Enlace | Ver el caso completo → | `app/soluciones/cotizadores-digitales/page.tsx:198 (+2)` |

#### Preguntas frecuentes

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Preguntas frecuentes | `components/solutions/SolutionShell.tsx:149 (+1)` |
| 2 | Término | ¿Tengo que publicar mis precios? | `app/soluciones/cotizadores-digitales/page.tsx:208` |
| 3 | Definición | No necesariamente. En la solicitud estructurada el cliente configura lo que necesita sin ver montos, y tú recibes todo ordenado para cotizar. Es la opción de la mayoría de los negocios que no quieren mostrar tarifas abiertas. | `app/soluciones/cotizadores-digitales/page.tsx:209` |
| 4 | Término | ¿Dónde llegan las solicitudes? | `app/soluciones/cotizadores-digitales/page.tsx:212` |
| 5 | Definición | A donde ya trabajas: correo, WhatsApp o un panel dentro del sitio. Lo definimos según cómo le des seguimiento hoy, no al revés. | `app/soluciones/cotizadores-digitales/page.tsx:213` |
| 6 | Término | ¿Se puede cambiar la lógica de precios después? | `app/soluciones/cotizadores-digitales/page.tsx:216` |
| 7 | Definición | Sí. Los precios y las reglas se dejan editables desde un panel para que no dependas de nosotros cada vez que ajustes una tarifa. | `app/soluciones/cotizadores-digitales/page.tsx:217` |
| 8 | Término | ¿Necesito una web nueva para tener un cotizador? | `app/soluciones/cotizadores-digitales/page.tsx:220` |
| 9 | Definición | No siempre: se puede integrar a un sitio existente si está construido de forma que lo permita. Si no lo está, o si el sitio actual ya no funciona, conviene revisarlo junto con el desarrollo web. | `app/soluciones/cotizadores-digitales/page.tsx:223` |

#### ¿Lo platicamos?

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | ¿Lo platicamos? | `components/solutions/SolutionShell.tsx:180` |
| 2 | Párrafo | Si ya sabes qué necesitas, escríbenos. Si no, el análisis te da un punto de partida con un estimado en unos minutos. | `components/solutions/SolutionShell.tsx:183` |
| 3 | Enlace | Analizar mi negocio → | `components/site/Footer.tsx:101 (+10)` |
| 4 | Enlace | Hablar con USERS | `components/solutions/SolutionShell.tsx:102 (+1)` |

#### Otras soluciones

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Otras soluciones | `components/solutions/SolutionShell.tsx:169` |
| 2 | Párrafo | OTRAS SOLUCIONES | `components/solutions/SolutionShell.tsx:169` |
| 3 | Elemento de lista | Desarrollo web Necesito una página web para mi negocio. → | `lib/solutions.ts:69` |
| 4 | Elemento de lista | App a medida Quiero dejar de operar con Excel y herramientas sueltas. → | `lib/solutions.ts:89` |
| 5 | Elemento de lista | Punto de venta a medida Los puntos de venta que existen no encajan con cómo operamos. → | `lib/solutions.ts:104` |
| 6 | Elemento de lista | Portales para clientes Quiero que mis clientes resuelvan cosas sin escribirme. → | `lib/solutions.ts:136` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | Cotizadores digitales para negocios \| USERS | `lib/solutions.ts:128` |
| description | Cotizadores digitales que convierten una conversación repetitiva en un proceso: el cliente configura lo que necesita antes de contactarte. | `lib/solutions.ts:130` |
| og:title | Cotizadores digitales para negocios \| USERS | `lib/solutions.ts:128` |
| og:description | Cotizadores digitales que convierten una conversación repetitiva en un proceso: el cliente configura lo que necesita antes de contactarte. | `lib/solutions.ts:130` |
| og:image | /opengraph-image | `app/opengraph-image.tsx` |
| canonical | /soluciones/cotizadores-digitales | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx · BreadcrumbList | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Inicio | `/` | No | Cotizadores digitales para convertir una conversación en un proceso | 200 |  |
| Soluciones | `/soluciones` | No | Cotizadores digitales para convertir una conversación en un proceso | 200 |  |
| Analizar mi negocio → | `/analisis` | No | Cotizadores digitales para convertir una conversación en un proceso | 200 |  |
| Hablar con USERS | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, vi users.mx y me interesa cotizar un proyecto para mi negocio.» | Sí | Cotizadores digitales para convertir una conversación en un proceso |  |  |
| cotizador de Las Frescas | `/proyectos/las-frescas` | No | Cotizadores digitales para convertir una conversación en un proceso | 200 |  |
| Ver el caso completo → | `/proyectos/las-frescas` | No | Las Frescas | 200 |  |
| desarrollo web | `/soluciones/desarrollo-web` | No | Preguntas frecuentes | 200 |  |
| Analizar mi negocio → | `/analisis` | No | ¿Lo platicamos? | 200 |  |
| Hablar con USERS | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, vi users.mx y me interesa cotizar un proyecto para mi negocio.» | Sí | ¿Lo platicamos? |  |  |
| Desarrollo web Necesito una página web para mi negocio. → | `/soluciones/desarrollo-web` | No | Otras soluciones | 200 |  |
| App a medida Quiero dejar de operar con Excel y herramientas sueltas. → | `/soluciones/software-a-medida` | No | Otras soluciones | 200 |  |
| Punto de venta a medida Los puntos de venta que existen no encajan con cómo operamos. → | `/soluciones/punto-de-venta-a-medida` | No | Otras soluciones | 200 |  |
| Portales para clientes Quiero que mis clientes resuelvan cosas sin escribirme. → | `/soluciones/portales-para-clientes` | No | Otras soluciones | 200 |  |

## 10. `/soluciones/portales-para-clientes`

Archivo de la página: `app/soluciones/portales-para-clientes/page.tsx` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### Portales para que tus clientes resuelvan sin escribirte

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Ruta de navegación | `components/solutions/SolutionShell.tsx:66 (+11)` |
| 2 | Enlace | Inicio | `app/soluciones/portales-para-clientes/page.tsx:230 (+24)` |
| 3 | Enlace | Soluciones | `app/soluciones/portales-para-clientes/page.tsx:19 (+24)` |
| 4 | Texto | Portales para clientes | `lib/solutions.ts:134 (+1)` |
| 5 | Párrafo | CLIENTES | `app/soluciones/portales-para-clientes/page.tsx:14 (+28)` |
| 6 | H1 | Portales para que tus clientes resuelvan sin escribirte | `app/soluciones/portales-para-clientes/page.tsx:101` |
| 7 | Párrafo | Cuando toda la relación con el cliente pasa por WhatsApp, tu equipo se convierte en el buscador de su propia información. Un portal mueve esas consultas a un lugar donde el cliente se atiende solo, a la hora que quiera. | `app/soluciones/portales-para-clientes/page.tsx:102` |
| 8 | Enlace | Analizar mi negocio → | `components/site/Footer.tsx:101 (+10)` |
| 9 | Enlace | Hablar con USERS | `components/solutions/SolutionShell.tsx:102 (+1)` |
| 10 | Párrafo | Interacción cliente–negocio en operación · caso Greek Gym | `app/soluciones/portales-para-clientes/page.tsx:105` |

#### El costo no es el mensaje: es la interrupción

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | El costo no es el mensaje: es la interrupción | `app/soluciones/portales-para-clientes/page.tsx:121` |
| 2 | Párrafo | Cada una toma dos minutos. Pero llegan sin orden, en horario de trabajo, y alguien tiene que dejar lo que está haciendo para buscar el dato. Multiplicado por tus clientes activos, eso es un puesto de trabajo. | `app/soluciones/portales-para-clientes/page.tsx:124` |
| 3 | Elemento de lista | ¿Cuándo vence mi plan? | `app/soluciones/portales-para-clientes/page.tsx:38` |
| 4 | Elemento de lista | ¿Me reenvías mi comprobante? | `app/soluciones/portales-para-clientes/page.tsx:39` |
| 5 | Elemento de lista | ¿A qué hora quedó mi cita? | `app/soluciones/portales-para-clientes/page.tsx:40` |
| 6 | Elemento de lista | ¿Cuánto llevo pagado? | `app/soluciones/portales-para-clientes/page.tsx:41` |
| 7 | Elemento de lista | ¿Todavía tengo sesiones disponibles? | `app/soluciones/portales-para-clientes/page.tsx:42` |

#### Qué se lleva el portal

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Qué se lleva el portal | `app/soluciones/portales-para-clientes/page.tsx:29` |
| 2 | Párrafo | Ninguno los lleva todos de entrada. Empezamos por lo que más te están preguntando hoy y crece desde ahí. | `app/soluciones/portales-para-clientes/page.tsx:151` |
| 3 | Elemento de lista | 01 Consultar Su historial, su estado de cuenta, lo que contrató y cuándo vence. Deja de ser una pregunta y pasa a ser una pantalla. | `app/soluciones/portales-para-clientes/page.tsx:49` |
| 4 | Elemento de lista | 02 Solicitar Agendar, pedir algo, reportar una incidencia. Entra ordenado y con los datos completos desde el principio. | `app/soluciones/portales-para-clientes/page.tsx:54` |
| 5 | Elemento de lista | 03 Gestionar Actualizar sus datos, sus preferencias, quién más tiene acceso a su cuenta. | `app/soluciones/portales-para-clientes/page.tsx:59` |
| 6 | Elemento de lista | 04 Pagar y renovar Cuando el modelo lo requiere, con una pasarela de pago detrás. La renovación deja de depender de que alguien la recuerde. | `app/soluciones/portales-para-clientes/page.tsx:64` |
| 7 | Elemento de lista | 05 Descargar Comprobantes, reportes o cualquier documento que el negocio deba entregarle. | `app/soluciones/portales-para-clientes/page.tsx:69` |

#### Qué cambia en tu operación

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Qué cambia en tu operación | `app/soluciones/portales-para-clientes/page.tsx:173` |
| 2 | Término | Tu equipo deja de ser el buscador | `app/soluciones/portales-para-clientes/page.tsx:75` |
| 3 | Definición | Las consultas repetitivas dejan de interrumpir a quien está trabajando en algo que sí requiere criterio. | `app/soluciones/portales-para-clientes/page.tsx:76` |
| 4 | Término | El cliente resuelve a la hora que quiere | `app/soluciones/portales-para-clientes/page.tsx:79` |
| 5 | Definición | No depende de tu horario ni de que alguien vea el mensaje. | `app/soluciones/portales-para-clientes/page.tsx:80` |
| 6 | Término | La información deja de contradecirse | `app/soluciones/portales-para-clientes/page.tsx:83` |
| 7 | Definición | Un solo lugar con el dato correcto, en vez de tres conversaciones con tres versiones. | `app/soluciones/portales-para-clientes/page.tsx:84` |
| 8 | Término | Crecer deja de significar contratar | `app/soluciones/portales-para-clientes/page.tsx:87` |
| 9 | Definición | El número de clientes puede subir sin que suba en la misma proporción el trabajo de atenderlos. | `app/soluciones/portales-para-clientes/page.tsx:88` |

#### Cliente y negocio, conectados

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Cliente y negocio, conectados | `app/soluciones/portales-para-clientes/page.tsx:191` |
| 2 | Párrafo | GREEK GYM · GIMNASIO Y FITNESS | `app/soluciones/portales-para-clientes/page.tsx:195` |
| 3 | Párrafo | Los socios consultan planes y horarios desde el sitio y reservan su clase por WhatsApp, y esa reserva entra directo al sistema del gimnasio. Del otro lado, el equipo trabaja sobre la misma información con accesos distintos según su puesto. | `app/soluciones/portales-para-clientes/page.tsx:198` |
| 4 | Párrafo | Es la base sobre la que se construye un portal: usuarios, permisos y un sistema que ya distingue quién puede ver qué. | `app/soluciones/portales-para-clientes/page.tsx:204` |
| 5 | Enlace | Ver el caso completo → | `app/soluciones/portales-para-clientes/page.tsx:211 (+2)` |

#### Preguntas frecuentes

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Preguntas frecuentes | `components/solutions/SolutionShell.tsx:149 (+1)` |
| 2 | Término | ¿Mis clientes van a querer usarlo? | `app/soluciones/portales-para-clientes/page.tsx:221` |
| 3 | Definición | Solo si les ahorra tiempo a ellos, no a ti. Si el portal es más lento que mandarte un mensaje, van a seguir mandándote el mensaje. Por eso empezamos por identificar qué te preguntan más y resolvemos eso primero, en vez de construir un portal completo de entrada. | `app/soluciones/portales-para-clientes/page.tsx:222` |
| 4 | Término | ¿Puede convivir con WhatsApp? | `app/soluciones/portales-para-clientes/page.tsx:225` |
| 5 | Definición | Sí, y normalmente conviene. El portal se lleva las consultas repetitivas —fechas, estados, comprobantes— y WhatsApp queda para lo que sí necesita una persona. No se trata de cerrar el canal, sino de dejar de usarlo como archivero. | `app/soluciones/portales-para-clientes/page.tsx:226` |
| 6 | Término | ¿Qué pasa con los datos de mis clientes? | `app/soluciones/portales-para-clientes/page.tsx:229` |
| 7 | Definición | Viven en la base de datos del sistema, que es tuya. Definimos desde el inicio quién puede ver qué, y el acceso de cada cliente queda limitado a su propia información. | `app/soluciones/portales-para-clientes/page.tsx:230` |
| 8 | Término | ¿Es lo mismo que un sistema administrativo? | `app/soluciones/portales-para-clientes/page.tsx:233` |
| 9 | Definición | Son las dos caras del mismo dato. El portal es lo que ve tu cliente; el sistema administrativo es lo que ve tu equipo. Casi siempre se construyen juntos, porque uno sin el otro obliga a capturar la información dos veces. | `app/soluciones/portales-para-clientes/page.tsx:236` |
| 10 | Término | ¿Puedo empezar con algo pequeño? | `app/soluciones/portales-para-clientes/page.tsx:251` |
| 11 | Definición | Es lo recomendable. Un portal que resuelve bien las dos consultas más frecuentes se usa; uno que intenta cubrir todo desde el día uno suele quedarse a medias y no lo adopta nadie. | `app/soluciones/portales-para-clientes/page.tsx:252` |

#### ¿Lo platicamos?

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | ¿Lo platicamos? | `components/solutions/SolutionShell.tsx:180` |
| 2 | Párrafo | Si ya sabes qué necesitas, escríbenos. Si no, el análisis te da un punto de partida con un estimado en unos minutos. | `components/solutions/SolutionShell.tsx:183` |
| 3 | Enlace | Analizar mi negocio → | `components/site/Footer.tsx:101 (+10)` |
| 4 | Enlace | Hablar con USERS | `components/solutions/SolutionShell.tsx:102 (+1)` |

#### Otras soluciones

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Otras soluciones | `components/solutions/SolutionShell.tsx:169` |
| 2 | Párrafo | OTRAS SOLUCIONES | `components/solutions/SolutionShell.tsx:169` |
| 3 | Elemento de lista | Desarrollo web Necesito una página web para mi negocio. → | `lib/solutions.ts:69` |
| 4 | Elemento de lista | App a medida Quiero dejar de operar con Excel y herramientas sueltas. → | `lib/solutions.ts:89` |
| 5 | Elemento de lista | Punto de venta a medida Los puntos de venta que existen no encajan con cómo operamos. → | `lib/solutions.ts:104` |
| 6 | Elemento de lista | Cotizadores digitales Pierdo mucho tiempo cotizando por WhatsApp. → | `lib/solutions.ts:120` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | Portales para clientes y autoservicio \| USERS | `lib/solutions.ts:143` |
| description | Desarrollamos portales donde tus clientes consultan información, hacen solicitudes y gestionan su cuenta sin depender de WhatsApp. | `lib/solutions.ts:145` |
| og:title | Portales para clientes y autoservicio \| USERS | `lib/solutions.ts:143` |
| og:description | Desarrollamos portales donde tus clientes consultan información, hacen solicitudes y gestionan su cuenta sin depender de WhatsApp. | `lib/solutions.ts:145` |
| og:image | /opengraph-image | `app/opengraph-image.tsx` |
| canonical | /soluciones/portales-para-clientes | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx · BreadcrumbList | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Inicio | `/` | No | Portales para que tus clientes resuelvan sin escribirte | 200 |  |
| Soluciones | `/soluciones` | No | Portales para que tus clientes resuelvan sin escribirte | 200 |  |
| Analizar mi negocio → | `/analisis` | No | Portales para que tus clientes resuelvan sin escribirte | 200 |  |
| Hablar con USERS | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, vi users.mx y me interesa cotizar un proyecto para mi negocio.» | Sí | Portales para que tus clientes resuelvan sin escribirte |  |  |
| caso Greek Gym | `/proyectos/greek-gym` | No | Portales para que tus clientes resuelvan sin escribirte | 200 |  |
| Ver el caso completo → | `/proyectos/greek-gym` | No | Cliente y negocio, conectados | 200 |  |
| sistema administrativo | `/soluciones/software-a-medida` | No | Preguntas frecuentes | 200 |  |
| Analizar mi negocio → | `/analisis` | No | ¿Lo platicamos? | 200 |  |
| Hablar con USERS | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, vi users.mx y me interesa cotizar un proyecto para mi negocio.» | Sí | ¿Lo platicamos? |  |  |
| Desarrollo web Necesito una página web para mi negocio. → | `/soluciones/desarrollo-web` | No | Otras soluciones | 200 |  |
| App a medida Quiero dejar de operar con Excel y herramientas sueltas. → | `/soluciones/software-a-medida` | No | Otras soluciones | 200 |  |
| Punto de venta a medida Los puntos de venta que existen no encajan con cómo operamos. → | `/soluciones/punto-de-venta-a-medida` | No | Otras soluciones | 200 |  |
| Cotizadores digitales Pierdo mucho tiempo cotizando por WhatsApp. → | `/soluciones/cotizadores-digitales` | No | Otras soluciones | 200 |  |

## 11. `/soluciones/software-a-medida`

Archivo de la página: `app/soluciones/software-a-medida/page.tsx` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### Aplicaciones web construidas alrededor de cómo funciona tu negocio

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Ruta de navegación | `components/solutions/SolutionShell.tsx:66 (+11)` |
| 2 | Enlace | Inicio | `app/soluciones/software-a-medida/page.tsx:215 (+24)` |
| 3 | Enlace | Soluciones | `app/soluciones/software-a-medida/page.tsx:20 (+24)` |
| 4 | Texto | App a medida | `app/soluciones/software-a-medida/page.tsx:60 (+9)` |
| 5 | Párrafo | APP A MEDIDA | `app/soluciones/software-a-medida/page.tsx:60 (+9)` |
| 6 | H1 | Aplicaciones web construidas alrededor de cómo funciona tu negocio | `app/soluciones/software-a-medida/page.tsx:61` |
| 7 | Párrafo | Cuando tu proceso es el producto y ninguna herramienta del mercado lo respeta sin adaptaciones incómodas. Desarrollo de software a medida: aplicaciones web con cuentas, roles y flujos propios, construidas alrededor de tu operación y no al revés. | `app/soluciones/software-a-medida/page.tsx:62` |
| 8 | Enlace | Analizar mi negocio → | `components/site/Footer.tsx:101 (+10)` |
| 9 | Enlace | Hablar con USERS | `components/solutions/SolutionShell.tsx:102 (+1)` |
| 10 | Párrafo | Desde $39,900 MXN · construido y entregado · sistema con 3 roles para Greek Gym | `app/soluciones/software-a-medida/page.tsx:74` |

#### Antes de desarrollar: ¿de verdad lo necesitas?

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Antes de desarrollar: ¿de verdad lo necesitas? | `app/soluciones/software-a-medida/page.tsx:85` |
| 2 | Párrafo | Desarrollar software cuesta más y tarda más que contratar una herramienta existente. Muchas veces la herramienta existente es la respuesta correcta, y decirlo nos ahorra tiempo a los dos. Esta es la forma en que lo evaluamos. | `app/soluciones/software-a-medida/page.tsx:88` |
| 3 | Párrafo | CONVIENE UNA HERRAMIENTA EXISTENTE | `app/soluciones/software-a-medida/page.tsx:98` |
| 4 | Elemento de lista | — Tu proceso es estándar y una herramienta del mercado ya lo cubre bien. | `app/soluciones/software-a-medida/page.tsx:37` |
| 5 | Elemento de lista | — Necesitas empezar esta semana y puedes adaptarte a cómo funciona la herramienta. | `app/soluciones/software-a-medida/page.tsx:38` |
| 6 | Elemento de lista | — El volumen todavía es bajo y el costo mensual de una suscripción es menor que el de desarrollar. | `app/soluciones/software-a-medida/page.tsx:39` |
| 7 | Elemento de lista | — Nadie en el equipo está perdiendo horas por culpa de la herramienta. | `app/soluciones/software-a-medida/page.tsx:40` |
| 8 | Párrafo | Si tu caso está de este lado, te lo vamos a decir. | `app/soluciones/software-a-medida/page.tsx:111` |
| 9 | Párrafo | PUEDE TENER SENTIDO DESARROLLAR | `app/soluciones/software-a-medida/page.tsx:117` |
| 10 | Elemento de lista | + Tu operación tiene reglas propias que ninguna herramienta respeta sin adaptaciones incómodas. | `app/soluciones/software-a-medida/page.tsx:44` |
| 11 | Elemento de lista | + Distintos puestos necesitan ver y hacer cosas distintas. | `app/soluciones/software-a-medida/page.tsx:45` |
| 12 | Elemento de lista | + Tienes información viviendo en sistemas que no se hablan entre sí. | `app/soluciones/software-a-medida/page.tsx:46` |
| 13 | Elemento de lista | + Alguien captura los mismos datos dos veces, en dos lugares. | `app/soluciones/software-a-medida/page.tsx:47` |
| 14 | Elemento de lista | + Estás pagando varias suscripciones para tapar huecos de un mismo proceso. | `app/soluciones/software-a-medida/page.tsx:48` |
| 15 | Elemento de lista | + La herramienta te obliga a cambiar cómo trabajas en algo que es parte de tu ventaja. | `app/soluciones/software-a-medida/page.tsx:49` |
| 16 | Párrafo | Entre más señales reconozcas, más probable es que el desarrollo se pague solo. | `app/soluciones/software-a-medida/page.tsx:130` |

#### Qué tipo de aplicaciones construimos

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Qué tipo de aplicaciones construimos | `app/soluciones/software-a-medida/page.tsx:143` |
| 2 | Párrafo | Casi nunca es una sola cosa: suele ser una combinación según cómo trabaja el negocio. | `app/soluciones/software-a-medida/page.tsx:146` |
| 3 | Término | Sistemas administrativos | `app/soluciones/software-a-medida/page.tsx:153 (+2)` |
| 4 | Definición | El panel donde el equipo gestiona clientes, cobros, inventario o servicios. Software empresarial construido para un negocio concreto, no para todos. | `app/soluciones/software-a-medida/page.tsx:154` |
| 5 | Término | Herramientas internas | `app/soluciones/software-a-medida/page.tsx:157 (+2)` |
| 6 | Definición | Aplicaciones pequeñas que resuelven un proceso puntual que hoy vive en una hoja de cálculo compartida. | `app/soluciones/software-a-medida/page.tsx:158` |
| 7 | Término | Roles y permisos | `app/soluciones/software-a-medida/page.tsx:161 (+2)` |
| 8 | Definición | Que cada puesto vea y pueda hacer exactamente lo que le corresponde, ni más ni menos. | `app/soluciones/software-a-medida/page.tsx:162` |
| 9 | Término | Automatizaciones | `app/soluciones/software-a-medida/page.tsx:165 (+2)` |
| 10 | Definición | Tareas repetitivas que hoy alguien hace a mano: avisos, recordatorios, reportes, sincronizaciones. | `app/soluciones/software-a-medida/page.tsx:166` |
| 11 | Término | Integraciones | `app/soluciones/software-a-medida/page.tsx:169 (+5)` |
| 12 | Definición | Conectar el sistema nuevo con lo que ya usas, para no acabar con dos fuentes de verdad. | `app/soluciones/software-a-medida/page.tsx:170` |

#### Sistemas que ya están en uso

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Sistemas que ya están en uso | `app/soluciones/software-a-medida/page.tsx:188` |
| 2 | Enlace | TRES INTERFACES, UN SOLO NEGOCIO Construimos accesos distintos para Super Administrador, Administrador y Cajero, con punto de venta, inventario y corte de caja para dos sucursales. Caso Greek Gym → | `app/soluciones/software-a-medida/page.tsx:195` |
| 3 | Enlace | SOFTWARE TRANSACCIONAL EN OPERACIÓN FÍSICA El punto de venta de un supermercado, operando en cajas, en autocobro y en los mostradores donde se vende por peso — con reglas distintas en cada uno. Caso Llevelín → | `app/soluciones/software-a-medida/page.tsx:201` |

#### Preguntas frecuentes

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Preguntas frecuentes | `components/solutions/SolutionShell.tsx:149 (+1)` |
| 2 | Término | ¿Cómo sé si necesito una app a medida? | `app/soluciones/software-a-medida/page.tsx:210` |
| 3 | Definición | La señal más clara es que alguien de tu equipo esté haciendo trabajo manual repetido porque la herramienta actual no hace algo, o que tengas información importante en dos lugares que no coinciden. Si nada de eso te pasa, probablemente todavía no lo necesitas. | `app/soluciones/software-a-medida/page.tsx:211` |
| 4 | Término | ¿Es una app de App Store o Google Play? | `app/soluciones/software-a-medida/page.tsx:214` |
| 5 | Definición | No. Construimos aplicaciones web: se abren desde el navegador y funcionan igual en computadora, tablet y celular, sin que nadie tenga que descargar ni actualizar nada. Si conviene, se puede instalar en la pantalla de inicio del teléfono y abrirse como cualquier otra app (PWA). Esa decisión la tomamos por el uso real del negocio, no por moda. | `app/soluciones/software-a-medida/page.tsx:215` |
| 6 | Término | ¿Cuánto cuesta una app a medida? | `app/soluciones/software-a-medida/page.tsx:218` |
| 7 | Definición | Parte de $39,900 MXN, y ese es un punto de partida, no un precio de lista: un panel sencillo y una aplicación con roles, cobros e inventario no se parecen. Si lo que necesitas es una capa de operación sobre tu sitio más que una aplicación construida desde tu proceso, el nivel de Plataforma empieza en $24,900 MXN. El Motor de Análisis te dice qué conviene construir primero y desde dónde parte la inversión, gratis. El alcance exacto lo cotizamos después de revisarlo contigo. | `app/soluciones/software-a-medida/page.tsx:221` |
| 8 | Término | ¿Puede conectarse con las herramientas que ya uso? | `app/soluciones/software-a-medida/page.tsx:238` |
| 9 | Definición | En general sí, siempre que la herramienta ofrezca una forma de conectarse. Lo revisamos en el descubrimiento, antes de comprometer nada: es más honesto decirte de entrada que algo no se puede que descubrirlo a medio proyecto. | `app/soluciones/software-a-medida/page.tsx:239` |
| 10 | Término | ¿Qué pasa después del lanzamiento? | `app/soluciones/software-a-medida/page.tsx:242` |
| 11 | Definición | Una aplicación en uso necesita mantenimiento: infraestructura, respaldos, actualizaciones y ajustes conforme el negocio cambia. Incluimos soporte el primer mes y después es opcional — puedes ver los planes de seguimiento. En plataformas y apps la infraestructura depende del proyecto: usuarios, datos y disponibilidad no cuestan igual en todos los casos. | `app/soluciones/software-a-medida/page.tsx:245` |

#### ¿Lo platicamos?

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | ¿Lo platicamos? | `components/solutions/SolutionShell.tsx:180` |
| 2 | Párrafo | Si ya sabes qué necesitas, escríbenos. Si no, el análisis te da un punto de partida con un estimado en unos minutos. | `components/solutions/SolutionShell.tsx:183` |
| 3 | Enlace | Analizar mi negocio → | `components/site/Footer.tsx:101 (+10)` |
| 4 | Enlace | Hablar con USERS | `components/solutions/SolutionShell.tsx:102 (+1)` |

#### Otras soluciones

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Otras soluciones | `components/solutions/SolutionShell.tsx:169` |
| 2 | Párrafo | OTRAS SOLUCIONES | `components/solutions/SolutionShell.tsx:169` |
| 3 | Elemento de lista | Desarrollo web Necesito una página web para mi negocio. → | `lib/solutions.ts:69` |
| 4 | Elemento de lista | Punto de venta a medida Los puntos de venta que existen no encajan con cómo operamos. → | `lib/solutions.ts:104` |
| 5 | Elemento de lista | Cotizadores digitales Pierdo mucho tiempo cotizando por WhatsApp. → | `lib/solutions.ts:120` |
| 6 | Elemento de lista | Portales para clientes Quiero que mis clientes resuelvan cosas sin escribirme. → | `lib/solutions.ts:136` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | Software a medida para empresas y PyMEs \| USERS | `lib/solutions.ts:96` |
| description | Desarrollo de software a medida en México: sistemas administrativos, herramientas internas y automatizaciones construidas alrededor de la operación real de tu negocio. | `lib/solutions.ts:98` |
| og:title | Software a medida para empresas y PyMEs \| USERS | `lib/solutions.ts:96` |
| og:description | Desarrollo de software a medida en México: sistemas administrativos, herramientas internas y automatizaciones construidas alrededor de la operación real de tu negocio. | `lib/solutions.ts:98` |
| og:image | /opengraph-image | `app/opengraph-image.tsx` |
| canonical | /soluciones/software-a-medida | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx · BreadcrumbList | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Inicio | `/` | No | Aplicaciones web construidas alrededor de cómo funciona tu negocio | 200 |  |
| Soluciones | `/soluciones` | No | Aplicaciones web construidas alrededor de cómo funciona tu negocio | 200 |  |
| Analizar mi negocio → | `/analisis` | No | Aplicaciones web construidas alrededor de cómo funciona tu negocio | 200 |  |
| Hablar con USERS | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, vi users.mx y me interesa cotizar un proyecto para mi negocio.» | Sí | Aplicaciones web construidas alrededor de cómo funciona tu negocio |  |  |
| sistema con 3 roles para Greek Gym | `/proyectos/greek-gym` | No | Aplicaciones web construidas alrededor de cómo funciona tu negocio | 200 |  |
| TRES INTERFACES, UN SOLO NEGOCIO Construimos accesos distintos para Super Administrador, Administrador y Cajero, con punto de venta, inventario y corte de caja para dos sucursales. Caso Greek Gym → | `/proyectos/greek-gym` | No | Sistemas que ya están en uso | 200 |  |
| SOFTWARE TRANSACCIONAL EN OPERACIÓN FÍSICA El punto de venta de un supermercado, operando en cajas, en autocobro y en los mostradores donde se vende por peso — con reglas distintas en cada uno. Caso Llevelín → | `/proyectos/llevelin` | No | Sistemas que ya están en uso | 200 |  |
| Motor de Análisis | `/analisis` | No | Preguntas frecuentes | 200 |  |
| puedes ver los planes de seguimiento | `/#soporte` | No | Preguntas frecuentes | 200 |  |
| Analizar mi negocio → | `/analisis` | No | ¿Lo platicamos? | 200 |  |
| Hablar con USERS | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, vi users.mx y me interesa cotizar un proyecto para mi negocio.» | Sí | ¿Lo platicamos? |  |  |
| Desarrollo web Necesito una página web para mi negocio. → | `/soluciones/desarrollo-web` | No | Otras soluciones | 200 |  |
| Punto de venta a medida Los puntos de venta que existen no encajan con cómo operamos. → | `/soluciones/punto-de-venta-a-medida` | No | Otras soluciones | 200 |  |
| Cotizadores digitales Pierdo mucho tiempo cotizando por WhatsApp. → | `/soluciones/cotizadores-digitales` | No | Otras soluciones | 200 |  |
| Portales para clientes Quiero que mis clientes resuelvan cosas sin escribirme. → | `/soluciones/portales-para-clientes` | No | Otras soluciones | 200 |  |

## 12. `/soluciones/punto-de-venta-a-medida`

Archivo de la página: `app/soluciones/punto-de-venta-a-medida/page.tsx` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### Desarrollo de puntos de venta a medida

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Ruta de navegación | `components/solutions/SolutionShell.tsx:66 (+11)` |
| 2 | Enlace | Inicio | `app/soluciones/punto-de-venta-a-medida/page.tsx:182 (+24)` |
| 3 | Enlace | Soluciones | `app/soluciones/punto-de-venta-a-medida/page.tsx:22 (+24)` |
| 4 | Texto | Punto de venta a medida | `lib/solutions.ts:102` |
| 5 | Párrafo | OPERACIÓN · ESPECIALIDAD | `app/soluciones/punto-de-venta-a-medida/page.tsx:61` |
| 6 | H1 | Desarrollo de puntos de venta a medida | `app/soluciones/punto-de-venta-a-medida/page.tsx:62` |
| 7 | Párrafo | No vendemos un punto de venta. Desarrollamos el que tu operación necesita cuando cobras en varios lugares, de varias formas, y las soluciones del mercado no contemplan cómo trabajas. | `app/soluciones/punto-de-venta-a-medida/page.tsx:63` |
| 8 | Enlace | Analizar mi negocio → | `components/site/Footer.tsx:101 (+10)` |
| 9 | Enlace | Hablar con USERS | `components/solutions/SolutionShell.tsx:102 (+1)` |
| 10 | Párrafo | Caso en operación · PDV de cajas, autocobro e islas para el supermercado Llevelín | `app/soluciones/punto-de-venta-a-medida/page.tsx:71` |

#### Esto no es un producto que se compra

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Esto no es un producto que se compra | `app/soluciones/punto-de-venta-a-medida/page.tsx:82` |
| 2 | Párrafo | Hay muchos puntos de venta comerciales, y para la mayoría de los negocios son la opción correcta: cuestan menos, se instalan hoy y están probados. Lo que hacemos es distinto y más caro — se justifica solo cuando la operación tiene algo que esos productos no contemplan. | `app/soluciones/punto-de-venta-a-medida/page.tsx:85` |

#### Cuándo tiene sentido desarrollarlo

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Cuándo tiene sentido desarrollarlo | `app/soluciones/punto-de-venta-a-medida/page.tsx:99` |
| 2 | Párrafo | MEJOR COMPRA UNO EXISTENTE | `app/soluciones/punto-de-venta-a-medida/page.tsx:104` |
| 3 | Elemento de lista | — Vendes desde un solo mostrador con un flujo de cobro común. | `app/soluciones/punto-de-venta-a-medida/page.tsx:40` |
| 4 | Elemento de lista | — Un punto de venta comercial cubre lo que necesitas sin adaptaciones raras. | `app/soluciones/punto-de-venta-a-medida/page.tsx:41` |
| 5 | Elemento de lista | — Todavía estás validando el modelo de negocio y puede cambiar el mes que viene. | `app/soluciones/punto-de-venta-a-medida/page.tsx:42` |
| 6 | Párrafo | PUEDE CONVENIR DESARROLLARLO | `app/soluciones/punto-de-venta-a-medida/page.tsx:117` |
| 7 | Elemento de lista | + Cobras en varios lugares y de varias formas: cajas, autoservicio, mostradores de atención. | `app/soluciones/punto-de-venta-a-medida/page.tsx:46` |
| 8 | Elemento de lista | + Vendes a granel o por peso, no solo productos con código de barras fijo. | `app/soluciones/punto-de-venta-a-medida/page.tsx:47` |
| 9 | Elemento de lista | + Distintas personas usan el sistema —cajero, cliente, personal de piso— y no deberían ver lo mismo. | `app/soluciones/punto-de-venta-a-medida/page.tsx:48` |
| 10 | Elemento de lista | + Tu forma de cobrar tiene reglas que ninguna solución del mercado contempla. | `app/soluciones/punto-de-venta-a-medida/page.tsx:49` |
| 11 | Elemento de lista | + El punto de venta tiene que conectarse con otros procesos internos tuyos. | `app/soluciones/punto-de-venta-a-medida/page.tsx:50` |

#### Llevelín: un mismo sistema cobrando de tres formas distintas

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Párrafo | CASO · SUPERMERCADO | — (dinámico) |
| 2 | H2 | Llevelín: un mismo sistema cobrando de tres formas distintas | `app/soluciones/punto-de-venta-a-medida/page.tsx:139` |
| 3 | Término | CONTEXTO | `app/soluciones/punto-de-venta-a-medida/page.tsx:145 (+10)` |
| 4 | Definición | Llevelín es un supermercado nuevo en México. Vende en piso como cualquier supermercado y además tiene su propia app de delivery. USERS desarrolló su sistema de punto de venta. | `lib/projects.ts:125` |
| 5 | Término | NECESIDAD | `app/soluciones/punto-de-venta-a-medida/page.tsx:146 (+13)` |
| 6 | Definición | Un supermercado no tiene un punto de cobro: tiene varios, y cada uno funciona distinto. La caja necesita velocidad con un cajero experto. El autocobro lo opera un cliente que nunca vio el sistema y no puede equivocarse. Y en las islas —salchichonería, frutas y verduras— se despacha a granel, se pesa y se etiqueta antes de cobrar. Un mismo producto no se vende igual en los tres lugares. | `lib/projects.ts:127` |
| 7 | Término | CAJAS | `app/soluciones/punto-de-venta-a-medida/page.tsx:46 (+3)` |
| 8 | Definición | El flujo principal de cobro, pensado para volumen: que el cajero pueda trabajar rápido durante toda la jornada sin pelearse con la interfaz. | `lib/projects.ts:131` |
| 9 | Término | AUTOCOBRO | `app/soluciones/punto-de-venta-a-medida/page.tsx:71 (+4)` |
| 10 | Definición | El mismo sistema en modo autoservicio, operado directamente por el cliente. Cambia lo que se muestra, lo que se permite y cómo se resuelve un error. | `lib/projects.ts:135` |
| 11 | Término | ISLAS DE ATENCIÓN | `app/soluciones/punto-de-venta-a-medida/page.tsx:194 (+1)` |
| 12 | Definición | Funciones adicionales para los mostradores donde se atiende y se despacha —salchichonería, frutas y verduras— con venta por peso, no por pieza escaneada. | `lib/projects.ts:139` |
| 13 | Video | video Punto de venta de Llevelín: carrito, método de pago y cálculo del cambio | `lib/projects.ts:179` |
| 14 | Texto | CAJA | `app/soluciones/punto-de-venta-a-medida/page.tsx:46 (+19)` |
| 15 | Pie de imagen | Cobro en caja — del carrito al cambio a devolver | `lib/projects.ts:178` |
| 16 | Enlace | Ver el caso completo → | `app/soluciones/punto-de-venta-a-medida/page.tsx:166 (+2)` |

#### Preguntas frecuentes

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Preguntas frecuentes | `components/solutions/SolutionShell.tsx:149 (+1)` |
| 2 | Término | ¿Funciona con la caja, la impresora o el lector que ya tengo? | `app/soluciones/punto-de-venta-a-medida/page.tsx:177` |
| 3 | Definición | Depende del equipo. Es de las primeras cosas que revisamos, porque el hardware condiciona el desarrollo: no queremos prometerte compatibilidad antes de ver qué tienes instalado. | `app/soluciones/punto-de-venta-a-medida/page.tsx:178` |
| 4 | Término | ¿Qué pasa si se cae el internet en el punto de venta? | `app/soluciones/punto-de-venta-a-medida/page.tsx:181` |
| 5 | Definición | Es una decisión de diseño que se toma al inicio y tiene costo: operar sin conexión y sincronizar después es más complejo que depender de la red. Lo definimos según qué tan crítico sea para tu operación. | `app/soluciones/punto-de-venta-a-medida/page.tsx:182` |
| 6 | Término | ¿Puede funcionar en autocobro y en caja al mismo tiempo? | `app/soluciones/punto-de-venta-a-medida/page.tsx:185` |
| 7 | Definición | Sí, y es justamente el escenario para el que este tipo de desarrollo tiene más sentido: el mismo sistema cambia lo que muestra y lo que permite según quién lo esté operando. En Llevelín convive en cajas, en autocobro y en las islas de atención. | `app/soluciones/punto-de-venta-a-medida/page.tsx:188` |
| 8 | Término | ¿Maneja venta por peso o a granel? | `app/soluciones/punto-de-venta-a-medida/page.tsx:199` |
| 9 | Definición | Sí. Es una de las razones más comunes para desarrollar a medida: los productos que se pesan y se etiquetan en el mostrador siguen una lógica distinta a los que solo se escanean, y no todas las soluciones del mercado lo resuelven bien. | `app/soluciones/punto-de-venta-a-medida/page.tsx:200` |
| 10 | Término | ¿Esto es lo mismo que un sistema administrativo? | `app/soluciones/punto-de-venta-a-medida/page.tsx:203` |
| 11 | Definición | El punto de venta es la parte que se usa en el mostrador, durante la venta. Suele ser una pieza de algo más grande — si lo que buscas es el panel completo de gestión, eso es software a medida. | `app/soluciones/punto-de-venta-a-medida/page.tsx:206` |

#### ¿Lo platicamos?

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | ¿Lo platicamos? | `components/solutions/SolutionShell.tsx:180` |
| 2 | Párrafo | Si ya sabes qué necesitas, escríbenos. Si no, el análisis te da un punto de partida con un estimado en unos minutos. | `components/solutions/SolutionShell.tsx:183` |
| 3 | Enlace | Analizar mi negocio → | `components/site/Footer.tsx:101 (+10)` |
| 4 | Enlace | Hablar con USERS | `components/solutions/SolutionShell.tsx:102 (+1)` |

#### Otras soluciones

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Otras soluciones | `components/solutions/SolutionShell.tsx:169` |
| 2 | Párrafo | OTRAS SOLUCIONES | `components/solutions/SolutionShell.tsx:169` |
| 3 | Elemento de lista | Desarrollo web Necesito una página web para mi negocio. → | `lib/solutions.ts:69` |
| 4 | Elemento de lista | App a medida Quiero dejar de operar con Excel y herramientas sueltas. → | `lib/solutions.ts:89` |
| 5 | Elemento de lista | Cotizadores digitales Pierdo mucho tiempo cotizando por WhatsApp. → | `lib/solutions.ts:120` |
| 6 | Elemento de lista | Portales para clientes Quiero que mis clientes resuelvan cosas sin escribirme. → | `lib/solutions.ts:136` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | Desarrollo de punto de venta a medida \| USERS | `lib/solutions.ts:112` |
| description | Desarrollamos sistemas de punto de venta alrededor de la operación real del negocio, para modelos con reglas propias o varios puntos de atención. | `lib/solutions.ts:114` |
| og:title | Desarrollo de punto de venta a medida \| USERS | `lib/solutions.ts:112` |
| og:description | Desarrollamos sistemas de punto de venta alrededor de la operación real del negocio, para modelos con reglas propias o varios puntos de atención. | `lib/solutions.ts:114` |
| og:image | /opengraph-image | `app/opengraph-image.tsx` |
| canonical | /soluciones/punto-de-venta-a-medida | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx · BreadcrumbList | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Inicio | `/` | No | Desarrollo de puntos de venta a medida | 200 |  |
| Soluciones | `/soluciones` | No | Desarrollo de puntos de venta a medida | 200 |  |
| Analizar mi negocio → | `/analisis` | No | Desarrollo de puntos de venta a medida | 200 |  |
| Hablar con USERS | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, vi users.mx y me interesa cotizar un proyecto para mi negocio.» | Sí | Desarrollo de puntos de venta a medida |  |  |
| PDV de cajas, autocobro e islas para el supermercado Llevelín | `/proyectos/llevelin` | No | Desarrollo de puntos de venta a medida | 200 |  |
| Ver el caso completo → | `/proyectos/llevelin` | No | Llevelín: un mismo sistema cobrando de tres formas distintas | 200 |  |
| Llevelín | `/proyectos/llevelin` | No | Preguntas frecuentes | 200 |  |
| software a medida | `/soluciones/software-a-medida` | No | Preguntas frecuentes | 200 |  |
| Analizar mi negocio → | `/analisis` | No | ¿Lo platicamos? | 200 |  |
| Hablar con USERS | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, vi users.mx y me interesa cotizar un proyecto para mi negocio.» | Sí | ¿Lo platicamos? |  |  |
| Desarrollo web Necesito una página web para mi negocio. → | `/soluciones/desarrollo-web` | No | Otras soluciones | 200 |  |
| App a medida Quiero dejar de operar con Excel y herramientas sueltas. → | `/soluciones/software-a-medida` | No | Otras soluciones | 200 |  |
| Cotizadores digitales Pierdo mucho tiempo cotizando por WhatsApp. → | `/soluciones/cotizadores-digitales` | No | Otras soluciones | 200 |  |
| Portales para clientes Quiero que mis clientes resuelvan cosas sin escribirme. → | `/soluciones/portales-para-clientes` | No | Otras soluciones | 200 |  |

## 13. `/contacto`

Archivo de la página: `app/contacto/page.tsx` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### Hablemos de lo que necesitas

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Ruta de navegación | `app/contacto/page.tsx:97 (+11)` |
| 2 | Enlace | Inicio | `app/contacto/page.tsx:71 (+24)` |
| 3 | Texto | Contacto | `app/contacto/page.tsx:9 (+27)` |
| 4 | H1 | Hablemos de lo que necesitas | `app/contacto/page.tsx:25` |
| 5 | Párrafo | Elige por dónde te acomoda empezar. No hay formulario largo ni filtro de ventas: las tres rutas llegan a la misma persona. | `app/contacto/page.tsx:109` |

#### Formas de contactar a USERS

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 *(solo lector de pantalla)* | Formas de contactar a USERS | `app/contacto/page.tsx:119` |
| 2 | Elemento de lista | 01 RECOMENDADO Todavía no sé qué necesito Contesta 5 pasos sobre tu negocio y recibe un diagnóstico con prioridades, qué conviene construir primero y desde dónde parte la inversión. Sin registro y sin hablar con nadie. Analizar mi negocio → Gratis · 12 preguntas | `app/contacto/page.tsx:137 (+1)` |
| 3 | Elemento de lista | 02 Ya sé qué necesito Cuéntanos qué tienes en mente y te decimos si podemos ayudarte y cómo. Es el camino más rápido si ya tienes claro el problema. Escribir por WhatsApp +52 56 1293 4010 | `app/contacto/page.tsx:158 (+1)` |
| 4 | Elemento de lista | 03 Prefiero correo Si tienes un documento, un brief o simplemente prefieres escribir con calma, este es el canal. hola@users.mx Ciudad de México, México | `app/contacto/page.tsx:181` |

#### Qué pasa después de escribir

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Texto | SIN SORPRESAS | `app/contacto/page.tsx:201` |
| 2 | H2 | Qué pasa después de escribir | `app/contacto/page.tsx:42` |
| 3 | Párrafo | Atendemos lunes a sábado de 09:00 a 16:00 h, hora del centro de México. Fuera de ese horario tu mensaje queda registrado y lo retomamos al abrir. | `app/contacto/page.tsx:208 (+2)` |
| 4 | Elemento de lista | 01 Nos cuentas qué necesitas Por el canal que prefieras. Si ya hiciste el análisis, con la referencia basta. | `app/contacto/page.tsx:49` |
| 5 | Elemento de lista | 02 Revisamos si USERS encaja A veces la respuesta honesta es que todavía no necesitas construir nada, y lo decimos. | `app/contacto/page.tsx:50` |
| 6 | Elemento de lista | 03 Definimos el alcance inicial Qué entra, qué no y por dónde conviene empezar. | `app/contacto/page.tsx:51` |
| 7 | Elemento de lista | 04 Recibes una propuesta Con el alcance, los tiempos y las condiciones por escrito. | `app/contacto/page.tsx:52` |

#### Antes de que preguntes

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Antes de que preguntes | `app/contacto/page.tsx:242` |
| 2 | Término | ¿Cómo se paga? | `app/contacto/page.tsx:246` |
| 3 | Definición | 60% al iniciar · 40% al entregar. El pago final se libera cuando apruebas el resultado, no antes. | `lib/site-config.ts:370 (+1)` |
| 4 | Término | ¿Desde cuánto? | `app/contacto/page.tsx:252` |
| 5 | Definición | Web Activa desde $12,900 MXN. Ver los tres niveles. | `app/contacto/page.tsx:254 (+4)` |
| 6 | Término | ¿Con quién hablo? | `app/contacto/page.tsx:265` |
| 7 | Definición | Con quien construye el proyecto, no con un intermediario — quiénes somos. | `app/contacto/page.tsx:267` |
| 8 | Párrafo | ¿Ya eres cliente y necesitas ayuda con un proyecto existente? El Centro de Atención responde a cualquier hora. | `app/contacto/page.tsx:280` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | Contacto — hablemos de lo que necesitas \| USERS | `app/contacto/page.tsx:9 (+27)` |
| description | Tres formas de empezar con USERS: el análisis gratuito si todavía no tienes claro qué necesitas, WhatsApp si ya lo sabes, o correo. Desarrollo web, plataformas y aplicaciones en México. | `app/contacto/page.tsx:27` |
| og:title | Contacto — hablemos de lo que necesitas | `app/contacto/page.tsx:9 (+27)` |
| og:description | Tres formas de empezar con USERS: el análisis gratuito si todavía no tienes claro qué necesitas, WhatsApp si ya lo sabes, o correo. Desarrollo web, plataformas y aplicaciones en México. | `app/contacto/page.tsx:27` |
| og:image | /opengraph-image | `app/opengraph-image.tsx` |
| canonical | /contacto | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx · ContactPage: Contacto — hablemos de lo que necesitas · BreadcrumbList | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Inicio | `/` | No | Hablemos de lo que necesitas | 200 |  |
| Analizar mi negocio → | `/analisis` | No | Formas de contactar a USERS | 200 |  |
| Escribir por WhatsApp | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, vengo de users.mx. Ya sé más o menos qué necesito y quiero platicarlo.» | Sí | Formas de contactar a USERS |  |  |
| hola@users.mx | `mailto:hola@users.mx` | No | Formas de contactar a USERS | mailto |  |
| Ver los tres niveles | `/#niveles` | No | Antes de que preguntes | 200 |  |
| quiénes somos | `/nosotros` | No | Antes de que preguntes | 200 |  |
| Centro de Atención | `/centro-de-atencion` | No | Antes de que preguntes | 200 |  |

## 14. `/ayuda`

Archivo de la página: `app/ayuda/page.tsx`, `app/ayuda/AyudaClient.tsx`, `app/ayuda/layout.tsx`, `lib/knowledge-base.ts` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### Central de Ayuda

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Ruta de navegación | `app/ayuda/page.tsx:28 (+11)` |
| 2 | Enlace | Inicio | `app/ayuda/page.tsx:30 (+24)` |
| 3 | Texto | Central de Ayuda | `app/ayuda/layout.tsx:5 (+10)` |
| 4 | H1 | Central de Ayuda | `app/ayuda/layout.tsx:5 (+10)` |
| 5 | Párrafo | 51 respuestas sobre cómo trabajamos, qué incluye cada plan y cómo resolver lo más común después de publicar. | `app/ayuda/page.tsx:40` |
| 6 | aria-label | nav: Categorías de ayuda | `app/ayuda/page.tsx:45` |
| 7 | Elemento de lista | Empezar un proyecto | `lib/knowledge-base.ts:68 (+1)` |
| 8 | Elemento de lista | Durante el proyecto | `lib/knowledge-base.ts:73` |
| 9 | Elemento de lista | Después de publicar | `app/ayuda/page.tsx:41 (+7)` |
| 10 | Elemento de lista | Productos USERS | `lib/knowledge-base.ts:83 (+3)` |
| 11 | Elemento de lista | Soporte y ajustes | `lib/knowledge-base.ts:88 (+1)` |

#### div

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Etiqueta | BUSCAR EN LA AYUDA | `app/ayuda/AyudaClient.tsx:68` |
| 2 | Placeholder | Ej. cambiar una foto, cuánto cuesta, dominio… | `app/ayuda/AyudaClient.tsx:75` |

#### Empezar un proyecto

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | Empezar un proyecto | `lib/knowledge-base.ts:68 (+1)` |
| 2 | Párrafo | Qué podemos desarrollar, cómo se cotiza y cómo arranca. | `lib/knowledge-base.ts:69` |
| 3 | Párrafo | 16 respuestas | — (dinámico) |
| 4 | H3 | ¿Qué puede desarrollar USERS? | `lib/knowledge-base.ts:105` |
| 5 | Párrafo | Tres frentes: presencia digital (sitios web, tiendas en línea, catálogos), operación (sistemas administrativos, puntos de venta, herramientas internas) y experiencias para tus clientes (cotizadores, portales, reservas). Puedes contratar uno solo y sumar los demás después. | `lib/knowledge-base.ts:107` |
| 6 | Elemento de lista | Ver todas las soluciones → | `lib/knowledge-base.ts:111 (+1)` |
| 7 | Elemento de lista | Proyectos entregados → | `lib/knowledge-base.ts:112` |
| 8 | H3 | ¿Cómo empiezo un proyecto con ustedes? | `lib/knowledge-base.ts:118` |
| 9 | Párrafo | Hay dos caminos. Si ya sabes qué necesitas, escríbenos por WhatsApp y lo platicamos. Si todavía no lo tienes claro, el Motor de Análisis te hace las preguntas que haríamos en una primera reunión y te devuelve un diagnóstico con prioridades y un punto de partida de inversión, sin hablar con nadie. | `lib/knowledge-base.ts:120` |
| 10 | Elemento de lista | Analizar mi negocio → | `lib/knowledge-base.ts:124 (+10)` |
| 11 | Elemento de lista | Central de Ayuda → | `app/ayuda/layout.tsx:5 (+10)` |
| 12 | H3 | ¿Qué es el Motor de Análisis? | `lib/knowledge-base.ts:131` |
| 13 | Párrafo | Una herramienta gratuita de 5 pasos y 12 preguntas. Preguntamos por tu giro, tamaño, cómo consigues clientes y qué te está costando trabajo, y te devuelve un diagnóstico con las prioridades de tu negocio, qué conviene construir primero, qué puede esperar y desde dónde parte la inversión. No es una cotización: el alcance exacto se revisa después contigo. No requiere registro ni tarjeta. | `lib/knowledge-base.ts:133` |
| 14 | Elemento de lista | Hacer el análisis → | `lib/knowledge-base.ts:136` |
| 15 | H3 | ¿Tengo que saber exactamente qué necesito? | `lib/knowledge-base.ts:141` |
| 16 | Párrafo | No. Es normal llegar sabiendo qué duele pero no qué lo resuelve. Parte de nuestro trabajo es traducir eso: entender cómo operas hoy y proponer qué construir, incluso si la conclusión es que todavía no necesitas desarrollar nada. | `lib/knowledge-base.ts:143` |
| 17 | Elemento de lista | Analizar mi negocio → | `lib/knowledge-base.ts:124 (+10)` |
| 18 | H3 | ¿Cuánto cuesta un proyecto? | `lib/knowledge-base.ts:151` |
| 19 | Párrafo | Depende del nivel. Una Web Activa —sitio, una herramienta funcional y tu panel para administrarla— parte de $12,900 MXN. Una Plataforma, cuando además hace falta una capa privada con cuentas para tu equipo o tus clientes, parte de $24,900 MXN. Una App a medida, construida alrededor de tu proceso, parte de $39,900 MXN. Son puntos de partida, no paquetes cerrados: el alcance define la cotización. | `lib/knowledge-base.ts:152` |
| 20 | Elemento de lista | Obtener un estimado → | `lib/knowledge-base.ts:156` |
| 21 | Elemento de lista | Desarrollo web → | `lib/knowledge-base.ts:157 (+15)` |
| 22 | H3 | ¿Cómo se cotiza un software a medida? | `lib/knowledge-base.ts:163` |
| 23 | Párrafo | Por alcance, no por lista. Descomponemos el sistema en módulos —usuarios y permisos, cobros, inventario, reportes, integraciones— y cada uno tiene su propio esfuerzo. Por eso no publicamos un precio fijo: sería inexacto en casi todos los casos. | `lib/knowledge-base.ts:165` |
| 24 | Elemento de lista | Software a medida → | `lib/knowledge-base.ts:163 (+5)` |
| 25 | Elemento de lista | Obtener un estimado → | `lib/knowledge-base.ts:156` |
| 26 | H3 | ¿Cuánto tarda un proyecto? | `lib/knowledge-base.ts:176` |
| 27 | Párrafo | Un sitio informativo suele tomar entre 3 y 5 semanas. Un proyecto con reservas, cotizador, portal o panel administrativo puede tomar entre 6 y 14 semanas. El plazo exacto se define en la propuesta, después del análisis. | `lib/knowledge-base.ts:178` |
| 28 | Elemento de lista | Cómo trabajamos → | `app/ayuda/page.tsx:40 (+10)` |
| 29 | H3 | ¿Qué información necesitan de mí para empezar? | `lib/knowledge-base.ts:186` |
| 30 | Párrafo | Para arrancar basta con el brief del negocio: qué haces, a quién le vendes y qué esperas del proyecto. Los textos, las fotos y la paleta los definimos juntos durante el proceso — no necesitas tenerlo todo listo el primer día. | `lib/knowledge-base.ts:188` |
| 31 | H3 | ¿Trabajan con negocios fuera de Ciudad de México? | `lib/knowledge-base.ts:195` |
| 32 | Párrafo | Sí. Trabajamos de forma remota con clientes en toda la República: nuestros proyectos incluyen negocios en Puebla, Estado de México y Ciudad de México. Las sesiones de trabajo son por videollamada. | `lib/knowledge-base.ts:196` |
| 33 | Elemento de lista | Proyectos entregados → | `lib/knowledge-base.ts:112` |
| 34 | H3 | ¿Puedo administrar el sitio yo mismo? | `lib/knowledge-base.ts:293` |
| 35 | Párrafo | Sí. Toda Web Activa incluye tu panel: ahí ves las solicitudes que entran por el sitio, administras la herramienta que se incluyó y editas el contenido clave —los textos y secciones que de verdad cambian, definidos contigo al arrancar—, además de consultar la actividad del sitio. No es un editor de cada elemento de cada página: es el control de lo que un negocio necesita mover sin depender de nosotros. | `lib/knowledge-base.ts:295` |
| 36 | Elemento de lista | Desarrollo web → | `lib/knowledge-base.ts:157 (+15)` |
| 37 | H3 | ¿Por qué no usar Wix, Squarespace o una plantilla de WordPress? | `lib/knowledge-base.ts:354` |
| 38 | Párrafo | Para muchos negocios un constructor es la opción correcta, y decirte lo contrario sería venderte de más: si necesitas una página de presentación y la vas a mantener tú, adelante. La diferencia aparece cuando el sitio tiene que hacer algo — cotizar con tus reglas, conectarse con tu punto de venta, dar acceso a tus clientes o crecer hacia un sistema. Ahí una plantilla se convierte en una serie de parches, y termina costando más en tiempo que lo que ahorró en la mensualidad. Nosotros construimos la segunda clase de proyecto. | `lib/knowledge-base.ts:356` |
| 39 | Elemento de lista | Ver desarrollo web → | `lib/knowledge-base.ts:360` |
| 40 | Elemento de lista | Ver proyectos → | `lib/knowledge-base.ts:361 (+2)` |
| 41 | H3 | ¿Por qué no contratar a un freelance más barato? | `lib/knowledge-base.ts:372` |
| 42 | Párrafo | Un freelance puede hacer un gran trabajo y suele salir más barato en el momento. Lo que cambia es qué pasa después: quién responde si algo falla, quién mantiene el hosting y las actualizaciones, y qué ocurre si la persona deja de estar disponible. En nuestros proyectos hay varias disciplinas en la misma mesa —desarrollo, diseño, infraestructura— y un canal de atención con horario declarado. Si tu proyecto es acotado y tienes con quién darle seguimiento, un freelance es una opción razonable. | `lib/knowledge-base.ts:374` |
| 43 | Elemento de lista | Cómo trabajamos → | `app/ayuda/page.tsx:40 (+10)` |
| 44 | Elemento de lista | Ver planes de seguimiento → | `lib/knowledge-base.ts:379` |
| 45 | H3 | ¿Cómo son los pagos? ¿Hay anticipo? | `lib/knowledge-base.ts:515` |
| 46 | Párrafo | Trabajamos con esquema 60/40: 60% al iniciar el proyecto y 40% al entregarlo. El pago final se libera cuando apruebas el resultado, no antes. | `components/sections/FAQ.tsx:18` |
| 47 | H3 | ¿Emiten factura? | `lib/knowledge-base.ts:524` |
| 48 | Párrafo | Sí. Coméntanos desde el inicio que la necesitas y con qué datos fiscales, para considerarlo en la propuesta. | `lib/knowledge-base.ts:526` |
| 49 | H3 | ¿Hay contrato? | `lib/knowledge-base.ts:533` |
| 50 | Párrafo | Antes de arrancar dejamos por escrito el alcance, los tiempos y las condiciones acordadas, para que ambas partes sepan qué incluye el proyecto y qué no. Los detalles se revisan contigo según el tipo de proyecto. | `lib/knowledge-base.ts:535` |
| 51 | H3 | ¿Puedo ver proyectos que hayan hecho? | `lib/knowledge-base.ts:630` |
| 52 | Párrafo | Sí. Publicamos nuestros casos con lo que construimos en cada uno: Greek Gym (sitio, reservas y sistema administrativo), Llevelín (punto de venta para un supermercado) y Las Frescas (sitio y cotizador). | `lib/knowledge-base.ts:632` |
| 53 | Elemento de lista | Ver proyectos → | `lib/knowledge-base.ts:361 (+2)` |
| 54 | H2 | Durante el proyecto | `lib/knowledge-base.ts:73` |
| 55 | Párrafo | Cómo revisas avances, cambios y aprobaciones. | `lib/knowledge-base.ts:74` |
| 56 | Párrafo | 9 respuestas | — (dinámico) |
| 57 | H3 | ¿Cómo reviso los avances del proyecto? | `lib/knowledge-base.ts:206 (+1)` |
| 58 | Párrafo | Desarrollamos por partes, con avances visibles: no tienes que esperar al final para ver algo. Antes de programar te mostramos la estructura y el diseño para que los revises, y después ves el proyecto tomando forma por etapas. | `lib/knowledge-base.ts:208` |
| 59 | Elemento de lista | Cómo trabajamos → | `app/ayuda/page.tsx:40 (+10)` |
| 60 | H3 | ¿Puedo pedir cambios durante el proyecto? | `lib/knowledge-base.ts:216` |
| 61 | Párrafo | Sí. La etapa de diseño existe precisamente para eso: cambiar una estructura toma horas, cambiar un sistema ya construido toma semanas. Los cambios dentro de lo acordado entran en el proceso normal de revisión. | `lib/knowledge-base.ts:218` |
| 62 | Elemento de lista | Si cambia el alcance → | `lib/knowledge-base.ts:221` |
| 63 | H3 | ¿Cuántas rondas de revisión incluye? | `lib/knowledge-base.ts:226` |
| 64 | Párrafo | El alcance acordado incluye 3 rondas de revisión. Están para afinar lo que ya se definió; una funcionalidad nueva o una integración que no estaba es cambio de alcance y se cotiza aparte. | `lib/knowledge-base.ts:228` |
| 65 | Elemento de lista | Si cambia el alcance → | `lib/knowledge-base.ts:221` |
| 66 | H3 | ¿Qué pasa si a mitad del proyecto necesito algo que no estaba contemplado? | `lib/knowledge-base.ts:236` |
| 67 | Párrafo | Se revisa por separado. Si es algo pequeño, normalmente entra. Si cambia el alcance —una funcionalidad nueva, una integración que no estaba— lo cotizamos aparte para que sepas qué implica antes de decidir, en vez de descubrirlo en la factura. | `lib/knowledge-base.ts:238` |
| 68 | H3 | ¿Cómo se aprueban los diseños? | `lib/knowledge-base.ts:245` |
| 69 | Párrafo | Te mostramos la propuesta, nos das tus comentarios y aplicamos los cambios. El proyecto avanza a desarrollo cuando la estructura y el diseño están aprobados por ti. | `lib/knowledge-base.ts:247` |
| 70 | H3 | ¿Cómo se entregan los accesos al final? | `lib/knowledge-base.ts:254` |
| 71 | Párrafo | Los accesos que corresponden a cada proyecto se coordinan durante el cierre y la entrega. El proceso exacto depende de los servicios e infraestructura involucrados, así que lo revisamos contigo caso por caso. | `lib/knowledge-base.ts:256` |
| 72 | H3 | ¿Qué pasa el día que publicamos? | `lib/knowledge-base.ts:562` |
| 73 | Párrafo | Publicamos el proyecto, configuramos el dominio y el hosting, verificamos que todo funcione en móvil y escritorio, y te entregamos el manual de uso de tu plataforma. A partir de ahí corre el mes de soporte incluido. | `lib/knowledge-base.ts:564` |
| 74 | H3 | ¿Nos capacitan para usar el sistema? | `lib/knowledge-base.ts:571` |
| 75 | Párrafo | Sí. Al entregar te mostramos cómo usar la plataforma y recibes un manual de uso. Si tu equipo es grande o entra personal nuevo con frecuencia, lo platicamos para ver qué formato conviene. | `lib/knowledge-base.ts:573` |
| 76 | H3 | ¿Qué debo revisar antes de aprobar? | `lib/knowledge-base.ts:580` |
| 77 | Párrafo | Que la información sea correcta —precios, datos de contacto, textos—, que los formularios y botones lleven a donde deben, y que se vea bien en tu teléfono. Nosotros probamos la parte técnica; tú eres quien puede validar que el contenido diga la verdad de tu negocio. | `lib/knowledge-base.ts:582` |
| 78 | H2 | Después de publicar | `app/ayuda/page.tsx:41 (+7)` |
| 79 | Párrafo | Seguimiento, hosting, dominio, respaldos y ajustes. | `lib/knowledge-base.ts:79` |
| 80 | Párrafo | 9 respuestas | — (dinámico) |
| 81 | H3 | ¿Qué es el seguimiento y para qué sirve? | `lib/knowledge-base.ts:265` |
| 82 | Párrafo | Es el mantenimiento después del lanzamiento. Un proyecto publicado necesita hosting, dominio activo, respaldos y actualizaciones de seguridad; si además es un sistema con usuarios y datos, necesita monitoreo. Todos los proyectos incluyen soporte el primer mes; después el seguimiento es opcional y sin contrato forzoso. | `lib/knowledge-base.ts:267` |
| 83 | Elemento de lista | Ver planes → | `lib/knowledge-base.ts:270 (+1)` |
| 84 | H3 | ¿Qué incluye el plan Sitio? | `lib/knowledge-base.ts:275` |
| 85 | Párrafo | Para sitios web, landing pages y catálogos. Cuesta $399 MXN/mes e incluye: hosting, dominio y certificado de seguridad, respaldos periódicos, actualizaciones de seguridad, cambios de contenido acordados, soporte por whatsapp. | `lib/site-config.ts:314` |
| 86 | Elemento de lista | Ver planes → | `lib/knowledge-base.ts:270 (+1)` |
| 87 | H3 | ¿Qué incluye el plan Sistemas? | `lib/knowledge-base.ts:284` |
| 88 | Párrafo | Para software con usuarios, cobros o base de datos. Empieza desde $1,290 MXN/mes, dependiendo de las necesidades del proyecto. Según el alcance puede incluir: infraestructura y hosting del sistema, monitoreo, respaldos, actualizaciones de seguridad y dependencias, soporte, ajustes evolutivos. El costo final depende de la infraestructura, el alcance y el nivel de soporte. | `lib/site-config.ts:329` |
| 89 | Elemento de lista | Cotizar seguimiento → | `lib/knowledge-base.ts:288 (+1)` |
| 90 | H3 | ¿Quién paga el hosting y el dominio? | `lib/knowledge-base.ts:303` |
| 91 | Párrafo | Tu Web Activa incluye dominio y hosting el primer año. Después eliges: seguir con el plan Sitio (399 MXN/mes) y que USERS se encargue, o poner el dominio y el hosting a tu nombre y pagarlos directo. El sitio no se apaga por no contratar el plan: solo alguien tiene que cubrir esa infraestructura. | `lib/knowledge-base.ts:305` |
| 92 | Elemento de lista | Ver planes → | `lib/knowledge-base.ts:270 (+1)` |
| 93 | H3 | ¿Qué pasa si no contrato seguimiento? | `lib/knowledge-base.ts:313` |
| 94 | Párrafo | El proyecto sigue siendo tuyo y sigue funcionando. Lo que queda de tu lado es mantener vigentes el hosting y el dominio, y encargarte de respaldos y actualizaciones. Puedes contratar un plan después, en cualquier momento. | `lib/knowledge-base.ts:315` |
| 95 | H3 | ¿Se hacen respaldos de mi sitio o sistema? | `lib/knowledge-base.ts:322` |
| 96 | Párrafo | La frecuencia y el alcance de los respaldos dependen del tipo de solución y del plan de seguimiento contratado. Podemos revisar contigo qué nivel necesita tu proyecto. | `lib/knowledge-base.ts:324` |
| 97 | H3 | ¿El proyecto es mío? ¿Qué pasa si me voy con otro proveedor? | `lib/knowledge-base.ts:542` |
| 98 | Párrafo | El proyecto que pagaste es tuyo, incluidos sus datos. Si en algún momento decides trabajar con alguien más, coordinamos la entrega de lo que corresponda a tu proyecto. Los detalles dependen de los servicios e infraestructura involucrados, así que se revisan caso por caso. | `lib/knowledge-base.ts:544` |
| 99 | H3 | ¿Puedo cancelar el plan de seguimiento? | `lib/knowledge-base.ts:551` |
| 100 | Párrafo | Sí, no hay contrato forzoso. Al cancelar, el hosting, el dominio, los respaldos y las actualizaciones quedan a tu cargo. Avísanos con tiempo para coordinar la transición sin que el sitio quede fuera de línea. | `lib/knowledge-base.ts:553` |
| 101 | H3 | ¿Puedo editar el contenido yo mismo? | `lib/knowledge-base.ts:589` |
| 102 | Párrafo | Depende de cómo esté construido tu proyecto. Algunos incluyen un panel para editar textos e imágenes; otros se actualizan a través de nosotros. Lo definimos durante el proyecto según qué tan seguido necesites cambiar cosas. | `lib/knowledge-base.ts:591` |
| 103 | H2 | Productos USERS | `lib/knowledge-base.ts:83 (+3)` |
| 104 | Párrafo | ACTIIVA: qué es y en qué punto está. | `lib/knowledge-base.ts:84` |
| 105 | Párrafo | 3 respuestas | — (dinámico) |
| 106 | H3 | ¿Qué es ACTIIVA? | `lib/knowledge-base.ts:333 (+1)` |
| 107 | Párrafo | Un producto propio de USERS para negocios fitness —gimnasios boutique, estudios y entrenadores— con membresías, reservas y cobros en un solo lugar. Está en desarrollo: todavía no está disponible al público ni tiene precio publicado. Si tienes un gimnasio y necesitas resolver algo ahora, el camino es desarrollo a la medida. | `lib/knowledge-base.ts:335` |
| 108 | Elemento de lista | Caso Greek Gym → | `lib/knowledge-base.ts:340 (+1)` |
| 109 | H3 | ¿Cuál es la diferencia entre un producto USERS y un desarrollo a la medida? | `lib/knowledge-base.ts:385` |
| 110 | Párrafo | Un desarrollo a la medida se construye alrededor de tu negocio y es la mayor parte de lo que hacemos. Un producto USERS es software que desarrollamos para un sector completo: si tu operación encaja, sale más rápido; si no, conviene el desarrollo propio. | `lib/knowledge-base.ts:387` |
| 111 | Elemento de lista | Soluciones a medida → | `lib/knowledge-base.ts:392 (+2)` |
| 112 | H3 | ¿Me pueden avisar cuando ACTIIVA esté disponible? | `lib/knowledge-base.ts:398` |
| 113 | Párrafo | Sí. Escríbenos por WhatsApp y te avisamos en cuanto abramos acceso. | `lib/knowledge-base.ts:400` |
| 114 | H2 | Soporte y ajustes | `lib/knowledge-base.ts:88 (+1)` |
| 115 | Párrafo | Cambios de contenido, fallas y solicitudes nuevas. | `lib/knowledge-base.ts:89` |
| 116 | Párrafo | 14 respuestas | — (dinámico) |
| 117 | H3 | Necesito cambiar un texto de mi sitio | `lib/knowledge-base.ts:410 (+1)` |
| 118 | Párrafo | Es un ajuste simple. Mándanos qué dice hoy y qué debe decir, con la página donde está. Si tienes plan de seguimiento entra dentro de tus cambios de contenido; si no, se cotiza como ajuste puntual. | `lib/knowledge-base.ts:412` |
| 119 | H3 | Necesito cambiar una imagen o una foto | `lib/knowledge-base.ts:419` |
| 120 | Párrafo | También es un ajuste simple. Envíanos la imagen nueva en la mejor calidad que tengas e indícanos cuál reemplaza. Nosotros la optimizamos para que no afecte la velocidad del sitio. | `lib/knowledge-base.ts:421` |
| 121 | H3 | Cambió mi teléfono, correo o dirección | `lib/knowledge-base.ts:428` |
| 122 | Párrafo | Ajuste simple, pero avísanos con calma: los datos de contacto suelen aparecer en varios lugares —encabezado, pie de página, botón de WhatsApp, formularios y metadatos— y conviene cambiarlos todos a la vez. | `lib/knowledge-base.ts:430` |
| 123 | H3 | Quiero agregar una sección nueva a mi sitio | `lib/knowledge-base.ts:437` |
| 124 | Párrafo | Requiere revisión: una sección implica diseño, contenido y a veces cambios en la navegación. Cuéntanos qué quieres lograr con ella y te decimos qué implica antes de que decidas. | `lib/knowledge-base.ts:439` |
| 125 | H3 | Quiero agregar una funcionalidad nueva (reservas, pagos, portal) | `lib/knowledge-base.ts:446 (+1)` |
| 126 | Párrafo | Es un cambio de alcance y se cotiza aparte. Cuéntanos qué necesita hacer el usuario y nosotros evaluamos cómo encaja con lo que ya está construido: muchas veces se puede sumar sin rehacer nada. | `lib/knowledge-base.ts:448` |
| 127 | Elemento de lista | Ver soluciones → | `lib/knowledge-base.ts:452` |
| 128 | Elemento de lista | Cotizar → | `lib/knowledge-base.ts:167 (+16)` |
| 129 | H3 | Algo dejó de funcionar en mi sitio o sistema | `lib/knowledge-base.ts:459 (+1)` |
| 130 | Párrafo | Escríbenos por WhatsApp con tres datos: qué estabas haciendo, qué esperabas que pasara y qué pasó en su lugar. Si puedes, adjunta una captura y dinos desde qué dispositivo. Con eso podemos empezar a revisar sin pedirte información de ida y vuelta. | `lib/knowledge-base.ts:461` |
| 131 | H3 | Perdí un acceso o una contraseña | `lib/knowledge-base.ts:468 (+1)` |
| 132 | Párrafo | Escríbenos por WhatsApp desde el contacto registrado del proyecto y te indicamos cómo recuperarlo. Por seguridad no compartimos ni restablecemos credenciales por canales no verificados, y nunca te vamos a pedir tu contraseña. | `lib/knowledge-base.ts:470` |
| 133 | H3 | Quiero cambiar o conectar un dominio | `lib/knowledge-base.ts:477` |
| 134 | Párrafo | Requiere revisión. Es un cambio delicado: mal hecho puede dejar el sitio fuera de línea o afectar tu posicionamiento y tu correo. Dinos qué dominio quieres usar y si ya lo tienes contratado, y lo planeamos. | `lib/knowledge-base.ts:479` |
| 135 | H3 | Necesito ayuda con el correo de mi dominio | `lib/knowledge-base.ts:486` |
| 136 | Párrafo | Requiere revisión, porque el correo depende de la configuración del dominio y del proveedor que uses. Cuéntanos qué necesitas —crear una cuenta, dejar de recibir mensajes, migrar— y qué proveedor tienes. | `lib/knowledge-base.ts:488` |
| 137 | H3 | Quiero integrar una herramienta que ya uso | `lib/knowledge-base.ts:495` |
| 138 | Párrafo | Se puede evaluar, siempre que la herramienta ofrezca una forma de conectarse. Dinos cuál es y qué necesitas que pase entre las dos; lo revisamos antes de comprometer nada, porque no todas las herramientas lo permiten. | `lib/knowledge-base.ts:497` |
| 139 | Elemento de lista | Software a medida → | `lib/knowledge-base.ts:163 (+5)` |
| 140 | H3 | Quiero hablar con una persona | `lib/knowledge-base.ts:505 (+1)` |
| 141 | Párrafo | Escríbenos por WhatsApp al +52 56 1293 4010 o por correo a hola@users.mx. Atendemos lunes a sábado, 09:00 a 16:00 hrs. | `lib/knowledge-base.ts:506` |
| 142 | H3 | Mi sitio va lento | `lib/knowledge-base.ts:600` |
| 143 | Párrafo | Requiere revisión. La causa puede estar en imágenes muy pesadas, en el hosting o en algo que se agregó después del lanzamiento. Escríbenos indicando desde qué dispositivo y conexión lo notas, y lo revisamos. | `lib/knowledge-base.ts:602` |
| 144 | H3 | Creo que mi sitio fue hackeado o muestra contenido extraño | `lib/knowledge-base.ts:609` |
| 145 | Párrafo | Escríbenos de inmediato por WhatsApp y no hagas cambios por tu cuenta mientras tanto. Necesitamos revisar qué se ve afectado antes de tocar nada. Si tienes plan de seguimiento, las actualizaciones de seguridad ya están incluidas. | `lib/knowledge-base.ts:611` |
| 146 | H3 | Mi negocio creció, ¿el sistema aguanta más usuarios o sucursales? | `lib/knowledge-base.ts:618` |
| 147 | Párrafo | Es de las razones más comunes para volver a hablar. Construimos pensando en que el proyecto pueda crecer, pero cuánto y cómo depende de lo que se construyó. Cuéntanos qué cambió en tu operación y lo evaluamos. | `lib/knowledge-base.ts:620` |
| 148 | Elemento de lista | Software a medida → | `lib/knowledge-base.ts:163 (+5)` |

#### ¿No encontraste lo que buscabas?

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | H2 | ¿No encontraste lo que buscabas? | `app/ayuda/page.tsx:69` |
| 2 | Párrafo | Escríbenos y te respondemos. Atendemos lunes a sábado, 09:00 a 16:00 hrs. | `app/ayuda/page.tsx:72` |
| 3 | Enlace | Escribir por WhatsApp | `app/ayuda/page.tsx:82 (+2)` |
| 4 | Enlace | hola@users.mx | `lib/site-config.ts:220` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | Central de Ayuda — users.mx | `app/ayuda/layout.tsx:5 (+10)` |
| description | Respuestas a las preguntas más frecuentes sobre nuestros servicios, procesos y productos. Soporte disponible también por WhatsApp y correo. | `app/ayuda/layout.tsx:7` |
| og:title | Central de Ayuda — users.mx | `app/ayuda/layout.tsx:5 (+10)` |
| og:description | Respuestas a las preguntas más frecuentes sobre nuestros servicios, procesos y productos. | `app/ayuda/layout.tsx:7` |
| og:image | /opengraph-image | `app/opengraph-image.tsx` |
| canonical | /ayuda | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Inicio | `/` | No | Central de Ayuda | 200 |  |
| Empezar un proyecto | `#empezar` | No | Central de Ayuda | 200 |  |
| Durante el proyecto | `#durante` | No | Central de Ayuda | 200 |  |
| Después de publicar | `#despues` | No | Central de Ayuda | 200 |  |
| Productos USERS | `#productos` | No | Central de Ayuda | 200 | ℹ Lleva a la categoría «Productos USERS» (ACTIIVA) de la Central; va con la decisión sobre /productos. |
| Soporte y ajustes | `#ajustes` | No | Central de Ayuda | 200 |  |
| Ver todas las soluciones → | `/soluciones` | No | Empezar un proyecto | 200 |  |
| Proyectos entregados → | `/proyectos` | No | Empezar un proyecto | 200 |  |
| Analizar mi negocio → | `/analisis` | No | Empezar un proyecto | 200 |  |
| Central de Ayuda → | `/ayuda` | No | Empezar un proyecto | 200 |  |
| Hacer el análisis → | `/analisis` | No | Empezar un proyecto | 200 |  |
| Obtener un estimado → | `/analisis` | No | Empezar un proyecto | 200 |  |
| Desarrollo web → | `/soluciones/desarrollo-web` | No | Empezar un proyecto | 200 |  |
| Software a medida → | `/soluciones/software-a-medida` | No | Empezar un proyecto | 200 |  |
| Cómo trabajamos → | `/#proceso` | No | Empezar un proyecto | 200 |  |
| Ver desarrollo web → | `/soluciones/desarrollo-web` | No | Empezar un proyecto | 200 |  |
| Ver proyectos → | `/proyectos` | No | Empezar un proyecto | 200 |  |
| Cómo trabajamos → | `/#como-trabajamos` | No | Empezar un proyecto | 200 · ancla #como-trabajamos NO existe | ⚠ enlace roto: ancla #como-trabajamos NO existe |
| Ver planes de seguimiento → | `/#soporte` | No | Empezar un proyecto | 200 |  |
| Si cambia el alcance → | `/ayuda#cambio-de-alcance` | No | Empezar un proyecto | 200 |  |
| Ver planes → | `/#soporte` | No | Empezar un proyecto | 200 |  |
| Cotizar seguimiento → | `/analisis` | No | Empezar un proyecto | 200 | ⚠ El texto promete cotizar el seguimiento; el destino es el Motor de Análisis, que diagnostica proyectos nuevos y no cotiza planes de seguimiento. |
| Caso Greek Gym → | `/proyectos/greek-gym` | No | Empezar un proyecto | 200 |  |
| Soluciones a medida → | `/soluciones` | No | Empezar un proyecto | 200 |  |
| Ver soluciones → | `/soluciones` | No | Empezar un proyecto | 200 |  |
| Cotizar → | `/analisis` | No | Empezar un proyecto | 200 | ⚠ El texto dice «Cotizar»; el destino es el Motor de Análisis, que da una referencia de inversión, no una cotización. |
| Escribir por WhatsApp | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, tengo dudas sobre precios y planes de users.mx.» | Sí | ¿No encontraste lo que buscabas? |  |  |
| hola@users.mx | `mailto:hola@users.mx` | No | ¿No encontraste lo que buscabas? | mailto |  |

## 15. `/analisis`

Archivo de la página: `app/analisis/page.tsx`, `app/analisis/MotorClient.tsx`, `app/analisis/layout.tsx`, `lib/motor/questions.ts` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### div

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Enlace | ← users.mx | `app/analisis/layout.tsx:11 (+10)` |
| 2 | Párrafo | Paso 1 de 5 | — (dinámico) |

#### Tu negocio

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Párrafo | PARA ENTENDER DE QUÉ ESTAMOS HABLANDO | `lib/motor/questions.ts:39` |
| 2 | H1 | Tu negocio | `app/analisis/layout.tsx:11 (+26)` |
| 3 | Leyenda | ¿Cómo se llama tu negocio? | `lib/motor/questions.ts:55` |
| 4 | Placeholder | Ej. Taquería El Güero | `lib/motor/questions.ts:56` |
| 5 | Leyenda | ¿A qué se dedica? | `lib/motor/questions.ts:64` |
| 6 | Texto *(solo lector de pantalla)* | ¿A qué se dedica? | `lib/motor/questions.ts:64` |
| 7 | Botón | · Restaurante o alimentos | `lib/motor/questions.ts:68` |
| 8 | Botón | · Tienda o comercio | `lib/motor/questions.ts:69` |
| 9 | Botón | · Servicios profesionales | `app/soluciones/cotizadores-digitales/page.tsx:179` |
| 10 | Botón | · Gimnasio o estudio fitness | `lib/motor/questions.ts:71` |
| 11 | Botón | · Consultorio o clínica | `lib/motor/questions.ts:72` |
| 12 | Botón | · Eventos o banquetes | `lib/motor/questions.ts:73` |
| 13 | Botón | · Venta a otras empresas | `lib/motor/questions.ts:74` |
| 14 | Botón | · Otro | — (dinámico) |
| 15 | Leyenda | ¿De qué tamaño es el equipo? | `lib/motor/questions.ts:82` |
| 16 | Párrafo | El tamaño cambia qué tanto sentido tiene automatizar y con qué orden. | `lib/motor/questions.ts:83` |
| 17 | Texto *(solo lector de pantalla)* | ¿De qué tamaño es el equipo? | `lib/motor/questions.ts:82` |
| 18 | Botón | · Solo yo | — (dinámico) |
| 19 | Botón | · 2 a 5 personas | `lib/motor/questions.ts:88` |
| 20 | Botón | · 6 a 20 personas | `lib/motor/questions.ts:89` |
| 21 | Botón | · Más de 20 | — (dinámico) |
| 22 | Leyenda | ¿En qué rango están tus ingresos mensuales? (opcional) | `lib/motor/questions.ts:97` |
| 23 | Párrafo | Nos ayuda a dimensionar qué inversión y qué alcance tienen sentido para el tamaño actual del negocio. No cambia el diagnóstico, sí el orden de lo que conviene construir primero. | `lib/motor/questions.ts:98` |
| 24 | Texto *(solo lector de pantalla)* | ¿En qué rango están tus ingresos mensuales? | `lib/motor/questions.ts:97` |
| 25 | Botón | · Menos de $50,000 | — (dinámico) |
| 26 | Botón | · $50,000 a $150,000 | — (dinámico) |
| 27 | Botón | · $150,000 a $500,000 | — (dinámico) |
| 28 | Botón | · Más de $500,000 | — (dinámico) |
| 29 | Botón | · Prefiero no decirlo | `lib/motor/questions.ts:106 (+1)` |
| 30 | Botón | Continuar → | `app/analisis/MotorClient.tsx:432 (+1)` |
| 31 | Párrafo | El diagnóstico es gratis y no pedimos tus datos para verlo. | `app/analisis/MotorClient.tsx:437` |

#### Flujo del Motor (pasos 1–5, leído de `lib/motor/questions.ts`)

El flujo no se recorrió en el navegador: así no se guarda ni se envía nada. Cada pregunta es un dato del archivo, con su línea.

| Línea | Campo | Texto |
|---|---|---|
| 39 | title | Tu negocio |
| 39 | subtitle | Para entender de qué estamos hablando |
| 40 | title | Cómo vendes |
| 40 | subtitle | De dónde llegan tus clientes hoy |
| 41 | title | Cómo operas |
| 41 | subtitle | Qué haces a mano todos los días |
| 42 | title | Tus clientes |
| 42 | subtitle | Qué te preguntan una y otra vez |
| 43 | title | Prioridad |
| 43 | subtitle | Qué quieres resolver primero |
| 55 | label | ¿Cómo se llama tu negocio? |
| 56 | placeholder | Ej. Taquería El Güero |
| 64 | label | ¿A qué se dedica? |
| 68 | label | Restaurante o alimentos |
| 69 | label | Tienda o comercio |
| 70 | label | Servicios profesionales |
| 71 | label | Gimnasio o estudio fitness |
| 72 | label | Consultorio o clínica |
| 73 | label | Eventos o banquetes |
| 74 | label | Venta a otras empresas |
| 75 | label | Otro |
| 82 | label | ¿De qué tamaño es el equipo? |
| 83 | why | El tamaño cambia qué tanto sentido tiene automatizar y con qué orden. |
| 87 | label | Solo yo |
| 88 | label | 2 a 5 personas |
| 89 | label | 6 a 20 personas |
| 90 | label | Más de 20 |
| 97 | label | ¿En qué rango están tus ingresos mensuales? |
| 98 | why | Nos ayuda a dimensionar qué inversión y qué alcance tienen sentido para el tamaño actual del negocio. No cambia el diagnóstico, sí el orden de lo que conviene construir primero. |
| 102 | label | Menos de $50,000 |
| 103 | label | $50,000 a $150,000 |
| 104 | label | $150,000 a $500,000 |
| 105 | label | Más de $500,000 |
| 106 | label | Prefiero no decirlo |
| 115 | label | ¿Tienes sitio web hoy? |
| 119 | label | No tengo |
| 120 | label | Solo redes sociales |
| 121 | label | Tengo uno, pero está desactualizado |
| 122 | label | Sí, y funciona bien |
| 129 | label | ¿Por dónde te llegan los clientes? |
| 133 | label | Recomendación de boca en boca |
| 134 | label | Redes sociales |
| 135 | label | WhatsApp directo |
| 136 | label | Búsquedas en Google |
| 137 | label | Pasan por el local |
| 138 | label | Publicidad pagada |
| 145 | label | Cuando alguien se interesa, ¿cómo sigue el proceso? |
| 149 | label | Le contesto yo cada mensaje, desde cero |
| 150 | label | Contesto y armo la cotización a mano |
| 151 | label | Algo está automatizado, el resto no |
| 152 | label | El cliente puede avanzar solo |
| 161 | label | ¿Qué haces a mano hoy? |
| 162 | why | Aquí es donde suele estar el tiempo que se recupera. |
| 166 | label | Agendar citas o reservas |
| 167 | label | Registrar cobros y ventas |
| 168 | label | Llevar inventario |
| 169 | label | Anotar datos de clientes |
| 170 | label | Recordar vencimientos o seguimientos |
| 171 | label | Armar reportes o cortes |
| 172 | label | Casi todo ya está sistematizado |
| 179 | label | ¿Con qué llevas la información del negocio? |
| 183 | label | Papel, libreta o memoria |
| 184 | label | Excel o Google Sheets |
| 185 | label | Varias apps que no se hablan entre sí |
| 186 | label | Un sistema que ya integra casi todo |
| 195 | label | ¿Qué te preguntan tus clientes una y otra vez? |
| 199 | label | Precios o cotizaciones |
| 200 | label | Si hay lugar o cupo |
| 201 | label | Cómo va su pedido o su cuenta |
| 202 | label | Qué tienen o qué servicios dan |
| 203 | label | Horarios y ubicación |
| 204 | label | Casi no preguntan, ya está claro |
| 213 | label | Si pudieras resolver una sola cosa este año, ¿cuál sería? |
| 217 | label | Que me encuentren y me compren más |
| 218 | label | Dejar de hacer tanto a mano |
| 219 | label | Que mis clientes resuelvan solos |
| 220 | label | Tener el negocio ordenado y medido |
| 221 | label | Poder crecer sin que se caiga todo |
| 228 | label | ¿Para cuándo te gustaría tenerlo funcionando? |
| 232 | label | Lo antes posible |
| 233 | label | En los próximos meses |
| 234 | label | Estoy explorando, sin prisa |

#### Textos fijos de la interfaz del Motor (`app/analisis/MotorClient.tsx`: botones, resultado, formulario de contacto)

Se extraen del código con un filtro: líneas de texto JSX y atributos `aria-label`/`placeholder`. El resultado del diagnóstico se arma en `lib/motor/diagnose.ts`.

| Línea | Texto |
|---|---|
| 66 | q: Question |
| 67 | value: string \| string[] \| undefined |
| 206 | step: STEPS.length, |
| 207 | category: d.recomendacion.category, |
| 210 | offer: d.recomendacion.offer ?? "ninguna", |
| 241 | method: "POST", |
| 245 | diagnosis: diagnosis |
| 247 | ref: diagnosis.ref, |
| 248 | prioridad: diagnosis.prioridad.id, |
| 249 | categoria: diagnosis.recomendacion.category, |
| 252 | oferta: diagnosis.recomendacion.offer ?? null, |
| 253 | producto: diagnosis.recomendacion.product ?? null, |
| 254 | titular: diagnosis.headline, |
| 263 | category: diagnosis?.recomendacion.category, |
| 264 | offer: diagnosis?.recomendacion.offer ?? "ninguna", |
| 299 | Te contactamos para revisar el diagnóstico. Nada más — no te vamos |
| 300 | a suscribir a nada. |
| 345 | horario en este flujo. Lo que ocurre de verdad es que el |
| 352 | aviso de privacidad |
| 365 | quieres adelantarte. |
| 377 | Mandarlo por WhatsApp |
| 388 | Volver a empezar |
| 437 | El diagnóstico es gratis y no pedimos tus datos para verlo. |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | Diagnóstico digital gratis para tu negocio — users.mx | `app/analisis/layout.tsx:11` |
| description | Responde 12 preguntas sobre tu negocio y recibe un diagnóstico con las prioridades reales, por dónde conviene empezar y qué puede esperar. Sin registro y sin costo. | `app/analisis/layout.tsx:13` |
| og:title | Diagnóstico digital gratis para tu negocio — users.mx | `app/analisis/layout.tsx:11` |
| og:description | 12 preguntas y un diagnóstico con prioridades y siguiente paso. Sin registro para verlo. | `app/analisis/layout.tsx:19` |
| og:image | /opengraph-image | `app/opengraph-image.tsx` |
| canonical | /analisis | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| ← users.mx | `/` | No | div | 200 |  |

## 16. `/centro-de-atencion`

Archivo de la página: `app/centro-de-atencion/page.tsx`, `components/support/SupportChat.tsx`, `lib/knowledge-base.ts` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### ¿En qué podemos ayudarte?

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Ruta de navegación | `app/centro-de-atencion/page.tsx:71 (+11)` |
| 2 | Enlace | Inicio | `app/centro-de-atencion/page.tsx:40 (+24)` |
| 3 | Texto | Centro de Atención | `app/centro-de-atencion/page.tsx:11 (+20)` |
| 4 | H1 | ¿En qué podemos ayudarte? | `app/centro-de-atencion/page.tsx:87 (+1)` |
| 5 | Párrafo | Escribe lo que necesitas y el Centro te orienta con la información de nuestra Central de Ayuda. Cuando la solicitud requiere criterio, acceso o cotización, la pasamos a una persona del equipo. | `app/centro-de-atencion/page.tsx:90` |

#### Conversación con el Centro de Atención

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | section: Conversación con el Centro de Atención | `app/centro-de-atencion/page.tsx:98 (+1)` |
| 2 | Párrafo | CENTRO DISPONIBLE · ESPECIALISTA FUERA DE HORARIO | `components/support/SupportChat.tsx:215` |
| 3 | Párrafo | Empieza por lo más común o escribe tu consulta. El Centro te orienta de inmediato y, cuando haga falta, te conecta con nuestro equipo. | `components/support/SupportChat.tsx:240` |
| 4 | Elemento de lista | Algo dejó de funcionar | `components/support/SupportChat.tsx:39 (+1)` |
| 5 | Elemento de lista | Necesito cambiar un texto | `components/support/SupportChat.tsx:44 (+1)` |
| 6 | Elemento de lista | Quiero agregar una función | `components/support/SupportChat.tsx:49` |
| 7 | Elemento de lista | Perdí un acceso | `components/support/SupportChat.tsx:52 (+1)` |
| 8 | Elemento de lista | Cómo van mis avances | `components/support/SupportChat.tsx:53` |
| 9 | Elemento de lista | Quiero hablar con alguien | `components/support/SupportChat.tsx:56` |
| 10 | Etiqueta *(solo lector de pantalla)* | Escribe tu consulta | `components/support/SupportChat.tsx:240` |
| 11 | Placeholder | Escribe tu consulta… | `components/support/SupportChat.tsx:372` |
| 12 | Botón | Enviar | `components/support/SupportChat.tsx:383 (+4)` |
| 13 | Párrafo | No compartas contraseñas ni información sensible. | `components/support/SupportChat.tsx:388` |
| 14 | Párrafo | La conversación se guarda solo en este navegador y se borra al cerrar la pestaña. No la almacenamos en ningún servidor. | `app/centro-de-atencion/page.tsx:109` |
| 15 | H2 | CÓMO FUNCIONA LA ATENCIÓN | `app/centro-de-atencion/page.tsx:118` |
| 16 | Término | Centro automatizado | `app/centro-de-atencion/page.tsx:123 (+3)` |
| 17 | Definición | Disponible a cualquier hora. Responde con la información publicada en nuestra Central de Ayuda. Si no tiene una respuesta confiable, lo dice y escala. | `app/centro-de-atencion/page.tsx:126` |
| 18 | Término | Especialista USERS | `app/centro-de-atencion/page.tsx:133 (+1)` |
| 19 | Definición | Atiende lunes a sábado de 09:00 a 16:00 h, hora del centro de México. Fuera de ese horario tu solicitud queda registrada y se responde al siguiente día hábil. | `app/centro-de-atencion/page.tsx:137 (+2)` |
| 20 | H2 | OTROS CANALES | `app/centro-de-atencion/page.tsx:147` |
| 21 | Elemento de lista | WhatsApp → | `app/centro-de-atencion/page.tsx:8 (+44)` |
| 22 | Elemento de lista | hola@users.mx → | `lib/site-config.ts:220` |
| 23 | H2 | CENTRAL DE AYUDA | `app/centro-de-atencion/page.tsx:91 (+10)` |
| 24 | Párrafo | 51 respuestas documentadas. Es la misma fuente que usa el Centro. | `app/centro-de-atencion/page.tsx:178` |
| 25 | Elemento de lista | Empezar un proyecto | `lib/knowledge-base.ts:68 (+1)` |
| 26 | Elemento de lista | Durante el proyecto | `lib/knowledge-base.ts:73` |
| 27 | Elemento de lista | Después de publicar | `app/centro-de-atencion/page.tsx:14 (+7)` |
| 28 | Elemento de lista | Productos USERS | `lib/knowledge-base.ts:83 (+3)` |
| 29 | Elemento de lista | Soporte y ajustes | `lib/knowledge-base.ts:88 (+1)` |
| 30 | H2 | ¿TODAVÍA NO ERES CLIENTE? | `app/centro-de-atencion/page.tsx:197` |
| 31 | Párrafo | Si lo que buscas es cotizar un proyecto, el Motor de Análisis te da un diagnóstico antes de hablar con nosotros. | `app/centro-de-atencion/page.tsx:200` |
| 32 | Enlace | Analizar mi proyecto → | `app/centro-de-atencion/page.tsx:207` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | Centro de Atención — USERS | `app/centro-de-atencion/page.tsx:11 (+20)` |
| description | Resuelve dudas sobre tu sitio, sistema o proyecto con USERS. Atención automatizada disponible siempre y escalamiento a un especialista dentro del horario de atención. | `app/centro-de-atencion/page.tsx:21` |
| og:title | Centro de Atención — USERS | `app/centro-de-atencion/page.tsx:11 (+20)` |
| og:description | Atención para tu sitio y tus proyectos: dudas, ajustes, incidentes y escalamiento a un especialista. | `app/centro-de-atencion/page.tsx:27` |
| og:image | /opengraph-image | `app/opengraph-image.tsx` |
| canonical | /centro-de-atencion | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx · BreadcrumbList | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Inicio | `/` | No | ¿En qué podemos ayudarte? | 200 |  |
| WhatsApp → | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, necesito ayuda con un proyecto que USERS desarrolló.» | Sí | Conversación con el Centro de Atención | externo |  |
| hola@users.mx → | `mailto:hola@users.mx` | No | Conversación con el Centro de Atención | mailto |  |
| Empezar un proyecto | `/ayuda#empezar` | No | Conversación con el Centro de Atención | 200 |  |
| Durante el proyecto | `/ayuda#durante` | No | Conversación con el Centro de Atención | 200 |  |
| Después de publicar | `/ayuda#despues` | No | Conversación con el Centro de Atención | 200 |  |
| Productos USERS | `/ayuda#productos` | No | Conversación con el Centro de Atención | 200 | ℹ Lleva a la categoría «Productos USERS» (ACTIIVA) de la Central; va con la decisión sobre /productos. |
| Soporte y ajustes | `/ayuda#ajustes` | No | Conversación con el Centro de Atención | 200 |  |
| Analizar mi proyecto → | `/analisis` | No | Conversación con el Centro de Atención | 200 |  |

### Formularios

**Formulario** en «Conversación con el Centro de Atención» · envío: (JS, sin action) · botones: Enviar (submit)

| Campo | Tipo | Etiqueta | Obligatorio | Validación visible | Placeholder |
|---|---|---|---|---|---|
| _R_1cqnpflb_ | text | Escribe tu consulta | No | — | Escribe tu consulta… |

## 17. `/blog`

Archivo de la página: `app/blog/page.tsx` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### Notas sobre negocio digital

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Ruta de navegación | `app/blog/page.tsx:52 (+11)` |
| 2 | Enlace | Inicio | `app/blog/page.tsx:29 (+24)` |
| 3 | Texto | Blog | `app/blog/page.tsx:5 (+9)` |
| 4 | H1 | Notas sobre negocio digital | `app/blog/page.tsx:9` |
| 5 | Párrafo | Cómo decidir qué construir, cuándo conviene y cuándo no. Escrito desde lo que vemos trabajando con negocios reales. | `app/blog/page.tsx:64` |

#### Artículos

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | section: Artículos | `app/blog/page.tsx:71 (+1)` |
| 2 | Elemento de lista | NEGOCIO · 22 DE JULIO DE 2026 · 2 MIN DE LECTURA De un gimnasio en Ecatepec al desarrollo de ACTIIVA ACTIIVA no salió de una investigación de mercado. Salió de trabajar con negocios fitness reales y ver el mismo problema repetirse. Esto es lo que encontramos y en qué punto está hoy el producto. Leer → | `lib/blog.ts:104` |
| 3 | Elemento de lista | WEB · 8 DE JULIO DE 2026 · 3 MIN DE LECTURA Por qué tu negocio necesita más que un sitio web bonito Un sitio que se ve bien pero no convierte es como una tienda bien decorada con la puerta cerrada. El problema no suele ser el diseño: es la decisión de negocio detrás de él. Leer → | `lib/blog.ts:45` |
| 4 | Elemento de lista | OPERACIÓN · 17 DE JUNIO DE 2026 · 3 MIN DE LECTURA El costo real de no tener un sistema de gestión No tener un sistema tiene un costo que rara vez se contabiliza: tiempo, errores y clientes que se van sin decir por qué. Aquí va una forma de estimarlo con tus propios números. Leer → | `lib/blog.ts:149` |
| 5 | Elemento de lista | NEGOCIO · 3 DE JUNIO DE 2026 · 2 MIN DE LECTURA Diseño y desarrollo por separado: por qué suele salir más caro Contratar al diseñador y al desarrollador por separado parece la opción económica. Con frecuencia termina costando más. Aquí está por qué, y qué preguntar antes de contratar. Leer → | `lib/blog.ts:202` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | Blog — notas sobre negocio digital y software \| USERS | `app/blog/page.tsx:5 (+9)` |
| description | Cómo evaluar si necesitas un sitio, un sistema o ninguno de los dos. Notas del equipo de USERS sobre desarrollo web, software a medida y operación de PyMEs. | `app/blog/page.tsx:11` |
| og:title | Blog — notas sobre negocio digital y software \| USERS | `app/blog/page.tsx:5 (+9)` |
| og:description | Notas del equipo de USERS sobre desarrollo web, software a medida y operación de negocios. | `app/blog/page.tsx:17` |
| og:image | /opengraph-image | `app/opengraph-image.tsx` |
| canonical | /blog | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx · BreadcrumbList | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Inicio | `/` | No | Notas sobre negocio digital | 200 |  |
| NEGOCIO · 22 DE JULIO DE 2026 · 2 MIN DE LECTURA De un gimnasio en Ecatepec al desarrollo de ACTIIVA ACTIIVA no salió de una investigación de mercado. Salió de trabajar con negocios fitness reales y ver el mismo problema repetirse. Esto es lo que encontramos y en qué punto está hoy el producto. Leer → | `/blog/de-un-gimnasio-en-ecatepec-al-desarrollo-de-actiiva` | No | Artículos | 200 |  |
| WEB · 8 DE JULIO DE 2026 · 3 MIN DE LECTURA Por qué tu negocio necesita más que un sitio web bonito Un sitio que se ve bien pero no convierte es como una tienda bien decorada con la puerta cerrada. El problema no suele ser el diseño: es la decisión de negocio detrás de él. Leer → | `/blog/por-que-tu-negocio-necesita-mas-que-un-sitio-web-bonito` | No | Artículos | 200 |  |
| OPERACIÓN · 17 DE JUNIO DE 2026 · 3 MIN DE LECTURA El costo real de no tener un sistema de gestión No tener un sistema tiene un costo que rara vez se contabiliza: tiempo, errores y clientes que se van sin decir por qué. Aquí va una forma de estimarlo con tus propios números. Leer → | `/blog/el-costo-real-de-no-tener-un-sistema-de-gestion-para-tu-negocio` | No | Artículos | 200 |  |
| NEGOCIO · 3 DE JUNIO DE 2026 · 2 MIN DE LECTURA Diseño y desarrollo por separado: por qué suele salir más caro Contratar al diseñador y al desarrollador por separado parece la opción económica. Con frecuencia termina costando más. Aquí está por qué, y qué preguntar antes de contratar. Leer → | `/blog/diseno-vs-desarrollo-por-que-separarlos-es-el-error-mas-caro` | No | Artículos | 200 |  |

## 18. `/blog/por-que-tu-negocio-necesita-mas-que-un-sitio-web-bonito`

Archivo de la página: `app/blog/[slug]/page.tsx`, `lib/blog.ts` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### Por qué tu negocio necesita más que un sitio web bonito

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Ruta de navegación | `app/blog/[slug]/page.tsx:121 (+11)` |
| 2 | Enlace | Inicio | `app/blog/[slug]/page.tsx:87 (+24)` |
| 3 | Enlace | Blog | `app/blog/[slug]/page.tsx:8 (+9)` |
| 4 | Párrafo | WEB · 8 DE JULIO DE 2026 · 3 MIN DE LECTURA · EQUIPO USERS | `app/blog/[slug]/page.tsx:136 (+1)` |
| 5 | H1 | Por qué tu negocio necesita más que un sitio web bonito | `lib/blog.ts:45` |
| 6 | Párrafo | Un sitio que se ve bien pero no convierte es como una tienda bien decorada con la puerta cerrada. El problema no suele ser el diseño: es la decisión de negocio detrás de él. | `lib/blog.ts:52` |
| 7 | Imagen | alt vacío (decorativa) · `/imgs/blog/thumb-1.webp` | `lib/blog.ts:50` |
| 8 | H2 | El error más común | `lib/blog.ts:57` |
| 9 | Párrafo | Cada semana hablamos con dueños de negocio que tienen sitios modernos, bien fotografiados, con paleta consistente y hasta animaciones — y que no generan ni un solo cliente nuevo al mes. La queja es siempre parecida: "invertí en el sitio, pero no me sirve de nada". | `lib/blog.ts:58` |
| 10 | Párrafo | Casi nunca es culpa del diseño. El problema es que el sitio se construyó para verse bien en el portafolio de quien lo hizo, no para funcionar dentro de un negocio. | `lib/blog.ts:60` |
| 11 | Párrafo | Un sitio web es una herramienta de ventas. Como cualquier herramienta, si no defines para qué la vas a usar antes de pedirla, terminas con algo que no resuelve nada. | `lib/blog.ts:62` |
| 12 | H2 | Las tres preguntas de los primeros segundos | `lib/blog.ts:65` |
| 13 | Párrafo | Antes de hablar de colores o tipografías, un buen sitio tiene que responder tres cosas casi de inmediato: | `lib/blog.ts:66` |
| 14 | Párrafo | ¿Qué ofrece este negocio? ¿Es para mí? ¿Qué hago ahora? | `lib/blog.ts:68` |
| 15 | Párrafo | Si tu visitante no puede responderlas sin leer varios párrafos, ya perdiste su atención. Y como la mayoría de la gente va a llegar desde un teléfono, tienes todavía menos margen: menos pantalla, más prisa y a veces peor conexión. | `lib/blog.ts:70` |
| 16 | Párrafo | Además de eso, el sitio tiene trabajo que hacer: capturar contacto, abrir conversaciones, mostrar trabajo real, responder objeciones frecuentes y ser encontrable cuando alguien te busque. | `lib/blog.ts:72` |
| 17 | H2 | Diseño y estrategia no son lo mismo | `lib/blog.ts:75` |
| 18 | Párrafo | El diseño responde a "¿cómo se ve?". La estrategia responde a "¿para qué sirve y cómo se va a usar?". Separarlas es caro. | `lib/blog.ts:76` |
| 19 | Párrafo | Si contratas diseño sin estrategia, obtienes algo bonito. Si contratas desarrollo sin diseño, obtienes algo funcional pero poco convincente. Cuando hay una decisión de negocio detrás de ambos, obtienes algo que trabaja mientras tú atiendes otras cosas. | `lib/blog.ts:78` |
| 20 | Párrafo | Esa decisión incluye saber a qué cliente quieres atraer, qué le preocupa, qué palabras usa para buscarte y qué lo hace dudar antes de escribirte. | `lib/blog.ts:80` |
| 21 | H2 | Cómo lo abordamos | `lib/blog.ts:83` |
| 22 | Párrafo | Antes de diseñar una pantalla, dedicamos tiempo a entender el negocio. No con formularios genéricos, sino con preguntas concretas: quién es tu cliente ideal, cuántos clientes al mes necesitas para que el proyecto se pague, qué te preguntan siempre antes de contratarte. | `lib/blog.ts:84` |
| 23 | Párrafo | Con eso definimos la estructura: qué va en cada sección, qué mensaje lleva cada botón, cómo se mueve alguien desde que llega hasta que te contacta. El diseño visual viene después y refuerza esa estructura. | `lib/blog.ts:86` |
| 24 | Párrafo | En Las Frescas, por ejemplo, la conclusión no fue "hace falta un sitio más bonito", sino que el cuello de botella estaba en cotizar a mano. El sitio terminó incluyendo un cotizador. | `lib/blog.ts:88` |
| 25 | H2 | Cómo saber si el tuyo necesita más que un rediseño | `lib/blog.ts:91` |
| 26 | Párrafo | Hazte estas preguntas: ¿sabes cuántas personas visitan tu sitio al mes? ¿Cuántas de ellas te contactan? ¿Cuántas terminan comprando? | `lib/blog.ts:92` |
| 27 | Párrafo | Si no tienes esos números, el problema probablemente no es el diseño: es que el sitio nunca se construyó con métricas de negocio en mente. Y no puedes mejorar lo que no estás midiendo. | `lib/blog.ts:94` |
| 28 | Párrafo | Si ya los tienes y la proporción de visitantes que te contactan te parece baja, ahí hay trabajo por hacer — pero conviene revisar primero qué tráfico estás recibiendo, porque no todo visitante es un cliente potencial. | `lib/blog.ts:96` |
| 29 | H2 | RELACIONADO | `app/blog/[slug]/page.tsx:185 (+1)` |
| 30 | Elemento de lista | Desarrollo web Sitios, landing pages, catálogos y tiendas en línea que además resuelven algo concreto y se administran desde tu panel. → | `lib/solutions.ts:71` |
| 31 | Elemento de lista | Caso Greek Gym Sitio público + experiencia del socio + sistema administrativo → | `lib/projects.ts:63` |
| 32 | Elemento de lista | Caso Las Frescas Sitio web + cotizador digital → | `lib/projects.ts:209 (+1)` |
| 33 | Párrafo | SIGUIENTE PASO | `app/blog/[slug]/page.tsx:241 (+3)` |
| 34 | Párrafo | Si lo que leíste se parece a tu situación, el análisis te dice qué necesitas y cuánto costaría — o puedes ir directo a desarrollo web. | `app/blog/[slug]/page.tsx:245` |
| 35 | Enlace | Analizar mi negocio → | `app/blog/[slug]/page.tsx:253 (+10)` |
| 36 | Enlace | Ver desarrollo web | `lib/knowledge-base.ts:360` |

#### Otros artículos

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Otros artículos | `app/blog/[slug]/page.tsx:269` |
| 2 | Párrafo | SEGUIR LEYENDO | `app/blog/[slug]/page.tsx:273` |
| 3 | Elemento de lista | NEGOCIO De un gimnasio en Ecatepec al desarrollo de ACTIIVA → | `lib/blog.ts:104` |
| 4 | Elemento de lista | OPERACIÓN El costo real de no tener un sistema de gestión → | `lib/blog.ts:149` |
| 5 | Enlace | Ver todos los artículos → | `app/blog/[slug]/page.tsx:299` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | Por qué tu negocio necesita más que un sitio web bonito \| USERS | `lib/blog.ts:45` |
| description | Un sitio que se ve bien pero no convierte es como una tienda bien decorada con la puerta cerrada. El problema no suele ser el diseño: es la decisión de negocio detrás de él. | `lib/blog.ts:52` |
| og:title | Por qué tu negocio necesita más que un sitio web bonito | `lib/blog.ts:45` |
| og:description | Un sitio que se ve bien pero no convierte es como una tienda bien decorada con la puerta cerrada. El problema no suele ser el diseño: es la decisión de negocio detrás de él. | `lib/blog.ts:52` |
| og:image | /imgs/blog/thumb-1.webp | `lib/site-config.ts` (defaultOgImage) o la página |
| canonical | /blog/por-que-tu-negocio-necesita-mas-que-un-sitio-web-bonito | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx · BlogPosting: Por qué tu negocio necesita más que un sitio web bonito · BreadcrumbList | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Inicio | `/` | No | Por qué tu negocio necesita más que un sitio web bonito | 200 |  |
| Blog | `/blog` | No | Por qué tu negocio necesita más que un sitio web bonito | 200 |  |
| Desarrollo web Sitios, landing pages, catálogos y tiendas en línea que además resuelven algo concreto y se administran desde tu panel. → | `/soluciones/desarrollo-web` | No | Por qué tu negocio necesita más que un sitio web bonito | 200 |  |
| Caso Greek Gym Sitio público + experiencia del socio + sistema administrativo → | `/proyectos/greek-gym` | No | Por qué tu negocio necesita más que un sitio web bonito | 200 |  |
| Caso Las Frescas Sitio web + cotizador digital → | `/proyectos/las-frescas` | No | Por qué tu negocio necesita más que un sitio web bonito | 200 |  |
| Analizar mi negocio → | `/analisis` | No | Por qué tu negocio necesita más que un sitio web bonito | 200 |  |
| Ver desarrollo web | `/soluciones/desarrollo-web` | No | Por qué tu negocio necesita más que un sitio web bonito | 200 |  |
| NEGOCIO De un gimnasio en Ecatepec al desarrollo de ACTIIVA → | `/blog/de-un-gimnasio-en-ecatepec-al-desarrollo-de-actiiva` | No | Otros artículos | 200 |  |
| OPERACIÓN El costo real de no tener un sistema de gestión → | `/blog/el-costo-real-de-no-tener-un-sistema-de-gestion-para-tu-negocio` | No | Otros artículos | 200 |  |
| Ver todos los artículos → | `/blog` | No | Otros artículos | 200 |  |

## 19. `/blog/de-un-gimnasio-en-ecatepec-al-desarrollo-de-actiiva`

Archivo de la página: `app/blog/[slug]/page.tsx`, `lib/blog.ts` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### De un gimnasio en Ecatepec al desarrollo de ACTIIVA

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Ruta de navegación | `app/blog/[slug]/page.tsx:121 (+11)` |
| 2 | Enlace | Inicio | `app/blog/[slug]/page.tsx:87 (+24)` |
| 3 | Enlace | Blog | `app/blog/[slug]/page.tsx:8 (+9)` |
| 4 | Párrafo | NEGOCIO · 22 DE JULIO DE 2026 · 2 MIN DE LECTURA · EQUIPO USERS | `app/blog/[slug]/page.tsx:136 (+1)` |
| 5 | H1 | De un gimnasio en Ecatepec al desarrollo de ACTIIVA | `lib/blog.ts:104` |
| 6 | Párrafo | ACTIIVA no salió de una investigación de mercado. Salió de trabajar con negocios fitness reales y ver el mismo problema repetirse. Esto es lo que encontramos y en qué punto está hoy el producto. | `lib/blog.ts:111` |
| 7 | Imagen | alt vacío (decorativa) · `/imgs/blog/thumb-2.webp` | `lib/blog.ts:109` |
| 8 | H2 | El punto de partida | `lib/blog.ts:116 (+1)` |
| 9 | Párrafo | En México hay miles de gimnasios boutique, estudios de yoga, boxes de CrossFit y estudios de pilates. La mayoría los opera una o dos personas que además entrenan, venden, cobran, coordinan y responden mensajes. | `lib/blog.ts:117` |
| 10 | Párrafo | Las opciones de software solían ser dos: producto extranjero caro y complejo, o nada. Muchos dueños terminan en un punto medio incómodo: WhatsApp para agendar, transferencias para cobrar, hojas de cálculo para la asistencia y bastante energía gastada en tareas administrativas. | `lib/blog.ts:119` |
| 11 | Párrafo | Uno de nuestros primeros acercamientos serios al segmento fue Hot Legs Cardio, un estudio fitness en Ecatepec, Estado de México. Ahí vimos de cerca cómo se va la jornada: cobrar, recordar vencimientos y saber quién había asistido. Ese trabajo fue el punto de partida para entender qué necesita de verdad un negocio fitness. | `lib/blog.ts:121` |
| 12 | H2 | Qué encontramos al preguntar | `lib/blog.ts:124` |
| 13 | Párrafo | Antes de escribir código pasamos tiempo hablando con dueños de gimnasio. No les preguntamos qué funciones querían en un software — esa pregunta casi siempre devuelve una lista de deseos. Les preguntamos qué hacían el lunes por la mañana, qué les quitaba el sueño y qué pasaba cuando un alumno dejaba de pagar. | `lib/blog.ts:125` |
| 14 | Párrafo | Las respuestas fueron consistentes. El problema principal no era la tecnología: era el tiempo. Tiempo para cobrar, para recordar que una mensualidad venció, para saber quién vino esta semana y quién lleva días sin aparecer. | `lib/blog.ts:127` |
| 15 | H2 | Lo que sí construimos y entregamos | `lib/blog.ts:130` |
| 16 | Párrafo | Lo aprendido con Hot Legs Cardio se sumó después al trabajo con otros negocios del giro. El caso que podemos mostrar completo es Greek Gym, un gimnasio con dos sucursales en Puebla: sitio público, reservas por WhatsApp y un sistema administrativo con tres perfiles de acceso —Super Administrador, Administrador y Cajero—, punto de venta, catálogo, inventario y corte de caja. | `lib/blog.ts:131` |
| 17 | Párrafo | Ahí quedó claro qué se repite entre negocios del mismo giro: el control de membresías, el cobro, la asistencia y la necesidad de que cada puesto vea solo lo que le corresponde. | `lib/blog.ts:133` |
| 18 | H2 | En qué punto está ACTIIVA | `lib/blog.ts:136` |
| 19 | Párrafo | ACTIIVA es el intento de empaquetar ese aprendizaje en un producto propio para negocios fitness, en lugar de reconstruirlo desde cero con cada cliente. | `lib/blog.ts:137` |
| 20 | Párrafo | Hoy está en desarrollo. No está disponible al público, no tiene precio publicado y no vamos a describir funciones que todavía no puedas usar. Cuando esté lista aparecerá en nuestra página de productos con lo que realmente incluya. | `lib/blog.ts:139` |
| 21 | Párrafo | Mientras tanto, si tienes un gimnasio o estudio y necesitas resolver algo ya, el camino es el mismo que siguió Greek Gym: desarrollo a la medida de cómo opera tu negocio. | `lib/blog.ts:141` |
| 22 | H2 | RELACIONADO | `app/blog/[slug]/page.tsx:185 (+1)` |
| 23 | Elemento de lista | App a medida Aplicaciones web con cuentas, roles y flujos propios, construidas alrededor de cómo trabaja tu negocio. → | `lib/solutions.ts:91 (+1)` |
| 24 | Elemento de lista | Caso Greek Gym Sitio público + experiencia del socio + sistema administrativo → | `lib/projects.ts:63` |
| 25 | Párrafo | SIGUIENTE PASO | `app/blog/[slug]/page.tsx:241 (+3)` |
| 26 | Párrafo | Si lo que leíste se parece a tu situación, el análisis te dice qué necesitas y cuánto costaría — o puedes ir directo a app a medida. | `app/blog/[slug]/page.tsx:245` |
| 27 | Enlace | Analizar mi negocio → | `app/blog/[slug]/page.tsx:253 (+10)` |
| 28 | Enlace | Ver app a medida | `lib/site-config.ts:132 (+9)` |

#### Otros artículos

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Otros artículos | `app/blog/[slug]/page.tsx:269` |
| 2 | Párrafo | SEGUIR LEYENDO | `app/blog/[slug]/page.tsx:273` |
| 3 | Elemento de lista | WEB Por qué tu negocio necesita más que un sitio web bonito → | `lib/blog.ts:45` |
| 4 | Elemento de lista | OPERACIÓN El costo real de no tener un sistema de gestión → | `lib/blog.ts:149` |
| 5 | Enlace | Ver todos los artículos → | `app/blog/[slug]/page.tsx:299` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | De un gimnasio en Ecatepec al desarrollo de ACTIIVA \| USERS | `lib/blog.ts:104` |
| description | ACTIIVA no salió de una investigación de mercado. Salió de trabajar con negocios fitness reales y ver el mismo problema repetirse. Esto es lo que encontramos y en qué punto está hoy el producto. | `lib/blog.ts:111` |
| og:title | De un gimnasio en Ecatepec al desarrollo de ACTIIVA | `lib/blog.ts:104` |
| og:description | ACTIIVA no salió de una investigación de mercado. Salió de trabajar con negocios fitness reales y ver el mismo problema repetirse. Esto es lo que encontramos y en qué punto está hoy el producto. | `lib/blog.ts:111` |
| og:image | /imgs/blog/thumb-2.webp | `lib/site-config.ts` (defaultOgImage) o la página |
| canonical | /blog/de-un-gimnasio-en-ecatepec-al-desarrollo-de-actiiva | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx · BlogPosting: De un gimnasio en Ecatepec al desarrollo de ACTIIVA · BreadcrumbList | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Inicio | `/` | No | De un gimnasio en Ecatepec al desarrollo de ACTIIVA | 200 |  |
| Blog | `/blog` | No | De un gimnasio en Ecatepec al desarrollo de ACTIIVA | 200 |  |
| App a medida Aplicaciones web con cuentas, roles y flujos propios, construidas alrededor de cómo trabaja tu negocio. → | `/soluciones/software-a-medida` | No | De un gimnasio en Ecatepec al desarrollo de ACTIIVA | 200 |  |
| Caso Greek Gym Sitio público + experiencia del socio + sistema administrativo → | `/proyectos/greek-gym` | No | De un gimnasio en Ecatepec al desarrollo de ACTIIVA | 200 |  |
| Analizar mi negocio → | `/analisis` | No | De un gimnasio en Ecatepec al desarrollo de ACTIIVA | 200 |  |
| Ver app a medida | `/soluciones/software-a-medida` | No | De un gimnasio en Ecatepec al desarrollo de ACTIIVA | 200 |  |
| WEB Por qué tu negocio necesita más que un sitio web bonito → | `/blog/por-que-tu-negocio-necesita-mas-que-un-sitio-web-bonito` | No | Otros artículos | 200 |  |
| OPERACIÓN El costo real de no tener un sistema de gestión → | `/blog/el-costo-real-de-no-tener-un-sistema-de-gestion-para-tu-negocio` | No | Otros artículos | 200 |  |
| Ver todos los artículos → | `/blog` | No | Otros artículos | 200 |  |

## 20. `/blog/el-costo-real-de-no-tener-un-sistema-de-gestion-para-tu-negocio`

Archivo de la página: `app/blog/[slug]/page.tsx`, `lib/blog.ts` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### El costo real de no tener un sistema de gestión

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Ruta de navegación | `app/blog/[slug]/page.tsx:121 (+11)` |
| 2 | Enlace | Inicio | `app/blog/[slug]/page.tsx:87 (+24)` |
| 3 | Enlace | Blog | `app/blog/[slug]/page.tsx:8 (+9)` |
| 4 | Párrafo | OPERACIÓN · 17 DE JUNIO DE 2026 · 3 MIN DE LECTURA · EQUIPO USERS | `app/soluciones/cotizadores-digitales/page.tsx:65 (+2)` |
| 5 | H1 | El costo real de no tener un sistema de gestión | `lib/blog.ts:149` |
| 6 | Párrafo | No tener un sistema tiene un costo que rara vez se contabiliza: tiempo, errores y clientes que se van sin decir por qué. Aquí va una forma de estimarlo con tus propios números. | `lib/blog.ts:156` |
| 7 | Imagen | alt vacío (decorativa) · `/imgs/blog/thumb-3.webp` | `lib/blog.ts:154` |
| 8 | H2 | El costo invisible | `lib/blog.ts:161` |
| 9 | Párrafo | Cuando preguntamos a dueños de negocio cuánto les cuesta no tener un sistema, la respuesta habitual es "no sé". Nadie lleva la cuenta porque el costo está repartido en cientos de fricciones pequeñas: el tiempo que tardas en encontrar una factura, el cliente que no volvió porque no le llegó el recordatorio, la cotización que no enviaste porque no tenías el dato a la mano. | `lib/blog.ts:162` |
| 10 | Párrafo | Cada evento parece menor. La suma, mes con mes, es lo que separa a un negocio que crece de uno que se queda igual. | `lib/blog.ts:164` |
| 11 | H2 | Cómo estimar el costo del tiempo | `lib/blog.ts:167` |
| 12 | Párrafo | En vez de darte un promedio de la industria, te proponemos hacer la cuenta con tus datos. Es más útil y no depende de que confíes en una estadística ajena. | `lib/blog.ts:168` |
| 13 | Párrafo | Anota durante una semana cuánto tiempo dedican tú o tu equipo a tareas administrativas repetitivas: responder las mismas preguntas, dar seguimiento a cobros, actualizar inventario a mano, coordinar agenda por mensaje. | `lib/blog.ts:170` |
| 14 | Párrafo | Después multiplica: horas al día × lo que vale esa hora × días trabajados al mes. Si el resultado te parece alto, ya tienes el número contra el que comparar el costo de un sistema. Si te parece bajo, probablemente todavía no lo necesitas — y eso también es información útil. | `lib/blog.ts:172` |
| 15 | Párrafo | Un ejemplo hipotético, solo para mostrar la aritmética: 3 horas diarias valoradas en $300 MXN, sobre 22 días hábiles, dan alrededor de $19,800 MXN al mes. No es un dato de mercado: es una operación que puedes rehacer con tus cifras reales. | `lib/blog.ts:174` |
| 16 | H2 | El costo del error humano | `lib/blog.ts:177` |
| 17 | Párrafo | Los procesos manuales tienen errores que un sistema evita por construcción: un cobro mal registrado, un pedido con la cantidad equivocada, dos citas en el mismo horario. | `lib/blog.ts:178` |
| 18 | Párrafo | Cada uno tiene un costo directo —un reembolso, una merma, un cliente molesto— y uno indirecto: el tiempo de resolverlo y el desgaste de quien lo resuelve. | `lib/blog.ts:180` |
| 19 | Párrafo | No vamos a darte un porcentaje de reducción de errores, porque depende demasiado del proceso concreto. Lo que sí es estructural: un sistema no se distrae, no se salta un paso y no depende de que alguien recuerde una regla. | `lib/blog.ts:182` |
| 20 | H2 | El costo de los clientes que no reclaman | `lib/blog.ts:185` |
| 21 | Párrafo | Este es el más difícil de ver. Un cliente que tuvo una mala experiencia operativa —no le llegó la confirmación, se le cobró mal, nadie le dio seguimiento— no siempre se queja. Simplemente no vuelve. | `lib/blog.ts:186` |
| 22 | Párrafo | En negocios donde el valor está en la recurrencia, perder un cliente por fricción operativa es especialmente caro, porque además se pierde lo que hubiera comprado después y las recomendaciones que no hizo. | `lib/blog.ts:188` |
| 23 | H2 | Cuándo tiene sentido invertir | `lib/blog.ts:191` |
| 24 | Párrafo | La regla es simple: si el costo mensual de operar sin sistema es mayor que el de tenerlo, el sistema se paga solo. Lo difícil no es la regla, es medir el primer número — y por eso vale la pena hacer el ejercicio de la semana. | `lib/blog.ts:192` |
| 25 | Párrafo | Conviene también revisar si una herramienta que ya existe en el mercado resuelve tu caso. Muchas veces sí, y es la respuesta más barata. El desarrollo a medida tiene sentido cuando tu operación tiene reglas que ninguna herramienta contempla sin adaptaciones incómodas. | `lib/blog.ts:194` |
| 26 | H2 | RELACIONADO | `app/blog/[slug]/page.tsx:185 (+1)` |
| 27 | Elemento de lista | App a medida Aplicaciones web con cuentas, roles y flujos propios, construidas alrededor de cómo trabaja tu negocio. → | `lib/solutions.ts:91 (+1)` |
| 28 | Elemento de lista | Caso Greek Gym Sitio público + experiencia del socio + sistema administrativo → | `lib/projects.ts:63` |
| 29 | Elemento de lista | Caso Llevelín Punto de venta para cajas, autocobro e islas de atención → | `lib/projects.ts:119` |
| 30 | Párrafo | SIGUIENTE PASO | `app/blog/[slug]/page.tsx:241 (+3)` |
| 31 | Párrafo | Si lo que leíste se parece a tu situación, el análisis te dice qué necesitas y cuánto costaría — o puedes ir directo a app a medida. | `app/blog/[slug]/page.tsx:245` |
| 32 | Enlace | Analizar mi negocio → | `app/blog/[slug]/page.tsx:253 (+10)` |
| 33 | Enlace | Ver app a medida | `lib/site-config.ts:132 (+9)` |

#### Otros artículos

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Otros artículos | `app/blog/[slug]/page.tsx:269` |
| 2 | Párrafo | SEGUIR LEYENDO | `app/blog/[slug]/page.tsx:273` |
| 3 | Elemento de lista | NEGOCIO De un gimnasio en Ecatepec al desarrollo de ACTIIVA → | `lib/blog.ts:104` |
| 4 | Elemento de lista | WEB Por qué tu negocio necesita más que un sitio web bonito → | `lib/blog.ts:45` |
| 5 | Enlace | Ver todos los artículos → | `app/blog/[slug]/page.tsx:299` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | El costo real de no tener un sistema de gestión \| USERS | `lib/blog.ts:149` |
| description | No tener un sistema tiene un costo que rara vez se contabiliza: tiempo, errores y clientes que se van sin decir por qué. Aquí va una forma de estimarlo con tus propios números. | `lib/blog.ts:156` |
| og:title | El costo real de no tener un sistema de gestión | `lib/blog.ts:149` |
| og:description | No tener un sistema tiene un costo que rara vez se contabiliza: tiempo, errores y clientes que se van sin decir por qué. Aquí va una forma de estimarlo con tus propios números. | `lib/blog.ts:156` |
| og:image | /imgs/blog/thumb-3.webp | `lib/site-config.ts` (defaultOgImage) o la página |
| canonical | /blog/el-costo-real-de-no-tener-un-sistema-de-gestion-para-tu-negocio | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx · BlogPosting: El costo real de no tener un sistema de gestión · BreadcrumbList | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Inicio | `/` | No | El costo real de no tener un sistema de gestión | 200 |  |
| Blog | `/blog` | No | El costo real de no tener un sistema de gestión | 200 |  |
| App a medida Aplicaciones web con cuentas, roles y flujos propios, construidas alrededor de cómo trabaja tu negocio. → | `/soluciones/software-a-medida` | No | El costo real de no tener un sistema de gestión | 200 |  |
| Caso Greek Gym Sitio público + experiencia del socio + sistema administrativo → | `/proyectos/greek-gym` | No | El costo real de no tener un sistema de gestión | 200 |  |
| Caso Llevelín Punto de venta para cajas, autocobro e islas de atención → | `/proyectos/llevelin` | No | El costo real de no tener un sistema de gestión | 200 |  |
| Analizar mi negocio → | `/analisis` | No | El costo real de no tener un sistema de gestión | 200 |  |
| Ver app a medida | `/soluciones/software-a-medida` | No | El costo real de no tener un sistema de gestión | 200 |  |
| NEGOCIO De un gimnasio en Ecatepec al desarrollo de ACTIIVA → | `/blog/de-un-gimnasio-en-ecatepec-al-desarrollo-de-actiiva` | No | Otros artículos | 200 |  |
| WEB Por qué tu negocio necesita más que un sitio web bonito → | `/blog/por-que-tu-negocio-necesita-mas-que-un-sitio-web-bonito` | No | Otros artículos | 200 |  |
| Ver todos los artículos → | `/blog` | No | Otros artículos | 200 |  |

## 21. `/blog/diseno-vs-desarrollo-por-que-separarlos-es-el-error-mas-caro`

Archivo de la página: `app/blog/[slug]/page.tsx`, `lib/blog.ts` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### Diseño y desarrollo por separado: por qué suele salir más caro

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Ruta de navegación | `app/blog/[slug]/page.tsx:121 (+11)` |
| 2 | Enlace | Inicio | `app/blog/[slug]/page.tsx:87 (+24)` |
| 3 | Enlace | Blog | `app/blog/[slug]/page.tsx:8 (+9)` |
| 4 | Párrafo | NEGOCIO · 3 DE JUNIO DE 2026 · 2 MIN DE LECTURA · EQUIPO USERS | `app/blog/[slug]/page.tsx:136 (+1)` |
| 5 | H1 | Diseño y desarrollo por separado: por qué suele salir más caro | `lib/blog.ts:202` |
| 6 | Párrafo | Contratar al diseñador y al desarrollador por separado parece la opción económica. Con frecuencia termina costando más. Aquí está por qué, y qué preguntar antes de contratar. | `lib/blog.ts:209` |
| 7 | Imagen | alt vacío (decorativa) · `/imgs/blog/thumb-4.webp` | `lib/blog.ts:207` |
| 8 | H2 | Por qué parece lógico separarlos | `lib/blog.ts:213` |
| 9 | Párrafo | La lógica es aparente: contratas a alguien que haga los diseños, los mandas a quien programa, cada uno cobra por su parte y tú supervisas. | `lib/blog.ts:214` |
| 10 | Párrafo | El problema es que supone que diseño y desarrollo son etapas independientes. En la práctica se retroalimentan. Un diseño que no considera las restricciones técnicas es un diseño que no se puede implementar tal cual, o que cuesta bastante más de lo presupuestado cuando se intenta. | `lib/blog.ts:216` |
| 11 | H2 | Qué pasa cuando no se hablan | `lib/blog.ts:219` |
| 12 | Párrafo | El patrón es reconocible: llega un archivo de diseño impecable, quien programa lo abre, identifica varias cosas que no se pueden hacer como están planteadas y empieza a negociar qué se queda y qué cambia. | `lib/blog.ts:220` |
| 13 | Párrafo | Cada negociación cuesta: tiempo de desarrollo, revisiones de diseño y decisiones que el cliente toma sin la información completa. Al final el resultado se parece menos a lo acordado, el presupuesto se estiró y ninguno de los dos responsables tiene toda la culpa — simplemente no compartían el mismo objetivo. | `lib/blog.ts:222` |
| 14 | Párrafo | Quien pagó las dos partes absorbe el costo de esa fricción. | `lib/blog.ts:224` |
| 15 | H2 | El costo de la desincronización | `lib/blog.ts:227` |
| 16 | Párrafo | Cuando ambas partes trabajan por separado y sin un proceso de comunicación formal, cada cambio tarda más: hay que coordinar dos calendarios y dos listas de prioridades antes de mover nada. | `lib/blog.ts:228` |
| 17 | Párrafo | La calidad también sufre. Quien implementa un diseño sin entender su intención toma decisiones que pueden comprometer la experiencia. Y quien diseña sin conocer las limitaciones técnicas produce cosas que se ven bien en la presentación y se sienten mal en el teléfono. | `lib/blog.ts:230` |
| 18 | H2 | Qué cambia con un equipo integrado | `lib/blog.ts:233` |
| 19 | Párrafo | Cuando diseño y desarrollo comparten objetivo desde el inicio, las decisiones son distintas. Quien diseña sabe qué es costoso de implementar y propone alternativas que funcionan. Quien desarrolla conoce la intención detrás de cada elemento e implementa con criterio, no solo con instrucciones. | `lib/blog.ts:234` |
| 20 | Párrafo | Cuando alguien propone un cambio, el impacto en ambas dimensiones se evalúa al mismo tiempo. Menos ida y vuelta, menos malentendidos que aparecen en la entrega. | `lib/blog.ts:236` |
| 21 | H2 | Qué preguntar antes de contratar | `lib/blog.ts:209` |
| 22 | Párrafo | Antes de decidir, pregunta cómo trabajan diseño y desarrollo en conjunto. Si la respuesta es "el diseñador entrega los archivos y el desarrollador los implementa", ya sabes lo que va a pasar. | `lib/blog.ts:240` |
| 23 | Párrafo | Busca que quien diseña participe desde el planteamiento del problema y que quien desarrolla entienda los objetivos de negocio, no solo las especificaciones. | `lib/blog.ts:242` |
| 24 | Párrafo | Y pregunta algo más concreto: qué pasa si a mitad del proyecto descubren que algo no se puede hacer como se diseñó. La respuesta te dice bastante sobre cómo trabajan de verdad. | `lib/blog.ts:244` |
| 25 | H2 | RELACIONADO | `app/blog/[slug]/page.tsx:185 (+1)` |
| 26 | Elemento de lista | Desarrollo web Sitios, landing pages, catálogos y tiendas en línea que además resuelven algo concreto y se administran desde tu panel. → | `lib/solutions.ts:71` |
| 27 | Párrafo | SIGUIENTE PASO | `app/blog/[slug]/page.tsx:241 (+3)` |
| 28 | Párrafo | Si lo que leíste se parece a tu situación, el análisis te dice qué necesitas y cuánto costaría — o puedes ir directo a desarrollo web. | `app/blog/[slug]/page.tsx:245` |
| 29 | Enlace | Analizar mi negocio → | `app/blog/[slug]/page.tsx:253 (+10)` |
| 30 | Enlace | Ver desarrollo web | `lib/knowledge-base.ts:360` |

#### Otros artículos

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Otros artículos | `app/blog/[slug]/page.tsx:269` |
| 2 | Párrafo | SEGUIR LEYENDO | `app/blog/[slug]/page.tsx:273` |
| 3 | Elemento de lista | NEGOCIO De un gimnasio en Ecatepec al desarrollo de ACTIIVA → | `lib/blog.ts:104` |
| 4 | Elemento de lista | WEB Por qué tu negocio necesita más que un sitio web bonito → | `lib/blog.ts:45` |
| 5 | Enlace | Ver todos los artículos → | `app/blog/[slug]/page.tsx:299` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | Diseño y desarrollo por separado: por qué suele salir más caro \| USERS | `lib/blog.ts:202` |
| description | Contratar al diseñador y al desarrollador por separado parece la opción económica. Con frecuencia termina costando más. Aquí está por qué, y qué preguntar antes de contratar. | `lib/blog.ts:209` |
| og:title | Diseño y desarrollo por separado: por qué suele salir más caro | `lib/blog.ts:202` |
| og:description | Contratar al diseñador y al desarrollador por separado parece la opción económica. Con frecuencia termina costando más. Aquí está por qué, y qué preguntar antes de contratar. | `lib/blog.ts:209` |
| og:image | /imgs/blog/thumb-4.webp | `lib/site-config.ts` (defaultOgImage) o la página |
| canonical | /blog/diseno-vs-desarrollo-por-que-separarlos-es-el-error-mas-caro | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx · BlogPosting: Diseño y desarrollo por separado: por qué suele salir más caro · BreadcrumbList | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Inicio | `/` | No | Diseño y desarrollo por separado: por qué suele salir más caro | 200 |  |
| Blog | `/blog` | No | Diseño y desarrollo por separado: por qué suele salir más caro | 200 |  |
| Desarrollo web Sitios, landing pages, catálogos y tiendas en línea que además resuelven algo concreto y se administran desde tu panel. → | `/soluciones/desarrollo-web` | No | Diseño y desarrollo por separado: por qué suele salir más caro | 200 |  |
| Analizar mi negocio → | `/analisis` | No | Diseño y desarrollo por separado: por qué suele salir más caro | 200 |  |
| Ver desarrollo web | `/soluciones/desarrollo-web` | No | Diseño y desarrollo por separado: por qué suele salir más caro | 200 |  |
| NEGOCIO De un gimnasio en Ecatepec al desarrollo de ACTIIVA → | `/blog/de-un-gimnasio-en-ecatepec-al-desarrollo-de-actiiva` | No | Otros artículos | 200 |  |
| WEB Por qué tu negocio necesita más que un sitio web bonito → | `/blog/por-que-tu-negocio-necesita-mas-que-un-sitio-web-bonito` | No | Otros artículos | 200 |  |
| Ver todos los artículos → | `/blog` | No | Otros artículos | 200 |  |

## 22. `/aviso-de-privacidad`

Archivo de la página: `app/aviso-de-privacidad/page.tsx` · HTTP 200

### Texto en pantalla (1440 px, de arriba abajo)

#### Aviso de privacidad

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Ruta de navegación | `app/aviso-de-privacidad/page.tsx:57 (+11)` |
| 2 | Enlace | Inicio | `app/aviso-de-privacidad/page.tsx:59 (+24)` |
| 3 | Texto | Aviso de privacidad | `app/aviso-de-privacidad/page.tsx:9 (+3)` |
| 4 | H1 | Aviso de privacidad | `app/aviso-de-privacidad/page.tsx:9 (+3)` |
| 5 | Párrafo | Última actualización: agosto de 2026 | `app/aviso-de-privacidad/page.tsx:70` |
| 6 | H2 | Quién es responsable de tus datos | `app/aviso-de-privacidad/page.tsx:74` |
| 7 | Párrafo | Hazael Guillermo Munguía Alba, quien opera comercialmente bajo la marca USERS (users.mx). Persona física con actividad empresarial, Régimen Simplificado de Confianza (RESICO). | `app/aviso-de-privacidad/page.tsx:76` |
| 8 | Párrafo | Domicilio: Av. Central Sta. Clara #1, Jardines de Sta. Clara, C.P. 55450, Ecatepec de Morelos, Estado de México, México | `lib/site-config.ts:263` |
| 9 | Párrafo | Para cualquier asunto sobre tus datos personales escribe a privacidad@users.mx. Para temas comerciales, hola@users.mx o el +52 56 1293 4010. | `app/aviso-de-privacidad/page.tsx:84` |
| 10 | H2 | Qué datos recopilamos | `app/aviso-de-privacidad/page.tsx:95` |
| 11 | Párrafo | Motor de Análisis. Si completas el diagnóstico, guardamos lo que escribes sobre tu negocio —nombre, giro, tamaño, necesidades— junto con tu nombre de contacto, correo y WhatsApp. Es la única parte del sitio donde pedimos datos personales, y siempre los das tú. | `app/aviso-de-privacidad/page.tsx:97` |
| 12 | Párrafo | Centro de Atención. La conversación se guarda únicamente en tu navegador y se borra al cerrar la pestaña. No llega a ningún servidor nuestro. Solo cuando decides pasar la consulta al equipo se envía un resumen por WhatsApp, y en ese resumen se eliminan automáticamente contraseñas, tarjetas y claves si las hubieras escrito. | `app/aviso-de-privacidad/page.tsx:104` |
| 13 | Párrafo | Medición. Si lo aceptas, registramos qué páginas se ven y qué botones se usan. Nunca el texto que escribes. | `app/aviso-de-privacidad/page.tsx:112` |
| 14 | Párrafo | Publicidad. Si lo aceptas, Meta y Google pueden saber que visitaste el sitio para mostrarte nuestros anuncios y medir si funcionan. | `app/aviso-de-privacidad/page.tsx:117` |
| 15 | H2 | Para qué los usamos | `app/aviso-de-privacidad/page.tsx:123` |
| 16 | Elemento de lista | Prepararte un diagnóstico de tu negocio y darle seguimiento. | `app/aviso-de-privacidad/page.tsx:125` |
| 17 | Elemento de lista | Contactarte para dar seguimiento a lo que solicitaste. | `app/aviso-de-privacidad/page.tsx:126` |
| 18 | Elemento de lista | Atender dudas y soporte de proyectos que ya publicamos. | `app/aviso-de-privacidad/page.tsx:127` |
| 19 | Elemento de lista | Entender qué partes del sitio son útiles y cuáles no. | `app/aviso-de-privacidad/page.tsx:128` |
| 20 | Elemento de lista | Mostrar anuncios de USERS a quien ya mostró interés. | `app/aviso-de-privacidad/page.tsx:129` |
| 21 | Párrafo | No vendemos tus datos ni los usamos para nada distinto de lo anterior. | `app/aviso-de-privacidad/page.tsx:132` |
| 22 | H2 | Con quién se comparten | `app/aviso-de-privacidad/page.tsx:12` |
| 23 | Párrafo | Servicios que usamos para operar. Tratan datos por instrucción nuestra y para prestarnos su servicio, no para fines propios: | `app/aviso-de-privacidad/page.tsx:140` |
| 24 | Elemento de lista | Vercel — alojamiento e infraestructura del sitio, y medición de rendimiento cuando está activada. | `app/aviso-de-privacidad/page.tsx:145` |
| 25 | Elemento de lista | Supabase — base de datos donde se guardan los diagnósticos del Motor. | `app/aviso-de-privacidad/page.tsx:150` |
| 26 | Elemento de lista | Resend — envío del correo con el que nos llega tu solicitud. | `app/aviso-de-privacidad/page.tsx:154` |
| 27 | Párrafo | Plataformas con reglas propias. Estas deciden por su cuenta cómo usan la información, así que no se cargan si no lo autorizas: | `app/aviso-de-privacidad/page.tsx:161` |
| 28 | Elemento de lista | Google (Analytics y Google Ads) — solo con tu consentimiento de medición o publicidad. Hoy no están activados. | `app/aviso-de-privacidad/page.tsx:166` |
| 29 | Elemento de lista | Meta (Pixel y publicidad) — solo con tu consentimiento de publicidad. Hoy no está activado. | `app/aviso-de-privacidad/page.tsx:171` |
| 30 | Elemento de lista | WhatsApp — cuando tú decides continuar la conversación por ahí. Esa conversación se rige por las condiciones de WhatsApp. | `app/aviso-de-privacidad/page.tsx:176` |
| 31 | Párrafo | Varios de estos servicios procesan información fuera de México. La figura jurídica exacta de cada relación —encargado, responsable independiente o transferencia— está pendiente de confirmarse en revisión legal, y este aviso se actualizará cuando así sea. | `app/aviso-de-privacidad/page.tsx:183` |
| 32 | H2 | Cuánto tiempo los conservamos | `app/aviso-de-privacidad/page.tsx:191` |
| 33 | Párrafo | Si no llegamos a trabajar juntos: conservamos tus datos 12 meses desde la última vez que hubo contacto. Pasado ese plazo se eliminan o se anonimizan, salvo que vuelvas a escribirnos, que iniciemos un proyecto o que exista una obligación legal que nos obligue a conservarlos. | `app/aviso-de-privacidad/page.tsx:193` |
| 34 | Párrafo | Si eres cliente: los datos ligados al proyecto, la facturación y las obligaciones fiscales se conservan durante el tiempo que marque la obligación legal o contractual que aplique a cada caso. | `app/aviso-de-privacidad/page.tsx:201` |
| 35 | H2 | Tus derechos | `app/aviso-de-privacidad/page.tsx:27` |
| 36 | Párrafo | Puedes pedirnos acceder a tus datos, corregirlos, cancelarlos u oponerte a su uso — son los derechos ARCO. Escríbenos a privacidad@users.mx indicándonos qué necesitas y cómo contactarte. Te respondemos por la misma vía. | `app/aviso-de-privacidad/page.tsx:210` |
| 37 | Párrafo | El procedimiento formal y los plazos de respuesta que marca la ley están pendientes de definirse en revisión legal. | `app/aviso-de-privacidad/page.tsx:222` |
| 38 | H2 | Cookies | `app/aviso-de-privacidad/page.tsx:227 (+10)` |
| 39 | Párrafo | Puedes cambiar en cualquier momento qué permites. Cambiar preferencias de cookies | `app/aviso-de-privacidad/page.tsx:229` |
| 40 | Párrafo | Si rechazas medición y publicidad, esos scripts no se cargan: no es que se carguen y no registren nada, es que no llegan a la página. | `app/aviso-de-privacidad/page.tsx:233` |
| 41 | H2 | Cambios a este aviso | `app/aviso-de-privacidad/page.tsx:239` |
| 42 | Párrafo | Si cambiamos cómo tratamos los datos, actualizaremos esta página y volveremos a pedirte tus preferencias de cookies. | `app/aviso-de-privacidad/page.tsx:241` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | Aviso de privacidad — USERS | `app/aviso-de-privacidad/page.tsx:9 (+3)` |
| description | Qué datos recopila users.mx, para qué se usan, con quién se comparten y cómo ejercer tus derechos. | `app/aviso-de-privacidad/page.tsx:27` |
| og:title | Aviso de privacidad — USERS | `app/aviso-de-privacidad/page.tsx:9 (+3)` |
| og:description | Qué datos recopila users.mx y para qué se usan. | `app/aviso-de-privacidad/page.tsx:33` |
| og:image | /opengraph-image | `app/opengraph-image.tsx` |
| canonical | /aviso-de-privacidad | `alternates` en la metadata de la página |
| robots | index, follow | metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Inicio | `/` | No | Aviso de privacidad | 200 |  |
| privacidad@users.mx | `mailto:privacidad@users.mx` | No | Aviso de privacidad | mailto |  |

## 23. `/productos`

Archivo de la página: `app/productos/page.tsx` · HTTP 200 · ⚠ ruta que sigue publicada, pendiente de decisión

### Texto en pantalla (1440 px, de arriba abajo)

#### Software propio, nacido de proyectos reales

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | nav: Ruta de navegación | `app/productos/page.tsx:57 (+11)` |
| 2 | Enlace | Inicio | `app/productos/page.tsx:33 (+24)` |
| 3 | Texto | Productos | `app/productos/page.tsx:13 (+24)` |
| 4 | H1 | Software propio, nacido de proyectos reales | `app/productos/page.tsx:66` |
| 5 | Párrafo | USERS convierte la experiencia de trabajar con varios negocios del mismo giro en software especializado. ACTIIVA es donde esa estrategia se ve completa: si tu negocio encaja, quizá no necesites empezar desde cero. | `app/productos/page.tsx:69` |

#### Productos de USERS

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | aria-label | section: Productos de USERS | `app/productos/page.tsx:78` |
| 2 | Imagen | alt: ACTIIVA · `/logos/products/actiiva.svg` | `app/productos/page.tsx:8 (+20)` |
| 3 | Texto | NEGOCIO FITNESS | `components/products/ActiivaVisual.tsx:99 (+2)` |
| 4 | Párrafo | Un sistema · tres capas conectadas | `components/products/ActiivaVisual.tsx:138` |
| 5 | Párrafo | PRODUCTO USERS · FITNESS | `app/productos/page.tsx:107 (+1)` |
| 6 | H2 | ACTIIVA | `app/productos/page.tsx:8 (+20)` |
| 7 | Párrafo | Plataforma para gimnasios boutique, estudios fitness y entrenadores: membresías, reservas y cobros en un solo lugar. | `lib/site-config.ts:440` |
| 8 | Elemento de lista | + Membresías y control de vencimientos | `lib/products-media.ts:49` |
| 9 | Elemento de lista | + Reservas de clases | `lib/products-media.ts:50` |
| 10 | Elemento de lista | + Cobros y perfiles de acceso | `lib/products-media.ts:51` |
| 11 | Elemento de lista | Producto propio | `app/productos/page.tsx:21 (+9)` |
| 12 | Elemento de lista | Fitness | `app/productos/page.tsx:15 (+11)` |
| 13 | Elemento de lista | Membresías | `components/products/ActiivaVisual.tsx:31 (+7)` |
| 14 | Elemento de lista | Reservas | `components/products/ActiivaVisual.tsx:43 (+14)` |
| 15 | Enlace | Quiero probar ACTIIVA → | `lib/products-media.ts:61 (+1)` |
| 16 | Párrafo | Solicita acceso y te contactamos para conocer tu negocio. | `app/productos/page.tsx:154 (+1)` |
| 17 | Párrafo | ¿TU NEGOCIO NO ENCAJA EN NINGUNO? | `app/productos/page.tsx:165` |
| 18 | Párrafo | Es lo más común. La mayor parte de nuestro trabajo son soluciones construidas alrededor de un negocio específico. | `app/productos/page.tsx:168` |
| 19 | Enlace | Ver proyectos a la medida → | `app/productos/page.tsx:175` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | Productos USERS — software especializado por industria \| USERS | `app/productos/page.tsx:13 (+3)` |
| description | ACTIIVA: la plataforma propia de USERS para negocios fitness, construida a partir del trabajo hecho con clientes reales. | `app/productos/page.tsx:15` |
| og:title | Productos USERS — software especializado por industria | `app/productos/page.tsx:13 (+3)` |
| og:description | ACTIIVA, el producto propio de USERS para negocios fitness. | `app/productos/page.tsx:21` |
| og:image | /opengraph-image | `app/opengraph-image.tsx` |
| canonical | /productos | `alternates` en la metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx · BreadcrumbList | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Inicio | `/` | No | Software propio, nacido de proyectos reales | 200 |  |
| Quiero probar ACTIIVA → | WhatsApp `wa.me/5215612934010` · mensaje: «Hola, me interesa probar ACTIIVA y conocer cómo podría funcionar para mi negocio.» | Sí | Productos de USERS | externo | ℹ Promueve ACTIIVA (está en /productos; va con la decisión sobre /productos). |
| Ver proyectos a la medida → | `/proyectos` | No | Productos de USERS | 200 |  |

## 24. `/acceso`

Archivo de la página: `app/acceso/page.tsx`, `app/acceso/AccessForm.tsx`, `app/acceso/layout.tsx` · HTTP 200 · login de clientes (Auth): solo inventario, no se toca

### Texto en pantalla (1440 px, de arriba abajo)

#### Tu cuenta

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Párrafo | USERS · ACCESO SEGURO | `app/acceso/page.tsx:19` |
| 2 | H1 | Tu cuenta | `app/acceso/page.tsx:21 (+3)` |
| 3 | Párrafo | Acceso exclusivo para clientes y personal autorizado de USERS. | `app/acceso/page.tsx:23` |
| 4 | Etiqueta | Correo | `app/acceso/AccessForm.tsx:19 (+18)` |
| 5 | Etiqueta | Contraseña | `app/acceso/AccessForm.tsx:29 (+10)` |
| 6 | Botón | Entrar | `app/acceso/AccessForm.tsx:48 (+5)` |
| 7 | Enlace | Volver a users.mx | `app/acceso/page.tsx:27` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | users.mx — Desarrollo web y software para PyMEs en México | `app/acceso/page.tsx:27 (+10)` |
| description | Desarrollo web y software para PyMEs en México. Construimos la presencia digital, los sistemas para operar el negocio y las experiencias que usan sus clientes. | `lib/site-config.ts:216` |
| og:title | users.mx — Desarrollo web y software para PyMEs en México | `app/acceso/page.tsx:27 (+10)` |
| og:description | Desarrollo web y software para PyMEs en México. Construimos la presencia digital, los sistemas para operar el negocio y las experiencias que usan sus clientes. | `lib/site-config.ts:216` |
| og:image | /opengraph-image?a4cdc7a4d273288a | `app/opengraph-image.tsx` |
| canonical | / | `alternates` en la metadata de la página |
| robots | noindex, nofollow | metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Volver a users.mx | `/` | No | Tu cuenta | 200 |  |

### Formularios

**Formulario** en «Tu cuenta» · envío: (JS, sin action) · POST · botones: Entrar (submit)

| Campo | Tipo | Etiqueta | Obligatorio | Validación visible | Placeholder |
|---|---|---|---|---|---|
| email | email | Correo | Sí | formato de correo (navegador) | — |
| password | password | Contraseña | Sí | — | — |

## 25. `404 (cualquier ruta inexistente)`

Archivo de la página: `app/not-found.tsx` · HTTP 404

### Texto en pantalla (1440 px, de arriba abajo)

#### Esta página ya no existe

| # | Tipo | Texto visible | Fuente (archivo:línea) |
|---|---|---|---|
| 1 | Párrafo | ERROR 404 | `app/not-found.tsx:45` |
| 2 | H1 | Esta página ya no existe | `app/not-found.tsx:48` |
| 3 | Párrafo | Puede que el enlace haya cambiado o que la dirección tenga un error. Estos son los lugares a los que probablemente ibas. | `app/not-found.tsx:51` |
| 4 | Elemento de lista | Soluciones Qué construimos y para qué sirve | `app/not-found.tsx:21` |
| 5 | Elemento de lista | Proyectos Casos reales que ya publicamos | `app/not-found.tsx:22` |
| 6 | Elemento de lista | Contacto WhatsApp, correo o el análisis gratuito | `app/not-found.tsx:23` |
| 7 | Elemento de lista | Central de Ayuda Respuestas sobre cómo trabajamos | `app/not-found.tsx:24 (+1)` |
| 8 | Enlace | Ir al inicio → | `app/not-found.tsx:76` |
| 9 | Enlace | Buscar en el Centro de Atención | `app/not-found.tsx:83` |
| 10 | Párrafo | ¿Llegaste desde un enlace nuestro que ya no funciona? Avísanos a hola@users.mx. | `app/not-found.tsx:88` |

### Metadata

| Campo | Valor | Fuente |
|---|---|---|
| title | Página no encontrada — USERS | `app/not-found.tsx:15` |
| description | Desarrollo web y software para PyMEs en México. Construimos la presencia digital, los sistemas para operar el negocio y las experiencias que usan sus clientes. | `lib/site-config.ts:216` |
| og:title | users.mx — Desarrollo web y software para PyMEs en México | `app/layout.tsx:41 (+10)` |
| og:description | Desarrollo web y software para PyMEs en México. Construimos la presencia digital, los sistemas para operar el negocio y las experiencias que usan sus clientes. | `lib/site-config.ts:216` |
| og:image | /opengraph-image?a4cdc7a4d273288a | `app/opengraph-image.tsx` |
| canonical | / | `alternates` en la metadata de la página |
| robots | noindex | metadata de la página |
| JSON-LD | Organization,LocalBusiness: users.mx | ver DONDE_EDITAR_TEXTOS.md § JSON-LD |

### Acciones y enlaces

Sin contar header, footer ni flotantes (§ 0).

| Texto | Destino | Pestaña nueva | Bloque | Estado | Avisos |
|---|---|---|---|---|---|
| Soluciones Qué construimos y para qué sirve | `/soluciones` | No | Esta página ya no existe | 200 |  |
| Proyectos Casos reales que ya publicamos | `/proyectos` | No | Esta página ya no existe | 200 |  |
| Contacto WhatsApp, correo o el análisis gratuito | `/contacto` | No | Esta página ya no existe | 200 |  |
| Central de Ayuda Respuestas sobre cómo trabajamos | `/ayuda` | No | Esta página ya no existe | 200 |  |
| Ir al inicio → | `/` | No | Esta página ya no existe | 200 |  |
| Buscar en el Centro de Atención | `/centro-de-atencion` | No | Esta página ya no existe | 200 |  |
| hola@users.mx | `mailto:hola@users.mx` | No | Esta página ya no existe | mailto |  |

