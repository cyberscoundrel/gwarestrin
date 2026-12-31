# December build: who sees what, by class (status)

Branch `claude/dec-app`, started 2026-12-14 (UTC). Test stack gwnext only; nothing deployed.

**Whose call this is.** Everything below marked "coordinator's call" is the coordinator's design for this round, not
a ruling of the user's. Defaults marked "builder's default" are mine (the builder's), made where the brief left a gap.
The user's words that bind it (verbatim): "What do you mean per table homes, I thought we were not naively hoisting
tables" (so nothing is set on a table; who sees what attaches to a class and follows the class tree); classes copied
from tables are "abstractions that are only meaningful to the erp software it comes from"; on where a class's home
comes from: "Yea you just make the call for now but in the future this should be decided by hand with an agent".

## How homes are assigned and moved today (read from the code at b30a8d6, before any change)

- **A class's home** (classes.js `createClass`, `settleHomes`, `ownHome`; model/classes.js `homeFromEvidence`,
  `treeHomes`, `classHome`). Never chosen by a model: the class tool's description says "You don't choose its home".
  Its own home is, in order: a person's pinned `home` correction (`POST /api/classes/:name/corrections {kind:"home"}`,
  `pinned()`); for a class the analysis made (`_home_from = 'parents'`) everyone; else `homeFromEvidence`: each table,
  column or row cited is one group at its connection's home (`CONNECTION_HOMES`, discovery.js `connectionHome`; a
  connection with no home counts as the root), all notes together one group at the strictest of their homes, and the
  class takes the widest group. The stored home is then the strictest of its own home and every parent's (`treeHomes`,
  parents first). Seeded classes (four roots, decision, action) and position mirrors are at everyone and never move.
  So in practice every discovered class gets its connection's home: with `CONNECTION_HOMES={"mssql":"everyone"}`
  everything is at Everyone, without it everything is at the root.
- **Moving a class's home**: `settleHomes()` recomputes every class, parents first, and stores the changed ones; it runs
  after `updateClass`, `correctClass` and the analysis' changes. A person's `home` correction already exists and pins a
  class's own home; its subclasses follow through `treeHomes` (strictest wins), but **nothing else follows**: the class's
  instances and the notes about them keep their `_home`. A home correction lower than a parent is silently clamped.
  The route returns `homes_moved` (the class moves only).
- **The re-homing loop** (tightening.js `settleTightening`, run by server.js every 10 s and on every policy save) is
  driven by the *authority map* (the org policy's class map, `policy.authorityMap.classes[key].authority`), not by a
  class's `_home`: each change of the map is a `PolicyChange` row, pending until done (restart-safe); a tightened entry
  raises every section ABOUT an instance of that class (its own instances only, not subclasses') to the stricter of
  where it is and the map's position (`raise`: the instances it is about are seen from the new home, `thingLeaves` drops
  homes no other section holds, the document's title follows). Loosening moves nothing. A section a person placed after
  the change keeps its place.
- **Explored instances** (routes-classes.js `relate_instance` for an explorer: `relateInstance(..., { home: c.home })`):
  at the class's home, floored by what the explorer read (`writeFloor`), never checked.
- **Explored notes** (exploration.js `exploreNote`): written through `upsertEntities` with
  `decided: [{ home: cls.home, graded: true }]`, so `write.js:83` never calls `placeEntities`: no audience check.
- **The check** (floor.js `placeEntities`, check.js): restrict-only; a section starts at its origin and the decision
  model may raise it. **Nothing at Everyone or at the root is checked** ("nothing above it to restrict to"), and
  `checkRequest` cannot describe Everyone (it is not a position). So even without the `decided` bypass, an explored note
  of a class at Everyone would not be checked.
- **Source reads by a filing worker** (filing.js `assertTableReadable`, `readerOf`): its audience (its record's home)
  must see the connection's read home (the source declaration's `read.home`, `DAB_READ_HOME`) and the home of every
  class whose `record_table` is that table. So a class above the audience closes its table to that audience's workers.
  This is a property of the class (its home), not of the table: nothing to add on tables.
- **Instances' visibility** (instances.js `seesNode`): an instance is seen from its `_home` and every home in `_homes`
  (a home is added whenever a section at that home is about it: "visible wherever a section about it is").

What exists that this work reuses: the `home` correction and `settleHomes` (class and subclasses), the re-homing loop and
its `raise` (instances seen from, homes left, titles following, restart-safe pending rows), `placeEntities` and the
check, `assertTableReadable` unchanged.

## What was built (commits 6563cf7 graph-rag, b5713eb app)

The coordinator's call throughout, not a ruling; "builder's default" marks a gap I filled.

1. **A class's home from the outline** (graph-rag `routes-classes.js`, `classes.js`, `model/classes.js`, `discovery.js`).
   `create_class` and `update_class` take an optional `home` **only for the discovery agent** (token phase `tree`); the
   filing orchestrator, the analyst and the explorers keep "You don't choose its home" (builder's default: the brief
   said the discovery agent sets it). The tool's description lists the homes in words (Everyone; each position with
   its parent; the root as "top of the organization (admins only)"); `homeNamed` takes a position's name (any case),
   its id, Everyone or the root's shown name. The tree brief, when there is an outline, adds one sentence: give a
   class the home the outline names where it says who may see something, else leave home out. The class stores
   `_home_from = 'outline'`, `_home_own = <id>`; `ownHome` reads it below a person's correction and above evidence.
2. **Nothing said**: today's rule unchanged (evidence, made no wider than any parent), so under a restricted parent a
   class sits with its parent, and a top-level class gets its connection's home. An outline that says nothing gives
   the old homes (checked on gwnext, below).
3. **Higher than the parent: taken. Lower or beside: refused** with the parent named (builder's default, as the
   coordinator proposed), for the agent's home and for a person's home correction alike (before, a person's
   correction lower than a parent was clamped silently).
4. **An admin changes one class's home**: the existing `POST /api/classes/:name/corrections {kind:"home"}` (a
   position's name or id now accepted). `settleHomes` (used by every class move: corrections, the discovery agent's
   update, the analysis) now records a `ClassHomeChange` row, pending, and the existing re-homing loop
   (`tightening.js settleTightening`, every 10 s and at once) works it through after the class-map changes, with the
   same `raise` (instances seen from, homes left, document titles following):
   - up (stricter): every instance of each moved class goes to the stricter of where it is and the new home; its
     explored notes likewise; one already higher stays; a note a person placed since stays. Instances keep being seen
     from the homes of sections about them (filed notes are not the class's to move).
   - down (wider): an instance exactly at the old home goes with the class; **explored notes stay where they are**
     (builder's default: they were checked, or left unchecked at the root, from where they are; widening them would
     show unchecked text to more people). Counted as `notes_left`.
   - subclasses follow through `treeHomes` (strictest wins); one with its own higher home stays.
   - App: `POST /api/graph-worker/classes/:name/home {home, reason?}` (packages/server/src/http/knowledge.ts) passes a
     person's home correction with the workspace's own token; graph-rag lets only a person at the root make it. The
     class tree in GraphWorkerPanel.svelte shows "seen by ..." per class (and "from the outline" / "set by a person"),
     a home select and Set for every class but the roots, decision/action and position mirrors, and the last five
     home moves with what followed. `/api/classes/tree` gives `key`, `home_id`, `home_set_by`, `fixed`, `homes`,
     `home_changes`.
5. **Explored notes through the check** (`exploration.js`, `write.js`, `floor.js`, `check.js`). An explored note is
   written without `decided`, so `placeEntities` checks it from its class's home and may only raise it. Since the
   check skipped Everyone (and most classes sit at Everyone), it now checks from Everyone too, **for explored notes
   only** (`placeEntities(..., { everyone: true })`; every other write at Everyone stays unchecked as before): the
   choices are Everyone (P1) then every position; a sure "none" stays at Everyone; a sure category with a sure
   position goes there; **unsure goes to the root** (builder's default: no one position is above Everyone on every
   branch) and is flagged for a person (a rehome proposal back to Everyone); no answer is admin-only until checked
   and rechecked later (`regradeTick` now accepts Everyone as an origin). The document title settles after the note.
   **Switch**: `EXPLORED_NOTES_CHECK=off` on graph-rag gives the old behaviour (class's home, unchecked). Explored
   instances stay at their class's home, unchecked, and now exactly there: `relateInstance(..., { exact: true })` for an
   explorer, so the explorer's own reads (its list of the tree names every class's home) no longer floor them
   (builder's default; with a class at the root that floor would have put every explored instance at the root).
6. **Nothing on tables.** No per-table or per-column setting was added. `assertTableReadable` is unchanged: a class
   above a filing worker's audience closes that class's record table to it (a property of the class's home).

Tests: graph-rag 425 pass (419 + 6 in `test/class-homes.test.js`), 0 fail, 23 skipped (18 + 5 DB tests); the 5 DB
tests in `test/class-homes.db.test.js` pass on a throwaway ArcadeDB (`CONNECTION_HOMES='{"mssql":"everyone"}'
test/connections-db.sh test/class-homes.db.test.js`); analysis.db (5) and connections.db (13) still pass, each run
alone. Server: tsc clean, 208 pass (206 + 2 in `test/class-home-route.test.ts`). Web: svelte-check 0 errors, 5 pass.

## gwnext run (2026-12-14 18:44-19:05 UTC), synthetic data, GLM 5.3 Flash only

Images rebuilt from this branch (graph-rag, app); graph emptied before each arm (`.gwnext/dc-homes.sh off|on`, logs
`.gwnext/logs/homes-*`, report `.gwnext/homes-report.mjs`, `.gwnext/links.mjs`). Positions: org (root) > Operations >
Production floor; org > Sales. alice holds Operations, so the only home above her is the root.

**Off arm** (the earlier bare outline, nothing about who sees what): discovery 61 s, 14 classes made, all 24 at
Everyone, none from the outline (`_home_from` null on all). Same homes as the earlier runs.

**On arm**: the bare outline plus two lines: "People: only the top of the organization (admins) may see our people and
anything about them." and "Pay: anything about pay (wages, pay rates, overtime pay) only the top of the organization
(admins) may see." (`.gwnext/outline-homes.md`).
- Discovery 63 s, 14 classes. **Employee at the root, from the outline** (`_home_from = outline`); every other class at
  Everyone. The agent made no Person class and no pay class (pay is a column of the employee table, not a class), so
  "people" landed on Employee only.
- Exploration: 47 instances (Customer 7, Employee 9 at the root, Equipment 4, Finished Part 6, Raw Material 3, Vendor 8,
  Work Center 10), 49 notes. Equipment's explorer was stopped by the loop guard (the same find_rows 20 times) and run
  again by hand (4 instances, 4 notes).
- **The check on explored notes**: 40 checked from Everyone, 9 Employee notes at the root unchecked (nothing above).
  **6 moved higher, all Vendor notes, Everyone -> root, all "unsure"** (category "none" or "budgets and company
  finances" at 0.25-0.50; texts are vendor supply lines and payment terms). 34 stayed at Everyone: Customer 9 ("customer
  financials, but its writer's position may see it": credit limits), Finished Part 6 ("pricing and margins, but ..."
  : a unit price), Work Center 10, Raw Material 3, Equipment 4, Vendor 2 ("no restricted category").
- **The review path for those 6 is broken** (found, not fixed): only 2 got a rehome proposal back to Everyone, and both
  failed when approved ("no longer exists": `settleDocument` rebuilds an explored note's name without its mint suffix,
  and `applyRehome` matches by name). The other 4 got none (not traced; likely the same renaming racing the lookup in
  `upsertEntities`). Also: the driver's `approve.mjs first` approves every pending entry, these included.
- **What alice sees vs admin** (computed from homes, before the move test): classes 23 of 24 (Employee hidden);
  instances 43 of 55 (all 9 Employee and the worker-made ones at the root hidden); explored notes 34 of 49; filed notes
  18 of 21 by home (3 raised to the root by the check: "Staffing for second shift", "tomas first week", "diep pay rate";
  she still sees those as their writer).
- **Filing at Operations** (21 notes, 22 threads, 23 Kept, 12 Held, 12 open questions to alice): Operations workers'
  briefs said "1 more class above your audience"; **no worker read was refused** and none tried the employee table.
  **They linked nothing about people to the explored employees** (which they cannot see). Instead they made people
  instances under the root class `agent` at Operations: "Diep" (from three notes), "Dieter Diep" (a wrong name from the
  CNC 2 note) and "Lucas", beside the explored employee rows. The overtime notes linked to the class `org` (the root
  position mirror) and to Time Punch. The 3 root-homed notes' workers (audience root) read the employee table (the
  read service logged employee reads, pay column included, at 18:52), linked to the explored Tomas Reyes and Diep Nguyen
  and made Employee instances Grazzalt, Traernax Lindqvist and a second "Diep Nguyen (NGUD)" at the root.
  Held reasons: which row (forklift, inspect work center, floater job), whether the source should change, a PO number,
  and "No source I can see holds pay rates" for the overtime rate.
- **Pay figures shown to alice**: none from the employee table; no Held question carries a figure. Two of her six
  answers quote pay rates from her own notes ($21.50/h from "diep pay rate", $23.75/h from "Staffing for second shift"),
  both at the root after the check, seen by her as their writer. Answers also quote customer credit limits and a unit
  price from explored notes the check left at Everyone.
- **An admin moves one class's home** (through the app, `POST :3200/api/graph-worker/classes/Customer/home {home:"Sales"}`):
  1 class moved; in 0.2 s the re-homing loop moved **7 instances and 9 explored notes** to Sales (0 already higher).
  alice: Customer class hidden, 3 of 7 customers still visible (Exatron, Toro, BSE: her notes are about them), explored
  notes 34 -> 25. The same call as alice: 403. Back to Everyone: 7 instances followed, **9 explored notes left at
  Sales** (builder's default); they are still there on gwnext.
- Cost (the gwsynth key's whole usage): 145.4134 before the off arm, 145.4434 before the on arm, 145.8017 after the
  questions, 145.8050 at the end: **about +0.36 USD for the on arm, +0.39 in all**.

## Not verified

- bob's side (not acted as bob); alice's view of classes and instances is computed from homes, plus her six answers.
- The check from Everyone was never sure-and-restricting here (every raise was "unsure"); the sure-category path is
  unit-tested only. No answer from the check (admin-only, recheck from Everyone) is DB-tested, not seen live.
- The panel control was type-checked and its route tested, not clicked in a browser.
- Moves made by the class analysis now also make instances and explored notes follow (settleHomes is shared); not run
  live.
- Why 4 of the 6 unsure explored notes got no proposal.
