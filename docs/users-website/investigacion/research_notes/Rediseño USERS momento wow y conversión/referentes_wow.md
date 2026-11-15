# Referentes de "momento wow" con material real de producto (2024–2026) — catálogo y patrones para USERS

> Notas de investigación (15-nov-2026). Alcance: sitios premiados o muy citados de estudios, empresas de software/producto y agencias que logran un momento memorable en móvil y desktop, con preferencia por material real de producto. Contexto del cliente: `REDESIGN_BRIEF.md` §0–6.
>
> Advertencia metodológica: las fichas de Awwwards dan premio, fecha, estudio, etiquetas, "highlighted elements" y puntuaciones del jurado (incluida *Responsive Design* y *WPO* = optimización de rendimiento), pero **no** dan pesos en KB ni LCP. Donde digo "proxy de móvil" uso la nota *Responsive Design* del Dev Award; "proxy de rendimiento" = nota *WPO*. No pude abrir los sitios en navegador real en esta sesión, así que la descripción de los primeros segundos proviene de la ficha del premio o del texto de la página, y se marca cuando no está verificada.

---

## ¿Qué sitios de referencia muestran evidencia de producto/UI de forma innovadora (por fuera vs. por dentro, demo en vivo en el hero, interfaz que se arma con scroll, UI flotante sin dispositivo, video de producto controlado por scroll)?

### Takeaway
Los premios "grandes" de Awwwards 2024–2026 (SOTM/SOTY) los ganan casi siempre piezas inmersivas 3D/lujo/portafolios de estudio, no sitios que muestran software real; los referentes útiles para USERS están en el nivel SOTD y en sitios SaaS muy citados por conversión: **Contra Project Calculator** (la herramienta *es* el hero), **Jeton** (UI de app real + morph desktop→móvil + flujo de 5 pasos jugable), **Telescope** ("App UI Parallax"), **Shopify Editions** (changelog de producto convertido en experiencia), **Samsara/Palantir** (footage del mundo real + dashboards = "por fuera y por dentro"), **NitroPack/Synthesia/Bubble** (el visitante ejecuta el producto en el hero) y **Linear** (UI real del producto como hero, sin dispositivo).

### Cited Findings

**Hallazgo estructural sobre los premios**
- La lista de Site of the Month de Awwwards (abr-2024 → oct-2026) está dominada por estudios inmersivos y marcas de lujo/entretenimiento: Active Theory (Santioni Spirits, oct-2026; Slosh Seltzer, jun-2024), Immersive Garden (5 SOTM: David Whyte dic-2024, su propio sitio ene-2025, Montfort jun-2025, Cartier ago-2025, GQ & AP mar-2026), Resn (Zentry ago-2024, Navigate abr-2025, Tracing Art jul-2025), Lusion (Oryzo AI, abr-2026), The First The Last (Son Daven jun-2026, ERA Residence ago-2026), Bruno Simon (portafolio, ene-2026). Los únicos SOTM ligados a "producto/marca digital" son Dropbox Brand (Daybreak, feb-2025), Anime.js (Julian Garnier, may-2025), Kriss.ai (Studio 28K, oct-2024) y The Renaissance Edition (Shopify Design, feb-2026) — [Awwwards Sites of the Month](https://www.awwwards.com/websites/sites_of_the_month/)
- Site of the Year 2025 aparece asociado en los listados de Awwwards a **Lando Norris (OFF+BRAND.)** y **Messenger (abeto)**; la maquetación del listado es ambigua, verificar antes de citar como hecho firme — [búsqueda Awwwards, listados con badge SOTY 2025](https://www.awwwards.com/websites/%2300ff00/?page=5); Igloo Inc y Lando Norris figuran marcados como SOTY en la página de SOTM — [Awwwards Sites of the Month](https://www.awwwards.com/websites/sites_of_the_month/)
- La colección "SaaS" de Awwwards solo muestra Honorable Mentions de 2020–2023 (Catalyze AI/Halo Lab 2023, 11sight/Lazarev 2022, Deva/UPQODE 2021, Eleken 2020) y ningún SOTD/SOTM: el software B2B "de verdad" casi no gana premios mayores — [Awwwards SaaS](https://www.awwwards.com/websites/saas/)
- La categoría "Product Honors" 2024–2026 de Awwwards (31 sitios en pág. 1) está llena de productos físicos/lujo (Lacoste, Max Mara, Girard-Perregaux, Meta Ray-Ban Display) y muy pocos productos de software: Contra Project Calculator, Jeton, Telescope, Osmo, Anime.js, Made With GSAP, Algo inside Figma, Trunk (basement studio) — [Awwwards Product Honors](https://www.awwwards.com/websites/winner_category_product/)

**Catálogo de referentes (ficha por sitio)**

1. **Contra — Project Rate & Hiring Calculator** · https://contra.com/project-rate-hiring-calculator/ · Unseen Studio · **Awwwards SOTD 26-ago-2024** (7.45/10; Dev 7.38) · Wow: la herramienta de cotización *es* el hero — "WebGL 3D Calculator (Hero Image)" + "Interactive Device Menu"; la propuesta es "Take the guesswork out of project-based hiring, optimize your budget". Etiquetas: Data Visualization, Sound-Audio, 3D, Microinteractions. Técnica: WebGL. Proxy móvil 7.40, WPO 7.60, Accesibilidad 6.80 (la más baja del lote). Paleta #111111 + #BA82E4 (oscuro + un acento) — [Awwwards: Contra Project Calculator](https://www.awwwards.com/sites/contra-project-calculator)
2. **Jeton** (eWallet) · https://jeton.com · Bürocratik · **Awwwards SOTD 27-ene-2025** (7.55; Dev 7.80) · Wow: home dirigida por scroll y una **transición que transforma desktop en móvil** ("desktop-to-mobile morphing transition") en la página de la tarjeta; animación de footer. Proxy móvil 8.20 (alto), Animaciones 8.20, WPO 7.80. Paleta de un solo color (#F73B20) — [Awwwards: Jeton](https://www.awwwards.com/sites/jeton). En la home actual: hero "One app for all needs" con dos tarjetas de entrada (Individual / Business), microcopy de fricción baja ("Takes about 3 minutes — no paperwork"), un **flujo de 5 pasos jugable (Account → Add → Method → Review → Done) con botón "Restart"**, widget de cambio de divisa y badges de tiendas — [jeton.com](https://jeton.com/)
3. **Telescope** (plataforma de recomendaciones) · https://telescope.fyi/ · Louis Paquet + KOKI-KIKO y otros · **Awwwards SOTD 15-jul-2025** (7.75; Dev 7.69) · Wow: "Zoom Scroll Intro", **"App UI Parallax (Scroll)"** (capas de la UI de la app separándose en parallax), "Zoom Text Parallax", menú que se transforma en footer. Etiquetas: Mobile & Apps, App Style, UI design. **WPO 8.40 (el mejor del lote)**, proxy móvil 7.60 — [Awwwards: Telescope](https://www.awwwards.com/sites/telescope)
4. **Dropbox Brand** · https://brand.dropbox.com/ · Daybreak Studio · **Awwwards SOTD 12-feb-2025 y SOTM feb-2025** (7.67; Dev 7.80) · Wow: el sistema de marca se *usa* en lugar de describirse — "Typography Widgets", "Motion Easing Demo", "Iconography Slot Machine", "Color System Showcase", "Logo Design Breakdown (Scroll)", "Motion Timeline (Scroll)". **Proxy móvil 8.60 (el más alto del lote)**, Animaciones 8.40, WPO 7.60 — [Awwwards: Dropbox Brand](https://www.awwwards.com/sites/dropbox-brand); SOTM — [Awwwards SOTM](https://www.awwwards.com/websites/sites_of_the_month/)
5. **The Renaissance Edition (Shopify Editions Winter '26)** · Shopify Design (in-house) · **Awwwards SOTM feb-2026** — [Awwwards SOTM](https://www.awwwards.com/websites/sites_of_the_month/) · Wow: changelog de 150+ novedades de producto convertido en recorrido por scroll, cada novedad ligada a una "pintura renacentista" 3D; paleta de dos colores (#F7F7EE / #292919); premio RGD 2026 in-house, con +3.5 M de sesiones reportadas y elogio del parallax por un juez — [RGD: The Renaissance Edition](https://rgd.ca/hiring-designers/award-winners/2026-in-house-award-winners/the-renaissance-edition). Técnica: un resumen de podcast menciona WebGL y Rive (no confirmado con fuente primaria) — [Podwise](https://podwise.ai/dashboard/episodes/7966313). Nota: usa imágenes generadas → el *concepto* (novedades reales como recorrido) es transferible, el material no.
6. **Shopify Editions Winter '25 ("Boring Edition")** · Shopify in-house · Wow: el concepto "aburrido" (layouts de web temprana tipo Craigslist) con un **toggle que cambia a un lado "no aburrido"**; 150+ videos; construido como tienda Hydrogen donde **se puede comprar y pagar dentro del propio sitio** (el producto demostrándose a sí mismo). Los videos se generaron con Midjourney y otras herramientas — [Shopify: how we built Boring Edition](https://www.shopify.com/news/how-we-built-boring-edition). Shopify Editions Summer '24 y Winter '24 tienen ficha en Awwwards — [Awwwards: Editions Summer '24](https://www.awwwards.com/sites/shopify-editions-summer-24)
7. **Terminal Industries** (logística de patios) · terminal-industries.com · REJOUICE® + PROPAGANDE · **Awwwards SOTD 3-sep-2025**; aparece como SOTM sep-2025 · (7.68; Dev 7.89; **Animaciones 8.80**, WPO 8.20, proxy móvil 7.80). Stack: Vue.js, CSS, Vercel. Etiquetas: Storytelling, Interaction Design. Un B2B industrial "aburrido" llevado a SOTM — [Awwwards: Terminal Industries](https://www.awwwards.com/sites/terminal-industries); [Awwwards SOTM](https://www.awwwards.com/websites/sites_of_the_month/). No se pudo confirmar si muestra UI real de su software.
8. **Linear** · https://linear.app/ · in-house · (sin premio verificado en esta sesión) · Wow: el hero es directamente **una vista real del producto** — la issue "DRV-8852 Faster app launch" con paginador "1 / 84", feed de actividad (issue creada desde Slack, triage automático de etiquetas, comentario, PR enlazado) y barra de propiedades; después un tablero Backlog/Todo/In Progress/Done y un hilo #product donde se le pide a "@Linear create issues". Es UI sin dispositivo ("device-less") que cuenta una historia de flujo de trabajo — [linear.app](https://linear.app/). No se pudo determinar si es imagen, video o HTML vivo.
9. **Samsara** (flotas) · Wow: **footage del mundo real + vistas de dashboard** — el patrón "por fuera y por dentro" más literal del lote — [Stan Vision: SaaS website design](https://www.stan.vision/journal/saas-website-design)
10. **Palantir** · demos reales de software + footage del mundo real — [Stan Vision](https://www.stan.vision/journal/saas-website-design)
11. **NitroPack** · hero interactivo: escribes tu URL, corre una prueba y ves aparecer resultados; la agencia autora reporta "roughly 23%" más conversión en dos semanas (dato propio, no auditado) — [Stan Vision](https://www.stan.vision/journal/saas-website-design)
12. **Synthesia** · el visitante ve generarse un video en vivo dentro de la página — [Stan Vision](https://www.stan.vision/journal/saas-website-design)
13. **Bubble** · ejemplo vivo de lo que construye el producto, partiendo de un prompt real — [Stan Vision](https://www.stan.vision/journal/saas-website-design)
14. **Vanta** · la UI del producto encabeza la página, con campo de email y CTA arriba — [Stan Vision](https://www.stan.vision/journal/saas-website-design)
15. **AlphaSense / Snyk / Tailscale / Stripe** · abren con animación real del producto (AlphaSense), flujos reales (Snyk, Tailscale), "UI visuals that show power rather than describe it" (Stripe) — [Stan Vision](https://www.stan.vision/journal/saas-website-design)
16. **Ramp** · contraejemplo deliberado: muestra personas reales "no dashboards floating in space" — [Stan Vision](https://www.stan.vision/journal/saas-website-design)
17. **Anime.js** · Julian Garnier · **Awwwards SOTM may-2025** + Developer Award · el sitio de una librería de animación donde la propia librería es la demo — [Awwwards Product Honors](https://www.awwwards.com/websites/winner_category_product/); [Awwwards SOTM](https://www.awwwards.com/websites/sites_of_the_month/)
18. **Osmo** · Ilja van Eck · **Awwwards SOTD 8-feb-2025** + Developer Award · plataforma de recursos para devs/diseñadores; producto digital premiado — [Awwwards Product Honors](https://www.awwwards.com/websites/winner_category_product/)
19. **Made With GSAP** · Michael Garcia · **Awwwards SOTD 1-abr-2025** — [Awwwards Product Honors](https://www.awwwards.com/websites/winner_category_product/)
20. **Kriss.ai** · Studio 28K · **Awwwards SOTM oct-2024** (producto de IA; técnica no verificada) — [Awwwards SOTM](https://www.awwwards.com/websites/sites_of_the_month/)
21. **Oryzo AI** · Lusion · **Awwwards SOTM abr-2026** (técnica no verificada; Lusion es estudio WebGL) — [Awwwards SOTM](https://www.awwwards.com/websites/sites_of_the_month/)
22. **Trunk** · basement studio · Awwwards Product Honors feb-2024 — [Awwwards Product Honors](https://www.awwwards.com/websites/winner_category_product/)
23. **Lando Norris** · OFF+BRAND. · SOTY 2025 (según listados; ver nota de ambigüedad arriba) — referente de *craft* de movimiento, no de producto — [Awwwards SOTM](https://www.awwwards.com/websites/sites_of_the_month/)

### Inferences
- Para el concepto **A ("por fuera y por dentro")** los referentes directos son Samsara/Palantir (mundo real + dashboard) y Jeton (desktop→móvil morph); para USERS el "mundo real" no puede ser footage (no existe fotografía real), pero sí **el sitio público del cliente** (Greek Gym, Las Frescas) como "fuera" y el admin/POS/cotizador como "dentro".
- Para el concepto **B ("el análisis empieza en el hero")** los referentes más fuertes son Contra Project Calculator, NitroPack y Jeton (flujo jugable de 5 pasos): en los tres el visitante *opera* algo en el primer viewport y el resultado es la conversión. Contra es además un caso premiado de "cotizador como hero", análogo directo al cotizador de Las Frescas.
- Dropbox Brand y Anime.js muestran que "dejar usar el sistema" (widgets, slot machine, demos de easing) gana premios con buena nota de móvil sin depender de 3D pesado; el equivalente USERS sería dejar tocar fragmentos reales del cotizador o del POS.
- Linear demuestra que una UI real, contada como narrativa de flujo (issue creada → triage → PR), es suficiente como hero si el contenido de la UI es legible y verosímil; para USERS eso implica recapturar en alta (los videos a 960 px son una limitante, ver brief §4).

### Gaps
- No verifiqué en navegador el comportamiento exacto de los primeros 3 segundos de ningún sitio; las descripciones vienen de fichas de premio y texto de página.
- No encontré fichas de Awwwards/FWA verificadas para Linear, Stripe, Raycast, Cursor, Mercury, Arc, Framer ni Apple (páginas de AirPods/iPhone con secuencias de imágenes en canvas, técnica popularizada ~2019–2021, anterior al rango). Son referentes muy citados pero quedaron sin fuente en esta sesión.
- No pude consultar FWA, CSSDA, SiteInspire ni Webby; `godly.website` redirige (301) a `recent.design`, que no menciona a Godly — no puedo confirmar si Godly sigue operando como galería.
- No encontré case study público de Rejouice sobre Terminal Industries ni confirmación de si muestra UI real.

---

## ¿Qué sitios logran el wow igual de bien en móvil (pensado para el pulgar, no un desktop reducido)?

### Takeaway
Con la nota *Responsive Design* del Dev Award de Awwwards como único proxy medible, los mejores del lote son **Dropbox Brand (8.60)**, **Jeton (8.20)** y **Terminal Industries (7.80)**; los heros WebGL "de vitrina" puntúan menos en responsive y accesibilidad (Contra 7.40 / 6.80). Jeton es el único que convierte el paso desktop→móvil en el propio momento wow.

### Cited Findings
- Dropbox Brand: Responsive Design 8.60, Animaciones 8.40, Accesibilidad 7.00 — [Awwwards: Dropbox Brand](https://www.awwwards.com/sites/dropbox-brand)
- Jeton: Responsive Design 8.20, Animaciones 8.20, Accesibilidad 7.40; destaca la transición "desktop-to-mobile morphing" — [Awwwards: Jeton](https://www.awwwards.com/sites/jeton)
- Terminal Industries: Responsive Design 7.80, Animaciones 8.80, Accesibilidad 7.00 — [Awwwards: Terminal Industries](https://www.awwwards.com/sites/terminal-industries)
- Telescope: Responsive Design 7.60, WPO 8.40; etiquetas "Mobile & Apps", "App Style" — [Awwwards: Telescope](https://www.awwwards.com/sites/telescope)
- Contra Project Calculator (hero WebGL 3D): Responsive Design 7.40, Accesibilidad 6.80, Usabilidad 7.00 — [Awwwards: Contra](https://www.awwwards.com/sites/contra-project-calculator)
- Jeton en móvil reduce fricción con microcopy ("Takes about 3 minutes — no paperwork"), dos tarjetas de entrada grandes y badges de App Store/Google Play repetidos — [jeton.com](https://jeton.com/)
- Afirmación de agencia (sin fuente externa): "para algunos equipos, 60–75% de las solicitudes de demo empiezan en móvil"; un CTA móvil persistente (sticky) subió 18% los trials de Zipchat en 10 días — [Stan Vision](https://www.stan.vision/journal/saas-website-design)

### Inferences
- Los sitios con mejor nota móvil basan el wow en **interacciones discretas y tocables** (widgets, slot machine, flujo por pasos, morph de layout), no en escenas 3D que dependen de cursor/hover. Para USERS, un selector de giro o un "abrir" el negocio con un toque/deslizamiento traduce mejor al pulgar que un efecto de hover.
- El morph desktop→móvil de Jeton es particularmente transferible: USERS puede mostrar la misma pantalla real (p. ej. el cotizador de Las Frescas) reacomodándose de escritorio a teléfono, lo cual además prueba una capacidad real (responsive) sin inventar nada.
- La accesibilidad es el punto débil sistemático de los sitios premiados (6.80–7.40 en todo el lote): es un diferenciador barato para USERS.

### Gaps
- Awwwards no publica una "nota móvil" separada; la ficha solo trae miniatura móvil. No hay datos de sesiones móviles ni de Core Web Vitals reales para estos sitios.
- No pude acceder a la colección "Mobile Excellence" de Awwwards en esta sesión.

---

## ¿Qué sitios de agencias/estudios convierten bien para servicios B2B sin dejar de ser de nivel premio?

### Takeaway
No encontré evidencia pública de conversión de sitios de estudios premiados: los SOTM de estudios (Immersive Garden, Akaru, The Line Studio, Lama Lama) son autorretratos de craft, no embudos B2B. La evidencia de conversión disponible viene de SaaS (reportada por agencias, no auditada) y apunta a: hero interactivo que ejecuta el producto, titular corto, captura real, cifra real arriba, CTA móvil persistente.

### Cited Findings
- Sitios propios de estudios con SOTM: Immersive Garden (ene-2025), The Line Studio (nov-2024), Akaru (abr-2024), Lama Lama (jul-2026) — [Awwwards SOTM](https://www.awwwards.com/websites/sites_of_the_month/)
- Cambiar un video de hero por una demo interactiva corta y subir números reales sobre el pliegue aumentó la activación "roughly a third" en la primera semana (cliente no nombrado) — [Stan Vision](https://www.stan.vision/journal/saas-website-design)
- GoAudience: titular de 14 → 6 palabras, +27% clics a demo en 9 días; rediseño −18% rebote — [Stan Vision](https://www.stan.vision/journal/saas-website-design)
- Fintech no nombrada: cifra real en el hero + titular de 6 palabras + **captura real** → +32% registros la primera semana — [Stan Vision](https://www.stan.vision/journal/saas-website-design)
- Casi la mitad de visitantes de un rediseño fintech nunca llegó al CTA del hero — [Stan Vision](https://www.stan.vision/journal/saas-website-design)
- NitroPack (hero "pon tu URL y míralo correr"): ~+23% conversiones en dos semanas — [Stan Vision](https://www.stan.vision/journal/saas-website-design)
- Personalizar el mensaje y visual del hero según tipo de visitante produjo un "measurable conversion lift" sin cifra — [Stan Vision](https://www.stan.vision/journal/saas-website-design)
- Cargas > 6 s "se leen como rotas"; se recomienda < 2 s — [Stan Vision](https://www.stan.vision/journal/saas-website-design)
- Contra (marketplace de freelancers) usa una herramienta de cálculo de tarifas premiada como pieza de captación — [Awwwards: Contra](https://www.awwwards.com/sites/contra-project-calculator)
- Jeton pone dos entradas segmentadas (Individual / Business) en el hero — segmentación como primer gesto — [jeton.com](https://jeton.com/)

### Inferences
- El modelo "premiable y que convierte" para USERS no es el sitio de estudio-portafolio, sino el de **herramienta-como-marketing** (Contra Calculator, NitroPack): una pieza interactiva útil cuya salida es el lead. Esto respalda el concepto B (giro → análisis) y el uso del cotizador real de Las Frescas como demostración.
- La segmentación de Jeton (dos tarjetas) es la versión mínima del "elige tu giro" del concepto B, y funciona sin tocar el Motor si cada opción solo reconfigura el hero y enlaza a `/analisis`.

### Gaps
- Todas las cifras de conversión provienen de una sola agencia (Stan Vision) que reporta resultados de sus propios clientes sin metodología; tratarlas como direccionales, no como benchmarks.
- No encontré datos de conversión de sitios de estudios/agencias premiados ni casos LatAm/México en esta sesión.

---

## ¿Qué técnicas dan más wow por kilobyte?

### Takeaway
Entre los premiados del lote, la mejor nota de rendimiento (WPO) la tienen experiencias de **parallax/zoom por scroll sobre UI y tipografía** (Telescope 8.40, Terminal Industries 8.20 con Vue + CSS), por encima de los heros WebGL 3D (Contra 7.60) e interacciones ricas de marca (Dropbox 7.60). Las demos interactivas en HTML (flujos por pasos, widgets) dan wow sin assets pesados.

### Cited Findings
- WPO (optimización de rendimiento) por sitio: Telescope 8.40; Terminal Industries 8.20 (stack Vue.js + CSS + Vercel); Jeton 7.80; Dropbox Brand 7.60; Contra 7.60 — [Telescope](https://www.awwwards.com/sites/telescope); [Terminal Industries](https://www.awwwards.com/sites/terminal-industries); [Jeton](https://www.awwwards.com/sites/jeton); [Dropbox Brand](https://www.awwwards.com/sites/dropbox-brand); [Contra](https://www.awwwards.com/sites/contra-project-calculator)
- Telescope logra el wow con "Zoom Scroll Intro", "App UI Parallax" y "Zoom Text Parallax" — capas de UI y texto, no escenas 3D — [Awwwards: Telescope](https://www.awwwards.com/sites/telescope)
- Shopify Winter '25 apostó por layouts tipo web temprana y un toggle, pero cargó 150+ videos — [Shopify](https://www.shopify.com/news/how-we-built-boring-edition)
- Concepto con frames de render ligados al scroll mediante GSAP (More Nutrition, SOTD nov-2025) — [Awwwards: More Nutrition](https://www.awwwards.com/more-nutrition-you-deserve-more.html)
- Un founder con > 6 s de carga y < 1% de registro mejoró al reemplazar el video del hero por una demo interactiva corta — [Stan Vision](https://www.stan.vision/journal/saas-website-design)

### Inferences
- Para USERS (sin librerías hoy, ver brief §7), el mejor wow/KB probable es: **capturas reales en alta como capas HTML/imagen + parallax/zoom con CSS scroll-driven animations** (patrón Telescope), **morph de layout desktop→móvil** (patrón Jeton; implementable con View Transitions o transformaciones CSS) y **una micro-demo HTML tocable** (patrón Jeton 5 pasos / NitroPack). Video controlado por scroll y secuencias de imágenes en canvas (patrón Apple/More Nutrition) son más caros: muchos frames o un video con keyframes densos, que choca con LCP < 2.5 s en 4G.
- WebGL 3D (Contra) da wow pero baja accesibilidad/usabilidad y añadiría Three.js (requiere autorización).

### Gaps
- No hay pesos de página, LCP ni INP publicados para ninguno de estos sitios; la nota WPO es una evaluación subjetiva del jurado, no una medición.
- El análisis de técnica de scroll-driven animations / View Transitions en Safari/Firefox 2026 corresponde a otra línea de investigación (brief §11.5) y no se verificó aquí.

---

## ¿Qué patrones son transferibles a USERS y cuáles ya son clichés?

### Takeaway
Transferibles: herramienta-como-hero, UI real sin dispositivo contando un flujo, morph desktop→móvil, capas de UI en parallax, segmentación en el primer gesto, changelog/evidencia real convertida en recorrido. Clichés a evitar: oscuro + un único acento neón, gradientes ambientales con spotlight de cursor, blobs/escenas 3D genéricas, marquees de logos, metadatos en monoespaciada numerados.

### Cited Findings
- El estilo "Linear Modern" se describe ya como plantilla reproducible: modo oscuro, "ambient gradient blobs", spotlights que siguen al mouse y microinteracciones, modelado en Linear, Vercel o Raycast — [FindSkill: Linear Modern Design](https://findskill.ai/skills/design-media/linear-modern-design/); y existen componentes listos de "god rays"/shaders para heros en 21st.dev — [21st.dev God Rays](https://21st.dev/@paper-design/components/god-rays-linear)
- Abundan en Awwwards colecciones de efectos de cursor en hero ("flashlight following the cursor", "giant cursor hover") — [Awwwards inspiración: flashlight cursor](https://www.awwwards.com/inspiration/flashlight-following-the-cursor-on-hero-killian-herzer-1)
- Paletas de premiados del lote: Contra #111111 + #BA82E4 (negro + un acento); Jeton monocromo #F73B20; Dropbox #0061FE + #1A1918; Renaissance #F7F7EE + #292919 (dos tonos cálidos) — [Contra](https://www.awwwards.com/sites/contra-project-calculator); [Jeton](https://www.awwwards.com/sites/jeton); [Dropbox Brand](https://www.awwwards.com/sites/dropbox-brand); [Search: Renaissance Edition](https://www.awwwards.com/sites/the-renaissance-edition)
- El brief de USERS ya identifica como defaults rechazados: casi negro + verde ácido, eyebrows en mayúsculas con tracking, metadatos en monoespaciada, numeración 01/02/03 sin secuencia, flecha "→" en cada botón, capturas en marcos finos — `REDESIGN_BRIEF.md` §5 (documento interno)
- Ramp evita "dashboards floating in space" a favor de personas reales; Zscaler es criticado por fotografía lifestyle en vez de producto — [Stan Vision](https://www.stan.vision/journal/saas-website-design)

### Inferences
**Patrones transferibles (con material real de USERS):**
1. *Herramienta como hero* (Contra, NitroPack, Jeton): "¿Qué tipo de negocio tienes?" o una versión tocable del cotizador de Las Frescas; la salida conduce a `/analisis`.
2. *Por fuera / por dentro* (Samsara, Palantir): sitio público de Greek Gym → al deslizar/hacer scroll se "abre" y aparece su admin/POS real. Material existente: video sitio (35.7 s) + video admin (38.2 s).
3. *Morph desktop→móvil* (Jeton): la misma pantalla real se reacomoda a teléfono — prueba capacidad sin inventar.
4. *Capas de UI en parallax/zoom* (Telescope): descomponer una captura real (header, tarjetas de membresía, ticket del POS) en 3–4 capas con CSS scroll-driven; el mejor WPO del lote.
5. *UI sin dispositivo contando un flujo* (Linear): un recorrido "llega un cliente → cotiza → paga → corte de caja" con pantallas reales legibles (concepto C).
6. *Dejar usar el sistema* (Dropbox Brand, Anime.js): fragmentos tocables (elegir sabores en el cotizador, agregar un producto al ticket).
7. *Segmentación en el primer gesto* (Jeton: Individual/Business).

**Clichés 2024–2026 a evitar:** fondo casi negro + un único acento neón (incluido el verde sobre negro); gradientes/"god rays" y spotlight de cursor estilo Linear/Vercel; blobs y escenas 3D abstractas sin relación con el producto; marquees infinitos de logos; mockups de dispositivo flotantes con dashboards inventados; metadatos en monoespaciada + numeración decorativa; fade-up en cada sección; efectos que dependen del hover (no existen en móvil).

### Gaps
- No encontré un estudio cuantitativo sobre qué patrones visuales están "saturados" en 2026; la clasificación de clichés es inferencial (componentes listos en marketplaces + recurrencia en galerías + diagnóstico del propio brief).
- No pude verificar la incidencia del "marquee de logos" ni del "neón verde" con conteos en galerías.
