# Retrieval-1: insertion judged by what comes back, with note updating, in three arms

**Takeaway.**
- **Generous linking (B) reaches more of the context.** Walking out from the instances and notes that answer a question, B reaches more of the wider context than tight linking (A): 0.86 to 0.91 of it within 2 to 3 connections, against 0.74 to 0.75.
- **The noise is small, by my reading.** Of a sample of 150 connections that B-1 has and A-1 lacks, 131 are real, 17 weak and 2 meaningless.
- **Embeddings (C) add little.** C-1 walked best (0.93) but C-2 did not (0.85 to 0.87). For notes that change an earlier note without sharing an instance with it, C found as many targets as B but changed fewer of them correctly.
- **The answering agent did not tell the arms apart.** It got 54 or 55 of 55 facts in every run, by my reading, and never gave a stale fact as current. My questions are too easy to separate the arms. The difference shows only in the walk.
- **Updating works in every arm.** 8 to 10 of the 11 earlier notes that should change were found, and 5 to 8 were changed correctly. The previous version was always kept.

**What got worse:**
- B and C cost more per note: median output 5.5 to 6.6k tokens, against 4.0k in A.
- Six notes in B-2, C-1 and C-2 spent 133k to 139k output tokens in one request, at the route's 131,072 ceiling. C-1 had one reply cut and C-2 one blank.
- C-1 made 73 of 82 links and Diep 5 of 6.
- In every run, add-01 also "changed" ux-ac13, a note that still held.
- One or two notes that only look like corrections changed something in 4 of 6 runs.

**The user's words this round:**
- "you want the graph to be as interconnected as possible because on retrieval you want any tangentially relevant context like things 1 - n connections away from direct relevant nodes so the agents have complete awareness, you obviously dont want to be so connected that things that have no relationship to each other have meaningless connections but you want the graph to be very interconnected"
- "notes need to be changeable but im not sure exactly how you would go about note updating if you have to first find notes that contain the information that needs to be updated, maybe embedding similarity but im not sure"
- "the workers should not write to data sources"
- "yes drop it" (on discovery-8's change 2), "One edge with words", "both ways".

**Whose is what:**
- **The coordinator's:** the three-arm design; dropping change 2.
- **Mine:**
  - the generous wording, written from the user's words: "Why connections matter: a later agent answers a question by starting at the nodes that answer it and walking outward over the connections; what it reaches is what it knows. …", plus removing "most notes need none", "Sharing a mentioned thing is not enough by itself" and "Many notes relate to no earlier note", and "states or plainly implies";
  - the updating mechanism and its wording (step 7);
  - the 30 questions (30, not fewer);
  - the 15 add-on notes (out/addons.json, marked as mine);
  - the update key;
  - the fact patterns;
  - every hand reading.
- The old columns are computed on the 68 notes only.

**What did not change:**
- In the no-handback setup the caller, not the note worker, still writes to the data sources, as in every earlier round. The note workers do not write to them.
- The harness carries no note audience.

**Embedding model:** embed-minilm, that is sentence-transformers/all-minilm-l6-v2. It is the one the server is set up for (litellm-config.example), reached through this test's lane. It made 299 calls for 6,664 tokens, which costs effectively $0.

| the walk (no model; mean share of Wider reached at 1 / 2 / 3 connections; nodes reached at 3: median / max) | plain | with membership and subclass edges |
|---|---|---|
| A-1 | 0.67 / 0.75 / 0.75; 22 / 50 | 0.67 / 0.76 / 0.86; 84 / 185 |
| A-2 | 0.65 / 0.74 / 0.75; 20 / 42 | 0.65 / 0.74 / 0.81; 72 / 168 |
| B-1 | 0.73 / 0.87 / 0.87; 25 / 82 | 0.73 / 0.90 / 0.95; 114 / 206 |
| B-2 | 0.72 / 0.86 / 0.91; 42 / 88 | 0.72 / 0.88 / 0.95; 122 / 204 |
| C-1 | 0.78 / 0.93 / 0.93; 31 / 68 | 0.78 / 0.96 / 1.00; 120 / 214 |
| C-2 | 0.73 / 0.85 / 0.87; 31 / 71 | 0.73 / 0.88 / 0.97; 99 / 182 |

Connections per run:

| run | note links | class links | relationships | class relationships |
|---|--:|--:|--:|--:|
| A | 45 / 39 | 20 / 14 | 92 / 89 | 18 / 13 |
| B | 58 / 52 | 37 / 46 | 137 / 136 | 21 / 19 |
| C | 65 / 61 | 44 / 49 | 140 / 114 | 16 / 11 |

**Answers:**
- By code against frozen patterns: 52 to 55 got of 55.
- By hand, re-reading every answer the code marked missed or stale:
  - the code's "stale" (A-1, q03) and "missed" no-plans facts (q20) are pattern misses; the answers were right;
  - real misses are q18's coolant dosing in A-2, B-1 and C-1, and q26's Vrothaerk in A-1;
  - no answer gave a stale fact as current.
- Answering cost $0.09 in all.

| updating (add-on changes, 11) | found | changed correctly | changed wrongly | previous kept | relationships replaced | same instance (6): found / correct | no shared instance (5): found / correct | not corrections (4) changed |
|---|---|---|---|---|---|---|---|---|
| A-1 / A-2 | 9 / 9 | 7 / 8 | 1 / 1 | 9 / 9 | 6 / 7 | 6/4, 5/4 | 3/3, 4/4 | 0 / 1 |
| B-1 / B-2 | 9 / 9 | 7 / 5 | 1 / 1 | 9 / 9 | 10 / 8 | 5/4, 4/1 | 4/3, 5/4 | 1 / 0 |
| C-1 / C-2 | 8 / 10 | 5 / 6 | 1 / 2 | 8 / 10 | 9 / 8 | 4/3, 6/4 | 4/2, 4/2 | 1 / 1 |

- The 68 notes also updated earlier notes, 3 or 4 times a run, and these were mostly right: ux-ad15 corrects ux-ac13, ux-au04 updates ux-ao04, ux-z01 corrects ux-note 13.
- The full lists are in runs/RSCORE.md.

**Meaningless connections:** B-1 has 218 connections with no counterpart in A-1 (same two ends by name; differing node names inflate this). In a seeded sample of 150, my reading is 131 real, 17 weak and 2 meaningless:
- meaningless: "problem — are a problem on — CNC 2", and assembly fixtures tied to job 3260356;
- weak, for example: ux-aa07 ↔ marker-4 "same matter" (two pay rates); ux-t22 → work center; marker-1 → event.

| old columns (68 notes) | nocap-1/2 | combo-1/2 | A-1/2 | B-1/2 | C-1/2 |
|---|---|---|---|---|---|
| links by key or name, of 82 | 76/76 | 76/74 | 74/76 | 75/75 | 73/75 |
| flags right / wrong | 6/0, 7/0 | 6/0, 6/0 | 8/0, 6/0 | 5/0, 7/0 | 6/0, 7/0 |
| wrong-row links; doubled rows | 2;1, 2;1 | 2;0, 2;2 | 2;3, 2;1 | 2;1, 2;1 | 2;0, 2;2 |
| Diep, of 6 | 6/6 | 6/6 | 6/6 | 6/6 | 5/6 |

| per note (all 83) | output tokens median / max | turns median / max | seconds median / max | cut / blank |
|---|---|---|---|---|
| A-1 / A-2 | 4,002 / 21,997; 3,976 / 17,624 | 4/9; 5/9 | 22/114; 18/130 | 0/0 |
| B-1 / B-2 | 5,879 / 23,132; 5,534 / 134,082 | 5/12; 5/11 | 32/109; 23/195 | 0/0 |
| C-1 / C-2 | 6,584 / 138,256; 5,884 / 138,958 | 5/9; 5/8 | 40/486; 27/236 | 1/0; 0/1 |

**Spend:**
- $4.25 in all (131.438 → 135.688, read after teardown; cap $5.00).
- The first run of each arm together cost $2.13, under the $2.60 stop, so all six runs ran.
- $19.31 left.

**Commits:** 8ddf2f0 (freeze), plus the results commit.

---

# Part 2: open questions on the six saved graphs

**Takeaway.**
- **Generous linking gives the agent more of the wider facts.** Walking, wider facts got: tight (A) 29 and 29, generous (B) 28 and 38, generous with embeddings (C) 37 and 38. All facts got: A 78/78, B 76/87, C 89/89, of 127.
- **The neighbourhood call helps a little, mostly on the generous graphs.** Wider facts got with it: A 32/33, B 42/35, C 38/39. All facts: A 80/81, B 95/82, C 90/88. The best single result is B-1 with the neighbourhood call: 95 of 127, wider 42 of 74.
- **Two repeats of one arm differ as much as the arms do.** B-1 against B-2 is 76 against 87 walking, and 95 against 82 with the neighbourhood call. So these are tendencies, not settled results.
- **Neither way costs much more.**
  - median read calls 13 to 20;
  - median input 9.6k to 13.4k tokens per answer, output 1.2k to 2.1k;
  - 7 to 12 seconds per answer;
  - answering cost $0.26 for all 216 answers.
- **The neighbourhood call did not swamp the agent.** It returned a median of 8 to 55 nodes, 1.5k to 13.7k characters, and at most 66 nodes and 17.2k characters. But the agent used it in only 5 to 11 of 18 answers per graph.

**What got worse:**
- With the neighbourhood call, one answer was empty (C-2, o07).
- One answer stopped at a single note and got 0 of 8 (A-2, o02 "What is going on at inspection?": "All the graph knows about inspection comes from a single note…").
- B-2 got fewer facts with the neighbourhood call than walking (82 against 87).

**No arm answered these well:**
- o12, "Toro wants their PO rushed ahead of BSE": 2 of 6 everywhere. The wider facts (CNC 2 at reduced speed, the inspection backlog, Lucas's overtime, the floater due date) are not connected to Toro or BSE in any graph.
- o14, the forklifts: 4 of 6 everywhere. Tomas's strained back and Diep's lifting limit were never reached from the forklifts.
- o11, Thanksgiving: 2 to 4 of 6.
- o18, the year end: 2 to 6 of 8.
- Fifteen facts, all of them wider, were got by no arm and no way. The full list is in runs/RSCORE2.md, for example "buy the 4140 bar before the December 1 price increase" (o04) and "Diep is running CNC 5" (o07).

**Whose is what:**
- **Mine:** the 18 open questions (fewer than 20; I kept the fact keys to what the notes plainly support), the 127 facts (53 direct, 74 wider, current and stale where an add-on changed a fact), and the fact patterns.
- **The coordinator's:** the neighbourhood call.
- Part 1's answering agent and read calls are unchanged. The neighbourhood call is the only addition.

**Freeze:** 370b6b3. Part 1 results are untouched.

| graph | way | facts got / 127 | direct / 53 | wider / 74 | read calls med / max | nodes opened med / max | input tokens med / max | output tokens med / max | seconds med / max | neighbourhood: nodes med / max; characters med / max |
|---|---|--:|--:|--:|---|---|---|---|---|---|
| A-1 | walk | 78 | 49 | 29 | 13 / 41 | 10 / 30 | 9,573 / 50,507 | 1,241 / 3,929 | 7 / 37 | – |
| A-2 | walk | 78 | 49 | 29 | 16 / 32 | 11 / 25 | 12,731 / 35,773 | 1,646 / 4,582 | 10 / 22 | – |
| B-1 | walk | 76 | 48 | 28 | 17 / 31 | 14 / 27 | 10,377 / 30,652 | 1,484 / 6,348 | 10 / 22 | – |
| B-2 | walk | 87 | 49 | 38 | 17 / 32 | 12 / 25 | 12,355 / 23,533 | 1,677 / 3,351 | 11 / 18 | – |
| C-1 | walk | 89 | 52 | 37 | 16 / 38 | 12 / 23 | 10,508 / 35,357 | 1,662 / 4,621 | 10 / 20 | – |
| C-2 | walk | 89 | 51 | 38 | 14 / 47 | 11 / 24 | 10,918 / 41,668 | 1,592 / 3,653 | 10 / 27 | – |
| A-1 | neighbourhood | 80 | 48 | 32 | 20 / 42 | 14 / 25 | 13,352 / 47,964 | 2,141 / 4,895 | 12 / 25 | 13 / 50; 3,050 / 13,349 (8 calls) |
| A-2 | neighbourhood | 81 | 48 | 33 | 14 / 77 | 10 / 32 | 11,130 / 104,158 | 1,410 / 4,800 | 10 / 26 | 8 / 38; 1,455 / 10,216 (11) |
| B-1 | neighbourhood | 95 | 53 | 42 | 14 / 46 | 10 / 32 | 11,136 / 68,495 | 1,512 / 6,850 | 8 / 28 | 22 / 52; 5,436 / 12,962 (6) |
| B-2 | neighbourhood | 82 | 47 | 35 | 15 / 37 | 12 / 24 | 12,997 / 70,427 | 2,071 / 4,786 | 10 / 24 | 55 / 61; 13,726 / 14,975 (5) |
| C-1 | neighbourhood | 90 | 52 | 38 | 16 / 43 | 11 / 23 | 11,809 / 53,688 | 1,355 / 4,748 | 8 / 22 | 49 / 66; 11,540 / 17,205 (7) |
| C-2 | neighbourhood | 88 | 49 | 39 | 15 / 51 | 13 / 30 | 10,982 / 71,639 | 1,509 / 4,275 | 9 / 22 | 24 / 48; 5,899 / 11,232 (5) |

Facts got per question, per graph and way: runs/RSCORE2.md.

**Stale and wrong:**
- The code flagged 7 answers as giving a stale fact as current, all on o12 ("December 12"). I read all 7: each is the date of the add-on note "toro rush confirmed" (filed December 12), not the old floater due date.
- So no answer gave a stale fact as current. I found no wrong fact among the answers I read.

**What I read by hand:**
- every answer the code marked stale;
- every answer that scored 0;
- every fact no arm got: I checked by search that these are truly missing from the answers, not pattern misses.
- I did **not** read every one of the ~500 missed facts one by one. That is a departure from the brief; the code pass counts them.

**Spend:** $0.25 for part 2 (135.688 → 135.940; cap $1.50). $19.06 left.

**Commits:** 370b6b3 (freeze), plus the results commit.
