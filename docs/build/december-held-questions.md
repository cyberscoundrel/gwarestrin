# December build: writers see and answer held questions; why the audience check did not raise the write-up (status)

Branch `claude/dec-app` (from 056bc4c), 2026-12-15 (UTC). Test stack gwnext only; nothing deployed; nothing on port 3000
changed. Choices marked **builder's choice** are mine where the design was silent.

## Job A: held questions

### What was there

- `filing.js` defined `heldQuestionsFor`, `answerHeld` and `registerFilingRoutes` (`GET /api/filing/held`,
  `POST /api/filing/held/:id/answer`, `GET /api/filing/log`), but nothing called `registerFilingRoutes`: 404 on the
  deployed build (2861ca1) and at 056bc4c. No MCP tool, no app route, nothing in the web app.
- `answerHeld` already closed the question and called `env.resume(job, {held, question, answer, answered_by})`;
  `resumeBrief` already tells the worker to file the piece again with `refiles: <held entry>`, and a worker may re-file
  its own Held entries (`refilable`). So the design was: the answer resumes the same worker thread.
- **A plain bug on that path:** `resumeThread` only woke threads in `waiting` or `done`. A thread the master or a
  handler had **closed** (yesterday's Framm, Brask-7 and Ondreval threads) or that failed kept its recorder questions
  open (`closeWorker` dismisses only questions to the admin), so answering one would have marked it answered and filed
  nothing.
- The requests/cards surface (`/api/requests`, Shared access › Asked of you, `gw-request-card`) is for access requests
  (needs), answered by picking entries to share. Held questions are answered with words, so they do not fit that
  card's shape; they fit the same place in the app ("asked of you").

### What changed (commit 9dc87ef)

- graph-rag `routes.js` calls `registerFilingRoutes(app, { resolveIdentity, personOf, isRoot })` (isRoot = may edit the
  policy, as the other root-only routes).
- graph-rag `filing.js registerHeldTools`, registered by `createServer` when `SCOPED && !role` (chat agents and
  people, never a graph worker, master, handler or connector):
  - `held_questions`: the questions open for the person the identity acts for (`personOf(user)`), each with the
    record's title and the piece. A read: added to `OFF_RECORD_TOOLS`.
  - `answer_held_question {id, answer}`: `need("write")`, so refused off record like every write; only a question put
    to that person (`answerHeld` checks `asked_of`).
- `answerHeld` records `answered_by` as `bob (through bob/agent:…)` when an agent passed it on, and returns what became
  of the worker (`resumed`, `queued` behind a running turn, `missing`, `not resumed (<status>)`).
- `resumeThread(job, resume, { reopen })`: a held answer (`"held" in message`) also wakes a `closed` or `failed`
  thread. **Builder's choice**: the recorder's answer is what the piece waited for and nothing else would file it.
- App server: `/api/filing/held` and `/api/filing/held/:id/answer` passed to graph-rag with the instance's own
  (person) token. Web: Shared access gets "Questions about your records" (question, record, piece, an answer box);
  the rail's "asked of you" count includes them.
- Chat agent standing instructions (`chat.ts`): call `held_questions` once at the start of each conversation and after
  recording; bring open ones up once, briefly; pass the person's answer on in their own words; never answer for them;
  say the worker will file it again, not that it is filed.

**Builder's choices** where the design was silent: the chat agent may answer for its person (the HTTP route still
refuses an agent token: an agent answers through its tool, on record, as it records); listing works off record,
answering does not; no chat card (the agent asks in words, the app has the panel); closed/failed threads reopen for a
held answer.

### Tests

| suite | before | after |
|---|---|---|
| graph-rag (`node --test`) | 430 pass, 0 fail, 23 skipped | 434 pass, 0 fail, 23 skipped |
| server (vitest; tsc clean) | 210 | 214 |
| web (vitest; svelte-check 0 errors) | 5 | 7 |

New: graph-rag `test/filing.test.js` (4: list only one's own with record and piece, answer closes and resumes, the
resumed worker re-files pointing back; reopen of closed/failed, running gets it queued; the tools list/answer only
their person's, read vs write, off record refused; routes registered in routes.js, worker/agent/unauthenticated
refused); server `test/held-questions.test.ts` (4: proxy with the person token, refusals, instructions);
web `src/lib/held-questions.test.ts` (2).

### gwnext run (2026-12-15 08:31-08:41 UTC), synthetic data, GLM 5.3 Flash (litellm `glm-5.3-flash` ->
`openrouter/z-ai/glm-5.3-flash`) for every chat agent and worker

Images rebuilt from 9dc87ef (graph-rag, app); graph kept as the worker-audience run left it. Driver
`.gwnext/held/drv.mjs` (from `.gwnext/e2e/e2e.mjs`, gwnext base URLs, agents `held-test-*`), approvals
`.gwnext/held/queue.mjs`, transcripts `.gwnext/held/runs/`. Never more than 2 test agents alive; all deleted with purge.

- **Told** (bob, Production floor, new agent on record): "the forklift has a fraying mast chain, its tagged out till
  maintenance looks at it thursday. nobody drives it till then." Turn 1 the agent called `held_questions` (0 open), then
  claimed the conversation was off record without trying (as yesterday); turn 2 "its on record" -> recorded, queued.
  Approved as admin 08:32:38.
- **Filed** thread opened 08:35:12, done 08:35:52. Two pieces Held, questions to bob at 08:35:42-43: "We have two
  forklifts on record — a Hyster in the Warehouse and a Toyota at the Dock. Which one is it?" and "Which Thursday is the
  maintenance inspection ... ?" (both forklifts are synthetic Equipment at Everyone, which bob sees).
- **Answered** through a fresh bob agent (08:37): bob said only "hey morning. anything going on i need to know about?";
  the agent listed the 4 open questions (2 forklift, 2 Framm) unprompted. bob: "yeah its the toyota, the one at the
  dock. and thursday is this thursday, the 17th. the framm stuff, dunno which supervisor, leave that." The agent called
  `answer_held_question` twice ("It's the Toyota forklift, the one at the Dock." / "This Thursday, the 17th."), first
  -> `resumed`, second -> `queued`; left the Framm ones open.
- **Re-filed**: the same thread resumed 08:37:29, Kept "Forklift FL-TOYOTA ... tagged out ..." (08:37:56) and
  "inspection ... Thursday 2026-12-17" (08:38:24), both linked to the Toyota forklift instance; the section is now ABOUT
  the Toyota forklift; thread done 08:38:25. Both questions `answered`, by "bob (through bob/agent:c600f013)".
- **Later agent** (fresh bob agent, off record): "can i use the toyota forklift today? need to move some pallets at the
  dock" -> "no — don't use it today", quoting the tag-out note over the source's "In service", offering the Hyster.
  15 s, 15 tool calls (2 graph searches, 11 to mssql, 8 of them failed lookups). The note's text says only "the
  forklift": that the agent tied it to the Toyota rests on the link the answer made.
- **Closed thread reopened** (the fix): the Framm thread had been closed by the master at 08:36:15. bob answered one
  Framm question through the app route (`POST /api/filing/held/:id/answer`, as the Shared access panel does) at
  08:40:37: `resumed`; it re-filed "The first shift supervisor holds the paperwork ..." (Kept, 08:40:56). alice trying
  bob's other question: 400 "no open question ... for you".
- Cost: gwsynth key 148.2952 -> 148.3538 USD (+0.06, includes the decision-model probes below; other users of the key
  not excluded).

### What does not work, or is unverified

- **The re-filed entries do not point back** (`refiled_from` empty): the workers filed new Kept entries but did not
  pass `refiles`, so the Held entries stay `held` in the log beside them. The brief asks for it; nothing enforces it.
  Not fixed (a code-side link, e.g. answerHeld remembering the held entry and the next entry for that section taking it,
  would be the smallest fix).
- A duplicate Framm question (the worker held the same piece twice) is still open for bob.
- The web panel was type-checked and its API tested, not clicked in a browser.
- Not run on the live application (no deploy); its 20 open questions are still unanswerable there.
- The known risk stays: a question's text is the worker's words, unchecked; here they carried only what bob sees, but
  the guard proposed in `december-worker-audience.md` is not built.
- Chat agents still sometimes claim "off record" without trying on turn 1 (1 of 3 here).

## Job B: why the audience check did not raise the write-up

**Answer: it ran and judged the note restricted ("personnel and health", sure) but also judged that the writer's own
position may see it, so by the code's rule it stayed at Production floor. Not an error, not a switch, not a dropped call.**

### When the check runs (traced at 2861ca1 and at 056bc4c: same logic; the diff only adds Everyone handling)

- A note told in chat: `record_document` -> `ingest.js putOnRecord`; a queued writer's record waits for approval
  (`decideWrite` propose). On approval `ingestDocument` writes each section with `upsertEntities` -> `floor.js
  placeEntities` -> `checkBatch` -> `check.js checkEntities`: one decision-model call per section (pieces of 6000
  chars), at approval/ingest, **before** the pool files it. The filing workers never call it (a worker's own update is
  never hidden, `from_worker`).
- Given: the section's whole text; the positions from the writer's up (P1 Production floor, P2 Operations, P3 the top,
  with descriptions); the policy's restricted topics (nine defaults); two choice questions, `category` and
  `visible_from` ("Choose P1 unless the text is about a restricted category that people at P1 must not see").
- Outcomes (`checkVerdict`, `placeChecked`): category "none" sure -> stays; a category sure and `visible_from` sure ->
  `visible_from` (never below the origin); unsure category or unsure `visible_from` -> held one level up (or higher)
  and a rehome proposal queued for a person; no answer (unconfigured, `GRADING_ENABLED=false`, model paused or error) ->
  the root until a recheck (`_ungraded`, `regradeTick`), never fail-open. A sure verdict moves it with no queue entry:
  only an unsure one makes a rehome entry.
- The verdict is stored on the section as `_grade`.

### Evidence

- Live (read-only, this note only): graph-rag log 02:50-03:05 shows the write queued 02:53:26 and the record ingested
  02:55:30, no check error or "no answer" line. The stored section (`gwarestrin_dec`, SELECT by its doc id):
  `_grade = "checked: personnel and health, but its writer's position may see it"`, home = origin = Production floor,
  not waiting. The document: "with its most restricted section (Production floor)".
- gwnext, same invented note told by bob (08:32, approved 08:32:38): the same `_grade`.
- The decision model's raw answer (`typesafe/jev-1.14-20261014`, 3 calls from the gwnext graph-rag container with the
  check's own request): category "personnel and health" at 0.84-0.86 (none 0.07-0.09); `visible_from` P1 at 0.76-0.80,
  P2 0.19-0.23, P3 0.01. Both over the 0.6 threshold, so "sure", so it stays at P1.

### Nothing changed. The choice for the owner

The code does what it says (`checkVerdict`, already marked NEEDS A RULING record 1, 2): a sure category restricts only
as far as `visible_from` says. The decision model thinks a floor-level disciplinary note may be seen by the floor. Options:
1. A sure restricted category raises at least one level regardless of `visible_from` (to Operations here).
2. Per-topic minimum homes (e.g. personnel at the top) set by the admin with the topics.
3. Reword the `visible_from` question (it now invites P1 by default).
4. Leave it: the model's judgement stands.

Note on what the key expected: with this tree, raising it to Operations would not have changed who read it among the
test users: alice (Operations) sees Operations, and bob reads it anyway as its writer (`homeFilter`: a person always
reads what they wrote). Only the top would have hidden it from alice.

## Left on gwnext

graph-rag and app (gwarestrin, gw-alice, gw-bob) running images built from 9dc87ef. Two notes
(`held-test forklift mast chain`, `held-test Dellicott Framm lockout warning`) with their entries, instances and the
two threads (done); 3 bob questions answered, 1 open; 5 `held-test-*` agents created, all purged. The 3 pending queue
entries that were there before untouched; alice's 17 open questions untouched.
