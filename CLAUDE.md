@AGENTS.md

# CLAUDE.md

Guía para Claude Code en este repositorio. Repo canónico:
`/Users/hazamunguia/Developer/WBTF/products/users-website` ·
GitHub `WeirdsStudios/users-website` · producción `https://www.users.mx/`.

## Antes de tocar código del rediseño editorial

Consulta primero, en este orden:

1. `docs/users-website/PRODUCT_DIRECTION.md`
2. `docs/users-website/DESIGN_DIRECTION.md`
3. `docs/users-website/CONTENT_ARCHITECTURE.md`
4. `docs/users-website/ENGINEERING_RULES.md`
5. `docs/users-website/IMPLEMENTATION_ROADMAP.md`

Para cualquier trabajo visual o de assets, además:

6. `docs/users-website/ASSET_MANIFEST.md`

**Concepto creativo:** "Tecnología para negocios reales." Ver
`PRODUCT_DIRECTION.md` y `DESIGN_DIRECTION.md` para el territorio completo —
no se resume aquí para no duplicarlo ni desactualizarlo.

## Reglas de trabajo

- **Slice por slice.** Un slice del roadmap a la vez; no se avanza al
  siguiente sin aprobación humana del anterior (ver Definition of Done en
  `IMPLEMENTATION_ROADMAP.md`).
- **No expandir el scope.** Si algo parece necesario pero no está en el
  slice activo, se reporta — no se implementa de paso.
- **No deploy sin autorización explícita.** Nunca.
- **No inventar contenido, métricas ni UI.** Sin testimonios inventados, sin
  dashboards ficticios, sin cifras de negocio sin evidencia, sin mockups que
  simulen productos que no existen.
- **Assets originales:** `/Users/hazamunguia/Desktop/WebAssetsUsers` — nunca
  se modifican ahí; nunca se copian masivamente al repo. Antes de usar
  cualquier asset, revisar su estado en `ASSET_MANIFEST.md`
  (`DO_NOT_USE` / `REVIEW` bloquean el uso hasta resolverse).
- **Detente y reporta después de cada slice.** No continuar en silencio al
  siguiente.
- **Boundaries sin autorización específica:** Supabase, CRM, Client Portal,
  autenticación, WBTF Platform, USERS Core, ACTIIVA, ADA. Detalle completo en
  `ENGINEERING_RULES.md`.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint
```

## Architecture

**Stack**: Next.js 16.2.10, React 19, TypeScript, Tailwind CSS v4, shadcn/ui
(base-nova style), Supabase.

### Tailwind CSS v4

Config es 100% en CSS — **no** hay `tailwind.config.ts`. Los tokens del tema
viven en `app/globals.css` bajo `@theme inline { ... }` y `:root { ... }`.
Colores en OKLCH. Dark mode con estrategia de clase `.dark`.

### shadcn/ui — base-nova Style

Los componentes usan `@base-ui/react` como capa primitiva, **no** Radix UI.
Añadir componentes con `npx shadcn add <component>`.

Path aliases: `@/components` · `@/components/ui` · `@/lib` (`cn()` en
`lib/utils.ts`) · `@/hooks`.

### Supabase

Usar los helpers de `@supabase/ssr` para auth server-side en el App Router
(server components, middleware, route handlers).
