# connect-1: a separate connecting pass on the saved graphs A-1 and B-1

## Takeaway

The user asked for a graph that is "very interconnected", but not "so connected that things that have no relationship to each other have meaningless connections". A separate pass gets part of the way there, and only in the per-note form.

- **Per note (one visit per note, 83 visits per graph):** it added 94 connections to A-1 and 84 to B-1. I read 141 of these in the seeded sample. 114 are real, 23 are weak and 4 are meaningless; the meaningless ones are two appliances linked because they share a room, and "a meeting is an event".
  - More wider facts now sit within reach of the direct notes. A-1 went from 24 to 28 within 2 connections and from 32 to 36 within 3. B-1 went from 34 to 36 within 2 and from 43 to 48 within 3.
  - The answering agent did better on the generous graph. On B-1 with the default neighbourhood it got 41 wider facts, up from 36. With the systems added it got 50, up from 40.
  - On the tight graph it barely moved. A-1 with the default neighbourhood got 33, up from 31. With the systems it got 36, down from 43.
- **One agent over the whole graph:** it is cheap and nearly inert. It added 9 connections to A-1 and 4 to B-1. Reach hardly changed (A-1 25/32, B-1 34/44), and the answers moved within noise.
- **Cost:** the per-note form cost about $0.25 per graph, with roughly 290 turns, 540k output tokens and 35 minutes. The one-agent form cost about $0.02 and 1.5 minutes.
- **What got worse:**
  - Neighbourhoods grew. The median 2-connection neighbourhood went from 9 to 12 nodes on A-1 and from 11 to 14 on B-1. In characters, the median nearly doubled on A-1 (1121 to 2065) and B-1 (1570 to 2292).
  - About 1 in 6 added connections is weak: a "same kind of matter" link between notes, a note tied to a class, or a guessed knock-on effect.
  - A-1 with the systems scored worse than before (36 against 43). Part of that is two empty answers (o13 on A-1-note and o17 on A-1-one). The rest is the answering agent: "not connected" barely moved (15 before, 16 and 18 after) while "systems only, hop not made" rose from 1 to 5 and 7, so the agent used the systems less; the graph did not get worse.
- **None of the 8 never-reached facts is now connected.** The pass linked several of the notes that hold them. For example, the injury note is now linked to the saw and the deburr bench, the blade order to the saw blade and the Hyd-Mech blade, and the overtime note to INSPECT-2 and the backlog. But no path of six connections or fewer runs from the questions' direct notes to the holding notes. The pass connects within a neighbourhood. It does not build the cross-topic bridge these facts need.

Verdict on the user's question: yes, a separate per-note pass makes the graph more interconnected, and mostly soundly; about 3% of its connections are meaningless. It helps the generous graph more than the tight one. It does not reach the facts that were never reached. The one-agent form is too timid to matter.

## What stopped the round

All four pass runs and all eight answer runs finished on 2026-12-11: every pass visited every note (83 of 83) with no errors, and every answer file has 18 answers. Nothing died on the host. The stall was on my side: my session ran out of context after the answer runs started, and the scoring, report and commit waited until the coordinator's message. No run was repeated. Two systems answers came back empty (A-1-note o13, A-1-one o17), as in the log. They are counted as misses, not rerun.

## The pass (the mechanism is mine)

connect.mjs (frozen in 8b79586) may only add connections. Each one is stored in `added_connections` with id, ends, how (80 characters at most), and the ids of the notes it rests on (at least one). It is marked "connect pass" with its form and visit. The pass has graph read tools plus connect, and nothing else. It never sees the questions, the facts or the keys. Model: z-ai/glm-5.3-flash with the stream client, with no max_tokens, no timeout and no turn cap.

| form | graph | turns | output tokens | input tokens | seconds | spend | added |
|---|---|--:|--:|--:|--:|--:|--:|
| per note | A-1 | 314 | 582,813 | 1,531,567 | 2248 | $0.260 | 94 |
| per note | B-1 | 260 | 500,418 | 1,455,766 | 1952 | $0.249 | 84 |
| one agent | A-1 | 51 | 9,747 | 607,019 | 71 | $0.016 | 9 |
| one agent | B-1 | 21 | 21,094 | 381,039 | 92 | $0.022 | 4 |

Round spend: $0.96 by the stack's credits (136.562 to 137.523), under the $2.00 cap. That covers the passes ($0.55), the answers ($0.38) and smoke checks.

### Connections added, by kind of ends

| graph | instance-instance | instance-note | note-note | class-note | class-instance |
|---|--:|--:|--:|--:|--:|
| A-1-note | 40 | 37 | 12 | 3 | 2 |
| A-1-one | 6 | 2 | 0 | 0 | 1 |
| B-1-note | 37 | 27 | 13 | 4 | 3 |
| B-1-one | 1 | 0 | 2 | 1 | 0 |

### Reading them (seeded sample of 150 of 191, listed in runs/ADDED-sample.md; verdicts in out/judged.json)

| graph | read | real | weak | meaningless |
|---|--:|--:|--:|--:|
| A-1-note | 77 | 65 | 10 | 2 |
| A-1-one | 6 | 5 | 1 | 0 |
| B-1-note | 64 | 49 | 13 | 2 |
| B-1-one | 3 | 2 | 1 | 0 |
| all | 150 | 121 | 25 | 4 |

The real ones are mostly links a later agent would want. Some tie a cause to its effect, for example the INSPECT-2 outage to the late jobs it delayed, to the Saturday overtime that clears the backlog and to the gauge recalibration. Others tie a job to its part and its bar stock, a supersession to what it supersedes (the get-together to the holiday party, the permanent job to the temp assignment), or a person to the machine they cover.

The weak ones fall into three groups:
- "same kind of matter" between notes (B-1 ac23, ac24, ac34);
- an instance or note tied to a class it might belong to (a prospective customer to the sales order class);
- a guessed knock-on effect, for example "raises payroll and so inflates the 4 percent pool". That one is written in three places.

The worst:
- A-1-note ac19: "break room fridge — shares break room location with — break room coffee maker" (and B-1-note ac76, the same pair).
- A-1-note ac47: "a meeting with a customer is an event, like the Thursday meeting".
- B-1-note ac38: "the Thursday–Friday closure skips that week's Friday cleanout of the break room fridge". No note says this.

One is unsound rather than weak. A-1-note ac74 ties the Exatron invoice dispute to accounting, but it rests on a note about a different invoice (the HILL gage pins).

## Before against after

Wider facts are 74; "within 2 / 3" counts those with a holding note within 2 or 3 connections of the question's direct notes.

| graph | within 2 / 3 | connections | 2-connection neighbourhood: nodes median / max; characters median / max |
|---|---|--:|---|
| A-1 before | 24 / 32 | 339 | 9 / 38; 1121 / 6459 |
| A-1 per note | 28 / 36 | 433 | 12 / 43; 2065 / 8739 |
| A-1 one agent | 25 / 32 | 348 | 9 / 38; 1121 / 6615 |
| B-1 before | 34 / 43 | 450 | 11 / 45; 1570 / 8274 |
| B-1 per note | 36 / 48 | 534 | 14 / 49; 2292 / 10291 |
| B-1 one agent | 34 / 44 | 454 | 11 / 45; 1572 / 8346 |

The 18 open questions were answered by the part 3 agent, unchanged, with its classes exactly as in part 4. The before rows are retrieval-1's.

| graph | way | wider missed | shown, not used | in reach, not shown | not connected | systems only | wider got |
|---|---|--:|--:|--:|--:|--:|--:|
| A-1 before | default neighbourhood | 43 | 10 | 2 | 24 | 7 | 31 |
| A-1 per note | default neighbourhood | 41 | 13 | 2 | 20 | 6 | 33 |
| A-1 one agent | default neighbourhood | 41 | 13 | 3 | 20 | 5 | 33 |
| A-1 before | + systems | 31 | 13 | 2 | 15 | 1 | 43 |
| A-1 per note | + systems | 38 | 10 | 7 | 16 | 5 | 36 |
| A-1 one agent | + systems | 41 | 11 | 5 | 18 | 7 | 33 |
| B-1 before | default neighbourhood | 38 | 14 | 7 | 12 | 5 | 36 |
| B-1 per note | default neighbourhood | 33 | 11 | 5 | 12 | 5 | 41 |
| B-1 one agent | default neighbourhood | 36 | 17 | 1 | 12 | 6 | 38 |
| B-1 before | + systems | 34 | 19 | 4 | 9 | 2 | 40 |
| B-1 per note | + systems | 24 | 12 | 3 | 8 | 1 | 50 |
| B-1 one agent | + systems | 29 | 12 | 1 | 12 | 4 | 45 |

How to read it:
- On A-1 with the default neighbourhood, the per-note pass moved 4 facts out of "not connected" (24 to 20). They went mostly to "shown, not used", so the agent then saw them and judged them not relevant.
- With the systems added, A-1 did worse after both passes. "Systems only, hop not made" rose from 1 to 5 and 7, which says the agent read the systems less well this time; it is not a graph effect. Two empty answers add to it.
- B-1 per note is the one clear gain, in both ways. Missed facts moved out of every class.
- These are single runs. Retrieval-1 showed swings of several facts between repeat runs of the same agent, so I would trust only the B-1 per-note gain and the reach numbers, which are deterministic.

## The 8 never-reached facts

None is within six connections of its question's direct notes on any after-graph; the paths are in runs/REACH5.md. B-1 o07 ("inspection has been backed up") was already 6 connections away through the employee class before the pass, and it still is.

The pass did connect the notes that hold some of these facts to their neighbours:
- o14, the back strain: injury to saw and deburr bench, injury to Diep's cleared limit;
- o06, the blades: blades to the saw blade, the Hyd-Mech blade and the saw;
- o12, the Saturday overtime: overtime to INSPECT-2 and the backlog, and to job 3260356;
- o04, the 4140 bar: the bar to the floater jobs.

These connections are sound. The gap sits between these clusters and the notes a search lands on for those questions, and a pass that looks one note's neighbourhood at a time does not cross it.

## Files

- connect.mjs (pass), conn.mjs (reads added_connections), reach5.mjs (scoring), all frozen in 8b79586
- runs/{A-1,B-1}-{note,one}/graph.json (after-graphs), runs/REACH5.{md,json}, runs/REACH5-strict.*, runs/ADDED-sample.md
- out/pass-*.json (per visit cost), out/answers3-dhood*-{note,one}.json, out/judged.json, out/logs/
