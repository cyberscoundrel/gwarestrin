# December build: class analysis in the application (status)

Branch `claude/dec-app`, started 2026-12-13 about 22:40 US Eastern (2026-12-14 03:40 UTC), from `1aa4557`. Deadline:
usable by the morning of 2026-12-14. Same pattern as discovery and exploration (`december-discovery-status.md`).

The user's words this work answers (verbatim): "the class hierarchy really should be analyzed and modified separately
from the process of ingesting notes from calling agents, right now all that matters on immediate ingestion is that the
new or existing node gets relationships to the proper classes and instances that exist in the current structure ... the
relationships made between the new node and classes and instances is signal for whatever agent comes along later".
Class analysis is "only meaningful in an existing environment"; it needs "some kind of research from the data sources to
ground structural decisions"; it is "intended to coerce the graph to better generalize the organization not as an
exploration tool"; classes copied from tables are "abstractions that are only meaningful to the erp software it comes
from". "the process is going to need to be able to handle if lots of subclasses are missing and the inheritance tree is
not born out completely in data and still end up cohesive and grounded"; "the discovery process needs to be able to
distill useful abstractions from the data sources, even if a count is low it needs to be able to use context clues".

## Step 0: the boundary check

`graph-rag/src/discovery.js`, `packages/server/src/agents/instructions/discovery.ts` and `connector.ts` mention
`graph-rag/eval/` only in comments (discovery.js line 297; discovery.ts lines 6 and 9; connector.ts line 6) and import
nothing from it; no file under `graph-rag/src` or `packages/` imports from an `eval/` path. Nothing to report.

## Step 1: graph-rag (MCP tools, schema and reads; no agent runs in graph-rag) -- `9840003`

- `delegation.js`: the discovery claim gains phase `k: "analysis"` (with `d` the analysis run), on the admin's master
  token only; it writes nothing outside the graph (caps.write deny; the tree tools write by role).
- `discovery.js`: `ANALYSIS_TOOLS` (list_classes, class_signals, describe_source, find_rows, search_graph, about_thing,
  open_node, add_subclass, move_class, rename_class, merge_classes, move_instance: no instance, note or source tool),
  held by the same gate as discovery's; `analysisBrief`: the wording of the analysis pass that let analysis propose from
  the sources (eval recovery-3 arm A's direction, recovery-4's statement of what a class would change in place of the
  count bar, its "No change is an easy and respectable answer", "A merge needs the most evidence of all"), with
  graph-rag's tools in place of the JSON answer, the changes made live, and the user's words on sparse trees and context
  clues. No count bar. The brief carries the people's outline from the latest discovery run and the graph as it stands.
- `analysis.js` (new): `AnalysisRun` (start, status, state) and `ClassChange` (each change: kind, what, from, to, the
  agent's reason, a detail); `signalsText` (the tree with each class's instances, their keys, the filed and exploration
  notes about each, the relationships and dependencies each takes part in, and the notes linked to the class itself with
  the workers' words); the changes: `addSubclass` (under existing classes, seen where its parents are, moving the named
  instances in from the class above them), `moveClass` (other parents; cycle and stage checks), `renameClass`,
  `mergeClasses` (instances, ABOUT links, RELATES_TO and subclasses go to the other class; the class is retired with
  `merged_into`; no note removed), `moveInstance`. Roots, the seeded classes and position mirrors are refused; a field a
  person pinned stays as they set it. With no filed note (`_filed_at` set, not an exploration note) a run is done at once
  with the summary "only meaningful in an existing environment ... Nothing was changed", and no brief.
- `classes.js`: a class the analysis made has `_home_from = 'parents'`: its own home counts as everyone, so it is seen
  where its parents are (strictest wins), and `settleHomes` keeps it there (otherwise a class grounded on notes alone
  would fall to the root, admins only).
- `routes-classes.js`: the tools for the analysis identity; HTTP `POST /api/classes/analysis`, `GET
  /api/classes/analysis[?run=]`, `POST /api/classes/analysis/:run/status` (a person at the root only).
- `model/schema.js`: the two document types.
- Tests: delegation (the claim), discovery (the tool gate, the brief), `analysis.db.test.js` on a throwaway ArcadeDB
  (`test/connections-db.sh test/analysis.db.test.js`, 5/5: empty graph, signal, add/move/rename/merge, refusals).
  graph-rag unit tests 416/416.

## Step 2: the application (an agent on the admin instance, run by its own graph pool) -- `b2adde9`

- `packages/shared/src/api-types.ts`: graph role `analyst { run }`.
- `graph-token.ts`: the analyst's token `{ r: "master", d: run, k: "analysis" }`.
- `instructions/discovery.ts`: `ANALYST_INSTRUCTIONS` (short; the wording is graph-rag's brief); `graph-roles.ts` picks
  it; `scaffold.ts` gives the analyst only the graph-rag connection (it reads sources through graph-rag).
- `graph-pool.ts`: `analysisBlocker()` (discovery, exploration, another analysis, the connecting pass, filing threads
  pending or running, notes in the intake or the orchestrator's signals), `startAnalysis()` (refused with the reason
  while blocked; graph-rag's run and brief; on an empty graph no agent starts), `runAnalysis()` (one agent under the
  Graph worker profile, the same long turn as discovery: no token cap, no short limit, a day as the backstop, "carry on"
  after a cut-off, the loop guard). While analysis runs the pool claims no filing thread and starts no connecting pass
  (notes wait in the intake); discovery and exploration are refused.
- `http/knowledge.ts`: `GET /api/graph-worker/analysis` (the run, its changes, the earlier runs, what runs here, and
  `blocked`), `POST /api/graph-worker/analysis`.
- Web: Graph worker panel, section "Class analysis": "Analyze classes" (disabled with the reason while blocked), the
  run, its status and filed-note count, the agent's answer, a table of the run's changes (#, change, what, from, to,
  why), a picker for earlier runs.
- Tests: graph-token (the claim), graph-pool (one agent on the brief, no short limit, status, filing and discovery held
  meanwhile; the empty graph starts none; refused while filing or exploration runs), discovery-routes (the routes).
  tsc and svelte-check clean; server 29 files 205 tests, web 5 tests green.

## Defaults the coordinator took (not the user's): for a person to confirm

1. Every change is recorded with the agent's reason and goes live as made, with no person gate (like discovery).
2. A class the analysis adds is seen where its parents are (not from its evidence).
3. While class analysis runs no filing thread or connecting pass starts; notes wait in the intake.
4. A merge retires the merged class (it never returns on its own) and moves its instances, note links,
   relationships and subclasses; a dependency (DEPENDS_ON) on the class itself stays on the retired class.
5. Analysis may not change the roots, the seeded decision/action, or the position mirrors.
6. On gwnext only: `DAB_READ_HOME=everyone` beside `CONNECTION_HOMES={"mssql":"everyone"}` (the synthetic data is for
   everyone), so filing workers below the root can read the synthetic SQL.

## Step 3: the life cycle on gwnext, from an empty graph

(in progress)
