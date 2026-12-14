# December build: the whole life cycle on gwnext, from an empty graph (rehearsal)

2026-12-14 (UTC), branch `claude/dec-app`, gwnext stack only, GLM 5.3 Flash only (litellm `glm-5.3-flash`), synthetic
data only. A rehearsal for the same run in the application: the steps and every failure matter more than the result.
Spend is read from the gwsynth OpenRouter key's usage (`.gwnext/spend.sh`, key by file, never printed);
at the start: 137.9089 USD.

## Stage 0: reset to an empty graph and redo the setup (01:38-01:40 UTC)

Commands (worktree root on the host):

    scripts/gwnext.sh dc stop graph-rag arcadedb
    scripts/gwnext.sh dc rm -f graph-rag arcadedb
    docker volume rm gwnext_arcadedb-data
    scripts/gwnext.sh dc up -d arcadedb graph-rag
    # as admin (x-authentik-username: admin, what traefik adds after sign-in) on :3200
    PUT /api/profiles/<Graph worker id>  {name:"Graph worker", defaults.model litellm/glm-5.3-flash, mcpServers:"all",
                                          graphWorker:{model:"glm-5.3-flash", connectPass:{enabled:true, everyMinutes:1}}}
    PUT /api/graph-worker/pool           {poolSize:4, master:true, batchMinutes:2, dailyThreads:5000, threadMinutes:60}

- Re-saving the profile is what tells graph-rag the worker's profile and model (the app's syncGraphWorker); the pool
  settings live in graph-rag's database and were gone with it (back to poolSize 0, master off, until set again).
- maxAgents 8 on admin, alice and bob is an app setting (`/api/system`), not in the graph: it survived the reset.
- graph-rag logged ECONNREFUSED to arcadedb while ArcadeDB was still starting, then connected and listened (harmless).
- Checked empty: Entity 0 (no notes, no instances, no classes: the six roots are seeded on the first read of the class
  tree), ABOUT 0, RELATES_TO 0. GET /api/graph-worker: enabled, glm-5.3-flash, profile "Graph worker", pool 4, master on.

## Stage 1: discovery (01:39-01:41 UTC): cannot be started through the application

**Result: no discovery run happened. The class tree stays at the six roots plus the four position mirrors.**

What the build has (November discovery, graph-rag/src/discovery.js, routes-classes.js, classes.js):
- `POST /api/classes/discovery` on graph-rag (a person at the root, admin's graph token) only records a
  `DiscoveryRun` and returns `{ run, brief }`. Its own comment: "Running the orchestrator on it is the orchestrator's".
  Nothing in graph-rag or the app takes that brief to an agent.
- The orchestrator is in a run only with the `d` claim on its token (delegation.js `discoveryClaim`); the app's
  `graphTokenFor` (packages/server/src/agents/graph-token.ts) never sets `d`. Without it `read_history`, `new_tables`,
  `record_examined` and `start_discovery_worker` refuse ("only in a discovery run").
- The app neither calls nor proxies `/api/classes*` (GET :3200/api/classes is 404); the web UI has no class tree view
  and no "discover" control.

Tried, as admin:
1. `POST http://<graph-rag>:8000/api/classes/discovery {"connections":[{"name":"mssql"}]}` with admin's graph token
   (direct to graph-rag, since the app has no route): 200, run `run-20261214013930-xry7` and the brief ("Connection
   mssql ... no table summary: list its tables yourself; History: 0 old notes"). Nothing ran it (no agent, no thread);
   the run record stays in the graph, empty. Log: `.gwnext/logs/discovery-start.json`.
2. What the application does offer: the Graph worker panel's "Survey a connection" (`POST :3200/api/graph-worker/survey
   {"connection":"mssql","focus":"","audience":"everyone"}` -> graph-rag `/api/worker/survey`, a level-3 task thread,
   whose brief says "You write nothing": it maps a source, it makes no class). The pool ran it at once on
   glm-5.3-flash: done in about 1 minute, ~20 tool calls, and **it read nothing from the synthetic SQL**: every
   `describe_source` and `find_rows` call was refused "this thread has no record to file". Cause:
   graph-rag/src/filing.js `readerOf` lets a source be read only by a filing job (its record's audience) or a
   discovery part; a plain task thread is neither. This predates December (I-59 moved agents' source reads into
   graph-rag). Not fixed: who a survey reads as (everyone or root) is a rule, not a small bug, and a survey builds no
   class anyway. The agent's report was accurate and honest about the block.

Class tree after stage 1 (graph-rag seeds it on the first read): agent, commitment, event (decision, action under it),
resource; and the position mirrors org < agent, Operations and Sales < org, Production floor < Operations; all
homed at Everyone. 10 classes, depth 3 (agent > org > Operations > Production floor).
