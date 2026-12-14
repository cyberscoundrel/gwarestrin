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

## Trying it on gwnext (2026-12-14 UTC), and what that changed

Outline: the synthetic shop's bare outline from graph-rag/eval/discovery-6 (`outline-bare.md`, four lines), typed into
the start call as the panel sends it. Model glm-5.3-flash only; pool 4, master on, maxAgents 8. Driver (outside the
project): `.gwnext/disc.mjs` (setup, start, explore, state, tree) and `.gwnext/dc-run.sh` (the whole run).

- Run 1 (02:32-02:35 UTC): discovery 35 s, 14 classes under the roots (customer, vendor, employee; job, sales_order,
  purchase_order; operation, work_session, maintenance_event under action; equipment, work_center, material with
  raw_material and finished_part). Exploration of 14 classes in about 2 minutes, 4 at a time. **Every class came out at
  the root (admins only)**: the synthetic connection had no home (`CONNECTION_HOMES` unset counts as the root), so a
  filing worker at Operations would never see a discovered class. Fixed for gwnext only: `docker-compose.gwnext.yml`
  sets `CONNECTION_HOMES={"mssql":"everyone"}` (the synthetic data is for everyone). The application has the same gap;
  see "for a person to confirm".
- Also from run 1: material's explorer related the same rows its subclasses did (one node, two classes). The brief now
  tells an explorer that its subclasses' members are theirs.
- Run 2 (02:35-02:54 UTC): discovery 36 s, 15 classes (Organization > Customer, Vendor; Person; Purchase Order, Sales
  Order, Work Order; Operation, Work Session under action; Maintenance under event; Equipment, Work Center, Material >
  Raw Material, Finished Part), all at Everyone. 14 explorers done in 2.5 min. **Person looped**: GLM called the mcp
  tool without a tool name (`mcp {action:"tool"}`) 445 times in one turn, never ending. Added a loop guard to the pool
  (the same call with the same arguments 20 times running stops the turn and tells the agent how a call through mcp
  names its tool; after 3 tries the class is marked failed), a way to explore chosen classes again (panel: Again), and a
  fresh agent per try. The third try made 9 people with 9 notes in 42 s.
- **explore_note bug** found in run 2's graph: an agent's parallel note calls counted the same section index, so a
  note was looked up by index and linked to the wrong instance (Equipment: one "Toyota forklift" note on four
  instances; 25 of 53 notes linked to nothing). Fixed: a note is found by its own name. Run 2's filing was stopped
  and the whole run done again from an empty graph (run 3, below).

## Run 3: the proof on gwnext, from an empty graph (02:59-03:26 UTC, then the pass)

Reset as the rehearsal's stage 0 (graph-rag and ArcadeDB, volume removed), profile re-saved, pool 4 with master on.
**No connecting pass opened on the empty graph** (`connect-passes` empty after the reset, and through discovery and
exploration). Then, as admin through the application (`POST /api/graph-worker/discovery` with the bare outline), only:

- **Discovery: 65 s** (02:59:40-03:00:45), one agent, done on its first turn, 12 tables examined. **17 classes**, all
  at Everyone (27 with the six roots and the four position mirrors):

      agent: Company > Customer (dbo_Customer, members in the graph), Vendor (dbo_Vendor, in the graph);
             Person > Employee (dbo_Employee, in the graph)
      commitment: Order > Sales Order, Purchase Order (stay in the source); Job > Operation (stay; stages Open, Active, Complete)
      event > action: Work Session (dbo_Time_Punch), Maintenance (dbo_Maintenance) (stay)
      resource: Equipment (in the graph), Work Center (in the graph), Material > Raw Material, Customer Part (in the graph)

  Abstractions above the tables (Company, Person, Order, Material) with no table of their own; the leaves are still
  close to the tables (the same finding as discovery-6). Nothing under decision: no table holds decisions.
- **Exploration: 17 agents, 03:00:45-03:04:42**, 4 at a time (+1 class re-run). Instances per class: Customer 7,
  Vendor 8, Employee 9 (both Diep Nguyen rows, NGDT inactive and NGUD active), Equipment 4, Work Center 9, Raw
  Material 3, Customer Part 6 (second try, 03:04:58-03:06:28: the first stopped by the loop guard, the same find_rows
  call 20 times); **0** for Company, Person, Material (their members are their subclasses'), Order, Sales Order,
  Purchase Order, Job, Operation, Work Session, Maintenance: each said why (transactional, the outline says leave them
  in the systems). 46 instances in all, at Everyone. Notes: 53 written, but **only 9 linked to their instance**: the
  explore_note lookup bug (found again here; the by-name fix of run 2 did not hold, since a section's name is rewritten
  when it is written). Fixed after the run (`d15fd15`, a token minted per note); see "verified after" below.
- **The 21 notes** (alice's chat agent, on record; 17 approved 03:10:10, 4 changes 03:21:42): 22 filing threads, 21
  done, 1 failed ("overtime pay rate": the thread ended without an account), 0 questions open to alice.
  - **Instances made by workers: 4** (the rehearsal: 21, all under the roots), **all under discovered classes**:
    Traernax Lindqvist and Grazzalt (Employee; new people no source row has), Diep (Employee) and Toyota forklift
    (Equipment). The change notes made none.
  - **Links from filed notes to instances: 26, of which 20 to explored instances** (CNC 2, CNC 3, CNC 5, INSPECT-2,
    Exatron, Toro, BSE, Tomas Reyes, Diep Nguyen, EPP-D98-1-A, EPP-D98-2-B) and 6 to the 4 worker-made ones.
  - **Duplicates: 2.** "Diep" (3 notes) beside the two explored Diep Nguyen rows: the source has two, and the workers
    could not read dbo_Employee to tell them apart (below). "Toyota forklift" beside the explored FL-TOYOTA, whose
    explored note ("Toyota forklift, in the Dock...") was one of the unlinked ones, so a search by those words could
    not reach it. "Lucas" was linked to the class Employee with the words "the unnamed employee Lucas", not to the
    explored Lucas Petit.
  - Note-to-class links 18 (Employee, Work Center, Equipment, Order, Customer, Customer Part, Job, Work Session; the
    position mirrors org and Production floor twice). One filed note linked to an explored note ("floater due date
    moved" names EPP-D98-2-B's note).
  - Changes: "floater due date moved" and "overtime pay rate" changed in place with their history (as in the
    rehearsal); 14 worker relationships, 2 dependencies (Grazzalt covers until Traernax is trained; Tomas authorized
    by Diep Nguyen, the explored row).
  - Filing log: 20 Kept, 15 Held. Most Held questions say the worker **could not read the source at Operations**
    ("read through a connection above your audience"): a filing worker's source read is allowed by the source
    declaration's read home (filing.js `connectionHome`, `sources.js`), which gwnext does not set, so it counts as the
    root; `CONNECTION_HOMES` only places classes. Not changed tonight; see "for a person to confirm".
- **Write data service**: gwnext-dab-write-1 received **no HTTP request** since 02:30 UTC (0 "Request starting");
  the read service took 477 (sources read through graph-rag).
- Spend (the gwsynth key's whole usage, not isolated): 139.2451 USD at the start of the night, 140.9791 after run 3's
  exploration, 142.0979 after the 21 notes were filed.
- **The connecting pass (the small fix)**: the first pass opened only at 03:30:05, once filing had been quiet 5
  minutes, with `since` empty: **21 notes visited, 11 connections added**, finished 03:31:12. **No second pass** over
  the same notes (the rehearsal's repeat); none opened afterwards with nothing new. Two of the 11 connect a note to an
  explored instance (first floaters shipped -> EPP-D98-2-B; inspect-2 down -> EPP-D98-1-A); the rest match the
  rehearsal's sound ones (forklift near miss -- tire leak "possibly the same machine", bse certs -- toro rush confirmed,
  cnc 2 bearing -- scrap rate, ...). Spend at the end: 142.1571 USD (+2.91 over the whole night, three runs).
- **Verified after** (03:34): graph-rag restarted on `d15fd15`, Equipment and Work Center explored again with the
  panel's "Again": the explorers kept the existing instances (Equipment 5 counting the worker's Toyota forklift, Work
  Center 10) and wrote 1 new note, linked to its instance (1 of 1). A thin check: a fresh run would show it better.

## How an admin uses it

Graph worker panel (admin's workspace) > "Discovery and exploration": write the rough outline (or leave it empty),
Start discovery. The panel shows the run, its status and the class count; when discovery is done, exploration starts
by itself (one agent per class, as many at once as "threads at once" allows) and the table shows each class's status,
instances and notes; "Explore classes" starts exploration alone for the latest run, "Again" re-runs one class. "The
class tree" opens the tree as an indented list. Agents appear in the rail ("graph · discovery · xxxx",
"explore · <class> · xxxx").

## What failed or is unfinished

- explore_note linked notes wrongly in runs 2 and 3 (fixed in `d15fd15`, only thinly verified live). On gwnext now, 44
  of run 3's explored notes are not linked to their instance.
- GLM loops: two of 33 exploration agents over the night repeated one call until the loop guard stopped them (the
  guard and "Again" got them through). A discovery or exploration turn has no time limit by design; the only stop is
  the loop guard, so a model that stalls quietly (no calls) waits until the day-long backstop.
- An app restart during discovery or exploration leaves that run "running" in graph-rag; "Again" or a new run picks it
  up. Not handled automatically.
- Filing workers at Operations still cannot read the synthetic SQL (source declaration's read home, not set on
  gwnext); this caused most of the 15 Held pieces and the "Diep" duplicate.
- New on-record chat agents on gwnext tonight got no record block in their context (two tried, 03:04 and 03:07; the
  run-2 agent did), so the notes went through the run-2 chat agent "alice dc notes". Not investigated; not this
  build's code.
- Who sees what (bob's side) was not checked.

## Defaults a person should confirm

1. Explored instances and notes sit at their class's home (the coordinator's default, not the user's).
2. A class's home from its tables needs `CONNECTION_HOMES`; set on gwnext only (`{"mssql":"everyone"}`). The
   application has none: there every discovered class from a table would sit at the root (admins only).
3. Every class but the roots, decision/action and the position mirrors gets an exploration agent, including classes
   whose members discovery said stay in the source (each agent decides; most make none quickly).
4. Exploration notes are not records: no filing worker files them and the connecting pass does not visit them.
5. The tree agent cannot relate instances (exploration does), and an explorer can relate only to its own class.
6. Loop guard: the same call with the same arguments 20 times running stops the turn; after 3 nudges the class is
   failed. A model outage waits 30 s before "carry on". No token cap; a day as the turn's backstop.
7. Discovery and exploration agents count against the pool's size like filing threads.
8. Outline at most 8000 characters.
