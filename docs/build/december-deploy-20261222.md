# December build: the guard on workers' questions, and the deploy of 2026-12-22 (status)

Branch `claude/dec-app`. Stage 1: the guard, built and run on gwnext (synthetic data). Stage 2: `c7f7163` deployed to the
application on port 3000 at 22:58:48 UTC (it ran `2861ca1`). Times are UTC. **Builder's choice** marks what I chose.

## Stage 1: the guard

`graph-rag/src/question-guard.js`, called from `filing.js` (reads, `holdPiece`, `giveAccount`) and `server.js` (every tool
answer a filing worker gets). On whenever the worker reads above the note's recorder; off with `WORKER_AUDIENCE=writer`
(and for a recorder at the top).

- **Remembered**: names, codes, numbers and dates of source rows from tables the recorder may not read (the
  `assertTableReadable` rule, asked as the recorder's position), and of instances and notes homed above them (every record
  id or name in a tool answer, and the brief's). What the recorder can see is remembered as visible. Measured against the
  recorder's own position, not the note's home: a note the check raised is still guarded, since its question goes to
  the recorder.
- **Checked** at `hold_piece`: the question and the piece (the writer is shown both). Never a match: the note's own words
  (its sections, title, the writer's earlier answers to this job), values the worker also read where the writer can
  see, and names of instances the writer sees.
- **Refused** with a message; after two refusals of a piece the next failing one is held with a question built by code
  from the piece's words (from the note's text when the piece itself carries a hidden value). A refused hold never sent
  again is held that way when the worker gives its account.
- **Stored** in a new document type `FilingRead` (one row a job), because an answered question wakes a worker days later
  with its old reads in its conversation. A job with entries and no stored memory (every thread from before this build),
  or a memory that can't be loaded, gets code-built questions only.
- **Logged**: job, section, refusal number, kinds and counts; never a value. (The refusal the worker reads does name the
  values: it has them already, and its transcript is the admin workspace's.)

Thresholds, all **builder's choices**: words of 3 letters or more; numbers of 3 digits or more, 2 when written as money
($24, 24 an hour) or in a pay-like column; a bare year never; text values of up to 6 words match as a phrase, longer ones only by
the names, codes and numbers in them; 448 ordinary shop and question words never match alone, unless
capitalised inside a sentence; a hidden class's one-word name counts only when it isn't one of those (so "employee" and "pay" pass);
2 refusals a piece, 6 a section; 4000 items a job (past it: code-built questions).

**Hints.** One class is caught: when the worker saw a hidden record by a name in the note, a question that counts or tells
apart candidates ("the inactive one", "two people called") or says what a system holds of them ("in the employee system") is refused.
**Not caught**: a paraphrase, a pronoun, a date written another way, a plain "Which Diep does this mean?" (it implies more
than one), and statements about what systems hold that name nobody. After a restart nothing is lost; the list of words is English only.

Also fixed on the way (`c7f7163`, outside the guard): **two answers sent at once lost the second**. `resumeThread` read "done" twice and
its second conditional UPDATE changed nothing, unnoticed; it now queues. Seen on gwnext with a chat agent answering two
questions of one note in one turn.

### Tests

| suite | before | after |
|---|---|---|
| graph-rag | 434 pass, 0 fail, 23 skipped | 450 pass, 0 fail, 23 skipped (15 in `test/question-guard.test.js`, 1 in `filing.test.js`) |
| server (tsc clean) | 214 | 214 |
| web (svelte-check 0 errors) | 7 | 7 |

### gwnext, GLM 5.3 Flash (drivers `.gwnext/qg-run.sh`, `qg2-run.sh`; logs `.gwnext/logs/qg*`)

Same scenario as `december-worker-audience.md`: empty graph, the outline that puts people and pay at the top, alice's 21 notes. Not
run: the connecting pass, alice's six questions.

| run | build | questions | refused calls | fell back | leaked |
|---|---|---|---|---|---|
| 1 | `3e9bfd5` | 13 (2 of them code's own, for a section no worker filed) | 1 | 0 | 1 |
| 2, with 6 extra notes | `d3c504e`, from 22:47 `c7f7163` | 20 | 4 | 0 | 0 names, numbers or codes; 2 borderline |

- Run 1's leak: "Diep's pay rate is not yet set in the employee system. Should his starting rate be entered as 21.50/hour as
  this record says?" (what a hidden record lacks; 21.50 is alice's own). The "what a system holds" rule was added for it.
- Run 2, borderline: "Which Diep does this mean? Could you say her full name or employee number, so the department is updated for the right
  person?" (implies several) and "Pay information is kept on employee records: does this new Saturday rate apply to everyone who works
  Saturdays, or should it be recorded against particular employee records? ..." (how the hidden table is laid out).
- The extra notes were 4 about people by alice and 2 about a forklift by bob; 3 of the 4 refusals came from them.
- The fallback never ran on gwnext: it is unit-tested only.
- Filing: run 1, 20 of 22 threads done, 1 failed, 1 closed; run 2, 25 of 27 done, 1 failed, 1 closed. The bad ones are GLM sending
  malformed `mcp` calls (no tool name, broken JSON) that never reached graph-rag, as in earlier runs. One discovery
  try made no classes for the same reason and was run again; one explorer hung and was stopped by hand. Run 2's driver was
  stopped by hand (two threads waited on the orchestrator) and its last four notes approved by hand.
- **Answer loop** (bob): told -> 2 questions -> a fresh agent listed them when asked -> answered in one turn -> one resumed, one
  queued -> Kept 2 pieces linked to the Toyota forklift; the third piece was held again, asking for a maintenance entry (no worker writes
  to a source). On the build before the fix the second answer was lost.
- Spend on the gwsynth key, 148.39 -> 152.20 USD: +3.81 (other users of the key not excluded; 1.2 of it during run 1's exploration).

## Stage 2: the deploy

**Before** (`.gwnext/live/deploy-20261222/`: `before.json`, `containers-before.txt`, `config-before.txt`): `~/gwarestrin` at `2861ca1`, detached; one
modified tracked file, `traefik/dynamic/tenants.yml` (written by the provisioner: a `gw-test` router and service, and full container names in the
service addresses; no secret). No agent running, no thread running.

| container | image before (tagged `predeploy-20261222`) | after |
|---|---|---|
| gwarestrin, gw-alice, gw-bob | `gwarestrin` be562e570378 | 0e5df698526a |
| graph-rag | `gwarestrin-graph-rag` b2e85d92d792 | 46f6074a188d |
| provisioner | `gwarestrin-provisioner` 01e24797fed0 | not rebuilt or recreated: no change in what it is built from |

**Done**: fetched the branch from `~/gw-dev`, checked out `c7f7163` detached (tenants.yml checksum unchanged), filtered config, built 22:57:10-22:58:35,
`up -d --no-deps --no-build` of the four at 22:58:48, all healthy by 22:59:07. `.env` not touched. Config: `ARCADEDB_DB`
gwarestrin_dec, every `DAB_WRITE_URL` empty, `DAB_READ_HOME` everyone, `CONNECTION_HOMES` {"mssql":"everyone"}; `WORKER_AUDIENCE` and `LINKS_WIDEN`
empty (workers read as the top; links don't widen).

**After** (`after.json`, `final.json` at 23:00):

- Health 200 on all three. The same 39 container names; only the four above have a new id or start time.
- graph-rag: listening, no line with error, warn or fail. Two document types made at start: `ClassHomeChange`, `FilingRead` (both empty of consequence to old
  data). Counts unchanged: 36 class rows, 852 instances, 138 sections, 34 documents, all jobs.
- `/api/filing/held` without a token 401 (was 404). Open questions through each instance: alice 18, admin 1, bob 1 (20, as before).
- Classes: admin 36 rows, 32 without the 4 position mirrors, as before; alice 29, bob 26, as before. The nine hand-set homes unchanged (Employee, Work Session, Purchase Order at
  Operations; Accounting Entry, Payment, Invoice at the top; Quote, RFQ, Quoting Decision at Sales).
- Agents: admin 73, alice 10, bob 1, as before. Pool on, profile `ux-graph-worker`, `glm-5.3-flash`, size 4, master on: unchanged.
- Smoke (fresh GLM agent each, off record, purged): **admin** 7 s, "bottom shelf of the blue cart next to the quillet press". **bob** 10 s, nothing on record about
  Ondreval. **alice** greeting 1 s, no tool call, open questions **not** mentioned; asked "is there anything waiting on me?" 6 s, listed them.
  Nothing was answered.

### What changes for people

- alice, bob and admin now see their old open questions, in Shared access and from their agents. Those 20 were worded before the guard and **were
  not checked by it**; one of alice's names two employee records with their status and pay rates (her position sees that class since the homes were set by hand).
- Answering one wakes its old worker, which now reads as the top; whatever it asks next is worded by code.
- An admin can move a class's home from the class tree; explored notes now go through the audience check (`EXPLORED_NOTES_CHECK`, on by default).

### Going back

    cd ~/gwarestrin
    git checkout --detach 2861ca1          # traefik/dynamic/tenants.yml keeps its local change (same file in both commits)
    docker tag gwarestrin:predeploy-20261222 gwarestrin:local
    docker tag gwarestrin-graph-rag:predeploy-20261222 gwarestrin-graph-rag:latest
    docker compose up -d --no-deps --no-build graph-rag gwarestrin gw-alice gw-bob
    curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:3000/api/health

The provisioner needs nothing (its image is tagged too: `gwarestrin-provisioner:predeploy-20261222`). The two new types stay, unused. Not rehearsed.

## Not verified

- The guard on the live application: no note was filed there. The Shared access panel was not clicked in a browser.
- Other ways a worker's words reach a writer are not guarded: `update_note` (it rewrites an earlier note's text), relationship words and
  new instances' names. A Kept entry's text can carry hidden values too (one did on gwnext); the filing log is the admin's only.
- `MAP.md`, named in the brief, is not on this branch or on the host's `main`; it was not read.
