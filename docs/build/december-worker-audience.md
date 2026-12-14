# December build: filing workers read as the top of the organization (status)

Branch `claude/dec-app`, 2026-12-14 (UTC). Test stack gwnext only; nothing deployed.

**Whose call this is.** The user's ruling (verbatim): "Linking workers should run admin for full link". Their reason:
"the whole idea of the graph structure is that data is supposed to be as connected as possible with anything relevant
so that when an agent does retrieval it gets loads of relevant information". It replaces the November rule that a
worker sees only its writer's audience (R7, R11). Everything marked **coordinator's default** below is the
coordinator's choice for a gap the user did not speak to; **builder's default** marks one I (the builder) chose.

## What the code did before (read at 206402e)

- A filing worker's audience was its job's home (`jobContext().home`, the note's home), used for every read and every
  write: `audienceSees` (classes, instances by name or id, `resolve_name`), `assertTableReadable` (a table is open to
  the worker only when its audience sees the connection's read home and the home of every class recording the table),
  `readSourceRow`/`findRows`/`searchRows`/`describe*` with `audience: ctx.home`, `workerScope` (relateInstance's
  scope), the orchestrator's `use_class` answer (a class the worker's home sees). Same in connections.js `workerJob`
  (the worker's open_node, search_notes, relate, add_class), in floor.js `entryAudience` (server.js `readScope`: the
  worker's search_graph, open_node, list_classes, read_dependencies), and in worker-pool.js `composeFilingBrief`
  (brief scoped to the note's home: classes, instances, links, sources).
- The app side does not choose the audience: a worker token (graph-token.ts) carries the admin workspace's positions
  and the role `worker` with its job and entry; graph-rag narrows it to the entry's audience. graph-pool.ts mints it.
  Nothing changed there.
- **Linking widened visibility.** filing.js `relate` (create_instance, relate_section, state_dependency) added the
  note's home to the instance's `_homes` every time ("an instance is visible wherever a section about it is"). With
  the November rule that never showed anything new (a worker could only reach what its home already saw); with the top
  it would have shown a hidden employee to Operations just by linking alice's note to it. (instances.js
  `instanceSeenFrom`, used elsewhere, already refuses to widen from where the instance can't be seen.)
- **The connecting pass** (server.js `registerPassTools`, connections.js `passConnect`) already reads as the root
  (`{ homes: null, root: true }`) and adds RELATES_TO edges homed at the strictest of its ends and the notes it rests
  on; it never touches `_homes`.
- **Held questions** go to the writer as the worker words them (`hold_piece` -> WorkerQuestion). No code checks their
  text; the November rule kept hidden values out by keeping the worker from reading them.

## What changed (commit bed4f84 and after)

- `graph-rag/src/worker-audience.js` (new): the one place. `workerReader(home, positions)` is the root by default
  (the user's ruling) and `home` with **`WORKER_AUDIENCE=writer`** (the switch back to the November rule), read at each
  call. `linksWiden()` is the link switch (`LINKS_WIDEN=on`).
- `filing.js`: `audienceOf(env, ctx)` = `workerReader(ctx.home)`; `audienceSees`, `assertTableReadable`, `workerRead`,
  `workerScope`, `resolveName`'s source read, `readerOf` (find_rows, describe_source) and the orchestrator's
  `use_class` check use it. **`ctx.home` stays the note's home** for every filing-log entry, every request, every new
  instance's home (`relateInstance(..., { home: ctx.home })`) and the write floor.
- `filing.js relate`: **coordinator's default, a link does not widen who sees the linked thing.** The ABOUT edge is
  always made; the note's home is added to the instance's `_homes` only when the instance is already seen from it (a
  no-op for visibility), or the worker just made it from the note's own words, or from a row of a table the writer may
  read (`writerMayRead`: the same table rule, asked as the note's home). An existing instance by id, or a node for a
  row the writer can't read, is not widened. `LINKS_WIDEN=on` gives the old behaviour.
- `connections.js`: the worker's scope (`workerJob`) reads as `workerReader`. The pass: unchanged at the top; **with
  `WORKER_AUDIENCE=writer` it follows the November rule** (coordinator's default): a connection is refused unless both
  ends are seen from the home of every note it rests on.
- `floor.js entryAudience`: a filing worker (its entry is a section or document) reads the graph as the top; tasks and
  discovery parts keep their own audience.
- `worker-pool.js composeFilingBrief` and `pool.js taskBrief`: the brief is scoped to the reader; it carries `writer`
  (the note's home) when the two differ, marks every class the writer can't see "above the writer", and says (the
  coordinator's default, the question rule) "Word every question you hold for the writer ... from the note and from what
  people at <home> see: never a figure, a name or a row you found only in what is above them".
- App `packages/server/src/agents/instructions/worker.ts`, `graph-roles.ts`: no longer say "you see what people at
  that position see"; the brief says what the worker reads as; step 8 carries the question rule.
- `docker-compose.yml`: `WORKER_AUDIENCE` and `LINKS_WIDEN` passed to graph-rag (empty = the defaults).
- **New instances a worker makes** (coordinator's default): homed as before, at the note's home floored by what the
  worker read (instances.js `writeFloor`, R11.13 unchanged), and seen from the note's home when made from the note's
  words or a row the writer may read.

## The cheap code-side guard for questions (proposed, not built)

A worker's question text could be checked against what it read above the writer: record the values of rows it read
from tables the writer can't read (`writerMayRead` false) during the job, and refuse a `hold_piece` question that
contains one (a number, or a name column's value), telling the worker to word it from the note. About 30 lines in
filing.js (`workerRead`/`findText` record, `holdPiece` checks); no new setting. Not built: the brief asked only for a
proposal.

## Tests

graph-rag: 430 pass (425 + 5 new in `test/filing.test.js`), 0 fail, 23 skipped. The 10 tests of the November rule
(audience refusals, brief scoping, BriefLog) now run under `WORKER_AUDIENCE=writer`, unchanged otherwise. New: the
switch; a floor worker reading an org table, linking an org instance, its entries and new nodes still at the floor; a
link not widening (and `LINKS_WIDEN=on` widening); the brief as the top (writer named, classes above marked, the
question rule); the orchestrator's class answer under both modes. Server: tsc clean, 210 pass (208 + 2 in
`test/worker-instructions.test.ts`). Web: svelte-check 0 errors, 5 pass. Not unit-tested: `entryAudience` and the
pass's writer-mode check (both read the live position map; covered by the gwnext run for the default only).

## gwnext run

Running (`.gwnext/wa-run.sh`, logs `.gwnext/logs/wa-*`).
