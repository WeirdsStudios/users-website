# Tipografía y color con carácter para USERS (verde #4cfc0f sin el cliché "negro + neón")

> Notas de investigación · 2026-11-15 · Contexto: `REDESIGN_BRIEF.md` §1, §5, §10.
> Los ratios de contraste son **cálculo propio** con la fórmula de luminancia relativa y de contraste de WCAG 2.x ([W3C, definición de luminancia relativa](https://www.w3.org/TR/WCAG21/#dfn-relative-luminance); [W3C, Understanding 1.4.3](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)), el mismo método que usa el [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/). Los datos de tipografías (ejes, subsets, fecha, ranking de popularidad) salen del catálogo oficial [Google Fonts metadata](https://fonts.google.com/metadata/fonts), descargado el 2026-11-15. En ese catálogo, `popularity` es un ranking: 1 = la más usada.

---

## 1. ¿Cómo usar #4cfc0f como firma sin caer en el cliché?

### Takeaway
"Casi negro + un solo verde ácido + etiquetas monoespaciadas" hoy se lee como plantilla o como algo generado: es el promedio estadístico de la estética "tech/crypto/AI" que los modelos y los templates reproducen. Las marcas que usan bien un color estridente lo tratan como **superficie y material** (campos enteros de color, color sobre claro, color con un segundo color propio, color como tratamiento fotográfico), no como un punto de luz sobre negro. Para USERS la salida más defendible es: **papel claro como base, verde como campo o marcatextos con texto en tinta oscura, un verde profundo propio como "segundo suelo", y el negro reservado.**

### Cited Findings

**Diagnóstico: por qué el negro + verde neón se lee genérico/AI/crypto en 2024–2026**
- Un hilo de la comunidad de Framer describe que muchas landings de IA usan por defecto un fondo de malla o partículas verdes sobre casi negro, y que eso hace que se reconozcan como IA a primera vista ("How to break the green-grid look in AI hero sections"). Solo se obtuvo el resumen del buscador; el cuerpo del post no cargó — [Framer Community](https://www.framer.com/community/posts/AatqTvRiuEmeERyAVHa8sr/)
- Creative Bloq sostiene que la web ya convergía hacia una sola estética antes de la IA y que la IA funciona como una "fotocopiadora rápida" de esa estética — [Creative Bloq, "Everything looks the same. Now what?"](https://www.creativebloq.com/ai/everything-looks-the-same-now-what)
- Managed-Code argumenta que los modelos predicen el diseño más probable, es decir, un promedio de sus datos de entrenamiento, y el resultado es homogeneidad (fuente de agencia, opinión) — [Managed-Code](https://www.managed-code.com/blog-post/why-ai-websites-look-the-same)
- La otra plantilla "AI" es el degradado morado con layouts bento (Search Engine Journal vía agregador) — [Pulse/SEJ](https://www.pulse.bot/ai/news/7-common-ai-website-mistakes-that-are-easy-to-avoid-via-sejournal-martinibuster-e4b3ef82-e6ef-4022-a5a8-63cff4e4ec93/)
- DesignRush ubica el verde ácido entre los colores de alta saturación del "dopamine design" y presenta estilos ruidosos como forma de parecer menos generado. Matiz: el verde ácido en sí está de moda; lo que cansa es el *sistema* completo que lo rodea — [DesignRush](https://www.designrush.com/agency/website-design-development/trends/web-design-trends)
- La crítica de "fatiga neo-grotesca" de 2026 dice que los diseñadores están cansados de que todos los dashboards se vean iguales y de rebrands que solo cambian Roboto por Inter. El color y la tipografía por defecto se refuerzan mutuamente como señal de plantilla — [Font Alternatives, "Neo-grotesk fatigue 2026"](https://fontalternatives.com/blog/neo-grotesk-fatigue-2026/)
- El propio brief documenta el rechazo del intento D3.1 (fondo carbón, verde de acento, mono con 01/02/03, eyebrow con tracking, flecha →, capturas con borde fino) como "correcto pero predecible" — `REDESIGN_BRIEF.md` §5 (fuente interna)
- Advertencia de calidad: casi todas las fuentes del diagnóstico son blogs de agencias y artículos de tendencias. Describen bien el patrón, pero no hay datos duros de cuán extendido está.

**Marcas que usan un verde (o color estridente) de otra manera**
- **Wise (2023, Ragged Edge):** dejó el azul, que se había vuelto la convención fintech, y adoptó el verde como color central. Se reporta que probó más de 200 opciones de color — [Tearsheet](https://tearsheet.co/marketing/from-safe-blue-to-citrus-green-how-wise-rebranded-to-an-identity-that-is-exciting-and-good-for-its-bottom-line/). Valores citados: Bright Green #9FE870 sobre Forest Green #163300. Son de fuente secundaria; un sitio no oficial da #A3E46F / #173A0C — [DotYeti](https://dotyeti.com/blog/wise-rebrand-and-logo-explanation-behind-the-new-visuals). Lanzamiento el 1 de marzo de 2023 en web, apps y redes — [Wise Newsroom](https://newsroom.wise.com/en-UKI/223536-wise-unveils-new-look-as-it-reaches-16-million-customers-served-worldwide-and-continues-global-expansion/). Ragged Edge afirma que Brand New lo puso #1 de 2023 (autodeclarado; no verificado en Brand New) — [Finextra](https://finextra.com/newsarticle/41887/wise-rebrands-as-customer-numbers-reach-16-million). La lección: el verde brillante vive sobre un **verde muy oscuro propio, no sobre negro**. Cálculo propio: #9FE870 sobre #163300 da **9.45:1**.
- **Robinhood (oct. 2024, Porto Rocha):** "una paleta enfocada de negro, blanco y neutros maduros que dejan espacio a toques de Robin Neon, un nuevo verde-amarillo eléctrico". La tipografía es una sans propia (Robinhood Phonic) con **Martina Plantijn, una serif, para titulares**. La fotografía son bodegones de un solo sujeto — [Porto Rocha, caso Robinhood](https://portorocha.com/robinhood); [Robinhood Newsroom](https://robinhood.com/us/en/newsroom/a-new-visual-identity). La reacción en Reddit lo llamó "radioactive" y se reportaron problemas de usuarios daltónicos para distinguir rojo y verde (fuente secundaria) — [Design Compass](https://designcompass.org/en/2024/10/18/robinhood-rebranding/). La lección: el neón con **serif editorial y neutros cálidos** lee "maduro", no "hacker".
- **Spotify:** sus guías piden que el verde vaya solo sobre blanco, negro o una foto *sin* duotono, y nunca combinado con colores de la paleta de marca ni con imágenes en duotono. El verde es el "resting color" cuando no se usa la paleta (copia secundaria de las guías) — [Nuclino, copia de Spotify Brand Guidelines](https://www.nuclino.com/templates/brand-guidelines-spotify). El sistema de duotono de 2015 permitió volver "de marca" las fotos que entregan las disqueras, las mismas que usa la competencia — [Transform Magazine](https://www.transformmagazine.net/articles/2015/spotify-gets-visceral/). Hay conflicto en el hex (#1DB954 vs #1ED760) entre fuentes no oficiales. La lección para USERS: un tratamiento de color sobre **capturas o fotos reales** (USERS también tiene material ajeno, como capturas de clientes) puede volverlas propias sin inventar nada.
- **Klarna (2024, equipo interno):** fue una evolución que mantuvo el rosa de 2017 y cambió storytelling, dirección de arte y motion — [Creative Review](https://creativereview.co.uk/klarna-brand-refresh). Su jefa de marketing B2C dice que el rosa es intencional "para separarnos de los bancos tradicionales" — [The Drum, nov. 2024](https://www.thedrum.com/news/2024/11/01/tickled-pink-how-klarna-s-vibrant-marketing-made-finance-fun). Caso análogo: un color "no serio" usado en grandes superficies y con fotografía cálida se vuelve marca, no acento.
- **Mercado Pago (marzo 2025, Porto Rocha + GUT):** pasó de azul al amarillo de Mercado Libre como **campo de fondo completo** en México — [Expansión](https://expansion.mx/mercadotecnia/2025/03/18/mercado-pago-ahora-tiene-fondo-amarillo). Hubo quejas por perder identidad propia — [Noticias NQN](https://www.noticiasnqn.com.ar/noticias/2025/05/20/313815-mercado-pago-cambio-de-color-y-desato-quejas-ahora-es-amarillo-como-mercado-libre). Un reporte no confirmado y con fecha inconsistente habla de reversión parcial en Argentina — [iProfesional](https://www.iprofesional.com/negocios/449901-mercado-pago-anulo-cambio-icono-ola-quejas-vuelve-diseno-original). Relevancia: el usuario mexicano ya está acostumbrado a un color de marca chillón como superficie entera en una app financiera de uso diario.
- **Lime:** en 2018 se describían bicis y scooters "neon green" sin estación — [Smart Cities Dive](https://smartcitiesdive.com/news/lime-new-name-services-bike-scooter-segway-2018/523656). Ahí el verde es **objeto físico en la calle**, no luz de pantalla. No se encontró guía oficial ni hex verificado.

### Inferences
- El problema no es el verde ni el oscuro, es la **proporción y el rol**: verde como punto de luz (≤5 % de la superficie) sobre negro = cliché. Las alternativas con precedente son: (1) **verde como campo** de pantalla completa en un solo momento (como Mercado Pago o Klarna), con texto en tinta oscura; (2) **verde sobre verde profundo propio** (modelo Wise), no sobre #0E0E0E; (3) **verde con serif editorial y neutros cálidos** (modelo Robinhood/Porto Rocha); (4) **verde como tratamiento** de material real (duotono tipo Spotify sobre capturas/fotos reales, con disciplina: solo fotos documentales).
- Propuesta específica para USERS, **"marcatextos"**: el verde funciona como el resaltador fluorescente sobre papel. Va detrás de palabras o cifras que importan (p. ej. "tu caja", "tus cotizaciones"), con el texto en tinta (13.5:1, ver §3). Es un gesto de papel y oficina real (cotización, ticket, libreta), no de terminal hacker, y codifica información ("esto es lo que cambia"), lo que cumple la regla del brief §5 de que cada elemento estructural debe codificar algo real.
- El verde como "campo" encaja con un único momento orquestado (brief §6.7): p. ej., la transición hero → "por dentro" llena la pantalla de verde una sola vez. El resto del sitio va en papel/tinta.
- El oscuro no se elimina: se usa para las "caras internas" (sistema admin, POS) de los casos. La lectura queda **claro = cara pública del negocio / oscuro = cara interna**, lo que da significado a la relación claro/oscuro que pide el brief §10.

### Gaps
- No se encontraron fuentes primarias verificables (en esta ronda) sobre cómo despliegan el color **Vercel, Monzo, Revolut, Linear, Raycast**, ni las mexicanas **Clip, Kavak, Stori, Konfío, OXXO, Bimbo**. Las búsquedas sobre Stori/Clip no devolvieron casos de identidad. Cualquier afirmación sobre ellas sería de memoria y no se incluye.
- Brand New no apareció directamente en los resultados para Wise ni Klarna; la posición #1 de Wise es autodeclarada por la agencia.
- La relación de Koto con Klarna no se confirmó; las fuentes atribuyen la renovación de 2024 al equipo interno.
- Los hex de Spotify, Klarna, Lime y Robin Neon provienen de sitios no oficiales.

---

## 2. ¿Qué tipografías de Google Fonts dan carácter a titulares grandes en español y qué pares funcionan?

### Takeaway
Las neo-grotescas por defecto (Inter, DM Sans, Manrope, Plus Jakarta, Figtree, Outfit, Geist) y las "alternativas indie" de 2023–2024 (Space Grotesk, Bricolage Grotesque, Instrument Serif, Fraunces) ya están en el top ~100 de Google Fonts: leen a plantilla. Hay candidatas variables, con latin-ext y menos usadas, que dan carácter sin perder precisión. Las más afines a "Tecnología para negocios reales" son las de **ancho variable con lógica de rótulo/señalización** (Big Shoulders, Anybody, Hubot/Mona Sans, Archivo, Science Gothic) y las **serif editoriales con eje óptico** (Newsreader, Imbue, Libre Caslon Condensed).

### Cited Findings

**Saturación (ranking real de Google Fonts, 2026-11-15; 1 = más popular)** — [Google Fonts metadata](https://fonts.google.com/metadata/fonts)
- Inter **#5** · DM Sans **#21** (la actual del sitio) · Manrope #29 · Rubik #30 · Outfit #32 · Plus Jakarta Sans #33 · Figtree #37 · JetBrains Mono **#42** (la mono actual del sitio) · Archivo #44 · Bricolage Grotesque #56 · Space Grotesk #58 · Instrument Serif #67 · Fraunces #71 · Geist #94 (añadida en oct. 2024 y ya en el top 100) · Google Sans Flex #91 (añadida el 2025-11-12, subió casi de inmediato).
- Inter se volvió el default, y su ubicuidad hace que las páginas SaaS y los decks lean como "template" — [Made Good Designs](https://madegooddesigns.com/popular-fonts/). La crítica a Inter es por usarla sin pensar, no por su calidad — [Font Alternatives](https://fontalternatives.com/blog/neo-grotesk-fatigue-2026/). El rechazo a una tipografía suele venir de la sobreexposición, no de defectos — [Creative Bloq](https://www.creativebloq.com/design/fonts-typography/these-are-the-fonts-designers-are-sick-of-pretending-to-hate).
- Space Grotesk se ofrece a la vez como "alternativa distintiva" y como fuente que "abarata" (opinión sin evidencia en Framer) — [Font Alternatives](https://fontalternatives.com/blog/neo-grotesk-fatigue-2026/); [Framer Community](https://www.framer.com/community/posts/Ftx4D51VAXPQDGUvj6bvwy/)
- Funnel Display/Sans "ganaron tracción" en 2025–2026; Hubot Sans se describe como el "sidekick robótico" de Mona Sans, con acentos geométricos que le dan un aire técnico e idiosincrático — [TBH Creative](https://www.tbhcreative.com/blog/new-google-fonts-typefaces-2025/); [Made Good Designs, nuevas 2026](https://madegooddesigns.com/best-new-google-fonts-2026/)
- Precedente de mercado: Robinhood 2024 usa **serif (Martina Plantijn) para titulares** junto a su neón — [Porto Rocha](https://portorocha.com/robinhood)

**Candidatas (todas en Google Fonts y con subset `latin-ext`; datos del catálogo oficial)** — [Google Fonts metadata](https://fonts.google.com/metadata/fonts)

| # | Familia | Rol | Ejes variables | Popularidad | Diseño / nota |
|---|---|---|---|---|---|
| 1 | **Big Shoulders** | display | opsz 10–72, wght 100–900 | #530 | Patric King; reeditada como familia unificada con opsz en 2025-02. Condensada, de señalización urbana |
| 2 | **Anybody** | display | wdth **50–150**, wght 100–900 | #679 | Tyler Finck; rango de ancho extremo, útil para "rótulo" y para animar el ancho |
| 3 | **Hubot Sans** | display | wdth 75–125, wght 200–900 | #1323 | GitHub + Degarism; geometría técnica |
| 4 | **Mona Sans** | display/body | wdth 75–125, wght 200–900 | #445 | Hermana de Hubot; sistema coherente |
| 5 | **Science Gothic** | display | wdth **50–200**, wght 100–900, CTRS 0–85, slnt | #617 | Thomas Phinney et al.; añadida 2025-11-19, muy nueva. Gótica técnica |
| 6 | **Archivo** | display/body | wdth 62–125, wght 100–900 | #44 | Omnibus-Type; más usada, pero el eje de ancho permite un uso propio |
| 7 | **Pathway Extreme** | display/body | opsz 8–144, wdth 75–100, wght 100–900 | #666 | Eduardo Tunni |
| 8 | **Schibsted Grotesk** | body/editorial | wght 400–900 | #101 | Bakken & Bæck para un grupo de medios; tono periodístico |
| 9 | **Familjen Grotesk** | display/body | wght 400–700 | #446 | Familjen STHLM; grotesca con detalles peculiares |
| 10 | **Newsreader** | display serif + texto | opsz **6–72**, wght 200–800 | #105 | Production Type; eje óptico, sirve para titular y para texto |
| 11 | **Imbue** | display serif | opsz 10–100, wght 100–900 | #1118 | Tyler Finck; didona condensada |
| 12 | **Libre Caslon Condensed** | display serif | wght 400–700 | #1770 | Impallari / Fuenzalida; añadida 2026-09-28 (muy nueva) |
| 13 | **Bodoni Moda** | display serif | opsz 6–96, wght 400–900 | #139 | Owen Earl |
| 14 | **Literata** | body serif | opsz 7–72, wght 200–900 | #220 | TypeTogether; texto largo |
| 15 | **Piazzolla** | body serif | opsz 8–30, wght 100–900 | #791 | Juan Pablo del Peral / Huerta Tipográfica |
| 16 | **Martian Mono** | datos/ticket | wdth 75–112.5, wght 100–800 | #556 | Evil Martians; mono con ancho variable |
| 17 | **Azeret Mono** / **Spline Sans Mono** / **Chivo Mono** | datos/ticket | wght | #539 / #570 / #614 | Alternativas a JetBrains Mono |
| — | Stack Sans Headline | display | wght 200–700 | #1037 | Firmada por **Koto**, añadida 2025-11-03; a vigilar |

- Las que **no** son variables (Young Serif, Gloock, Instrument Serif, Anton, Bebas Neue, Barlow Condensed) obligan a cargar varios archivos o a usar un solo peso — [Google Fonts metadata](https://fonts.google.com/metadata/fonts)

### Inferences
- **Soporte del español:** todas las candidatas listan `latin` y `latin-ext`. Los caracteres á é í ó ú ü ñ ¿ ¡ están en el bloque Latin-1 Supplement (U+00A0–00FF), que el subset `latin` de Google normalmente incluye, así que `subsets: ['latin']` debería bastar para español y `latin-ext` sería opcional (verificar el `unicode-range` del CSS servido antes de decidirlo). Aun así, conviene revisar en render los diacríticos de mayúsculas (Á, É, Ñ) a tamaño display: en tipos condensados con poco espacio superior pueden chocar con el interlineado ajustado (line-height < 1).
- **Por qué ancho variable:** el español es ~15–25 % más largo que el inglés y tiene palabras largas ("tecnología", "cotizaciones", "administrativo"). Un eje `wdth` permite que el headline fijo ("Tu negocio ya funciona…") llene el ancho en 375 px sin bajar de tamaño, y deja un recurso de movimiento barato: animar `font-variation-settings` es solo CSS. Ese podría ser el "un momento orquestado" tipográfico. Esto es inferencia de diseño; hay que validar el rendimiento de interpolar ejes en Safari móvil.
- **Lectura cultural:** las condensadas de señalización (Big Shoulders, Anybody, Science Gothic en anchos bajos) conectan con el rótulo comercial y la señalética (ver §4) sin imitar brocha.
- **next/font:** next/font/google admite ejes extra (`axes: ['wdth','opsz']`) con familias variables; mantener `display: "optional"` como pide el brief §7 y recortar a los ejes usados. Verificar la API exacta en `node_modules/next/dist/docs/` (Next 16) antes de programar.
- **Evitar como protagonista:** Inter, DM Sans, Geist, Manrope, Plus Jakarta, Space Grotesk, Bricolage, Instrument Serif, Fraunces, JetBrains Mono (por saturación medida). La mono no se prohíbe: se reserva para lo que **es** dato de máquina (folio, ticket, hora, SKU), nunca para eyebrows decorativos.

**Tres pares propuestos**

1. **"Rótulo preciso"**: Big Shoulders (display, opsz alto, 800–900) + Archivo (texto, wdth 100, 400/500) + Martian Mono solo para tickets y folios reales.
   *Por qué:* la condensada de señalización da titulares enormes en móvil y voz de calle/comercio. Archivo es neutral pero tiene ancho variable para ajustar. Es la opción más "negocio real": es como se rotulan precios y fachadas. *Riesgo:* si se abusa de las mayúsculas, puede volverse "cervecería craft". Conviene componer en caja baja/oración.

2. **"Documental editorial"**: Newsreader (display a opsz 72, 300–500, con itálica para la voz humana de Haza) + Schibsted Grotesk (texto e interfaz).
   *Por qué:* tiene precedente en Robinhood/Porto Rocha (serif + neón = madurez). Da tono de reportaje y "documentamos tu negocio", y contrasta fuerte con el verde, que deja de parecer terminal. *Riesgo:* puede leer "medio de noticias" si no se acompaña de interfaz real. Las capturas de POS y admin compensan.

3. **"Sistema variable"**: Hubot Sans (display; anchos 75→125 como recurso expresivo) + Mona Sans (texto, wdth 100) + Martian Mono (datos).
   *Por qué:* una sola superfamilia con eje de ancho da coherencia técnica y precisa ("ingeniería") y permite el momento wow tipográfico (el titular "se ensancha" o se reacomoda al elegir giro). Se puede mezclar con más carácter usando Anybody o Science Gothic solo en el titular hero. *Riesgo:* es la más "tech" de las tres; necesita el papel claro y el marcatextos verde para no volver al cliché.

### Gaps
- No se consultó Fonts In Use ni Typewolf directamente (sin resultados útiles en esta ronda) para documentar usos reales 2024–2026 de cada candidata.
- No se midió el peso en KB de cada variable woff2 con los ejes recortados. Hay que medirlo antes de decidir (impacta LCP, brief §6.6).
- La descripción de carácter de Big Shoulders (inspiración en señalización de Chicago) y la nacionalidad de los diseñadores (Omnibus-Type, Tunni, Huerta Tipográfica: Argentina; Fuenzalida: Chile) son conocimiento general, no verificado con fuente en esta ronda. Si se usa como argumento de "tipografía latinoamericana", hay que citarlo.
- No se verificaron las reglas de licencia de Hubot/Mona en Google Fonts (OFL según el catálogo, no confirmado aquí).

---

## 3. ¿Qué paleta segura en contraste (4–6 hex con nombre) se puede construir alrededor de #4cfc0f?

### Takeaway
#4cfc0f tiene una luminancia relativa muy alta (0.712): **falla sobre blanco (1.38:1) y sobre cualquier off-white (1.2–1.3:1)**, incluso para el mínimo de 3:1 de componentes gráficos, y **pasa con holgura sobre oscuro (15.24:1 sobre negro, 14.01:1 sobre #0E0E0E)**. En fondos claros solo puede ser **relleno con texto oscuro encima** (tinta sobre verde 13.5:1), y necesita un **verde compañero oscuro** (#1A6600) para texto, enlaces y bordes sobre papel.

### Cited Findings
- Umbrales WCAG 2.x: texto normal ≥ 4.5:1 (AA) y ≥ 7:1 (AAA); texto grande (≥ 24 px, o ≥ 18.66 px en negrita) ≥ 3:1 (AA) — [W3C, Understanding 1.4.3](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html). Componentes de interfaz y gráficos (bordes de input, iconos, foco) ≥ 3:1 contra lo adyacente — [W3C, Understanding 1.4.11](https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html). Fórmula: (L1 + 0.05) / (L2 + 0.05) con luminancia relativa linealizada — [W3C, relative luminance](https://www.w3.org/TR/WCAG21/#dfn-relative-luminance)
- Robinhood: se reportan problemas de daltónicos para distinguir sus indicadores rojo y verde (secundaria) — [Design Compass](https://designcompass.org/en/2024/10/18/robinhood-rebranding/)

**Ratios exactos de #4cfc0f (cálculo propio, fórmula WCAG)**

| Fondo | Ratio | Texto normal AA | Texto grande / UI 3:1 |
|---|---|---|---|
| #FFFFFF blanco | **1.38** | ✗ | ✗ |
| #000000 negro | **15.24** | ✓ AAA | ✓ |
| #0E0E0E carbón (D3.1) | **14.01** | ✓ AAA | ✓ |
| #FAF7F0 off-white cálido | 1.29 | ✗ | ✗ |
| #F4F1EA off-white | 1.22 | ✗ | ✗ |
| #F3F0E8 "papel" (propuesto) | 1.21 | ✗ | ✗ |
| #EFEBE1 / #E8E4D8 hueso | 1.16 / 1.08 | ✗ | ✗ |
| #163300 (forest de Wise) | 10.11 | ✓ AAA | ✓ |
| #0E2A14 "monte" (propuesto) | 11.21 | ✓ AAA | ✓ |
| #0B3D1F verde botella | 8.96 | ✓ AAA | ✓ |
| #0F2417 | 11.86 | ✓ AAA | ✓ |
| #3D3D3D gris oscuro | 7.88 | ✓ AAA | ✓ |

**Texto sobre relleno #4cfc0f:** #000000 15.24 · #0E0E0E 14.01 · #0F140C 13.54 · #1A1A1A 12.63 · #163300 10.11 · #0B3D1F 8.96 · #1A6600 5.18 (AA) · #1E7A00 3.97 (solo grande) · **blanco 1.38 ✗**.

**Verdes compañeros oscuros para texto sobre claro** (sobre blanco / #FAF7F0 / #F4F1EA): #2A8A0A 4.43 / 4.14 / 3.93 (✗ AA en papel) · #1E7A00 5.47 / 5.11 / 4.85 · **#1A6600 7.13 / 6.67 / 6.32** · #0F5C00 8.23 / 7.69 / 7.30 · #14532D 9.11 / 8.52 / 8.08.

**Segundos colores evaluados** (sobre blanco / sobre #0E0E0E / contra #4cfc0f): naranja #FF5A1F 3.12 / 6.19 / 2.26 · rosa #FF4FA3 3.04 / 6.34 / 2.21 · rosa mexicano #E4007C 4.02 en papel · añil #2B3FD6 6.62 en papel, 5.47 contra el verde · amarillo #FFC400 1.60 / 12.09 / 1.16.

### Inferences

**Paleta propuesta (6 valores, verificados entre sí)**

| Nombre | Hex | Rol | Contrastes clave |
|---|---|---|---|
| **Señal** | `#4CFC0F` | Marca. Relleno de campo, marcatextos, botón primario (con texto en Tinta), foco sobre oscuro | Tinta encima 13.54 · sobre Monte 11.21 · sobre Papel 1.21 (✗, nunca texto ni borde sobre claro) |
| **Tinta** | `#0F140C` | Texto principal y superficies oscuras ("cara interna") | sobre Papel 16.38 · sobre Señal 13.54 |
| **Papel** | `#F3F0E8` | Fondo base claro (papel de cotización/ticket, no blanco de app) | Tinta 16.38 · Hoja 6.26 · Monte 13.56 |
| **Monte** | `#0E2A14` | Verde profundo propio. Segundo "suelo" para secciones de sistema/POS y el campo donde Señal brilla sin ser neón sobre negro | Señal 11.21 · Papel 13.56 |
| **Hoja** | `#1A6600` | Verde de texto, enlaces, bordes, iconos y foco **sobre claro** | sobre Papel 6.26 · sobre blanco 7.13 · sobre Señal 5.18 |
| **Piedra** | `#5C5A52` | Texto secundario/metadatos sobre Papel | sobre Papel 6.07 · sobre #FBFAF6 6.62 |

- Segundo color inesperado, opcional y a decidir (máximo uno, usado con escasez): **Añil `#2B3FD6`** (6.62 sobre Papel = AA para texto; 5.47 contra Señal, así que convive con el verde sin vibrar ilegible) o **Rosa mexicano `#E4007C`** (4.02 sobre Papel: solo texto grande o UI; 3.32 contra Señal). El naranja #FF5A1F y el amarillo quedan descartados: fallan sobre claro y se empastan con el verde (2.26 y 1.16).
- **Reglas operativas derivadas:**
  1. Sobre Papel, Señal **solo como área** (bloques, subrayado grueso tipo marcatextos, fondo de botón) y siempre con texto en Tinta. Si el borde de un botón Señal sobre Papel tiene que distinguir el control (1.4.11), el contraste lo da el texto y, si hace falta, un contorno Tinta de 1–2 px.
  2. Señal como color de texto **solo** sobre Tinta o Monte.
  3. Enlaces y texto verde sobre claro usan **Hoja**, nunca Señal.
  4. Anillo de foco: Señal sobre oscuro, Hoja (o Tinta) sobre claro.
  5. No codificar estados (éxito/error) solo con verde frente a rojo; añadir icono o texto (lección de Robinhood).
  6. El blanco sobre Señal (1.38) está prohibido, y es justo el error típico de los botones verdes con texto blanco.
- El #4cfc0f hardcodeado ×420 en el código viejo (brief §7) seguramente incluye casos de verde sobre blanco o texto blanco sobre verde. Esto es una deuda de accesibilidad real que la migración de tokens debería auditar (inferencia, no verificado en código).

### Gaps
- No se validó la paleta con simulación de daltonismo (deuteranopia/protanopia); conviene correrla antes de fijarla.
- WCAG 3 / APCA darían otros valores (APCA es más severo con el texto claro sobre fondos medios); no se calcularon aquí.
- El "rosa mexicano" #E4007C es un valor representativo; no hay un estándar oficial único del color.

---

## 4. ¿Qué referentes de la cultura visual mexicana pueden anclar una identidad no genérica, y cómo se usan sin cliché?

### Takeaway
El anclaje más útil y menos explotado para un estudio que construye POS y sistemas para comercios es el **lenguaje comercial vernáculo y funcional**: rótulo pintado a mano, letrero de precio de mercado, ticket térmico de caja, y el **modernismo de sistema** de Lance Wyman (México 68, Metro), que es identidad hecha de información y no de folclor. Los estudios contemporáneos que lo usan bien colaboran con rotulistas reales y "modernizan" el lenguaje en lugar de disfrazarse de él.

### Cited Findings
- **Lance Wyman / México 68:** ganó el concurso internacional para la imagen de los Juegos y dirigió su gráfica. Su lettering fue criticado en su momento, pero se volvió un alfabeto reconocible de señalización a larga distancia en sedes deportivas — [SEGD](https://segd.org/resources/1968-mexico-city-olympics-0/). Estudiantes reapropiaron su imaginería de timbres para denunciar Tlatelolco — [Design Week](https://www.designweek.co.uk/issues/10-16-2017/lance-wyman-kid-class-draw/).
- **Metro CDMX (1969):** pictogramas de estación que rompieron con el diseño de transporte de su época — [Creative Review](https://www.creativereview.co.uk/lance-wyman-and-the-mexico-city-metro/). Se desarrollaron con Arturo Quiñónez y Francisco Gallardo — [NYU "Mexico 68 and the Designs That Never Left"](https://wp.nyu.edu/abudhabi-yeslogo2022/?p=271). En México se considera a Wyman un "héroe nacional adoptivo" — [Monocle](https://monocle.com/magazine/issues/89/fonts-to-run-with). Medalla AIGA 2017 — [AIGA](https://www.aiga.org/membership-community/aiga-awards/2017-aiga-medalist-lance-wyman).
- **Crítica útil:** un análisis cuestiona la originalidad de México 68 por sus deudas con la cultura visual indígena, el modernismo y pictogramas olímpicos previos. Sirve para no tratarlo como un icono que se puede citar sin pensar — [Artun, "Copying and Power"](https://leida.artun.ee/en/issues/copy-work/kopeerimine-ja-voim-olumpiamangude-piktogrammide-genealoogia).
- **Rotulación popular:** se estudia como recurso publicitario propio del paisaje urbano mexicano (Castro Rodríguez y Checa-Artasu, UAM) — [Repositorio UAM Xochimilco](https://repositorio.xoc.uam.mx/jspui/handle/123456789/29770). La rotulación se distingue de la tipografía por la producción manual de letras, y algunos autores prefieren "vernáculo" a "popular" — [Revista Arte, Individuo y Sociedad, UCM](https://revistas.ucm.es/index.php/ARIS/article/download/103775/4564456574065/4564456775376).
- **Conflicto vigente:** en 2022 la alcaldía Cuauhtémoc blanqueó los rótulos de los puestos y declaró que "no son arte". Time Out y Grey México respondieron con imanes recreados por rotulistas clásicos — [Hyperallergic](https://hyperallergic.com/the-unforgivable-whitewashing-of-mexico-citys-food-stalls); [Bl.ag](https://bl.ag/rotulos-of-cuauhtemoc-the-whitewashing-of-vernacular-signs-in-mexico-city/). El rótulo es hoy un símbolo vivo de la economía de calle y del pequeño negocio.
- **Caso contemporáneo: Taquería Gabriel (Panamá Studio, CDMX):** se enfocó en "modernizar los estilos gráficos mexicanos y sus características tradicionales" a partir de la rotulación de mediados del siglo XX, con crédito al Maestro Rotulista Isaías Salgado del Pilar. El rótulo se describe como "llamativo, colorido y a menudo ingenioso", y el *Speedball Manual* (1972) influyó en sus estilos de letra — [Materia](https://materia.press/taqueria-gabriel-and-the-art-of-the-rotulo/).
- **Caso contemporáneo: Heavy (Señor Gonzales, Guadalajara):** identidad de restaurante con un sistema de retícula modular aplicado a menús y señalética. El texto de la fuente está parcialmente dañado — [Abduzeedo](https://abduzeedo.com/node/89577).
- **Tipografía mexicana contemporánea:** un mapeo de 20 tipografías mexicanas (1968–2023) concluye que operan en negociación entre tradición y contemporaneidad, lo vernáculo y lo digital (Mancilla-González y Guerrero-Salinas, 2025) — [Dialnet](https://dialnet.unirioja.es/descarga/articulo/9274267.pdf). La UACJ cita Luchita Payol (Enrique Ollervides), inspirada en formas vernáculas, y a Gabriel Martínez Meave / Kimera — [Cuadernos Fronterizos, UACJ](https://erevistas.uacj.mx/ojs/index.php/cuadfront/article/download/1736/1528/6805).

### Inferences
- **Lo que sí aplica a USERS (y lo que no):** USERS no vende comida ni folclor; vende tecnología para comercios. El referente honesto es el **lenguaje de la operación del comercio**: el rótulo de precio, el ticket de caja, la cotización, la nota de remisión, el letrero "Abierto". Papel picado, calaveras, sarapes o "rosa + amarillo fiesta" serían cliché turístico y además ajenos al giro.
- **Traducciones concretas, sin pastiche:**
  - *Ticket térmico* → los datos de los casos (alcance funcional: "3 perfiles", "corte de caja", "inventario") se componen como un ticket real en mono **solo** porque son un registro, sobre Papel, con Señal como marcatextos. Si se usa un ticket, que sea uno **real** impreso por el POS de Greek Gym o Llevelín y fotografiado (brief §8: no inventar; las cifras de prueba de Llevelín no se usan).
  - *Rótulo* → titulares en condensada de señalización, enormes y en caja baja (par 1 de §2). Si hay presupuesto, encargar a un rotulista real **una sola pieza** (p. ej. "Tu negocio ya funciona" pintado a mano y fotografiado), siguiendo el modelo Panamá Studio / Grey México. Es material real y aporta el "momento wow" humano que el brief echa en falta (§4: no hay fotografía real).
  - *Wyman/Metro* → la lección no es copiar las líneas concéntricas de México 68, sino el **principio**: un sistema de pictogramas e información pensado para leerse a distancia y por cualquiera. Aplicado a USERS: iconografía propia y sencilla por giro (gimnasio, restaurante, tienda, clínica, eventos) para el selector del hero (concepto B del brief), sin emojis ni iconos genéricos.
- **Por qué verde eléctrico + rótulo funciona:** el rótulo comercial mexicano usa colores saturados planos sobre muro claro (Materia lo describe "llamativo, colorido"). El verde Señal en campo plano sobre Papel tiene más parentesco con una barda pintada que con una terminal. Esto es interpretación de diseño, no un hecho documentado.

### Gaps
- No se encontraron casos documentados (Brand New, It's Nice That) de **Anagrama, Futura, Savvy o Cadena** usando lenguaje vernáculo en 2024–2026. Las búsquedas no devolvieron esos casos y no se afirma nada sobre ellos.
- No se encontró ninguna fuente sobre el uso de **tickets/recibos POS** o **letreros de mercado** como lenguaje de identidad en estudios mexicanos. La propuesta es inferencia.
- No se documentó la paleta exacta de México 68; cualquier hex atribuido a Wyman necesitaría fuente.
- Papel picado: no se buscaron fuentes porque se descarta por cliché y por no tener relación con el giro de USERS. Si el equipo quisiera explorarlo, quedaría sin respaldo.
