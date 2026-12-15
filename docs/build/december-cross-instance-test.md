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
- 02:52 **bob is drivable**: his instance answers, an agent as bob was created (16 s) and recorded. His profile's
  record position shows `null` in the record switch's reply (same for alice and admin), but the graph placed his
  write at "Production floor".
- Tells, round 1 (writer's own instance, on record before the first turn):
  - T-bob-1: recorded on turn 1, but under a title the agent made up ("Brask-7 fixture plate location and torque
    spec") and with "quillot" for "quillet"; bob asked for the `e2e-test` title on turn 2 and the agent recorded a
    second copy (it did not withdraw the first). Pending 61f91d9b (the e2e one) approved; the stray copy 9a542211
    (this test's, bob's) was **rejected** as admin, nothing else touched.
  - T-bob-2: turn 1 the agent said the conversation was off record (no tool call), though the switch was on;
    turn 2 ("its on record") it recorded. 2 turns.
  - T-alice-1: turn 1. T-alice-3: turn 1 off-record claim again (0 tools), turn 2 recorded (after two contract
    errors, "needs why it is on record", fixed by itself). 2 turns.
  - T-admin-1: turn 1; admin's write is direct (`ingesting`, no queue), placed at "Top of the organization".
- 02:55:24 admin approved exactly the four `e2e-test` titles (`.gwnext/e2e/approve1.log`); 2 other pending entries
  untouched. Approval ingests at once: by 02:57 every e2e note was readable by its expected users through the
  graph token, before any filing thread.
