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
