#!/bin/bash
# Lighthouse móvil, N corridas, imprime medianas.
#
#   scripts/perf/lighthouse.sh <etiqueta> <url> [corridas=5] [simulate|devtools]
#
#   simulate → modelo Lantern (RTT 150 ms, 1.6 Mbps, CPU 4×). Es el de PageSpeed.
#   devtools → throttling aplicado de verdad en Chrome.
#
# Resultados JSON en $PERF_OUT/lh/<etiqueta>/ (por defecto $TMPDIR/users-perf).
set -u
TAG=$1
URL=$2
N=${3:-5}
MODE=${4:-simulate}
TOOLS="${PERF_TOOLS:-${TMPDIR:-/tmp}/users-perf-tools}"
OUT="${PERF_OUT:-${TMPDIR:-/tmp}/users-perf}/lh/$TAG"
LH="$TOOLS/node_modules/.bin/lighthouse"
[ -x "$LH" ] || { echo "Falta Lighthouse: corre scripts/perf/setup.sh"; exit 1; }
mkdir -p "$OUT"
rm -f "$OUT"/run*.json
for i in $(seq 1 "$N"); do
  "$LH" "$URL" --quiet --only-categories=performance \
    --form-factor=mobile --throttling-method="$MODE" \
    --chrome-flags="--headless=new --no-first-run" \
    --output=json --output-path="$OUT/run$i.json" >/dev/null 2>&1 || echo "fallo en corrida $i"
done
node - "$OUT" <<'EOF'
const fs = require("fs")
const p = process.argv[2]
const rs = fs.readdirSync(p).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(fs.readFileSync(`${p}/${f}`)))
const vals = (k) => rs.map((r) => r.audits[k].numericValue).sort((a, b) => a - b)
const med = (a) => a[Math.floor(a.length / 2)]
const out = { corridas: rs.length }
for (const [k, n] of [
  ["largest-contentful-paint", "LCP_ms"],
  ["first-contentful-paint", "FCP_ms"],
  ["cumulative-layout-shift", "CLS"],
  ["total-blocking-time", "TBT_ms"],
  ["speed-index", "SI_ms"],
]) {
  const a = vals(k)
  out[n] = { mediana: +med(a).toFixed(3), min: +a[0].toFixed(3), max: +a[a.length - 1].toFixed(3) }
}
out.puntaje = med(rs.map((r) => r.categories.performance.score).sort())
const r = rs[0]
const lcp = r.audits["largest-contentful-paint-element"].details?.items
out.elementoLCP = (lcp?.[0]?.items?.[0]?.node?.snippet || "").slice(0, 160)
out.fasesLCP = lcp?.[1]?.items?.map((i) => `${i.phase} ${Math.round(i.timing)} ms`)
const net = r.audits["network-requests"].details.items
const kb = (t) => Math.round(net.filter((x) => !t || x.resourceType === t).reduce((s, x) => s + (x.transferSize || 0), 0) / 1024)
out.KB = { total: kb(), js: kb("Script"), imagenes: kb("Image"), fuentes: kb("Font"), css: kb("Stylesheet"), html: kb("Document") }
console.log(JSON.stringify(out, null, 1))
EOF
