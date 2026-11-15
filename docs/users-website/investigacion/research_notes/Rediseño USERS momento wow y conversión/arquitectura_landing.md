# Arquitectura de información de homepages que convierten para estudios de tecnología que venden a PyMEs

> Notas de investigación para el rediseño de users.mx. Fecha: 2026-11-15.
> Contexto del cliente: `REDESIGN_BRIEF.md` §0–3 y §9 (estudio para PyMEs mexicanas; conversión primaria `/analisis`, secundaria WhatsApp; 3 casos reales: Greek Gym, Las Frescas y Llevelín, este último marcado "próximo lanzamiento"; testimonios por confirmar; borrador de orden: hero → prueba compacta → qué cambia → proyectos → cómo trabajamos → quién está detrás → testimonios → FAQ → cierre).
>
> **Advertencia de calidad de evidencia:** casi no existe investigación controlada e independiente sobre la arquitectura de homepages de agencias. La evidencia más sólida es (1) eyetracking de NN/g (2018), (2) los datos observacionales de Unbounce (2024), (3) las encuestas a compradores de Wynter (2024–2025) y Clutch (2020). Lo demás son pruebas A/B publicadas por proveedores, a menudo con muestras chicas o sin publicar, o guías de agencias (opinión). Lo indico en cada hallazgo. CXL (estudio de social proof y artículo above-the-fold) devolvió 403 y no pude leer el original; uso solo lo que aparece en extractos de búsqueda.

## ¿Qué orden de secciones maximiza la conversión en compras consideradas de servicios B2B/PyME? (incluye marcos narrativos y largo de página)

### Takeaway
No hay evidencia experimental de un orden "óptimo" universal; lo que sí está respaldado es (1) que la atención se concentra en las dos primeras pantallas, así que problema/propuesta y prueba deben ir arriba; (2) que el comprador descarta proveedores cuya propuesta no puede mapear a su problema, lo cual favorece abrir con el problema/resultado y no con servicios; y (3) que en ofertas complejas la página larga con el CTA reforzado después de la explicación puede superar a la versión corta. El orden del borrador de USERS (comprensión → deseo → confianza → evidencia → conversión) es coherente con StoryBrand y con lo que hacen los benchmarks; el ajuste que más respaldo tiene es meter prueba real muy arriba y mantener el texto simple.

### Cited Findings
**Atención y scroll**
- En eyetracking (120 participantes, más de 130,000 fijaciones, pantallas 1920×1080, 2018), el 57% del tiempo de visualización cae en la primera pantalla (era 80% en 2010), el 74% en las dos primeras y el 81% en las tres primeras. La segunda pantalla recibe ~17%. NN/g recomienda poner arriba el contenido de mayor prioridad y los CTA principales, usar encabezados visualmente distintos para que se identifiquen las secciones y evitar "falsos fondos" (señalar que hay más contenido abajo). **Estudio de 2018 (anterior al rango preferido) y hecho en desktop.** — [NN/g, Scrolling and Attention (2018)](https://www.nngroup.com/articles/scrolling-and-attention/)
- NN/g resume que la gente sí hace scroll, pero solo si lo que ve arriba promete lo suficiente (cita secundaria de su trabajo sobre information foraging). — [NN/g video: Do People Scroll?](https://www.nngroup.com/videos/scrolling-information-foraging/)
- Según NN/g, la homepage debe comunicar la propuesta de valor, normalmente con un tagline descriptivo y contenido potente en el hero, y responder "¿por qué elegir esta empresa y no otra?". — [NN/g, Homepage design principles](https://nngroup.com/articles/homepage-design-principles/) (visto vía extracto de búsqueda)

**Qué busca el comprador (orden problema → resultado)**
- Encuesta de Wynter a 100 CMOs B2B SaaS de empresas con más de US$50M (publicada en junio de 2025): el 100% visita el sitio del proveedor antes de decidir; el 72% empieza en comunidades de pares; el 54% revisa sitios de reseñas. Lo que buscan en el sitio es una declaración clara de *su* problema y de cómo se resuelve, más evidencia de que la solución es distinta. El principal motivo de descarte es una propuesta de valor vaga. Cita textual de un comprador: "If I can't map their solution to my problem from the website alone, I'll skip the demo". Errores comunes: hablar de funciones en vez de resultados, hablar de uno mismo y usar jerga. **Ojo: la muestra son empresas grandes de software, no PyMEs.** — [Wynter, Why your website is the dealbreaker (2025)](https://wynter.com/post/why-your-website-is-the-dealbreaker)
- Estudio de Wynter de 2024: el 97% de los compradores revisa el sitio del proveedor y el 81% mira reseñas de terceros. — [Wynter, B2B buyer journey 2024](https://wynter.com/post/how-b2b-saas-marketing-leaders-buy-2024)

**Simplicidad del texto (relevante para un dueño de PyME no técnico)**
- Unbounce, Conversion Benchmark Report 2024 (más de 41K landing pages y 57M conversiones, del 23 de julio de 2023 al 23 de julio de 2024): las páginas con nivel de lectura de 5.º a 7.º grado convierten al 11.1%, frente a 7.1% en 8.º–9.º grado y 5.3% con lenguaje "profesional". Factores con correlación negativa: palabras difíciles (−24.3%), tiempo de lectura (−19.4%) y número de palabras (−18.6%). **Son correlaciones observacionales, no causalidad, y las landing pages no son homepages.** — [Unbounce Conversion Benchmark Report](https://unbounce.com/conversion-benchmark-report/?trk=s-bl); [PR Newswire, 2024](https://prnewswire.com/news-releases/unbounces-2024-conversion-benchmark-report-proves-that-attention-spans-are-declining-and-so-are-conversion-rates-302239407.html)
- El informe de Unbounce de 2020 decía que las páginas cortas tienden a convertir mejor, pero que muchas industrias tienen "sweet spots" por encima de 200 palabras. **De 2020.** — [Unbounce 2020](https://unbounce.com/conversion-benchmark-report-2020/)

**Largo de página en ofertas complejas**
- Prueba citada de forma recurrente: mover el CTA debajo del fold en una página larga para una oferta compleja dio +304% de conversión (alrededor de 100 conversiones, 98% de confianza). Michael Aagaard lo atribuye a la relación entre la complejidad de la oferta y la ubicación del CTA. **Es una prueba antigua (~2013) y única, con atribución en conflicto:** HubSpot la atribuye a Aagaard/ContentVerve y Econsultancy la describe bajo "Florida Tix". El propio Aagaard dice haber visto ganar tanto el CTA arriba como el CTA abajo. — [HubSpot](https://blog.hubspot.com/marketing/landing-page-best-practices-test); [Econsultancy](https://econsultancy.com/six-useful-case-studies-on-where-to-place-your-cta-to-maximise-conversions/); [New Breed](https://www.newbreedrevenue.com/blog/form-below-the-fold)
- MarketingExperiments reportó +20% con el CTA debajo del fold, pero en la misma prueba agregaron copy largo, así que el efecto no queda aislado. **Antiguo.** — [Instapage](https://instapage.com/blog/call-to-action-above-or-below-fold); [MarketingExperiments](https://marketingexperiments.com/value-proposition/call-to-action-location)

**Marcos narrativos**
- StoryBrand (Miller y Peterson, *Marketing Made Simple*): las guías derivadas describen un wireframe que arranca con el header (todo lo visible arriba del fold), sigue con los "stakes" (lo que el cliente arriesga si no actúa, en bullets de problemas), la propuesta de valor (~3 beneficios escaneables), el "guía" (empatía + autoridad: logos, premios, testimonios), el plan (proceso simple de 3 pasos) y los CTA, y termina con un "junk drawer" (footer). El número de secciones varía entre fuentes (7, 9 o 10), y una guía dice que fuera del header primero y el junk drawer al final, el orden se puede ajustar. **Fuentes secundarias (agencias y vendedores de plantillas). No encontré evidencia experimental publicada del marco.** — [Connective Web Design](https://connectivewebdesign.com/blog/storybrand-framework); [Elementor](https://elementor.com/blog/storybrand-website-examples/); [Chatterbuzz](https://www.chatterbuzzmedia.com/blog/storybrand-framework-landing-page/)
- Patrón problema → agitación en un benchmark real de PyMEs (contratistas): Hook Agency pone una sección de problema justo después de los logos ("Most contractors don't have a lead problem. They have a presence problem.", con tres puntos numerados) antes del proceso y de la prueba. — [hookagency.com](https://hookagency.com/) (revisado el 2026-11-15)

### Inferences
- Orden recomendado para USERS, refinando el §9 del brief: **(1) Hero/wow con headline + CTA "Analizar mi negocio" + WhatsApp + una prueba visual real (video/captura de un caso) → (2) prueba compacta (nombres/imágenes de los 3 negocios, sin logos inventados) → (3) "lo que cambia en tu negocio" (3 resultados, formulados como problemas que el dueño reconoce: el ingrediente PAS/stakes) → (4) proyectos reales por fuera y por dentro → (5) cómo trabajamos (4 pasos, con qué entrega el cliente y qué recibe) → (6) Haza → (7) testimonios solo si están autorizados → (8) FAQ de objeciones → (9) cierre con CTA doble.** Coincide con StoryBrand (stakes → guía → plan → CTA) y con el patrón Hook/Designjoy.
- Como el 74% de la atención cae en las dos primeras pantallas, las secciones 1–2 (y el arranque de la 3) cargan casi todo el peso. Conviene que la prueba real aparezca dentro de la segunda pantalla en móvil, no hasta la sección 4.
- Una página larga es apropiada para una compra considerada como software a la medida, siempre que cada sección se escanee rápido (encabezados distintivos, texto de lectura simple). El dato de Unbounce sugiere mantener el texto en lenguaje de "secundaria", no de consultoría.
- JTBD encaja como lente de copy en la sección 3: describir el "trabajo" que el dueño quiere resolver (cotizar sin perder horas en WhatsApp, cuadrar la caja, que lo encuentren). Las Frescas y Greek Gym ya son historias de ese tipo.

### Gaps
- No encontré pruebas A/B ni estudios publicados que comparen órdenes de secciones en homepages de agencias o estudios. Todo orden "óptimo" es inferencia.
- No encontré evidencia experimental publicada sobre la efectividad de StoryBrand, PAS o JTBD como estructura de página; solo guías de practicantes. Tampoco revisé fuentes primarias de PAS/JTBD (Copyhackers, Christensen) en esta sesión.
- Los datos de Wynter son de compradores SaaS grandes; no hay datos equivalentes para dueños de PyMEs mexicanas.
- El estudio de NN/g es de desktop; no encontré una versión móvil actualizada con porcentajes.

## ¿Cuántos CTA, dónde y con qué copy? (primario diagnóstico vs WhatsApp, sticky en móvil)

### Takeaway
Los benchmarks repiten **un CTA primario único** (mismo texto) arriba, a mitad de página y al cierre, más CTA secundarios de exploración ("ver casos"). En ofertas complejas conviene repetir el CTA después de la explicación. Un CTA de diagnóstico o auditoría como "primer paso de bajo riesgo" ya lo usan agencias líderes (Flow Ninja: "Scan my website" / "Get free website audit"). El texto en primera persona ("Analizar **mi** negocio") tiene evidencia favorable pero antigua e inconsistente. El sticky en móvil muestra mejoras moderadas y consistentes en e-commerce, sin datos para servicios.

### Cited Findings
- NN/g recomienda mantener los CTA principales arriba del fold (2018). — [NN/g](https://www.nngroup.com/articles/scrolling-and-attention/)
- Ubicación de CTA según StoryBrand (guía secundaria): arriba del fold en el hero, después del plan, al final de la página y en la navegación. — [Chatterbuzz](https://www.chatterbuzzmedia.com/blog/storybrand-framework-landing-page/)
- Conteos reales (revisados el 2026-11-15; los resúmenes automáticos pueden omitir elementos):
  - Designjoy: unas 10 instancias de CTA con dos rutas: "Start today/Join" (compra) y "Book a call" / "Book a 15-min intro call" (conversación), más la alternativa "Prefer to email?" al cierre. — [designjoy.co](https://www.designjoy.co/)
  - Hook Agency: el primario "Book an Intro Call" aparece en el hero (dos veces) y en el cierre; los secundarios son "View Contractor Results", "More Case Studies", "See All Reviews" y "Package Options? Talk to Sales". — [hookagency.com](https://hookagency.com/)
  - Flow Ninja: hero con campo de URL + "Scan my website" (diagnóstico) y el enlace "Talk to a strategist"; "Free strategy call" unas 5 veces; bloque de auditoría gratuita ("See your website the way a senior strategist does" → "Get free website audit") con un score de ejemplo (69, 26 issues) antes del cierre. — [flowninja.com](https://www.flowninja.com/)
  - thoughtbot: "Let's talk" arriba y abajo, con ~16 CTA en total (muchos de contenido). — [thoughtbot.com](https://thoughtbot.com/)
  - Atomic Object: "Tell Us About Your Project" dos veces + "Contact Us" en el header. — [atomicobject.com](https://atomicobject.com/)
  - Scorpion: "Show Me How" (hero) y "Schedule Consultation" (cierre) llevan a la misma página de inicio. — [scorpion.co](https://www.scorpion.co/)
- Copy en primera persona: Michael Aagaard reportó +90% de clics con "Start **my** free trial" frente a "your" en una landing de Unbounce, y dijo haber visto mejoras de 30–90% en varios sitios. Joanna Wiebe reportó +24% con primera persona en otro cliente. Hay un contraejemplo de la misma época: en una página de pago, la versión "your" rindió cerca de 25% menos (fuente secundaria). **Pruebas de ~2012–2014, anteriores al rango preferido; el tamaño del efecto varía según audiencia y contexto.** — [Practical Ecommerce](https://www.practicalecommerce.com/Drive-Ecommerce-Conversions-with-First-person-Statements); [Review42](https://resources.review42.com/call-to-action-tips/); [Mailblaze](https://mailblaze.com/thinking/email-cta-copy-first-person-second-person)
- Sticky CTA en móvil (casi todo e-commerce, publicado por proveedores): VWO/U-Digital con botón sticky abajo en la página de producto, ~7,200 visitantes en ~23 días, +21.46% de CTR al carrito en móvil; Blend Commerce +7.17% de conversión con CTA sticky en la página de producto (2 semanas) y +7% con sticky abajo vs arriba en móvil (2025); AB Tasty/Ünkut +55% de clics al CTA y +7% de transacciones; Convertica +252.9% en móvil sin cambio en desktop, sin publicar la línea base. **Lo realista parece ser una mejora de un dígito; las cifras grandes vienen de bases chicas o no publicadas.** — [casestudies.com/VWO](https://www.casestudies.com/company/vwo/case-study/u-digital-achieved-a-higher-click-through-rate-to-cart-on-mobile); [Blend Commerce](https://blendcommerce.com/en-gb/blogs/ab-tests-shopify/7-17-increase-in-conversion-rate); [Blend Commerce sticky abajo vs arriba](https://blendcommerce.com/blogs/ab-tests-shopify/better-placed-sticky-add-to-cart-product-page-conversion); [AB Tasty](https://www.abtasty.com/blog/mobile-stick-to-scroll/); [Convertica](https://convertica.org/ecommerce-case-study-sticky-cta/)
- CTA tipo quiz/diagnóstico frente a formulario (datos de proveedores): Interact reporta 40.1% de inicio-a-lead en quizzes, estable desde 2014; el benchmark de ConvertFlow de septiembre de 2026 (1,063 campañas) da 11.28% de visitantes-a-lead en landing pages de quiz; una prueba de Marquiz con 226 visitantes dio 7.9% con quiz frente a 0.88% con formulario estático. **Fuentes con conflicto de interés, definiciones de "conversión" no comparables y muestras chicas.** — [Interact](https://tryinteract.com/blog/quiz-conversion-rate-report/); [ConvertFlow](https://www.convertflow.com/benchmark-reports/lead-generation-quiz-funnel-benchmark-september-2026); [Marquiz](https://www.marquiz.io/blog/cabinetry-hardware-leads)

### Inferences
- Para USERS: **un solo CTA primario con el mismo texto en toda la página ("Analizar mi negocio")** en el hero, después de los proyectos, después del proceso y en el cierre (4–5 apariciones), más **WhatsApp como secundario visible pero de menor peso visual** (hero y cierre, y quizá junto a Haza, como hace Designjoy con "Prefer to email?"). Los CTA terciarios de exploración ("Ver el proyecto") van dentro de los casos.
- El análisis de `/analisis` funciona como el "Scan my website" de Flow Ninja: un primer paso de bajo compromiso que entrega valor. El copy debería decir qué obtiene el dueño y cuánto tarda (ej. "Analizar mi negocio · 3 min, sin costo"). La duración y el "sin costo" deben ser verdaderos; hay que verificarlo contra el flujo real de 5 pasos y 12 preguntas.
- "Analizar mi negocio" (primera persona, verbo concreto, resultado) es mejor apuesta que "Contáctanos" según el patrón de Aagaard/Wiebe y porque los benchmarks evitan "Contact" como CTA primario (Hook: "Book an Intro Call"; Flow Ninja: "Free strategy call"; Designjoy: "Book a 15-min intro call"). Pero la evidencia es antigua y debería validarse con analítica propia (GA4 ya existe).
- Barra sticky en móvil: es razonable probarla (Analizar + ícono de WhatsApp) mostrándola solo después de salir del hero, para no tapar el momento wow. La evidencia es de e-commerce, así que hay que medirla.

### Gaps
- No encontré pruebas publicadas de sticky CTA en sitios de servicios o agencias, ni pruebas de "CTA de diagnóstico vs contacto" en agencias.
- No encontré datos sobre botón de WhatsApp frente a formulario en LatAm/México con metodología verificable.
- No encontré evidencia controlada sobre el número óptimo de CTA en una homepage de servicios.

## ¿Cómo estructurar la prueba social con pocos casos? (casos vs logos vs testimonios vs fundador, y resultados sin métricas inventadas)

### Takeaway
Los compradores ponen los casos de estudio y testimonios casi al mismo nivel que la transparencia de costos. Los benchmarks combinan casos profundos con testimonios con nombre y foto. Con 3 casos, la estrategia de los benchmarks chicos (Designjoy, un solo operador) es apoyarse en la **presencia del fundador + trabajo real visible + claridad de proceso y riesgo**, y no en volumen de logos. Los "resultados" pueden expresarse como alcance funcional verificable (qué se construyó, qué hace ahora el cliente solo) en lugar de porcentajes.

### Cited Findings
- Encuesta de Clutch (451 personas que contrataron un proveedor de servicios o software en los últimos 12 meses, febrero de 2020): el elemento más importante del sitio es la información de costos transparente (25%), seguida de casos de estudio/testimonios (23%) y acceso inmediato a información (17%). **De 2020.** — [Clutch press release](https://clutch.co/press-releases/b2b-buyers-most-concerned-about-transparent-costs-b2b-companies-websites)
- Estudio de eyetracking de CXL: los testimonios con foto generan recuerdo significativamente mayor (p = 0.0035) y retienen la atención más tiempo. **Solo pude ver el extracto; el original devolvió 403. Sin año confirmado.** — [CXL, Which types of social proof work best](https://cxl.com/research-study/social-proof/)
- BrightLocal (citado por un tercero): el 48% de los consumidores dice que las reseñas de personas con nombre les hacen sentir más positivos sobre un negocio (2024, frente a 40% en 2023). **Fuente secundaria.** — [Ryviu](https://www.ryviu.com/blog/the-impact-of-real-names-photos-and-context-on-testimonial-credibility)
- Wynter 2025: el 54% revisa sitios de reseñas (G2) y el 81% (2024) mira reseñas de terceros; las reseñas externas pesan como validación. — [Wynter 2025](https://wynter.com/post/why-your-website-is-the-dealbreaker); [Wynter 2024](https://wynter.com/post/how-b2b-saas-marketing-leaders-buy-2024)
- Un blog atribuye a Clutch (2025) que el 78% examina el portafolio antes de pedir cotización. **No verificado contra Clutch; tratar como no confirmado.** — [migliore-agenzia](https://migliore-agenzia.pages.dev/en/blog/how-to-evaluate-marketing-agency-portfolio-10-things-to-check/)
- Una fuente advierte que un muro o slider de testimonios que se ven y suenan igual no genera confianza (opinión). — [designproject.io](https://designproject.io/blog/incorporating-social-proof-testimonials-case-studies-and-logos/)
- Benchmarks con poca prueba o con un fundador visible:
  - Designjoy: dice explícitamente que desde 2017 lo opera solo Brett, sin outsourcing; usa dos testimonios (uno de Kevin O'Leary), una fila de logos, insignias de Product Hunt y un enlace "See recent work" a un prototipo en Figma. Un análisis de terceros señala que los premios en la home ayudan a justificar internamente el presupuesto. — [designjoy.co](https://www.designjoy.co/); [Nanoglobals](https://nanoglobals.com/productized-service-websites/)
  - thoughtbot abre con **un solo caso destacado** (CloseKnit Health) con cita de un cliente con nombre y cargo justo después del hero, antes del logo wall. — [thoughtbot.com](https://thoughtbot.com/)
  - Hook Agency usa testimonios en video con nombre, un bloque de 185+ reseñas de cinco estrellas, 5 casos con los servicios prestados y un "Golden Rule Pledge" firmado por los fundadores. — [hookagency.com](https://hookagency.com/)
  - Atomic Object publica rangos de costo reales (proyectos de 3 a 18+ meses, de US$50k a más de US$1M), una forma de prueba por transparencia y no por métricas. — [atomicobject.com](https://atomicobject.com/)

### Inferences
- Con 3 casos, el formato de thoughtbot aplica bien: **un caso protagonista arriba** (Las Frescas o Greek Gym, sin que domine, como pide el brief) y luego los tres con el mismo peso.
- Cada caso se presenta como **antes → qué construimos → qué hace ahora el negocio** en términos funcionales verificables: "el cliente arma su cotización solo antes de escribir", "dos sucursales con caja, inventario y corte de caja en un sistema con tres perfiles". Es "outcome" sin cifras inventadas, alineado con §3 del brief.
- Mostrar "por fuera y por dentro" (sitio + sistema admin en video real) es en sí una prueba fuerte que sustituye volumen: demuestra capacidad en lugar de afirmarla.
- Llevelín se puede usar como prueba de capacidad en POS (clips de caja e inventario) con la etiqueta "Próximo lanzamiento", sin URL y sin cifras del clip de reporte.
- Con pocos testimonios, un testimonio real con nombre, negocio y foto vale más que varios anónimos (CXL, BrightLocal). Si no están autorizados, es mejor omitir la sección (el brief ya lo prevé) que mostrar citas débiles.
- La presencia de Haza (foto real, nombre, "hablas directamente conmigo") funciona como la de Brett en Designjoy: convierte el "somos pocos" en una ventaja de trato directo.
- Rangos de inversión o tiempos reales, si Haza los autoriza, darían prueba por transparencia; Clutch pone la transparencia de costos en el primer lugar (25%). Decisión abierta: el brief saca los precios de la home.

### Gaps
- No encontré estudios que comparen directamente casos vs logos vs testimonios vs fundador en conversión de agencias.
- No pude leer el estudio de CXL completo (403), así que no tengo su metodología ni su año.
- No encontré datos específicos de compradores PyME mexicanos sobre qué prueba valoran (por ejemplo, el peso de "conocer al dueño" frente a los casos).

## ¿Qué va arriba del fold en móvil?

### Takeaway
En la primera pantalla de móvil deben caber: qué hacen y para quién (headline + subheadline concreto), el CTA primario y, de preferencia, un acceso a WhatsApp, más una señal de prueba real (imagen o video de un proyecto real o nombres de clientes). La primera pantalla concentra la mayor atención y define si la gente sigue bajando. La evidencia específica de móvil es débil; lo que hay sale de desktop y de práctica de la industria.

### Cited Findings
- El 57% del tiempo de visualización cae en la primera pantalla y más del 65% de esa atención se concentra en su mitad superior (desktop, 2018). — [NN/g](https://www.nngroup.com/articles/scrolling-and-attention/)
- La homepage debe comunicar la propuesta de valor con un tagline descriptivo en el hero. — [NN/g, Homepage design principles](https://nngroup.com/articles/homepage-design-principles/)
- Práctica de la industria (no NN/g): en móvil, layouts "text-first" en los que el headline y la propuesta se rinden primero, y CTA primario dentro de la primera pantalla porque no se controla el fold en todos los dispositivos. — [Adwave](https://adwave.com/resources/mobile-first-website-design); [Glance](https://thisisglance.com/learning-centre/what-information-should-go-above-the-fold)
- Benchmarks del hero:
  - Hook Agency: headline de prueba social ("Join 100s of satisfied contractors"), subheadline con el problema (competidores que te ganan en Google o en búsqueda con IA), dos CTA ("Book an Intro Call" / "View Contractor Results") y tres headshots de clientes. — [hookagency.com](https://hookagency.com/)
  - Flow Ninja: "Website operator for marketing teams." + subheadline concreto + campo de URL de diagnóstico ("Scan my website") + "Talk to a strategist". — [flowninja.com](https://www.flowninja.com/)
  - Designjoy: "Design subscriptions for everyone" + "Pause or cancel anytime" (reductor de riesgo pegado al headline) + "Book a 15-min intro call". — [designjoy.co](https://www.designjoy.co/)
  - Atomic Object: "Custom Software Development + Design." (categoría explícita) + "Tell Us About Your Project". — [atomicobject.com](https://atomicobject.com/)
- Wynter: sin un mapeo claro a su problema, el comprador se va ("skip the demo"). — [Wynter 2025](https://wynter.com/post/why-your-website-is-the-dealbreaker)

### Inferences
- Primera pantalla de USERS en móvil (~390×700 útiles), en orden: logo + menú mínimo → headline aprobado ("Tu negocio ya funciona. Hagamos que tu tecnología esté a la altura.") → una línea que diga qué construyen en palabras de dueño ("Sitios, sistemas de gestión, puntos de venta y cotizadores para negocios que ya venden") → CTA "Analizar mi negocio" + WhatsApp secundario → el inicio visible del momento wow (video o captura real de un caso), cortado de modo que invite a bajar, para evitar el falso fondo que advierte NN/g.
- El headline aprobado es emocional pero no dice la categoría. Por el hallazgo de Wynter y el patrón de Atomic/Flow Ninja, la subheadline debe nombrar los entregables o resultados concretos; si no, el "¿esto es para mí?" queda sin respuesta.
- Un microreductor de riesgo junto al CTA ("sin costo · 3 min · sin compromiso", solo si es verdad) imita el "Pause or cancel anytime" de Designjoy.
- El momento wow no debe empujar el CTA fuera de la primera pantalla en móvil. Si el wow es pesado (video), el texto y el CTA deben renderizar primero.

### Gaps
- No encontré un estudio reciente de NN/g o Baymard con porcentajes de atención en móvil para homepages.
- No encontré pruebas A/B publicadas de heroes de agencias en móvil (video vs estático, CTA doble vs simple).

## ¿Qué efecto tienen las secciones de proceso ("cómo trabajamos") y de FAQ/objeciones en reducir el riesgo percibido?

### Takeaway
No encontré estudios cuantitativos de su efecto en conversión; la evidencia es de práctica. Las agencias orientadas a PyMEs (Hook, Designjoy) sí incluyen proceso y FAQ con objeciones de costo, tiempos y compromiso, mientras que las agencias que venden a empresas grandes o startups financiadas (Refokus, thoughtbot, Flow Ninja, Atomic, Scorpion) suelen omitir ambos en la home. Para un dueño no técnico con miedo a "esto va a ser complicado", las dos secciones son baratas y alineadas con los marcos (el "plan" de StoryBrand).

### Cited Findings
- StoryBrand ("plan"): un proceso claro y simple que muestre exactamente cómo trabajar con la empresa, normalmente de 3 pasos. — [Chatterbuzz](https://www.chatterbuzzmedia.com/blog/storybrand-framework-landing-page/); [Connective](https://connectivewebdesign.com/blog/storybrand-framework)
- Hook Agency: proceso de 5 pasos con duración explícita de los primeros (Quick Intro Call de 20 minutos; Strategy Meeting + Proposal de 60 minutos; Onboarding + Kickoff; Web Design + Strategy; Monthly Reporting). FAQ de 6–7 preguntas: costo frente a otras fuentes de leads, frecuencia de reportes, cuándo se ven resultados (meses 2–3), por qué no atienden a empresas en etapa temprana (se enfocan en negocios de US$3M–15M), en qué se diferencian y por qué piden compromiso anual. — [hookagency.com](https://hookagency.com/)
- Designjoy: proceso de 3 pasos (suscribirse → pedir → recibir en ~2 días hábiles), FAQ de 14 preguntas y reversión de riesgo explícita (pausa cuando quieras y reembolso del 75% si no estás contento tras una semana). — [designjoy.co](https://www.designjoy.co/)
- Refokus, Flow Ninja, thoughtbot, Atomic Object y Scorpion no tienen FAQ en la home, y solo Atomic se acerca a un proceso (un video de 2 minutos). — [refokus.com](https://www.refokus.com/); [flowninja.com](https://www.flowninja.com/); [thoughtbot.com](https://thoughtbot.com/); [atomicobject.com](https://atomicobject.com/); [scorpion.co](https://www.scorpion.co/)
- Las guías de objeciones se contradicen: Boagworld y Landing Doctors recomiendan responder las objeciones en el punto de fricción (microcopy junto al CTA) y dejar el FAQ para preguntas de cola larga; Thrive Themes considera el FAQ la herramienta principal. Ninguna presenta datos medidos. — [Boagworld](https://boagworld.com/marketing/objection-handling/); [Landing Doctors](https://landingdoctors.com/guides/objection-map-landing-page); [Thrive Themes](https://thrivethemes.com/sales-page-objection-handling/)
- Wynter: el comprador quiere entender cómo se resuelve su problema; la vaguedad es motivo de descarte. — [Wynter 2025](https://wynter.com/post/why-your-website-is-the-dealbreaker)

### Inferences
- Para USERS: proceso de 4 pasos (Entendemos → Diseñamos → Construimos → Acompañamos), cada uno con **qué hace el dueño, qué hace USERS y qué recibe**, y con duraciones solo si son reales (el patrón de Hook). El primer paso debe ser literalmente el análisis, para que el proceso termine en el CTA.
- Objeciones del brief (costo, tiempos, "ya tengo algo", "no soy técnico"): responder 1–2 en microcopy junto al CTA y el resto en un FAQ corto de 5–7 preguntas antes del cierre. Es el término medio entre las dos posturas.
- Que las agencias enterprise omitan FAQ y proceso no es un contraargumento: su comprador es distinto. Los benchmarks PyME (Hook) sí los usan.
- La reversión de riesgo (tipo reembolso de Designjoy o el "Golden Rule Pledge" de Hook) es poderosa, pero solo si USERS puede cumplirla. Queda como decisión para Haza; no se debe inventar.

### Gaps
- No encontré estudios cuantitativos (NN/g, Baymard, CXL) sobre el efecto de una sección de proceso o de FAQ en la conversión de sitios de servicios. La búsqueda en Baymard solo devolvió investigación de checkout.

## Benchmark: teardown de homepages reales de agencias y estudios (revisadas el 2026-11-15)

### Takeaway
Revisé 7 homepages en vivo. Patrón común: hero con categoría + CTA de conversación de bajo compromiso → logos o testimonios muy arriba → casos → servicios o propuesta → más prueba → (proceso/precios/FAQ en las orientadas a PyME) → cierre con el mismo CTA primario. Las más cercanas al público de USERS son Hook Agency (PyME, problema → proceso → prueba → precios → FAQ) y Designjoy (operador único, fundador visible, riesgo revertido, FAQ larga). Flow Ninja es el mejor referente de "CTA de diagnóstico".

### Cited Findings
**1. Designjoy (servicio productizado, operador único)** — [designjoy.co](https://www.designjoy.co/)
Hero "Design subscriptions for everyone" / "Pause or cancel anytime" + "Book a 15-min intro call" → bloque "One subscription to rule them all" + "See pricing" → proceso de 3 pasos → beneficios (6) → fundador (Brett, solo desde 2017) + testimonios (2) + logos + premios de Product Hunt → trabajo reciente ("See recent work", prototipo en Figma) → precio único de US$4,995/mes con reembolso del 75% → FAQ (14) → cierre "See if Designjoy is the right fit for you (it totally is)" + "Book a call" + email. Unas 10 instancias de CTA.

**2. Hook Agency (marketing y web para contratistas PyME)** — [hookagency.com](https://hookagency.com/)
Hero de prueba social + problema + "Book an Intro Call" / "View Contractor Results" → logos de clientes → problema ("presence problem", 3 puntos) → proceso de 5 pasos con tiempos → testimonios en video + "185+ Five-Star Reviews" → servicios formulados como resultados ("Look like the best option before they call", "Get calls while you sleep") → endosos → stats (US$240M+, 200+ contratistas, 10 años) → 5 casos → testimonios escritos → "Golden Rule Pledge" firmado por los fundadores → precios públicos (por ejemplo, Standard Website US$1,000/mes por 12 meses) → FAQ (6–7) → recursos → cierre con "Book an Intro Call".

**3. Flow Ninja (agencia Webflow / WebOps)** — [flowninja.com](https://www.flowninja.com/)
Hero "Website operator for marketing teams." + campo "Scan my website" + "Talk to a strategist" → trabajo y testimonios de marcas (Upwork, Checkout.com…) con "Read case study" → logos ("Trusted by 200+") → 3 casos ("We run their web") → 4 servicios → propuesta + "Free strategy call" → testimonios en video ("Ask our clients") → Clutch 4.9 (51 reseñas), premios y partners → stats → equipo con headshots → "Tested on our own site first" → reseñas → herramienta Foresight ("Used on 5000+ websites") → auditoría gratuita con score de ejemplo → cierre con "Free strategy call".

**4. Refokus (agencia Webflow premium para startups)** — [refokus.com](https://www.refokus.com/)
Hero "It's time to Refokus" + subheadline de situación ("the agency founders call when their brand and website need to catch up…") → párrafo de problema → ~20 logos → 5 testimonios de founders → 6 casos con "View Case Study" → premios (62) → cierre "Start a Project" / "Contact us". Sin proceso ni FAQ; el CTA es genérico ("Contact"), compensado con prestigio.

**5. thoughtbot (estudio de desarrollo)** — [thoughtbot.com](https://thoughtbot.com/)
Hero "When the stakes are high, experience matters" + "Let's talk" → un caso destacado con cita ("eight to ten times improvement in our release speed") → servicios por etapa → logos ("Over 1,000+ positive outcomes") → producto propio (ReadySetGo) → reporte → IA → 3 casos + testimonio de HBR → valores/equipo → recursos (6) → cierre "What does success look like for your team?" + "Let's talk". Unos 16 CTA; dispersa la atención con contenido.

**6. Atomic Object (desarrollo de software a la medida)** — [atomicobject.com](https://atomicobject.com/)
Hero "Custom Software Development + Design." + "Tell Us About Your Project" → "Do what you do best — better." (resultados) + 4 servicios + CTA → promesa + video "Working with Atomic" (2 min) → partnership (desde 2001, 200+ clientes, logos) → 10 casos → 3 testimonios → **datos de costo reales (3–18+ meses, US$50k–1M+)** → insights → premios (Clutch #1 2025) → about + fact sheet → cierre "Can custom software take your business to the next level?".

**7. Scorpion (marketing y tecnología para PyMEs locales)** — [scorpion.co](https://www.scorpion.co/)
Hero "MAXIMIZE Your Wins…" + "Stop Chasing Leads. Start Generating Revenue." + "Show Me How" → partners (Google/Meta/Microsoft) → video + stats (20k+ negocios, US$100B+) → premios → 4 reseñas de Google de PyMEs (una cita +23% de ingresos) → 3 pilares → "Pick Your Industry" (segmentación por vertical) → partners → cierre con "Schedule Consultation". Sin proceso ni FAQ.

### Inferences
- Patrones transferibles a USERS: (a) CTA de diagnóstico como puerta de entrada (Flow Ninja); (b) problema formulado en lenguaje del dueño antes de los servicios (Hook); (c) servicios formulados como resultados (Hook: "Get calls while you sleep" ≈ "que te encuentren / que operes mejor / que tus clientes hagan más" del brief); (d) fundador visible como diferencial de un equipo chico (Designjoy); (e) caso protagonista justo tras el hero (thoughtbot); (f) transparencia de costos o tiempos como prueba (Atomic, Hook), si Haza lo autoriza; (g) "Pick your industry" (Scorpion), que podría traducirse en reconocimiento por giro (gimnasio, eventos, retail) sin inventar casos.
- Antipatrones para USERS: demasiados CTA distintos (thoughtbot, ~16), CTA genérico "Contact" (Refokus), stats sin respaldo (Scorpion: "Countless records broken"; USERS no debe imitarlo), headlines de categoría vaga.
- La ausencia de FAQ y proceso en agencias premium refleja compradores sofisticados; el comprador de USERS se parece más al de Hook o Scorpion (dueño de PyME), donde proceso, precios o rangos y FAQ sí aparecen (en Hook).

### Gaps
- Solo cubrí 7 de las 8–12 homepages pedidas por el límite de llamadas. Faltaron ManyPixels, Penji y estudios LatAm/México en español.
- No hay datos públicos de conversión de ninguna de estas agencias. "Que convierte bien" es una suposición basada en su tamaño y reputación (Clutch, premios), no en tasas medidas.
- Los teardowns vienen de una extracción automática del HTML. Pueden faltar elementos visuales (si el hero usa video o mockup, CTA sticky, chat o WhatsApp flotante) y el comportamiento móvil no se revisó.
