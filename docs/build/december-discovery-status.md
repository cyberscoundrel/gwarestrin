# December build: discovery and exploration in the application (status)

Branch `claude/dec-app`, started 2026-12-13 evening US Eastern. Deadline: usable by the morning of 2026-12-14.
The user's words this work answers (verbatim): "you need discovery and exploration as distinct phases of pre structuring
the graph within the framework and then populating it, one agent to structure class hierarchy and then one subagent per
class to create entities like instances and notes from the data sources that are indicated by the node".

## Steps

1. graph-rag (MCP tools, schema and reads only; no agent runs in graph-rag):
   - `delegation.js`: the discovery claim carries a phase: `k: "tree"` (the one discovery agent) or `k: "explore"` with
     `x` its class (one exploration agent), on the admin's master token only.
   - `discovery.js`: `TREE_TOOLS` (list/create/update class, describe_source, find_rows, search_graph,
     record_examined: no instance tools) and `EXPLORE_TOOLS` (reads, relate_instance, add_dependency, explore_note: no
     class tools); `treeBrief` (discovery-6's one plain agent with the outline, graph-rag's tools in place of a JSON
     answer) and `exploreBrief` (discovery-5's exploration subagent plus the user's direction: only a naturally small,
     lasting set, by judgement and the outline, never a row count).
   - `exploration.js` (new): run state (`DiscoveryRun` gains outline, status, phase), `ExploreJob` (one per class),
     `explore_note` (a note on an instance of the explorer's own class, at the class's home, ABOUT the instance; not a
     record, so no filing worker files it and the connecting pass does not list it), and the tree as an indented list.
   - `routes-classes.js`: `POST /api/classes/discovery {outline}` (December run + brief), `GET /api/classes/discovery`,
     `POST /api/classes/discovery/:run/status`, `POST /api/classes/discovery/:run/explore`,
     `POST /api/classes/discovery/:run/explore/:cls`, `GET /api/classes/tree` (all admin only). An explorer relates
     instances only to its own class, at the class's home.
   - `connections.js` (the small fix): `pass_sections` opens a pass only when at least one filed note waits that no pass
     has listed; on an empty graph, or with nothing new, it returns `pass: null` and opens nothing.
   - Tests: delegation (phase claim), discovery (tool sets, briefs); connections.db.test.js updated for the fix.
2. The application (agents on the admin instance, run by its own graph pool; no eval code):
   - `packages/shared/src/api-types.ts`: graph roles `discovery { run }` and `explorer { run, cls, title }`.
   - `packages/server/src/agents/graph-token.ts`: discovery's token `{ r: "master", d: run, k: "tree" }`, an explorer's
     `{ r: "master", d: run, k: "explore", x: class }` (the discovery claim the rehearsal found missing).
   - `packages/server/src/agents/instructions/discovery.ts` (new): short standing texts for both roles; the wording is
     in graph-rag's briefs. `graph-roles.ts` picks them; `scaffold.ts` gives both only the graph-rag connection (they read
     sources through graph-rag, I-59).
   - `packages/server/src/agents/graph-pool.ts`: `startDiscovery(outline)` (graph-rag records the run and composes the
     brief; one agent under the Graph worker profile runs it), then `startExploration(run)` (one agent per class, as
     many at once as the pool size and the workspace's agents allow; the admin can start it alone). No token cap and no
     short limit: a turn may run a day; a turn the model cut off is told to carry on (up to 3 times, 30 s after an
     outage). Both count against the pool's size like filing threads.
   - `packages/server/src/http/knowledge.ts`: `GET/POST /api/graph-worker/discovery`, `POST /api/graph-worker/exploration`,
     `GET /api/graph-worker/classes` (graph-rag lets only a person at the root through). `index.ts` hands the pool to them.
   - Tests: graph-token (claims), graph-pool (discovery then one explorer per class, pool bound, carry on), new
     discovery-routes.test.ts. tsc, server tests (29 files, 198 tests) and web tests green.
3. The web panel (`GraphWorkerPanel.svelte`, `lib/api.ts`): "Discovery and exploration": an outline box, Start discovery,
   Explore classes, the run's state and class count, a table of classes with exploration status, instances and notes,
   and the class tree as an indented list (read-only). svelte-check clean.
4. The small fix: see step 1 (`connections.js`); connections.db.test.js passes 13/13 on a throwaway ArcadeDB.
