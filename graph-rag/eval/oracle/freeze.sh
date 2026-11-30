#!/usr/bin/env bash
# Commit the oracle probe's inputs, keys, hand rulings, prompts and code before any model run on the test records.
set -euo pipefail
cd "$(dirname "$0")"
git add .gitignore README.md compose.yml stack.sh render-dab.mjs lib.mjs graph.mjs descent.mjs agents.mjs flow-run.mjs a-scores.mjs a-eval.mjs b-score.mjs selftest.mjs make-model.mjs make-keys.mjs hand-rulings.json model keys probe-route.mjs probe-route2.mjs probe-jev.mjs freeze.sh
git -c user.name=cyberscoundrel -c user.email=cyberscoundrel@gmail.com commit -q -m "Oracle probe: the model, the keys, the hand rulings, the prompts and the code, frozen before any run

One oracle node with a sparse tree of conventions, 19 classes with a represented-in link on the 12 table-backed ones,
the graph's rules in code, four descent variants scored by the decision model, a write worker and a caller on GLM 5.3
Flash, and the scorers. The three probe scripts are the capability checks made first, on made-up sentences.

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
git log --oneline -1
git status --short | head -5
