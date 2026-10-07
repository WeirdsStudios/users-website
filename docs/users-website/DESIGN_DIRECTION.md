# Design Direction — USERS Website

Ver también: [PRODUCT_DIRECTION.md](./PRODUCT_DIRECTION.md) ·
[ASSET_MANIFEST.md](./ASSET_MANIFEST.md)

## Concepto

Tecnología para negocios reales.

## Mood

- editorial;
- documental;
- humano;
- tangible;
- tecnológico;
- preciso;
- sofisticado;
- contemporáneo;
- cercano;
- negocios mexicanos reales.

## Sistema visual

Preservar identidad USERS:

- negro;
- blanco;
- verde USERS (`#4cfc0f` en el código actual — confirmar que sigue siendo el
  verde canónico antes de reutilizarlo en nuevo trabajo).

Pero utilizar:

- mucho espacio negativo;
- tipografía protagonista;
- fotografía documental;
- interfaces reales;
- composición editorial;
- layouts asimétricos cuando tengan propósito;
- verde como señal/acento, no como relleno constante.

## Fotografía

Prioridad absoluta a fotografía propia y real: personas trabajando, negocios
reales, Haza trabajando, interacciones reales, productos reales.

**NO stock genérico. NO fotografía generada por IA presentada como real.**

> Ver el hallazgo en `ASSET_MANIFEST.md`: el set actual `fotos-haza/*.png`
> está generado por IA, no es fotografía real de Haza, y viola esta regla
> directamente. No usar hasta reemplazarse con material real.

## Producto/UI

Usar únicamente:

- interfaces reales;
- screenshots reales;
- videos reales;
- productos que existen.

Nunca inventar dashboards o capacidades para decorar.

> Mismo hallazgo: las imágenes `fotos-haza/*.png` muestran un dashboard
> ficticio ("Green Spa Projects") renderizado por IA, no una interfaz real de
> ningún cliente de USERS. Es exactamente el anti-pattern que esta regla
> prohíbe.

## Motion

Contenido y sutil. Puede incluir:

- reveal discreto;
- pequeñas transiciones;
- movimiento de producto cuando aporte contexto.

Debe respetar `prefers-reduced-motion`.

## Anti-patterns

Evitar:

- SaaS genérico;
- glassmorphism gratuito;
- gradientes tecnológicos decorativos;
- grids enormes de cards;
- exceso de pills;
- dashboards ficticios;
- stock;
- iconografía de relleno;
- mockups falsos;
- métricas inventadas;
- testimonios inventados;
- AI website aesthetic;
- animaciones que retrasen comprensión.
