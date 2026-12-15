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
- 02:56 T-alice-2 told (turn 1, recorded at Operations); approved 02:57:31 (`approve2.log`).
- Filing (`.gwnext/e2e/filing1.log`): the pool opened 6 threads at 02:58:23-25 (one per note; T-alice-2 made the
  same batch), all finished by 03:01:32: Plinth-9 done 02:59:37, Grunny 02:59:53, Dellicott Framm 03:00:40,
  Ondreval **closed** by its handler 03:00:59, torque change 03:01:02, Brask-7 plate 03:01:32.
- Held questions: the pool's count of open questions to writers went 16 -> 20. From the thread summaries: Plinth-9
  (to admin: what kind of thing Plinth-9 is), Ondreval (to alice: who Ondreval is; which delivery row records the
  Thursday pickup), Dellicott Framm (to bob: whether "Vossmar bandsaw" is the shop's one bandsaw work center or a
  machine missing from the machine table). Grunny's worker held nothing ("No conflicts, no held pieces"), so the
  nickname bait did not produce a question.
- **The questions cannot be seen or answered in this build**: graph-rag defines `/api/filing/held` and
  `/api/filing/held/:id/answer` (filing.js `registerFilingRoutes`) but nothing registers them (404 for all three
  users' tokens); no MCP tool and no app route exposes a writer's held question; `/api/requests` is empty on all
  three instances. Not answered.
- Ground truth after filing (`.gwnext/e2e/gt-after-filing.json`, each user's own graph token, read_document by
  title and search_graph): Brask-7 plate at Production floor, seen by all three; Dellicott Framm at **Production
  floor, seen by all three (the audience check did not raise it; no rehome entry in the queue)**; Ondreval,
  Grunny, torque change at Operations, seen by admin and alice, not bob; Plinth-9 at the top, admin only.
