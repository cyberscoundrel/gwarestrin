#!/usr/bin/env bash
# Probe 1, all four runs in order: A-1, B-1, A-2, B-2, each on a freshly seeded database.
set -euo pipefail
cd "$(dirname "$0")"
./stack.sh credits > runs/p1-credits-before.json
for run in A-1 B-1 A-2 B-2; do
  ./stack.sh reset
  ./stack.sh run "p1-$run" p1-run.mjs --arm "${run%-*}" --rep "${run#*-}"
done
./stack.sh credits > runs/p1-credits-after.json
