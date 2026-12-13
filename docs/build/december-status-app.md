# December build, app side: status

Branch `claude/dec-app` (worktree `~/gw-dev/.claude/worktrees/dec-app` on the host). Integrator for `claude/dec-graph`.
Deadline: ready to go into the application by the morning of 2026-12-14 (US Eastern).

## The gwnext test stack

- Compose project `gwnext`: `docker-compose.yml` + `docker-compose.gwnext.yml`, driven by `scripts/gwnext.sh`
  (`up`, `dc ...`, `osh ...`, `check`, `down`). App :3200, litellm :4102, traefik :8082, ArcadeDB 127.0.0.1:2482,
  backend 172.31.97.0/24. Images `gwnext-app:local`, `gwnext-graph-rag`, `gwnext-provisioner`; agent image
  `registry:5443/gwarestrin-agent:gwnext` in its own registry.
- Gateway + registry: compose project `gwnext-openshell` (`openshell/compose.gwnext.yml`) on `gwnext_backend`,
  reusing the image `gwarestrin-openshell-gateway:local`.
- Synthetic data: test-sql as compose project `gwnext-sql` (`GWSYNTH_PROJECT=gwnext-sql test-sql/up.sh`); gwnext's
  `dab` / `dab-write` services run the `gwsynth-dab:2.0.12` image against it (network `gwnext-sql_db`). Its own
  dab-read/dab-write containers are stopped (not needed).
- Config in the worktree, gitignored, never printed: `.env` (copy of `~/gwarestrin/.env`, OpenRouter key replaced by
  the one in `~/gwsynth-models.env`, WORKER_DAILY_CALLS=100000), `providers.json` (one provider: litellm,
  model `glm-5.3-flash`), `litellm-config/` (from `graph-rag/eval/connect-1/litellm`, local Qwen removed, grader on
  GLM 5.3 Flash; OpenInference and Darkbloom ignored), `arcadedb-config/` (root-pw, mcp-config from ~/gwarestrin),
  `openshell/pki/` (copied from ~/gwarestrin without the CA key), `.gwnext/traefik/` (traefik dynamic dir).

## Done
- Stack config written (above). Step zero settled 2026-12-13 ~20:10 UTC: stack up, chat works (alice, OpenShell
  microVM), a note put on record by alice is queued, approved by admin, taken by the orchestrator in a batch, and
  filed by a November worker (Kept, instance "CNC 2").
- Provisioner fixes: it only counts its own project's tenant containers (it could start/stop another project's), and
  never creates the seed tenants' containers (compose does).
- Setup the November build needs on a fresh stack, done through the admin's API as the UI would: a "Graph worker"
  profile (model glm-5.3-flash), pool size 4, orchestrator (master) on, batchMinutes 2, dailyThreads 5000 (the
  maximum), each workspace's maxAgents 8 (the default 2 leaves no room once the orchestrator runs).
- Merged `claude/dec-graph` at 39735f9 (tool table: docs/build/december.md).
- App side of the December design (commit e40ed73, ad16745):
  - `instructions/worker.ts`: the worker files into the graph only; no `file_to_source`, nothing that writes to a
    source; a piece a source should hold is Held or Kept. retrieval-1's generous wording (why connections matter;
    steps 1-7 with the generous edits) and the updating wording, on the December call names (relate_section with
    class/words, add_class, relate, replace_relationship, search_notes, read_note, list_notes, link_note,
    update_note, open_node). Class requests dropped from the worker's wording (the class tree is read-only while
    filing, as in retrieval-1); `request` kept for conflicts and other matters.
  - `instructions/chat.ts`: search_graph's neighbourhood (read it before answering, follow with open_node, say what
    holds now, the cut note); with connected systems: "the graph holds what people wrote and these systems hold the
    records; you may use both, reading only". Who sees what is unchanged (the systems a chat agent gets are as before).
  - The connecting pass: role `connector` (shared GraphRole, delegation token r: connector, graph-only sources,
    `instructions/connector.ts` with connect-1's wording). In `graph-pool.ts` it is one more job of the existing
    pool: when filing is quiet (nothing pending or running) and the interval has passed, the pool lists the notes
    since the last pass with the connector agent's own token (pass_sections, through the existing McpHttpClient),
    sends the agent one note per prompt, compacts every 8 visits, and calls pass_finish. Switch and interval:
    `graphWorker.connectPass {enabled, everyMinutes}` on the Graph worker profile (ProfileEditor checkbox; on unless
    switched off, hourly by default). Count: Graph worker panel line from GET /api/graph-worker/connect-passes.
  - Checks: server tsc + vitest (192), web svelte-check, vitest, vite build all green.

## Step 4: end to end on gwnext (2026-12-13, 20:23-20:46 UTC, all synthetic, GLM 5.3 Flash)

Through the real app path: alice's chat agent put 21 notes on record (one chat message each; ux-ab02, ux-aa13,
ux-t06, ux-w11, ux-m01, ux-note 13, ux-w05, ux-ai06, ux-aj02, ux-ak03, ux-aa07, ux-aw10, ux-aq01, ux-aa05, ux-aj09,
marker-4, ux-ad03, then the four changes add-02, add-05, add-08, add-12). admin approved them in the review queue
(17 first; the 4 changes after those were filed). The orchestrator batched them and the pool ran 21 filing threads,
21 done, 0 failed. Then the connecting pass (switched on in the profile), then 6 open questions from
retrieval-1/out/questions2.json (o07, o13, o14, o01, o12, o03) asked by alice in fresh chats, before and after the pass.
Driver scripts (not in the project): `.gwnext/drive.mjs`, `put-notes.sh`, `approve.mjs`, `ask.sh`, logs in `.gwnext/logs/`.

- Linked: 57 note-to-instance/class links (ABOUT), 20 relationships stated by workers (RELATES_TO), 2 dependencies;
  21 instances made (Diep, CNC 2/3/5, Toro, PO 4471, BSE, Exatron, INSPECT-2, job 3260356, Tomas Reyes, Traernax
  Lindqvist, Grazzalt, Lucas, ...). Earlier notes linked: Tomas's first week -> second-shift staffing; inspect
  backed up -> INSPECT-2 down; and each change to the note it changes.
- Filing log: 29 Kept, 2 Held (questions to alice: no dbo_Employee row for Traernax; which of two Diep Nguyen rows
  takes the pay rate). No data source was written: the write DAB received no request at all.
- Updated: 1 relationship replaced (Toro: "queued behind BSE" -> "ahead of BSE"). No earlier note's text was
  updated: for the floater date, Diep's lifting limit and the overtime rate the workers linked the new note to the
  old one ("follows up: pushes the date ... to Dec 19", "clears the 20-pound limit") instead. For overtime the worker
  also made an instance "Saturday overtime rate" (a rate is not an instance).
- The pass: 21 visits in 2 min 20 s, 14 connections added (count shown by GET /api/graph-worker/connect-passes and the
  panel). All read as sound or weak, none meaningless: e.g. "job 3260356 slips because INSPECT-2 is down",
  "Toro rush delays Job 3260372's cert'd shipment", "supersedes: overtime raised to double time", and it flagged the
  duplicates ("both name CNC 3; same machine under two ids").
- Answers (before / after the pass): all six answered the direct facts, with the current values (floaters Dec 19,
  Diep cleared, overtime double time). Wider facts reached: o01 INSPECT-2, job 3260356 slip, Lucas's overtime, CNC 2;
  o07 INSPECT-2, Diep on CNC 5, double time, scrap rate (after the pass); o03 second shift, Traernax, Grazzalt,
  Tomas, Diep cleared, double time, plus a Brightline job read from the synthetic SQL; o14 both forklift notes;
  o12 (after) the BSE certs job and the inspection backlog, but called overtime "time-and-a-half" (stale); o13 rate,
  limit cleared, CNC 5.
- Failures: model connection drops inside the OpenShell sandbox ("Connection error"/"terminated" with litellm
  logging only 200s): 4 of 6 first calls in round 1, 4 in round 2; the driver re-sent once. Two answers were cut
  mid-turn (r1 o12, r2 o13; o13 asked again and answered). The chat agents' SQL reads often failed on entity or
  column names (EntityNotFound 'Job', 'Work_Center'; missing 'entity'), then succeeded with the dbo_ names.
  Parallel workers duplicated instances (CNC 3 twice; "Forklift" and "Toyota forklift"). alice's own pay notes are
  shown to her as "admins-only" (as in November: she wrote them).

## Final check on the final images (1ef91de, 21:08 UTC)
A new note by alice ("deburr bench light") was approved, filed by a worker at 20:54:45, and the connecting pass
visited it after filing had been quiet for 5 minutes (21:08:31): 1 note, 2 connections added.

## Pre-deploy checks (2026-12-13, 21:10-21:45 UTC)
- Merged `claude/dec-graph` at e59f0e5 (search_notes on the whole text; the pass lists only notes whose filing is
  finished): merge 7308202. gwnext rebuilt (graph-rag, app).
- Replay harness (graph-rag/e2e/e2e.sh, network gwnext-e2e-b): 78/78. graph-rag unit tests 409 pass, 0 fail, 13
  skipped. Server tsc clean, vitest 192/192; web svelte-check 0 errors, vitest 5/5, vite build ok.
- The reworded worker instruction, with 7 fresh notes by alice (coolant concentration, coolant dosing, rack C split,
  Brightline PO, payroll biweekly, then the changes "pay schedule" (biweekly is off) and "coolant target" 7 to 9):
  7 threads done, 0 failed, 0 retried. The relationship words now go between the ends ("is stored in", "cancels:
  ...", "same matter: ..."), no more "a ... b". Still no earlier note changed in place: "pay schedule" was linked
  to "payroll biweekly" as "cancels", and "coolant target" was put on an instance. Bad instances remain: "Payroll
  schedule", "Coolant concentration target" (both under commitment) and "the new coolant". Good ones: CNC 1,
  Rack C1, Rack C2, Brightline, Brightline titanium bar.
- The connecting pass on the merged graph: it listed the 7 new notes only after their filing finished (21:42:16),
  visited 7, added 4 connections.
- The application's Graph worker profile (read from the volume gwarestrin_gwarestrin-state, mounted read-only in a
  throwaway container; no container touched): "ux-graph-worker", linking model "ds-flash" (litellm alias for
  OpenRouter deepseek-v4.1-flash), level 1 the local Qwen3.8-27B (at most 2 at once), level 3 OpenRouter
  deepseek/deepseek-v4-pro, level 2 not set, so the profile's own default, OpenRouter deepseek/deepseek-v4.1-flash.
  On gwnext the orchestrator gave every filing thread level 2: in the application that is a hosted model.

## Deploy attempt 2026-12-13 22:32 UTC: stopped at step 3 and went back
With the user's approval (via the coordinator) the deploy of 7308202 started: pre-checks (39 containers up, the old
database 59 types / 10733 records, no filing thread running, no log lines in 10 minutes), step 1 (images tagged
:pre-dec, .env copied to .env.pre-dec), step 2 (checkout of 7308202; tenants.yml change and untracked files kept),
step 3 (three keys appended). Then `docker compose config` showed graph-rag still getting
`DAB_WRITE_URL=http://dab-write:5000/mcp`: compose's `${DAB_WRITE_URL:-...}` treats empty as unset. Nothing had been
built, created or recreated. Went back: .env restored from .env.pre-dec, `git checkout main` (0e48d84), images
retagged from :pre-dec (same ids as the running containers). Checked: the 39 containers with the same names, images
and status; old database counts identical; health on :3000; :80 redirects to sign-in; ArcadeDB holds only
`gwarestrin`. Left in ~/gwarestrin: .env.pre-dec (copy of .env, mode 600), the :pre-dec image tags, the fetched
branch `dec-app`. Fix: compose uses `${DAB_WRITE_URL-...}` (empty stays empty), proven on gwnext (graph-rag sees an
empty value and starts cleanly). The deploy file now names that commit.

## Deployed into the application 2026-12-13 22:38 UTC (c3f6c24)
On the user's approval, by the coordinator's instruction: steps 1 to 6 of docs/build/december-deploy.md; steps 7
(gw-test) and 8 (Graph worker profile and pool: the user's) skipped. Pre-checks: 39 containers up; old database 59
types, 10733 records; no filing thread running; no log lines in 10 minutes; 11 GB free. Step 1's :pre-dec tags and
.env.pre-dec verified, not rewritten. Checkout kept tenants.yml (checksum) and every untracked file. Every
DAB_WRITE_URL in `docker compose config` was "" before building. Database gwarestrin_dec created; images built;
agent image published as registry:5443/gwarestrin-agent:dec (dev still there); graph-rag, provisioner, gwarestrin,
gw-alice, gw-bob recreated. Checked at +6 minutes: the three app containers healthy, graph-rag and provisioner
running, no restarts; the same 39 containers up; graph-rag listening on gwarestrin_dec with DAB_WRITE_URL empty, its
28 types made, no errors; provisioner "platform admin connected", no container action and no error in its log, gw-test
not restarted; old database counts unchanged (10733); health on :3000; :80 redirects to sign-in. Not checked (it
would mean acting as a person): the six root classes, which graph-rag seeds on the first read of the class tree;
the Graph worker profile and pool, which the user saves; a note filed end to end.

## Known broken / limits
- No class tree beyond the six roots on gwnext: discovery was not run (out of scope tonight), so workers file
  instances under the roots.
- The app's sidecar discovery sees labelled containers of every compose project on the host; harmless (names resolve
  on the project's own network) but noisy.
- The context engine (profiles with a contextEngine) cuts search_graph output at 3000 characters; with the
  neighbourhood that cuts more. No profile uses it on gwnext.

- Not run after the merge: graph-rag/e2e/e2e.sh (graph-rag npm test: 409 pass, 0 fail; server and web checks green).
- Workers never used update_note on gwnext (they linked instead): the updating wording may need to say more plainly
  when an earlier note's text should change.
- Merged `claude/dec-graph` again at 703f0b4 (adds GET /api/connect-passes/pending and POST .../:id/finish). The
  pool does not use them: it lists with pass_sections under the pass agent's own token, which was proven end to end.
- The pass once visited a note approved but not yet filed (between approval and the orchestrator's batch). Fixed in
  1ef91de: the pass waits until intake, the orchestrator's inbox and threads have been empty for 5 minutes. Better
  still would be graph-rag listing only notes whose filing is done (a request for dec-graph).
- A brand-new chat agent switched on record by API and prompted at once answered "off record" once (the record state
  reached it a moment later; the same message again worked). Not seen through the UI.
- Who sees what after step 4 (the coordinator asked whether notes end up hidden from those who recorded them): 20 of
  23 notes stayed at Operations, alice's position; 3 went to the root (admins only): "diep pay rate" and "Staffing for
  second shift" (pay), and "tomas first week", raised one level because the typed check was unsure ("none at 0.54"),
  as the November rules do. None came from the wider search reads. alice still sees all three, as their recorder;
  others at Operations do not see "tomas first week". 11 connections are homed at the root because one end or a
  note they rest on is there (8 by workers, 3 by the pass). Instances: 20 at Operations, 5 at the root, 5 "everyone".
- Merged `claude/dec-graph` at f0cea8a (docs only since 703f0b4; graph-rag code on gwnext is current).
- Model connection drops from inside sandboxes (see step 4) predate December (seen 2026-11-12 too); unresolved.

## Next, for a successor
- The stack is left running (scripts/gwnext.sh check). To rerun step 4 on a fresh graph: stop graph-rag and
  arcadedb, `docker volume rm gwnext_arcadedb-data`, up both, re-save the Graph worker profile and pool (see Done),
  then `.gwnext/put-notes.sh`, `node .gwnext/approve.mjs http://127.0.0.1:3200 first` (then `updates`),
  `.gwnext/ask.sh TAG`. Admin is on :3200; alice/bob by container IP (they change on recreate).
- Deploy: docs/build/december-deploy.md (not carried out).

## Boundary (user, via coordinator)
- No test harness code in the project: workers and the connecting pass are agents on the admin instance run by the
  November machinery (graph pool, worker profile, instructions). Only wording and behaviour come from `graph-rag/eval/`.
