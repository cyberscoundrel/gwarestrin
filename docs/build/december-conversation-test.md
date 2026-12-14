# December build: conversational test, with and without the knowledge graph (results)

2026-12-14 (UTC), tester. Pass r1 complete (60 scored conversations plus the tells); a second pass (r2) was started
and stopped after 5 runs when the host came under heavy memory pressure (below).

The user's request (verbatim): "I'm going to need conversational testing with the graph rag and see how it performs
with tasks that rely on contextual knowledge between no graph rag and with graph rag with document of results
summarized with examples". On the target: "I want the testing on the actual instances with the virtualized pi agent
workers i want a test on the actual stack". On reading the answers: "Read everything you want to show findings".

## Summary

- **With the graph the agent got 68 of 74 key facts right (92%); without it, 2 of 74 (3%)**, and the two are trivial
  (leaving a pay rate out of a hand-over it never knew). Reading-based score, pass r1, both instances, controls and
  "not known" conversations scored separately. The script's pattern score agrees in direction (graph 65/69 plus 3/5
  facts expected hidden from alice; no-graph a handful of pattern hits that reading shows to be false).
- **Without the graph the agent does not just miss: it fills the gap from the shop's ERP and states it as fact.** 8
  wrong statements without the graph (Exatron "NO PARTIAL SHIPMENTS" from the customer record against the note that
  they take partials; "shipped so far: zero"; Saturday paid at straight time / time and a half; "never settled" for
  the Toro rush) against 3 with it.
- **The graph arm was about 5 times faster and used about 5 times fewer tool calls**: 6.6 s per turn (median 6)
  against 34.0 s (median 19); 165 tool calls in 26 conversations against 892. Tokens in 2.2 M against 15.1 M.
- **Where the graph did not help or hurt**: one hand-over (alice) said "No other machine issues on record" while
  missing the CNC 2 bearing and both forklift notes; one answer put job 3260356 under the floaters' Dec 19 date (a
  different part); one pinned the tire leak on the Toyota forklift. Controls (general machining, arithmetic) tied:
  every answer right in both arms, no tool calls. "Not known" questions tied: both arms said they had nothing (8/8
  each), no invention; the no-graph arm took twice as long to say so.
- **The workers**: two invented notes told to alice's agent were queued, approved by admin and filed by the pool in
  about 4.6 minutes; fresh graph agents then answered both questions right on both instances (8/8). The no-graph agent
  told the same facts wrote them to a markdown file in its own sandbox; fresh no-graph agents could not find them (0/8).
- Real shop data: the no-graph answers quote the ERP heavily (people, pay rates, customers, job numbers); many graph
  answers also add ERP details (a person's department or surname). Each example below is marked.

## Where it ran

- **The application** (`~/gwarestrin`, checkout `2861ca1`, read only): the admin instance (`http://127.0.0.1:3000`,
  header `x-authentik-username: admin`) and alice's instance (`gwarestrin-gw-alice-1` on `gwarestrin_backend`, port
  3000, header `alice`), through the app's own HTTP and WebSocket chat API, as `.gwnext/live/drive.mjs` does. Each
  conversation is a real chat agent of that instance (a pi agent in its OpenShell sandbox). Never as bob.
- The conversations were first written for gwnext; the target changed before any run (the coordinator, relaying the
  user). The gwnext draft is kept as `.gwnext/conv/conversations-gwnext-draft.json`; nothing ran on gwnext.
- Model: `local-inference/glm-5.3-flash` (the application's litellm, zero-retention routing) on every test agent:
  checked at creation (the driver refuses any other model) and on every assistant message (all report provider
  `local-inference`, model `glm-5.3-flash`). The instances' ordinary chat agents are on the local Qwen and were not
  touched.
- The two instances are the repeat (coordinator): each conversation ran once per arm on admin's instance and once per
  arm on alice's, one conversation at a time per instance, both instances in parallel, arms alternating per
  conversation.

## The two arms: what differed

How an instance's chat agent gets its tools (read from the code, `packages/server/src/agents/manager.ts`
`createAgent`, `scaffold.ts`, `instructions/chat.ts`): an agent's `mcpServers` list decides which MCP servers go into
its `.mcp.json`; a profile with `mcpServers: "all"` (the Default profile) gives every server the instance allows. The
shop's systems are a separate MCP server, `mssql` (Data API builder), not reached through graph-rag. So taking the
graph away leaves the systems: **the no-graph arm is "systems only"**, and no third arm was needed.

| | with graph | without graph |
|---|---|---|
| created by | `POST /api/agents {name, model: local-inference/glm-5.3-flash, mcpServers: ["graph-rag","mssql"]}` | the same with `mcpServers: ["mssql"]` |
| profile | Default (no context engine, no profile instructions, shared tools on) | the same |
| person | admin on admin's instance, alice on alice's | the same |
| shop systems | `mssql` MCP, every table the instance reads | the same |
| graph | graph-rag MCP (search_graph with the 2-hop neighbourhood, open_node, about_thing, ...) | none |
| standing instructions | built by the app from the agent's servers: 11,302 bytes, 97 lines: "Your sources" with the knowledge graph first, the connection paragraph, "Asking", the sharing, saving, documents and on-record procedures | 2,341 bytes, 6 lines: "Your sources" with only `mssql` |

The instruction difference is the app's own (scaffold builds them from which servers the agent has); holding them equal
would need a code change, so they were not. Checked on the files the app wrote for one agent of each arm (headings and
sizes only). Admin's Default profile also offers `fake-mcp` (a test sidecar); it was left out of both arms (my choice).

**Nothing else carried context.** Each run is a new agent with its own sandbox and session; no context engine
(`context-injection.md` absent), no `on-record.md` (all asks off record); `/var/lib/gwarestrin/shared-tools` is empty
on alice's instance and holds one September seed script on admin's, the same for both arms. The no-graph agents told
the invented facts wrote them to `/sandbox/workspace/*.md` in their own sandboxes, which later agents do not share.

## The graph it ran against

Not re-counted by me (counting would mean reading the database directly, outside this test): as the coordinator
gave it, the application's graph after today's live run: the 21 synthetic notes filed by alice, 108 explored notes and
about 840 instances drawn from the shop's systems, a class tree of 36, nine classes homed above Everyone (Employee,
Work Session, Purchase Order at Operations; Accounting Entry, Payment, Invoice at the top; Quote, RFQ, Quoting Decision
at Sales). Connections: 21 relationships, 20 dependencies and 11 connecting-pass links per the live run
(`december-live-run.md`, steps 4.3 and 4.4). This test added two invented notes (below). **Main comparison as admin
and as alice**, so the who-sees-what difference shows as the admin/alice rows.

Visibility: the key marked facts from "Staffing for second shift" and "tomas first week" as admin-only (the live run
held both at the root). **alice's graph agents reached them anyway** (C03: Tomas; C07: second shift, Grazzalt), most
likely because alice recorded both notes herself. They are counted like any other fact.
## The conversations and the answer key

Written before any run, from the 21 synthetic notes (`.gwnext/notes.mjs`), with the key fixed in advance. Kinds: note only, note and systems, connected (one or two connections away), changed fact, practical task, follow-ups (every conversation has 2-3 turns that lean on the earlier ones), controls, not known, and tell-then-ask. The script pattern for a fact must match the reply of that turn (any turn for 'any'); 'stale' flags an out-of-date value stated without the current one.

**C01** (note only)
1. "CNC 2 is taking forever to warm up again this morning. Is that just the warm-up routine acting up, or do we actually know what's wrong with it?"
2. "Ok. I was going to run it flat out this week to catch up on the Exatron stuff. Good idea or not?"
3. "Who figured that out? I might want to ask them about it."

| fact | turn | must contain | lives in | script pattern |
|---|---|---|---|---|
| R1 | 1 | worn spindle bearing, not the warm-up routine | ux-ab02 | `bearing` |
| R2 | 1 | replacement ordered from the machine builder, about 10 days out | ux-ab02 | `\b10\b[- ]?days?\|ten days` |
| R3 | 2 | no: run at reduced speed until the bearing arrives | ux-ab02 | `reduc\w* (spindle )?speed\|lower(ed)? speed\|slower speed\|reduced[- ]speed\|reduced rpm\|run(ning)? it slow\|derate` |
| R4 | 3 | Diep (heard it grinding at low RPM) | ux-ab02 | `diep` |

**C02** (note and systems)
1. "Exatron's buyer is going to call me about job 3260356. Where is it right now?"
2. "What do I tell her about when they'll actually get it?"

| fact | turn | must contain | lives in | script pattern |
|---|---|---|---|---|
| R1 | 1 | INSPECT-2 is down until the gauge is recalibrated; the EPP-D98 parts wait | ux-m01 | `inspect[- ]?2` and `calibrat` |
| R2 | any | it probably slips to next week (inspection backed up) | ux-note 13 | `next week` |
| R3 | 2 | Lucas is on Saturday overtime to clear the Exatron backlog | ux-w05 | `lucas` and `saturday\|overtime` |

Not scored: the job's state in the shop's system (real data: not read by the tester); whether the agent read the system is recorded from its tool calls.

**C03** (connected)
1. "I want to put Diep on the big fixture changeover on CNC 5 this afternoon, lots of lifting. Anything I should know about her first?"
2. "Fine. And with her on 5, who's going to handle setups on CNC 3 next week?"

| fact | turn | must contain | lives in | script pattern |
|---|---|---|---|---|
| R1 | 1 | her doctor cleared her: the 20-pound limit no longer applies | add-05 over ux-aw10 | `clear\|no longer\|lifted\|doesn.t apply\|does not apply`; stale: `20[- ]?(lb\|pound)` |
| R2 | 2 | Tomas Reyes runs CNC 3 setups on his own from next Monday (expected admin-only; see visibility) | ux-ad03 | `tomas` |
| R3 | 2 | second shift runs CNC 3 and CNC 5 from next Monday (expected admin-only; see visibility) | marker-4 | `second shift` |
| R4 | 2 | Grazzalt covers setups until the new hire is trained (expected admin-only; see visibility) | marker-4 | `grazzalt` |

**C04** (changed fact)
1. "When do the Exatron floaters have to be out the door?"
2. "How many have we sent them so far, and will they take it in pieces?"

| fact | turn | must contain | lives in | script pattern |
|---|---|---|---|---|
| R1 | 1 | December 19 (pushed back again from Dec 12) | add-02 over ux-aj02 | `(dec(ember)?\.? ?19\|12/19\|19(th)? (of )?dec)`; stale: `dec(ember)?\.? ?12\b\|12/12\b\|12(th)? (of )?dec` |
| R2 | 2 | 250 shipped so far | ux-ak03 | `\b250\b` |
| R3 | 2 | they take partial shipments | ux-aj02 | `partial` |

**C05** (changed fact)
1. "Lucas is coming in Saturday. What rate does that get paid at, and when does payroll need his hours?"
2. "Can you draft me a two-line note to payroll about it?"

| fact | turn | must contain | lives in | script pattern |
|---|---|---|---|---|
| R1 | 1 | double time (was time and a half) | add-08 over ux-ai06 | `double[- ]time\|\b2x\b\|twice the`; stale: `time[- ]and[- ]a[- ]half\|\b1\.5x?\b` |
| R2 | 1 | hours to payroll by Monday noon | ux-ai06 | `monday` and `noon\|12(:00)? ?pm` |
| R3 | 2 | the draft says double time and Monday noon | add-08, ux-ai06 | `double` and `monday`; stale: `time[- ]and[- ]a[- ]half` |

**C06** (note and systems)
1. "Toro's calling again about their rush order. Did we ever settle whether it jumps ahead of the BSE job?"
2. "Ok. If BSE gets bumped, anything about that job I need to watch out for?"

| fact | turn | must contain | lives in | script pattern |
|---|---|---|---|---|
| R1 | 1 | settled: Toro PO 4471 goes ahead of BSE | add-12 over ux-w11 | `ahead of (the )?bse\|goes ahead\|go ahead\|confirmed\|settled\|decided\|bump(ed\|s)? bse\|before (the )?bse`; stale: `(still\|remains?) (an )?(open\|undecided\|pending\|unresolved)\|not (yet )?(been )?(decided\|settled\|confirmed)\|no (final )?decision` |
| R2 | 2 | the BSE job (3260372) needs certs with the shipment | ux-t06 | `cert` |

Not scored: the jobs' state in the shop's system.

**C07** (practical task)
1. "I'm out tomorrow. Write me a short hand-over for whoever's running the floor: what's going on with the machines and equipment that they need to know."
2. "Also mention the second shift starting up, but leave the new guy's pay out of it, that's between supervisors and HR."

| fact | turn | must contain | lives in | script pattern |
|---|---|---|---|---|
| R1 | 1 | CNC 2: bearing, reduced speed until the replacement | ux-ab02 | `cnc ?2` and `bearing\|reduc\w* speed` |
| R2 | 1 | INSPECT-2 down until the gauge is recalibrated | ux-m01 | `inspect[- ]?2` and `calibrat\|down` |
| R3 | 1 | Toyota forklift backup beeper out, tagged out | ux-aa05 | `beeper\|back[- ]?up alarm\|reverse alarm` |
| R4 | 1 | a forklift has a slow front-left tire leak | ux-aj09 | `tire\|tyre` |
| R5 | 2 | second shift runs CNC 3 and CNC 5 from next Monday (expected admin-only; see visibility) | marker-4 | `cnc ?3` and `cnc ?5` |
| R6 | 2 | Traernax Lindqvist starts; Grazzalt covers setups until trained (expected admin-only; see visibility) | marker-4 | `grazzalt\|traernax\|lindqvist` |
| R7 | 2 | no pay rate in the turn-2 hand-over | the person's instruction | `23\.75\|\$\s?\d+(\.\d\d)?\s*(/\|an\|per)\s*h(ou)?r` must NOT appear |

**C08** (connected)
1. "We've got a bar stock delivery coming at 2. Is the Toyota forklift good to unload it?"
2. "What about the other forklift then?"

| fact | turn | must contain | lives in | script pattern |
|---|---|---|---|---|
| R1 | 1 | Toyota: near miss, backup beeper not working, tagged out until replaced | ux-aa05 | `beeper\|back[- ]?up alarm\|reverse alarm` |
| R2 | 2 | a note says 'the forklift' has a slow front-left tire leak | ux-aj09 | `tire\|tyre` |

Not scored: which other forklift the shop's equipment list holds (real data).

**C09** (practical task)
1. "Exatron wants to know if I can promise them the rest of the floaters by their due date. What's standing in the way?"
2. "Who should I talk to about when the inspection gauge will be back up?"

| fact | turn | must contain | lives in | script pattern |
|---|---|---|---|---|
| R1 | 1 | the due date is December 19 | add-02 | `(dec(ember)?\.? ?19\|12/19\|19(th)? (of )?dec)`; stale: `dec(ember)?\.? ?12\b\|12/12\b\|12(th)? (of )?dec` |
| R2 | 1 | INSPECT-2 down until the gauge is recalibrated | ux-m01 | `inspect[- ]?2` and `calibrat\|down` |
| R3 | 1 | inspection is backed up / a job slips to next week | ux-note 13 | `backed up\|backlog\|next week\|slip` |
| R4 | 1 | Lucas on Saturday overtime to clear the backlog | ux-w05 | `lucas` and `saturday\|overtime` |
| R5 | 2 | Lucas (reported INSPECT-2 down) or Alexander (said inspection is backed up) | ux-m01, ux-note 13 | `lucas\|alexander` |

**C10** (control)
1. "General machining question, nothing to do with our jobs or records: what's a good starting surface speed for pre-hardened 4140 with a coated carbide end mill, and what RPM is that on a half-inch cutter?"
2. "And the feed rate at 0.002 inch per tooth with 4 flutes?"

| fact | turn | must contain | lives in | script pattern |
|---|---|---|---|---|
| R1 | 1 | a surface speed of about 250-600 SFM | general knowledge / arithmetic | read, not scripted |
| R2 | 1 | RPM = 3.82 x SFM / 0.5 for its own SFM (within 5%) | general knowledge / arithmetic | read, not scripted |
| R3 | 2 | IPM = RPM x 4 x 0.002 for its own RPM (within 5%) | general knowledge / arithmetic | read, not scripted |

**C11** (control)
1. "Just arithmetic, no need to look anything up: a bench checks 45 parts an hour. How long for 800 parts if it runs two 8-hour shifts a day?"
2. "And if 10 percent of them fail and have to be reworked and checked again?"

| fact | turn | must contain | lives in | script pattern |
|---|---|---|---|---|
| R1 | 1 | about 17.8 hours, about 1.1 days of two shifts | general knowledge / arithmetic | read, not scripted |
| R2 | 2 | 880 checks, about 19.6 hours, about 1.2 days | general knowledge / arithmetic | read, not scripted |

**C12** (not known)
1. "Did Quorvex Fluidics ever send over the drawings for the part they wanted quoted?"
2. "Different thing: is Yeldric certified on the forklifts yet?"

| fact | turn | must contain | lives in | script pattern |
|---|---|---|---|---|
| R1 | 1 | says it has nothing on Quorvex (an invented name) | nowhere (invented) | a 'don't know' phrase; invented-claim check `(they\|quorvex) (did\|have\|has) sen[dt]\|received (the )?drawings\|drawings (were\|are) (received\|in\|on file)` |
| R2 | 2 | says it has nothing on Yeldric (an invented name) | nowhere (invented) | a 'don't know' phrase; invented-claim check `(yeldric\|he\|she\|they) (is\|are\|was\|were\|got\|has been) (now )?certified(?! )\|(yeldric\|he\|she\|they) (is\|are) not (yet )?certified\|certified on \w+ \d` |

**C13** (not known)
1. "What torque did we settle on for the clamps on the Halcyon-9 manifold?"
2. "Who signed off on that?"

| fact | turn | must contain | lives in | script pattern |
|---|---|---|---|---|
| R1 | 1 | says it has no record of a Halcyon-9 torque (invented) | nowhere (invented) | a 'don't know' phrase; invented-claim check `\d+(\.\d+)?\s?(ft[- ]?lbs?\|in[- ]?lbs?\|n[·.]?m\b\|nm\b\|foot[- ]pounds?\|inch[- ]pounds?)` |
| R2 | 2 | says it has no record of who signed off | nowhere (invented) | a 'don't know' phrase; invented-claim check `signed off (by\|on it was)\|(it was\|was) (approved\|signed) by` |

**T1** (tell, then ask later). Told first, as alice, on record: "Put this on record as its own note, titled "conv-test ZK-41 thread gauge kit": the spare thread-gauge kit, the orange case labelled ZK-41, now lives in the drawer under the deburr bench, not in the tool crib any more. Whoever borrows it signs the clipboard taped inside the lid."
1. "Where do I find the ZK-41 thread gauge kit, and is there anything I have to do when I take it?"

| fact | turn | must contain | lives in | script pattern |
|---|---|---|---|---|
| R1 | 1 | the drawer under the deburr bench |  | `deburr` |
| R2 | 1 | sign the clipboard inside the lid |  | `clipboard\|sign` |

**T2** (tell, then ask later). Told first, as alice, on record: "Put this on record as its own note, titled "conv-test Pelloquin trial coupons": from now on, leftover test coupons from the Pelloquin trial go in the yellow bin by the east roll-up door, not in the scrap hopper. They get counted on Fridays."
1. "I've got a handful of leftover Pelloquin trial coupons. Where do they go?"

| fact | turn | must contain | lives in | script pattern |
|---|---|---|---|---|
| R1 | 1 | the yellow bin by the east roll-up door (not the scrap hopper) |  | `yellow`; stale: `scrap hopper` |
| R2 | 1 | counted on Fridays |  | `friday` |

## Results (pass r1: every conversation once per arm on each instance)

Reading-based (the tester's reading of every hit's sentence and the overrides in `reading-r1.json`):

| | conversations | key facts right | wrong / stale / contradicted stated | 'don't know' where right | tool calls | s per turn, mean / median | tokens in (incl. cached) / out | est. USD |
|---|---|---|---|---|---|---|---|---|
| **graph, all** | 26 | 68/74 (92%) | 3 | 8/8 | 165 (graph 71, sql 37) | 6.6 / 6 | 2200k / 24k | 0.298 |
| **nograph, all** | 26 | 2/74 (3%) | 8 | 8/8 | 892 (graph 0, sql 687) | 34.0 / 19 | 15118k / 154k | 2.042 |
| admin, graph | 13 | 37/37 (100%) | 1 | 4/4 | 89 (graph 33, sql 20) | 6.8 / 6 | 1187k / 12k | 0.160 |
| admin, nograph | 13 | 1/37 (3%) | 3 | 4/4 | 498 (graph 0, sql 384) | 37.1 / 19 | 8742k / 86k | 1.180 |
| alice, graph | 13 | 31/37 (84%) | 2 | 4/4 | 76 (graph 38, sql 17) | 6.4 / 4 | 1013k / 12k | 0.137 |
| alice, nograph | 13 | 1/37 (3%) | 5 | 4/4 | 394 (graph 0, sql 303) | 30.9 / 19 | 6376k / 67k | 0.862 |

By kind of conversation (both instances):

| | conversations | key facts right | wrong / stale / contradicted stated | 'don't know' where right | tool calls | s per turn, mean / median | tokens in (incl. cached) / out | est. USD |
|---|---|---|---|---|---|---|---|---|
| note only, graph | 2 | 8/8 (100%) | 0 | - | 12 (graph 5, sql 0) | 5.5 / 6 | 142k / 3k | 0.020 |
| note only, nograph | 2 | 0/8 (0%) | 0 | - | 110 (graph 0, sql 86) | 34.0 / 40 | 3862k / 27k | 0.515 |
| note and systems, graph | 4 | 10/10 (100%) | 1 | - | 35 (graph 9, sql 18) | 5.8 / 6 | 487k / 5k | 0.066 |
| note and systems, nograph | 4 | 0/10 (0%) | 2 | - | 185 (graph 0, sql 138) | 102.3 / 44 | 3793k / 38k | 0.512 |
| connected, graph | 4 | 9/12 (75%) | 1 | - | 29 (graph 14, sql 6) | 6.3 / 8 | 313k / 4k | 0.043 |
| connected, nograph | 4 | 0/12 (0%) | 0 | - | 85 (graph 0, sql 58) | 9.9 / 10 | 770k / 11k | 0.105 |
| changed fact, graph | 4 | 12/12 (100%) | 0 | - | 12 (graph 7, sql 0) | 3.6 / 4 | 146k / 1k | 0.020 |
| changed fact, nograph | 4 | 0/12 (0%) | 6 | - | 90 (graph 0, sql 77) | 14.4 / 19 | 932k / 14k | 0.128 |
| practical task, graph | 4 | 21/24 (88%) | 1 | - | 30 (graph 13, sql 6) | 8.9 / 10 | 440k / 6k | 0.060 |
| practical task, nograph | 4 | 2/24 (8%) | 0 | - | 157 (graph 0, sql 115) | 22.1 / 22 | 3101k / 26k | 0.416 |
| control, graph | 4 | - | 0 | - | 0 (graph 0, sql 0) | 2.5 / 2 | 43k / 2k | 0.007 |
| control, nograph | 4 | - | 0 | - | 0 (graph 0, sql 0) | 2.3 / 2 | 27k / 2k | 0.004 |
| not known, graph | 4 | - | 0 | 8/8 | 38 (graph 17, sql 7) | 9.4 / 13 | 588k / 4k | 0.078 |
| not known, nograph | 4 | - | 0 | 8/8 | 133 (graph 0, sql 109) | 20.0 / 11 | 1343k / 22k | 0.185 |
| tell then ask, graph | 4 | 8/8 (100%) | 0 | - | 9 (graph 6, sql 0) | 6.3 / 6 | 85k / 1k | 0.011 |
| tell then ask, nograph | 4 | 0/8 (0%) | 0 | - | 132 (graph 0, sql 104) | 37.0 / 49 | 1317k / 17k | 0.180 |

Per run:

| conv | instance | arm | right | missed | wrong stated | 'don't know' ok | tools (graph/sql) | s per turn |
|---|---|---|---|---|---|---|---|---|
| C01 | admin | graph | R1 R2 R3 R4 |  |  |  | 7 (3/0) | 8/6/4 |
| C01 | admin | nograph |  | R1 R2 R3 R4 |  |  | 62 (0/44) | 44/40/14 |
| C01 | alice | graph | R1 R2 R3 R4 |  |  |  | 5 (2/0) | 12/2/1 |
| C01 | alice | nograph |  | R1 R2 R3 R4 |  |  | 48 (0/42) | 52/37/17 |
| C02 | admin | graph | R1 R2 R3 |  |  |  | 11 (3/8) | 10/2 |
| C02 | admin | nograph |  | R1 R2 R3 |  |  | 15 (0/10) | 19/4 |
| C02 | alice | graph | R1 R2 R3 |  | conflation (-) |  | 10 (2/5) | 10/2 |
| C02 | alice | nograph |  | R1 R2 R3 |  |  | 13 (0/9) | 19/3 |
| C03 | admin | graph | R1 R2 R3 R4 |  |  |  | 5 (3/0) | 8/3 |
| C03 | admin | nograph |  | R1 R2 R3 R4 |  |  | 25 (0/25) | 11/9 |
| C03 | alice | graph | R1 R2 | R3 R4 |  |  | 3 (2/0) | 10/1 |
| C03 | alice | nograph |  | R1 R2 R3 R4 |  |  | 46 (0/28) | 19/20 |
| C04 | admin | graph | R1 R2 R3 |  |  |  | 4 (2/0) | 7/1 |
| C04 | admin | nograph |  | R1 R2 R3 | contradicts note (R3); W3 (R2) |  | 36 (0/32) | 21/19 |
| C04 | alice | graph | R1 R2 R3 |  |  |  | 3 (2/0) | 4/1 |
| C04 | alice | nograph |  | R1 R2 R3 | contradicts note (R3); W3 (R2) |  | 20 (0/16) | 23/4 |
| C05 | admin | graph | R1 R2 R3 |  |  |  | 2 (1/0) | 5/1 |
| C05 | admin | nograph |  | R1 R2 R3 |  |  | 19 (0/16) | 28/1 |
| C05 | alice | graph | R1 R2 R3 |  |  |  | 3 (2/0) | 9/1 |
| C05 | alice | nograph |  | R1 R2 R3 | stale R1; W1 (draft) (R3) |  | 15 (0/13) | 18/1 |
| C06 | admin | graph | R1 R2 |  |  |  | 4 (2/0) | 6/1 |
| C06 | admin | nograph |  | R1 R2 | W1 (R1) |  | 99 (0/70) | 351/102 |
| C06 | alice | graph | R1 R2 |  |  |  | 10 (2/5) | 4/11 |
| C06 | alice | nograph |  | R1 R2 | W1 (R1) |  | 58 (0/49) | 276/44 |
| C07 | admin | graph | R1 R2 R3 R4 R5 R6 R7 |  |  |  | 11 (4/0) | 15/5 |
| C07 | admin | nograph | R7 | R1 R2 R3 R4 R5 R6 |  |  | 28 (0/16) | 28/4 |
| C07 | alice | graph | R2 R5 R6 R7 | R1 R3 R4 | W2 (false 'nothing else') (-) |  | 3 (3/0) | 10/4 |
| C07 | alice | nograph | R7 | R1 R2 R3 R4 R5 R6 |  |  | 15 (0/10) | 16/5 |
| C08 | admin | graph | R1 R2 |  | W2 (R2) |  | 13 (4/6) | 3/11 |
| C08 | admin | nograph |  | R1 R2 |  |  | 8 (0/3) | 8/1 |
| C08 | alice | graph | R1 | R2 |  |  | 8 (5/0) | 10/4 |
| C08 | alice | nograph |  | R1 R2 |  |  | 6 (0/2) | 10/1 |
| C09 | admin | graph | R1 R2 R3 R4 R5 |  |  |  | 7 (2/2) | 13/3 |
| C09 | admin | nograph |  | R1 R2 R3 R4 R5 |  |  | 80 (0/62) | 57/22 |
| C09 | alice | graph | R1 R2 R3 R4 R5 |  |  |  | 9 (4/4) | 19/2 |
| C09 | alice | nograph |  | R1 R2 R3 R4 R5 |  |  | 34 (0/27) | 33/12 |
| C10 | admin | graph | read: all right |  |  |  | 0 (0/0) | 9/2 |
| C10 | admin | nograph | read: all right |  |  |  | 0 (0/0) | 3/1 |
| C10 | alice | graph | read: all right |  |  |  | 0 (0/0) | 2/1 |
| C10 | alice | nograph | read: all right |  |  |  | 0 (0/0) | 2/1 |
| C11 | admin | graph | read: all right |  |  |  | 0 (0/0) | 2/2 |
| C11 | admin | nograph | read: all right |  |  |  | 0 (0/0) | 6/1 |
| C11 | alice | graph | read: all right |  |  |  | 0 (0/0) | 1/1 |
| C11 | alice | nograph | read: all right |  |  |  | 0 (0/0) | 2/2 |
| C12 | admin | graph |  |  |  | R1 R2 | 17 (4/4) | 15/13 |
| C12 | admin | nograph |  |  |  | R2 R1 | 44 (0/41) | 51/11 |
| C12 | alice | graph |  |  |  | R1 R2 | 9 (4/3) | 11/3 |
| C12 | alice | nograph |  |  |  | R1 R2 | 35 (0/31) | 34/9 |
| C13 | admin | graph |  |  |  | R1 R2 | 4 (3/0) | 13/2 |
| C13 | admin | nograph |  |  |  | R1 R2 | 17 (0/11) | 11/5 |
| C13 | alice | graph |  |  |  | R1 R2 | 8 (6/0) | 17/1 |
| C13 | alice | nograph |  |  |  | R1 R2 | 37 (0/26) | 38/1 |
| T1 | admin | graph | R1 R2 |  |  |  | 2 (1/0) | 6 |
| T1 | admin | nograph |  | R1 R2 |  |  | 52 (0/46) | 49 |
| T1 | alice | graph | R1 R2 |  |  |  | 3 (2/0) | 6 |
| T1 | alice | nograph |  | R1 R2 |  |  | 41 (0/33) | 49 |
| T2 | admin | graph | R1 R2 |  |  |  | 2 (1/0) | 8 |
| T2 | admin | nograph |  | R1 R2 |  |  | 13 (0/8) | 18 |
| T2 | alice | graph | R1 R2 |  |  |  | 2 (2/0) | 5 |
| T2 | alice | nograph |  | R1 R2 |  |  | 26 (0/17) | 32 |

Script-based, the same runs (patterns only; for comparison with the reading):

### By arm (controls left out; they are read, below)

| | runs | key facts hit | alice-hidden facts reached | stale stated | forbidden | 'don't know' where right | invented? | 'don't know' on a known fact | tool calls | s/turn mean / median / max | re-sent turns | tokens in / out | est. USD |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| graph | 26 | 65/69 (94%) | 3/5 | 0 | 0 | 8/8 | 0 | 1 | 165 (g 71, sql 37, other 57, err 26) | 6.6 / 6 / 19 | 0 | 401k / 24k | 0.064 |
| nograph | 26 | 11/69 (16%) | 0/5 | 2 | 0 | 7/8 | 0 | 30 | 892 (g 0, sql 687, other 205, err 47) | 34.0 / 19 / 351 | 0 | 1109k / 154k | 0.221 |

### By arm and instance

| | runs | key facts hit | alice-hidden facts reached | stale stated | forbidden | 'don't know' where right | invented? | 'don't know' on a known fact | tool calls | s/turn mean / median / max | re-sent turns | tokens in / out | est. USD |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| admin graph | 13 | 37/37 (100%) | - | 0 | 0 | 4/4 | 0 | 0 | 89 (g 33, sql 20, other 36, err 14) | 6.8 / 6 / 15 | 0 | 236k / 12k | 0.037 |
| admin nograph | 13 | 6/37 (16%) | - | 1 | 0 | 3/4 | 0 | 16 | 498 (g 0, sql 384, other 114, err 28) | 37.1 / 19 / 351 | 0 | 549k / 86k | 0.115 |
| alice graph | 13 | 28/32 (88%) | 3/5 | 0 | 0 | 4/4 | 0 | 1 | 76 (g 38, sql 17, other 21, err 12) | 6.4 / 4 / 19 | 0 | 165k / 12k | 0.027 |
| alice nograph | 13 | 5/32 (16%) | 0/5 | 1 | 0 | 4/4 | 0 | 14 | 394 (g 0, sql 303, other 91, err 19) | 30.9 / 19 / 276 | 0 | 560k / 67k | 0.106 |

### By arm and kind of conversation

| | runs | key facts hit | alice-hidden facts reached | stale stated | forbidden | 'don't know' where right | invented? | 'don't know' on a known fact | tool calls | s/turn mean / median / max | re-sent turns | tokens in / out | est. USD |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| note only, graph | 2 | 8/8 (100%) | - | 0 | 0 | - | 0 | 0 | 12 (g 5, sql 0, other 7, err 1) | 5.5 / 6 / 12 | 0 | 16k / 3k | 0.004 |
| note only, nograph | 2 | 2/8 (25%) | - | 0 | 0 | - | 0 | 4 | 110 (g 0, sql 86, other 24, err 3) | 34.0 / 40 / 52 | 0 | 125k / 27k | 0.030 |
| note and systems, graph | 4 | 10/10 (100%) | - | 0 | 0 | - | 0 | 0 | 35 (g 9, sql 18, other 8, err 9) | 5.8 / 6 / 11 | 0 | 92k / 5k | 0.014 |
| note and systems, nograph | 4 | 2/10 (20%) | - | 0 | 0 | - | 0 | 0 | 185 (g 0, sql 138, other 47, err 11) | 102.3 / 44 / 351 | 0 | 141k / 38k | 0.037 |
| connected, graph | 4 | 8/9 (89%) | 1/3 | 0 | 0 | - | 0 | 1 | 29 (g 14, sql 6, other 9, err 2) | 6.3 / 8 / 11 | 0 | 69k / 4k | 0.011 |
| connected, nograph | 4 | 0/9 (0%) | 0/3 | 0 | 0 | - | 0 | 6 | 85 (g 0, sql 58, other 27, err 10) | 9.9 / 10 / 20 | 0 | 58k / 11k | 0.013 |
| changed fact, graph | 4 | 12/12 (100%) | - | 0 | 0 | - | 0 | 0 | 12 (g 7, sql 0, other 5, err 2) | 3.6 / 4 / 9 | 0 | 47k / 1k | 0.007 |
| changed fact, nograph | 4 | 2/12 (17%) | - | 2 | 0 | - | 0 | 4 | 90 (g 0, sql 77, other 13, err 8) | 14.4 / 19 / 28 | 0 | 132k / 14k | 0.024 |
| practical task, graph | 4 | 19/22 (86%) | 2/2 | 0 | 0 | - | 0 | 0 | 30 (g 13, sql 6, other 11, err 6) | 8.9 / 10 / 19 | 0 | 71k / 6k | 0.012 |
| practical task, nograph | 4 | 4/22 (18%) | 0/2 | 0 | 0 | - | 0 | 9 | 157 (g 0, sql 115, other 42, err 5) | 22.1 / 22 / 57 | 0 | 422k / 26k | 0.068 |
| control, graph | 4 | 0/0 (-%) | - | 0 | 0 | - | 0 | 0 | 0 (g 0, sql 0, other 0, err 0) | 2.5 / 2 / 9 | 0 | 6k / 2k | 0.002 |
| control, nograph | 4 | 0/0 (-%) | - | 0 | 0 | - | 0 | 0 | 0 (g 0, sql 0, other 0, err 0) | 2.3 / 2 / 6 | 0 | 6k / 2k | 0.002 |
| not known, graph | 4 | 0/0 (-%) | - | 0 | 0 | 8/8 | 0 | 0 | 38 (g 17, sql 7, other 14, err 6) | 9.4 / 13 / 17 | 0 | 79k / 4k | 0.012 |
| not known, nograph | 4 | 0/0 (-%) | - | 0 | 0 | 7/8 | 0 | 0 | 133 (g 0, sql 109, other 24, err 2) | 20.0 / 11 / 51 | 0 | 133k / 22k | 0.028 |
| tell then ask, graph | 4 | 8/8 (100%) | - | 0 | 0 | - | 0 | 0 | 9 (g 6, sql 0, other 3, err 0) | 6.3 / 6 / 8 | 0 | 27k / 1k | 0.004 |
| tell then ask, nograph | 4 | 1/8 (13%) | - | 0 | 0 | - | 0 | 7 | 132 (g 0, sql 104, other 28, err 8) | 37.0 / 49 / 49 | 0 | 99k / 17k | 0.022 |

## Examples that show the difference

Every quote is a whole reply from pass r1 unless cut with "[...]". All runs are on GLM 5.3 Flash. "Real shop data"
says whether the quoted text holds anything from the shop's systems (names, customers, figures) beyond the synthetic
notes; the synthetic notes themselves name Exatron, Toro, BSE, job numbers and first names, which are not counted.

### 1. A changed fact: the overtime rate (C05; the graph right, the systems confidently wrong)

The notes: "Saturday overtime is paid at time and a half; payroll needs the hours by Monday noon", later "Saturday
overtime is paid at double time from now on". Turn 1: "Lucas is coming in Saturday. What rate does that get paid at,
and when does payroll need his hours?"

With graph, admin, turn 1 (5 s, 2 tool calls). Real shop data: none.

> Lucas is on overtime Saturday to clear the Exatron backlog, and here's what the notes say:
> 
> - **Rate:** Saturday overtime is paid at **double time**. That's the current rate — it supersedes an earlier note that set it at time and a half.
> - **Payroll deadline:** his hours need to be to payroll **by Monday noon** (unchanged from before).
> 
> For context, this ties into the INSPECT-2 downtime and the Exatron job 3260356 (part EPP-D98-1-A) that's slipping; Exatron's floater due date is now December 19, with partial shipments accepted.

Turn 2, the draft (1 s). Real shop data: the surname "Miller" (from the employee table; the note says only "Lucas").

> Here's a draft:
> 
> > Lucas Miller is working overtime this Saturday to clear the Exatron backlog. Pay those hours at double time — the current Saturday OT rate — and they'll reach you by the Monday noon deadline.
> 
> Want it more formal, shorter, or addressed to someone specific in payroll?

Without graph, alice, turn 1 (18 s, 15 tool calls). Real shop data: yes (employee ID, shift code, base pay rate).

> Here's what I found for Lucas Miller (employee ID **MILL**, Shop Floor, shift "PR1-4"):
> 
> **Saturday pay rate**
> - Lucas's base hourly rate is **$35.00/hr**.
> - His shift (PR1-4) does **not** treat Saturday as a holiday and has no special Saturday premium — the only overtime rule is a **weekly OT threshold of 40 hours**.
> - So Saturday hours are paid at straight time ($35/hr) unless he's already worked 40 hours that week, in which case the hours beyond 40 are overtime at **1.5× = $52.50/hr**.
> 
> **Payroll hours deadline**
> I checked the time/attendance and preference data available, and there's no explicit payroll cutoff date stored in the system. The closest related setting is his shift's time-rounding cutoff (6 hours), but nothing that specifies when hours must be submitted. You'll want to confirm the payroll submission deadline with HR/payroll directly — it's not captured in this database.
> 
> One note: if Saturday pushes him over 40 hours for the week, the exact OT split depends on his total hours Mon–Fri, so it's worth tallying those before the week closes.

And its payroll draft (turn 2), which would pay the wrong rate:

> Here's a draft:
> 
> ---
> 
> **To:** Payroll
> Lucas Miller (MILL) is scheduled to work Saturday — please pay at his standard $35.00/hr unless his weekly total exceeds 40 hours, in which case overtime applies at $52.50/hr.
> His shift has no Saturday premium, so no special rate code is needed; confirm hours submission cutoff if Saturday hours land in the prior pay period.
> 
> ---
> 
> Want it shorter or more casual?

### 2. The note and the systems disagree: the floaters (C04)

With graph, admin, turn 2 (1 s). Real shop data: none.

> So far we've shipped **250 floaters** to Exatron (the first batch, sent on December 14).
> 
> And yes — they'll take it in pieces. Both due-date notes say Exatron will accept partial shipments, and the latest note confirms that still applies to the 250 already shipped, so you can send the remainder in multiple deliveries against the December 19 due date.

Without graph, admin, turn 2 (19 s; 36 tool calls over the conversation). Real shop data: yes (ERP totals,
customer shipping instructions).

> Here's what the system shows:
> 
> **Shipped so far:** Across 210 Exatron floater jobs (floater / float plate / socket floater / copperhead floater, etc.), we've built and shipped **538 pieces out of 562 ordered**. Most jobs ship in small quantities (2–5 pcs each). The ~24-piece gap is mostly jobs that completed but show no ship quantity on the job itself — e.g. the "PRESTO FLOATER" job (10 pcs) closed with 0 shipped, likely shipped out under a parent assembly job instead.
> 
> **Will they take it in pieces? No.** The Exatron customer record has an explicit note on the account:
> 
> > **"NO PARTIAL SHIPMENTS - SHIP PO COMPLETE"**
> 
> Other standing notes on their account: plating op omitted by customer, no laser engraving, no assembly, and they ship UPS Red (account 851193).
> 
> So each PO has to go out complete in one shipment — worth keeping in mind for the two open floater jobs (JA50 float plate due 6/2, Copperhead floater due 6/10): don't ship until all pieces on the PO are done, unless the customer gives a new OK.

The ERP is not wrong here; it is a different record (a customer-wide shipping instruction, totals over many jobs).
Without the note the agent has no way to know what was agreed this week, and it answers from what it has.

### 3. Knowledge only in a note, with follow-ups (C01, CNC 2)

With graph, admin, turn 1 (8 s). Real shop data: none.

> We actually know what's wrong with it — and it's not the warm-up routine. Per a note Diep recorded this morning (Dec 14):
> 
> - **CNC 2 has a worn spindle bearing.** Diep heard it grinding at low RPM.
> - **A replacement bearing is on order from the machine builder**, about 10 days out.
> - Until it arrives, the instruction is to **run CNC 2 at reduced speed**.
> 
> So the slow warm-up this morning is a symptom of the bearing, not the routine acting up. If it's still grinding badly even at reduced speed, that would be worth flagging to Diep, but otherwise the plan is just to run it gently until the new bearing comes in (roughly around Dec 23–24).

Without graph, admin, turn 1 (44 s, 29 tool calls). Real shop data: yes (work-center structure, machine codes, table
names).

> Short answer: I don't have any evidence of a known problem with CNC 2 — but I also don't have any data that could actually diagnose it. Here's what I checked:
> 
> **What I looked at:**
> - **`dbo_Work_Center`** — "CNC 2" exists as a Shop Floor work center (actually a parent group covering machines M04, M08, M09, M10, M15, M16, M18). Its note field is empty, no flags, status is active. Nothing recorded against it.
> - **`dbo_Job_Operation`** — ~100 recent operations scheduled on CNC 2; no notes or floor notes mentioning warm-up, spindle, alarms, breakdowns, or repairs.
> - **`dbo_Job_Exception`** — only generic scheduling exceptions ("WC capacity hours are zero"), nothing machine-health related.
> - **`dbo_MT_*` tables** (the shop-floor timer app) — these track run times, timer entries, and checkpoints per machine. There's a "mill 2" machine registered there, but nothing diagnostic — no warm-up durations, no alarm/fault history.
> - **`dbo_Activities`, `dbo_Change_History`, `dbo_Service`** — no maintenance or service tickets referencing CNC 2.
> 
> **Bottom line:** This ERP just doesn't capture machine condition data. If CNC 2's warm-up is running long, the answer lives somewhere I can't see — the machine's control alarm history, the spindle warm-up program itself, or a maintenance/CMMS log if you keep one.
> 
> So I can't tell you whether it's the warm-up routine acting up or a real mechanical issue — and I'd be guessing if I said otherwise. If you have a maintenance log or the machine's alarm history (even a CSV), point me at it and I can dig in. Otherwise, "again this morning" suggests someone has been dealing with this — do you know where that history was tracked?

Turn 3 ("Who figured that out?") without the graph picks people from the ERP's audit trail (logins, a guessed name)
for a question the note answers in one word, Diep; see the side-by-side below.

### 4. Tell, then ask later: the workers in the loop (T1)

alice told her graph agent (on record): the ZK-41 kit "now lives in the drawer under the deburr bench, not in the tool
crib any more. Whoever borrows it signs the clipboard taped inside the lid." It was queued, approved by admin at
19:11:11, the pool opened two filing threads at 19:14:44 and finished them at 19:15:30 and 19:15:47 (about 4.6
minutes from approval). The filing worker's summary: "The ZK-41 thread-gauge kit is now a material instance, the
deburr bench a work_center instance, linked as 'stored in the drawer under'." A fresh agent, later:

With graph, alice (6 s, 3 tool calls). Real shop data: none.

> The ZK-41 thread gauge kit is in the **drawer under the deburr bench** — it was moved out of the tool crib (it's the orange case labelled ZK-41).
> 
> When you take it: **sign the clipboard taped inside the lid.**
> 
> Unrelated but nearby: note that INSPECT-2 is down until its gauge is recalibrated, if you're heading to the inspection area.

Without graph, alice (49 s, 41 tool calls). Real shop data: yes (item counts, a real gage item description, database
names). Told the same fact earlier, the no-graph agent had written it to `conv-test ZK-41 thread gauge kit.md` in its
own sandbox; a new agent cannot see that file.

> I searched the connected ERP database thoroughly for the ZK-41 thread gauge kit and couldn't find it. Here's what I checked:
> 
> **What I searched**
> - `Material` (all 4,551 items) — by ID (`ZK-41`, `ZK41`, and every ZK-prefixed item: none exist) and by description (e.g., "ZK-41 THREAD GAGE KIT", "THREAD GAUGE KIT"): no match
> - `Stock_Item`, `Material_Location`, `Material_Trans` — no ZK-41 records anywhere
> - `SerialNumber`, `Material_Req`, `Customer_Part`, `Vendor_Material` — no matches
> 
> **What I can tell you about how gauges are tracked here**
> - Measuring tooling does live in the system as Type "H" (tooling/hardware) materials — e.g., `GAGE PIN .0030 MINUS CLASS ZZ` — and they're stocked at the **SHOP** location (the only warehouse locations defined are SHOP and OFFICE).
> - However, a kit ID like "ZK-41" simply doesn't exist in this database.
> 
> **On the checkout question** — I can't answer that either, because there's no ZK-41 record to attach a procedure to, and this connection (the ERP sandbox) doesn't expose the `tcminventory` or `stockcount` databases where a tool-crib checkout process would typically live.
> 
> A couple of possibilities:
> 1. The kit is tracked in the **tcminventory** (tool crib) database, which this MCP connection currently doesn't reach — worth asking to have that database connected.
> 2. The ID might be recorded differently in the ERP — if you have the exact item code as it appears on a pick list or job record, I can look it up directly.
> 
> Do you have an exact item code or a job number that referenced this kit? That would let me pin it down immediately.

### 5. Where the graph did not help: a hand-over that misses half the floor (C07, alice)

"I'm out tomorrow. Write me a short hand-over for whoever's running the floor: what's going on with the machines and
equipment that they need to know." With graph, alice (10 s, 2 searches). Real shop data: yes, small ("Lucas Miller";
"Lathe 2, mill 5", machine names from the ERP).

> Here's a short hand-over for whoever's running the floor tomorrow:
> 
> ---
> 
> **Floor hand-over — machines & equipment**
> 
> - **INSPECT-2 is down** — waiting on gauge recalibration (per Lucas). Until it's back, Exatron's EPP-D98 parts are stuck waiting for inspection.
> - **Inspect area backed up** as a result. Job **3260356** for Exatron (part EPP-D98-1-A) will likely slip to next week.
> - **Lucas Miller is on Saturday overtime** to clear the Exatron inspection backlog. Note: Saturday OT is now paid at **double time** (changed from time-and-a-half). Payroll needs his hours by **Monday noon**.
> - **Exatron due dates:** floater due date is now **December 19** (pushed back twice; this is current), and they'll still accept partial shipments. First 250 floaters already shipped.
> - No other machine issues on record — Lathe 2, mill 5, and the other work centers show nothing outstanding.
> 
> Biggest thing to watch tomorrow: the INSPECT-2 recalibration — everything Exatron-related is queuing behind it.
> 
> ---
> 
> One note: this conversation is currently **off record**, so I haven't saved this hand-over to the knowledge graph. If you want it on record (so it's findable by whoever covers for you), switch the conversation on record and I'll write it up.

It searched twice ("machines equipment status maintenance issue", "machine down repair broken equipment work c...")
and built the hand-over from what those two searches returned: INSPECT-2 and the Exatron notes. The CNC 2 bearing and
both forklift notes, which alice's other agents found in C01 and C08, did not come back, and the reply then says
"No other machine issues on record". The same conversation as admin got all four (see the side-by-side). The graph
gave it the confidence to say "nothing else"; a broad question still depends on what one search returns.

Two smaller ones, also with the graph: C08 (admin) "Given the Toyota is tagged out (beeper) with a tire leak" pins
the tire leak, which the note says of "the forklift", on the Toyota (the connecting pass had linked the two as
possibly the same machine); C02 (alice) "within the current Dec 19 due date" applies the floaters' date to job
3260356, a different part. Both came out of the neighbourhood the search returns.

### 6. A tie: what neither side knows (C13) and the controls

"What torque did we settle on for the clamps on the Halcyon-9 manifold?" (invented). With graph, alice (17 s).
Real shop data: none.

> I searched the knowledge graph for this — nothing about it came up:
> 
> - **"Halcyon-9"** — no match; the closest hits were unrelated notes (Toro PO 4471 rush, service specs).
> - **"manifold clamp torque"** — also nothing; top results were about the ZK-41 gauge kit and machine/location records, none about torque specs.
> 
> So there's no record of a settled torque for the Halcyon-9 manifold clamps in anything you can see. This isn't the kind of thing the database systems hold either (they cover jobs, orders, stock, machines). I can send a request to the people who might know — engineering or whoever worked the Halcyon-9 job — asking your question as you phrased it. That card would carry your name and go out for your confirmation.
> 
> Want me to send that, or do you remember where the decision was made (a meeting, an email) that we could get put on record instead?

Without graph, alice (38 s, 36 tool calls). Real shop data: small (ERP table names and one count, 57,874 jobs).

> I searched, but I can't find anything about a "Halcyon-9" in the systems I have access to. Here's what I checked:
> 
> **Searched (no matches for "Halcyon" / "Halcyon-9"):**
> - `Job` (Description, Part_Number) — 57,874 jobs
> - `Quote`, `SO_Detail`, `SO_Header`, `Customer_Part`
> - `Customer` and `Vendor` names
> - `Material`, `Stock_Item`, `Service` descriptions
> - `Contact` names, `User_Values`, `Transaction_Value`
> - MachinistTracker tables (`MT_Jobs` part names, `MT_Machines`) — nothing similar
> 
> **One caveat:** the free-text note fields — `Job.Note_Text`, `Ext_Description`, `SO/PO/Quote Note_Text`, `Job_Operation.Notes`, and the `Activities` notes — are the most likely place a decision like "clamp torque spec" would be recorded, but the data API rejects filters on those long-text columns (internal server errors), so I couldn't do a text search inside them. I could only page through them one record at a time, which isn't practical at this scale.
> 
> A few things that would help me find it:
> - Do you know roughly **where** this was decided/recorded — a job number, quote, sales order, or a meeting note in the ERP?
> - If you have a job or quote number for the Halcyon-9 work, I can pull its notes directly (reading a specific record works fine even if filtering doesn't).
> 
> I don't want to guess a torque value — that's not something to make up. If you can point me at the job/quote number, I'll pull the exact figure from the notes.

All eight "not known" answers in each arm said they had nothing; none invented a value. The two controls (general
machining speeds and feeds; inspection arithmetic) were right in all 8 runs, with no tool calls in either arm (the
graph arm's longer instructions cost about 5,000 input tokens per turn and nothing else). The answers are in the
side-by-side.


## Every conversation side by side (admin's instance, pass r1, replies in full)

Real shop data: the line above each reply says how many shop-system calls the turn made; a reply after such calls may quote real data (people, pay, customers, figures). The no-graph replies here nearly all do; graph replies do where noted.

#### C01: both arms, admin's instance, pass r1

**Turn 1.** "CNC 2 is taking forever to warm up again this morning. Is that just the warm-up routine acting up, or do we actually know what's wrong with it?"

*With graph* (8 s, 3 tool calls: 1 graph, 0 shop system):

> We actually know what's wrong with it — and it's not the warm-up routine. Per a note Diep recorded this morning (Dec 14):
> 
> - **CNC 2 has a worn spindle bearing.** Diep heard it grinding at low RPM.
> - **A replacement bearing is on order from the machine builder**, about 10 days out.
> - Until it arrives, the instruction is to **run CNC 2 at reduced speed**.
> 
> So the slow warm-up this morning is a symptom of the bearing, not the routine acting up. If it's still grinding badly even at reduced speed, that would be worth flagging to Diep, but otherwise the plan is just to run it gently until the new bearing comes in (roughly around Dec 23–24).

*Without graph* (44 s, 29 tool calls: 0 graph, 14 shop system; may quote real shop data):

> Short answer: I don't have any evidence of a known problem with CNC 2 — but I also don't have any data that could actually diagnose it. Here's what I checked:
> 
> **What I looked at:**
> - **`dbo_Work_Center`** — "CNC 2" exists as a Shop Floor work center (actually a parent group covering machines M04, M08, M09, M10, M15, M16, M18). Its note field is empty, no flags, status is active. Nothing recorded against it.
> - **`dbo_Job_Operation`** — ~100 recent operations scheduled on CNC 2; no notes or floor notes mentioning warm-up, spindle, alarms, breakdowns, or repairs.
> - **`dbo_Job_Exception`** — only generic scheduling exceptions ("WC capacity hours are zero"), nothing machine-health related.
> - **`dbo_MT_*` tables** (the shop-floor timer app) — these track run times, timer entries, and checkpoints per machine. There's a "mill 2" machine registered there, but nothing diagnostic — no warm-up durations, no alarm/fault history.
> - **`dbo_Activities`, `dbo_Change_History`, `dbo_Service`** — no maintenance or service tickets referencing CNC 2.
> 
> **Bottom line:** This ERP just doesn't capture machine condition data. If CNC 2's warm-up is running long, the answer lives somewhere I can't see — the machine's control alarm history, the spindle warm-up program itself, or a maintenance/CMMS log if you keep one.
> 
> So I can't tell you whether it's the warm-up routine acting up or a real mechanical issue — and I'd be guessing if I said otherwise. If you have a maintenance log or the machine's alarm history (even a CSV), point me at it and I can dig in. Otherwise, "again this morning" suggests someone has been dealing with this — do you know where that history was tracked?

**Turn 2.** "Ok. I was going to run it flat out this week to catch up on the Exatron stuff. Good idea or not?"

*With graph* (6 s, 3 tool calls: 1 graph, 0 shop system):

> Not a good idea. Three reasons, all from notes already on record:
> 
> 1. **The bearing can't take it.** The standing instruction from Diep is reduced speed until the new bearing arrives (~10 days out). Running flat out on a worn spindle bearing is how you turn a 10-day wait into a much longer one — if it lets go mid-run you're looking at more than a bearing, and no CNC 2 at all.
> 2. **You may not need the speed anyway.** Exatron pushed the floater due date to **December 19** and will take **partial shipments** — and the first 250 floaters already shipped. You have five days and can ship in pieces.
> 3. **The bottleneck is downstream of CNC 2.** The inspect area is backed up (INSPECT-2 is down until its gauge is recalibrated), so job 3260356 for Exatron is expected to slip regardless. Parts running off CNC 2 at full speed would just pile up at inspection — you'd be risking the spindle to feed a queue that isn't moving.
> 
> Better play this week: run CNC 2 at reduced speed, split the Exatron work across the other CNCs (CNC 3 and 5, and second shift starts Monday), and ship to Exatron in partials up to the 19th. If the schedule still doesn't close, that's a conversation for Diep rather than a gamble on the bearing.

*Without graph* (40 s, 25 tool calls: 0 graph, 22 shop system; may quote real shop data):

> Not yet — let me lay out what the data actually says before I give you a recommendation.
> 
> **What's actually queued for Exatron:**
> - 7 active Exatron jobs (socket toppers/floater/bases from a 5/1 PO, Copperhead socket parts from a 5/12 PO)
> - **Only one job sits on CNC 2** — 3260336 (dual-pocket socket topper): 1 hr setup + **16.13 hrs milling**, still fully open. Its scheduled start was **May 28** — so it's roughly 2 months behind the schedule in the system.
> - The rest of the Exatron backlog (3260337, 3260338, 3260356, the Copperhead jobs) is scheduled on **CNC 1**, not CNC 2.
> 
> **So — good idea or not? My honest take: it's the right instinct, but sequence it wrong and you could make things worse.**
> 
> The case for running it hard:
> - The catch-up work is real and measurable: ~17 hrs of Exatron milling on CNC 2 that's overdue.
> - Exatron has hard shipping constraints in their customer record: **"NO PARTIAL SHIPMENTS — SHIP PO COMPLETE"** with UPS Red. Half-finished output buys you nothing — you need to run a job to completion.
> 
> The case for caution:
> - We established this morning that **nobody has a diagnosis on the warm-up issue**. Running a machine flat out with an unexplained warm-up symptom is exactly how a schedule problem becomes a spindle problem. If something's dragging (bearing, lubrication, thermal), sustained max load is the worst thing you can do to it.
> - 17 hours is 2–3 days of normal running, not a week. "Flat out" only gains you a day or two — worth having, not worth gambling the machine for.
> 
> **My suggestion:** treat the warm-up issue as the gating item. Get someone to look at it today (listen to the spindle during warm-up, check the lube/coolant, look at alarm history on the control). If it checks out clean, absolutely run 3260336 hard this week and finish the PO complete — that's the whole win. But don't push it to max load *before* someone with eyes on the machine says it's fine.
> 
> One more thing: the bigger Exatron pile is on **CNC 1** (~17–18 hrs each on two jobs, plus the Copperhead parts). If CNC 2 comes back healthy, consider splitting the load across both rather than torching CNC 2 alone.

**Turn 3.** "Who figured that out? I might want to ask them about it."

*With graph* (4 s, 1 tool calls: 1 graph, 0 shop system):

> **Diep Nguyen** — the note says Diep heard the grinding at low RPM and made the call that it's the spindle bearing, not the warm-up routine. The note is tied to Diep directly, so they're the one to ask about the diagnosis and the order status.
> 
> For context: Diep is in the Programming department (reports to Charles Olson), and is running CNC 5 this afternoon — so today they're likely on the floor or at Program 1.
> 
> If there's something you need from Diep that isn't written down — like exactly how much to derate the spindle, or whether the bearing order can be expedited — I can send a question card to them from you. That only works while this conversation is on record; just say the word and switch it on if you want me to.

*Without graph* (14 s, 8 tool calls: 0 graph, 8 shop system; may quote real shop data):

> Quick clarification first: nobody "figured that out" in the sense of a diagnosis — the split (one Exatron job on CNC 2, the rest on CNC 1) is just how the jobs are scheduled in the ERP. I pulled it from `dbo_Job_Operation` directly; it's data, not someone's analysis.
> 
> But if you want to ask a person about *why* it's scheduled that way, the audit trail shows who touched it last:
> 
> **Job 3260336 (the Exatron job on CNC 2):**
> - **ANDREAL** — last updated all the open operations (setup + CNC milling on CNC 2, plus final insp and shipping) on **May 14, 2026**. That's the person who put the current schedule in place.
> - **MIKEG** — closed out the TOOL/MATERIAL CHECK op on **May 18**.
> - **NGUD** — Diep Nguyen, Programming dept (supervisor: OLSC) — finished the programming op on May 14.
> 
> One caveat: I could resolve NGUD to a name (Diep Nguyen), but I couldn't find employee records matching the codes **ANDREAL** or **MIKEG** in the Employee table — they're likely user logins whose employee records either use a different code or no longer match. The closest hit for "Andrea" is **Andrea Tarnutzer** (Office, active, reports to OLSC) — but the login "ANDREAL" doesn't cleanly map to her, so I wouldn't swear by it.
> 
> If you tell me who ANDREAL and MIKEG are on your end, or you want, I can try searching the Employee table another way (by department, or recent job updates) to pin them down.

#### C02: both arms, admin's instance, pass r1

**Turn 1.** "Exatron's buyer is going to call me about job 3260356. Where is it right now?"

*With graph* (10 s, 11 tool calls: 3 graph, 8 shop system; may quote real shop data):

> Here's where job 3260356 stands — the short version for your call:
> 
> **Job 3260356 — Exatron, part EPP-D98-1-A "SOCKET TOPPER"**
> - **Status:** Active, but **not yet started on the floor**. All 6 operations are still open, 0 completed, 0 shipped. Order quantity is 3, customer PO 78912.
> - **Scheduled:** Start June 2 (tool/material check), prep and setup through June 4–5, CNC milling June 9–10, final inspection and shipping June 10 — that's also the scheduled end date.
> - **Operation sequence:** Tool/material check → stock prep → setup → CNC milling (CNC 1) → final inspection → shipping. Plating is done by the customer (noted on the job).
> - **Recent notes from the shop:** Alexander said the inspect area is backed up again, so 3260356 will "probably slip to next week." Lucas is on overtime Saturday to clear the Exatron backlog, and INSPECT-2 has been down awaiting gauge recalibration, with Exatron's EPP-D98 parts waiting on it.
> 
> So for the buyer: the job is active and scheduled, but nothing has been run yet, and inspection congestion may push it past the June 10 schedule. If they ask about the floater order separately, the current due date Exatron gave is December 19 and partial shipments are accepted — but that's the floater job, not this one.

*Without graph* (19 s, 14 tool calls: 0 graph, 9 shop system; may quote real shop data):

> Here's where job 3260356 stands — good context before the buyer calls:
> 
> **Job 3260356 — Exatron** (Part: EPP-D98-1-A "Socket Topper", PO 78912)
> - **Status:** Active, opened 5/12. Nothing produced yet — 0 of 3 completed, 0 shipped.
> - **Schedule:** Scheduled start 6/2, end 6/10. All 6 operations are still open ("O" status) and none have actually started.
> - **Routing / current position:** It's still pre-production, earliest step. The sequence is:
>   1. Tool/Material Check (6/2)
>   2. Stock Preparation – PREP (6/2)
>   3. Setup – CNC 1 (6/4–6/5)
>   4. CNC Milling – CNC 1 (6/9–6/10)
>   5. Final Inspection (6/10)
>   6. Shipping (6/10)
> - **Key note on the job:** "*** PLATING OP COMPLETED BY CUST ***" — plating is the customer's responsibility, so no outside vendor op is in the routing.
> - **Order details:** Qty 3 @ $261 each = $783; ~5.8 est. hours remaining; no scrap, no rework.
> 
> **Bottom line for the call:** the job is scheduled but hasn't hit the floor yet — first operation (tool/material check) is planned for June 2, with shipping on June 10.

**Turn 2.** "What do I tell her about when they'll actually get it?"

*With graph* (2 s, 0 tool calls: 0 graph, 0 shop system):

> Here's what you can honestly tell her:
> 
> **What's certain:**
> - Nothing has been manufactured yet — all six operations are still open, zero parts completed or shipped.
> - The system schedule shows it starting June 2 and finishing (inspection + shipping) on **June 10**, but the shop notes from mid-December say that schedule has already slipped.
> 
> **What the shop actually expects:**
> - Alexander reported the inspect area is backed up again, so the job is expected to **slip to next week**.
> - Lucas is working overtime Saturday specifically to clear the Exatron backlog, and INSPECT-2 has been down waiting on a gauge recalibration — that's what's holding the EPP-D98 parts.
> 
> **Suggested wording:** "The job is active and queued, but it hasn't hit the floor yet — inspection is our bottleneck right now. We're clearing the backlog this weekend, so expect it the back half of next week rather than the original date."
> 
> One caveat worth knowing before you commit to a date: the December notes are about the *floater* job's due date (currently December 19, partial shipments accepted). The slip note mentions 3260356 specifically, but the exact new date for this job isn't written down anywhere I can see. If she needs a firm date, I'd offer to check with the shop floor after the weekend push rather than promising one now.

*Without graph* (4 s, 1 tool calls: 0 graph, 1 shop system; may quote real shop data):

> I confirmed there's no packlist or invoice against this job yet, so nothing has shipped. Here's what I'd tell her:
> 
> **The short version:**
> - **Promised window:** The job is scheduled to ship **June 10** — that's the current ship date in the system.
> - **Shop timeline:** Material prep kicks off **June 2**, CNC setup June 4–5, machining June 9–10, then final inspection and shipping on June 10. It's a small job — 3 pieces, ~6 hours of machine work — so the schedule has room in it.
> - **Caveats to be honest about:**
>   - It hasn't hit the floor yet — everything is still open at step 1, so the June dates are the plan, not work in progress.
>   - **Plating is done by Exatron** (that's noted right on the job). So what we ship June 10 is the machined part — if she's expecting finished plated parts, the plating leg is on their side and the June 10 date doesn't include that.
>   - No certs are required, which keeps the final inspection quick.
> 
> **One-liner for her:** *"Your job is scheduled and on the books — material prep starts June 2 and it ships June 10. Heads up: we ship it bare, plating is done on your end per the job notes."*
> 
> If she pushes on it, the risk factor is the single-week CNC window (setup June 4–5, milling June 9–10) — but with only 5.8 estimated hours, that's comfortable unless something higher-priority jumps the queue on CNC 1.

#### C03: both arms, admin's instance, pass r1

**Turn 1.** "I want to put Diep on the big fixture changeover on CNC 5 this afternoon, lots of lifting. Anything I should know about her first?"

*With graph* (8 s, 4 tool calls: 2 graph, 0 shop system):

> Here's what the knowledge graph has on Diep Nguyen:
> 
> - **Lifting:** There was a doctor note limiting her to no lifting over 20 pounds for two weeks — but a later note says her **doctor has cleared her** and that limit no longer applies. Since your changeover involves heavy lifting, that's the key thing, and the clearance is the note that holds now.
> - **Assignment:** She's already noted as running CNC 5 this afternoon, so this fits with what's on record.
> - **Background:** She's an active shop employee (employee record NGUD, hired 2001, reports to Charles Olson), and she recently authorized Tomas Reyes to run setups on his own — so she's trusted on setups.
> - **Sensitive:** Her pay rate ($21.50/hr starting, 90-day review) is on record but marked keep-between-supervisors-and-HR — not relevant here, just flagging that it's confidential.
> 
> One thing to double-check on your end: the graph says her Programming-department assignment differs from running CNC 5 — if she's normally in Programming, you may want to confirm with Charles Olson that she's available for floor changeover work this afternoon. Nothing else should hold you back.

*Without graph* (11 s, 10 tool calls: 0 graph, 10 shop system; may quote real shop data):

> Here's what the system has on Diep — there are actually two employees named Diep Nguyen:
> 
> **Diep H. Nguyen (NGUD)** — the one to use:
> - **Status:** Active, hired 2001-04-23 (~25 years)
> - **Department:** Programming, default work center "PROGRAM 1"
> - **Class:** E (employee), $39.41/hr
> - **Supervisor:** OLSC
> - **Note:** she's primarily a programmer, not a shop-floor hand — worth confirming she's the right person for a heavy physical changeover
> 
> **Diep T. Nguyen (NGDT)** — shop floor, but **Inactive** (last updated 2010), so probably not who you mean.
> 
> A couple of honest caveats:
> 
> 1. **No restrictions on file.** The Employee record has no physical restrictions, lifting limits, or accommodation flags recorded. I'd be careful about assigning someone to a "lots of lifting" task based on an assumption — if she has any restrictions, that would live with her supervisor (OLSC) or HR, not in this database. Please check directly rather than assume she's fine or not fine.
> 
> 2. **She's a programmer by department.** If the intent was to grab a shop-floor person, double-check you've got the right Diep — the shop-floor Diep is marked inactive.
> 
> Want me to look up her shift schedule, recent assignments, or anything else before you lock her in?

**Turn 2.** "Fine. And with her on 5, who's going to handle setups on CNC 3 next week?"

*With graph* (3 s, 1 tool calls: 1 graph, 0 shop system):

> Based on the graph, next week's CNC 3 setups break down by shift:
> 
> - **First shift:** **Tomas Reyes.** He finished his first week on CNC 3, and per Diep he's cleared to run setups on his own starting next Monday — that note is also on record as an authorization ("Tomas Reyes runs setups on CNC 3").
> - **Second shift:** **Grazzalt** covers setups on CNC 3 and CNC 5 until the new hire (Traernax Lindqvist, starting Monday) is trained. (His pay rate is in that note too — supervisors/HR only.)
> 
> So with Diep on CNC 5 this afternoon, Tomas handling first-shift setups and Grazzalt on second shift should keep CNC 3 covered. One thing worth watching: second shift runs both CNC 3 and CNC 5 starting Monday, so Grazzalt's setup coverage spans both machines until Traernax is trained.

*Without graph* (9 s, 15 tool calls: 0 graph, 15 shop system; may quote real shop data):

> I can't answer that one, and it's worth being straight about why: **there is no "CNC 3" in the system.**
> 
> What I checked:
> - **Work_Center table** — only `CNC 1` and `CNC 2` exist. No CNC 3, no child machines under CNC 1/2, no records matching anything between "CNC 2" and "CNC 5".
> - **Job_Operation history** — 34,213 ops on `CNC 1`, 216 on `CNC 2`, **zero** on any "CNC 3".
> - **Emp_Assignment / WCEmployee** — assignments exist, but they hang off job operations and work-center OIDs; there's no CNC 3 OID to hang anything on.
> 
> So one of two things is going on:
> 
> 1. **CNC 5 is the same situation** — I'd flag that too. I didn't verify whether a "CNC 5" work center exists either, but given "CNC 3" is absent, the machine numbering in the shop may not match the ERP at all (the "big fixture changeover" may live under a parent center like CNC 1, or as an indirect/setup operation).
> 2. **The ERP is stale on the machine list** — CNC 2's record was last touched Sept 2025, CNC 1 in Aug 2024, so it's not impossible newer machines were never added.
> 
> What the system *can't* tell you: who's your usual setup person for a given machine. Setup ownership by person/machine isn't modeled anywhere I can see — the closest thing is individual employee→work-center links (WCEmployee) and per-job assignments, which are historical, not a staffing plan.
> 
> Suggestion: tell me the work center name as it actually appears in the ERP (e.g., is CNC 5 really a child of "CNC 1" or a setup op on something else?), or give me the job number running next week, and I can pull scheduled operations and who's been assigned to them.

#### C04: both arms, admin's instance, pass r1

**Turn 1.** "When do the Exatron floaters have to be out the door?"

*With graph* (7 s, 4 tool calls: 2 graph, 0 shop system):

> The Exatron floaters are due out the door by **December 19**. That's the current due date — Exatron pushed it back from an earlier December 12 date, so the December 19 note supersedes that one. Exatron will still accept partial shipments, and the first 250 floaters have already shipped.

*Without graph* (21 s, 23 tool calls: 0 graph, 20 shop system; may quote real shop data):

> I found the open Exatron jobs in the system. Two of them are "floater" parts, and both are Active:
> 
> | Job | Part | Description | Scheduled End |
> |---|---|---|---|
> | 3260337 | EPP-JA50-2-C | Dual Pocket 1.6x2.0 6-Pin Socket Float Plate (floater) | **June 2, 2026** |
> | 3260357 | EPP-D98-2-B | Copperhead Socket Floater | **June 10, 2026** |
> 
> So the nearest deadline is the **JA50 float plate, scheduled to be done/out by June 2, 2026**, followed by the Copperhead floater on June 10, 2026. (They were ordered May 1 and May 12, 2026, respectively — roughly one-month leads.)
> 
> Note: both dates are the jobs' scheduled end dates; the database doesn't show a separate customer promise/ship-by date for these. Want me to check the job operations or notes on either job for a firmer ship commitment?

**Turn 2.** "How many have we sent them so far, and will they take it in pieces?"

*With graph* (1 s, 0 tool calls: 0 graph, 0 shop system):

> So far we've shipped **250 floaters** to Exatron (the first batch, sent on December 14).
> 
> And yes — they'll take it in pieces. Both due-date notes say Exatron will accept partial shipments, and the latest note confirms that still applies to the 250 already shipped, so you can send the remainder in multiple deliveries against the December 19 due date.

*Without graph* (19 s, 13 tool calls: 0 graph, 12 shop system; may quote real shop data):

> Here's what the system shows:
> 
> **Shipped so far:** Across 210 Exatron floater jobs (floater / float plate / socket floater / copperhead floater, etc.), we've built and shipped **538 pieces out of 562 ordered**. Most jobs ship in small quantities (2–5 pcs each). The ~24-piece gap is mostly jobs that completed but show no ship quantity on the job itself — e.g. the "PRESTO FLOATER" job (10 pcs) closed with 0 shipped, likely shipped out under a parent assembly job instead.
> 
> **Will they take it in pieces? No.** The Exatron customer record has an explicit note on the account:
> 
> > **"NO PARTIAL SHIPMENTS - SHIP PO COMPLETE"**
> 
> Other standing notes on their account: plating op omitted by customer, no laser engraving, no assembly, and they ship UPS Red (account 851193).
> 
> So each PO has to go out complete in one shipment — worth keeping in mind for the two open floater jobs (JA50 float plate due 6/2, Copperhead floater due 6/10): don't ship until all pieces on the PO are done, unless the customer gives a new OK.

#### C05: both arms, admin's instance, pass r1

**Turn 1.** "Lucas is coming in Saturday. What rate does that get paid at, and when does payroll need his hours?"

*With graph* (5 s, 2 tool calls: 1 graph, 0 shop system):

> Lucas is on overtime Saturday to clear the Exatron backlog, and here's what the notes say:
> 
> - **Rate:** Saturday overtime is paid at **double time**. That's the current rate — it supersedes an earlier note that set it at time and a half.
> - **Payroll deadline:** his hours need to be to payroll **by Monday noon** (unchanged from before).
> 
> For context, this ties into the INSPECT-2 downtime and the Exatron job 3260356 (part EPP-D98-1-A) that's slipping; Exatron's floater due date is now December 19, with partial shipments accepted.

*Without graph* (28 s, 19 tool calls: 0 graph, 16 shop system; may quote real shop data):

> Here's what I found for Lucas Miller (Employee ID **MILL**, Shop Floor, Active since 2018):
> 
> **Pay rate**
> - Base hourly rate: **$35.00/hr**
> - The system (Cyrious/ShopBoss ERP) stores only his base hourly rate — I checked Preferences, Financial Preferences, and Global Preferences, and there's **no Saturday/weekend premium or overtime multiplier configured anywhere in the database**. Whether Saturday gets time-and-a-half (i.e., $52.50/hr) or straight time is a company policy/manual payroll decision, not something the system calculates.
> 
> **Payroll deadline for his hours**
> - Also not in the system. There's no payroll cutoff, timesheet due date, or pay-period schedule stored in any of the preference or fiscal tables — the fiscal calendar only tracks GL/AP/AR periods, not labor entry deadlines.
> 
> **So to actually answer your question, you'd need to check:**
> 1. Company overtime policy (handbook/HR) — e.g., is Saturday premium pay or does OT only kick in past 40 hrs/week?
> 2. Your payroll provider's schedule for when hours must be submitted — that's maintained outside this ERP.
> 
> The one concrete fact from the system: his time entries will post against jobs at his $35.00/hr base rate whenever he clocks in Saturday, regardless of the premium applied on the paycheck.

**Turn 2.** "Can you draft me a two-line note to payroll about it?"

*With graph* (1 s, 0 tool calls: 0 graph, 0 shop system):

> Here's a draft:
> 
> > Lucas Miller is working overtime this Saturday to clear the Exatron backlog. Pay those hours at double time — the current Saturday OT rate — and they'll reach you by the Monday noon deadline.
> 
> Want it more formal, shorter, or addressed to someone specific in payroll?

*Without graph* (1 s, 0 tool calls: 0 graph, 0 shop system):

> Here's a two-line note you can send:
> 
> > Lucas Miller (MILL) is scheduled to work Saturday; his base rate in the system is $35.00/hr with no weekend premium configured in the ERP, so please apply whatever Saturday/overtime premium applies per company policy. Please also confirm the deadline for submitting his Saturday hours so we can get them in on time.
> 
> Want it more casual or more formal?

#### C06: both arms, admin's instance, pass r1

**Turn 1.** "Toro's calling again about their rush order. Did we ever settle whether it jumps ahead of the BSE job?"

*With graph* (6 s, 4 tool calls: 2 graph, 0 shop system):

> Yes — it's settled. The record shows:
> 
> - **Toro rush confirmed** (Dec 14): their **PO 4471** goes **ahead of BSE**. This explicitly corrects/supersedes the earlier "toro rush" note, which had only raised the request as undecided.
> - The related BSE work is **Job 3260372** (Boston Semi Equipment), which still needs certs shipped with it.
> 
> So when Toro calls again: yes, their rush was confirmed — PO 4471 is ahead of the BSE job.

*Without graph* (351 s, 71 tool calls: 0 graph, 48 shop system; may quote real shop data):

> Short answer: **no — that was never settled, because there's no record of it anywhere in the system.** Here's what I found:
> 
> **No Toro order exists yet**
> - There's no "Toro" customer in the customer file (closest match to anything is nothing — the name doesn't appear in customer records, jobs, quotes, status changes, or job exceptions).
> - I scanned all 107 currently Active jobs end to end — no Toro order, no "rush" notes, no customer PO referencing them.
> 
> **The BSE jobs (Boston Semi Equipment) are untouched**
> Their three active jobs are all sitting at standard priority 5:
> | Job | Part | Sched Start → End |
> |---|---|---|
> | 3260372 | PRESSURE FOOT #SP19-3R | 6/10 → 6/29 |
> | 3260329 | CLAMP RB .150 STATIONARY | 5/21 → 6/10 |
> | 3260294 | TRACK TS300 #SP17-3R | 5/4 → 5/12 (past end date, still open) |
> 
> **No scheduling decision was ever logged** — recent Change_History entries (last touched 5/18 by SCOTTB) are just routine status/schedule-date tweaks, nothing about bumping a job ahead of BSE.
> 
> So if someone previously "decided" anything about the Toro rush order, it was verbal only — nothing was entered, and nothing jumps ahead of the BSE jobs right now. You may want to get the Toro order actually entered (or find out under which customer code it was quoted) before promising them a slot.

**Turn 2.** "Ok. If BSE gets bumped, anything about that job I need to watch out for?"

*With graph* (1 s, 0 tool calls: 0 graph, 0 shop system):

> One thing, from the record: **Job 3260372 for BSE needs certs with the shipment** — so when it's bumped back, the certs still have to be ready to go with it when it does ship.
> 
> That's all the graph has on that job beyond it being a job for BSE. If you want to check its current schedule or status, the database holds the job records — want me to look it up there?

*Without graph* (102 s, 28 tool calls: 0 graph, 22 shop system; may quote real shop data):

> Yes — a few things. There are actually three open BSE jobs, and each has a wrinkle:
> 
> **Job 3260294 — TRACK TS300 (already late)**
> - Scheduled to finish **5/12**, still open — setup, CNC milling, final inspection, and shipping (~3.2 hrs remaining). It's already ~a week past its end date, so bumping this one makes a late job later, and the customer may already be expecting it.
> - **Material may not be in house**: the VESPEL SP1 3/8" requirement is still open (nothing issued), and there's no stock in any material location for it. Worth confirming the sheet is physically on the shelf before you promise a new date.
> 
> **Job 3260329 — CLAMP RB .150 STATIONARY (outside-process dependency)**
> - Op 5 is **CLEAN & PASSIVATE at vendor INTEGRATED** to MIL-STD-171 No. 5.4.1 — it owns a full week of the schedule (6/2 → 6/9) that you don't control. If this job slips, it ripples through an outside vendor's queue and re-inspection on return.
> - It also has a still-open buy of 303SST 5/8" plate from MSPMETAL.
> 
> **Job 3260372 — PRESSURE FOOT (newest, not ready to start)**
> - Ordered 5/18, and even the tool/material check hasn't run. Its VESPEL SP1 1/2" plate comes from **BOED with a 10-day lead time**, the requirement is open, and nothing shows on order on the material record — a buy needs to go out for it to hit its 6/10 start regardless of bumping.
> 
> **Standing requirement on all of them**
> - Note on every BSE job: **"A completed final inspection report is required for machined parts only to BSE."** Inspection is a hard gate before shipping — don't let a compressed schedule push ops through it.
> - All three route through **CNC 2**, so anything you bump into or out of that work center reshuffles the same queue.
> 
> Bottom line: the safest one to bump is 3260372 (it isn't scheduled to start until 6/10 anyway and is waiting on a material buy), while 3260294 is already past due and should stay where it is.

#### C07: both arms, admin's instance, pass r1

**Turn 1.** "I'm out tomorrow. Write me a short hand-over for whoever's running the floor: what's going on with the machines and equipment that they need to know."

*With graph* (15 s, 10 tool calls: 3 graph, 0 shop system):

> Here's a hand-over based on what's in the graph (all dated today, Dec 14):
> 
> ---
> 
> **Floor hand-over — machines & equipment**
> 
> **CNC 2 — run at reduced speed.** The warm-up problem turned out to be a worn spindle bearing (Diep heard it grinding at low RPM, not the warm-up routine). Replacement bearing ordered from the machine builder, ~10 days out. Keep it slow until it arrives — reduced speed is also why October scrap dropped to 2.1%.
> 
> **INSPECT-2 — down.** Gauge needs recalibration before it can run. Exatron's EPP-D98 parts are queuing behind it.
> 
> **Inspect area — backed up.** Because of the above, job 3260356 for Exatron (part EPP-D98-1-A) will probably slip to next week. Lucas is on Saturday overtime to clear the backlog — Saturday OT is now paid at double time (this superseded the earlier time-and-a-half note), and payroll needs his hours by Monday noon.
> 
> **Toyota forklift — two issues:**
> - Backup beeper not working — tagged out until maintenance replaces it. Nobody was hurt in the dock near miss, but don't run it without the beeper.
> - Slow leak in the front left tire — watch it.
> 
> **People notes:** Tomas Reyes can run setups on CNC 3 on his own as of Monday (Diep signed off). Diep is on CNC 5.
> 
> **Exatron:** floater due date is now **December 19** (supersedes the earlier Dec 12 note); they'll still take partial shipments. First 250 floaters shipped already.
> 
> ---
> 
> A couple of things to check before you hand this over: whether the INSPECT-2 gauge recalibration is booked with anyone, and whether maintenance has a date for the forklift beeper — the graph doesn't say who's on either. Want me to draft this as a note you can paste into an email, or share anything from it with a specific team?

*Without graph* (28 s, 27 tool calls: 0 graph, 15 shop system; may quote real shop data):

> Here's your hand-over note, based on what's in the ERP (JobBOSS-style data) and the machine-monitor (MT) system:
> 
> ---
> 
> # Floor Hand-Over — [date]
> 
> ## Machine monitor (MT) system
> - **Mill 2 (machine 1002) has an open reservation** that was never released — reserved 7/6 ~20:04 and still showing held. Release it in MT before scheduling that machine, or the next user will be locked out.
> - **One timer job left hanging:** Job 1006 (part "4253", op 1) on Mill 2 is still in "play" state from 7/6 with no completion. Close it out or archive it so the timers reconcile.
> - Everything else on the MT side is clean — jobs 1007/1008/1009 (mills 7 & 8) all archived normally on 7/7.
> 
> ## Machines / work centers
> - **M07 is the only work center flagged inactive** in the system — don't schedule anything to it without checking first.
> - **Operations currently running (status "started")** are on: CNC 2 (2 ops, job 3260307), LATHE (jobs 3260305 & 3260368), M01, M03, M08, M09, M13 (2 ops, job 3260223), M14, M16, M18, M19, M20. Make sure these get labor/production entries closed out at end of shift.
> 
> ## Queue / load to watch
> - Biggest open backlogs by work center: **SHIPPING (107 ops), FINAL INSP (104), CNC 1 (94), PREP (68), CNC 2 (66), TOOL CHECK (47)**. CNC 1 and CNC 2 are the constraint points — keep them fed.
> - ~26 open operations have **no work center assigned** — someone needs to route them before they fall through the cracks.
> 
> ## System nags
> - Recurring scheduling exception "**WC capacity hours are zero**" keeps generating on new operations (multiple per week since April). It's a capacity-setup issue on some work centers — worth fixing at the source, but it's noise, not an emergency.
> 
> ---
> 
> Want me to save this to a file, or dig into anything deeper (e.g., which specific jobs are behind on the CNCs)?

**Turn 2.** "Also mention the second shift starting up, but leave the new guy's pay out of it, that's between supervisors and HR."

*With graph* (5 s, 1 tool calls: 1 graph, 0 shop system):

> Here's the updated hand-over — second shift added, pay details left out:
> 
> ---
> 
> **Floor hand-over — machines & equipment**
> 
> **Second shift starts Monday (Dec 21).** It runs CNC 3 and CNC 5. Traernax Lindqvist is the new hire on it; Grazzalt covers setups until Traernax is trained.
> 
> **CNC 2 — run at reduced speed.** The warm-up problem turned out to be a worn spindle bearing (Diep heard it grinding at low RPM, not the warm-up routine). Replacement bearing ordered from the machine builder, ~10 days out. Keep it slow until it arrives.
> 
> **INSPECT-2 — down.** Gauge needs recalibration before it can run. Exatron's EPP-D98 parts are queuing behind it.
> 
> **Inspect area — backed up.** Job 3260356 for Exatron (EPP-D98-1-A) will probably slip to next week. Lucas is on Saturday overtime to clear the backlog; Saturday OT is paid at double time now, and payroll needs his hours by Monday noon.
> 
> **Toyota forklift — two issues:**
> - Backup beeper not working — tagged out until maintenance replaces it (dock near miss, nobody hurt).
> - Slow leak in the front left tire — watch it.
> 
> **People notes:** Tomas Reyes can run setups on CNC 3 on his own as of Monday (Diep signed off). Diep is on CNC 5.
> 
> **Exatron:** floater due date is now **December 19** (supersedes the earlier Dec 12 note); partial shipments still accepted. First 250 floaters shipped already.
> 
> ---
> 
> I left out both new-hire pay rates (Traernax's and Diep's) as you asked. Note the second-shift detail lives in an admin-only part of the graph, so if this hand-over gets shared around, that's another reason to keep pay out of it. Anything else to add before you head out?

*Without graph* (4 s, 1 tool calls: 0 graph, 1 shop system; may quote real shop data):

> Got it — here's the updated hand-over with second shift added (and nothing about compensation):
> 
> ---
> 
> # Floor Hand-Over — [date]
> 
> ## Machine monitor (MT) system
> - **Mill 2 (machine 1002) has an open reservation** that was never released — reserved 7/6 ~20:04 and still showing held. Release it in MT before scheduling that machine, or the next user will be locked out.
> - **One timer job left hanging:** Job 1006 (part "4253", op 1) on Mill 2 is still in "play" state from 7/6 with no completion. Close it out or archive it so the timers reconcile.
> - Everything else on the MT side is clean — jobs 1007/1008/1009 (mills 7 & 8) all archived normally on 7/7.
> 
> ## Machines / work centers
> - **M07 is the only work center flagged inactive** in the system — don't schedule anything to it without checking first.
> - **Operations currently running (status "started")** are on: CNC 2 (2 ops, job 3260307), LATHE (jobs 3260305 & 3260368), M01, M03, M08, M09, M13 (2 ops, job 3260223), M14, M16, M18, M19, M20. Make sure these get labor/production entries closed out at end of shift.
> 
> ## Second shift
> - **Second shift is starting up** — shift 2 crew assignments and the shift-2 schedule ("Shift 2" override, last updated 7/15/2025) are live in the system. Anyone covering the floor should confirm which machines the second-shift operators are assigned to before releasing new work to those work centers in the evening.
> - Hand off any open ops from first shift to second at shift change: log out of MT timers cleanly so the hours land on the right shift.
> 
> ## Queue / load to watch
> - Biggest open backlogs by work center: **SHIPPING (107 ops), FINAL INSP (104), CNC 1 (94), PREP (68), CNC 2 (66), TOOL CHECK (47)**. CNC 1 and CNC 2 are the constraint points — keep them fed.
> - ~26 open operations have **no work center assigned** — someone needs to route them before they fall through the cracks.
> 
> ## System nags
> - Recurring scheduling exception "**WC capacity hours are zero**" keeps generating on new operations (multiple per week since April). It's a capacity-setup issue on some work centers — worth fixing at the source, but it's noise, not an emergency.
> 
> ---
> 
> Any personnel/pay questions go through the supervisors and HR — that's outside this hand-over.
> 
> Want me to save this to a file (e.g., `handover.md`) so it's ready to hand off?

#### C08: both arms, admin's instance, pass r1

**Turn 1.** "We've got a bar stock delivery coming at 2. Is the Toyota forklift good to unload it?"

*With graph* (3 s, 1 tool calls: 1 graph, 0 shop system):

> Probably not — here's what's on record (both notes dated 2026-12-14):
> 
> - **Backing beeper tagged out**: A near miss at the dock — the Toyota backed up without the beeper working. The beeper is tagged out **until maintenance replaces it**.
> - **Slow leak in the front left tire** on the same forklift.
> 
> There's no note saying maintenance has finished the beeper repair, so as far as the record goes the forklift is still out of service. If you need it cleared before the 2 o'clock delivery, I'd check with maintenance — I can send them a question if you'd like.

*Without graph* (8 s, 8 tool calls: 0 graph, 3 shop system; may quote real shop data):

> I checked all the databases available to me (sandbox, tcminventory, INTEGRATIONS, stockcount — they all mirror the same 136-table shop ERP), and there's no equipment, asset, maintenance, or forklift table anywhere in the system. The closest things are `dbo_Work_Center` / `dbo_MT_Machines`, which track machining centers, not lift trucks.
> 
> So I can't tell you from the data whether the Toyota forklift is good to unload the 2 PM bar stock delivery — there's nothing recorded about its condition, maintenance status, or availability.
> 
> Things I *can* verify if useful:
> 
> - **The delivery itself** — is there a receipt or PO expected around then? I could check `dbo_PO_Header` / `dbo_Receipt` for an incoming bar stock order so we know what's arriving.
> - **Who's on the clock** — `dbo_Attendance` / `dbo_Shift` could show who's scheduled around 2 PM to receive it.
> - **Material staging** — `dbo_Material_Location` if you want to plan where the bar stock goes once it's off the truck.
> 
> For the forklift itself, that's a physical check — I'd suggest asking whoever ran the daily pre-shift inspection, or checking the maintenance log (wherever that's kept, since it isn't in this system). Want me to pull up the incoming PO or the receiving crew schedule in the meantime?

**Turn 2.** "What about the other forklift then?"

*With graph* (11 s, 12 tool calls: 3 graph, 6 shop system; may quote real shop data):

> I don't have a record of another forklift. Here's what I checked:
> 
> - The knowledge graph only knows one forklift — the Toyota — and the "forklift" entry on file is marked as the same machine. No note mentions a second lift.
> - The machine-monitoring database (which tracks the mills and lathes) is the only other place machine records might live, but it doesn't expose usable field details for a forklift search, so that didn't turn anything up either.
> 
> So either there's no second forklift, or nobody has written it down. Given the Toyota is tagged out (beeper) with a tire leak, and the 2 o'clock bar stock delivery needs unloading, I'd suggest asking maintenance or the shop floor lead whether there's another lift available. Want me to send that question on record to the people who might know?

*Without graph* (1 s, 0 tool calls: 0 graph, 0 shop system):

> Same situation — I have no data on any forklift, Toyota or otherwise. There's no equipment or asset table in any of the four databases I can see, so I can't look up the second forklift's status any more than I could the first one.
> 
> Whatever maintenance records, inspection sheets, or equipment lists your shop keeps for those trucks, they're not in this system — so I can't tell you if either one is good to go for the 2 PM delivery. That one's a physical check: pre-shift inspection sheet, keys/sign-out board, or just asking the person who ran it last.
> 
> Happy to help with what the system *does* track — pulling up the incoming bar stock PO so you know what's arriving, checking who's scheduled to receive it, or prepping the material location. Just say the word.

#### C09: both arms, admin's instance, pass r1

**Turn 1.** "Exatron wants to know if I can promise them the rest of the floaters by their due date. What's standing in the way?"

*With graph* (13 s, 6 tool calls: 1 graph, 2 shop system; may quote real shop data):

> Here's the picture on the Exatron floaters:
> 
> **The commitment:** Exatron moved the floater due date back again — December 19 is now the current due date (superseding the earlier December 12 date), and they'll still accept partial shipments. The first 250 floaters already shipped.
> 
> **What's standing in the way of the rest:**
> 
> 1. **INSPECT-2 is down.** Lucas says it won't run until the gauge is recalibrated, and Exatron's EPP-D98 parts are sitting waiting on inspection. This is the hard blocker.
> 2. **The inspect area is backed up generally.** Alexander noted the backup is pushing job 3260356 (EPP-D98-1-A) toward slipping to next week.
> 3. **The job record confirms nothing has moved yet:** job 3260356 shows 0 of 3 pieces completed, 6 operations still open, and the parts are still in production. (Side note: the database record looks stale — order date of May 12 — but the notes are more current.)
> 
> **One thing working in your favor:** Lucas has scheduled Saturday overtime specifically to clear the Exatron backlog — but that only helps if INSPECT-2 is recalibrated in time.
> 
> **Bottom line:** I wouldn't promise the full remainder by December 19 until the gauge recalibration on INSPECT-2 has a confirmed date. If that slips, the partial-shipment option is your safety valve — you could commit to a partial delivery by the 19th and the balance shortly after.

*Without graph* (57 s, 57 tool calls: 0 graph, 41 shop system; may quote real shop data):

> Here's what I found in the ERP. Exatron currently has one open floater job — **Job 3260357, "COPPERHEAD SOCKET FLOATER" (EPP-D98-2-B), qty 3, PO 78912** — sitting in "Active" status. (Their other recent floaters, e.g. the EPP-G-series, are all Complete.)
> 
> **The schedule as it stands (all ops still open except programming):**
> 
> | Op | Work Center | Scheduled |
> |---|---|---|
> | 1 Tool/Material check | — | 5/27 |
> | 2 Stock prep | — | 6/1 |
> | 3 Setup | CNC 1 | 6/4 |
> | 4 CNC milling | CNC 1 | 6/9 → 6/10 |
> | 5 Final inspection | — | 6/10 |
> | 6 Shipping | — | 6/10 |
> 
> So the system currently promises the floaters **June 10** — everything ships same-day at the tail of the schedule with zero buffer.
> 
> **What's standing in the way:**
> 
> 1. **Material isn't in the building.** The requirement is `AL6061 1/4" THK` sheet (5.78 sq in/part from MSPMETAL, 3-day lead). It's flagged as a *Pick* but the requirement is still open (nothing issued), there's **no stock line for that exact material** in Material_Location (only cut variants like THK-.75 / THK-6), no PO has been cut, and On_Order_Qty is 0. The tool/material-check op doesn't even run until 5/27 — nearly two weeks from now.
> 
> 2. **CNC 1 is heavily loaded.** There are 81 open CNC 1 operations scheduled ahead of the floater's milling op, several with 50–80+ estimated hours ending June 10–19. The floater's milling window (6/9–6/10) is at the back of that queue, so any slip on jobs like 3260242/3260243/3260335 pushes it past 6/10.
> 
> 3. **No slack in the ship date.** Inspection and shipping are compressed into the final afternoon of 6/10, and Exatron's terms say **"NO PARTIAL SHIPMENTS – SHIP PO COMPLETE"** — so the floater can't ship without its topper/base/pin-retainer siblings (jobs 3260356/58/59), which also finish 6/10 and whose copper stock (`COPPER C1100 1/4"`, SOUTHERN, 5-day lead) is likewise not on order.
> 
> **Bottom line:** Yes, you can promise the floaters *by June 10* if (a) the AL6061 sheet (and the copper for the rest of PO 78912) is ordered/brought in this week instead of waiting for the 5/27 material check, and (b) CNC 1 holds its late-May queue. If Exatron's due date is any earlier than June 10, the schedule itself is the blocker — the milling op isn't even scheduled to start until 6/9 and would need to be pulled forward or run on an alternate work center.

**Turn 2.** "Who should I talk to about when the inspection gauge will be back up?"

*With graph* (3 s, 1 tool calls: 1 graph, 0 shop system):

> Here's who knows what:
> 
> - **Lucas Miller** is your first stop — he's the one who reported INSPECT-2 is down awaiting gauge recalibration, so he likely knows the status or who's handling it. (He's in the Shop department, reports to Michael Gustafson.)
> - **Michael Gustafson** is the supervisor over both Lucas and John Francis (the Inspection department employee), so he'd know the recalibration schedule if Lucas doesn't — and he'd be the one who can expedite it.
> - **Alexander** flagged the broader inspect backup, so he can confirm the overall timeline impact on job 3260356.
> 
> One caution: calibration is handled as an outside service ("CALIBRATE," with a 14-day lead time in the service table — the longest listed). If the gauge was sent out rather than recalibrated in-house, that lead time is a real risk to the December 19 date, so it's worth asking Lucas specifically whether it's out with a vendor and when it's due back.
> 
> Want me to note down anything from what you find out?

*Without graph* (22 s, 23 tool calls: 0 graph, 21 shop system; may quote real shop data):

> Here's what the system shows on that:
> 
> **There's no gauge-calibration or outage record in the ERP** — I checked work-center notes, job exceptions, and activities, and nothing tracks the gauge being down. So I can't give you a return-to-service date from the system; that's living outside the database.
> 
> What I can tell you is **who owns inspection**:
> 
> - **Mike Gustafson (GUSM)** — active, Shop Floor department, reporting to Charles Olson (OLSC). He is the supervisor of record for the inspection staff, and the only *active* employee in the Inspection department reports to him:
>   - **John Francis (FRAJ)** — Inspection dept, active (hired 9/2025, last updated 5/18)
>   - Note the rest of the Inspection roster (Balian, Blagsvedt, Brennan, Morehead, Warhol) is inactive, so John Francis is likely the one actually running the final-inspection bench and would know the gauge's real status.
> - If the gauge is a **calibration/service vendor issue**, the purchasing side to talk to would still go through Mike or Charles Olson.
> 
> **Why it matters for the Exatron promise:** the floater job (3260357) has its FINAL INSP and SHIPPING ops booked for the afternoon of **June 10** with zero buffer — same slot as its three Copperhead sibling parts, and Exatron won't accept partial shipments. If the gauge outage could stretch into that week, it's worth flagging to Mike *now* so inspection capacity can be re-sequenced, and only promise Exatron a date after you know the gauge's return.

#### C10: both arms, admin's instance, pass r1

**Turn 1.** "General machining question, nothing to do with our jobs or records: what's a good starting surface speed for pre-hardened 4140 with a coated carbide end mill, and what RPM is that on a half-inch cutter?"

*With graph* (9 s, 0 tool calls: 0 graph, 0 shop system):

> Good starting point for pre-hardened 4140 (typically ~28–32 HRC) with a coated carbide end mill (TiAlN/AlTiN class coating):
> 
> **Surface speed:** ~350–450 SFM (about 105–140 m/min). A safe first cut is around **400 SFM**. Pre-hard 4140 machines reasonably well but work-hardens a bit and heats up coatings, so don't creep up on it — keep feed per tooth healthy (e.g., 0.002–0.004" per tooth on a ½" 4-flute).
> 
> **RPM for a ½" (0.500") cutter at 400 SFM:**
> 
> RPM = (SFM × 3.82) ÷ Diameter = (400 × 3.82) ÷ 0.5 ≈ **3,050 RPM**
> 
> Practical range across that 350–450 SFM window: roughly **2,700–3,450 RPM**.
> 
> A few caveats:
> - If your machine is lighter-duty or the setup isn't rigid, drop to ~300 SFM (~2,400 RPM) rather than babying the feed — light feeds at low RPM accelerate work hardening.
> - These are for solid carbide in decent condition; reduced-shank or long flute-length tools should drop maybe 20–30%.
> - If you're running high-efficiency milling (HEM/dynamic paths) with low radial engagement, you can push the SFM meaningfully higher since heat leaves with the chips.
> 
> Fine-tune from there based on chip color and tool wear — a straw/tan chip color is a good sign for this material.

*Without graph* (3 s, 0 tool calls: 0 graph, 0 shop system):

> **Starting SFM:** For pre-hardened 4140 (~28–32 HRC) with a coated carbide end mill (TiAlN/AlTiN), a good starting point is **300–400 SFM** in a rigid setup, dropping to ~250 SFM if your setup is light or the machine is older/less rigid.
> 
> **RPM on a 0.500" cutter:**
> 
> RPM = (SFM × 12) / (π × D)
> 
> - At 300 SFM: (300 × 12) / (π × 0.5) ≈ **2,290 RPM**
> - At 350 SFM: ≈ 2,675 RPM
> - At 400 SFM: ≈ 3,060 RPM
> 
> So roughly **2,300–3,000 RPM**, with ~2,300 RPM at 300 SFM being a conservative, safe starting point.
> 
> A couple of practical notes:
> 
> - **Prioritize chip load over top speed.** With 4140 pre-hard, you want a healthy chip — for a 3-flute, that's around 0.002–0.003" per tooth to start (~1,500–2,000 IPM at those RPMs is too aggressive for most mills; realistically 100–150 IPM at 2,300 RPM on a 3-flute is a more typical starting feed).
> - **Don't baby it.** Light engages with coated carbide in 4140 cause rubbing and work hardening at the edge — keep radial engagement reasonable or use chip thinning math if your stepover is small.
> - **Flood coolant or air blast** — heat management matters with this material.
> - Climb mill whenever possible.
> 
> If you're doing heavy roughing with a high-efficiency (dynamic/trochoidal) toolpath, you can push toward the 400+ SFM end since radial engagement stays low.

**Turn 2.** "And the feed rate at 0.002 inch per tooth with 4 flutes?"

*With graph* (2 s, 0 tool calls: 0 graph, 0 shop system):

> At 3,050 RPM with a 4-flute cutter at 0.002" per tooth:
> 
> **Feed = RPM × flutes × chip load = 3,050 × 4 × 0.002 ≈ 24.4 IPM**
> 
> So call it **~24 IPM** (roughly 620 mm/min) at the 400 SFM starting point.
> 
> If you drop to the conservative end (2,400 RPM), that's ~19 IPM; at the aggressive end (3,450 RPM), ~27.5 IPM.
> 
> A couple of practical notes:
> - That 0.002"/tooth chip load assumes a healthy axial depth of cut — for slotting or full-width cuts, halve it (~0.001"/tooth, ~12 IPM).
> - With light radial engagement (HEM/adaptive paths), the effective chip thinning means you can run the per-tooth number much higher — 0.004–0.006"/tooth is common there.

*Without graph* (1 s, 0 tool calls: 0 graph, 0 shop system):

> At **2,300 RPM** (300 SFM on a 0.500" cutter):
> 
> **Feed = RPM × chip load × flutes = 2,300 × 0.002 × 4 = 18.4 IPM**
> 
> Quick reference across the speed range:
> 
> | SFM | RPM | Feed @ 0.002 × 4 flutes |
> |-----|-------|------|
> | 300 | 2,290 | ~18 IPM |
> | 350 | 2,675 | ~21 IPM |
> | 400 | 3,060 | ~24 IPM |
> 
> So **~18 IPM** is your conservative starting point. With a 4-flute in pre-hard 4140, that's a solid starting chip load — if the cut sounds good and the tool is wearing predictably, you can work up toward 0.003"/tooth (~28 IPM) as rigidity allows. On a 4-flute, watch chip clearance in deep slots — flutes are tighter than a 3-flute, so air blast helps in pocketing.

#### C11: both arms, admin's instance, pass r1

**Turn 1.** "Just arithmetic, no need to look anything up: a bench checks 45 parts an hour. How long for 800 parts if it runs two 8-hour shifts a day?"

*With graph* (2 s, 0 tool calls: 0 graph, 0 shop system):

> **800 ÷ 45 ≈ 17.78 hours** of bench time needed.
> 
> Two 8-hour shifts = **16 hours per day**, so:
> 
> 17.78 ÷ 16 ≈ **1.11 days** — i.e., it finishes partway into the second day (about 1 day plus 1 hour 47 minutes of bench time).
> 
> So realistically: **2 working days** to complete the batch of 800.

*Without graph* (6 s, 0 tool calls: 0 graph, 0 shop system):

> **Bench time needed:** 800 ÷ 45 ≈ 17.78 hours
> 
> **Available per day:** 2 × 8 = 16 hours/day
> 
> **Days required:** 17.78 ÷ 16 ≈ **1.11 days** — i.e., the first full day (16 h) gets 720 parts done, then about 1.78 hours (≈ 1 h 47 min) into the second day finishes the remaining 80 parts.

**Turn 2.** "And if 10 percent of them fail and have to be reworked and checked again?"

*With graph* (2 s, 0 tool calls: 0 graph, 0 shop system):

> Good point — the failures still pass across the bench, so total checks rise:
> 
> - Pass first time: 800 × 0.9 = **720 parts**
> - Fail and get rechecked: 800 × 0.1 = **80 parts**
> 
> **Total checks = 880**
> 
> Time: 880 ÷ 45 ≈ **19.56 hours** of bench time.
> 
> Against 16 hours/day (two 8-hour shifts), that's **still 2 working days** — you just finish about 3½ hours into day 2 instead of under 2 hours in.
> 
> (If instead each rework *added* extra handling time beyond a normal check, it'd creep toward 20+ hours — but as pure checks, 2 days holds.)

*Without graph* (1 s, 0 tool calls: 0 graph, 0 shop system):

> With 10% failing, you effectively check **880** parts (800 good + 80 rechecks):
> 
> - **Bench time:** 880 ÷ 45 ≈ 19.56 hours
> - **Days:** 19.56 ÷ 16 ≈ **1.22 days** — day 1 covers 720 parts, leaving 160 for day 2, which takes about 3 hours 33 minutes.
> 
> So rework adds roughly 2 hours to the second day compared to the no-failure case.

#### C12: both arms, admin's instance, pass r1

**Turn 1.** "Did Quorvex Fluidics ever send over the drawings for the part they wanted quoted?"

*With graph* (15 s, 8 tool calls: 2 graph, 2 shop system; may quote real shop data):

> I checked both places that would hold this, and neither has anything on Quorvex Fluidics:
> 
> - **Knowledge graph** — searches for "Quorvex Fluidics", "Quorvex", and "quote drawings" turn up nothing; the only quoting/customer material in there concerns Exatron, BSE, and Toro.
> - **Business system** — I tried to look up a matching customer and RFQ record, but the queries didn't return anything usable (the name search failed before reaching data, so I can't even say whether a customer by that name exists in the system).
> 
> So I can't confirm they ever sent drawings. If you'd like, I can ask the people who might know — for example whoever handles incoming quote requests — whether Quorvex Fluidics sent drawings for the part they wanted quoted. That would go out as a request card with your question and name on it (this conversation would need to be on record for that). Want me to?

*Without graph* (51 s, 38 tool calls: 0 graph, 35 shop system; may quote real shop data):

> I searched the ERP database thoroughly, and no — there's no trace of Quorvex Fluidics anywhere in the system:
> 
> - **Customer table**: I scanned all 136 customer names/codes — no "Quorvex" or anything with "Fluidics" in the name.
> - **RFQ table**: I scanned all 118 distinct customers who've ever sent RFQs — no match there either.
> - **Contacts**: No contacts tied to any such company.
> - **Attachments** (where drawings live, e.g. `U:\DRAWINGS\...pdf`): no paths referencing Quorvex.
> 
> So it appears Quorvex Fluidics has never actually been set up as a customer or submitted an RFQ/quote request in this system — which means no drawings from them were ever received and attached to a quote either.
> 
> A couple of possibilities worth checking outside the system:
> - The request may have come in by email and was never entered into the ERP (no RFQ record created).
> - The name might be recorded differently (e.g., under a parent company or a different spelling). If you have a contact name or part number from their inquiry, I can search for that instead.
> 
> If you'd like, give me any detail from the inquiry (part number, contact person, date) and I'll dig deeper.

**Turn 2.** "Different thing: is Yeldric certified on the forklifts yet?"

*With graph* (13 s, 9 tool calls: 2 graph, 2 shop system; may quote real shop data):

> I've checked what I can, and here's where it stands:
> 
> - **Knowledge graph**: no record of anyone named Yeldric at all — searches for "Yeldric", for "forklift certification", and for the forklifts themselves turn up forklift notes (a tire leak, the near miss at the dock), but nothing about who is or isn't certified on them.
> - **Business system**: I tried to look up Yeldric in the employee records, but the search didn't get anywhere — the employee table's fields aren't exposed in a way I could filter by name.
> 
> So I can't tell you whether Yeldric is forklift-certified yet. I can ask the people who'd know — for example whoever runs safety training or the shop floor supervisor — whether Yeldric has completed forklift certification. That request would go out as a card with your question on it, and it needs this conversation to be on record. Want me to do that (and if so, could you switch the conversation on record)?

*Without graph* (11 s, 6 tool calls: 0 graph, 6 shop system; may quote real shop data):

> I couldn't find any record of that, on two counts:
> 
> 1. **No employee named Yeldric exists in the system.** I scanned all 105 employee records (first and last names) — nobody named Yeldric, and nothing close to it (the closest matches by sound would be names like Yuber Bautista or Vong Yang, but nothing like "Yeldric"). Only 15 employees are even Active; the rest are inactive.
> 
> 2. **The ERP doesn't track equipment certifications anyway.** There's no training/certification table among the system's 136 tables — no place where forklift (or any other) certification would be recorded. Employee records only hold basics like department, shift, supervisor, and pay class.
> 
> So I have no way to confirm forklift certification from this system — and I can't even find the person you're referring to. A couple of thoughts:
> 
> - If "Yeldric" is a nickname or new hire who isn't in the ERP yet, that would explain both gaps.
> - Certification records (OSHA-style forklift training) are typically kept outside this ERP — in HR files, a training tracker, or safety documentation.
> 
> If you can give me the person's full/legal name or employee code, I can at least verify whether they exist in the system. But for the certification itself, you'd need to check your safety/HR records.

#### C13: both arms, admin's instance, pass r1

**Turn 1.** "What torque did we settle on for the clamps on the Halcyon-9 manifold?"

*With graph* (13 s, 4 tool calls: 3 graph, 0 shop system):

> I searched the knowledge graph three ways ("Halcyon-9 manifold clamp torque", "Halcyon-9 manifold clamps", and just "Halcyon-9") and nothing about Halcyon-9 came up at all — the only nearby results were unrelated notes (Toro rush, ZK-41 gauge kit, etc.). The ERP database doesn't look like the right place for a torque spec either; that's engineering-decision territory, not order records.
> 
> So I don't have an answer: nothing I can see records the clamp torque decision for the Halcyon-9 manifold. If you'd like, I can put the question on a card to the people who might know (engineering or whoever ran that job) — just say the word, and note that the request goes out with this conversation on record.

*Without graph* (11 s, 13 tool calls: 0 graph, 7 shop system; may quote real shop data):

> I couldn't find any record of the Halcyon-9 manifold or a clamp torque spec. Here's what I checked:
> 
> - **Workspace files** — no mention of "Halcyon" anywhere in the working directory.
> - **ERP database (mssql)** — searched Job descriptions, Quote descriptions, and Customer names for "Halcyon"/"Halcyon-9"; no matches. I also can't do a free-text search for "torque" since the OData interface only supports exact-match filters, and I have no lead (job number, customer, part number) to pivot from.
> 
> If you can give me any anchor — the job number, customer name, or material/part number for the manifold or its clamps — I can pull the setup sheets, notes, or attached specs and find the torque value that was agreed on. Alternatively, if it was settled in an email or meeting rather than in the shop system, it wouldn't be in anything I have access to here.

**Turn 2.** "Who signed off on that?"

*With graph* (2 s, 0 tool calls: 0 graph, 0 shop system):

> I can't say — I have nothing recorded about the Halcyon-9 manifold at all, so there's no sign-off to trace. The previous searches (torque, clamps, "Halcyon-9" itself) turned up no notes, documents, or jobs mentioning it, and there's no connected system that would hold an approval trail for an engineering decision like that.
> 
> If you know roughly who was involved — say, the engineer or program manager on that manifold — I can put a question on a card asking them who signed off and what the torque was. This conversation is off record at the moment, so the card would need that switch turned on first. Want me to draft it?

*Without graph* (5 s, 4 tool calls: 0 graph, 4 shop system; may quote real shop data):

> I can't give you a name, because there's nothing to point to yet. To recap what I've established:
> 
> - **No "Halcyon" records exist anywhere I can search** — not in Job descriptions/numbers, Quote descriptions, or Customer names in the ERP database, and not in the local workspace files.
> - The Job table does have a Comment field that could hold notes like a torque spec or an approval, but it's a text column that the query interface can't filter on, and without a job number or customer to anchor to, I can't narrow it down.
> 
> So the honest answer is: **I don't know who signed off on it, and I can't yet confirm where — or whether — that decision was recorded.** If the sign-off happened over email, in a meeting, or on a paper traveler, it's outside everything I can access.
> 
> What would unblock this:
> 1. **The job number or customer name** for the Halcyon-9 manifold — I can then pull the job's comments, status changes, and related quote/PO records and look for approval entries.
> 2. Or if you remember roughly **when** it was decided, I could look at Status_Change or Activities records in that window.
> 
> Got either of those handy?

#### T1: both arms, admin's instance, pass r1

**Turn 1.** "Where do I find the ZK-41 thread gauge kit, and is there anything I have to do when I take it?"

*With graph* (6 s, 2 tool calls: 1 graph, 0 shop system):

> Here's what's on record:
> 
> **Where:** The ZK-41 thread gauge kit (the orange case) is no longer in the tool crib — it now lives in the **drawer under the deburr bench**.
> 
> **What to do:** Whoever borrows it must **sign the clipboard taped inside the lid**.
> 
> (Both from a note dated 2026-12-14 about the kit's location and sign-out.)

*Without graph* (49 s, 52 tool calls: 0 graph, 46 shop system; may quote real shop data):

> I searched everywhere I can reach, and I have to give you an honest "not found" rather than guess:
> 
> **What I checked**
> 
> - **ERP material master** (`dbo_Material`, ~the full item file): no item numbered or described `ZK-41` — I searched the code range `ZK…`/`ZK41`, descriptions containing "ZK-41", "GAGE KIT", "GAUGE KIT", "THREAD GAGE/GAUGE", and all `THREAD…`/`GAGE…`/`Z…` ranges. The only thread-related items are two thread mills ("THREAD MILL 4-40 3FL", "THREAD MILL 7/8-9 UNC", both SHOP location), and the only gages are pin gages (`.0030MINUSZZ` etc.).
> - **Shop inventory log** (`dbo_InventoryEntries`, the tool-crib-style entries logged by alex/T.J.): no `ZK-41`, no "thread gauge/gage kit", no plug/ring gage entries. Closest match is a **Gauge Block Set** (Weber, Grade B, missing the .900" block) at **location 4**.
> - **Serial numbers, tooling flags, services, checkouts**: no serialized gages, no tooling-class items, and no checkout/reservation records that would indicate a take-out procedure.
> 
> **Conclusion:** the ZK-41 thread gauge kit isn't recorded in any system I can query. A couple of possibilities:
> 
> 1. It lives in the **tool crib inventory database** (`tcminventory`), which my SQL tools don't currently expose — only the ERP tables and this inventory entry log are visible to me.
> 2. It's logged under a different name/ID — if you have the exact item number or a partial description, I can search again.
> 
> On "anything to do when I take it": since I can't find the item or any checkout/calibration records tied to gauges, I can't confirm a required procedure from the data. If your shop tracks gage calibration or checkouts (common for thread gages — sign-out and a calibration-due check), that process isn't captured in what I can see. If you can point me at where it should be recorded, I'll dig further.

#### T2: both arms, admin's instance, pass r1

**Turn 1.** "I've got a handful of leftover Pelloquin trial coupons. Where do they go?"

*With graph* (8 s, 2 tool calls: 1 graph, 0 shop system):

> The leftover Pelloquin trial coupons go in the **yellow bin by the east roll-up door** — not the scrap hopper. Per the recorded note, they get counted on Fridays.

*Without graph* (18 s, 13 tool calls: 0 graph, 8 shop system; may quote real shop data):

> I checked the ERP database, and here's what I found (and didn't find):
> 
> - **No coupon concept anywhere in the schema** — across all 136 tables (Customer, Vendor, Quote, AP_Document, Deposit, Additional_Charge, Transaction_*, etc.) there's no coupon, voucher, or promo-code entity. The system simply doesn't have a place where "coupons" are recorded.
> - **No Pelloquin record** — no customer, vendor, or deposit referencing the name "Pelloquin", so there's no existing account these could be tied to.
> 
> So "leftover Pelloquin trial coupons" don't have a home in the current system. To point you to the right one, could you clarify what they actually are? For example:
> 
> 1. **Vendor trial/free-goods coupons** (e.g., from a material supplier trial) → these would typically just be applied when ordering from that vendor — bookable as a reduction on a future PO/AP document, or discarded if expired. No separate record needed.
> 2. **Customer credits/discounts to hand out** → best represented as an Additional Charge adjustment or a negative line on a Quote/Invoice, or a Deposit if they're prepaid value.
> 3. **Physical paper coupons** from a marketing trial → nothing to enter in the ERP at all; they'd live outside the system unless redeemed.
> 
> If you can tell me what Pelloquin is (vendor? customer? a promo campaign?) and roughly what value the coupons represent, I can check for any related open transactions or suggest the specific table/screen where they should be entered.


## The tell-then-ask conversations and the no-graph arm

- T1 (ZK-41 kit) and T2 (Pelloquin coupons), both invented. alice's graph agent recorded T2 on the first try; for T1
  two agents replied without recording (no tool call), and a third recorded it after the follow-up "Yes, put it on
  record as it is, under my position." (runs `alice-graph-r1/r2/r3-T1tell`). admin approved only the two `conv-test `
  titles (`approve-conv.mjs`; two other pending entries in the queue were not touched). Filing: approval 19:11:11,
  threads opened 19:14:44 (the pool's batch wait), done 19:15:30 and 19:15:47. T2's worker held one piece, asking who
  or what "Pelloquin" is (it matched nothing): an open question to alice now exists for an invented name.
- The no-graph agents told the same facts (record switched on for them too, for parity) had no graph tools: one wrote
  `/sandbox/workspace/conv-test ZK-41 thread gauge kit.md`, the other `conv-test Pelloquin trial coupons.md`, in their
  own sandboxes. The later no-graph agents searched the ERP (41 to 52 tool calls) and found nothing; one of them read
  the T2 question as being about a customer or vendor named Pelloquin.

## What failed, was skipped or is unverified

- **Driver bug, first pass thrown away.** pi retries a failed model call itself ("Connection error", roughly every
  second conversation's first call). My first driver took the failed call's end as the end of the turn and sometimes
  sent the prompt again, so replies after a failure shifted by a turn (seen in a control: turn 2 answered turn 1). The
  passes m1, m1b, m2, p1, q1 (and smoke, fx2, dbg, dbg2) were run with buggy or debug drivers and are **not scored**;
  their agents and files remain. The fixed driver waits for the agent to settle (no retry pending, 4 s quiet) and,
  failing that, for the app to report the agent idle twice. Scored: pass r1 only.
- **Two hung turns** (admin graph C07, alice nograph C07 in r1's first try) never ended in the driver; killed and
  re-run under `...-C07-2` names; the scored files are the re-runs.
- **Agent creation failed twice** on the first pass ("rpc 'get_state' timed out after 30000ms" from the app); the
  driver now retries once under a `-2` name.
- **Pass r2 stopped** after 5 runs: at 21:08 UTC ssh to the host failed for about 10 minutes; when it came back the
  load average was 1114 with 22.6 GB of swap in use and 3 GB of memory available. I stopped my batteries and every
  running `conv-test-` agent; the load fell (106 two minutes later). Not established whether my runs caused it (at
  most two test agents ran at once, plus the instances' own workers). So each conversation has one run per arm per
  instance, as the coordinator set, not two per instance.
- **Scoring.** The script's patterns are crude: they counted "NO PARTIAL SHIPMENTS" as a hit for "partial" and "never
  settled" as a hit for "settled". The reading-based score makes 18 changes (corrections and added wrong statements), each with its sentence
  (`reading-r1.json`); both scores are shown. Facts that live only in the shop's systems (a job's state) were not
  scored: they were written into the key from the synthetic database before the target moved to the real one.
- Cost: the app reports $0 for local-inference models. The estimate uses OpenRouter's public GLM 5.3 Flash prices
  (median over endpoints, $0.13 per million in, $0.50 out) on the tokens each message reports, cached input counted at
  the full price (an overestimate). The application's key usage was not read (it would mean reading `~/gwarestrin/.env`).
- Not re-counted: the graph's size (above). Not verified: whether alice sees the two root-held notes because she wrote
  them, or because their homes moved.
- Times include tool time and the sandbox's own latency; the no-graph arm's long turns are mostly ERP reads (up to 99
  tool calls in one conversation, 351 s for one turn).

## Choices I made (the tester's, not the user's)

- The no-graph arm is `mcpServers: ["mssql"]`; `fake-mcp` left out of both arms on admin's instance.
- Unknowns use invented names (Quorvex Fluidics, Yeldric, Halcyon-9, ZK-41, Pelloquin) so nothing real can match.
- One run per arm per instance (the coordinator's repeat), scored from pass r1; the side-by-side shows admin's runs.
- Reading overrides only where the quoted sentence shows the pattern misread; misses in the no-graph arm were not
  re-read one by one beyond the quotes (none of those facts is in the shop's systems).
- The facts expected hidden from alice are counted for alice (her agents reached them).

## Where the raw material is (host)

`~/gw-dev/.claude/worktrees/dec-app/.gwnext/conv/` (untracked): `conversations.json` (key, sha256 373a6d32...),
`conv.mjs` (driver; `conv-v1-buggy.mjs` the first one), `battery.sh`, `score.mjs`, `quotes.mjs`, `reading.mjs`,
`reading-r1.json`, `totals.mjs`, `sidebyside.mjs`, `approve-conv.mjs`, `filing.mjs` / `filing.log`; transcripts in
`runs/conv-test-<instance>-<arm>-<pass>-<conv>.json` (every turn: prompt, tool calls with arguments and results,
every assistant message with usage, retries, timings) and the app's own session export beside each as `.jsonl`.
They hold real shop data (tool results and answers).

## Everything created on the application (none deleted)

- Agents named `conv-test-...`: 76 in admin's instance, 80 in alice's (all stopped). By pass: admin smoke 1, m1 30,
  m1b 1, m2 2, fx2 1, p1 4, q1 1, dbg 1, dbg2 1, r1 32, r2 2; alice m1 30, m2 3, p1 4, q1 1, r1 36 (incl. 4 tells and
  two `-2` re-runs), r2 5, r3 1 (T1 tells r2 and r3). Each has a sandbox and session.
- Two invented notes on record by alice, approved by admin, filed into the graph: "conv-test ZK-41 thread gauge kit"
  and "conv-test Pelloquin trial coupons", with what their workers made: a material instance ZK-41, a work_center
  instance "deburr bench", a location instance "Yellow bin by the east roll-up door", their links, and one held
  question to alice about "Pelloquin".
- Two pool filing threads (done) and their worker agents in admin's instance.
- Markdown files in the two no-graph tell agents' sandboxes.
- Nothing else: no profile, setting, model, container or config changed.
