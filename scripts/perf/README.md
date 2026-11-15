# scripts/perf — medición de rendimiento del rediseño

Método y cifras de referencia en [`docs/users-website/LINEA_BASE_RENDIMIENTO.md`](../../docs/users-website/LINEA_BASE_RENDIMIENTO.md). Cada slice se compara contra esa línea base con **estos mismos scripts**.

Las herramientas (Lighthouse 12.8.2 y playwright-core 1.65.1) se instalan **fuera del repo**, en `$PERF_TOOLS` (por defecto `$TMPDIR/users-perf-tools`). Este directorio no agrega dependencias ni toca `package.json`. Las capturas y mediciones usan el Chrome instalado en el sistema.

```bash
scripts/perf/setup.sh                       # una vez

# Build de producción local con Supabase FICTICIO (el home no lo consulta)
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:9 \
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_dummy_local_qa \
SUPABASE_SECRET_KEY=sb_secret_dummy_local_qa \
  sh -c 'npx next build && npx next start -p 3117'

scripts/perf/lighthouse.sh home http://localhost:3117/ 5 simulate   # A
scripts/perf/lighthouse.sh home-dt http://localhost:3117/ 3 devtools # B
node scripts/perf/interaccion.mjs http://localhost:3117 etiqueta 3   # C
node scripts/perf/capturas.mjs http://localhost:3117/ ./salida hero  # 390 y 1440
MOVIMIENTO=reduce node scripts/perf/capturas.mjs …                   # reduced-motion
JS=off node scripts/perf/capturas.mjs …                              # sin JavaScript
```

- Usa el puerto 3117: 3000–3002 están ocupados por otros proyectos locales.
- El INP de laboratorio varía hasta ±100 ms entre tandas idénticas. Una diferencia menor que eso no es mejora ni regresión.
