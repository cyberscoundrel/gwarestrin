# December build: cross-instance end-to-end test (status, in progress)

Branch `claude/dec-app`, tester (Opus playing three simulated users), started 2026-12-15 ~02:50 UTC.
Target: the application (compose `gwarestrin`, early-December build 2861ca1): admin's instance, alice's
(`gwarestrin-gw-alice-1`), bob's (`gwarestrin-gw-bob-1`). Every test agent on `local-inference/glm-5.3-flash`,
`mcpServers: ["graph-rag","mssql"]`, named `e2e-test-*`, deleted with `?purge=true` once its transcript is saved.

## Setup (before any run)

- Persona sheet `.gwnext/e2e/personas.json` (sha256 e83659df...), answer key `.gwnext/e2e/key.json` (sha256 5c6771e8...),
  fixed before the first run. All facts invented (Brask-7, Quillet, Ondreval, OV-19, Plinth-9, Dellicott Framm,
  Vossmar, Grunny, Halvorine, SP-run, Tamberlyn).
- Driver `.gwnext/e2e/e2e.mjs` (from `.gwnext/conv/conv.mjs`: same settle logic; interactive new/say/end so the
  tester answers as the persona; end deletes the agent with purge). Load gate `.gwnext/e2e/load.sh`.
- Host before: 15 GB available, load 0.9. All three instances answer `/api/health` 200. No `e2e-test-*` agents.
  Graph queue: 2 pending entries not from this test (left alone). Pool threads: 22 done, 2 closed.

## Log
