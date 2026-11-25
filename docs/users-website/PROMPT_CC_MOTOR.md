# Prompt para Claude Code — Base de catálogo + Motor de Análisis

Pégalo tal cual en Claude Code, dentro del worktree `users-website-fotos` (rama `feat/users-fotos-v1`).

---

Trabaja en la rama `feat/users-fotos-v1`. No hagas push ni merge; solo commits locales con mensajes claros.

**Contexto.** USERS cambió su catálogo. Fuente de verdad, léelos completos antes de tocar código:
1. `docs/users-website/CATALOGO_SERVICIOS_V2.md` (nombres, precios, extras, consultoría).
2. `docs/users-website/COPY_DECK_V2.md` (textos del sitio; §0 decisiones cerradas, §7 casos, §13 y §14).
3. `docs/users-website/MOTOR_AUDITORIA_V1.md` (**especificación final del Motor de Análisis**: reglas, textos y pruebas).

**Tarea en dos fases.**

**Fase A — Base mínima que el Motor necesita (solo esto, el resto del sitio va en otro prompt):**
- `lib/site-config.ts`: renombrar `OfferId` `"web-activa"` → `"sitio-funcional"` (nombre visible «Sitio Funcional»); `startingPrice` 8900 / 24900 / 59900; añadir `offerLabelIva(id)` («$8,900 MXN, IVA incluido»); añadir un bloque `consultoria` con los 5 servicios del catálogo §9 (id, nombre, `priceIncIva`, `mensual`); `comparableCase` según §4.4 del spec del Motor.
- Actualizar todas las referencias al id y al nombre viejo para que compile (`lib/solutions.ts`, componentes, `llms.txt`, `knowledge-base.ts`, `analytics/events.ts`). **Solo renombrar id, nombre y precios**: no reescribas copy de la home ni de otras páginas.
- `lib/projects.ts`: añadir `status: "operacion" | "demo"` al tipo `Project`, asignar `operacion` a los tres casos actuales y **actualizar el comentario de regla del archivo** (hoy dice que solo entra trabajo hecho para un cliente; ahora se permiten demos con su etiqueta). No crees todavía las páginas de Framestein ni PITAHAYA: faltan datos.
- Crear `normalizeOfferId()` (`web-activa` → `sitio-funcional`) en un módulo común.

**Fase B — Motor de Análisis, siguiendo `MOTOR_AUDITORIA_V1.md` punto por punto:**
- Correcciones §2 (1 a 11), preguntas y opciones nuevas §3 (con `showIf`), reglas §4, textos §5, consultoría §6, correo/CRM/analítica §7.
- Escribe las pruebas del §8 (archivo de pruebas por tabla para `diagnose()`; si el proyecto no tiene runner, usa `node:test` con `tsx` o lo mínimo que ya exista en `package.json`, y dime qué elegiste).

**Reglas.**
- No inventes cifras, casos ni enlaces. Si un slug de caso no existe en `projects.ts`, el bloque de caso no se muestra.
- Los precios y nombres salen de `siteConfig`; ningún número de precio escrito a mano en el Motor.
- Textos en español de México, tú, directo. Los textos exactos están en el spec; úsalos tal cual.
- Si una prueba del §8 no da el resultado esperado, **no cambies la prueba para que pase**: repórtalo con las respuestas usadas y propón el ajuste a la regla.
- Conserva lo que el spec dice que no se toca.

**Al terminar.** Corre `npx tsc --noEmit`, `npm run lint` y las pruebas. Recorre `/analisis` en el navegador con tres perfiles (tienda sencilla, gimnasio, «no sé por dónde empezar») y revisa móvil. Entrégame:
1. Lista de archivos cambiados.
2. Resultado de typecheck, lint y pruebas.
3. Las respuestas exactas de cualquier prueba que no coincidió con el spec.
4. Cualquier decisión que tomaste y que el spec no cubría.
