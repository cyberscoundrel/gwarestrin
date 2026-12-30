#!/usr/bin/env bash
# Round two: append the report section and the README section (once), rescore, commit, take the stack down.
set -euo pipefail
cd "$(dirname "$0")"
G="git -c user.name=cyberscoundrel -c user.email=cyberscoundrel@gmail.com"
grep -q "^# Round two$" REPORT-lazy.md || cat r2-report-section.tmp >> REPORT-lazy.md
grep -q "^## Round two$" README.md || cat r2-readme-section.tmp >> README.md
rm -f r2-report-section.tmp r2-readme-section.tmp
node p1r2-score.mjs > /dev/null
node p2r2-score.mjs > /dev/null
node p3r2-score.mjs > /dev/null
./stack.sh credits > runs/r2-credits-end.json
git add README.md make-p2r2-score.mjs p2r2-score.mjs p2r2-audit.mjs p2r2-adjudication.json p1r2-score.mjs p3r2-score.mjs r2-facts.mjs r2-finish.sh
$G commit -q -m "Lazy probes, round two: the scorers, the hand rulings for probe 2, the README

p2r2-score.mjs is round one's scorer with file names changed (make-p2r2-score.mjs). Written after the runs began; no
frozen input changed.

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
git add -f runs/p1r2-* runs/p2r2-* runs/p3r2-* runs/r2-credits-*.json
$G commit -q -m "Lazy probes, round two: every run's raw files and scores

Probe 2: the 68 records twice and the first 22 twice, every note a node. Probe 3: the catalogue method twice on the
held-out questions and twice on the 75 of round one. Probe 1: arm B on the v2 nodes twice and arm C twice.

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
git add REPORT-lazy.md
$G commit -q -m "REPORT-lazy.md: round two

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
git log --oneline -5
./stack.sh down 2>&1 | tail -2
rm -rf .run
echo "containers of the project left: $(docker ps -a --filter name=gwsynth-eval-lazy --format '{{.Names}}' | wc -l)"
docker ps --format "{{.Names}}" | sort > /tmp/lazy-r2-containers-after.txt
if diff -q /tmp/lazy-r2-containers-before.txt /tmp/lazy-r2-containers-after.txt > /dev/null; then echo "running containers: the same $(wc -l < /tmp/lazy-r2-containers-after.txt) as before round two"; else echo "RUNNING CONTAINERS DIFFER"; diff /tmp/lazy-r2-containers-before.txt /tmp/lazy-r2-containers-after.txt; fi
git status --short | head -5
git diff --name-only 66e10cc HEAD | grep -v "^graph-rag/eval/lazy/" | head -3 || true
git diff --stat 6ca9474 HEAD -- runs/p1-A-1 runs/p1-B-1 runs/p2-all68-1 runs/p3-full-1 source-nodes.txt p1-tasks.json p3-questions.json decoy-nodes.txt p2-adjudication.json p2-score.mjs | tail -1 || true
echo "round one files changed since round one listed above (none if empty)"
echo "changes outside graph-rag/eval/lazy listed above (none if empty)"
cat runs/r2-credits-end.json
