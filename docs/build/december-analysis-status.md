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

## How an admin uses it

Graph worker panel (admin's workspace) > "Class analysis": "Analyze classes". The button is off, with the reason beside
it, while discovery, exploration, another analysis, filing or the connecting pass runs. On a graph with no filed note
the run ends at once and says so. Otherwise one agent appears in the rail ("graph · class analysis · xxxx"); its
changes are listed as made (#, change, what, from, to, why), with the agent's answer when it finishes; earlier runs can
be picked. The class tree (under "Discovery and exploration") shows the tree as changed.

## Defaults the coordinator took (not the user's): for a person to confirm

1. Every change is recorded with the agent's reason and goes live as made, with no person gate (like discovery).
2. A class the analysis adds is seen where its parents are (not from its evidence).
3. While class analysis runs no filing thread or connecting pass starts; notes wait in the intake.
4. A merge retires the merged class (it never returns on its own) and moves its instances, note links,
   relationships and subclasses; a dependency (DEPENDS_ON) on the class itself stays on the retired class.
5. Analysis may not change the roots, the seeded decision/action, or the position mirrors.
6. On gwnext only: `DAB_READ_HOME=everyone` beside `CONNECTION_HOMES={"mssql":"everyone"}` (the synthetic data is for
   everyone), so filing workers below the root can read the synthetic SQL.
7. The loop guard (the same call with the same arguments 20 times running stops the turn and tells the agent how a call
   through mcp names its tool; after 3 nudges the turn ends as failed) now watches filing threads too (step 3).
8. The analysis brief keeps the prototype's "No change is an easy and respectable answer" and the four-way value test
   (placing, flagging, relationships, lasting); both are the coordinator's wording from recovery-4, not the user's.

## Step 3: the life cycle on gwnext, once, from an empty graph (2026-12-14 03:49-04:40 UTC)

Driver (outside the project, `.gwnext/`): `an-run.sh` (the whole run; log `logs/an.log`), `an.mjs` (Analyze classes and
the run's state, the panel's calls), with the earlier `disc.mjs`, `notes.mjs`, `approve.mjs`, `stats.sh`, `ask.sh`.
Images rebuilt for gwnext only (`gwnext-app:local`, `gwnext-graph-rag`); the agent image unchanged. Reset as before
(graph-rag and ArcadeDB, volume removed), profile re-saved (glm-5.3-flash), pool 4 with master on. Everything below was
started through the application as admin (and alice for the notes and the questions).

| stage | time (UTC) | result |
|---|---|---|
| analysis on the empty graph | 03:50:12 | run `an-20261214035012-0k7p`: done at once, 0 filed notes, "only meaningful in an existing environment ... Nothing was changed", no agent |
| discovery | 03:50:13-03:50:45 (33 s) | one agent, 12 tables examined, 14 classes (24 with roots and mirrors), all at Everyone |
| exploration | 03:50:46-03:52:20 (1.5 min) | 14 agents, 4 at a time, no failure, no loop: 47 instances, 47 notes |
| 21 notes on record | 03:52-03:53:31 | 21 in the review queue on the first round, no re-send |
| 17 approved and filed | 03:53:31-04:19:25 | 17 done, 0 failed in the end; one thread looped (below) |
| 4 changes approved and filed | 04:20:06-04:23:56 | 4 done |
| connecting pass | 04:28:42-04:30:04 | one pass, 12 connections added; no second pass |
| class analysis, run 1 | 04:30:08-04:31:15 | `an-20261214043008-ydsm`: **no change** (agent's reasons below) |
| the six questions | 04:31:30-04:33:56 | 6 answered; 5 needed one re-send (model "Connection error"/terminated) |
| class analysis, run 2 | 04:36:08-04:36:55 | `an-20261214043608-5mk0`: **1 subclass, 2 instances moved** |
| question o14 again | 04:37-04:38 | answered on the first send after one re-send |

Spend (the gwsynth key's whole usage, not isolated): 142.1661 USD at the start, 144.2080 at the end: **+2.04**, of which
about 0.6 was the looping filing thread.

**Discovery.** The tree came out closer to the tables than run 3's: agent > customer, employee, vendor; commitment > job
(> job_operation), purchase_order, sales_order (rows stay); event > maintenance, time_punch (stay); resource > equipment,
material (> finished_part, raw_stock), work_center. Every class names its table; names are the tables' (snake case).

**Exploration notes: 47 of 47 linked to their instance** (each note to exactly one instance, the one its heading names;
none unlinked, none on two). The `d15fd15` fix holds on a whole run (run 3 left 41 of 53 unlinked).

**Filing.**
- Instances made by workers: **1** (Traernax Lindqvist, Employee: a new hire with no source row). Links from filed notes
  to explored instances: **32 links to 15 explored instances** (Exatron 6, Diep Nguyen NGUD 3, Diep Nguyen NGDT 3, BSE
  3, CNC 2, CNC 3, CNC 5, EPP-D98-1-A, EPP-D98-2-B, Toro 2 each, Tomas Reyes, SHIPPING, FL-TOYOTA, Lucas Petit, INSPECT-2
  1 each); 1 link to the worker-made instance.
- **Duplicates: 0.** No "Diep" or "Toyota forklift" beside the explored rows (run 3 had both). Grazzalt was not made
  (held as a question: no employee row by that name). Weak: three notes went to the inactive Diep Nguyen row (NGDT)
  as well as or instead of the active one; four Held questions ask which Diep is meant.
- Note-to-class links 9; worker relationships 9; dependencies 5.
- Filing log: **19 Kept, 17 Held. No piece was held for a refused read** (0 entries say "above your audience"; run 3:
  most of its 15). With the read home set, workers at Operations read the SQL (they resolved Diep to NGUD/NGDT, found
  "PO 4471 is not in dbo_Purchase_Order", listed FL-HYSTER/FL-TOYOTA). The 17 Held are now real questions: which Diep
  (4), which job is "the floater" (2), which forklift, which PO holds the bearing order, which inspect area, which
  Monday, should the source be changed (pay rate 21.50 on NGUD, Traernax's row, a maintenance row for the beeper or
  INSPECT-2, certs on job 3260372), where a shop-wide overtime rule belongs.
- **The loop**: the 17th thread ("forklift near miss") called `mcp {action:"keep_piece", args:{...}}` (no tool name)
  over 700 times in one turn, at about 0.13 USD a minute; filing threads had no loop guard. Stopped by hand through the
  app (`POST /api/agents/<id>/stop`) at 04:10 and again at 04:14 after its retry looped the same way; fixed in the code
  (`15e427f`: the discovery loop guard watches filing threads too, with a test), gwnext's app rebuilt and restarted
  (04:15:57), and the thread's next try finished at 04:19:08 without looping. The guard itself did not fire live.

**The connecting pass**: one pass once filing had been quiet, 12 connections (CNC 2 bearing -- scrap rate; near miss --
tire leak "possibly the same machine"; INSPECT-2 down -- inspect backlog -- Lucas overtime; bse certs -- toro rush
confirmed; floater date again -> EPP-D98-2-B's explored note; ...). No second pass.

**Class analysis, run 1 (no change).** About 20 reads of the source (42 requests to the read service in its minute). The
agent kept every class: customer/employee/vendor "sit well"; job, sales_order, purchase_order are "three kinds of thing
the shop really owes ... not merely three tables"; finished_part/raw_stock "borne out by the data ... even though the
descriptions lean on the ERP Type column"; it weighed and declined a temporary-worker class ("making one would misplace
her"), a forklift class ("the near-miss relationship belongs to the event, not the kind"), machine-vs-tooling and
maintenance subtypes. My judgement: grounded, but **weak against the user's aim**: the tree still carries table names
(job_operation, time_punch, raw_stock, finished_part) and descriptions that define members by an ERP column, and run 1
changed none of it.

**Class analysis, run 2 (the same graph, run again to see the variance)**: every change with the agent's reason:
1. add_subclass **forklift** under equipment, "Forklifts: mobile lifting equipment that moves material around the dock,
   warehouse and shop floor rather than sitting fixed at a work center". Why (the agent): "Placing and relationships:
   equipment is 'machines and tooling placed at work centers', but FL-HYSTER sits in the Warehouse (Work_Center null)
   and FL-TOYOTA at the Dock (dbo_Equipment rows); both take part in forklift-specific matters the other equipment
   members never do -- the near-miss note #1:4120 ..., the tire-leak note #1:4118, and the dbo_Maintenance
   annual-inspection row for FL-HYSTER." **My judgement: sound** (a kind the organization has, grounded in notes and
   rows, seen at Everyone like its parent); its "relationships" claim is a little generous (the tire-leak note names no
   forklift).
2. move_instance FL-HYSTER equipment -> forklift. **Sound** (follows from 1).
3. move_instance FL-TOYOTA equipment -> forklift. **Sound.**
Declined in run 2, in its words: job/sales_order/purchase_order "table-mirroring, but genuinely three kinds of what the
shop owes"; event subclasses "no event instances exist in the graph at all ... Not worth an empty branch"; a staffing
vendor class "no note or relationship signal distinguishes it". The tree after: equipment [2] > forklift [2].
Rename, merge and move_class were not exercised live (only by `analysis.db.test.js`).

**Answers** (run after analysis run 1; `logs/ask-an.log`): all six current after the changes (Diep "cleared ... the
limit no longer applies (it supersedes the earlier note)"; the floater date "December 19 ... the date that holds now";
"The rush is confirmed ... it corrects and confirms the earlier request"); each began from graph-rag_search_graph's
neighbourhood and reached wider facts (CNC 2's bearing to the October scrap rate and second shift; INSPECT-2 and Lucas's
overtime behind the floater date; Toro's and BSE's credit terms; the open CNC 3 job for Brightline from the source).
Re-sends: 5 of 6 (one empty reply each, the model's connection). o14 asked again after run 2 found both forklifts as
before. Who sees what (bob) not checked; o13 repeated alice's own confidential pay-rate note to alice.

**The write data service got no request**: gwnext-dab-write-1 logged 0 "Request starting" before and after the run.

## What failed or is unfinished

- Analysis is non-deterministic in what it dares: run 1 changed nothing, run 2 one sound subclass. Neither touched the
  table-shaped names and descriptions, which is what the user asked analysis to move away from. The brief's "No change
  is an easy and respectable answer" (the prototype's) may weigh too much; a person should decide whether to keep it.
- Rename, merge and move_class are proven only by the db test, not live.
- An app restart during analysis leaves its run "running" in graph-rag (as for discovery); a new run is allowed by the
  app (its state is in memory) but the old run is not closed.
- Filing threads looped once (fixed in `15e427f`; the guard did not get to fire live).
- Three filed notes linked to the inactive Diep row; analysis has no tool for instances that fuse or split (the
  prototype's split_instance makes an instance, which the user's boundary for this job excludes).
- A dependency (DEPENDS_ON) on a merged class itself stays on the retired class.

## What the live application would need before a deploy (not done; no deploy)

- graph-rag `CONNECTION_HOMES` (JSON, connection -> position id or `everyone`): without it every class discovered from
  the shop's tables sits at the root, unseen by filing workers below it.
- The source's **read home**: the env declaration's `DAB_READ_HOME` (graph-rag, `sources.js envDeclaration`), or
  `read.home` in the stored `sources` declaration (OrgPolicy scope `sources`), which wins when present. The live compose
  file sets `DAB_SYSTEM`, `DAB_READ_URL`, `DAB_WRITE_URL` and no read home, so the shop's SQL is read at the root and
  every filing worker at Operations or below holds pieces it can't check. Which home may read the shop's real data is
  a person's decision (gwnext uses `everyone` because its data is synthetic).
- Images: graph-rag and the app (server + web); the agent image is unchanged. The schema (AnalysisRun, ClassChange) is
  declared at graph-rag's start.
