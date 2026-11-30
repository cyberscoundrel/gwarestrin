#!/usr/bin/env bash
# Parts B and C, started together: B-1 and B-2 on lanes a and b (all 68 records, conventions only), and part C's two
# arms on lanes c and d (the first 22 records, twice each, a freshly seeded lane for every run).
set -uo pipefail
cd "$(dirname "$0")"
./stack.sh credits > runs/credits-before-bc.json
(./stack.sh run B-1 a flow-run.mjs --name B-1 > runs/out-B-1.txt 2>&1) &
(./stack.sh run B-2 b flow-run.mjs --name B-2 > runs/out-B-2.txt 2>&1) &
(for n in 1 2; do ./stack.sh reset c > /dev/null; ./stack.sh run "C-conv-$n" c flow-run.mjs --name "C-conv-$n" --set first22 --context conventions > "runs/out-C-conv-$n.txt" 2>&1; done) &
(for n in 1 2; do ./stack.sh reset d > /dev/null; ./stack.sh run "C-out-$n" d flow-run.mjs --name "C-out-$n" --set first22 --context outline > "runs/out-C-out-$n.txt" 2>&1; done) &
wait
./stack.sh credits > runs/credits-after-bc.json
echo finished > runs/out-bc-finished.txt
