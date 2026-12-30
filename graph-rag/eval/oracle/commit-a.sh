#!/usr/bin/env bash
# Commit part A (the scores, the sweep, the choice) before the end-to-end runs start, then start them.
set -euo pipefail
cd "$(dirname "$0")"
git add run-bc.sh commit-a.sh
git add -f runs/A runs/credits-before.json
git -c user.name=cyberscoundrel -c user.email=cyberscoundrel@gmail.com commit -q -m "Oracle probe, part A: the descent scores, the offline sweep and the setting chosen for the end-to-end runs

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
git log --oneline -1
chmod +x run-bc.sh
(nohup ./run-bc.sh > runs/out-bc.txt 2>&1 &)
echo started
