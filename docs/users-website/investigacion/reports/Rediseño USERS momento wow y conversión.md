# Abre el negocio real y continúa el análisis

La home nueva de users.mx debe combinar los tres conceptos, cada uno donde rinde más. **A ("Tu negocio por fuera y por dentro") es el momento wow del hero**: la cara pública de un negocio real se abre sola una vez, en los primeros segundos, y deja ver el sistema que lo opera. **B ("El análisis empieza en el hero") es el primer gesto del visitante**, en la segunda pantalla y no en la primera: "¿Qué tipo de negocio tienes?" con las mismas ocho opciones del Motor. **C ("Una jornada de un negocio real") es la columna de la sección "Qué cambia en tu negocio"**, no un recorrido de scroll aparte. La razón es que ningún concepto cumple solo los siete criterios del brief. A es el único que logra un wow en 3 segundos con material real, sin pedir nada al visitante y con poco peso. B es el que más se acerca a la conversión, pero exige una acción, solo tiene evidencia real para tres de ocho giros y su versión completa depende de modificar el Motor, algo que hoy está prohibido. C es el más cinematográfico y también el más caro en datos para un público que paga megas de prepago, y al armar "un día" con tres negocios distintos corre el riesgo de sugerir algo que no ocurrió. Todo el wow puede construirse con **0 kB de JavaScript de animación**: las animaciones CSS ligadas al scroll son Baseline desde Firefox 159 (octubre de 2026). Las dependencias reales de la propuesta son tres: producir material nuevo (capturas a 1920 px y clips cortos), que Haza autorice tocar el Motor para la versión completa de B, y que Haza tome nueve decisiones de contenido que este informe deja abiertas.

**Cómo leer este informe.** La investigación no encontró ningún estudio que mida cómo las PyMEs mexicanas contratan a un estudio de software, ni ningún A/B independiente de un hero con selector de giro. Por eso cada recomendación lleva una etiqueta. **[sólida]** se apoya en organismos, estudios independientes o documentación técnica primaria (INEGI, NN/g, W3C, caniuse, web.dev, docs de Next.js). **[proveedor]** se apoya en datos de empresas que venden la herramienta medida o en casos de agencias sin metodología pública. **[inferencia]** es criterio de diseño derivado de la evidencia y del brief, y hay que validarlo con la analítica propia de USERS.

## A abre el hero, B convierte la segunda pantalla y C ordena la evidencia

El brief fija siete criterios verificables para el wow (`REDESIGN_BRIEF.md` §6): que ocurra en 3 segundos sin descubrirlo, que trate del negocio del visitante, que use material real, que funcione igual de bien en móvil, que conduzca a la conversión, que no castigue el rendimiento y que sea uno solo. La tabla cruza los tres conceptos con esos criterios.

| Criterio (§6) | A · Por fuera y por dentro | B · El análisis empieza en el hero | C · Una jornada de un negocio real |
|---|---|---|---|
| Wow en < 3 s sin descubrirlo | **Sí**: la apertura corre sola una vez al cargar | No: hay que tocar para ver el efecto | No: el efecto se despliega con scroll |
| Sobre el negocio del visitante | Parcial: muestra el de otro, en espejo | **Sí**: el visitante elige su giro | Parcial: narra un día genérico |
| Material real | **Sí**: sitio + admin de Greek Gym, sitio + cotizador de Las Frescas | Solo hay caso real para 3 de 8 giros | Sí, pero mezcla tres negocios en "un día" |
| Móvil pensado para el pulgar | Sí: un toque alterna "fuera/dentro" | Sí: chips de ≥ 44 px | Riesgoso: scroll largo con varios videos |
| Conduce a la conversión | Indirecto | **Directo**: el gesto continúa en `/analisis` | Lejano: el CTA queda al final del recorrido |
| Rendimiento (LCP < 2.5 s en 4G) | Bueno: fotogramas fijos + CSS | Bueno: contenido embebido, sin red | El más caro: varios clips por sesión |
| Dependencias | Recaptura en alta | **Modificar el Motor** para precargar el giro (requiere autorización) | Clips nuevos de 6–10 s por momento |

La combinación resuelve las debilidades de cada uno. En el hero, A cumple el criterio de los 3 segundos porque no exige nada, y es el patrón "mundo real + sistema" que usan Samsara y Palantir ([Stan Vision](https://www.stan.vision/journal/saas-website-design)) **[proveedor]**. En el caso de USERS, el "mundo real" no puede ser fotografía documental porque no existe; lo es el sitio público del cliente. B va en la segunda pantalla porque NN/g documentó que obligar a autoclasificarse como navegación principal genera fricción, y recomienda la segmentación como capa secundaria, con etiquetas llanas, mutuamente excluyentes y fáciles de cambiar ([NN/g, Audience-Based Navigation](https://www.nngroup.com/articles/audience-based-navigation/)) **[sólida, cualitativa, 2015]**. La segunda pantalla no es un castigo: en el eyetracking de NN/g, **el 74 % del tiempo de visualización cae en las dos primeras pantallas** ([NN/g, Scrolling and Attention](https://www.nngroup.com/articles/scrolling-and-attention/)) **[sólida, desktop, 2018]**.

La evidencia a favor de "primera pregunta en la home" converge, aunque cada pieza sea débil por separado. En 1-800-DENTIST, una home que pedía solo el código postal y dejaba el resto para después subió los registros **23.3 %** ([Optimizely vía casestudies.com](https://www.casestudies.com/company/optimizely/case-study/1-800-dentist-boosts-sign-ups-by-233)) **[proveedor, antiguo]**. En Navattic, dejar elegir el rol al inicio de una demo llevó el clic al CTA de 18 % a 25 % ([Navattic, 2025](https://www.navattic.com/blog/ab-test-overview-vs-segmented-demos)) **[proveedor, muestras chicas]**. El efecto de progreso dotado (tarjeta con avance regalado) dio 34 % contra 19 % de finalización ([resumen de Nunes y Drèze 2006](https://siliconcanals.com/t-car-wash-loyalty-cards-endowed-progress/)) **[sólida en origen, citada de segunda mano]**. El "pie en la puerta" tiene un efecto real pero chico (r ≈ .09–.17) que se refuerza cuando la segunda petición continúa la primera ([Burger 1999](https://www.slideshare.net/slideshow/burger/2497673)) **[sólida, antigua]**. "Elige tu giro" seguido de "sigue con tu análisis" cumple exactamente esa condición. Gartner, además, asoció la personalización que ayuda a avanzar una decisión con **2.3× más probabilidad** de completarla, y la personalización inferida y pasiva con arrepentimiento ([Gartner, 2025](https://www.gartner.com/en/newsroom/press-releases/2025-06-03-gartner-survey-reveals-personalization-can-triple-the-likelihood-of-customer-regret-at-key-journey-points)) **[sólida-ish, consultora]**. Un selector que el visitante activa y puede cambiar cae del lado bueno; adivinar el giro por IP caería del malo.

B tiene un techo honesto que hay que diseñar desde el principio. Con los tres casos reales, solo "Gimnasio o estudio fitness" (Greek Gym), "Eventos o banquetes" (Las Frescas) y, con matiz, "Tienda o comercio" (Llevelín, próximo lanzamiento) tienen un caso propio. Para restaurante, clínica, servicios profesionales y B2B, el "caso más cercano" es una analogía, y la página tiene que decirlo así ("Todavía no tenemos un restaurante publicado; lo más parecido es…") **[inferencia obligada por la regla de no inventar]**. B se divide en dos fases. **B-lite** no toca el Motor: el selector reconfigura la segunda pantalla y el CTA lleva a `/analisis` sin datos. **B-completo** lleva el giro precargado, pero requiere autorización, porque hoy `/analisis` no lee parámetros (verificado: `app/analisis/` no usa `searchParams`). Hay un matiz técnico que reduce la recompensa de B-completo: en el Motor, el paso 1 empieza con "¿Cómo se llama tu negocio?" (texto obligatorio) antes de "¿A qué se dedica?" (`lib/motor/questions.ts`). Precargar el giro no salta un paso completo. Para que el progreso dotado funcione, el Motor tendría que marcar visiblemente la respuesta como hecha y editable ("Giro: restaurante ✓"). Si vuelve a preguntarla, el beneficio se pierde y se suma irritación.

C no desaparece; cambia de lugar. Su secuencia (llega un cliente → cotiza o reserva → paga en caja → el dueño ve su corte) es la mejor forma de ordenar los tres resultados de la sección 3 del brief, con cada clip etiquetado con el negocio real al que pertenece. Así se conserva la narrativa sin fabricar un día que ningún negocio vivió y sin pedir más de dos o tres clips por sesión.

## Nueve secciones con un solo trabajo y una sola métrica cada una

El orden del brief (comprensión → deseo → confianza → evidencia → conversión) coincide con StoryBrand y con los benchmarks orientados a PyMEs que se revisaron (Hook Agency, Designjoy) ([Hook Agency](https://hookagency.com/); [Designjoy](https://www.designjoy.co/)) **[proveedor/práctica]**. No existe ningún estudio que compare órdenes de secciones en homes de agencias, así que el orden es inferencia. Los ajustes con más respaldo son tres. La prueba real tiene que aparecer dentro de la segunda pantalla en móvil, no hasta la sección 4 (NN/g). El texto tiene que ser simple: en Unbounce, las páginas con nivel de lectura de 5.º a 7.º grado convirtieron **11.1 %**, contra 5.3 % con lenguaje "profesional" ([Unbounce](https://unbounce.com/conversion-benchmark-report/?trk=s-bl)) **[proveedor, correlacional, landings]**. Y debe haber un solo CTA primario con el mismo texto en toda la página, como hacen Hook y Flow Ninja ([Flow Ninja](https://www.flowninja.com/)) **[práctica]**.

El CTA primario es **"Analizar mi negocio"**. Está en primera persona (la evidencia de "mi" frente a "tu" es favorable pero antigua e inconsistente) ([Practical Ecommerce](https://www.practicalecommerce.com/Drive-Ecommerce-Conversions-with-First-person-Statements)) **[proveedor, 2012–2014]**. Funciona como el "Scan my website" de Flow Ninja: un primer paso de bajo compromiso que entrega valor. El microcopy de riesgo debe ser verdadero. "Gratis y sin registro" lo es: el Motor declara "Sin registro y sin costo" y "no pedimos tus datos para verlo" (`app/analisis/layout.tsx`, `MotorClient.tsx`). **No se debe prometer duración**, porque el propio código advierte que "unos 8 minutos" no está medido (`components/sections/MotorCTA.tsx`). El secundario es WhatsApp. Para este público funciona como canal y también como señal de confianza: el 93 % de los internautas mexicanos usa mensajería instantánea ([INEGI ENDUTIH 2025](https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2026/endutih/ENDUTIH_25_RR.pdf)) **[sólida]**, y el 71 % de los adultos en línea dice confiar más en una organización si puede escribirle por mensajería ([Kantar vía Expansión](https://expansion.mx/tecnologia/2025/03/11/mexicanos-confia-whatsapp-comunicarse-empresas)) **[secundaria]**. Las cifras de "WhatsApp convierte de 3 a 5 veces más que un formulario" vienen de proveedores o de un estudio de Forrester pagado por Meta, y no deben usarse como argumento **[proveedor]**.

El copy propuesto usa tuteo cálido, sin anglicismos ("leads", "funnel") y sin jerga. No hay evidencia cuantitativa mexicana sobre tú frente a usted ([Aijón Oliva](https://digitum.um.es/digitum/bitstream/10201/43480/1/T%c3%9a%20Y%20USTED%20COMO%20ESTRATEGIAS%20DE%20ESTILO%20Y%20PERSUASI%c3%93N.pdf)), así que es criterio, alineado con la voz del brief y con el registro del chat donde termina la conversación **[inferencia]**. Lo marcado como *[por confirmar]* es contenido que solo Haza puede validar.

### Sección 1 · Hero: el negocio se abre solo

| Aspecto | Propuesta |
|---|---|
| Objetivo | Que en menos de 10 s se entienda qué hace USERS, para quién, y que se sienta "esto es de verdad". |
| Contenido real | Sitio público de Greek Gym (capturas de 1674 px, video de 35.7 s) y su sistema administrativo (video de 38.2 s): caja, inventario, membresías, corte de caja, tres perfiles. Alternativa: Las Frescas (sitio → cotizador). |
| Copy | Titular fijo: **"Tu negocio ya funciona. Hagamos que tu tecnología esté a la altura."** · Subtítulo: "Hacemos sitios, sistemas de gestión, puntos de venta y cotizadores para negocios que ya venden. Lo que ve tu cliente y lo que usa tu equipo, hechos para ti." · Alternador del panel: "Lo que ve tu cliente" / "Lo que usa tu equipo" · Leyenda: "Greek Gym, Puebla. Su sitio está publicado en greekgym.mx; su sistema lleva caja, inventario y corte de caja en dos sucursales." · CTA: **Analizar mi negocio** + "Gratis y sin registro" · Secundario: "Platícalo por WhatsApp". |
| Visual / interacción | Titular como texto HTML (es el LCP). Un panel con dos capas apiladas de material real, sin marco de navegador ni bordes finos: arriba la cara pública sobre Papel, debajo la cara interna sobre Tinta/Monte. Unos 600 ms después del primer render, la capa pública se recorta una sola vez con `clip-path`, como cuando sube la cortina metálica de un local, y revela el sistema. Esa transición es el **único campo verde Señal de toda la página** *[propuesta creativa, a prototipar]*. Después el visitante alterna con un toque, y en desktop el scroll profundiza la apertura con `animation-timeline: view()`. |
| Móvil vs desktop | **Móvil (≈390×700 útiles):** logo → titular a 4–5 líneas en display condensada → subtítulo → CTA a ancho completo + enlace de WhatsApp → el panel asoma en el ~30 % inferior, cortado para invitar a bajar (evita el "falso fondo" de NN/g). El wow no puede empujar el CTA fuera de la primera pantalla. **Desktop:** texto en 5 columnas a la izquierda y panel en 7 a la derecha; la apertura es horizontal y el scroll la continúa. |
| Sin JS / movimiento reducido | Las dos caras se ven lado a lado (desktop) o apiladas (móvil), estáticas y completas. Nunca hay contenido invisible esperando una animación. |
| CTA | Analizar mi negocio → `/analisis?origen=home-hero` · WhatsApp con el mensaje `hero` existente de `lib/whatsapp.ts`. |
| Métrica | `cta_analisis_click{ubicacion:hero}`, `whatsapp_click{ubicacion:hero}`, `wow_alternar` (toques en el alternador), LCP/INP/CLS p75 móvil en Speed Insights. |

Hay una nota sobre el parámetro `?origen=`. GA4 registra la URL completa de la página, así que la atribución por ubicación funciona aunque el Motor ignore el parámetro, sin modificarlo. Hay que verificar en local que el parámetro no rompa nada **[inferencia]**. El caso por defecto queda como decisión: Greek Gym es el "por fuera / por dentro" más literal y el de mejor material, pero el brief advierte que no debe dominar; Las Frescas tiene el dolor más fácil de entender, aunque su "dentro" (el cotizador) también lo ve el cliente.

### Sección 2 · "¿Qué tipo de negocio tienes?" (B-lite + prueba inmediata)

| Aspecto | Propuesta |
|---|---|
| Objetivo | Que el visitante haga algo y la página le responda con la evidencia real más cercana. Es a la vez la "prueba compacta" del brief. |
| Contenido real | Las 8 opciones exactas del Motor: Restaurante o alimentos · Tienda o comercio · Servicios profesionales · Gimnasio o estudio fitness · Consultorio o clínica · Eventos o banquetes · Venta a otras empresas · Otro. Los tres casos: Greek Gym (Publicado), Las Frescas (Publicado), Llevelín (Próximo lanzamiento). |
| Copy | Encabezado: "¿Qué tipo de negocio tienes?" · Ayuda: "Elige uno y te mostramos lo que ya construimos para un negocio parecido." · Respuesta para *Eventos*: "Las Frescas arma barras de paletas para eventos en CDMX. Antes cada cotización era una conversación larga por WhatsApp; ahora el cliente configura su barra solo antes de escribir." · Para *Gimnasio*: "Greek Gym tiene dos sucursales en Puebla. Su sitio muestra sucursales, disciplinas, coaches y membresías; por dentro, su equipo cobra, lleva inventario y hace el corte de caja en un solo sistema." · Para *Tienda*: "Para Llevelín, un supermercado que está por abrir, construimos el punto de venta de sus cajas. Próximo lanzamiento." · Para *Restaurante*: "Todavía no tenemos un restaurante publicado. Lo más parecido: el cotizador de Las Frescas, que vende alimentos para eventos, y el punto de venta de Llevelín." · Para *Otro*: los tres casos. · Una pregunta típica por giro ("¿Tus cotizaciones se van en mensajes de WhatsApp?") *[por confirmar: son hipótesis de dolor, no datos]*. |
| Visual / interacción | Chips grandes en Papel; el elegido queda con fondo Señal y texto Tinta (marcatextos). El bloque de respuesta tiene altura reservada (CLS 0) y cambia sin red, con los 8 contenidos embebidos en el HTML inicial. Transición con React `<ViewTransition>` (morph o fundido, nunca deslizamiento direccional). |
| Móvil vs desktop | **Móvil:** chips en dos columnas de ≥ 44 px; la respuesta aparece debajo y la página se desplaza lo justo para mostrarla. **Desktop:** chips en una fila y la respuesta a la derecha con el clip o fotograma del caso. |
| Sin JS | Cada chip es un enlace ancla al caso correspondiente de la sección 4, así que el selector funciona sin JavaScript. |
| CTA | B-lite: **Analizar mi negocio** (no "seguir con mi análisis": no se puede prometer continuidad que el Motor no da). B-completo, si se autoriza: "Seguir con mi análisis · Giro: Eventos ✓". |
| Métrica | `giro_seleccionado{giro}`, tasa de selección sobre vistas de sección, `cta_analisis_click{ubicacion:giro, giro}`; comparar el inicio del Motor entre quien eligió giro y quien no. |

### Sección 3 · Qué cambia en tu negocio (la jornada de C, sin inventar un día)

| Aspecto | Propuesta |
|---|---|
| Objetivo | Traducir servicios en resultados que el dueño reconoce, ordenados como el recorrido de un cliente. |
| Contenido real | Sitio de Greek Gym (que te encuentren), cotizador de Las Frescas y reservas por WhatsApp de Greek Gym (que tus clientes hagan más solos), caja, inventario y corte de caja de Greek Gym, más caja e inventario de Llevelín (que operes mejor). |
| Copy | Encabezado: "Lo que cambia cuando tu tecnología está a la altura" · **Que te encuentren:** "Un sitio que explica lo que vendes, dónde estás y cuánto cuesta, antes de que te escriban." · **Que tus clientes hagan más solos:** "Que armen su cotización o reserven su clase sin esperar a que les contestes." · **Que operes mejor:** "Cobrar, llevar inventario y cerrar el día con tu corte de caja, en un solo lugar." Cada resultado cita su negocio real en la leyenda. |
| Visual / interacción | Tres bloques en secuencia vertical. Cada uno lleva **un** clip corto real que se reproduce al entrar en pantalla (IntersectionObserver) y se pausa al salir. Las palabras "tus cotizaciones", "tu caja" y "tu corte" van con marcatextos Señal. Los dos primeros resultados van sobre Papel y el tercero sobre Monte, porque es la cara interna. |
| Móvil vs desktop | **Móvil:** texto y luego el clip a ancho completo; un clip a la vez. **Desktop:** texto fijo (sticky) a la izquierda mientras los clips pasan a la derecha, con CSS puro. |
| CTA | "Ver un ejemplo real" (ancla a la sección 4). |
| Métrica | `seccion_vista{s3}`, reproducciones de clip completadas, clics a "Ver un ejemplo real". |

### Sección 4 · Tres negocios reales, por fuera y por dentro

| Aspecto | Propuesta |
|---|---|
| Objetivo | Demostrar capacidad en lugar de afirmarla: tres proyectos con el mismo peso. |
| Contenido real | Greek Gym (Publicado, greekgym.mx), Las Frescas (Publicado, lasfrescas.vercel.app), Llevelín (Próximo lanzamiento, sin URL; clips de caja e inventario; **sin** el clip de reporte, que trae cifras de prueba; **sin** etiquetar autocobro ni islas, porque el material no los muestra). |
| Copy | Encabezado: "Tres negocios que ya trabajan con lo que construimos" · Estructura por caso: *Antes* (el dolor descrito en `lib/projects.ts`) → *Qué construimos* (alcance funcional) → *Qué hace ahora el negocio*. Ejemplo para Las Frescas: "Antes: cada cotización era una plática larga por WhatsApp. Construimos: sitio, catálogo y un cotizador interactivo. Ahora: el cliente arma su barra solo y escribe con la cotización lista." Sin cifras de negocio. |
| Visual / interacción | Cada caso es un par claro/oscuro: cara pública en Papel y cara interna en Monte. Esa relación codifica información real (el brief §5 exige que cada elemento estructural lo haga). La etiqueta de estado (Publicado / Próximo lanzamiento) se queda porque es dato, no decoración. |
| Móvil vs desktop | **Móvil:** casos apilados, cada uno con el mismo alternador "Lo que ve tu cliente / Lo que usa tu equipo" del hero (consistencia aprendida en la sección 1). **Desktop:** las dos caras lado a lado, con revelado ligado al scroll de la cara interna. |
| CTA | "Ver el proyecto" → `/proyectos/[slug]`; "Visitar el sitio" solo en los publicados. Al cierre de la sección, CTA primario repetido: **Analizar mi negocio**. |
| Métrica | `proyecto_click{slug}`, `sitio_externo_click{slug}`, `cta_analisis_click{ubicacion:proyectos}`. |

thoughtbot pone un solo caso protagonista justo después del hero, antes del resto ([thoughtbot](https://thoughtbot.com/)) **[práctica]**. En USERS, ese protagonista ya existe: es el caso del hero. Esta sección equilibra el peso de los tres.

### Sección 5 · Cómo trabajamos

| Aspecto | Propuesta |
|---|---|
| Objetivo | Desarmar el miedo a que "esto va a ser complicado". Las barreras documentadas de las PyMEs son ver la tecnología como gasto, la inexperiencia ("no sé qué necesito ni a quién preguntar") y el miedo a integrar y capacitar ([The Logistics World / Universal Robots](https://thelogisticsworld.com/tecnologia/estas-son-4-razones-por-las-que-las-pymes-aun-temen-usar-tecnologia)) **[secundaria, sin datos]**. |
| Contenido real | El proceso de USERS: Entendemos → Diseñamos → Construimos → Acompañamos. |
| Copy | "**1. Entendemos.** Empieza con el análisis: respondes sobre cómo vendes y cómo operas, y te decimos por dónde conviene empezar." · "**2. Diseñamos.** Te enseñamos cómo se va a ver y cómo se va a usar antes de construir." · "**3. Construimos.** Lo hacemos con tu operación real, no con un ejemplo." · "**4. Acompañamos.** Lo dejamos funcionando con tu equipo." Duraciones, entregables y alcance del acompañamiento *[por confirmar: solo si son reales]*. |
| Visual / interacción | Aquí la numeración **sí** es legítima, porque es una secuencia real. Tipografía grande y sin iconos genéricos; sin animación de entrada. |
| Móvil vs desktop | Móvil: lista vertical. Desktop: cuatro columnas en una línea de tiempo horizontal. |
| CTA | **Analizar mi negocio** ("El paso 1 es este"). |
| Métrica | `cta_analisis_click{ubicacion:proceso}`. |

### Sección 6 · Quién está detrás

| Aspecto | Propuesta |
|---|---|
| Objetivo | Convertir "somos pocos" en trato directo, como hace Designjoy con su fundador ([Designjoy](https://www.designjoy.co/)) **[práctica]**. |
| Contenido real | Haza Munguía, fundador. **No hay foto real**: las de `fotos-haza/*` son generadas por IA y están prohibidas. |
| Copy | "Hablas directamente con quien diseña y construye. Soy Haza; antes de proponerte algo, quiero entender cómo funciona tu negocio hoy." *[por confirmar con Haza]* · Si se promete tiempo de respuesta, solo uno que pueda sostenerse. |
| Visual | Versión provisional **sin foto**: nota en primera persona con la firma tipográfica. Versión final con fotografía documental real (Haza trabajando, en un negocio cliente). |
| Móvil vs desktop | Igual en ambos: bloque de texto corto y botón. |
| CTA | "Escríbele a Haza por WhatsApp" (mensaje `default` o uno nuevo con origen). |
| Métrica | `whatsapp_click{ubicacion:haza}`. |

### Sección 7 · Testimonios (condicional)

Solo aparece si los dos testimonios de `Testimonials.tsx` (Greek Gym "Alexis N." y Las Frescas) son reales y están autorizados con nombre, negocio y, de preferencia, foto. El estudio de CXL sobre recuerdo con foto solo se pudo leer en extracto ([CXL](https://cxl.com/research-study/social-proof/)) **[no verificado]**, y un muro de testimonios genéricos resta confianza **[opinión]**. Si no se confirman, se omite la sección; no se reemplaza con citas débiles. Métrica: `seccion_vista{s7}`.

### Sección 8 · Preguntas que se hace un dueño antes de escribir

| Aspecto | Propuesta |
|---|---|
| Objetivo | Responder las objeciones del brief (costo, tiempos, "ya tengo algo", "no soy técnico", que lo dejen tirado). |
| Copy | **¿Cuánto cuesta?** "Depende de qué necesitas y de cómo opera tu negocio. Por eso empezamos con el análisis, que es gratis y no pide registro; con él te damos una propuesta con precio antes de empezar." *[por confirmar: "precio antes de empezar"]* · **Ya tengo Facebook o una página.** "Perfecto, no empezamos de cero. Facebook ayuda a que te vean, pero no arma cotizaciones, no cobra en caja ni te da tu corte del día." · **No soy técnico.** "No necesitas serlo. Hablamos de tu negocio, no de tecnología." · **¿Cuánto tarda?** *[por confirmar]* · **¿Qué pasa cuando se entrega?** *[por confirmar]* · **¿Facturan?** *[por confirmar: CFDI, pago por etapas, solo si es real]*. |
| Visual | `<details>/<summary>` nativo: el contenido vive en el HTML inicial (es indexable y funciona sin JS) ([Ahrefs, JavaScript SEO](https://ahrefs.com/blog/javascript-seo)) **[práctica]**. Entre 5 y 7 preguntas. Una o dos objeciones también van en microcopy junto al CTA. |
| CTA | Al final: WhatsApp ("¿Otra pregunta? Escríbenos"). |
| Métrica | `faq_abierta{pregunta}`. Es la mejor señal para decidir lo de los precios. |

La objeción "ya tengo Facebook" merece esa respuesta concreta porque **el 76.8 % de las MiPyMEs ya tenía web o redes en 2022** ([IFT](https://www.ift.org.mx/sites/default/files/comunicacion-y-medios/comunicados-ift/comunicado48ift1.pdf)) **[sólida]**: el argumento de "necesitas presencia" ya no aplica. Lo que falta es la operación, y ahí está el "por dentro" del concepto A.

### Sección 9 · Cierre

| Aspecto | Propuesta |
|---|---|
| Copy | "Analicemos tu negocio." · "Responde unas preguntas sobre cómo vendes y cómo operas. Te damos un diagnóstico con por dónde conviene empezar. Gratis y sin registro." · Dos caminos: **Analizar mi negocio** / "Prefiero platicarlo por WhatsApp" (el patrón "Prefer to email?" de Designjoy). |
| Visual | Papel limpio, titular grande; el verde solo en el botón (Señal con texto Tinta). |
| Métrica | `cta_analisis_click{ubicacion:cierre}`, `whatsapp_click{ubicacion:cierre}`. |

**Barra fija en móvil.** Aparece cuando el hero sale de pantalla y se esconde al llegar al cierre: "Analizar mi negocio" + botón de WhatsApp de 44 px. Los casos publicados de CTA fijo son de e-commerce y dan mejoras de un dígito (VWO/U-Digital +21.46 % de CTR, Blend Commerce +7 %) ([VWO](https://www.casestudies.com/company/vwo/case-study/u-digital-achieved-a-higher-click-through-rate-to-cart-on-mobile); [Blend Commerce](https://blendcommerce.com/blogs/ab-tests-shopify/better-placed-sticky-add-to-cart-product-page-conversion)) **[proveedor]**. Hay que medirla, no darla por buena.

**Medición de base, antes de lanzar.** Nadie conoce hoy las tasas de inicio y finalización del Motor. Sin esa línea base, ningún resultado del rediseño se puede atribuir. Como referencia de proveedor, los quizzes de servicios reportan **42.2 % de inicio a lead** ([Interact](https://tryinteract.com/blog/quiz-conversion-rate-report/)) y las landings de quiz **11.28 % de visitante a lead** ([ConvertFlow](https://www.convertflow.com/benchmark-reports/lead-generation-quiz-funnel-benchmark-september-2026)) **[proveedor, definiciones no comparables]**. Toda la analítica corre después del consentimiento, así que los conteos estarán subestimados; deben leerse como comparaciones relativas entre ubicaciones, no como absolutos **[inferencia]**. Instrumentar los pasos internos del Motor también es tocar el Motor y requiere autorización.

## Papel, tinta y un verde que marca en lugar de brillar

### Paleta: el verde nunca va como texto sobre claro

#4CFC0F tiene una luminancia relativa altísima. **Sobre blanco da 1.38:1 y sobre papel 1.21:1**: falla incluso el mínimo de 3:1 para componentes gráficos ([W3C 1.4.11](https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html)). Sobre oscuro pasa con holgura. Los ratios de la tabla se recalcularon para este informe con la fórmula de luminancia relativa de WCAG 2.x ([W3C](https://www.w3.org/TR/WCAG21/#dfn-relative-luminance)) **[sólida, cálculo verificado]**.

| Nombre | Hex | Rol | Contrastes verificados |
|---|---|---|---|
| **Señal** | `#4CFC0F` | Marca: campo único, marcatextos, fondo del botón primario, foco sobre oscuro | Tinta encima 13.54 · sobre Monte 11.21 · sobre Papel **1.21 ✗** · sobre blanco **1.38 ✗** |
| **Tinta** | `#0F140C` | Texto principal; superficies de "cara interna" | sobre Papel 16.38 |
| **Papel** | `#F3F0E8` | Fondo base claro (papel de cotización, no blanco de app) | Monte encima 13.56 |
| **Monte** | `#0E2A14` | Verde profundo propio: suelo de las secciones de sistema/POS | Papel encima 13.56 · Señal encima 11.21 |
| **Hoja** | `#1A6600` | Verde para texto, enlaces, bordes y foco **sobre claro** | sobre Papel 6.26 · sobre blanco 7.13 · sobre Señal 5.18 |
| **Piedra** | `#5C5A52` | Texto secundario sobre Papel | sobre Papel 6.07 · sobre Monte **2.23 ✗** |
| *Liquen* (propuesta de este informe) | `#A8B3A0` | Texto secundario sobre Monte/Tinta (Piedra no sirve ahí) | sobre Monte 7.07 · sobre Tinta 8.55 |
| *Añil* (opcional, decisión) | `#2B3FD6` | Segundo color escaso, si se quiere | sobre Papel 6.62 · contra Señal 5.47 |

Las reglas operativas se desprenden de los números. Sobre Papel, Señal va **solo como área** (bloque, subrayado grueso, fondo de botón) y siempre con texto Tinta. Señal como color de texto va solo sobre Tinta o Monte. Los enlaces sobre claro usan Hoja. Está **prohibido el texto blanco sobre Señal**, que es el error típico de los botones verdes. Los estados nunca se codifican solo con verde frente a rojo: Robinhood recibió quejas de usuarios daltónicos justo por eso ([Design Compass](https://designcompass.org/en/2024/10/18/robinhood-rebranding/)) **[secundaria]**. Los ~420 `#4cfc0f` hardcodeados del código viejo seguramente esconden casos de verde sobre blanco: es deuda de accesibilidad real que la migración de tokens debe auditar, gradualmente **[inferencia]**. Falta correr una simulación de daltonismo y una revisión con APCA antes de fijar la paleta.

### Cómo usar el verde sin el cliché de negro + neón

El cliché no es el verde ni el oscuro; es la **proporción y el rol**: un punto de luz que ocupa menos del 5 % de la superficie sobre casi negro, rodeado de etiquetas monoespaciadas. La comunidad de Framer ya describe el "green-grid look" sobre negro como una seña de landing hecha por IA ([Framer Community](https://www.framer.com/community/posts/AatqTvRiuEmeERyAVHa8sr/)) **[opinión]**. Las marcas que usan bien un color estridente lo tratan como superficie o material. Wise pone su verde brillante sobre un verde bosque propio, no sobre negro ([Tearsheet](https://tearsheet.co/marketing/from-safe-blue-to-citrus-green-how-wise-rebranded-to-an-identity-that-is-exciting-and-good-for-its-bottom-line/)). Robinhood acompaña su neón con neutros maduros y una **serif editorial para titulares** ([Porto Rocha](https://portorocha.com/robinhood)). Mercado Pago llevó el amarillo como campo de fondo completo en México ([Expansión](https://expansion.mx/mercadotecnia/2025/03/18/mercado-pago-ahora-tiene-fondo-amarillo)) **[sólida como hechos de marca; la lección es inferencia]**.

Para USERS se proponen tres usos y ninguno más. El primero es el **marcatextos**: Señal detrás de las palabras que nombran lo que cambia ("tus cotizaciones", "tu caja", "tu corte"), como un resaltador fluorescente sobre papel de oficina. Es un gesto de comercio real, no de terminal, y codifica información, que es lo que exige el brief §5. El segundo es el **campo único**: una sola vez en toda la página, cuando el hero se abre. El tercero es **Señal sobre Monte** en las caras internas de los casos, con lo que la relación claro/oscuro adquiere significado: **claro es la cara pública del negocio y oscuro la cara interna** **[inferencia de diseño]**. El ancla cultural más honesta para un estudio que hace puntos de venta es el lenguaje de la operación del comercio mexicano (rótulo de precio, ticket de caja, cotización), con estudios como Panamá Studio que modernizan la rotulación trabajando con rotulistas reales ([Materia](https://materia.press/taqueria-gabriel-and-the-art-of-the-rotulo/)). No van papel picado ni calaveras: no tienen relación con el giro y son cliché turístico.

### Tipografía: tres pares, uno recomendado, y una trampa de carga

DM Sans (actual) ocupa el **#21** en popularidad de Google Fonts y JetBrains Mono el **#42**. Inter (#5), Space Grotesk (#58), Instrument Serif (#67) y Fraunces (#71) también se leen ya como plantilla ([catálogo de Google Fonts](https://fonts.google.com/metadata/fonts)) **[sólida para el ranking; "se lee a plantilla" es inferencia]**. Hay tres pares candidatos con `latin-ext` y menos uso:

| Par | Display | Texto | Datos | Por qué / riesgo |
|---|---|---|---|---|
| **1 · Rótulo preciso** (recomendado) | Big Shoulders (#530; opsz 10–72, wght 100–900) | Archivo (wdth 62–125) | Martian Mono, solo para folios y tickets reales | Condensada de señalización: el titular largo cabe enorme en 375 px y conecta con el rótulo comercial. Riesgo: en mayúsculas lee "cervecería artesanal"; componer en caja de oración. |
| **2 · Documental editorial** | Newsreader (#105; opsz 6–72) | Schibsted Grotesk | — | Precedente Robinhood (serif + neón = madurez); va con "editorial, documental" de `DESIGN_DIRECTION.md`. Riesgo: leer como periódico sin interfaz real al lado. |
| **3 · Sistema variable** | Hubot Sans (#1323; wdth 75–125) | Mona Sans | Martian Mono | Una superfamilia coherente; el eje de ancho permite animar el titular solo con CSS. Riesgo: la más "tech" de las tres, cerca del cliché. |

La recomendación del par 1 es **[inferencia]** y debe probarse contra el titular real, revisando que los diacríticos en mayúscula (Á, É, Ñ) no choquen con un interlineado menor que 1. Hay una trampa técnica que el brief no anticipa. Con `display: "optional"`, la estrategia anti-CLS actual, si la fuente no llega en una ventana muy corta, el navegador usa la de respaldo **durante toda esa vista** **[inferencia sobre la semántica de `font-display`]**. En un Android de entrada con 4G irregular, que es justo el visitante típico, el primer vistazo podría salir sin la display. Por eso **el wow no puede depender de la tipografía**: debe sostenerse con el material real y la apertura. Además, el archivo woff2 de la display debe recortarse a los ejes y pesos usados, y medirse antes de decidir ([Next.js: Font](https://nextjs.org/docs/app/api-reference/components/font)).

## Cero kilobytes de JavaScript para el wow, y un presupuesto pensado para prepago

El visitante de referencia no es un iPhone con wifi. Es un **Android de gama de entrada en 4G y con prepago**. El 97 % de los internautas usa smartphone ([INEGI ENDUTIH 2025](https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2026/endutih/ENDUTIH_25_RR.pdf)), Android tiene el **78 %** del tráfico móvil ([StatCounter](https://gs.statcounter.com/os-market-share/mobile/mexico/2025)), el **85 %** de las líneas es de prepago y el **77 %** es 4G ([Counterpoint](https://counterpointresearch.com/cn/reports/mexicos-telecom-operator-landscape-prepaid-at-the-core-4g-leads-5g-builds-and-outlook)), y el teléfono más vendido de LatAm en 2025 fue el Galaxy A06 ([GSMArena](https://www.gsmarena.com/counterpoint_samsung_galaxy_a06_was_the_bestselling_phone_in_latam_for_2025-news-71620.php)) **[sólida/secundaria]**. La mediana de Ookla es de 45 Mbps, pero Bait, el operador virtual de Walmart, promedia 14.6 Mbps ([Opensignal](https://insights.opensignal.com/2025/08/06/bait-disrupted-the-mexican-market-but-can-it-remain-attractive-with-higher-costs/es)). Las pruebas deben hacerse con *throttling* de red **y** de CPU (4×), y cada megabyte de video le cuesta dinero al visitante.

La plataforma ya permite el wow sin librerías. Las animaciones CSS ligadas al scroll (`animation-timeline: scroll()/view()`, `animation-range`) funcionan en Chrome 115+, Safari 26+ (también iOS), Firefox 159+ y Samsung Internet 23+, con **89 % del uso global** ([caniuse](https://caniuse.com/mdn-css_properties_animation-timeline); [web.dev, octubre 2026](https://web.dev/blog/web-platform-10-2026)), y corren con muy poco trabajo del hilo principal ([Chrome for Developers](https://developer.chrome.com/blog/scroll-animation-performance-case-study)) **[sólida]**. Las View Transitions dentro del mismo documento tienen **93 %** de soporte ([caniuse](https://caniuse.com/view-transitions)), y en Next 16 funcionan "sin configuración" con `import { ViewTransition } from 'react'` ([Next.js: View transitions](https://nextjs.org/docs/app/guides/view-transitions)) **[sólida, documentación primaria]**. `@starting-style`, con 93 % de soporte, cubre la apertura única al cargar ([caniuse](https://caniuse.com/mdn-css_at-rules_starting-style)).

La receta, en orden, es esta. El **LCP es el titular de texto** renderizado en el servidor. Las caras pública e interna son fotogramas AVIF/WebP con `aspect-ratio` reservado; el que esté arriba del pliegue lleva `fetchPriority="high"`, no `priority`, que en Next 16 está obsoleto ([Next.js: Image](https://nextjs.org/docs/app/api-reference/components/image)). La apertura anima solo `clip-path`, `transform` y `opacity`, envuelta en `@supports (animation-timeline: view())` y `@media (prefers-reduced-motion: no-preference)`. El estado sin animar es el estado final completo. Los clips son `<video muted playsinline loop preload="none">` cortos, que IntersectionObserver reproduce al entrar en pantalla, siempre con poster. **El video nunca se controla con el scroll**: el *scrub* exige que cada fotograma sea keyframe, lo que lleva un MP4 de 1280 px de ~1–2 MB a ~8 MB ([muffinman.io](https://muffinman.io/blog/scrubbing-videos-using-javascript/)) **[práctica]**. Con el modo de bajo consumo, iOS bloquea el autoplay aunque el video esté silenciado ([WebKit #216887](https://bugs.webkit.org/show_bug.cgi?id=216887)) **[reportes de desarrolladores]**. Por eso **el wow se diseña sobre fotogramas fijos y el video es una mejora**, nunca el soporte del efecto.

| Presupuesto (Android de entrada, 4G, p75) | Valor | Base |
|---|---|---|
| LCP | ≤ 2.5 s; elemento = titular de texto | Umbral "good" de Core Web Vitals ([web.dev](https://web.dev/articles/vitals)) **[sólida]** |
| INP | ≤ 200 ms; sin listeners de `scroll` ni `requestAnimationFrame` permanentes | [web.dev](https://web.dev/articles/vitals) **[sólida]** |
| CLS | ≤ 0.1, objetivo 0: alturas reservadas en el panel, el bloque de giro y los clips | [web.dev](https://web.dev/articles/vitals) **[sólida]** |
| JS adicional del wow | 0 kB de animación; solo la isla del alternador y del selector | **[inferencia]** |
| Fotograma del hero | ≤ 100 KB AVIF/WebP por capa visible | **[inferencia]** |
| Cada clip | ≤ 1–2 MB, H.264 ~720p, GOP normal, 6–10 s; carga después del LCP y al entrar en pantalla | **[inferencia]** |
| Video con `Save-Data: on` o `prefers-reduced-motion` | Solo posters | [web.dev: Save-Data](https://web.dev/articles/optimizing-content-efficiency-save-data) **[sólida para Chromium]** |

El contexto explica por qué importa. En móvil, solo el **62 %** de los orígenes tiene un LCP bueno y el LCP es la métrica que más reprueba ([Web Almanac 2025](https://almanac.httparchive.org/en/2025/performance)) **[sólida, vía secundarias]**. En generación de leads, mejorar 0.1 s se asoció con **+21.6 %** de avance del primer paso del formulario al envío ([web.dev: Milliseconds make millions](https://web.dev/case-studies/milliseconds-make-millions)) **[patrocinado por Google, correlacional, 2019]**.

**Cuándo sí se justificaría una librería** (todas requieren autorización):

| Necesidad | Librería | Costo aproximado |
|---|---|---|
| Arrastrar con el dedo para "abrir" el negocio con física de gesto | Motion con `LazyMotion` + `m` | ~4.6 kB, según el propio Motion |
| Coreografía larga y condicionada (varias escenas fijadas con lógica) | GSAP + ScrollTrigger, cargado después del LCP | ~30–40 kB gzip; gratuito desde 3.13 ([GSAP](https://gsap.com/blog/3-13/)) |
| Ilustración interactiva con estados | Rive / dotLottie | ~222 KB br / ~33 kB + ~500 KB de WASM ([Rive](https://rive.app/docs/runtimes/runtime-sizes.md)) |
| 3D | Three.js | > 130–160 KB gzip |

Rive, dotLottie y Three.js no encajan con un wow hecho de interfaces reales. El scroll suavizado tipo Lenis no se recomienda para un público móvil ([Thoughtworks Radar](https://thoughtworks.com/radar/languages-and-frameworks/lenis)). Por la misma razón conviene auditar el `components/site/SmoothScroll.tsx` que ya existe: si intercepta el scroll nativo, compite con el INP y con las animaciones CSS ligadas al scroll **[inferencia, no auditado]**.

## Lo que hay que producir antes de que el wow se vea nítido

Hoy los videos y capturas reales están a 960 px y se ven suaves en pantallas retina, y no existe ninguna fotografía real (`REDESIGN_BRIEF.md` §4). Linear muestra que una interfaz real sin dispositivo alcanza como hero si es legible ([linear.app](https://linear.app/)) **[observación]**. Esa legibilidad es la que falta.

| # | Asset | Detalle | Prioridad |
|---|---|---|---|
| 1 | Recaptura en alta de las caras públicas | Greek Gym y Las Frescas a 1920 px en desktop y a 390 px en móvil, con datos reales publicables | Bloquea el hero |
| 2 | Recaptura de las caras internas | Admin/POS de Greek Gym (caja, inventario, corte, perfiles) y cotizador de Las Frescas; revisar que no haya PII ni cifras sensibles; permiso del cliente | Bloquea el hero |
| 3 | Capas separadas para la apertura | Las mismas pantallas exportadas en 3–4 capas (encabezado, tarjetas, ticket) para el revelado con `clip-path` | Hero |
| 4 | Clips de 6–10 s por momento | Las Frescas: armar una barra · Greek Gym: cobrar en caja, hacer el corte · Llevelín: venta en caja, inventario (sin el clip de reporte). Silenciados, ~720p, con poster | Secciones 3 y 4 |
| 5 | Contenido de los 8 giros | Respuesta honesta por giro + una pregunta de dolor por giro, validadas por Haza | Sección 2 |
| 6 | Pictogramas propios de los 8 giros | Sistema sencillo y legible (el principio de Wyman, no su estilo); sin emojis ni íconos de librería | Sección 2 (opcional) |
| 7 | Sesión de fotografía documental | Haza trabajando; negocios cliente; manos usando el POS. Con permisos | Desbloquea la sección 6 |
| 8 | Autorización de testimonios | Nombre, negocio, foto y texto exacto aprobado | Desbloquea la sección 7 |
| 9 | Imagen Open Graph | La vista previa del enlace compartido por WhatsApp es, para muchos, la primera impresión **[inferencia]** | Lanzamiento |
| 10 | Ticket real impreso por un POS (opcional) | Fotografiado, con datos de prueba borrados o reemplazados por datos reales autorizados; nunca cifras de prueba presentadas como reales | Opcional |
| 11 | Pieza de rotulista (opcional) | Una sola, fotografiada; es material real y humano ([Materia](https://materia.press/taqueria-gabriel-and-the-art-of-the-rotulo/)) | Opcional |

## Nueve decisiones que solo Haza puede tomar

| # | Decisión | Evidencia disponible | Recomendación |
|---|---|---|---|
| 1 | Concepto wow | Ver la primera sección | A en el hero + B-lite en la segunda pantalla + C como orden de la sección 3 |
| 2 | ¿Se autoriza modificar el Motor para precargar el giro (B-completo)? | 1-800-DENTIST, progreso dotado y pie en la puerta: convergentes pero débiles | Lanzar B-lite, medir 4–6 semanas y decidir con datos; si se autoriza, marcar el giro como hecho y editable, sin volver a preguntarlo |
| 3 | Caso por defecto del hero | Greek Gym: dos caras literales y mejor material; Las Frescas: el dolor más claro | Greek Gym por defecto, con el resto de la página equilibrando el peso; o rotar por giro |
| 4 | Tipografía display | Saturación medida de DM Sans/JetBrains Mono | Prototipar el par 1 contra el par 2 con el titular real y medir el woff2 |
| 5 | Segundo color | Añil pasa AA sobre Papel y convive con Señal | Ninguno al inicio; Añil solo si hace falta un segundo código |
| 6 | Precios o rangos | Clutch: costo transparente = lo más valorado del sitio (25 %, 2020); TrustRadius: 71 % más propenso a comprar con precios visibles (global) ([Clutch](https://clutch.co/press-releases/b2b-buyers-most-concerned-about-transparent-costs-b2b-companies-websites); [TrustRadius](https://solutions.trustradius.com/vendor-blog/tech-buyers-demand-honest-and-up-front-pricing-info/)); sin datos mexicanos | Punto medio: la FAQ explica de qué depende el costo, sin tabla; probar después una variante con rango "desde" |
| 7 | Testimonios | Sin confirmar si son reales y están autorizados | Omitir hasta tener confirmación por escrito |
| 8 | "Productos propios" y el menú "Productos" del header | El brief prohíbe presentar ACTIIVA/ADA/WBTF/USERS Core como productos de USERS; el header aún enlaza a "Productos" | Fuera de la home; revisar ese enlace del menú como deuda aparte |
| 9 | Promesas operativas | Tiempo de respuesta por WhatsApp, propuesta con precio antes de empezar, CFDI, pago por etapas, alcance del acompañamiento | Publicar solo lo que se pueda sostener; cada "[por confirmar]" del plan depende de esto |

Quedan además dos decisiones del brief que este informe no cambia: autorizar o no alguna dependencia de animación (la recomendación es no hacerlo para esta fase) y qué hacer con el intento D3.1 sin commit. Sus tokens pueden servir de base técnica, pero su dirección visual es precisamente la que se rechazó.

## Riesgos

| Riesgo | Por qué importa | Mitigación |
|---|---|---|
| El selector promete más evidencia de la que existe | 5 de 8 giros no tienen caso propio; inventar similitudes viola la regla número uno | Copy honesto de "lo más parecido"; "Otro" muestra los tres casos |
| B-completo depende del Motor | Hoy no se puede tocar; el paso 1 empieza con el nombre del negocio | Diseñar B-lite como producto completo; B-completo es una mejora |
| El selector empuja el CTA fuera de la primera pantalla en móvil | NN/g: la autoclasificación como navegación principal genera fricción | Selector en la segunda pantalla; CTA y WhatsApp siempre en la primera |
| El wow depende de material suave a 960 px | Con capturas borrosas no hay "esto es de verdad" | Recaptura antes de construir (assets 1–3) |
| La fuente display no aparece en la primera visita | `display: optional` + 4G irregular | El wow descansa en el material y la apertura; display ligera y recortada |
| Autoplay bloqueado en iOS con bajo consumo | El efecto quedaría vacío | Apertura sobre fotogramas fijos; video como mejora |
| Costo en datos para usuarios de prepago | El 85 % es prepago | Presupuesto de la sección técnica; `Save-Data` sirve solo posters |
| Contenido detrás de una interacción no se indexa | Googlebot no hace clic ([Ahrefs](https://ahrefs.com/blog/javascript-seo)) | Titular y casos en el HTML inicial; los 8 giros embebidos; FAQ con `<details>` |
| Sensibilidad al movimiento | Los deslizamientos direccionales son el disparador más común ([Next.js](https://nextjs.org/docs/app/guides/view-transitions)) | Morph y fundido; `prefers-reduced-motion` deja el estado final; no nombrar elementos que se tocan rápido durante una View Transition |
| Greek Gym domina otra vez | El borrador anterior lo hizo | Mismo peso en la sección 4; caso del hero decidido por Haza |
| Llevelín mal etiquetado | No tiene URL pública; el clip de reporte trae cifras de prueba; no se ve autocobro ni islas | "Próximo lanzamiento" siempre; sin enlace externo; sin ese clip |
| `motor-analisis.webp` usado como evidencia | Tiene datos ficticios de demo | Solo dentro de MotorCTA, nunca en casos |
| Verde sobre claro o texto blanco sobre verde | 1.21:1 y 1.38:1 | Reglas de la paleta; auditar el código viejo gradualmente |
| `SmoothScroll.tsx` compite con el scroll nativo | INP y accesibilidad | Auditarlo antes del slice del hero |
| La evidencia de conversión es débil | No hay datos de PyMEs mexicanas; casi todo es de proveedores | Línea base del Motor antes del lanzamiento; decidir con GA4 propio, sabiendo que el consentimiento subestima los conteos |
| Expansión del alcance | El plan toca hero, tokens, tipografía y contenido | Ejecutarlo slice por slice con aprobación entre cada uno (`IMPLEMENTATION_ROADMAP.md`) |

## Conclusión

La investigación cambia la pregunta de "¿cuál de los tres conceptos?" a "¿qué trabajo hace cada uno?". El momento wow y la conversión no tienen que ocurrir en el mismo gesto. El wow debe pasar sin pedir nada, en 3 segundos y con el material más real disponible: abrir un negocio y mostrar su sistema. La conversión debe empezar con una pregunta que el dueño responde sin pensar y que continúa de forma natural en el análisis. Separarlos protege a los dos: el hero no depende de que alguien toque nada, y el selector no tiene que deslumbrar, solo responder con honestidad.

La restricción de "solo evidencia real" resulta ser una ventaja de diseño, no un límite. Con tres casos y sin fotografía, la única forma de impresionar es mostrar interfaces de verdad, legibles y en contexto, y eso es justo lo que la competencia de plantillas oscuras con neón no puede copiar. Lo que separa este plan de un buen resultado no es técnica, que la plataforma ya resuelve sin librerías, sino tres cosas que no se programan: recapturar el material en alta, que Haza confirme las promesas operativas que la FAQ necesita y medir la línea base del Motor antes de cambiar nada, para que el rediseño pueda demostrar que convirtió y no solo que se ve mejor.
