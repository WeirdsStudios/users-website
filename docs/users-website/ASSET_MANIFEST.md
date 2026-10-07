# Asset Manifest — USERS Website

Originales viven en `/Users/hazamunguia/Desktop/WebAssetsUsers` (fuera del
repositorio, ~nunca se copian masivamente al repo). Este documento solo
**describe** ese contenido; nada ahí fue modificado para producir este
manifiesto. Ver reglas de uso en `ENGINEERING_RULES.md` → Media.

Estados: `APPROVED` · `CANDIDATE` · `REVIEW` · `DO_NOT_USE`

---

## 🚨 Hallazgo crítico: `fotos-haza/` está generada por IA, no es fotografía real

Se inspeccionaron visualmente los 9 archivos de `fotos-haza/`. **Los ocho
archivos `.png` y `.jpg` que simulan ser fotos de Haza son imágenes generadas
por IA**, no fotografía real:

- Se repite la misma cara "genérica" sobre fondos de oficina/librero
  reciclados entre tomas que deberían ser escenas distintas.
- `haza-munguia-trabajando-laptop-taller.jpg` y `haza-munguia-_conversacion_cliente.png`
  muestran un letrero compuesto "Greek Gym" / "Las Frescas" fusionado de
  forma imposible en el mismo escaparate — típico artefacto de generación.
- `haza-munguia-trabajando-taller.jpg` muestra un dashboard ficticio
  **"Green Spa Projects"** con texto corrupto ("Beefle › Pazinground") en la
  pantalla — exactamente el anti-pattern de "dashboards ficticios" que
  prohíbe `DESIGN_DIRECTION.md`.
- `haza-munguia-contexto_negocio.png` inventa una escena con un segundo
  negocio ("Mi Chulita") y una persona que no es verificable como cliente
  real.
- `users_03_pantalla_haza.png` muestra una laptop con el sitio de USERS,
  pero la persona y el entorno tienen los mismos artefactos de IA que el
  resto del set.

**Esto contradice directamente la instrucción previa de la auditoría** que
pre-marcaba `fotos-haza/haza-munguia-1.png` y
`fotos-haza/haza-munguia-_conversacion_cliente.png` como candidatos. Tras
inspección visual, se recomienda **DO_NOT_USE para todo el directorio**
hasta que exista una sesión de fotografía real de Haza. Esto requiere
aprobación humana — no se puede resolver documentalmente.

---

## 🚨 Riesgo conocido: `motor-analisis.webp`

Confirmado visualmente: la captura contiene datos personales reales de un
prospecto — nombre completo, correo (`charlylalo91@gmail.com`) y teléfono
visibles en el paso "07 — Tu sesión de estrategia" del Motor de Análisis.
**DO_NOT_USE públicamente** hasta anonimizar o sustituir por una captura con
datos de ejemplo.

---

## ⚠️ Revisar procedencia: `testimonios/`

La única captura en `testimonios/` muestra 6 tarjetas de testimonios con
nombre, calificación, giro y año. Los giros y lenguaje ("sistema de citas",
"catálogo integrado con sistema de cotización", "VidaClínica", "CotizaPro",
"Cadena de Gimnasios") **no corresponden a ningún caso documentado en
`lib/projects.ts`** (Greek Gym, Llevelín, Las Frescas). Es probable que
estos testimonios pertenezcan a **ACTIIVA** u otro producto, no a trabajo de
cliente de USERS. Usarlos en la home de USERS.mx sin verificar la fuente
violaría la separación comercial de `PRODUCT_DIRECTION.md`. **DO_NOT_USE**
mientras no se verifique el origen y, de corresponder, se obtenga
autorización explícita — decisión confirmada por Haza el 2026-10-06.

---

## fotos-haza/ (founder)

| Archivo | Tipo | Orientación | Dimensiones | Uso recomendado | Prioridad | Nota | Estado |
|---|---|---|---|---|---|---|---|
| haza-munguia-1.png | Imagen (IA) | Horizontal | 1536×1024 | Ninguno | — | Generada por IA | DO_NOT_USE |
| haza-munguia-2.png | Imagen (IA) | Horizontal | 1536×1024 | Ninguno | — | Generada por IA, misma escena que #1 | DO_NOT_USE |
| haza-munguia-3.png | Imagen (IA) | Horizontal | 766×510 | Ninguno | — | Generada por IA, mismo set | DO_NOT_USE |
| haza-munguia-contexto_negocio.png | Imagen (IA) | Vertical | 512×510 | Ninguno | — | Generada por IA; escena "Mi Chulita" inventada | DO_NOT_USE |
| haza-munguia-trabajando_laptop.png | Imagen (IA) | Horizontal | 766×510 | Ninguno | — | Generada por IA; mockup app "ACTIVA" ficticio en pantalla | DO_NOT_USE |
| haza-munguia-trabajando-laptop-taller.jpg | Imagen (IA) | Cuadrada | 1024×1024 | Ninguno | — | Generada por IA; dashboard "Green Spa Projects" inventado, letrero compuesto Greek Gym | DO_NOT_USE |
| haza-munguia-trabajando-taller.jpg | Imagen (IA) | Cuadrada | 1024×1024 | Ninguno | — | Generada por IA; mismo dashboard inventado, letrero "Las Frescas"/"Greek Gym" fusionado | DO_NOT_USE |
| haza-munguia-_conversacion_cliente.png | Imagen (IA) | Vertical | 506×510 | Ninguno | — | Generada por IA; interior de Greek Gym real de fondo pero escena compuesta | DO_NOT_USE |
| users_03_pantalla_haza.png | Imagen (IA) | Cuadrada | 510×510 | Ninguno | — | Generada por IA | DO_NOT_USE |

**Acción recomendada:** agendar sesión de fotografía real con Haza en
contexto de trabajo (oficina, con clientes, en laptop) antes de la sección
07 (Founder) de la home.

## seleccion-greekgym/ (capturas reales del sitio)

| Archivo | Proyecto | Tipo | Orientación | Dimensiones | Uso recomendado | Prioridad | Estado |
|---|---|---|---|---|---|---|---|
| Captura …11.43.48.png | Greek Gym | Screenshot real | Horizontal | 1674×889 | Hero del sitio público (`greekgym.mx`) como evidencia en caso insignia | Alta | CANDIDATE |
| Captura …11.44.16.png | Greek Gym | Screenshot real | Horizontal | 1678×894 | Sección "Comunidad Greek" — prueba de contenido real en vivo | Media | CANDIDATE |
| Captura …11.44.57.png | Greek Gym | Screenshot real | Horizontal | 1677×899 | Modal de reserva de clase — evidencia de funcionalidad real | Media | CANDIDATE |

Verificadas visualmente como capturas reales del sitio en producción de
Greek Gym — no generadas, no simuladas. Consistentes con lo descrito en
`lib/projects.ts`.

## testimonios/

| Archivo | Tipo | Dimensiones | Uso recomendado | Prioridad | Nota | Estado |
|---|---|---|---|---|---|---|
| Captura …11.31.36.png | Screenshot (6 testimonios) | 1094×773 | Ninguno hasta verificar origen | — | Ver hallazgo arriba | DO_NOT_USE |

## videos/ (Greek Gym, Las Frescas)

| Archivo | Proyecto | Tipo | Tamaño | Uso recomendado | Prioridad | Estado |
|---|---|---|---|---|---|---|
| greekgym.webm / greekgym.mp4 + greekgym-poster.webp | Greek Gym | Video + poster | webm 2.0M / mp4 2.7M | Sitio público — ya referenciado en `lib/projects.ts` (`assets[0]`) | Alta | APPROVED |
| greekgym-admin.webm / greekgym-admin.mp4 + greekgym-admin-poster.webp | Greek Gym | Video + poster | webm 335K / mp4 474K | Sistema administrativo — ya referenciado en `lib/projects.ts` (`assets[1]`) | Alta | APPROVED |
| lasfrescas.webm / lasfrescas.mp4 + lasfrescas-poster.webp | Las Frescas | Video + poster | webm 921K / mp4 1.7M | Cotizador — ya referenciado en `lib/projects.ts` | Alta | APPROVED |
| llevelin/preview.webm + preview-poster.webp | Llevelín | Video corto (preview) | webm 276K | Clip de rejilla (`preview` en `lib/projects.ts`) | Alta | APPROVED |
| llevelin/caja.webm, inventario.webm, reporte.webm (+ mp4 y posters) | Llevelín | Video | 115K–288K c/u | Página de detalle del proyecto — ya referenciados | Alta | APPROVED |
| posLlevelin.mp4 | Llevelín | Video original pesado | 26M | Fuente para recortar clips nuevos si se necesitan; no publicar el original | Baja | REVIEW (pesado, permisos de archivo restringidos `-rwx------`, verificar que sea el material fuente correcto) |
| sysadmingym.mp4 | Greek Gym | Video original pesado | 31M | Posible fuente adicional de sistema administrativo | Baja | REVIEW (mismo motivo que arriba) |

Nota: estos videos ya están en uso en el código actual (`lib/projects.ts`),
confirmando que `videos/` es la fuente correcta para los derivados que ya
viven en el repo (bajo `public/` o equivalente — no se tocó el repo para
este documento).

## logos-clientes/

| Archivo | Cliente | Dimensiones | Uso recomendado | Prioridad | Nota legal/licencia | Estado |
|---|---|---|---|---|---|---|
| greekgym.webp | Greek Gym | 225×225 | Logos de prueba inmediata (sección 02) | Alta | Relación comercial confirmada — caso documentado en `lib/projects.ts` | APPROVED |
| lasfrescas.webp | Las Frescas | 300×240 | Logos de prueba inmediata | Alta | Relación comercial confirmada — caso documentado | APPROVED |
| llevelin.webp | Llevelín | 362×337 | Logos de prueba inmediata | Media | Relación comercial confirmada — caso documentado | APPROVED |
| logo_michulita-05.png | Mi Chulita | 2134×2134 | Logos de prueba inmediata, si se aprueba el caso | Media | Relación comercial a confirmar — no hay caso en `lib/projects.ts` todavía | REVIEW |
| sigma.webp | Sigma | 322×188 | Logos de prueba inmediata, si se aprueba el caso | Baja | Relación comercial a confirmar — no hay caso en `lib/projects.ts` | REVIEW |

Regla explícita del brief: **no marcar logos como aprobados solo porque
existan en la carpeta** — requiere relación comercial real y permiso. Solo
Greek Gym, Las Frescas y Llevelín tienen caso documentado en código hoy;
Mi Chulita y Sigma quedan en `REVIEW` hasta confirmar.

## imagenes/ (fondos, stock, IA, Motor de Análisis)

| Archivo | Tipo | Dimensiones | Uso recomendado | Prioridad | Estado |
|---|---|---|---|---|---|
| motor-analisis.webp | Screenshot real | 2878×1560 | Ninguno hasta anonimizar | — | DO_NOT_USE (PII, ver hallazgo arriba) |
| Gemini_Generated_Image_*.png (4 archivos) | Imagen IA (nombre lo confirma) | 1408×768 c/u | Ninguno | — | DO_NOT_USE |
| pexels-8pcarlos-morocho-2150734957-35642373.webp | Stock (Pexels) | 4000×6000 | Ninguno — stock genérico prohibido por `DESIGN_DIRECTION.md` | — | DO_NOT_USE |
| 11962.jpg, 119776.jpg, 1381.jpg, 3409.jpg, 9455.jpg | Probable stock (sin metadata de origen) | ~1000×667 c/u | Revisar origen antes de usar | — | REVIEW |
| unnamed.jpg | Origen desconocido | 1408×768 | Revisar origen antes de usar | — | REVIEW |
| bg-img-3.webp, bg-img-3 2.webp, bg-img-7.webp, sec-1-bg-lines.webp | Fondos/textura decorativa | hasta 8134×5423 | Posible fondo decorativo si no compite con "mucho espacio negativo" del mood | Baja | REVIEW |
| sec-1-portrait.webp, sec-1-portrait 2.webp | Retrato, origen sin confirmar | 6000×4000 | No usar como "fotografía real" sin confirmar que no es stock/IA | — | REVIEW |
| img-84.webp, img-97.webp, img-98.webp, img-100.webp | Origen sin confirmar | variable, hasta 7990×5339 | Revisar antes de usar | — | REVIEW |

Varios archivos en `imagenes/` son originales muy pesados (5–5.6 MB en
WebP a resoluciones de 6000–8000px). Si se aprueban para uso, generar
derivados web dentro del repo — nunca servir el original a ese peso (ver
`ENGINEERING_RULES.md` → Media).

---

## Resumen de prioridades de captura/producción pendiente

1. **Fotografía real de Haza** — bloqueante para la sección 07 (Founder).
   Todo el material actual en `fotos-haza/` es IA y debe descartarse.
2. **Testimonios marcados `DO_NOT_USE`** hasta verificar origen — no usarlos
   en home mientras no se confirme que son de clientes de USERS.
3. **Anonimizar o sustituir `motor-analisis.webp`** antes de cualquier uso
   público.
4. **Confirmar relación comercial** con Mi Chulita y Sigma antes de usar
   sus logos.
