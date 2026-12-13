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

## In progress
- Step 4: 21 synthetic notes on record as alice (approved by admin), filing, the pass, 6 open questions.

## Known broken / limits
- No class tree beyond the six roots on gwnext: discovery was not run (out of scope tonight), so workers file
  instances under the roots.
- The app's sidecar discovery sees labelled containers of every compose project on the host; harmless (names resolve
  on the project's own network) but noisy.
- The context engine (profiles with a contextEngine) cuts search_graph output at 3000 characters; with the
  neighbourhood that cuts more. No profile uses it on gwnext.

## Boundary (user, via coordinator)
- No test harness code in the project: workers and the connecting pass are agents on the admin instance run by the
  November machinery (graph pool, worker profile, instructions). Only wording and behaviour come from `graph-rag/eval/`.
