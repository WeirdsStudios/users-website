#!/bin/bash
# Instala las herramientas de medición FUERA del repo.
# No toca package.json ni node_modules del proyecto.
#
#   scripts/perf/setup.sh            → instala en $PERF_TOOLS (o en $TMPDIR/users-perf-tools)
#
# Versiones fijas para que las mediciones sean comparables entre slices.
set -euo pipefail
DIR="${PERF_TOOLS:-${TMPDIR:-/tmp}/users-perf-tools}"
mkdir -p "$DIR"
cd "$DIR"
[ -f package.json ] || npm init -y >/dev/null
npm i --no-audit --no-fund lighthouse@12.8.2 playwright-core@1.65.1 >/dev/null
echo "Herramientas listas en: $DIR"
