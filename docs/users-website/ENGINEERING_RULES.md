# Engineering Rules — USERS Website

Derivado de `package.json`, `README.md` y `git remote -v` reales al momento
de escribir esto (2026-10-06). No inventar versiones — si este documento se
desactualiza, corregirlo contra el código, no al revés.

## Repository

Canonical local repository:

```
/Users/hazamunguia/Developer/WBTF/products/users-website
```

GitHub remote (verificado con `git remote -v`):

```
https://github.com/WeirdsStudios/users-website.git
```

Production: `https://www.users.mx/` (canónico `www`; el apex responde 308).

Hosting: Vercel. El proyecto en Vercel conserva el nombre técnico
`user-core` aunque el repo se llama `users-website` — no es un error.

## Stack real

| Capa | Tecnología |
|---|---|
| Framework | Next.js `^16.3.5` (App Router, Turbopack) |
| UI | React `19.2.4`, TypeScript `^5` |
| Estilos | Tailwind CSS `^4` — configuración 100% en CSS (`app/globals.css`, `@theme inline`), **no hay** `tailwind.config.ts` |
| Componentes | shadcn/ui estilo `base-nova` sobre `@base-ui/react` `^1.6.0` (no Radix) |
| Datos | Supabase (`@supabase/ssr` `^0.12.3`, `@supabase/supabase-js` `^2.110.7`) |
| Core compartido | `@weirdsstudios/users-core` `^0.1.0-rc.1` |
| Analítica | `@vercel/analytics`, `@vercel/speed-insights` |
| Gestor de paquetes | npm — lockfile versionado, instalar con `npm ci` |

Nota: `AGENTS.md` advierte que esta versión de Next.js tiene cambios de
ruptura respecto al conocimiento de entrenamiento de un modelo — consultar
`node_modules/next/dist/docs/` antes de escribir código que dependa de
convenciones de Next.js.

## Git workflow

- verificar `git status` antes de editar;
- trabajar en ramas feature (actual: `feat/users-fotos-v1`, en el worktree
  `../users-website-fotos`; `feat/editorial-homepage` quedó descartada);
- no force push;
- no reescribir historia;
- no commit de secretos;
- no commit de originales pesados (ver Media abajo);
- commits pequeños y coherentes;
- no deploy sin autorización explícita.

## GitHub access

El repositorio local y su remote (`origin` → `WeirdsStudios/users-website`)
son la fuente operativa. Acceder a GitHub mediante el remote configurado o
`gh` CLI cuando esté autenticado. Nunca documentar tokens, PATs o secretos.
Verificar `git remote -v` antes de cualquier operación remota. No hacer
operaciones destructivas remotas sin aprobación explícita.

## Boundaries

Este rediseño **no** debe tocar salvo autorización específica:

- Supabase (schema, migrations);
- CRM (`app/crm/`);
- Client Portal (`app/cuenta/`);
- autenticación (`app/acceso/`, `app/auth/`);
- WBTF Platform;
- USERS Core (`@weirdsstudios/users-core`);
- ACTIIVA;
- ADA.

## Existing conversion flow

`/analisis` (Motor de Análisis) debe preservarse: 5 pasos / 12 preguntas,
diagnóstico calculado en el navegador (`lib/motor/diagnose.ts`), sin cotizar,
guarda lead en Supabase y notifica por Resend vía
`POST /api/analisis/calcular`. Preservar tracking/analytics existente
(Vercel Analytics, GA4, Meta Pixel) cuando corresponda — todos cargan tras
consentimiento.

## Dependencies

No añadir dependencias sin:

1. identificar problema real;
2. comprobar que el stack actual no lo resuelve razonablemente;
3. justificar el costo;
4. recibir autorización.

## Media

Originales viven en:

```
/Users/hazamunguia/Desktop/WebAssetsUsers
```

Nunca modificarlos. Crear derivados web dentro del repo únicamente cuando
sean realmente utilizados. No copiar los ~120 MB de originales al
repositorio.

Preferir:

- responsive images / `next/image` donde corresponda;
- WebP/AVIF cuando sea adecuado;
- WebM/MP4 optimizado para video;
- poster images;
- lazy loading fuera de viewport.

Ver `ASSET_MANIFEST.md` para qué assets ya están aprobados, en revisión o
vetados (`DO_NOT_USE`) antes de usar cualquiera.

## Quality gates

Cada slice debe verificar como mínimo:

- `npm run lint`;
- `npx tsc --noEmit`;
- `npm run build` cuando sea razonable;
- desktop;
- mobile;
- overflow;
- accesibilidad básica;
- teclado;
- focus;
- contraste;
- `prefers-reduced-motion`;
- performance básica;
- enlaces/CTA funcionando.

Bancos de prueba determinista ya existentes en el repo (no requieren
credenciales): `npx tsx scripts/motor-qa.mts`,
`npx tsx scripts/support-qa.mts`. `scripts/funnel-qa.mjs` requiere
Playwright y el sitio corriendo en `:3000`.
