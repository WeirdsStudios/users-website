# Implementation Roadmap — USERS Website Editorial Redesign

Estados: `TODO` · `IN_PROGRESS` · `REVIEW` · `APPROVED` · `DONE` · `BLOCKED`

Ningún slice se marca `DONE` por un agente — el máximo estado que un agente
puede asignar a su propio trabajo es `REVIEW`. `APPROVED` y `DONE` requieren
revisión humana.

## Definition of Done (aplica a todos los slices D3.x y D4)

- implementación limitada al scope del slice, sin expandirlo;
- responsive (mobile 390px → desktop);
- QA realizado contra los quality gates de `ENGINEERING_RULES.md`;
- sin errores relevantes de lint/build/consola;
- revisión humana;
- aprobación antes de iniciar el siguiente slice.

---

## D0.1 — Canonical documentation

**Estado: `DONE`** — aprobado por Haza el 2026-10-06.

Crear `docs/users-website/` (`PRODUCT_DIRECTION.md`, `DESIGN_DIRECTION.md`,
`CONTENT_ARCHITECTURE.md`, `ASSET_MANIFEST.md`, `ENGINEERING_RULES.md`,
`IMPLEMENTATION_ROADMAP.md`) y actualizar `CLAUDE.md` como contrato
operativo breve. Sin cambios de código, estilos, rutas, Supabase ni
backend. Sin commit — queda pendiente de aprobación humana antes de
confirmarse.

Hallazgos que bloquean slices posteriores — ver detalle en
`PRODUCT_DIRECTION.md` y `ASSET_MANIFEST.md`:

- la homepage actual contradice las exclusiones de contenido vigentes
  (ACTIIVA, precios, soporte en home);
- todo el material fotográfico de Haza en `fotos-haza/` es generado por IA,
  no fotografía real;
- `motor-analisis.webp` expone datos personales de un prospecto;
- el origen de los testimonios en `testimonios/` no coincide con ningún
  caso documentado — posible material de ACTIIVA.

## D3.1 — Hero

**Estado: `REVIEW`**

Implementado: headline, subcopy y CTAs de `CONTENT_ARCHITECTURE.md` §01 en
`components/sections/Hero.tsx`. Asset real usado como evidencia:
`public/imgs/video/greekgym-admin-still.webp` (APPROVED en
`ASSET_MANIFEST.md`), ya existente en el repo — no se creó ningún derivado
nuevo. Pendiente de aprobación humana antes de pasar a D3.2. Detalle
completo en el reporte de la tarea (archivos tocados, QA, decisiones
pendientes).

## D3.2 — Proof

**Estado: `TODO`**

Franja compacta de logos de clientes reales (§02). Bloqueado parcialmente
por `ASSET_MANIFEST.md`: Mi Chulita y Sigma están en `REVIEW` hasta
confirmar relación comercial y permiso.

## D3.3 — Greek Gym flagship case

**Estado: `TODO`**

Caso insignia (§03) con material real aprobado en `ASSET_MANIFEST.md`
(`videos/greekgym*`, `seleccion-greekgym/*`).

## D3.4 — Business outcomes

**Estado: `TODO`**

Los "tres resultados" (§04) — reemplaza o convive con la sección `Capas`
actual; decisión de diseño pendiente de ese slice, no de D0.1.

## D3.5 — Selected Work

**Estado: `TODO`**

Proyectos seleccionados (§05): Greek Gym, Las Frescas, Mi Chulita si madura
el material, Llevelín como evidencia de software/POS, Hot Legs Cardio
cuando exista material terminado.

## D3.6 — Process

**Estado: `TODO`**

"Cómo trabajamos" (§06): Entendemos → Diseñamos → Construimos →
Acompañamos.

## D3.7 — Founder

**Estado: `BLOCKED`**

Bloqueado por `ASSET_MANIFEST.md`: no existe fotografía real de Haza
utilizable hoy — todo el set `fotos-haza/` es IA y está en `DO_NOT_USE`.
Requiere sesión de fotografía real antes de poder avanzar.

## D3.8 — Testimonials

**Estado: `BLOCKED`**

Bloqueado por `ASSET_MANIFEST.md`: el único material de testimonios
disponible tiene origen sin confirmar (probable ACTIIVA, no USERS). Por
regla de `CONTENT_ARCHITECTURE.md` §08, la sección puede omitirse
temporalmente si no hay material suficientemente fuerte y verificado.

## D3.9 — Final CTA / homepage polish

**Estado: `TODO`**

CTA final (§09) hacia `/analisis`.

## D4 — Supporting pages

**Estado: `TODO`**

Páginas de soporte a la narrativa de home (`/soluciones`, `/proyectos`,
`/productos`, etc.) alineadas con `PRODUCT_DIRECTION.md` y
`CONTENT_ARCHITECTURE.md`. Alcance exacto se define al llegar a este
slice, no en D0.1.
