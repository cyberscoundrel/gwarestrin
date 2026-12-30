#!/usr/bin/env bash
# Probe 3 after the untuned run (p3-full-1): the same method again for variance, then the two tuned variants.
set -uo pipefail
cd "$(dirname "$0")"
./stack.sh run p3-full-2 p3-run.mjs --embed full --rep 2 > runs/p3-full-2.out 2>&1
./stack.sh run p3-holds-1 p3-run.mjs --embed holds --rep 1 > runs/p3-holds-1.out 2>&1
./stack.sh run p3-head-1 p3-run.mjs --embed head --rep 1 > runs/p3-head-1.out 2>&1
