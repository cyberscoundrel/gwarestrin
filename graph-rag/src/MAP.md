# graph-rag: what is where

Every module says what it does in its first lines; this is the way in. The shared shapes are in
[model/README.md](model/README.md). `server.js` was once one file; how it was cut is in this file's git history.

| Area | Modules |
|---|---|
| Start, the MCP server and its tools | `server.js`; `note-tools.js` (`file_note`, `note_result`), `worker-tools.js` (filing workers), `routes-classes.js` (class tree, discovery, analysis) |
| What agents are told | `chat-guidance.js` (the MCP server's `instructions`, for the agents that use it), `instructions.js` (graph-rag's own agents, by role) |
| Who is asking | `scope.js`, `positions.js`; `assertion.js` (a workspace's agent), `placements.js` (where a person's agents stand), `delegation.js` (graph-rag's own agents) |
| HTTP | `routes.js` (port 8000: MCP and the JSON API), `pages.js` (port 8001: the pages for signed-in people; the web app is `../pages`) |
| Running agents | `runner.js`, `runner-live.js`, `agent-host.js` (the workspace that runs them), `pool.js`, `worker-pool.js` |
| Notes | `ingest.js`, `docstore.js`, `documents.js`, `document-home.js`, `extent.js` |
| Filing | `filing.js`, `connections.js`, `instances.js`, `job-writes.js`, `worker-audience.js`, `write-guard.js` |
| Classes, discovery, analysis | `classes.js`, `discovery.js`, `exploration.js`, `analysis.js`, `tightening.js` |
| Where an entry is seen from | `placement.js`, `floor.js`, `check.js`, `decisions.js`, `grading.js`, `policy.js`, `org-policy.js` |
| Sharing | `grants.js`, `sharing.js` |
| Reads and writes of the graph | `explorer.js` (the Explore page), `search.js`, `write.js`, `rawcount.js`, `db.js`, `models.js` |
| Source systems | `sources.js`, `data-entry.js`, `source-log.js` |
| Upkeep | `prune.js`, `pruning.js`, `health.js`, `context.js` (configuration) |
