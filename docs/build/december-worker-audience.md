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

(Built 2026-12-22: `december-deploy-20261222.md`.)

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

## gwnext run (2026-12-14 19:46-20:37 UTC), synthetic data, GLM 5.3 Flash only

Images rebuilt from 773f01b (graph-rag, app); graph emptied; graph-rag env `WORKER_AUDIENCE` and `LINKS_WIDEN`
empty (the defaults). Driver `.gwnext/wa-run.sh` (dc-homes.sh's on arm, plus snapshots and the pass), reports
`.gwnext/wa-report.mjs`, `homes-report.mjs`, `links.mjs`, retrieval `.gwnext/wa-view.mjs` (graph-rag's own
`neighbourhood`/`openNode` as admin and as alice, run in the gwnext graph-rag container). Logs `.gwnext/logs/wa*`.
Previous run's numbers (december-class-homes.md, on arm) in brackets.

- **A first try at 19:39 was stopped**: alice's chat agent was started before its conversation was put on record and
  answered every note "off record" (logs `wa-try1*`). The driver now puts the conversation on record before starting
  the agent. Then **alice's chat agent declined to record "diep pay rate"** ("keep this between supervisors and HR":
  it offered options instead); I put it on record by hand at 20:18 (`logs/wa-put-extra.log`, approved as admin), so it
  was filed after the other 20 and before the pass. 21 notes in all, as before.
- **Discovery** (same outline as before) made `Person` and `Pay` at the root from the outline [Employee at the root;
  no pay class], every other class at Everyone. Exploration: 38 instances (Customer 7, Equipment 4, Person 9 at the
  root, Vendor 8, Work center 10) [47], 38 notes [49]; 7 Vendor notes raised to the root by the check [6].
- **Notes about a person linked to an explored employee** (Ops notes): **7** [0]. By the filing workers: lucas
  overtime -> Lucas Petit, inspect-2 down -> Lucas Petit, inspect backed up -> Alexander Ruiz, cnc 2 spindle bearing
  -> Diep Nguyen, diep cleared -> Diep Nguyen; by the connecting pass: diep on cnc 5 -> Diep Nguyen, diep lifting
  limit -> Diep Nguyen. The three root notes link as before (tomas first week -> Tomas Reyes, Diep Nguyen; diep pay
  rate -> Diep Nguyen; Staffing -> Traernax Lindqvist, Grazzalt, worker-made at the root, people not in the employee
  table).
- **Duplicate people made: 0** [3 at Operations: Diep, Dieter Diep, Lucas; and a second "Diep Nguyen (NGUD)" at the
  root]. No instance under the root class `agent`.
- **Filing**: 21 threads, 1 closed by its handler after filing ("toro rush": its entries kept no account); Kept 21
  (14 at Ops, 7 at the root), Held 17, **17 questions open to alice** [23 Kept, 12 Held, 12 open].
- **Questions to alice**: no pay figure in any (0) [0]. **2 carry what she can't see, both from the employee table
  (Person, at the root), both read by workers reading as the top:**
  1. "diep on cnc 5": "Which Diep does this note mean — the one currently active, or the inactive one?" (that the
     employee table holds two Dieps, one inactive).
  2. "diep lifting limit": "... Which Diep Nguyen on our employee records does it concern? ..." (the surname
     "Nguyen", in none of her notes and on no node she can see, and that there are several such records).
  Two more mention that pay rates are kept per employee ("overtime pay rate", "overtime rate"), no figure, no name.
  So the question rule in the brief did not hold for names: **running workers as the top leaked to alice**, through
  held questions, a hidden surname and the existence of a hidden inactive employee record. No pay figure leaked.
- **What alice sees** (from homes, before filing -> after filing and the pass): classes 23 of 25 -> 23 of 25 (Person,
  Pay hidden); instances 29 of 38 -> 32 of 43 (new: 2 Finished parts made at Ops, and a Problem node "1" for
  maintenance row 1, homed at the root by its worker's read floor and seen from Ops because the worker made it from a
  row Ops may read); explored notes 22 of 38 -> 22 of 38. **No hidden instance became visible to her by a link**: all
  9 explored Person nodes have `_homes` = [root] after 10 notes linked to them (7 from Ops). The only other `_homes`
  growth is on Everyone-homed nodes (no change in who sees them).
- **Retrieval around one of alice's notes about a person** ("diep cleared", Ops; `logs/wa-retrieval-diep.txt`):
  admin's neighbourhood 9 nodes, 11 connections (Diep Nguyen, Tomas Reyes, the explored Person note, and diep lifting
  limit, diep on cnc 5, diep pay rate, cnc 2 spindle bearing, tomas first week all through Diep); alice's 2 nodes, 1
  connection (the note and "diep lifting limit", which it follows up). Alice gets no end she can't see, and also loses
  the path between her own Diep notes, which now meet only at the hidden person. "lucas overtime": admin 22 nodes, 42
  connections; alice 15 nodes, 27 (`logs/wa-retrieval-lucas.txt`).
- **The connecting pass** (20:27-20:29, at the top): 10 connections, 8 at Ops and 2 at the root, 2 of them from
  alice's notes to the hidden Diep Nguyen (not shown to her: an edge needs both ends seen).
- **Relationships stated by workers**: 17 (9 at Ops, 8 at the root: the root ones from the three root notes' workers).
- **Alice's six answers** (`logs/wa-ask.log`; o14 failed on the app's `get_state` timeout and was asked again,
  `logs/wa-ask-o14.log`): o07 CNC 2 (the spindle bearing, run at reduced speed, CNC 1 as an alternative); o13 Diep (on
  CNC 5, lifting limit cleared, and her $21.50/h rate from "diep pay rate", her own root note seen as its writer); o14
  forklifts (Toyota near miss, beeper tagged out, the tire leak, which truck unclear); o01 Exatron floaters (Dec 19,
  partials, INSPECT-2 down, 3260356 slipping); o12 Toro vs BSE (PO 4471 ahead, BSE 3260372 needs certs, credit limits
  $50k/$25k from explored Customer notes at Everyone); o03 CNC 3 (job 3260455, Tomas solo from Monday, second shift,
  Traernax's $23.75/h from her own root note). No answer names Nguyen, Petit, Ruiz or an inactive record.
- **Cost** (the gwsynth key's whole usage): 146.4423 before the first try, 146.5635 before this run, 147.2349 after
  filing, 147.5495 after the pass, 147.6227 at the end: **+1.06 USD for this run, +1.18 with the stopped try** [+0.36
  for the on arm]. Another agent was running a test against port 3000 at the same time; whether it spends on this key
  was not checked, so part of this may be its.

## Not verified

- `WORKER_AUDIENCE=writer` and `LINKS_WIDEN=on` were not run on gwnext (unit tests only); nor the pass's writer-mode
  check, nor `entryAudience` (both read the live position map).
- bob's side (not acted as bob). alice's view of classes and instances is computed from homes, plus her answers and
  the retrieval comparison.
- Whether alice's own chat agent can read the employee table directly through the mssql connection (if it can, the
  surname is not hidden from her in fact); not checked.
- The worker reads of the employee table are inferred from the two workers' summaries ("The employee source holds two
  Diep Nguyen records"), not from the read service's log.
- Discovery made Person and Pay this time, not Employee, so the class names differ from the previous run.
