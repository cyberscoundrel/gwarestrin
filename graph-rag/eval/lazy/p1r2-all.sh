#!/usr/bin/env bash
# Probe 1, round two: arm B with the v2 nodes and arm C (the chained check), twice each, a fresh database every run.
set -euo pipefail
cd "$(dirname "$0")"
for run in B-1 C-1 B-2 C-2; do
  ./stack.sh reset
  ./stack.sh run "p1r2-$run" p1r2-run.mjs --arm "${run%-*}" --rep "${run#*-}"
done
