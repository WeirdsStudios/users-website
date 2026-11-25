# Dónde editar los textos

> Para: Haza. Rama `feat/users-fotos-v1`, al 2026-11-24.
> Objetivo: encontrar dónde vive cada texto sin leer todo el código, y saber qué más cambia cuando lo tocas.
> Complemento: [`COPY_INVENTORY.md`](COPY_INVENTORY.md) lista el texto renderizado de cada ruta con su `archivo:línea`. Usa este documento para saber *cómo* editar y el inventario para *encontrar* una frase concreta.

## Cómo leer las tablas

Los textos se editan de cuatro maneras:

| Forma | Qué significa | Ejemplo |
|---|---|---|
| **Texto en el componente** | La frase está escrita en el JSX del archivo. Se cambia ahí y en ningún otro lado. | El H1 del Hero en `components/sections/Hero.tsx` |
| **Dato en `lib/*.ts`** | El texto es un campo de un objeto (`name`, `teaser`, `answer`…). El componente solo lo pinta, y varias páginas pueden leer el mismo dato. | Proyectos en `lib/projects.ts`, soluciones en `lib/solutions.ts` |
| **Configuración** | Vive en `lib/site-config.ts`. Ahí están los precios, el contacto, los horarios, las condiciones y la descripción del sitio. Un cambio se propaga a todo el sitio. | `siteConfig.pricing`, `siteConfig.contact` |
| **Constante del archivo** | Una lista o un `const` al principio del componente o de la página. | `capas` en `Capas.tsx`, `TITLE` en `app/nosotros/page.tsx` |

**Reglas generales**
- Las etiquetas que se ven en MAYÚSCULAS (eyebrows, pies técnicos) están en minúsculas en el código; las pasa a mayúsculas el CSS (`uppercase`). Escríbelas en minúsculas normales.
- Si una frase lleva una cifra (precio, porcentaje, horario), casi seguro sale de `lib/site-config.ts`. No la escribas a mano en el componente.
- Antes de cambiar una frase, búscala en todo el repo (`grep -rn "parte de la frase" app components lib`). Si aparece en más de un archivo, revisa todos.

---

## 1. Precios — dónde están y dónde se repiten

**Fuente única:** `lib/site-config.ts`.

| Precio | Dónde se define | Línea aprox. |
|---|---|---|
| Web Activa **$12,900** | `COMMERCIAL_OFFERS[0].startingPrice` | 93 |
| Plataforma **$24,900** | `COMMERCIAL_OFFERS[1].startingPrice` | 113 |
| App a medida **$39,900** | `COMMERCIAL_OFFERS[2].startingPrice` | 133 |
| Plan de seguimiento de sitio **$399/mes** | `maintenancePlans[0].price` | 315 |
| …y además «desde $399/mes» | `pricing.maintenanceFrom` | 293 |
| Plan de sistemas **$1,290/mes** | `maintenancePlans[1].price` | 330 |
| Formato «$12,900 MXN» | `priceLabel()` y `pricing.currency` | 74, 276 |

⚠ **$399 está escrito dos veces** en `site-config.ts`: `maintenanceFrom` y `maintenancePlans[0].price`. Si cambia, cambia los dos.

**Quién lee esos precios.** Se actualizan solos al cambiar `site-config.ts`, sin editar estos archivos:

| Dónde se ve | Archivo |
|---|---|
| Hero de la home («Web Activa desde…») | `components/sections/Hero.tsx` |
| Niveles (las 3 tarjetas) | `components/sections/Niveles.tsx` |
| Planes de seguimiento en la home | `components/sections/CentroAtencion.tsx` |
| Pie de página | `components/site/Footer.tsx` |
| `/soluciones` («Suele partir de…», «desde…») | `app/soluciones/page.tsx` |
| `/soluciones/desarrollo-web` y `/soluciones/software-a-medida` | sus `page.tsx` |
| Descripciones SEO de las soluciones («Proyectos desde $12,900») | `lib/solutions.ts` (`metaDescription`) |
| `/contacto` («¿Desde cuánto?») | `app/contacto/page.tsx` |
| Central de Ayuda y chat (respuestas con precio) | `lib/knowledge-base.ts`, `lib/support/engine.ts` |
| Resultado del Motor de Análisis (precio del nivel recomendado) | `lib/motor/diagnose.ts` |
| Imagen para redes (Open Graph) | `app/opengraph-image.tsx` |
| `/llms.txt` (resumen para buscadores con IA) | `app/llms.txt/route.ts` |

**Textos con precio que NO se actualizan solos.** No hay cifras de USERS escritas a mano en páginas visibles: todas salen de `site-config.ts`.

Quedan estas apariciones literales:
- `lib/knowledge-base.ts:278, 287`: las etiquetas de búsqueda `"399"` y `"1290"` del chat, para que encuentre la respuesta si alguien escribe la cifra. Si cambias esos planes, actualiza también esas etiquetas.
- `components/sections/FAQ.tsx`, `Mantenimiento.tsx` y otros componentes sin uso: tienen cifras o condiciones escritas a mano, pero **no se muestran en ninguna página**.
- Los rangos de presupuesto del Motor («Menos de $50,000», «$50,000 a $150,000»…) son preguntas al cliente, no precios de USERS. Están en `lib/motor/questions.ts`.

---

## 2. Contacto: WhatsApp, correo y enlaces

**Fuente única:** `lib/site-config.ts` → `contact`, líneas 218–266.

| Dato | Campo | Valor actual |
|---|---|---|
| Número de WhatsApp para enlaces | `contact.whatsapp` | `5215612934010` (formato E.164 sin «+», como lo pide wa.me) |
| Número legible | `contact.whatsappDisplay` | `+52 56 1293 4010` |
| Teléfono del JSON-LD | `contact.telephone` | `+525612934010` |
| Correo general | `contact.email` | `hola@users.mx` |
| Correo de privacidad | `contact.correoPrivacidad` (l. 264) | `privacidad@users.mx` |
| Ciudad | `contact.city` | Ciudad de México |
| Horario de atención humana | `contact.supportHours` y `supportDays` (l. 238–239) | Lunes a sábado, 09:00 a 16:00 hrs |

⚠ Si cambias el número, cambia los tres campos (`whatsapp`, `whatsappDisplay` y `telephone`): no se derivan uno de otro.

**Mensajes prellenados de WhatsApp:** `lib/whatsapp.ts`, líneas 5–14 (`WA_MESSAGES`). Hay uno por origen: `hero`, `footer`, `contacto`, `soporte`, `analisis`, `actiiva`, `faq` y `default`. Los componentes lo piden con `getWhatsAppLink("hero")`, etc.

Hay dos mensajes que no están en `whatsapp.ts`:
- el resumen que arma el Motor al terminar (`app/analisis/MotorClient.tsx:232`);
- el resumen que arma el chat al escalar con una persona (`lib/support/escalation.ts:67`).

**Dónde aparecen el número o el correo.** Todos leen `site-config.ts`; no hay copias a mano:

| Dónde | Archivo |
|---|---|
| Botón flotante de WhatsApp | `components/site/WhatsAppButton.tsx` |
| Header (menú móvil) | `components/site/Header.tsx` |
| Footer (correo, WhatsApp, ciudad) | `components/site/Footer.tsx` |
| Hero («Hablar con nosotros») | `components/sections/Hero.tsx` |
| Niveles («Contar mi caso por WhatsApp») | `components/sections/Niveles.tsx` |
| Soporte en la home («Cotizar un cambio») | `components/sections/CentroAtencion.tsx` |
| Cierre de la home (correo, horario) | `components/sections/FinalCTA.tsx` |
| Soluciones («Hablar con USERS») | `components/solutions/SolutionShell.tsx` |
| Casos | `app/proyectos/[slug]/page.tsx` |
| Páginas | `app/contacto`, `app/nosotros`, `app/ayuda`, `app/centro-de-atencion`, `app/productos`, `app/not-found.tsx` |
| Motor (al terminar) | `app/analisis/MotorClient.tsx` |
| Chat | `components/support/SupportChat.tsx`, `lib/support/escalation.ts`, `lib/knowledge-base.ts` |
| Aviso de privacidad (correo de privacidad) | `app/aviso-de-privacidad/page.tsx` |
| JSON-LD de la organización | `app/layout.tsx` |
| `/llms.txt` | `app/llms.txt/route.ts` |

**Enlaces externos de casos:** `lib/projects.ts`, campo de URL de cada proyecto (`greekgym.mx` y `lasfrescas.vercel.app`; ver el ⚠ del inventario).

**Redes sociales:** `siteConfig.social` (l. 446) está vacío. No hay enlaces a redes en el sitio.

---

## 3. Title, description y Open Graph de cada página

En cada página, `title`, `description` y `openGraph` están juntos en `export const metadata` (o en `generateMetadata` en las páginas dinámicas). Si cambias el `title`, cambia también `openGraph.title`: están escritos por separado.

| Ruta | Dónde se edita | Nota |
|---|---|---|
| `/` (home) | `app/layout.tsx`: `TITLE` (l. 41) y `metadata` (l. 43) | La description es `siteConfig.description` (`lib/site-config.ts:215`), que también usan el pie y el JSON-LD |
| `/nosotros` | `app/nosotros/page.tsx`: `TITLE` (l. 30) y `metadata` (l. 34) | |
| `/proyectos` | `app/proyectos/page.tsx:9` | |
| `/proyectos/[caso]` | `lib/projects.ts`: `metaTitle` y `metaDescription` de cada proyecto | Lo lee `generateMetadata` en `app/proyectos/[slug]/page.tsx:17` |
| `/soluciones` | `app/soluciones/page.tsx:8` | |
| `/soluciones/[5 páginas]` | `lib/solutions.ts`: `metaTitle` y `metaDescription` de cada solución | Cada `page.tsx` los lee (l. 16–20) |
| `/contacto` | `app/contacto/page.tsx`: `TITLE` (l. 25) y `metadata` (l. 29) | |
| `/ayuda` | `app/ayuda/layout.tsx:4` | Está en el layout, no en la página |
| `/analisis` | `app/analisis/layout.tsx:10` | Está en el layout |
| `/centro-de-atencion` | `app/centro-de-atencion/page.tsx:18` | |
| `/blog` | `app/blog/page.tsx:8` | |
| `/blog/[artículo]` | `lib/blog.ts`: `title` y descripción de cada post | Lo lee `generateMetadata` en `app/blog/[slug]/page.tsx:23` |
| `/aviso-de-privacidad` | `app/aviso-de-privacidad/page.tsx:24` | |
| `/productos` | `app/productos/page.tsx:12` | Pendiente de decisión |
| 404 | `app/not-found.tsx:14` | |
| `/acceso` | `app/acceso/layout.tsx` | Solo `noindex` (Auth: no se toca) |

**Imagen para redes (OG):**
- Es una sola imagen generada: `app/opengraph-image.tsx`. Lleva texto y el precio de entrada.
- La referencia común es `defaultOgImage` (`lib/site-config.ts:195`), que cada página importa.

**JSON-LD** (datos estructurados para Google; no se ven en pantalla):

| Archivo | Tipo |
|---|---|
| `app/layout.tsx:101` | Organization/LocalBusiness: nombre, descripción, contacto y ciudad, desde `siteConfig` |
| `app/nosotros/page.tsx:94` | |
| `app/contacto/page.tsx:81` | |
| `app/proyectos/page.tsx:36` y `app/proyectos/[slug]/page.tsx:71` | |
| `app/soluciones/page.tsx:37` y `components/solutions/SolutionShell.tsx:34` | Las 5 soluciones |
| `app/blog/page.tsx:37` y `app/blog/[slug]/page.tsx:103` | |
| `app/centro-de-atencion/page.tsx:53` | Preguntas frecuentes, generadas desde `lib/knowledge-base.ts` |
| `app/productos/page.tsx:41` | |

Si cambias un título visible que también va en el JSON-LD (nombre de caso, solución o artículo), normalmente se actualiza solo porque lee el mismo dato. Revísalo con el validador de Google antes de publicar.

**Otros archivos que repiten textos del sitio**

| Archivo | Qué contiene | Qué revisar |
|---|---|---|
| `app/sitemap.ts` | Lista de URLs (sin textos) | Si añades o quitas una página. Ojo: `/productos` sigue incluida. Cambia `LAST_CONTENT_UPDATE` (l. 12) cuando haya una edición real de contenido |
| `app/llms.txt/route.ts` | Resumen en texto plano del sitio para buscadores con IA | **Repite con sus propias palabras** varias frases de la home (capas, niveles, condiciones). Revísalo cuando cambie el mensaje principal |
| `app/robots.ts` | Reglas para buscadores (sin textos) | — |

---

## 4. Por página

### `/` (home): `app/page.tsx`

El orden de las secciones está en `app/page.tsx`, líneas 47–58.

| Sección visible | Archivo | Cómo se edita | Depende / se repite en |
|---|---|---|---|
| Hero (H1, frase, botones, línea de precio) | `components/sections/Hero.tsx` | Texto en el componente. El precio sale de config | Precio: `site-config.ts`. Mensaje de WhatsApp `hero`: `lib/whatsapp.ts` |
| Cómo construimos (Capas: titular, párrafo y 3 tarjetas) | `components/sections/Capas.tsx` | Encabezado en el JSX. Las tarjetas son la constante `capas` (l. 25–55) | Los chips de solución leen `lib/solutions.ts`. `/nosotros` y `llms.txt` explican las «tres capas» con otras palabras |
| Cómo empezamos (Niveles: titular, párrafo, 3 tarjetas, nota) | `components/sections/Niveles.tsx` | Encabezado en el JSX. Nombre, precio, para quién, alcance, nota y «Alcance comparable» de cada tarjeta: `COMMERCIAL_OFFERS` en `lib/site-config.ts` (l. 89–150) | Los mismos datos alimentan `/soluciones`, el Motor, la Central de Ayuda y `llms.txt` |
| Casos (3 tarjetas) | `components/sections/CasosHome.tsx` + `lib/projects.ts` | Encabezado en el componente. Giro, ubicación, nombre y «qué construimos» son datos del proyecto | Los mismos datos se ven en `/proyectos`, en cada caso y en el pie |
| Qué pasa si trabajas con nosotros (proceso) | `components/sections/ComoTrabajamos.tsx` | Texto en el componente | **También se usa en `/nosotros`** |
| Quién responde (Haza) | `components/sections/Equipo.tsx` | Texto en el componente | La ilustración, su alt y el pie «Imágenes generadas con IA» (`QuienRespondeFoto`) también se usan en `/nosotros` |
| Después de publicar (soporte) | `components/sections/CentroAtencion.tsx` | Texto en el componente. Los planes salen de `maintenancePlans` | Precios y textos de los planes: `site-config.ts` (l. 310) |
| Motor de Análisis (invitación) | `components/sections/MotorCTA.tsx` | Texto en el componente | Las promesas del Motor deben coincidir con lo que entrega `lib/motor/diagnose.ts` |
| Testimonios | `components/sections/Testimonials.tsx` | Constante con cita y nombre (l. 30–50) | ⚠ Son citas reales de clientes: no se reescriben |
| ¿Empezamos? (cierre con círculos) | `components/sections/FinalCTA.tsx` | Texto en el componente. Correo, ciudad y horario salen de config | El slogan «Siempre contigo, siempre creciendo.» se repite en `components/site/Footer.tsx:32` |

### `/nosotros`: `app/nosotros/page.tsx`

| Sección | Archivo | Cómo | Depende |
|---|---|---|---|
| Todas las secciones propias (intro, qué hacemos, quién responde, por qué web, condiciones, cierre) | `app/nosotros/page.tsx` | Texto en la página. Listas como `WEB_FIRST` son constantes del archivo | Las condiciones («soporte el primer mes», planes cancelables) deben coincidir con `site-config.ts` y la Central de Ayuda |
| Proceso | `components/sections/ComoTrabajamos.tsx` | Componente compartido con la home | — |
| Ilustración de Haza | `components/sections/Equipo.tsx` (`QuienRespondeFoto`) | Componente compartido | — |
| Proyectos citados | `lib/projects.ts` | Datos | — |

### `/proyectos` y cada caso (`/proyectos/greek-gym`, `/las-frescas`, `/llevelin`)

| Sección | Archivo | Cómo | Depende |
|---|---|---|---|
| Encabezado del listado | `app/proyectos/page.tsx` | Texto en la página | — |
| Tarjetas del listado | `lib/projects.ts` | Datos | Home, pie y soluciones |
| Todo el contenido de cada caso: titular, contexto, qué construimos, módulos, resultados, enlace al sitio, `metaTitle` y `metaDescription` | `lib/projects.ts`, un objeto por proyecto | Datos. La plantilla es común: `app/proyectos/[slug]/page.tsx` | El JSON-LD y la metadata leen los mismos campos. ⚠ No añadir cifras de resultados sin evidencia |
| Capturas y videos | `lib/projects.ts` (`assets`), `lib/media.ts` | Datos | — |

### `/soluciones` y sus 5 páginas

| Sección | Archivo | Cómo | Depende |
|---|---|---|---|
| Listado (`/soluciones`) | `app/soluciones/page.tsx` | Encabezados en la página. Nombre, «intención» y resumen de cada solución: `lib/solutions.ts` | Los nombres de solución se repiten en el menú del pie, en los chips de Capas y en los casos |
| Cabecera de cada solución (ruta de navegación, H1, botones) | `components/solutions/SolutionShell.tsx` | Plantilla común | Los botones son los mismos en las 5 |
| Cuerpo de cada solución | `app/soluciones/<slug>/page.tsx` | Texto en la página de cada una | — |
| Preguntas frecuentes de cada solución | La misma `page.tsx` (`<SolutionFaq items=…>`) | Texto en la página | Deben coincidir con la Central de Ayuda |
| `metaTitle` y `metaDescription` | `lib/solutions.ts` | Datos | Incluyen el precio de entrada desde config |

Páginas: `desarrollo-web`, `cotizadores-digitales`, `portales-para-clientes`, `software-a-medida` y `punto-de-venta-a-medida`.

### `/contacto`: `app/contacto/page.tsx`

| Sección | Cómo | Depende |
|---|---|---|
| Todo el texto | Texto en la página | Las condiciones (60 % / 40 %, «desde $12,900») salen de `siteConfig.terms` y `pricing`. El correo y WhatsApp, de `contact` |

### `/ayuda` (Central de Ayuda)

| Sección | Archivo | Cómo | Depende |
|---|---|---|---|
| Encabezado, tarjetas de WhatsApp y correo | `app/ayuda/page.tsx` | Texto en la página | — |
| Buscador y listado | `app/ayuda/AyudaClient.tsx` | Interfaz | Filtra los enlaces a `/productos` (§ 5) |
| Categorías (nombre y descripción) | `lib/knowledge-base.ts`, `KB_CATEGORIES` (l. 65) | Datos | — |
| Preguntas, respuestas y enlaces «→» | `lib/knowledge-base.ts`, `KB_ENTRIES` (l. 100) | Datos | ⚠ **Es la misma base del chat de ayuda y del JSON-LD de `/centro-de-atencion`.** Una respuesta editada aquí cambia en los tres sitios |

### `/analisis` (Motor de Análisis)

⚠ La lógica del Motor no se toca. Solo textos, y con revisión.

| Sección | Archivo | Cómo |
|---|---|---|
| Pantalla, botones, pasos, resultado y formulario de contacto final | `app/analisis/MotorClient.tsx` | Texto en el componente |
| Títulos de los 5 pasos y cada pregunta, opción, pista o «por qué lo preguntamos» | `lib/motor/questions.ts` (`STEPS` y `QUESTIONS`) | Datos. ⚠ No cambies `id` ni `value`: el diagnóstico depende de ellos |
| Textos del diagnóstico (recomendación, nivel, referencia de inversión) | `lib/motor/diagnose.ts` | Lógica con textos dentro: editar solo con revisión |
| Metadata | `app/analisis/layout.tsx` | — |

### `/centro-de-atencion` y el chat de ayuda (botón «¿Necesitas ayuda?»)

| Pieza | Archivo | Cómo |
|---|---|---|
| Página completa (encabezado y bloques) | `app/centro-de-atencion/page.tsx` | Texto en la página |
| Botón flotante «¿Necesitas ayuda?» y su panel | `components/support/SupportWidget.tsx` | Texto en el componente (incluye el `aria-label`) |
| Interior del chat (saludo, temas rápidos, campo «Escribe tu consulta…», mensajes de estado) | `components/support/SupportChat.tsx` | Texto en el componente |
| Respuestas | `lib/knowledge-base.ts` | Datos compartidos con `/ayuda` |
| Clasificación, escalado y horario | `lib/support/*.ts` | Lógica |
| Horario mostrado | `siteConfig.contact.supportHours` | Configuración |

### Legales: `/aviso-de-privacidad`

| Pieza | Archivo | Cómo |
|---|---|---|
| Todo el aviso | `app/aviso-de-privacidad/page.tsx` | Texto en la página. Secciones con `<Section title=…>` |
| Correo y responsable | `lib/site-config.ts` (privacidad, l. ~260) | Configuración |

⚠ Es un texto legal: cualquier cambio necesita revisión legal. Si cambian las cookies o los proveedores (Meta, Google), hay que actualizar el aviso **y** el banner a la vez.

### 404: `app/not-found.tsx`

Texto en la página. Las 4 tarjetas de destinos son la constante `DESTINOS` (l. 20).

### `/productos` (pendiente de decisión)

Texto en `app/productos/page.tsx`. Sigue publicada y en el sitemap. Su contenido sobre ACTIIVA también aparece en:
- `lib/knowledge-base.ts`, categoría «Productos USERS»;
- `siteConfig` (ACTIIVA, l. ~437);
- `lib/whatsapp.ts` (mensaje `actiiva`).

### `/blog` y artículos

| Pieza | Archivo | Cómo |
|---|---|---|
| Encabezado del listado | `app/blog/page.tsx` | Texto en la página |
| Cada artículo (título, fecha, categoría, secciones) | `lib/blog.ts`, `BLOG_POSTS` (l. 41) | Datos |

Los 3 primeros artículos se listan en el pie, recortados a 34 caracteres con «…» (`components/site/Footer.tsx:121–127`).

---

## 5. Componentes globales

| Componente | Archivo | Cómo | Depende |
|---|---|---|---|
| Header: logo, menú y botón «Analizar mi negocio» | `components/site/Header.tsx` | Menú: lista `label`/`href` (l. 18–21). Botón: texto en el componente | El menú móvil (390) está en el mismo archivo |
| Footer | `components/site/Footer.tsx` | Columnas de enlaces: listas en el componente (l. ~95–110). Descripción: `siteConfig.shortDescription`. Precio: config. Artículos: `lib/blog.ts` | El slogan se repite en `FinalCTA.tsx` |
| Enlace «Saltar al contenido» | `app/layout.tsx:109` | Texto en el layout | — |
| Botón de WhatsApp | `components/site/WhatsAppButton.tsx` | Texto y `aria-label` en el componente. El mensaje: `lib/whatsapp.ts` | — |
| Botón «¿Necesitas ayuda?» | `components/support/SupportWidget.tsx` | Ver `/centro-de-atencion` | — |
| Banner de cookies y panel «Preferencias» | `components/consent/ConsentBanner.tsx` | Texto en el componente | ⚠ Debe coincidir con el aviso de privacidad. La lógica de consentimiento (qué se carga con cada opción) está en el mismo archivo y en `components/analytics/`: no se toca sin revisar |

---

## 6. Cómo cambiar un texto sin romper nada

1. **Localiza la frase.**
   - Búscala en [`COPY_INVENTORY.md`](COPY_INVENTORY.md), que da `archivo:línea`, o en terminal:
     ```bash
     grep -rn "parte de la frase" app components lib
     ```
   - Si sale en más de un archivo, decide si cambian todos.
2. **Edita solo el texto.**
   - Respeta las comillas (`"…"` en datos, texto libre en JSX), las llaves `{…}` y las etiquetas.
   - En JSX, `{" "}` es un espacio y `{" "}` un espacio que no se separa.
   - Las cifras se cambian en `lib/site-config.ts`, nunca en el componente.
3. **Mira el cambio en local, sin `.env`.** Las variables de Supabase van en la misma línea del comando, con valores ficticios. Para las páginas públicas no hace falta ninguna clave real; la secreta es un marcador:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321 \
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=local-preview \
   SUPABASE_SECRET_KEY=<valor-ficticio> \
   npm run dev
   ```
   - Abre http://localhost:3000 y revisa la página en móvil (390) y escritorio (1440).
   - Más detalle en [`scripts/perf/README.md`](../../scripts/perf/README.md).
4. **Comprueba.**
   ```bash
   npm run lint
   ```
   Y, si tocaste datos de `lib/` o metadata, el build con las mismas variables en línea:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321 NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=local-preview SUPABASE_SECRET_KEY=<valor-ficticio> npm run build
   ```
5. **Commit** pequeño y en español:
   ```bash
   git add <archivos> && git commit -m "copy(<sección>): <qué cambió>"
   ```
   Sin push ni deploy hasta que se autorice.

---

## 7. Advertencias: textos que no se editan sin revisar otros

| Texto | Por qué | Qué revisar a la vez |
|---|---|---|
| **Precios** y «desde…» | Promesa comercial, repetida en más de 15 lugares | Solo en `site-config.ts`; después revisa `/ayuda`, el chat, el Motor, OG y `llms.txt` (§ 1) |
| **Condiciones de pago 60 % / 40 %** | Promesa contractual | `siteConfig.terms` (l. 363). Se muestra en `/contacto`, la Central de Ayuda, el chat y `llms.txt`. `FAQ.tsx` (sin uso) lo tiene escrito a mano |
| «**Dominio y hosting el primer año**» y «**soporte el primer mes**» | Promesas de lo incluido | `siteConfig.infrastructure` (l. 393–420) y `COMMERCIAL_OFFERS`. Aparecen escritas a mano en `/nosotros` (l. 350), `/soluciones/software-a-medida` (l. 247), `knowledge-base.ts` (l. 267, 305) y `llms.txt` |
| **Planes de seguimiento** (opcionales, cancelables, qué incluyen) | Promesa de servicio | `maintenancePlans` en `site-config.ts`, `CentroAtencion.tsx`, `/nosotros`, `knowledge-base.ts` |
| **Horario de atención** | El chat decide con el mismo dato si puede escalar | Solo `contact.supportHours` y `supportDays` |
| **Aviso de privacidad y banner de cookies** | Texto legal; tienen que decir lo mismo | Los dos archivos a la vez, con revisión legal |
| **Lo que promete el Motor** («en 5 pasos», «gratis», «referencia de inversión») | Tiene que coincidir con lo que el Motor entrega | `MotorCTA.tsx`, `/analisis`, `diagnose.ts` y los botones que llevan a `/analisis` (ver ⚠ del inventario: «Cotizar →») |
| **Testimonios** | Son citas reales | No se reescriben; solo se corrigen erratas con permiso del cliente |
| **Casos** (qué construimos, resultados) | Deben ser verificables | `lib/projects.ts`; sin cifras inventadas |
| **«Imágenes generadas con IA»** y alt de la ilustración | Transparencia sobre la imagen | `QuienRespondeFoto` en `Equipo.tsx` (home y `/nosotros`) |
| **ACTIIVA / Productos USERS** | Pendiente de decisión sobre `/productos` | `app/productos`, `knowledge-base.ts`, `whatsapp.ts`, sitemap |
| **Respuestas de la Central de Ayuda** | Son también las respuestas del chat y el JSON-LD de preguntas frecuentes | `lib/knowledge-base.ts` |
| **Mensaje principal de la home** (Capas y Niveles) | `llms.txt` y `/nosotros` lo explican con otras palabras | `app/llms.txt/route.ts` (l. 73–80), `app/nosotros/page.tsx` (l. 150, 175–178), `app/soluciones/page.tsx:85` |
