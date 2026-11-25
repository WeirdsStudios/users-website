# PLAN_FOTOS_V1 — Mejora del sitio actual con fotografía

> Fecha: 2026-11-23 · Decisiones de: Haza Munguía · Implementa: Claude Code
> **Fuente de verdad de esta iteración.** Reemplaza la dirección de diseño de `REDESIGN_BRIEF_v2.md` (el rediseño editorial claro). Siguen vigentes sus reglas de ingeniería, de no invención y de alcance técnico, y `ENGINEERING_RULES.md`.

## 1. Dirección

- **Se mantiene el diseño actual de producción**: negro, blanco, verde USERS, tipografía y componentes actuales. No hay rediseño; se agregan fotos y se reestructuran algunas secciones.
- La rama `feat/editorial-homepage` queda **descartada**. No se reutilizan sus colores, fuentes ni su Hero. No se borra hasta que Haza lo indique.
- **Slogan aprobado**: "Siempre contigo, siempre creciendo."
- **Mensaje central aprobado**: "Creamos sitios web que ayudan a vender más y operar mejor."
  - El slogan va en el cierre ("¿Empezamos?") y en el pie de página.
  - El mensaje central puede ir como línea bajo el titular del Hero, en la Fase B. El titular actual no cambia.

## 2. Reglas

- **Alcance técnico**: no tocar lógica del Motor de Análisis, CRM, portal, Auth, Supabase, backend, env ni Vercel. En la captura 10 solo cambian copy y presentación del Motor, no su comportamiento.
- **Git**: `git status` antes de empezar; commits pequeños; sin push, merge ni deploy; nada de `reset --hard`, `clean` ni `checkout --`. Reportar al terminar cada slice y detenerse.
- **Precios**: no cambiar ninguno en esta iteración. Los precios finales se deciden después, con una investigación aparte.
- **Equipo**: nunca "nuestro equipo" ni "empleados". Fórmula aprobada: "Trabajo con colaboradores especialistas en diseño, mercadotecnia y desarrollo, según lo que necesite tu proyecto." Haza responde por el proyecto.
- **Testimonios**: Haza confirmó que son reales y están autorizados. Se pueden mantener y reforzar.
- **Imágenes**:
  - Usar únicamente las de `_staging/users-fotos/` (ver `ASSET_MANIFEST_FOTOS.md`). Ningún otro stock.
  - Copiar a `public/` solo las que se usen realmente.
  - Toda imagen de IA que muestre a Haza o a clientes lleva un mini pie visible: **"Imágenes generadas con IA"**.
  - Sin créditos visibles, por decisión de Haza.
  - Decorativas: `alt=""`.
- **Rendimiento** (móvil, 4G lento): medir cada fase con `scripts/perf` contra `docs/users-website/LINEA_BASE_V1.md`; no empeorar LCP, INP ni CLS.
  - Foto del Hero con `fetchPriority="high"`, ≤ 90 KB.
  - Fotos bajo el primer pantallazo con carga diferida.
  - Fotos añadidas en la primera carga ≤ 120 KB.
- **Accesibilidad**: AA, objetivos táctiles ≥ 44 px, `prefers-reduced-motion` respetado (círculos y timeline sin movimiento).

## 3. Plan por captura

| # | Sección actual | Cambio | Asset | Fase |
|---|---|---|---|---|
| 5 | "Cuando un giro se repite, lo convertimos en producto" (ACTIIVA, MEDIICA…) | Eliminar la sección, la cadena "Web Activa → Plataforma → App a medida → Producto USERS", "Ver productos" y el link "Productos" del menú. No borrar rutas ni código. | — | A1 |
| 4 | Casos (Greek Gym, Las Frescas, Llevelín) | Cuadrícula compacta que quepa en una pantalla, cada cliente bien diferenciado, con botón "Ver caso" a su página. | Capturas existentes | A2 |
| 6 | "Qué pasa si trabajas con nosotros" (5 pasos) | Infografía de flujo (SVG/CSS) con ícono y entregable por paso, en vez de lista. | — | A3 |
| 8 y 9 | "Después de publicar, seguimos ahí" y planes de seguimiento | Timeline/infografía que diferencie los 3 servicios (Centro de atención, Planes de seguimiento, Cambios y evolución). Sin cambiar precios. | — | A4 |
| 10 | Motor ("La forma más fácil de empezar con USERS") | Menos texto y claim: **"En 5 pasos sabrás qué le falta a tu negocio en tecnología."** | `motor-analisis-resultado.webp` (opcional) | A5 |
| 1 | Hero | Foto de fondo hasta el borde inferior, muy oscurecida (casi invisible). La cuadrícula verde y todo lo demás se quedan. | `hero-negocio-local.webp` | B |
| 2 | Cards Presencia / Función / Control | Imagen arriba de cada card. | `card-presencia`, `card-funcion`, `card-control` | B |
| 3 | Servicios (Web Activa, Plataforma, App a medida) | Imagen arriba de cada card. | `servicio-web-activa`, `servicio-plataforma`, `servicio-app-a-medida` | B |
| 7 | "Hablas directamente con quien lo construye" | Imagen principal con el pie "Imágenes generadas con IA" y la fórmula de colaboradores. | `quien-responde-haza.webp` (alternativas: `haza-retrato-a/b`) | B |
| 12 | "¿Empezamos?" | Círculos flotantes con fotos reales de negocios, solo CSS, carga diferida; estáticos con reduced-motion. | `circulo-01` … `circulo-10` | B |
| 11 | Testimonios | Video corto sin audio (MP4/WebM, no GIF) por cliente. Haza aportará grabaciones de pantalla. | Pendiente de Haza | C |

## 4. Fases

- **A (sin fotos)**: A1 → A2 → A3 → A4 → A5, un slice por vez.
- **B (con fotos)**: Hero, cards, servicios, "Quién responde" y círculos.
- **C**: videos de testimonios.
- **D**: QA integral, medición, revisión visual de Haza. Deploy solo con autorización explícita.

## 5. Pendientes de Haza

- Precios finales (investigación aparte).
- Grabaciones de pantalla para la captura 11.
- Avisar a Greek Gym de que su logo aparece en la imagen de IA de "Quién responde".
- Revisar los términos de la licencia gratuita de las fotos de stock si decide mostrar créditos.
- Sustituir los retratos de IA por una foto real cuando la tenga.

## 6. Pendientes de decisión

Puntos que salieron durante la fase A y que se dejaron como estaban, a propósito:

- **Precios finales.** No se cambió ningún precio. Los planes de seguimiento siguen en $399 MXN/mes (Sitio) y desde $1,290 MXN/mes (Sistemas), leídos de `siteConfig`. Queda pendiente la investigación de precios (ver §5).
- **Destino de `/productos`.** Desde A1 y A1b, ningún enlace visible lleva a la ruta, pero sigue publicada (ACTIIVA, MEDIICA). Falta decidir si se queda, se retira o deja de indexarse. Se decide junto con los dos puntos siguientes.
- **Sitemap.** `app/sitemap.ts` sigue incluyendo `/productos`.
- **Chat y Central de Ayuda.** `lib/knowledge-base.ts` sigue mencionando los productos USERS (ACTIIVA, MEDIICA) en sus respuestas.
- **`components/sections/FAQ.tsx`.** No se renderiza en ninguna página, pero promete "soporte gratuito el primer mes" y "2 meses de descuento si contratas el plan de soporte anual". Eso contradice "mensual, opcional y sin contrato forzoso" de los planes de seguimiento. No se toca; si algún día se reutiliza, hay que corregirlo antes.
- **Precio del Centro de Atención.** El sitio no publica si tiene costo o va incluido. La home muestra solo su horario (automatizado 24/7; especialista de lunes a sábado, 09:00–16:00) y no dice "incluido" ni "gratis".
- **Imagen del Motor.** La captura vieja (`public/imgs/portfolio/motor-analisis.webp`) se conserva en el repo, pero ya no se muestra desde A5. Muestra una proyección de impacto y una sesión agendada que el Motor actual no da, además de datos de contacto de una persona. Tampoco se usa `_staging/users-fotos/motor-analisis-resultado.webp` mientras muestre un resultado que el Motor ya no entrega. Si se quiere imagen del Motor, se toma una nueva con una cuenta ficticia.
- **Hero: foto de mayor resolución (2600–3000 px) para pantallas retina de escritorio.** La original mide 1536 px: en escritorio con DPR 2, y en pantallas de más de ~1700 px de ancho, se ve algo blanda. Se pide una original más grande (B1d).
- **Fotos de stock con marcas de terceros visibles incidentales (DRI-FIT, iMin, tienda de editor web): decidir si se sustituyen o se dejan.** Aparecen en `card-funcion` (gorra DRI-FIT y terminal iMin) y en `card-presencia` (editor web con tienda «NOUS», «NATIVE», «DOUBLE MEANING»). Se usan tal cual por decisión de B2.
- **Ilustración de "Quién responde": muestra una app "ACTIVA" (con una sola I), marcas de Apple y Square: valorar regenerarla sin esas pantallas.** Archivo: `public/imgs/team/quien-responde-haza.webp` (B3).

## 7. Créditos de fotos de equipo (C7, 2026-11-25)

Fotos de Unsplash, sin crédito visible en el sitio (misma regla de §2). Se usan en los bloques «quién te atiende» fuera de la Home; el reparto por página está en `lib/encuadre.ts` (`FOTOS_EQUIPO`).

| Archivo en el repo | Autor | Original (Unsplash) |
|---|---|---|
| `public/imgs/team/equipo-01-reunion.webp` | Charles Deluvio | `charlesdeluvio-Lks7vei-eAg-unsplash.jpg` |
| `public/imgs/team/equipo-02-codigo.webp` | Charles Deluvio | `charlesdeluvio-pjAH2Ax4uWk-unsplash.jpg` |
| `public/imgs/team/equipo-03-pizarron.webp` | Kaleidico | `kaleidico-26MJGnCM0Wc-unsplash.jpg` |

La correspondencia se comprobó comparando cada archivo con su original. Los retratos `haza-01.webp` y `haza-02.webp` son imágenes generadas con IA: donde aparecen llevan el pie «Imágenes generadas con IA».
