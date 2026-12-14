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

## gwnext run

(in progress)
