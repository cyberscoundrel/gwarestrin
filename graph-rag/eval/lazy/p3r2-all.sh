#!/usr/bin/env bash
# Probe 3, round two: the catalogue method twice on the held-out questions, then twice on the 75 of round one.
set -uo pipefail
cd "$(dirname "$0")"
for run in "heldout 1" "heldout 2" "round1 1" "round1 2"; do
  set -- $run
  ./stack.sh run "p3r2-$1-$2" p3r2-run.mjs --set "$1" --rep "$2" > "runs/p3r2-$1-$2.out" 2>&1
done
