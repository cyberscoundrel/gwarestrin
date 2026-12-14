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

## Plan (coordinator's call unless marked)

1. Discovery agent may give a class a home where the outline says who sees a branch (`create_class` gets `home`).
2. Unsaid classes: today's rule (evidence, made no wider than any parent).
3. Lower than a parent: refused.
4. An admin's home change: the existing `home` correction, with instances and explored notes following through the
   re-homing loop.
5. Explored notes through the check, with a switch back.

## Progress

(updated as the work goes)
