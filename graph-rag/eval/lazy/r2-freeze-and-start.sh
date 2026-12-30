#!/usr/bin/env bash
# Round two: commit the frozen inputs and runners, then start every run. Run once, on the host.
set -euo pipefail
cd "$(dirname "$0")"
G="git -c user.name=cyberscoundrel -c user.email=cyberscoundrel@gmail.com"
chmod +x p1r2-all.sh p3r2-all.sh
git add make-r2-inputs.mjs source-nodes-v2.txt catalogue-r2.txt catalogue-r2.mjs p3r2-questions.json p2r2-run.mjs p3r2-run.mjs p1r2-run.mjs p1r2-all.sh p3r2-all.sh r2-freeze-and-start.sh
$G commit -q -m "Lazy probes, round two: the new inputs and runners, frozen before any round-two run

source-nodes-v2.txt (two more hint lines per node), catalogue-r2.txt (114 entries, name and Holds paragraph) with the
two pick wordings, 38 held-out questions for probe 3, and the runners: probe 2 with every note kept and the writer out
of the prompt, probe 3 by catalogue, probe 1 arm B on the v2 nodes and arm C chained through the catalogue.

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
git log --oneline -1
(nohup ./p1r2-all.sh > runs/p1r2-all.out 2>&1 &)
for r in "all68 1" "all68 2" "first22 1" "first22 2"; do
  set -- $r
  (nohup ./stack.sh run "p2r2-$1-$2" p2r2-run.mjs --run "$2" --set "$1" > "runs/p2r2-$1-$2.out" 2>&1 &)
done
(nohup ./p3r2-all.sh > /dev/null 2>&1 &)
echo started
