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

---

# Part 3: the neighbourhood by default, and the shop's systems

**Takeaway.**
- **Returning the neighbourhood with every search is about as good as leaving it to the agent, and cheaper in calls.** Means over the six graphs:

  | way | facts got, of 127 | wider facts, of 74 |
  |---|--:|--:|
  | walking (part 2) | 82.8 | 33.2 |
  | neighbourhood on call (part 2) | 86.0 | 36.5 |
  | neighbourhood by default | 86.5 | 36.0 |

  By default, the median read calls fell from 13–20 to 5–7.
- **On the embedding graphs the default neighbourhood did best of the graph-only ways:** C-1 95 and C-2 97 facts, 42 and 44 wider.
- **Reading the shop's systems as well adds the most:** mean 92.0 facts and 40.8 wider.
  - Of the 31 wider facts the synthetic DB can bridge, the agent got a mean of 23.0 with the systems, against 19.7 without.
  - Five of the 15 facts no way got in part 2 are now got only with the systems.
- **The systems cost about four times the input:** median input 46k to 78k tokens per answer (max 212k), against 11k to 17k; 6 to 8 source reads per answer; 13 to 19 seconds. Answering cost $0.62 for all 216 part 3 answers, $0.46 of it in the systems arm.
- **The default neighbourhood did not swamp the agent.** A search returned a median of 13 to 28 nodes and 2.2k to 7.6k characters, at most 98 nodes and 26.8k characters.

**What got worse:**
- With the default neighbourhood, A-2 fell to 76 facts, below its walking score of 78.
- Two answers scored 0:
  - A-2 o02 ("What is going on at inspection?") again stopped at the one note that says "inspection"; that graph's word match never reaches the notes that say INSPECT-2 or "inspect-".
  - B-1 o05: the model wrote tool-call markup into its answer instead of calling the tools ("search_instances消耗text: staffing…"), so the answer is empty of facts.
- With the systems, the tight graphs (A) gained most (92 and 92, from 78 and 78). The generous ones gained less, and B-1 got slightly fewer facts with the systems than with the neighbourhood on call (93 against 95).

**What came from the systems, and whether it was stated wrongly or over a newer note:**
- The agent often set the systems against the notes and said which holds. For example: "the production system still shows the older promised date of Dec 5, so don't go by the system alone"; "the note says 1,200 … the system shows 600 … reconcile".
- I found no statement that read the systems wrongly.
- I found two answers that stated a system value in place of a note without saying so: A-2 o01 and B-2 o11 give job 3260357 as "600 pieces, promised Dec 4" with no word of the note's 1,200 due mid-December.
- No answer gave a stale fact as current. The 9 stale flags are all false: 6 are the add-on note's "Dec 12" date, 2 mention the old fact as replaced, and 1 is the Kvouskirk correction.

**The DB as a bridge** (out/bridges.json; my judgement, every cited record checked against the DB: 43 of 43 found):
- 31 of the 74 wider facts can be reached from the question's subject through a record: a job's routing, a time punch, a purchase order's description, a material's location, a vendor's supplies, or the staff list. 43 cannot.
- Of the 15 facts no way got in part 2, 3 are bridgeable:
  - "buy the 4140 bar before the December 1 price increase" (o04);
  - "inspection has been backed up" (o12, via job 4471's FINAL INSP step);
  - "Toro wants PO 4471 rushed" (o17).

**Got now, of part 2's 15** (by which way):

| fact | bridgeable | got by |
|---|---|---|
| o07 Diep is running CNC 5 | no | default neighbourhood, and with the systems |
| o11 Exatron takes partial shipments | no | systems |
| o12 CNC 2 at reduced speed | no | systems |
| o12 inspection backed up | yes | systems |
| o15 floater price to 15.10 | no | systems |
| o17 Toro wants PO 4471 rushed | yes | systems |
| o18 the owner plans to retire | no | default neighbourhood, and with the systems |

Some facts with no bridge were got with the systems. This is because the agent, reading the systems, searched the graph with the words it found there (job numbers, machines).

**Still reached by nobody** (8 facts), and why:
- **No bridge in the graph or the DB, though a bridge exists:**
  - "buy the 4140 bar…" (o04): the vendor row says Metal Supply supplies 4140, but no answer went from Brightline's titanium to the 4140 note.
- **No connection and no record:**
  - "three saw blades ordered for the Hyd-Mech" (o06);
  - "inspection has been backed up" (o07, CNC 2);
  - "Lucas on Saturday overtime" and "floaters due December 19" (o12, Toro);
  - "Tomas strained his back" and "Diep's lifting limit was lifted" (o14, forklifts);
  - "two second-shift operator openings" (o16, Staffmark temps).
  - These are notes a person would connect by judgement (lifting injuries to forklift safety; openings to temps). No note link, relationship or record makes the connection.

| way, mean over six graphs | facts got / 127 | wider / 74 | bridgeable wider / 31 | read calls (median of medians) | source reads per answer, median | input tokens per answer, median | seconds per answer, median |
|---|--:|--:|--:|--:|--:|--:|--:|
| walking (part 2) | 82.8 | 33.2 | 19.7 | 16 | – | 10.7k | 10 |
| neighbourhood on call (part 2) | 86.0 | 36.5 | 19.8 | 15 | – | 11.5k | 9 |
| neighbourhood by default | 86.5 | 36.0 | 19.7 | 6 | – | 14.0k | 6.5 |
| neighbourhood by default + systems | 92.0 | 40.8 | 23.0 | 12.5 | 7 | 59.1k | 13.5 |

Per graph: runs/RSCORE3.md.

**Whose is what:**
- **The coordinator's:** the two ways and the prompt sentence ("The graph holds what people wrote and the shop's systems hold the records; you may use both.").
- **Mine:** the bridge judgements and my reading of the answers. I read every answer the code marked stale, both zero-score answers, every fact no way got, and every systems-arm answer that cites a quantity or date from the systems.
- Questions, facts and patterns are unchanged from 370b6b3, and part 2's prompt is unchanged. The source calls were reads only (describe and read).

**Freeze:** 290570a.

**Spend:** $0.62 for part 3 (135.943 → 136.560; cap $1.50). $18.44 left.

**Commits:** 290570a (freeze), plus the results commit.

---

# Part 4: was the agent shown the wider facts it missed?

**Takeaway.**
- **Both problems are real, and which one dominates depends on the graph.**
  - On the tight graphs (A), most missed wider facts were never connected: 23 a run, not connected within three connections of the question's direct notes, against 11 shown and not used. That is an insertion problem.
  - On the generous graphs (B), the largest group is facts the agent was shown and left out: 15 to 17.5 a run, against 10 to 13.5 not connected. That is a retrieval (use) problem.
  - On the embedding graphs (C) the two are about even: 10 to 15.5 shown and not used, 14.5 to 15 not connected.
- **Facts that were within reach but never shown are few:** 1.5 to 5.5 a run. So the default neighbourhood returns almost everything that is connected nearby.
- **Facts reachable only through the systems:** 4.5 to 6.5 a run without the systems; 1.5 to 2 with them, where the agent mostly made the hop.
- **Why shown facts were left out.** In 9 of the 10 answers I read, the agent judged the fact not relevant to the question and wrote a focused answer. In the tenth it used a neighbouring note on the same matter instead. None was cut short: no answer stopped, and none hit a limit.
- **Insertion still sets the ceiling.** The share of the 74 wider facts whose note lies within two connections of the direct notes is 0.32 (A), 0.44 (B) and 0.49 (C).

**Method (no model calls, no containers; reach4.mjs):**
- **Which note holds each fact:** out/fact-notes.json, read by me. A question's direct nodes are the notes that hold its direct facts.
- **"Shown":** every read call the agent made was replayed against the saved graph. The calls are deterministic: search with the default neighbourhood, open, and read_note. A fact counts as shown when a note holding it appeared in what came back.
  - Counting a note as shown only when its text came back, not just its id in a connection list, gives the same numbers (runs/REACH4-strict.md).
  - Source reads were not checked. The facts sit in notes, and no source row holds them.
- **The four classes:**
  1. shown and not used;
  2. within three current connections (no membership edges) of the direct notes but not shown;
  3. not connected within three;
  4. not connected, but bridgeable through the systems (out/bridges.json).

| graph | way | wider missed | 1 shown, not used | 2 in reach, not shown | 3 not connected | 4 systems only, hop not made | wider got |
|---|---|--:|--:|--:|--:|--:|--:|
| A-1 | default neighbourhood | 43 | 10 | 2 | 24 | 7 | 31 |
| A-1 | + systems | 31 | 13 | 2 | 15 | 1 | 43 |
| A-2 | default neighbourhood | 44 | 12 | 4 | 22 | 6 | 30 |
| A-2 | + systems | 32 | 12 | 2 | 16 | 2 | 42 |
| B-1 | default neighbourhood | 38 | 14 | 7 | 12 | 5 | 36 |
| B-1 | + systems | 34 | 19 | 4 | 9 | 2 | 40 |
| B-2 | default neighbourhood | 41 | 16 | 4 | 15 | 6 | 33 |
| B-2 | + systems | 35 | 16 | 6 | 11 | 2 | 39 |
| C-1 | default neighbourhood | 32 | 10 | 1 | 16 | 5 | 42 |
| C-1 | + systems | 33 | 14 | 0 | 18 | 1 | 41 |
| C-2 | default neighbourhood | 30 | 10 | 2 | 14 | 4 | 44 |
| C-2 | + systems | 34 | 17 | 3 | 11 | 3 | 40 |

| arm (mean of two graphs) | way | 1 shown, not used | 2 in reach, not shown | 3 not connected | 4 systems only | wider got | share of the 74 wider facts within two connections of the direct notes |
|---|---|--:|--:|--:|--:|--:|--:|
| A | default neighbourhood | 11.0 | 3.0 | 23.0 | 6.5 | 30.5 | 0.32 |
| A | + systems | 12.5 | 2.0 | 15.5 | 1.5 | 42.5 | 0.32 |
| B | default neighbourhood | 15.0 | 5.5 | 13.5 | 5.5 | 34.5 | 0.44 |
| B | + systems | 17.5 | 5.0 | 10.0 | 2.0 | 39.5 | 0.44 |
| C | default neighbourhood | 10.0 | 1.5 | 15.0 | 4.5 | 43.0 | 0.49 |
| C | + systems | 15.5 | 1.5 | 14.5 | 2.0 | 40.5 | 0.49 |

The agent got more wider facts than lie within two connections (for example A got 30 or more, against 0.32 × 74 ≈ 24) because it also searches notes by their words, not only walks from the direct notes.

**Ten class 1 answers** (a seeded draw, one per fact; why the fact was left out, my reading):

| graph and way | question | fact left out | why |
|---|---|---|---|
| B-1 + systems | o07 CNC 2 | Diep is running CNC 5 | judged not relevant: Diep is mentioned only as the one who heard the bearing |
| A-1 + systems | o09 HILL invoice | Lucas reported INSPECT-2 down | judged not relevant: the answer gives the gauge history without who reported it |
| C-1 default | o09 HILL invoice | customers complained about late parts | judged not relevant to an invoice call |
| A-2 default | o15 Cohu and Aetrium | Exatron's price to 15.10 | judged not relevant: other customers' pricing left out |
| A-2 + systems | o06 bar stock | three saw blades ordered | judged not relevant to a bar order |
| B-1 default | o12 Toro rush | inspection backed up | judged not relevant: the answer settles on BSE's certs |
| B-1 + systems | o07 CNC 2 | inspection backed up | judged not relevant: "CNC 2 … has no jobs queued", so no downstream concern raised |
| B-1 default | o13 Diep | Saturday overtime is double time | judged not relevant to scheduling Diep |
| C-2 + systems | o07 CNC 2 | BSE's job needs certs | judged not relevant: no job on CNC 2 |
| A-2 + systems | o13 Diep | Traernax starts on second shift | something else: it used the openings note (same matter) and named no new hire |

**What this says to work on:**
- **Insertion, for the tight graphs:** connecting what bears on what. Even generous linking leaves 10 to 15 wider facts a run not connected.
- **Retrieval, for the generous graphs:** the agent drops shown context it judges not relevant. The fix is in how it is asked to answer (what "fully aware" includes), not in what it is shown.
- **The systems:** they close most of the bridgeable gap when the agent may read them.

**No spend:** no model calls, no containers. Files: reach4.mjs, out/fact-notes.json (mine), runs/REACH4.md, runs/REACH4-strict.md and their .json.
