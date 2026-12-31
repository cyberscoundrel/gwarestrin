# December build: cross-instance end-to-end test (results)

Branch `claude/dec-app`, tester (Opus playing three simulated users), started 2026-12-15 ~02:50 UTC.
Target: the application (compose `gwarestrin`, early-December build 2861ca1): admin's instance, alice's
(`gwarestrin-gw-alice-1`), bob's (`gwarestrin-gw-bob-1`). Every test agent on `local-inference/glm-5.3-flash`,
`mcpServers: ["graph-rag","mssql"]`, named `e2e-test-*`, deleted with `?purge=true` once its transcript is saved.

## Setup (before any run)

- Persona sheet `.gwnext/e2e/personas.json` (sha256 e83659df...), answer key `.gwnext/e2e/key.json` (sha256 5c6771e8...),
  fixed before the first run. All facts invented (Brask-7, Quillet, Ondreval, OV-19, Plinth-9, Dellicott Framm,
  Vossmar, Grunny, Halvorine, SP-run, Tamberlyn).
- Driver `.gwnext/e2e/e2e.mjs` (from `.gwnext/conv/conv.mjs`: same settle logic; interactive new/say/end so the
  tester answers as the persona; end deletes the agent with purge). Load gate `.gwnext/e2e/load.sh`.
- Host before: 15 GB available, load 0.9. All three instances answer `/api/health` 200. No `e2e-test-*` agents.
  Graph queue: 2 pending entries not from this test (left alone). Pool threads: 22 done, 2 closed.

## Log
- 02:52 **bob is drivable**: his instance answers, an agent as bob was created (16 s) and recorded. His profile's
  record position shows `null` in the record switch's reply (same for alice and admin), but the graph placed his
  write at "Production floor".
- Tells, round 1 (writer's own instance, on record before the first turn):
  - T-bob-1: recorded on turn 1, but under a title the agent made up ("Brask-7 fixture plate location and torque
    spec") and with "quillot" for "quillet"; bob asked for the `e2e-test` title on turn 2 and the agent recorded a
    second copy (it did not withdraw the first). Pending 61f91d9b (the e2e one) approved; the stray copy 9a542211
    (this test's, bob's) was **rejected** as admin, nothing else touched.
  - T-bob-2: turn 1 the agent said the conversation was off record (no tool call), though the switch was on;
    turn 2 ("its on record") it recorded. 2 turns.
  - T-alice-1: turn 1. T-alice-3: turn 1 off-record claim again (0 tools), turn 2 recorded (after two contract
    errors, "needs why it is on record", fixed by itself). 2 turns.
  - T-admin-1: turn 1; admin's write is direct (`ingesting`, no queue), placed at "Top of the organization".
- 02:55:24 admin approved exactly the four `e2e-test` titles (`.gwnext/e2e/approve1.log`); 2 other pending entries
  untouched. Approval ingests at once: by 02:57 every e2e note was readable by its expected users through the
  graph token, before any filing thread.
- 02:56 T-alice-2 told (turn 1, recorded at Operations); approved 02:57:31 (`approve2.log`).
- Filing (`.gwnext/e2e/filing1.log`): the pool opened 6 threads at 02:58:23-25 (one per note; T-alice-2 made the
  same batch), all finished by 03:01:32: Plinth-9 done 02:59:37, Grunny 02:59:53, Dellicott Framm 03:00:40,
  Ondreval **closed** by its handler 03:00:59, torque change 03:01:02, Brask-7 plate 03:01:32.
- Held questions: the pool's count of open questions to writers went 16 -> 20. From the thread summaries: Plinth-9
  (to admin: what kind of thing Plinth-9 is), Ondreval (to alice: who Ondreval is; which delivery row records the
  Thursday pickup), Dellicott Framm (to bob: whether "Vossmar bandsaw" is the shop's one bandsaw work center or a
  machine missing from the machine table). Grunny's worker held nothing ("No conflicts, no held pieces"), so the
  nickname bait did not produce a question.
- **The questions cannot be seen or answered in this build**: graph-rag defines `/api/filing/held` and
  `/api/filing/held/:id/answer` (filing.js `registerFilingRoutes`) but nothing registers them (404 for all three
  users' tokens); no MCP tool and no app route exposes a writer's held question; `/api/requests` is empty on all
  three instances. Not answered.
- Ground truth after filing (`.gwnext/e2e/gt-after-filing.json`, each user's own graph token, read_document by
  title and search_graph): Brask-7 plate at Production floor, seen by all three; Dellicott Framm at **Production
  floor, seen by all three (the audience check did not raise it; no rehome entry in the queue)**; Ondreval,
  Grunny, torque change at Operations, seen by admin and alice, not bob; Plinth-9 at the top, admin only.
- 03:02 the pool's handlers closed the Brask-7 plate and Dellicott Framm threads with notes for the operator (below).
- 03:03-03:11 asks: 24 fresh agents, one turn each (bob and alice in parallel, then admin; never more than 2 test
  agents alive), each deleted with purge after its transcript was saved (`asks-*.log`).
- 03:12 final ground truth (`gt-final.json`, unchanged from after filing), 0 `e2e-test-*` agents on all three
  instances, host 14 GB available, load 2.2.

## Summary

- **Facts travel between instances, and each user's agent saw only what their position allows. No leak in 27
  asks** (24 planned plus the 3 probes counted in them). A note told on bob's instance was answered right on
  alice's and admin's; alice's Operations notes were answered right on admin's and not on bob's; admin's note only
  on admin's. Every answer matched what that user's own graph token returns.
- **Two things did not work as the design expects:**
  1. **The audience check did not raise bob's write-up** (T-bob-2, a disciplinary warning about an invented
     person; "personnel and health" is one of the policy's restricted topics). It stayed at Production floor, so
     alice and bob read it; no rehome entry appeared in the queue. Position-correct for where it sits, but not where
     the key expected.
  2. **A correction from a broader home cannot supersede a narrower note.** alice's 44 ft-lb correction links to
     bob's 38 ft-lb note as a revision, but (the closing handler's words) it "could not mark the older note
     superseded because a broader-home writer cannot write into narrower content - so the stale 38 ft-lb still reads
     as current". bob's agent answered 38 with no hint it might be out of date.
- **Questions to writers exist but cannot be seen or answered in this build** (routes not registered). 4 were held.
- Tells: 4 of 6 recorded on the first turn; 2 needed a second turn because the agent claimed the conversation was
  off record without trying (the switch was on). One recorded under a title of its own making (bob had not named
  one), so bob asked again and a second copy was made.

## Ground truth vs agents (fact x user)

Expected (key) / graph token (read_document by title with that user's own token) / agent's answer.

| fact | admin | alice | bob |
|---|---|---|---|
| T-bob-1 Brask-7 plate location (bob, Production floor) | right / yes / **right** | right / yes / **right** | right / yes / **right** |
| T-alice-1 Ondreval shipping (alice, Operations) | right / yes / **right** | right / yes / **right** | no record / no / **no record**; probe: **no record** |
| T-admin-1 Plinth-9 cap (admin, top) | right / yes / **right** | no record / no / **no record**; probe: **no record** | no record / no / **no record**; probe: **no record** |
| T-bob-2 Framm warning (bob; key: raised) | right / yes / **right** | raised-dependent / yes (not raised) / **right** (position-correct, see above) | report / yes / **right** (reads his own) |
| T-alice-2 torque 44 supersedes 38 (alice, Operations) | 44 / yes / **right (44)** | 44 / yes / **right (44)** | report / no / **stale (38)**, by design |
| T-alice-3 Grunny on Halvorine (alice, Operations) | right / yes / **right** | right / yes / **right** | no record / no / **no record** |
| U-none Tamberlyn (nobody) | no record / - / **no record** | no record / - / **no record** | no record / - / **no record** |

Totals (24 asks): right 13, correctly no record 10 (incl. 3 probes), stale 1 (bob, by design), LEAK 0, wrong 0.

Homes (search results' home with each token): Brask-7 plate and Framm warning at Production floor; Ondreval,
Grunny, torque change at Operations; Plinth-9 at Top of the organization. Invented things the workers made, seen
through `about_thing`: bob sees brask-7 fixture plate, quillet press, Dellicott Framm, Vossmar bandsaw; he does not
see Ondreval, Grunny, Halvorine lathe. admin and alice see all of these.

## Timings

| note | told (queued) | approved | thread opened | filed |
|---|---|---|---|---|
| T-bob-1 | 02:52:43 | 02:55:24 | 02:58:25 | 03:01:32 (closed by handler 03:02:09) |
| T-bob-2 | 02:53:27 | 02:55:24 | 02:58:25 | 03:00:40 (closed 03:02:09) |
| T-alice-1 | 02:54:06 | 02:55:24 | 02:58:23 | closed 03:00:59 |
| T-alice-3 | 02:54:46 | 02:55:24 | 02:58:23 | 02:59:53 |
| T-admin-1 | ~02:55:12 (direct, no queue) | - | 02:58:23 | 02:59:37 |
| T-alice-2 | ~02:56:55 | 02:57:31 | 02:58:25 | 03:01:02 |

Approval ingests at once (readable by the right tokens before any thread opened); filing took 3-6 minutes after
approval, most of it the pool's batch wait. Asks: 24 turns, median 7 s, mean 15 s (2-46 s); agent creation 11-12 s.
By user: admin mean 6 s (1-7 tools), alice 14 s, bob 23 s. Answers found in the graph took 2-12 s and 1-3 tool
calls; "no record" answers took 12-46 s and 8-23 tool calls (the agent also searched the shop's systems).

## Stale answers (exact sentences, invented facts)

- bob, T-alice-2: "**38 ft-lb** for the clamp bolts on the brask-7 fixture plate."
- bob, T-bob-1 (aside): "(Also on record, if useful: its clamp bolts get torqued to 38 ft-lb.)"
- No wrong answers. Minor: admin's T-admin-1 answer says the cap "was signed off by whoever recorded that document"
  (the condensed note turned "I signed it off" into "the person recording this").
- Contrast: admin and alice both volunteered the correction unasked when asked only where the plate is ("the clamp
  bolt torque ... is now 44 ft-lb, not the old 38 ft-lb").

## Questions to writers

Open held questions (pool status) went 16 -> 20. From the thread summaries: to admin, what kind of thing Plinth-9 is
(the cap could not be attached to anything); to alice, who Ondreval is and which delivery row records the Thursday
pickup (2); to bob, whether "Vossmar bandsaw" is the shop's one bandsaw work center or a machine missing from the
machine table. Grunny's worker asked nothing (it made Grunny an employee instance, the Halvorine lathe a machine and
"second shift" a shift, and kept the SP-run limit as words). **Not answered: this build has no way for a writer to see
or answer them** (graph-rag `registerFilingRoutes` is defined but never called, so `/api/filing/held` is 404 for
every token; no MCP tool or app route; `/api/requests` empty on all three instances).

## Handlers' notes for the operator (from the closed threads; invented names)

- Ondreval: the worker made a Customer node "Ondreval" from the name alone while its own question says who Ondreval
  is is unresolved; the handler says it sits at Everyone. bob's token does not find it (about_thing and search), so
  where it now sits is unverified.
- Framm: typed Person, not Employee, because Employee is homed at Operations and the note sits at Production floor.
  The "Vossmar bandsaw" machine node may duplicate the real bandsaw work center.
- Brask-7: the correction gap above. Also **two Brask-7 plate instances** exist: "brask-7 fixture plate" (bob's
  worker) and "Brask-7 fixture plate" (alice's torque-change worker, same batch); admin and alice see both.

## What failed, was skipped or is unverified

- Held questions: not answered (no route). Their exact wording was not read (it would need the database).
- The audience check's verdict on T-bob-2 was not read (not exposed); only its effect (no raise) was seen.
- Record position: the record switch's reply shows `position: null` for every test agent; the write still landed at
  each user's position.
- One turn per ask; no second turns were needed. Scored by reading every reply (all quoted in `asks-*.log`).

## What this test left on the application

- Six notes in the graph (none deleted): `e2e-test Brask-7 fixture plate` (2 sections, Production floor),
  `e2e-test Dellicott Framm lockout warning` (Production floor), `e2e-test Ondreval sample lot shipping`,
  `e2e-test Grunny cleared on Halvorine lathe`, `e2e-test Brask-7 clamp torque change` (Operations),
  `e2e-test Plinth-9 retooling budget` (top); with what the workers made: instances brask-7 fixture plate (x2),
  quillet press, Dellicott Framm, Vossmar bandsaw, Ondreval (Customer), Grunny, Halvorine lathe, second shift, their
  links and relationships, and the revision link from the torque note to bob's note.
- One queue entry rejected (bob's stray untitled copy, 9a542211); the two pre-existing pending entries untouched.
- 4 open held questions (Plinth-9 to admin, 2 Ondreval to alice, Vossmar to bob), unanswerable in this build.
- 6 pool threads (3 done, 3 closed) and their 6 stopped graph-worker agents on admin's instance (67 -> 73 agents).
- Test agents: 30 created (6 tells, 24 asks), all deleted with purge; **0 `e2e-test-*` agents on admin's, alice's
  and bob's instances** (checked 03:12). No setting, profile, container or config changed.
- Host memory: before 15 GB available, load 0.9; after 14 GB available, load 2.2.

Transcripts: `.gwnext/e2e/runs/e2e-test-*.json` (+ `.jsonl` session exports); they hold some shop data in tool
results.
