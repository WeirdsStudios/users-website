# Técnica y rendimiento: hero "wow" y narrativa de scroll sin librerías JS de animación (estado a noviembre 2026)

Contexto: Next.js 16 (App Router), React 19, Tailwind v4, en Vercel. Audiencia mayoritariamente móvil en México (Android gama media, 4G).
Versiones instaladas en el repo y verificadas localmente: `next@16.3.5`, `react@19.2.4` (`node_modules/next/package.json`, `node_modules/react/package.json`).

Nota sobre las fuentes: caniuse.com y web.dev se consultaron directamente (noviembre 2026). Varias cifras de tamaño de librerías vienen de los propios proveedores o de blogs de terceros y se marcan así. Donde las fuentes se contradicen, se indica.

---

## Pregunta 1: ¿Qué se puede hacer de forma nativa en 2026 en Chrome, Safari iOS y Firefox, y qué necesita fallback?

### Takeaway
Desde el 27 de octubre de 2026 (Firefox 159), las animaciones CSS ligadas al scroll (`animation-timeline: scroll()/view()`, `animation-range`) son **Baseline Newly available**. Funcionan en Chrome/Edge 115+, Safari 26+ (macOS e iOS), Firefox 159+ y Samsung Internet 23+, con cerca del 89 % del uso global. Las View Transitions dentro del mismo documento también son Baseline (Firefox 144+). Siguen necesitando fallback o tratarse como mejora progresiva tres cosas: las View Transitions entre documentos (no las soportan Samsung Internet ni Firefox completo), `interpolate-size`/`calc-size()` (solo Chromium) y el anchor positioning (soporte parcial en casi todos los navegadores).

### Cited Findings

**(a) Animaciones ligadas al scroll (scroll-driven animations)**
- Soporte de `animation-timeline` según caniuse: Chrome 115+, Edge 115+, Firefox 159+ (sin soporte hasta 158), Safari 26.0+ (sin soporte hasta 18.7), Safari iOS 26.0+, Samsung Internet 23+. Uso global: 89.12 %. — [caniuse: animation-timeline](https://caniuse.com/mdn-css_properties_animation-timeline)
- El resumen de web.dev de octubre de 2026 confirma que Firefox 159 las activa por defecto y que con eso pasan a "Baseline Newly available" (ya las soportaban Chrome y Safari). Ese mes salieron como estables Chrome 155/156, Firefox 158/159 y Safari 27.1/27.2. — [web.dev: New to the web platform in October 2026](https://web.dev/blog/web-platform-10-2026)
- Hay artículos más antiguos (de mediados de 2026) que dicen que Firefox seguía detrás del flag `layout.css.scroll-driven-animations.enabled` hasta la versión 152. Esa información ya no vale. Un post que da Firefox 133 como fecha de lanzamiento contradice a todos los demás y no es fiable. — [DEV: Scroll-driven animations are Baseline at last](https://dev.to/richicodes/scroll-driven-animations-are-baseline-at-last-3c8g); [buildmvpfast](https://www.buildmvpfast.com/blog/css-scroll-driven-animations-replace-js-2026)
- Safari 26.0 (septiembre 2025) introdujo `animation-timeline` con `scroll()` y `view()`, y `animation-range` (ejemplo: `animation-range: 0% 50%`). Después de la beta también se habilitaron en `::marker`. — [WebKit: Features in Safari 26.0](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/)
- WebKit advierte que `animation-timeline` debe declararse **después** del shorthand `animation`, porque el shorthand lo resetea. — [WebKit: A guide to Scroll-driven Animations with just CSS](https://webkit.org/?p=17101)
- Fuente secundaria no verificada: Firefox exigiría un `animation-duration` distinto de cero para aplicar la animación (atribuido a MDN). — [DEV: Scroll-driven animations are Baseline at last](https://dev.to/richicodes/scroll-driven-animations-are-baseline-at-last-3c8g)
- Fuente secundaria no verificada contra las release notes de WebKit: Safari 26.4 habría añadido animaciones ligadas al scroll "threaded" (fuera del hilo principal) y 26.5 habría corregido bugs de precisión de progreso y de `animation-play-state`. — [buildmvpfast](https://www.buildmvpfast.com/blog/css-scroll-driven-animations-replace-js-2026)
- Rendimiento (Chrome): antes, los efectos ligados al scroll dependían de eventos `scroll` en el hilo principal. Esos eventos llegan de forma asíncrona porque el scroll corre en otro hilo, y por eso eran propensos a jank. La nueva API "usa tan pocos recursos del hilo principal como sea posible". En la demo, la versión CSS "no se ve afectada en absoluto por el trabajo JS pesado". El artículo no publica cifras de CPU ni de frames perdidos, solo capturas de DevTools. Las mejoras aplican desde Chrome 116. — [Chrome for Developers: A case study on scroll-driven animations performance](https://developer.chrome.com/blog/scroll-animation-performance-case-study)
- El equipo de animaciones de Chromium movió las animaciones ligadas al scroll al compositor para liberarlas del hilo principal. — [Chromium Animations team highlights (marzo 2020)](https://new.chromium.org/teams/animations/highlights-archive/march-2020---web-animations-scroll-linked-animations-throughput-metrics-and-more)
- Casos de producción citados por Chrome: Tokopedia (reemplazó JS propio por animaciones ligadas al scroll), redBus y Policybazaar. — [Chrome for Developers: Scroll-driven animations case studies](https://developer.chrome.com/blog/css-ui-ecommerce-sda?hl=en)

**(b) View Transitions API**
- **Mismo documento (SPA):** Chrome/Edge 111+, Safari 18.0+ (también iOS), Firefox 144+ (143 detrás de flag), Samsung Internet 23+. Uso global: 93.17 %. — [caniuse: View Transitions (single-document)](https://caniuse.com/view-transitions)
- **Entre documentos (MPA, `@view-transition`):** Chrome/Edge 126+, Safari 18.2+ (también iOS). Firefox tiene soporte "parcial" de la 144 a la 163 según caniuse. Samsung Internet no lo soporta (de la 4 a la 31). Uso global: 89.6 %. — [caniuse: Cross-document view transitions](https://caniuse.com/cross-document-view-transitions)
- Las fuentes no coinciden sobre Firefox y las transiciones entre documentos: una guía de noviembre de 2026 dice que Firefox 159 todavía no las trae y que son área foco de Interop 2026 (bug 1860854). Una guía de mediados de 2026 afirma que ya salieron, pero parece poco fiable. — [webperfclinic: View Transitions MPA Guide 2026](https://webperfclinic.com/article/cross-document-view-transitions-mpa-2026); [whoooop.co.uk](https://whoooop.co.uk/blog/cross-document-view-transitions)
- Firefox 147 habría añadido los "transition types" de View Transitions (fuente secundaria). — [webperfclinic](https://webperfclinic.com/article/cross-document-view-transitions-mpa-2026)
- **Next.js 16.3.5 (docs locales):** "View transitions work in the App Router with no configuration". El App Router usa la versión canary de React, que incluye `ViewTransition`, y no hace falta instalar `react@canary`. Se importa así: `import { ViewTransition } from 'react'`. Las animaciones se activan con Transitions, `<Suspense>` y `useDeferredValue`, no con `setState` normal. En Next.js las navegaciones de ruta son transitions, así que animan solas. — `node_modules/next/dist/docs/01-app/02-guides/view-transitions.md` (equivalente público: [nextjs.org/docs/app/guides/view-transitions](https://nextjs.org/docs/app/guides/view-transitions))
- La misma guía advierte: "React's integration uses newer View Transitions API features (transition types and `view-transition-class`), available in Chromium 125+ and recent Safari and Firefox versions. Some animations may behave differently in Safari. Without browser support, your application works normally; the transitions do not animate." — [Next.js docs: View transitions](https://nextjs.org/docs/app/guides/view-transitions)
- `<Link>` en Next 16 acepta el prop `transitionTypes` (`string[]`). Esos tipos se pasan a `React.addTransitionType` para que `<ViewTransition>` aplique animaciones distintas según el tipo de navegación. — `node_modules/next/dist/docs/01-app/03-api-reference/02-components/link.md` ([nextjs.org/docs/app/api-reference/components/link](https://nextjs.org/docs/app/api-reference/components/link))
- La guía de upgrade a Next 16 indica que el App Router usa React canary con las funciones de React 19.2: View Transitions, `useEffectEvent` y `Activity`. — [Next.js: Upgrading to v16](https://nextjs.org/docs/app/guides/upgrading/version-16); [React 19.2](https://react.dev/blog/2025/10/01/react-19-2)
- Accesibilidad según la guía de Next: los slides direccionales son el disparador más común de sensibilidad al movimiento. Morphs, reveals y crossfades conllevan menos riesgo. La receta mínima pone `animation-duration: 0s !important` en `::view-transition-old(*)`, `::view-transition-new(*)` y `::view-transition-group(*)` dentro de `@media (prefers-reduced-motion: reduce)`. — [Next.js docs: View transitions](https://nextjs.org/docs/app/guides/view-transitions)
- La misma guía añade que durante la transición el hit-testing ignora a los participantes con nombre, así que conviene transiciones cortas y no nombrar elementos que el usuario pulsa con rapidez. — [Next.js docs: View transitions](https://nextjs.org/docs/app/guides/view-transitions)

**(d) Otras piezas CSS nuevas útiles para un hero**
- `@starting-style` (animar la entrada desde `display:none` o al insertar en el DOM): Chrome/Edge 117+, Safari 17.5+ (también iOS), Firefox 129+, Samsung Internet 24+. Uso global: 93.42 %. — [caniuse: @starting-style](https://caniuse.com/mdn-css_at-rules_starting-style)
- Anchor positioning: Chrome/Edge 125+ (parcial), Safari 26.0–26.6 parcial y 27+ completo (también iOS), Firefox 147+ (parcial; 145–146 detrás de flag), Samsung Internet 27 (parcial). Uso global: 87.95 %. Sigue siendo W3C Working Draft. — [caniuse: CSS anchor positioning](https://caniuse.com/css-anchor-positioning); [WebKit: Safari 26.0](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/)
- `interpolate-size` / `calc-size()` (animar hacia `height: auto`): solo Chrome/Edge 129+. Chrome recomienda incluir fallbacks. — [Chrome for Developers: Animate to height: auto](https://developer.chrome.com/docs/css-ui/animate-to-height-auto)
- Según una fuente que consultó MDN browser-compat-data el 6 de noviembre de 2026, Firefox y Safari (incluido iOS) no soportan ni `interpolate-size` ni `calc-size()`, y MDN los marca como experimentales. Safari Technology Preview 254 (octubre) los añadió, pero no hay fecha para la versión estable. Una tercera fuente que afirma que Firefox 138 y Safari 26 ya los traen contradice a las anteriores y no parece fiable. — [sparelightstudio](https://sparelightstudio.com/posts/height-auto/); [azeemhassni.com](https://azeemhassni.com/blog/wire-webkit-interpolate-size-calc-size/); en contra: [talkingtech.io](https://talkingtech.io/interpolate-size-lets-css-animate-height-to-auto-without-measuring-anything/)
- `prefers-reduced-data` (media query): ningún navegador lo soporta en estable. Solo se puede emular (Polypane, flag de Chromium) y MDN lo marca como experimental. — [Polypane: prefers-reduced-data](https://polypane.app/blog/creating-websites-with-prefers-reduced-data); [MDN: Save-Data](https://developer.mozilla.org/docs/Web/HTTP/Reference/Headers/Save-Data)
- El header `Save-Data: on` sí funciona en Chromium: Chrome 49+ lo envía cuando el usuario activa "Data Saver"/ahorro de datos. No es Baseline, se omite si la preferencia está desactivada y requiere `Vary: Save-Data` si se sirven respuestas distintas. — [web.dev: Delivering fast and light applications with Save-Data](https://web.dev/articles/optimizing-content-efficiency-save-data); [MDN: Save-Data](https://developer.mozilla.org/docs/Web/HTTP/Reference/Headers/Save-Data)

### Inferences
- Las animaciones ligadas al scroll ya no requieren fallback JS para la gran mayoría. El patrón recomendado es de mejora progresiva: el estado final visible (sin animación) es el default, y la animación va envuelta en `@supports (animation-timeline: view())` y en `@media (prefers-reduced-motion: no-preference)`. Así, un navegador sin soporte (Safari ≤18 en iPhones que no actualizaron a iOS 26, Samsung Internet <23) ve contenido estático y completo, nunca contenido invisible a la espera de una animación.
- Para el público móvil mexicano, que se presume dominado por Chrome Android y Samsung Internet (ver Gaps), el soporte efectivo de las animaciones ligadas al scroll y de las View Transitions dentro del mismo documento debería ser muy alto. El hueco principal son los iPhones que no han actualizado a iOS 26.
- Las View Transitions entre documentos son irrelevantes para una app de Next.js con App Router: las navegaciones internas son del mismo documento y las gestiona React `<ViewTransition>`. No hace falta `@view-transition { navigation: auto; }`, salvo que existan rutas fuera del App Router.
- Por lo verificado en el código instalado, `experimental.viewTransition` ya no hace falta en Next 16.3.5: la guía local dice "no configuration" y un grep en `dist/` no encontró la clave `viewTransition` en el schema de config. Es una inferencia a partir de un grep, no de una nota de release.
- Para el hero conviene limitarse a animar `transform`, `opacity`, `clip-path` y `filter`, que son las propiedades que normalmente se componen. Animar `width`, `height`, `top` o `left` con un timeline de scroll obliga a hacer layout en el hilo principal. Esto es conocimiento general del pipeline de renderizado: el case study de Chrome no lo cuantifica ni lo detalla.

### Gaps
- No encontré la fuente primaria (release notes de WebKit 26.4/26.5) que confirme las animaciones ligadas al scroll "threaded" en Safari.
- No verifiqué el soporte de animaciones ligadas al scroll en Firefox Android más allá de que caniuse lista la v160 como soportada.
- No encontré una tabla de cuota de navegadores ni de distribución de versiones de iOS para México (StatCounter no se consultó). La suposición de que domina Chrome Android está sin verificar.
- No hallé una nota de release de Next.js que diga explícitamente cuándo se eliminó o estabilizó `experimental.viewTransition`.
- No hallé el estado exacto de Interop 2026 para View Transitions entre documentos (no se consultó el dashboard).

---

## Pregunta 2: ¿Cuál es la forma más barata (kB, CPU) de lograr un reveal cinematográfico con scroll de grabaciones reales de UI?

### Takeaway
La opción más barata es mostrar capturas o clips cortos de UI real (AVIF/WebP, o un video corto en loop muted que no se controla con el scroll) en capas animadas con CSS ligado al scroll (`view()` + `animation-range` sobre `transform`/`opacity`/`clip-path`). Cuesta 0 kB de JS y corre fuera del hilo principal en Chromium. El video sincronizado con el scroll (`currentTime`) exige codificar todo en keyframes (archivos de 4 a 8 veces más grandes) y JS en el hilo principal, y es frágil en móvil. Las secuencias de imágenes en canvas multiplican el peso. El LCP debe ser texto o un poster estático, no el video.

### Cited Findings

**(c) Video sincronizado con el scroll vs secuencias de imágenes vs capas CSS**
- Al asignar `currentTime` muchas veces por segundo, el navegador solo puede posicionarse con eficiencia en keyframes. Un encode normal pone uno cada 2 a 10 segundos, y por eso el scrub "salta". La solución habitual es `ffmpeg -g 1` (cada frame es keyframe), por ejemplo con `-crf 23 -pix_fmt yuv420p` para MP4 o `libvpx-vp9 -g 1` para WebM. — [hontran.dev: scroll-scrubbed video stutters fix](https://www.hontran.dev/blog/scroll-scrubbed-video-stutters-fix); [muffinman.io: Scrubbing videos using JavaScript](https://muffinman.io/blog/scrubbing-videos-using-javascript/)
- Coste del all-intra (cifra ilustrativa, no medida en producción): un MP4 de 1280 px de ancho pasa de unos 1–2 MB con GOP normal a unos 8 MB con `-g 1`. Un desarrollador reportó que un archivo con `-g 1` no se reproducía en un Samsung Galaxy Note 3 y que con `-g 2` sí. — [muffinman.io](https://muffinman.io/blog/scrubbing-videos-using-javascript/)
- Diferencias entre navegadores reportadas: Safari reconstruye mejor los frames delta, Firefox muestra "choppiness" con H.264. Por eso se suele ofrecer WebM además de MP4. Hay un conflicto: una fuente sugiere WebM/VP9 primero y otra advierte que iOS Safari "no se lleva bien" con WebM. MP4 como fallback para iOS es lo más seguro. — [muffinman.io](https://muffinman.io/blog/scrubbing-videos-using-javascript/); [hontran.dev](https://www.hontran.dev/blog/scroll-scrubbed-video-stutters-fix)
- Hay bugs abiertos o históricos de WebKit sobre seeking en video, por ejemplo [WebKit #200949](https://bugs.webkit.org/show_bug.cgi?id=200949) y [#287433](https://bugs.webkit.org/show_bug.cgi?id=287433). Safari 26.0 corrigió el seeking en MP4 con B-frames. — [WebKit: Safari 26.0](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/)
- **Autoplay en iOS:** con Modo de Bajo Consumo activado, iOS Safari bloquea el autoplay aunque el video sea `muted playsinline autoplay`. `play()` rechaza con `NotAllowedError`, o aparece un botón de play encima. No hay una declaración oficial de Apple: la evidencia son reportes de desarrolladores y un bug de WebKit. Las soluciones prácticas son un poster o una imagen de fallback, más un `play()` con `catch`. — [WebKit Bugzilla #216887](https://bugs.webkit.org/show_bug.cgi?id=216887); [Apple Developer Forums](https://developer.apple.com/forums/thread/709821); [Webflow forum](https://discourse.webflow.com/t/autoplay-video-not-playing-on-low-power-mode/215057)
- La guía de web.dev sobre video recomienda un poster, que puede ser un placeholder de baja calidad como el primer frame. — [web.dev: Video performance](https://web.dev/learn/performance/video-performance)

**Video y LCP**
- Chrome trata `<video>` como candidato a LCP usando lo que ocurra primero: la carga del poster o la presentación del primer frame. — [web.dev: Largest Contentful Paint](https://web.dev/lcp)
- Desde Chrome 116 (agosto 2023), un video sin poster también puede ser candidato a LCP, con el timestamp del primer frame presentado. — [Chromium: LCP changelog 2023_08](https://chromium.googlesource.com/chromium/src/+/main/docs/speed/metrics_changelog/2023_08_lcp.md); [speed-metrics-announce: LCP updates in Chrome 116](https://groups.google.com/a/chromium.org/g/speed-metrics-announce/c/TeyEcSbnVio)
- Cuando el video reemplaza al poster, normalmente no se dispara un nuevo hito de LCP (DebugBear). — [DebugBear: Optimize video LCP](https://www.debugbear.com/blog/optimize-video-lcp)
- Shopify documenta el patrón de "video banners" rápidos con poster. — [Shopify Performance: Fast video banners](https://performance.shopify.com/blogs/blog/fast-video-banners)

**(f) next/image y next/font en Next 16 (docs locales, v16.3.5)**
- `preload` (boolean, por defecto `false`) inserta un `<link>` de preload en el `<head>`. Usarlo cuando la imagen es el LCP o el hero above the fold. No usarlo si hay varias imágenes que pueden ser LCP según el viewport, ni junto con `loading` o `fetchPriority`. La doc dice: "In most cases, you should use `loading="eager"` or `fetchPriority="high"` instead of `preload`." — [Next.js: Image component](https://nextjs.org/docs/app/api-reference/components/image) (local: `node_modules/next/dist/docs/01-app/03-api-reference/02-components/image.md`)
- "Starting with Next.js 16, the `priority` property has been deprecated in favor of the `preload` property." En v16.0.0, `qualities` cambió su default a `[75]`, se añadió `preload` y se deprecó `priority`. — [Next.js: Image component](https://nextjs.org/docs/app/api-reference/components/image)
- Para dirección de arte (imagen de móvil distinta a la de escritorio, o tema claro/oscuro), la doc indica no usar `preload` ni `loading="eager"`, porque cargarían ambas imágenes, y usar `fetchPriority="high"`. — [Next.js: Image component](https://nextjs.org/docs/app/api-reference/components/image)
- `next/font`: `display` admite `'auto' | 'block' | 'swap' | 'fallback' | 'optional'`, y el default es `'swap'`. `adjustFontFallback` ajusta métricas del fallback para reducir CLS. — [Next.js: Font](https://nextjs.org/docs/app/api-reference/components/font) (local: `.../02-components/font.md`)

### Inferences
- **Receta más barata recomendada:**
  1. LCP = titular de texto, renderizado en el servidor, con la fuente en `display: 'optional'` o `'swap'` con `adjustFontFallback`. Así el LCP no depende de un asset pesado.
  2. Grabaciones de UI como imágenes AVIF/WebP (o un poster) servidas con next/image y `fetchPriority="high"` solo si alguna es visible arriba del pliegue.
  3. Clips de UI como `<video muted playsinline loop preload="none">` cortos (pocos segundos, H.264 MP4 de unos 720p, GOP normal) que se reproducen solo cuando entran al viewport. Se usa IntersectionObserver para `play()`/`pause()`, con `catch` del `NotAllowedError` para dejar el poster.
  4. El efecto "cinematográfico" (máscaras con `clip-path`, escalas, parallax, fades) se logra con `animation-timeline: view()` sobre `transform`, `opacity` y `clip-path`. El video se reproduce a su ritmo y lo que se controla con el scroll son las capas CSS, no el video.
  
  Esto evita el coste all-intra, evita JS en el hilo principal en cada scroll y no compromete el INP.
- El video sincronizado con el scroll solo se justifica si el storytelling exige de verdad controlar frame a frame. Aun así, cuesta varios MB por cada 10 s de clip en all-intra y conviene limitarlo a escritorio o a conexiones sin `Save-Data`.
- Las secuencias de imágenes en canvas (decenas o cientos de frames) suelen pesar todavía más y requieren JS de dibujo en el hilo principal. Para 4G de gama media son la opción más cara. Es una inferencia: no encontré benchmarks comparativos actuales.
- Para usuarios con `Save-Data: on`, el servidor o el middleware podría omitir los videos y servir solo posters. `prefers-reduced-data` no sirve hoy. Con `prefers-reduced-motion: reduce`, mostrar el poster estático y no hacer autoplay.

### Gaps
- No encontré mediciones actuales (2025–2026) de la fluidez del scrub en iOS Safari 26 con `-g 1`, ni de su coste de CPU en Android de gama media. Hay que probarlo en dispositivo real.
- No encontré un benchmark que compare peso y CPU de canvas + secuencia de imágenes frente a video all-intra frente a capas CSS.
- No encontré presupuestos oficiales (web.dev) de "kB por hero de video". Los presupuestos concretos de la Pregunta 3 son inferencias.

---

## Pregunta 3: ¿Cuándo se justifica una librería?

### Takeaway
Para reveals, parallax, barras de progreso, efectos pinned sencillos y transiciones de ruta, CSS nativo y React `<ViewTransition>` cubren el caso con 0 kB. Una librería se justifica cuando hacen falta:
- timelines secuenciados complejos o coreografía con lógica (GSAP, que ya es gratis);
- animaciones de layout o gestos en React (Motion, mejor con LazyMotion o mini `animate`);
- animación vectorial interactiva con estados (Rive o Lottie, cuyo coste real está en el WASM);
- 3D real (Three.js/R3F, unos 130–160 kB gzip o más).

Lenis (smooth scroll) casi nunca se justifica para una audiencia móvil, por accesibilidad y por el coste en INP.

### Cited Findings

**(e) Librerías: tamaño y licencia**
- **GSAP:** desde la versión 3.13 (licencia "no charge" vigente desde el 30 de abril de 2025, emitida por Webflow), todo el toolset es gratis, incluso para uso comercial. Los plugins antes "bonus" (SplitText, MorphSVG, etc.) están en el paquete `gsap` de npm. Webflow conserva la propiedad intelectual y puede revocar la licencia si no se cumplen sus términos. — [GSAP 3.13 release](https://gsap.com/blog/3-13/); [npm: gsap](https://npmjs.com/package/gsap); [README gsap](https://cdn.jsdelivr.net/npm/gsap@3.15.0/README.md)
- Tamaño de GSAP: core de unos 23.5 kB según la tabla de Motion (competidor) y 27.8 kB gzip según un tercero. Un usuario del foro de GSAP midió unos 31 kB con ScrollTrigger y ScrollToPlugin. Un proveedor competidor estima unos 50 kB para GSAP + ScrollTrigger (cifra de marketing). — [Motion: feature comparison](https://motion.dev/docs/feature-comparison); [devpick: gsap](https://devpick.pages.dev/pkg/gsap); [GSAP forum: size too large](https://gsap.com/community/forums/topic/33319-gsap-size-too-large/); [svg-scroll-draw](https://svg-scroll-draw.vercel.app/blog/replace-gsap-scrolltrigger)
- **Motion (motion.dev):** el `animate()` mini pesa 2.6 kB y el híbrido 18 kB. Scroll trigger suma 0.5 kB y las animaciones ligadas al scroll 2.5 kB, frente a unos 12 kB que Motion atribuye a GSAP (cifras del propio Motion). En React, el componente `motion` completo pesa unos 34 kB y `LazyMotion` + `m` unos 4.6 kB. Motion advierte que los analizadores de bundles pueden mostrar 50 kB o más y recomienda medir el build propio. — [Motion: reduce bundle size (React)](https://motion.dev/docs/react-reduce-bundle-size); [Motion: feature comparison](https://motion.dev/docs/feature-comparison)
- **Lenis:** desde la v1.3.26 respeta `prefers-reduced-motion` por defecto (`respectReducedMotion: true`), desactiva el smoothing y hace que `scrollTo()` salte directo. Tamaño: entre 2.1 y 4.8 kB gzip según la fuente (conflicto; bundlephobia es la referencia). Thoughtworks Radar señala posibles problemas de accesibilidad con interacciones de scroll vertical y horizontal. — [Motion docs: Lenis](https://motion.dev/docs/lenis); [Lenis README](https://raw.githubusercontent.com/darkroomengineering/lenis/main/README.md); [Thoughtworks Radar: Lenis](https://thoughtworks.com/radar/languages-and-frameworks/lenis)
- **Rive (web runtime, brotli -9, no gzip):** canvas-lite pesa 222 KB comprimido (707 KB sin comprimir), canvas 567 KB (1728 KB) y webgl2 648 KB (2179 KB). La mayor parte del peso es WASM. — [Rive: Runtime sizes](https://rive.app/docs/runtimes/runtime-sizes.md)
- **dotLottie (`@lottiefiles/dotlottie-web`):** el JS de la v0.71.0 pesa unos 33.4 kB gzip. Además, el motor WASM (unos 500 KB comprimido) se descarga de un CDN al construir el primer player (README v0.81.0). LottieFiles habla en marketing de unos 150 KB de runtime, lo que no coincide con lo anterior. — [README dotlottie-web 0.81.0](https://unpkg.com/@lottiefiles/dotlottie-web@0.81.0/README.md); [depscope: dotlottie-web](https://mcp.depscope.dev/pkg/npm/@lottiefiles/dotlottie-web); [LottieFiles: dotLottie](https://lottiefiles.com/dotlottie)
- **Three.js:** las builds minificadas con gzip de las versiones r89 a r131 rondan los 130–160 KB (por ejemplo, r124: unos 155 KB con gzip -6). No encontré una cifra de la versión actual. — [minime: three.js r124](https://minime.stephan-brumme.com/threejs/124)
- Según Rive, sus archivos suelen ser de 10 a 15 veces más pequeños que el JSON equivalente de Lottie (es una afirmación del proveedor y se refiere al asset, no al runtime). — [Rive: Rive as a Lottie alternative](https://rive.app/blog/rive-as-a-lottie-alternative)

**(f) Core Web Vitals y estado real del móvil**
- Umbrales "good": LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, evaluados en el percentil 75 de las cargas de página, segmentando móvil y escritorio. — [web.dev: Web Vitals](https://web.dev/articles/vitals)
- Web Almanac 2025 (datos CrUX de julio 2025, vía fuentes secundarias porque la página primaria no se pudo leer completa): el 48 % de los orígenes móviles pasa los tres CWV (44 % en 2024; 56 % en escritorio). En móvil, el 62 % tiene LCP bueno, el 77 % INP bueno y el 81 % CLS bueno. El LCP es la métrica que más hace fallar. En home pages móviles el INP bueno llega al 80 %, frente al 69 % en páginas secundarias. — [Web Almanac 2025: Performance](https://almanac.httparchive.org/en/2025/performance); [shno.co](https://www.shno.co/marketing-statistics/technical-seo-statistics); [christopholivierconsulting](https://christopholivierconsulting.com/?p=6216)
- DebugBear, con datos CrUX de octubre 2025: 49.7 % de aprobación en móvil y 57.1 % en escritorio. — [tryanalyze.ai](https://www.tryanalyze.ai/blog/core-web-vitals-data-study)

### Inferences
- **Matriz de decisión para el hero:**
  - Reveals, parallax, máscaras, barra de progreso, "sticky + scale": CSS nativo (0 kB). No se justifica librería.
  - Transiciones entre rutas o shared elements: React `<ViewTransition>` + `Link transitionTypes` (0 kB extra en Next 16).
  - Entradas al montar o abrir: `@starting-style` (93 % de soporte).
  - Coreografía secuenciada con muchos pasos, SplitText o morphing SVG, o una narrativa "pinned" larga con lógica condicional: GSAP + ScrollTrigger (unos 30–40 kB gzip), cargado con `next/dynamic` o import dinámico **después** del LCP y solo en la ruta que lo usa.
  - Gestos, drag o animaciones de layout en componentes React: Motion con `LazyMotion` + `m` (unos 5 kB) o mini `animate` (2.6 kB). Evitar el `motion` completo (unos 34 kB) en el bundle crítico.
  - Una ilustración interactiva con estados (no grabaciones de UI real): Rive canvas-lite (unos 222 KB br) o dotLottie (unos 33 kB JS + unos 500 KB WASM). Es caro para 4G y debe cargarse con lazy load.
  - 3D: Three.js/R3F (más de 150 KB gzip y GPU). Para una marca de "tecnología para negocios reales" con grabaciones de UI real, no parece justificado.
  - Smooth scroll (Lenis): no recomendado. El scroll nativo en móvil ya es suave, y secuestrar el scroll añade trabajo en el hilo principal en cada frame, interfiere con el scroll nativo, el zoom y la búsqueda en la página, y Thoughtworks señala riesgos de accesibilidad.
- **Presupuestos prácticos propuestos** (inferencia, sin fuente oficial que los fije), para Android de gama media en 4G:
  - JS adicional del hero: 0 kB si es CSS-only, y nunca más de unos 40 kB gzip diferidos.
  - LCP: texto o imagen poster de 100 KB o menos en AVIF/WebP, con objetivo de 2.5 s o menos en p75.
  - Primer video: cargarlo solo después del LCP y al entrar en viewport, con 1–2 MB como máximo por clip (H.264 de unos 720p, pocos segundos).
  - Nada de video all-intra en móvil.
  - CLS de 0: reservar el `aspect-ratio` de todos los medios.
  - INP: sin listeners de `scroll` ni `requestAnimationFrame` permanentes en el hilo principal.
- Cualquier librería de animación cargada en el bundle inicial compite con la hidratación de React por el hilo principal en CPUs de gama media. El riesgo principal es para el INP y el TBT (Total Blocking Time), no para el LCP. Es una inferencia: no encontré mediciones de INP específicas por librería.
- Si se usa GSAP, `gsap.matchMedia()` permite condicionar las animaciones a `prefers-reduced-motion` (conocimiento general, no verificado en esta sesión). En CSS, envolver todo en `@media (prefers-reduced-motion: no-preference)`.

### Gaps
- No encontré mediciones independientes de impacto en INP de GSAP, Motion o Lenis en dispositivos Android de gama media.
- No encontré un tamaño actual verificado de lottie-web ni de three.js (r17x), ni cifras de bundlephobia consultadas directamente (las de tamaño provienen de proveedores y terceros).
- No hay datos CrUX específicos de México ni del segmento "Android gama media en 4G" en las fuentes consultadas.
- No hay presupuestos oficiales de kB para heroes con video. Los propuestos arriba son criterio técnico, no un estándar citado.
