# Product Direction — USERS Website

Fuente canónica de posicionamiento comercial. Decisiones aquí documentadas no
se cambian desde un prompt de implementación: requieren aprobación explícita.

Ver también: [DESIGN_DIRECTION.md](./DESIGN_DIRECTION.md) ·
[CONTENT_ARCHITECTURE.md](./CONTENT_ARCHITECTURE.md) ·
[ASSET_MANIFEST.md](./ASSET_MANIFEST.md)

---

## Qué es USERS

USERS es comercialmente una consultora / estudio digital para PyMEs.

Diseña y desarrolla:

- sitios web;
- e-commerce;
- plataformas;
- software;
- aplicaciones;
- experiencias digitales;
- automatización y herramientas que mejoren la operación cuando el proyecto
  lo requiera.

USERS no debe venderse como una agencia que simplemente ofrece una lista de
servicios técnicos. La conversación debe partir de problemas y resultados de
negocio, no de un catálogo técnico.

## Público

Principalmente PyMEs y dueños de negocios reales — no equipos técnicos, no
startups buscando infraestructura.

## Principio comercial

USERS debe demostrar antes de explicar.

La home debe generar, en este orden:

1. comprensión;
2. deseo;
3. confianza;
4. evidencia;
5. conversión.

## Concepto creativo

**"Tecnología para negocios reales."**

## Territorio principal de comunicación

> Tu negocio ya funciona.
> Hagamos que su tecnología esté a la altura.

Este territorio puede refinarse en copy, pero no debe alterarse
estratégicamente sin aprobación.

## CTA principal

Motor de Análisis: `/analisis`. Es la vía de entrada de leads y debe
preservarse como tal (ver `ENGINEERING_RULES.md`).

## Separación comercial

- **ACTIIVA** es una marca/producto independiente.
- **ADA** es una marca/producto independiente y actualmente no forma parte de
  USERS comercial.
- **WBTF Platform** es infraestructura corporativa/técnica.
- **USERS Core** es infraestructura técnica.

Ninguno debe presentarse como producto de USERS.mx.

## Exclusiones actuales de homepage

- productos internos;
- ACTIIVA;
- ADA;
- WBTF Platform;
- USERS Core;
- soporte detallado;
- planes de soporte;
- catálogo técnico largo;
- arquitectura interna;
- precios por ahora.

---

## ⚠️ Contradicción detectada con el estado actual del sitio

La homepage en producción/en esta rama (`app/page.tsx`) **no** cumple estas
exclusiones todavía:

- `ProductosUsers` presenta **ACTIIVA** como "Software propio de USERS"
  (`components/sections/ProductosUsers.tsx`), lo que contradice la separación
  comercial de arriba.
- `Niveles` muestra precios en la home (`components/sections/Niveles.tsx`,
  `id="niveles"`), lo que contradice "precios por ahora".
- `CentroAtencion` expone soporte en la home (`components/sections/CentroAtencion.tsx`,
  `id="soporte"`), lo que contradice "soporte detallado" / "planes de
  soporte" como exclusión.

Esto **no se corrige en esta tarea** (D0.1 es solo documentación). Queda
registrado como decisión pendiente de aprobación humana antes de tocar
`app/page.tsx` — ver `IMPLEMENTATION_ROADMAP.md`.
