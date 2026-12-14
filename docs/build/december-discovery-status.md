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
