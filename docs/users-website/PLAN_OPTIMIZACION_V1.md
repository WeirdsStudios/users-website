# PLAN DE OPTIMIZACIÓN V1 — users.mx

> Fecha: 2026-11-29 · Base: 7 auditorías (UX/CRO, growth, estrategia, SEO, Motor, solución y caso) contrastadas con el código publicado (`b6bbc6a`).
> Regla: nada se publica con datos inventados. Las decisiones de Haza están en el §2.
> **Regla de diseño (Haza, 2026-11-29):** el sitio debe verse editorial, no como bloques de texto: fotos de stock e imágenes alusivas, iconos y gráficas, tipo infografía de negocios. Menos párrafos, más visual.
> **Home (Haza, 2026-11-29):** «Por qué USERS» y «Lo acordamos por escrito» viven en /soluciones; «Los expertos que nos acompañan», en /nosotros. La barra superior es siempre oscura.

---

## 1. Qué encontraron las auditorías, verificado contra el código

| Hallazgo | ¿Es real hoy? | Dónde |
|---|---|---|
| «12 preguntas» en un lado y «5 pasos» en otro | Sí | `app/contacto`, `app/llms.txt`, `lib/knowledge-base.ts` (hoy el Motor tiene 12–14 preguntas visibles según respuestas) |
| Sitio Funcional: 3–5 semanas vs «6 a 14 semanas si lleva cotizador» | Sí | FAQ de `soluciones/desarrollo-web` |
| «Greek Gym y Las Frescas empezaron aquí» en Sitio Funcional | Sí | `soluciones/desarrollo-web` |
| Greek Gym respalda 4 niveles distintos | Sí | desarrollo-web, Niveles, software-a-medida, portales |
| «Diagnóstico» nombra dos cosas (Motor gratis y revisión previa a App a medida) | Sí | site-config, Niveles, software-a-medida, Motor |
| Equipo: 5 expertos en Home vs «colaboradores» en Nosotros | Sí | `app/nosotros` |
| Jerga: PWA, fullstack multiplataforma, Product Management, Cloud y redes | Sí | software-a-medida, site-config, expertos, ComoTrabajamos |
| «Sin registro ni tarjeta» | Sí | `MotorCTA.tsx` |
| Flotante «¿Necesitas ayuda?» (soporte) compite con prospectos | Sí | `SupportWidget.tsx` |
| Motor abre con nombre del negocio e ingresos | Sí | orden de `lib/motor/questions.ts` |
| Blog con «ACTIIVA» en título y URL | Sí | `lib/blog.ts` |
| La tesis fuerte («un sitio que solo informa deja el trabajo donde estaba») no está en el hero | Sí | Nosotros y desarrollo-web |
| Precio y 60/40 en letra chica; «A cotizar» más grande que los precios | Sí | Hero y Niveles |
| Home de 16 secciones, precio ×8 y «Analizar mi negocio» ×7 | Sí | Home |
| Casos sin resultados, tiempos ni rangos | Sí | `lib/projects.ts` (por regla: sin cifras no comprobables) |
| Las Frescas «en operación» en vercel.app | Sí | `lib/projects.ts` |
| Eventos de analítica | **Ya existen** casi todos (`analysis_started/progressed/completed`, `solution_viewed`, `project_viewed`, `whatsapp_clicked`…). Faltan los de cierre comercial. | `lib/analytics/events.ts` |

**Lo que NO se aplica porque ya está resuelto o es de una versión vieja indexada:**
- Precios $12,900 / $24,900 / $39,900 y «Web Activa»: son de índices viejos. Se confirma en la fase 10 con un rastreo de las 25 rutas.
- ACTIIVA como «línea vertical»: se separó de users.mx por decisión.
- «Sin contrato forzoso»: se retiró por decisión; queda «el seguimiento es opcional».

---

## 2. Decisiones de Haza (2026-11-29)

| # | Tema | Decisión |
|---|---|---|
| D1 | Identidad | **Nombre y foto real** (Haza Munguía) con trayectoria breve en Home, Nosotros y cierre. Reemplaza la regla «sin nombres propios». Falta: foto real. |
| D2 | Propiedad | **Se queda como está** («se acuerda por escrito» + Escríbele a un experto). |
| D3 | Hero | **Variante B:** «Que tu página web también trabaje por tu negocio.» |
| D4 | Home | **Sí, a 9 secciones.** |
| D5 | Greek Gym | **Ejemplo de App a medida** (junto con Llevelín). Plataforma se ilustra con PITAHAYA (demo). El Motor deja de decir «Plataforma… como Greek Gym». |
| D6 | Tiempos | **3 a 5 semanas** un Sitio Funcional, en todo el sitio (se quita «6 a 14»). |
| D7 | Llamada | **Sí, con Google Calendar.** Falta: enlace de agenda y tiempo de respuesta. |
| D8 | Datos de casos | **Pendiente:** Haza los pasa después; mientras, sin cifras. |
| D9 | Las Frescas | **Sin dominio propio: se oculta la URL visible.** |
| D10 | Calculadora | **Sí, aparte del Diagnóstico**, con valores que pone el usuario y aviso de resultado hipotético. |
| D11 | Formulario propio | **Sí; autorizado tocar API y CRM.** |
| D12 | RFC | **Sí:** MUAH930614K04 en el pie. |
| D13 | Demos / Llevelín | **«Demo en vivo» se queda.** Llevelín es **cliente real en pruebas** → etiqueta «En pruebas con el cliente». |
| D14 | ¿Cambio de proveedor? / ¿Si USERS deja de existir? | **No se agregan.** |
| D15 | Garantía | **Sí:** «Si no lo apruebas, no pagas el 40% final y seguimos ajustando hasta cumplir lo acordado.» |
| D16 | Costo año 2 | **Pendiente:** Haza pasa la cifra; mientras, sin número. |

**Pendientes de Haza:** foto real, enlace de Google Calendar, tiempo de respuesta, costo anual de dominio + hosting, semanas de entrega y resultados de Greek Gym y Las Frescas.

---

## 3. Plan por fases

### Fase 1 — Consistencia (sin decisiones, se puede hacer ya)
1. Un solo nombre: **«Diagnóstico gratuito»** (5 pasos · unos 3 minutos). La fase previa a App a medida pasa a **«revisión de tu proceso»**. Archivos: contacto, llms.txt, knowledge-base, site-config, Niveles, software-a-medida, MotorCTA.
2. desarrollo-web: quitar «Greek Gym … empezaron aquí» (queda Las Frescas). La FAQ de tiempos dice 3 a 5 semanas (D6).
3. Una sola fórmula del equipo en todo el sitio (Home, Consultoría, Nosotros).
4. Quitar jerga: PWA → «se instala en el celular como app»; «fullstack multiplataforma», «Product Management», «Cloud y redes» → lenguaje de negocio.
5. «Sin registro ni tarjeta» → **«Sin dejar teléfono ni correo»**.
6. Flotante de soporte: texto **«Soy cliente USERS»** y que no se encime con WhatsApp, la barra de precio y el banner de cookies en móvil.
7. Blog «De un gimnasio en Ecatepec al desarrollo de ACTIIVA»: nuevo título y URL sin ACTIIVA, con redirección 301.
8. Portales: el ejemplo de Greek Gym dice que reservan «por WhatsApp», justo lo que la página critica. Se corrige el ejemplo.
9. Recortar las 15 meta descriptions de más de 160 caracteres.

### Fase 2 — Hero y Home (D1, D3, D4, D15)
1. Hero con la tesis elegida. Precio y 60/40 en texto normal, no en monoespaciada chica.
2. ~~Línea de prueba bajo los botones~~: se quitó del hero por decisión de Haza (2026-11-29).
3. Botón principal que dice lo que recibe el usuario: **«Ver qué necesita mi negocio»**.
4. Nuevo orden (decisión de Haza, 2026-11-29: lo que ofrecemos va antes del portafolio, para no parecer una agencia web básica):
   1. Hero
   2. ¿Qué necesitas? («Empieza por aquí»; incluye Consultoría y el diagnóstico)
   3. Niveles e inversión («Cómo empezamos»)
   4. Trabajo real y testimonios
   5. Por qué USERS: comparativo frente a plantilla, freelancer y agencia + pilares en una línea
   6. Cómo trabajamos y condiciones (60/40, garantía, 3 rondas, alcance por escrito)
   7. Quién lo construye (Haza Munguía)
   8. Preguntas frecuentes
   9. Cierre con dos rutas
5. Menos repetición: precio en hero, niveles y cierre; textos de botón distintos por sección.
6. Etiquetas de sección con más contraste y que orienten.
7. Una línea: «Trabajamos con negocios de todo México, por videollamada».

### Fase 3 — Soluciones (un solo eje de decisión)
1. Quitar la agrupación Presencia / Operación / Clientes en /soluciones; se ordena por lo que quiere lograr el cliente.
2. Matriz por nivel: **«Entra en el desde» / «Sube el precio si agregas»**, con ejemplo real.
3. Misma profundidad en cotizadores, portales, punto de venta y software a medida (cuándo sí conviene, cuándo no, ejemplos en México).
4. El caso correcto junto a cada solución, con formato **Antes / Ahora**.
5. Botones con contexto: «Cotizar mi sitio», «Cotizar mi plataforma», «Platicar sobre mi proyecto», «Quiero una solución como esta».

### Fase 4 — Diagnóstico gratuito (Motor) · HECHA (pendiente de publicar)

> Implementada: nuevo orden (giro → qué quieres mejorar → cómo trabajas → qué necesitas → opcionales con nombre al final), resumen bajo «Paso X de 5», pantalla previa con ejemplo del resultado, columnas «Resolver hoy / Dejar para después» y recomendación honesta «no construyas nada», guardar como PDF (impresión), compartir resumen con referencia, mensaje de WhatsApp armado, `?desde=` (soluciones y casos), y calculadora `/calculadora` aparte con resultado hipotético. Detalle en MOTOR_AUDITORIA_V1.md §10.
1. Nuevo orden: giro → qué quieres mejorar → cómo trabajas hoy → qué necesitas → (opcional) tamaño e ingresos → nombre del negocio al final.
2. Bajo «Paso X de 5», qué se responde en ese paso.
3. Antes de empezar: vista previa de cómo se ve el resultado.
4. Resultado con dos columnas: **Resolver hoy / Dejar para después**, y la recomendación honesta de no construir cuando aplique.
5. Guardar en PDF y compartir con referencia privada.
6. El mensaje de WhatsApp se arma solo con giro, prioridad, nivel sugerido y referencia.
7. Si el usuario llega desde un caso o una solución, el Motor lo sabe (`?desde=`) y ajusta las primeras preguntas.
8. Verificar de punta a punta que nunca se pide contacto para ver el resultado; actualizar las pruebas del Motor.
9. Calculadora de costo del trabajo manual, aparte del Diagnóstico (D10).

### Fase 5 — Casos como evidencia
1. Plantilla única: Reto → Qué hicimos → Qué cambió → Tiempo de entrega → Rango de inversión → Testimonio. Solo con datos reales (D8).
2. Etiquetas de demos y Llevelín (D13); URL de Las Frescas (D9).
3. Grabaciones de pantalla reales en Home y en Soluciones, no solo en la página del caso.
4. Sustituir las fotos de stock más genéricas por capturas de trabajo real donde se pueda.

### Fase 6 — Objeciones
Preguntas nuevas, colocadas donde se decide (Home, Contacto, página de cada nivel), no solo en Ayuda:
- ¿El sitio y los datos son míos? (D2)
- ¿Cuánto pago después del primer año? (D16)
- ¿Por qué no Wix, Shopify o una app de citas?
- ¿Trabajan fuera de CDMX?
- ¿Qué pasa si no lo apruebo? (D15)
- ¿Pueden aprovechar lo que ya tengo (dominio, sitio, datos)? ¿Tengo que detener mi operación?
- ¿Me capacitan para usarlo?
- ¿Necesito pagar publicidad para que funcione?

### Fase 7 — Contacto y cierre
1. Tiempo de respuesta comprometido y agendar 15 minutos (D7).
2. Mensajes de WhatsApp distintos según la página de origen.
3. Formulario propio de solicitud (D11).
4. Línea final: «Antes de pagar un peso recibes por escrito qué incluye, cuánto cuesta y cuándo se entrega.»

### Fase 8 — Medición
1. Los eventos del sitio ya existen. Se añade el paso del diagnóstico en que la gente abandona y el clic del botón del resultado.
2. Eventos de cierre en el CRM (`lead_qualified`, `proposal_sent`, `deal_closed`): tocan el CRM, requieren tu autorización.
3. Píxeles de GA/Meta/Google Ads: solo después de la revisión legal del aviso de privacidad.

### Fase 9 — SEO y descubrimiento
1. Google Search Console + sitemap, Bing Webmaster, Perfil de Negocio de Google.
2. Verificar que users.mx redirija a www.users.mx y los datos estructurados (Organization, FAQPage).
3. Enlaces: redes de USERS, crédito «Sitio por USERS» en los sitios de clientes, directorios mexicanos.
4. Blog por intención de búsqueda: «cuánto cuesta una página web para negocio», «cotizador en línea», «pasar de Excel y WhatsApp a un sistema»; cada artículo enlaza al Diagnóstico y a su solución.
5. LCP de la Home (~3.6 s simulado) a menos de 2.5 s.

### Fase 10 — QA final
`tsc`, lint, pruebas del Motor, `qa:fotos`, axe en las 25 rutas, Lighthouse, recorrido completo en móvil, rastreo de producción de frases y precios retirados, revisión en tu teléfono.

---

## 4. Orden recomendado
1. Fase 1 (ya, sin decisiones).
2. Fase 2 y Fase 3 (la foto real entra cuando llegue).
3. Fase 4 (Motor, con la calculadora) y Fase 6 (objeciones; el costo del año 2 cuando llegue la cifra).
4. Fase 5 cuando tengas los datos de los casos (D8, D9, D13).
5. Fase 7 (formulario propio y agenda) y Fase 8.
6. Fase 9 en paralelo desde ya (Search Console no depende de nada).
7. Fase 10 antes de cada publicación.

---

## Estado de las fases 5 a 10 (2026-11-30)

| Fase | Qué se hizo | Pendiente de Haza |
|---|---|---|
| 5 · Casos | `Project.resultado` (antes / ahora / tiempo / inversión / testimonio) y bloque «Qué cambió» en la página de cada caso. Solo se muestra lo que tiene dato real (D8). Las Frescas y Greek Gym tienen antes/ahora cualitativo. | Semanas, inversión y testimonio de Greek Gym y Las Frescas; grabaciones y capturas reales (Home/Soluciones, PITAHAYA sin nombres reales). |
| 6 · Objeciones | `lib/objeciones.ts`: propiedad, costo del año 2, por qué no Wix, fuera de CDMX, qué pasa si no apruebas, más «lo que ya tengo», capacitación y publicidad. Aparecen en Home, Contacto y Soluciones. | Confirmar el texto de «lo que ya tengo» y «publicidad» (redacción mía). Dar el costo anual de dominio + hosting (D16); mientras tanto solo se cita el plan de $399/mes. |
| 7 · Contacto | Formulario propio en `/contacto` (`/api/contacto`, guarda en `analisis_negocio`, avisa por correo), llamada de 15 min, mensaje de WhatsApp según la página, RFC en el pie. | `contact.responseTime` y `contact.agendaUrl` en `lib/site-config.ts`. Hasta entonces la llamada se pide por WhatsApp y no se promete plazo. |
| 8 · Medición | Eventos `analysis_step_abandoned`, `analysis_result_cta_clicked`, `contact_form_submitted`; tabla `crm_events` y eventos `lead_qualified`, `proposal_sent`, `deal_closed`, `deal_lost`. Se corrigió un error previo: mover una oportunidad escribía en una columna inexistente (`status` en vez de `stage`). | Correr `supabase/migrations/20261129000000_users_crm_events.sql` en Supabase. Píxeles de GA/Meta/Ads: esperan la revisión legal del aviso de privacidad. |
| 9 · SEO | 3 artículos por intención de búsqueda (precio de una página web, cotizador en línea, de Excel/WhatsApp a un sistema), con cifras leídas de `site-config`. Entran solos al sitemap. | Guía manual abajo. |
| 10 · QA | tsc y eslint limpios; 33 pruebas (`npm test`); `next build` correcto; 29 URLs del sitemap en 200 y sin enlaces internos rotos; recorrido móvil sin desbordes. | Verificar producción tras el push. |

### Guía SEO (pasos de Haza, uno por vez)

1. **Search Console**: agregar la propiedad de dominio `users.mx` (verificación por DNS), enviar `https://www.users.mx/sitemap.xml` y pedir indexación de los 3 artículos nuevos.
2. **Bing Webmaster Tools**: importar la propiedad desde Search Console.
3. **Vercel → Domains**: confirmar que `users.mx` redirige a `www.users.mx` (308). La canónica del sitio es `www`; no se agregó redirección en código para evitar un bucle si el panel ya la hace.
4. **Perfil de Negocio de Google**: crear o reclamar el perfil con nombre, categoría, servicios, sitio `https://www.users.mx` y WhatsApp igual que en el sitio.
5. **Enlaces**: «Sitio por USERS» con enlace en los sitios de clientes, perfiles de WhatsApp/Instagram/LinkedIn con el mismo nombre y sitio, y los directorios que apliquen.
6. **LCP de la Home**: la simulación daba ~3.6 s; el objetivo es menos de 2.5 s. Se mide con PageSpeed/Search Console una vez en producción.

---

## Actualización del 2026-11-30 (tarde)

**Hecho**
- Supabase: producción apuntaba a un proyecto inexistente (`dehgbu…`, desde el 15 de nov). Ahora usa `users-mx-motor` (`uoewgj…`), con llaves nuevas en Vercel (Production y Preview).
- Base de datos: creada `crm_events`; agregadas a `analisis_negocio` las columnas `respuestas`, `diagnostico` y `referencia` (estaban en `supabase/schema.sql` pero no aplicadas). Probado: el formulario guarda la fila y manda el correo.
- Ping diario `/api/keepalive` (tarea en `vercel.json`) para que el plan gratuito no pause el proyecto. **Quitarlo cuando el proyecto pase a Pro.**
- Precio de Sitio Funcional: $9,800 MXN con IVA (`COMMERCIAL_OFFERS` en `lib/site-config.ts`).
- Barra superior: solo «Soy cliente»; WhatsApp otra vez flotante, con mensaje según la página.
- Contacto: «Respondemos en menos de 24 horas» y llamada de 15 min con Google Calendar.
- Objeciones: costo del año 2 sin cifra, se define en la reunión de contratación. «Lo que ya tengo» y «publicidad» confirmadas.
- Casos: Greek Gym aprox. 16 semanas; Las Frescas 6 semanas; testimonios de Framestein (Jonathan Ayala) y PITAHAYA (Karina Romero). No se muestra inversión.
- SEO: Search Console verificado (DNS), sitemap enviado (29 páginas, correcto), 3 artículos nuevos con indexación solicitada; Perfil de Negocio creado (verificación en proceso, hasta 5 días); Bing importado desde Search Console. `users.mx` redirige 308 a `www.users.mx`.

**Pendiente**
- Pasar Supabase a Pro (Haza lo hará en estos días) y entonces quitar el ping.
- Revisar el estado de la verificación del Perfil de Negocio y subirle logo y fotos.
- Foto real, grabaciones y capturas reales (Home/Soluciones; PITAHAYA sin nombres reales).
- Píxeles GA/Meta/Ads: esperan la revisión legal del aviso de privacidad.
- Posible ajuste: Sitio Funcional dice «3 a 5 semanas» y el caso Las Frescas tardó 6.
- La pregunta del Centro de Ayuda «¿Quién paga el hosting y el dominio?» todavía cita el precio del plan de seguimiento.
