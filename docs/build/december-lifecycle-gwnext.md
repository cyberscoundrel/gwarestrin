# December build: the whole life cycle on gwnext, from an empty graph (rehearsal)

2026-12-14 (UTC), branch `claude/dec-app`, gwnext stack only, GLM 5.3 Flash only (litellm `glm-5.3-flash`), synthetic
data only. A rehearsal for the same run in the application: the steps and every failure matter more than the result.
Spend is read from the gwsynth OpenRouter key's usage (`.gwnext/spend.sh`, key by file, never printed);
at the start: 137.9089 USD.

## Stage 0: reset to an empty graph and redo the setup (01:38-01:40 UTC)

Commands (worktree root on the host):

    scripts/gwnext.sh dc stop graph-rag arcadedb
    scripts/gwnext.sh dc rm -f graph-rag arcadedb
    docker volume rm gwnext_arcadedb-data
    scripts/gwnext.sh dc up -d arcadedb graph-rag
    # as admin (x-authentik-username: admin, what traefik adds after sign-in) on :3200
    PUT /api/profiles/<Graph worker id>  {name:"Graph worker", defaults.model litellm/glm-5.3-flash, mcpServers:"all",
                                          graphWorker:{model:"glm-5.3-flash", connectPass:{enabled:true, everyMinutes:1}}}
    PUT /api/graph-worker/pool           {poolSize:4, master:true, batchMinutes:2, dailyThreads:5000, threadMinutes:60}

- Re-saving the profile is what tells graph-rag the worker's profile and model (the app's syncGraphWorker); the pool
  settings live in graph-rag's database and were gone with it (back to poolSize 0, master off, until set again).
- maxAgents 8 on admin, alice and bob is an app setting (`/api/system`), not in the graph: it survived the reset.
- graph-rag logged ECONNREFUSED to arcadedb while ArcadeDB was still starting, then connected and listened (harmless).
- Checked empty: Entity 0 (no notes, no instances, no classes: the six roots are seeded on the first read of the class
  tree), ABOUT 0, RELATES_TO 0. GET /api/graph-worker: enabled, glm-5.3-flash, profile "Graph worker", pool 4, master on.

## Stage 1: discovery (01:39-01:41 UTC): cannot be started through the application

**Result: no discovery run happened. The class tree stays at the six roots plus the four position mirrors.**

What the build has (November discovery, graph-rag/src/discovery.js, routes-classes.js, classes.js):
- `POST /api/classes/discovery` on graph-rag (a person at the root, admin's graph token) only records a
  `DiscoveryRun` and returns `{ run, brief }`. Its own comment: "Running the orchestrator on it is the orchestrator's".
  Nothing in graph-rag or the app takes that brief to an agent.
- The orchestrator is in a run only with the `d` claim on its token (delegation.js `discoveryClaim`); the app's
  `graphTokenFor` (packages/server/src/agents/graph-token.ts) never sets `d`. Without it `read_history`, `new_tables`,
  `record_examined` and `start_discovery_worker` refuse ("only in a discovery run").
- The app neither calls nor proxies `/api/classes*` (GET :3200/api/classes is 404); the web UI has no class tree view
  and no "discover" control.

Tried, as admin:
1. `POST http://<graph-rag>:8000/api/classes/discovery {"connections":[{"name":"mssql"}]}` with admin's graph token
   (direct to graph-rag, since the app has no route): 200, run `run-20261214013930-xry7` and the brief ("Connection
   mssql ... no table summary: list its tables yourself; History: 0 old notes"). Nothing ran it (no agent, no thread);
   the run record stays in the graph, empty. Log: `.gwnext/logs/discovery-start.json`.
2. What the application does offer: the Graph worker panel's "Survey a connection" (`POST :3200/api/graph-worker/survey
   {"connection":"mssql","focus":"","audience":"everyone"}` -> graph-rag `/api/worker/survey`, a level-3 task thread,
   whose brief says "You write nothing": it maps a source, it makes no class). The pool ran it at once on
   glm-5.3-flash: done in about 1 minute, ~20 tool calls, and **it read nothing from the synthetic SQL**: every
   `describe_source` and `find_rows` call was refused "this thread has no record to file". Cause:
   graph-rag/src/filing.js `readerOf` lets a source be read only by a filing job (its record's audience) or a
   discovery part; a plain task thread is neither. This predates December (I-59 moved agents' source reads into
   graph-rag). Not fixed: who a survey reads as (everyone or root) is a rule, not a small bug, and a survey builds no
   class anyway. The agent's report was accurate and honest about the block.

Class tree after stage 1 (graph-rag seeds it on the first read): agent, commitment, event (decision, action under it),
resource; and the position mirrors org < agent, Operations and Sales < org, Production floor < Operations; all
homed at Everyone. 10 classes, depth 3 (agent > org > Operations > Production floor).

## Stage 2: filing the 17 first notes (01:41-01:53 UTC)

Commands (worktree root): `AGENT="alice lc notes" .gwnext/put-notes.sh > .gwnext/logs/lc-put.log` (all 21 notes, one
chat message each, alice's chat agent on record, alice's container by its gwnext_backend IP), then
`node .gwnext/approve.mjs http://127.0.0.1:3200 first` (admin approves the 17 first in the review queue, 01:43:12).
Graph dumps: `.gwnext/stats.sh` (logs/lc-stage2.txt after the 17, lc-stage3.txt after the changes).

- Putting on record: 21 chat turns in about 1 minute, 21 entries in the review queue, no duplicate. One "Connection
  error" on the second note's first model call (the driver re-sent; one entry). The agent's first try on note 1 used
  mcpScript with `tools.graph-rag_record_document` (ReferenceError: the dash), then the plain mcp tool worked.
- Filing: the orchestrator batched them (batchMinutes 2) and the pool (4 at once) ran 17 filing threads: **17 done,
  0 failed**. 16 were done by 01:48; "bse certs" ran alone until ~01:53 (GLM's long silent stretch; it finished).
  "Staffing for second shift" was back in pending once with a partial summary, then done (retried once).
- **The orchestrator created no class.** The tree stayed at the 10 classes (six roots + four position mirrors).
- Links: 35 note -> instance (ABOUT), 11 note -> class (ABOUT with the note's words): Production floor 7 times
  ("machine status, inspection station down", "shipment of finished goods", "Saturday overtime pay rate and shift
  hours" ...), agent 2 ("payroll department", "second-shift machinists"), commitment 1 ("customer order due date"),
  resource 1. Production floor is a position mirror (a place in the org), used here as a topic.
- Relationships: 13 RELATES_TO by workers (6 between instances: "Diep is running this afternoon CNC 5", "Tomas Reyes
  runs setups on CNC 3", "Tomas Reyes is authorized by Diep", "PO 4471 is a purchase order of Toro", "Lucas works
  overtime to clear backlog of work for Exatron", "replacement spindle bearing ... replaces a worn bearing on CNC 2";
  6 note-to-note "same matter" links: inspect backed up -> INSPECT-2 down, Lucas -> both, floater date -> first
  floaters, toro rush -> bse certs, diep on cnc 5 -> cnc 2 bearing), 3 DEPENDS_ON (EPP-D98 parts on INSPECT-2,
  CNC 2 reduced speed until the bearing, Lindqvist on Grazzalt until trained).
- Instances: 21 made by workers (plus 5 the graph makes: admin, alice, bob, Orchestrator, Graph worker).
  **All 21 under the roots** (agent 9, resource 10, commitment 1): there was no tree below the roots to use, and the
  workers did not use the position mirrors as classes for instances (one worker: "org/operations are
  position-mirrored and refused creation"). Customers (Exatron, Toro, BSE) and a department (payroll) are "agent";
  PO 4471 is "commitment".
- Duplicates: Diep twice (one at Operations, one at the root, made by the "tomas first week" worker whose note was
  raised to the root), CNC 5 twice (same split), Forklift and "Toyota forklift". Parallel workers and the root/Operations
  split both make them.
- Kept/Held: 24 Kept, 2 Held (diep pay rate: two Diep Nguyen rows in mssql:dbo_Employee, NGDT inactive and NGUD
  active, the worker asked alice which; Staffing for second shift: no dbo_Employee row for Traernax Lindqvist nor
  Grazzalt), 2 open questions to alice, 0 open requests, 0 failures in the worker status. After the 4 changes: 29
  Kept, 2 Held.
- Sources: graph-rag reads mssql through gwnext-dab-1 (44 MCP POSTs since the reset, from workers'
  describe_source/find_rows). **gwnext-dab-write-1 received no request at all since the reset** (graph-rag's
  DAB_WRITE_URL is empty). Several workers still wrote "no source is connected/readable at this position" in their
  reports and Kept pieces without looking; the diep pay rate worker did read dbo_Employee.
- Homes: 18 notes at Operations, 3 at the root (Staffing for second shift and tomas first week raised by the
  grading check; diep pay rate).

## Stage 3: the four change notes (approved 01:54:39, filed by 01:58)

`node .gwnext/approve.mjs http://127.0.0.1:3200 updates` after the 17 were done. 4 threads, 4 done, 0 failed.

- **exatron floater date again (add-02): earlier note changed in place.** update_note on "floater due date moved":
  its text now ends "[Changed 2026-12-14: Exatron pushed the floater due date back again, to December 19.]", the
  previous text kept in `_history` with the changing note's id; also a link "follows up: pushes the due date this
  note set (Dec 12) back again to December 19".
- **overtime rate (add-08): earlier note changed in place.** "overtime pay rate" now reads "Saturday overtime is paid
  at double time from now on (superseded 2026-12-14; was time and a half). Payroll still needs the hours by Monday
  noon."; previous text in `_history`; a "changes" link from the new note. First time on gwnext that workers used
  update_note (before: never).
- **toro rush confirmed (add-12): a new relationship, nothing replaced.** "PO 4471 goes ahead of BSE" was stated
  beside the old "PO 4471 open question: rush ahead of BSE work", which stays current (replace_relationship not used);
  the note was linked "settles the open question in" toro rush.
- **diep cleared (add-05): only linked to the instance Diep.** Not linked to "diep lifting limit", which was not
  changed; the limit and the clearance now stand side by side on Diep.

## Stage 4: the connecting pass (02:03-02:08 UTC)

Nothing to start: the pool runs it once filing has been quiet for 5 minutes (profile: connectPass on, every 1 minute).
Watched with `GET :3200/api/graph-worker/connect-passes` and the app log line `[graph-pool] connecting pass ...`.

- **A pass opened at 01:38:46, right after the reset**, when the graph was empty: the pool's first tick found filing
  quiet, the agent's `pass_sections` opened a pass with nothing in it, and it stayed open (by design: "nothing new: the
  pass stays open"). Its start became the `since` of the next pass.
- Pass 1 (that open pass) ran 02:03:30-02:06:31: **21 notes visited, 13 connections added**.
- **Then the pool started a second pass at once over the same 21 notes** (02:06:31-02:08:04, 21 visited, 2 added):
  its `since` was pass 1's start (01:38:46, before any note was filed), so every note counted again. A finding: a pass
  that sat open while the graph was empty makes the next pass revisit everything. A third pass opened at 02:08:16
  (since 02:06:31) with nothing to visit and stays open. Cost of the repeat: about 1.5 minutes of GLM.
- The 15 connections, judged:
  - sound (10): "diep lifting limit -- the doctor's clearance lifts this two-week 20-pound lifting limit -- diep
    cleared" (the link stage 3's worker missed), "toro rush confirmed -- PO 4471 confirmed ahead of BSE delays job
    3260372's cert'd shipment -- bse certs", "exatron floater date again -- the December 19 due date follows the first
    250 floaters shipped -- first floaters shipped", "first floaters shipped -- the shipped floaters went to customer
    -- Exatron", "inspect-2 down -- Lucas reported the INSPECT-2 downtime -- Lucas", "Traernax Lindqvist starts on
    second shift running CNC 3 / CNC 5" (2), "tomas first week -- Tomas running CNC 3 setups bears on second-shift
    staffing -- Staffing for second shift", "lucas overtime -- paid at the (now double-time) Saturday rate -- overtime
    pay rate", "forklift near miss -- two forklift defects the same day, possibly the same machine -- forklift tire
    leak" (it flags the duplicate instances Forklift / Toyota forklift).
  - weak (5): "overtime rate -- the double-time rate applies to Lucas's Saturday overtime hours -- lucas overtime"
    (repeats the one above through the newer note), "diep pay rate -- both confidential new-hire starting rates --
    Staffing for second shift", "cnc 2 spindle bearing -- reduced speed ... may affect output and scrap -- scrap rate
    october" (speculative: the scrap note credits fewer setup errors), and pass 2's "bse certs -> commitment",
    "toro rush -> commitment" (a note tied to a root class).
  - meaningless: none.
- Homes: 4 of the 15 at the root (they rest on root notes: Staffing for second shift, tomas first week).

## Stage 5: the six open questions (02:10-02:13 UTC)

`.gwnext/ask.sh lc > .gwnext/logs/ask-lc.log` (alice, a fresh off-record chat agent per question, stopped after).
Facts expected: graph-rag/eval/retrieval-1/out/questions2.json. Some expected wider facts (Kayla's forklift
certification, Tomas's strain or 90-day review or saw, the HILL pin set, cryo-optic complaints, mats at CNC 3) are in
none of the 21 notes, so no answer could reach them here; they are left out below.

Every first call was `graph-rag_search_graph`, and every result carried the neighbourhood (notes at distance 0 to 2).
No chat agent called `open_node`. Re-sends: 3 of 6 (o14, o12 "Connection error", o01 "terminated" on the first
model call, inside the OpenShell sandbox; the driver re-sent once and each answered). One `search_graph` returned
"fetch failed" once (o03) and worked on the next call. No answer was cut.

| q | direct facts | current after the changes | wider facts reached | synthetic SQL |
|---|---|---|---|---|
| o07 rush on CNC 2 | bearing, ~10 days, reduced speed, scrap/setup errors: all | Diep "cleared (limit lifted)" | Diep on CNC 5, second shift on CNC 3/5; not Toro/4471, BSE certs, inspection | not read |
| o13 Diep | 21.50 + 90-day review, cleared, CNC 5: all | yes (limit no longer applies) | CNC 2 bearing; not second shift, Traernax, double time | not read |
| o14 forklifts | near miss, beeper tagged out, tire leak: all | n/a | Diep cleared; "possibly the same machine" (the pass's connection) | read dbo_Equipment after 5 failed calls (wrong entity/column names, a bad OData filter): FL-TOYOTA and FL-HYSTER "In service" |
| o01 Exatron floaters | Dec 19, partial shipments, 250 shipped: all | yes, Dec 19 ("before that Dec 12") | INSPECT-2 down, job 3260356 slip, Lucas's Saturday overtime | not read |
| o12 Toro vs BSE | PO 4471 goes ahead: yes, "already decided" | yes; overtime "double time (supersedes time-and-a-half)" | BSE 3260372 certs and slip, INSPECT-2/backlog, Lucas's overtime; not CNC 2, not Dec 19 | describe_entities twice (Purchase_Order, Job not found, then the list); no rows read |
| o03 CNC 3 next week | second shift, Traernax, Grazzalt: all | double time: yes | Tomas self-sufficient from Monday, CNC 2 reduced speed, INSPECT-2; not Diep cleared | read dbo_Job_Operation: job 3260455 op 20 open on CNC 3, 40 h (after an "UnexpectedError" on an object filter) |

- All six answers are current: none states Dec 12, the 20-pound limit, or time-and-a-half as holding now (in the
  November run o12 still said time-and-a-half; here the overtime note's text itself was updated in stage 3).
- The chat agents' SQL reads still stumble on entity and column names and on OData filters before they succeed.
- o14 added a small embellishment ("the truck stays out of use"; the note only tags out the beeper).

## Stage 6: what this build does not have (read from the code, nothing built)

- **(a) The December one-agent discovery that grows the tree from a person's outline: absent.** The only discovery is
  November's: graph-rag/src/discovery.js (`discoveryBrief`, `DISCOVERY_TOOLS`, `gateDiscoveryTools`),
  graph-rag/src/routes-classes.js (`POST /api/classes/discovery`, `start_discovery_worker`), graph-rag/src/classes.js
  (`startRun`, `createPartTask`, `runOf`). It is the orchestrator from connections and history, splitting parts to
  workers; a person gives only an optional free-text `focus`, not an outline the agent grows. And it cannot run in
  this build: nothing takes the brief to an agent, the app never mints the `d` claim
  (packages/server/src/agents/graph-token.ts), and the app neither calls nor proxies `/api/classes*`
  (packages/server/src/http/knowledge.ts has no such route; packages/web has no class tree or discovery control).
  The app's "Survey a connection" (GraphWorkerPanel.svelte -> `/api/graph-worker/survey` -> graph-rag pool.js
  `surveyBrief`) is a read-only report that makes no class, and it currently cannot read a source (stage 1).
- **(b) Exploration, one agent per class populating instances and notes from the data sources: absent.** The nearest
  thing is a November discovery part (`start_discovery_worker`: some tables of one connection, or one home's notes,
  relating instances to existing classes), which is per part, not per class, writes no notes, and is unreachable as
  above. Exploration exists only in the evaluation harness (graph-rag/eval/connect-1: phases.mjs, flow-run.mjs,
  out/bare/explore-log-1.json), which stays out of src.
- **(c) Class analysis as a separate job: absent.** No module, route, role or pool job for it in graph-rag/src or
  packages/server/src. The only class-making while filing is the orchestrator's (instructions/master.ts: "Decide
  broadly what classes these records need", `create_class` in routes-classes.js), and in this run it made none.
  Workers have `add_class` (put an instance under an existing class) and `relate_section` with a class, not class
  creation.
- So the reading "only the November discovery is there, and (b) and (c) are absent" is right, with one correction:
  the November discovery is there in graph-rag but is not wired into the application at all, so in practice none of
  the three can be run by a person through the app.

## Overall (01:38-02:13 UTC, OpenRouter usage of the key +1.34 USD, 137.91 -> 139.25)

Discovery cannot be started through the application, so the graph was built with the six roots (and the four
position mirrors) as its whole tree. Everything after that worked through the real application path with no fix:
21 notes put on record by alice's chat agent, approved by admin, 21 filing threads done (0 failed, 1 retried), 21
instances all under the roots, 2 earlier notes changed in place with their previous text kept (a first on gwnext), 1
relationship added where it should have been replaced, a connecting pass that added 13 sound-or-weak connections (then
an unneeded second pass over the same notes, 2 more), six current answers, and no request to the write data service.

## To repeat this in another instance of the application

1. Empty the graph: stop graph-rag and ArcadeDB, remove the ArcadeDB volume, start both (the application's names
   instead of gwnext's). Everything else (app state, profiles, maxAgents) stays.
2. As admin, re-save the Graph worker profile (it is what tells graph-rag the worker profile and model) and set the
   pool: poolSize, master on, batchMinutes, dailyThreads, threadMinutes (Graph worker panel, or PUT
   /api/profiles/:id and PUT /api/graph-worker/pool). Check each workspace's maxAgents leaves room (8 here).
3. Before notes arrive, expect the pass to open an empty pass at once (see stage 4); consider switching the pass off
   in the profile until the first notes are filed, then on, so the first pass does not revisit everything twice.
4. Discovery: there is no application path. Recording that is the step; do not use the survey expecting classes.
5. Notes: put on record by a person's chat agent, approved in the review queue (first the 17, then the 4 changes
   once the 17 are done). Watch GET /api/graph-worker/threads and /api/graph-worker.
6. Wait for the pass (5 minutes of quiet filing, then its interval); watch GET /api/graph-worker/connect-passes and the
   app log "[graph-pool] connecting pass".
7. Ask the questions in fresh chats; expect a "Connection error" on about half of the first model calls in sandboxes
   (send once more).
8. Check the write data service's log for requests since the reset (none expected).

## Not verified
- Who sees what (bob, homes of notes and connections from bob's side) was not checked in this run.
- The survey with a fix to `readerOf` was not tried; nor was the November discovery run by hand (no harness code).
- The spend figure is the key's whole usage over the window; nothing else was seen using it, but it was not isolated.
- Stage 2's count of source reads (44 MCP calls to gwnext-dab-1) includes the chat agent's tool listing; which worker
  read what was not traced.

## Changed
- Nothing in the project's code. This file only. Helpers added in `.gwnext/` (not in the project): spend.sh,
  threads.mjs, classes.sh, qc.sh, stats.sh, commit.sh; logs lc-put.log, lc-stage2/3/4.txt, ask-lc.log,
  discovery-start.json. gwnext left running, its graph holding this run.
