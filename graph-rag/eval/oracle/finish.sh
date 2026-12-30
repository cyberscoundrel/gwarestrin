#!/usr/bin/env bash
# Rescore, commit the scorers, the runs and the report, take the stack down, and check the containers.
set -euo pipefail
cd "$(dirname "$0")"
G="git -c user.name=cyberscoundrel -c user.email=cyberscoundrel@gmail.com"
mv oracle-report.tmp REPORT-oracle.md
node a-eval.mjs > /dev/null
node b-score.mjs > /dev/null
./stack.sh credits > runs/credits-end.json
echo "words the report must not use: $(grep -c -i -w -e 'thing' -e 'things' -e 'entity kind' REPORT-oracle.md || true)"
git add a-eval.mjs b-score.mjs run-bc.sh finish.sh
$G commit -q -m "Oracle probe: the scorers as used

a-eval.mjs gained GLM's cost at list price and the compact tables; b-score.mjs gained five rows (what the worker said
belongs in the source, admitted instances that stand for no row, a flag for a key that shares no word with its
instance). Both changed after the runs began; the model, the keys, the rulings, the prompts and the flow did not.

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
git add -f runs
$G commit -q -m "Oracle probe: every run's raw files and scores

Part A: the decision model's scores on the hand tree and on run C-2's tree, GLM's two comparison scorers, the sweep.
Parts B and C: two end-to-end runs of all 68 records and four of the first 22.

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
git add REPORT-oracle.md
$G commit -q -m "REPORT-oracle.md: the oracle write design, built and measured

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
git log --oneline -6
./stack.sh down 2>&1 | tail -1
rm -rf .run
echo "containers of the project left: $(docker ps -a --filter name=gwsynth-eval-oracle --format '{{.Names}}' | wc -l)"
docker ps --format "{{.Names}}" | sort > /tmp/oracle-containers-after.txt
if diff -q /tmp/oracle-containers-before.txt /tmp/oracle-containers-after.txt > /dev/null; then echo "running containers: the same $(wc -l < /tmp/oracle-containers-after.txt) as before"; else echo "RUNNING CONTAINERS DIFFER"; diff /tmp/oracle-containers-before.txt /tmp/oracle-containers-after.txt; fi
git status --short | head -5
echo "changed outside graph-rag/eval/oracle since eecbb67: $(git diff --name-only eecbb67 HEAD | grep -v '^graph-rag/eval/oracle/' | wc -l)"
echo "frozen files changed since 27f1e7b: $(git diff --name-only 27f1e7b HEAD -- graph.mjs descent.mjs agents.mjs flow-run.mjs lib.mjs model keys hand-rulings.json make-model.mjs make-keys.mjs | wc -l)"
cat runs/credits-end.json
git branch --show-current
date -u +%H:%M:%S
