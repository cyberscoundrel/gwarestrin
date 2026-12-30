# The signals probe, seventh round: the closing ingestion run

**What this test freezes or flattens.**

- The class tree is fixed for the whole run, by design: the 19-class hand tree, read-only.
- One caller, a fresh agent for each note. Notes go in one at a time, in a fixed order.
- The same 68 notes as every earlier round, so no figure here is from unseen notes.
- For the four seeded runs, two test devices:
  - the source was enlarged with round six's 325 invented rows, in this round's own database copies only;
  - the graph was seeded from it by code with 410 nodes before note one.

  Neither is the design. The two closing runs use neither: the 85 standard rows and an empty graph.
- Two runs of each kind, in two waves of three.

Branch `claude/oracle-signals`, directory `graph-rag/eval/signals-r7/` (copied from `signals-r6/`; nothing outside it changed). Agents: GLM 5.3 Flash (OpenInference excluded). Every score: Jev. Freeze: 7e5144a. Runs and scores: 9a02bbd.

The user's words this round is held to: "right now all that matters on immediate ingestion is that the new or existing node gets relationships to the proper classes and instances that exist in the current structure and get flagged to the correct oracles immediately after and then respond with what was created to the caller, the relationships made between the new node and classes and instances is signal for whatever agent comes along later", and "can we keep the candidate pool large but not actually give it in context and instead have the linking agent filter and search through it, only putting class structure in context but limit the amount of instances so the agent still has a concept of the structure but has discretion on what instances to select as truly relevant candidates".

## What this round is

**The base** is round six's search worker:
- the plain code order (no Jev ranking), no guard, no "full" arm;
- one example per candidate class, at most 10 in all;
- turn cap 12, evidence rule "one", the tree read-only.

**Four changes:**
1. **Existing nodes are flagged.** At the flagging step, a node the note matched (did not make) that has no relationship to any oracle is scored again, exactly as a new node is. A node with any oracle relationship is left alone. Each re-flag is logged.
2. **The reply lists the relationships between instances.** Under each node: every relationship stated in this note that the node is an end of, with the few words, the other node, and the dependency if one was stated. The caller prompt gained one sentence: "Under each node it also lists the relationships to other nodes that were stated for this note."
3. **The key check** (the coordinator's addition, always on).
   - **When it applies:** a hand-back (`graph_read_worked`) that would newly tie a node to a row. It does not apply when the node is already tied to that oracle.
   - **When it refuses:** other live instances sharing a class with the node are tied to rows, and none of their rows is in the handed-back table. The refusal says which tables the class is tied in and that the read may be handed back for another node.
   - **When it accepts:** the class has no tied instance yet, or one of the class's tied instances is in that table.
4. **Same name** (the coordinator's addition, switch `--same-name`).
   - **On:**
     - **The mark:** when the worker links a section to node N with `graph_link`, and another live instance M sharing a class with N has a name whose compact form (letters and digits only, names.mjs's folding) equals one of N's, the link is made and marked ambiguous with M. Only `graph_link` triggers it, once per node per section.
     - **The reply:** under N it says "the graph cannot tell this node from M", with M's names and what it stands for.
     - **The call:** the caller gets an optional call, `graph_settle {section, node}`. The node must be N or one of its marked others in an unsettled mark of that section. The link moves to that node if it is not N, the mark is settled, and a signal goes on that node: section, from, by "caller", at. An unsettled mark stays.
     - **The prompt:** the caller prompt gains a bullet for the call, and "two calls ... neither" reads "three calls ... none".
   - **Off:** none of this.

**Runs:**
- **closing-1 and closing-2:** unseeded, the 85 standard rows, same name on.
- **seeded-on-1 and seeded-on-2:** round six's enlarged source and 410 seeded nodes, same name on.
- **seeded-off-1 and seeded-off-2:** the same with same name off.

## Takeaway

1. **The key check broke closing-1.** In an unseeded graph the first instance of a class to be tied decides which table the whole class may be tied in, and early ties can be wrong.
   - **What went wrong:** in closing-1 the caller tied "Breskund" (a vendor that is no row) to purchase order 3 and "HILL" to purchase order 1. It also tied two equipment nodes to maintenance tickets 3 and 4, rows the caller itself had made.
   - **What followed:** every later correct hand-back for a vendor or a piece of equipment was refused: 13 refusals, none right by the key (John Henry Foster three times, Staffmark, Master Fluid twice, Blaser, Hangsterfer's, HILL, the Toyota forklift twice, the pin gage set twice).
   - **The cost:** about 6 expected links, which closing-1 has with the right name and oracle but no key. That is why it made 61 links against closing-2's 70.
   - **In the other runs:** closing-2 had one refusal, and it was right (an "Exatron" node offered a job row). The seeded runs had none, because every class is tied correctly from the start.

   As built, the check only helps when the first ties of a class are right. In the design's own case, an empty graph, they are not always.
2. **Same name settled the Diep problem.**
   - **Marked links:** 11 and 9 in the seeded runs with same name on. The caller settled 9 and 8 of them, every settlement to the expected node, and one moved the link.
   - **Diep's expected links:** right in 6 of 6 in both runs, with one wrong link left in seeded-on-1 (an unsettled mark). With same name off, they went 2 right / 4 wrong and 0 right / 6 wrong; round six's plain runs went 0 / 6 and 2 / 5.
   - **Wrong-row links:** 3 and 2 with same name on, against 6 and 8 with it off and 8 and 8 in round six.
   - **The other pair it fired on:** CNC 1 and CNC 2, both seeded with the name "Vertical machining center": 3 marks a run, all settled right.
   - **Links:** 77 and 73, the most of any round, against 67 and 65 with same name off and 67 and 71 in round six.
3. **The longer reply did not change what the caller does.** It listed a median of 2 relationships a note (at most 6 to 10; 42 to 48 notes had one). Rows changed 15 to 21, receipts 15 to 21 and reads handed back 60 to 81 sit inside the spread of rounds four to six (14 to 22, 14 to 22, 52 to 67). The caller handed back more reads in the seeded same-name runs (81 and 70), where it also settled marks.
4. **Re-flagging seldom had anything to do.** Matched nodes with no oracle relationship: 0, 0, 0, 1, 2 and 1 a run. Of those 4, 1 got a flag; none has a row, so none could be judged right or wrong. A new node with no flag is rare to begin with: in the closing runs every new node with a row was flagged but one ("deliver the blanks by March", a commitment whose name names the blank material). It is the only node with a row unflagged at the end of any run.
5. **The closing runs against earlier rounds:** 61 and 70 links, against round five's 69 and 69 and round four's 71 and 75. Without the key check's cost, closing-1 is in the same range. Wrong-row links are 2 and 2. Flagging of new nodes with a row is 48 of 49 and 43 of 44 right, with one unflagged each.
6. **Load is as in round six:**
   - **Search arms:** worker input summed over a note's requests has a median of 11,400 to 13,200 tokens, flat by thirds. The largest single request is about 3,100 to 3,400 tokens. Worker turns median 4 to 5.
   - **Time:** 22 to 26 seconds a note for the worker and 21 to 30 for the caller.
   - **Failures:** no request failed and nothing malformed. One note ran out of turns (seeded-on-2), and one note had no worker call (seeded-off-2).

## The table

Round six's plain-1 and plain-2, round five's guard-off-1 and guard-off-2 and round four's hand-one-1 and hand-one-2 are counted by the same code. "-" means the measure does not exist in that run.

| | closing-1 | closing-2 | seeded-on-1 | seeded-on-2 | seeded-off-1 | seeded-off-2 | plain-1 (round six) | plain-2 (round six) | guard-off-1 (round five, unseeded) | guard-off-2 (round five, unseeded) | hand-one-1 (round four) | hand-one-2 (round four) |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Arm; nodes seeded | plain; 0 | plain; 0 | plain; 410 | plain; 410 | plain; 410 | plain; 410 | plain; 410 | plain; 410 | (round five); 0 | (round five); 0 | (round five); 0 | (round five); 0 |
| **1.** Expected links made, of 82 (the five name-only ones counted) | 61 | 70 | 77 | 73 | 67 | 65 | 67 | 71 | 69 | 69 | 71 | 75 |
| Links to a wrong row (of them to a seeded node) | 2 (0) | 2 (0) | 3 (3) | 2 (2) | 6 (6) | 8 (8) | 8 (8) | 8 (8) | 2 (0) | 3 (0) | 6 (0) | 2 (0) |
| Links to a seeded node the key does not expect for the note (of them in a table the note expects) | 0 (0) | 0 (0) | 24 (3) | 19 (2) | 23 (6) | 26 (8) | 29 (8) | 27 (8) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Duplicates (a worker's node for a row an older node stands for; of them of a seeded node) | 1 (0) | 0 (0) | 2 (2) | 2 (2) | 1 (1) | 1 (1) | 3 (3) | 1 (1) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Nodes the worker made; unwanted (by ruling); unlabelled | 90; 14; 17 | 94; 17; 22 | 50; 18; 15 | 51; 16; 18 | 52; 14; 22 | 44; 17; 14 | 54; 14; 23 | 61; 15; 31 | 93; 17; 21 | 96; 19; 22 | 87; 16; 13 | 84; 14; 14 |
| **2.** Expected links to an existing node, (a) in context (an example; for full and round four, the candidate list): links; linked / a new node instead / neither | 14; 12 / 0 / 2 | 15; 15 / 0 / 0 | 14; 13 / 0 / 1 | 14; 13 / 0 / 1 | 12; 12 / 0 / 0 | 11; 8 / 0 / 3 | 11; 11 / 0 / 0 | 12; 12 / 0 / 0 | 28; 26 / 0 / 2 | 29; 26 / 0 / 3 | 34; 32 / 0 / 2 | 34; 33 / 0 / 1 |
| **2.** Expected links to an existing node, (b) returned by a search or a list: links; linked / a new node instead / neither | 16; 15 / 0 / 1 | 17; 15 / 0 / 2 | 63; 58 / 1 / 4 | 63; 54 / 1 / 8 | 64; 48 / 1 / 15 | 64; 51 / 1 / 12 | 64; 50 / 1 / 13 | 63; 52 / 1 / 10 | 6; 3 / 0 / 3 | 5; 5 / 0 / 0 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 |
| **2.** Expected links to an existing node, (c) never shown: links; linked / a new node instead / neither | 2; 1 / 0 / 1 | 2; 1 / 0 / 1 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 | 1; 1 / 0 / 0 | 2; 0 / 0 / 2 | 2; 0 / 0 / 2 | 2; 1 / 0 / 1 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 |
| Searches that gathered the right node (its first 30 by code) | 22 | 26 | 86 | 84 | 87 | 86 | 80 | 86 | 0 | 0 | - | - |
| plain order: first / top 3 / top 10 / left out of the 10 | 21 / 22 / 22 / 0 | 25 / 25 / 26 / 0 | 67 / 79 / 86 / 0 | 63 / 77 / 84 / 0 | 62 / 83 / 87 / 0 | 61 / 79 / 86 / 0 | 59 / 77 / 80 / 0 | 60 / 80 / 86 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | - | - |
| jev order: first / top 3 / top 10 / left out of the 10 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 65 / 78 / 80 / 0 | 69 / 86 / 86 / 0 | - | - | - | - |
| **3.** graph_search_instances a note: median; largest; notes with none; in all | 2; 6; 1; 169 | 3; 7; 1; 199 | 3; 8; 1; 212 | 3; 11; 0; 208 | 3; 11; 1; 206 | 2; 8; 3; 195 | 2; 8; 1; 193 | 3; 7; 0; 207 | 2; 5; 3; 149 | 2; 7; 4; 156 | - | - |
| **3.** graph_list_instances a note: median; largest; notes with none; in all | 0; 4; 40; 36 | 0; 4; 43; 39 | 0; 4; 56; 21 | 0; 6; 56; 26 | 0; 3; 61; 16 | 0; 5; 56; 21 | 0; 3; 56; 21 | 0; 3; 59; 18 | 0; 4; 45; 32 | 0; 3; 50; 26 | - | - |
| **3.** graph_get_instance a note: median; largest; notes with none; in all | 0; 4; 58; 21 | 0; 4; 51; 24 | 0; 5; 47; 42 | 0; 6; 47; 40 | 0; 6; 52; 33 | 0; 6; 49; 38 | 0; 4; 53; 28 | 0; 3; 52; 27 | 0; 2; 59; 13 | 0; 3; 66; 4 | - | - |
| Notes with none of the three calls | 1 | 1 | 1 | 0 | 1 | 3 | 1 | 0 | 2 | 4 | - | - |
| New nodes made with no search for that name before it | 4 of 90 | 2 of 94 | 3 of 50 | 3 of 51 | 0 of 52 | 1 of 44 | 0 of 54 | 3 of 61 | 4 of 93 | 6 of 96 | - | - |
| **4.** Pool a note: median; largest | 49; 88 | 51; 93 | 422; 451 | 419; 451 | 420; 454 | 420; 446 | 417; 452 | 420; 463 | 47; 92 | 50; 94 | 52; 86 | 46; 84 |
| Pool, median by thirds | 22 / 47 / 75 | 26 / 51 / 82 | 420 / 427 / 440 | 419 / 423 / 366 | 420 / 428 / 371 | 420 / 424 / 359 | 418 / 340 / 369 | 420 / 428 / 376 | 23 / 46 / 76 | 23 / 48 / 82 | 24 / 50 / 79 | 22 / 44 / 74 |
| Example instances shown a note: median; largest | 9; 10 | 10; 10 | 10; 10 | 10; 10 | 10; 10 | 10; 10 | 10; 10 | 10; 10 | 22; 38 | 22; 39 | (every candidate shown) | (every candidate shown) |
| Worker's first message, characters, median by thirds | 3789 / 3562 / 3831 | 3942 / 3881 / 3629 | 3673 / 3835 / 3534 | 3902 / 3878 / 4258 | 3871 / 4004 / 3785 | 3789 / 3683 / 3671 | 3706 / 3777 / 3840 | 3747 / 3883 / 3893 | 5096 / 6501 / 7317 | 4895 / 6013 / 7084 | 4964 / 9584 / 15162 | 4955 / 9098 / 14209 |
| Worker turns a note: median; largest | 4; 9 | 5; 9 | 4; 9 | 4; 12 | 4; 10 | 4; 9 | 4; 11 | 4; 9 | 4; 7 | 4; 8 | 3; 6 | 3; 6 |
| Worker turns, median by thirds | 5 / 4 / 4 | 5 / 5 / 5 | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 5 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 3 / 3 / 2 | 3 / 3 / 3 |
| Worker input tokens a note, summed over its requests: median; largest | 12305; 33044 | 13181; 33215 | 13136; 35856 | 12826; 61548 | 12780; 43786 | 11421; 42205 | 12638; 47161 | 12995; 38240 | 16146; 27105 | 14177; 32871 | 11115; 25061 | 11366; 29964 |
| the same, median by thirds | 12520 / 13012 / 11519 | 13181 / 13000 / 13745 | 11163 / 13338 / 13322 | 11873 / 12660 / 13179 | 13635 / 12780 / 12543 | 11350 / 10990 / 12664 | 10525 / 13633 / 13312 | 11986 / 16112 / 12995 | 13462 / 16820 / 17498 | 13508 / 14322 / 17596 | 6244 / 10583 / 12312 | 6451 / 11859 / 13467 |
| Largest single worker request a note, input tokens: median; largest | 3098; 4092 | 3141; 5097 | 3406; 5680 | 3427; 6506 | 3371; 6331 | 3231; 7144 | 3372; 6541 | 3392; 5889 | 3946; 5497 | 3730; 5370 | not logged | not logged |
| the same, median by thirds | 3071 / 3113 / 3098 | 3212 / 3248 / 2952 | 3434 / 3611 / 3153 | 3320 / 3556 / 3415 | 3331 / 3528 / 3170 | 3305 / 3211 / 3056 | 3243 / 3724 / 3232 | 3231 / 3570 / 3241 | 3523 / 3813 / 4281 | 3504 / 3856 / 4280 | not logged | not logged |
| Seconds a note, descent: mean (median) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) |
| Seconds a note, worker: mean (median) | 24.4 (15.9) | 24.7 (15.6) | 22 (17.4) | 21.8 (16.5) | 23.2 (13.6) | 26.4 (16.1) | 21.5 (14.2) | 32.1 (18.7) | 29.9 (18.2) | 24.9 (18.7) | 15 (10.8) | 15.9 (11.9) |
| Seconds a note, flagging: mean (median) | 0.2 (0) | 0.2 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.2 (0.3) | 0.2 (0.3) | 0.1 (0) | 0.1 (0) |
| Seconds a note, caller: mean (median) | 22 (17.5) | 21.5 (14.9) | 27.7 (18.3) | 30.4 (16.4) | 23.8 (15.4) | 20.8 (12.1) | 23.1 (15.3) | 30.2 (17.6) | 27.2 (15.5) | 20.6 (14.8) | 20.1 (14.9) | 19.8 (15.7) |
| Seconds a note, whole note: mean (median) | 47.3 (39.7) | 47.1 (35.6) | 50.6 (38.9) | 53 (42.4) | 47.9 (35.6) | 48 (34.7) | 45.5 (32) | 63.2 (51.7) | 58 (39) | 46.5 (37.4) | 36 (28.8) | 36.6 (28.7) |
| Seconds a note, Jev ranking (inside the worker's): mean (median) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0.5 (0.4) | 0.5 (0.5) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Seconds a note, the worker without the ranking: mean (median) | 24.4 (15.9) | 24.7 (15.6) | 22 (17.4) | 21.8 (16.5) | 23.2 (13.6) | 26.4 (16.1) | 21.1 (13.9) | 31.6 (18.4) | 29.9 (18.2) | 24.9 (18.7) | 15 (10.8) | 15.9 (11.9) |
| Jev ranking calls a note; searches whose ranking failed | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 7.1; 0 | 8.2; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Worker requests that failed (for length or otherwise) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| **5.** New nodes with a row: right oracle / a wrong one only / none | 48 / 0 / 1 of 49 | 43 / 0 / 1 of 44 | 6 / 0 / 0 of 6 | 6 / 0 / 0 of 6 | 5 / 0 / 0 of 5 | 3 / 0 / 0 of 3 | 6 / 0 / 0 of 6 | 4 / 0 / 0 of 4 | 43 / 1 / 0 of 44 | 42 / 1 / 0 of 43 | 46 / 0 / 0 of 46 | 45 / 0 / 0 of 45 |
| **6.** Worker calls refused by code; malformed; out of turns | 2; 0; 0 | 7; 0; 0 | 2; 0; 0 | 2; 0; 1 | 4; 0; 0 | 2; 0; 0 | 2; 0; 0 | 8; 0; 0 | 3; 0; 0 | 7; 0; 0 | 3; 0; 1 | 4; 0; 0 |
| Notes where the worker made no call | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 2 | 1 |
| Spend: Jev reported (of it the ranking); GLM at list price | $0.0211 ($0); $0.1589 | $0.0214 ($0); $0.1596 | $0.0198 ($0); $0.1674 | $0.0199 ($0); $0.1684 | $0.0201 ($0); $0.1487 | $0.0197 ($0); $0.1517 | $0.0305 ($0.0105); $0.1505 | $0.0326 ($0.0122); $0.1641 | $0.0222 ($0); $0.1624 | $0.0222 ($0); $0.1373 | $0.0205 ($0); $0.1338 | $0.0205 ($0); $0.1278 |
| **B.** Re-flagged (matched, no oracle): scored; got a flag; with a row: right / wrong | 0; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 | 1; 0; 0 / 0 of 0 | 2; 1; 0 / 0 of 0 | 1; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 |
| Worker's nodes with a row still unflagged at the end | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| **C.** Relationships listed in the reply a note: median; largest; notes with one | 2; 6; 45 | 2; 10; 48 | 2; 8; 47 | 2; 8; 47 | 2; 10; 48 | 2; 10; 42 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 |
| Caller: source rows changed; receipts posted; reads handed back | 20; 20; 60 | 18; 18; 69 | 21; 21; 81 | 15; 15; 70 | 18; 18; 62 | 18; 18; 63 | 17; 17; 58 | 19; 19; 67 | 21; 22; 55 | 14; 14; 52 | 17; 17; 63 | 16; 17; 59 |
| Caller calls refused: on the sources; on the graph | 15; 13 | 10; 5 | 13; 1 | 13; 0 | 10; 0 | 11; 0 | 19; 3 | 12; 2 | 19; 3 | 5; 0 | 9; 4 | 11; 1 |
| Caller tool calls; GLM calls a note for the caller | 414; 4.6 | 388; 4.2 | 418; 4.2 | 379; 4 | 315; 3.7 | 322; 3.9 | 317; 3.9 | 371; 4.1 | 350; 4 | 280; 3.4 | 353; 4 | 325; 3.8 |
| **D.** Hand-backs refused by the key check; judged right | 13; 0 | 1; 1 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Worker's nodes tied to a key that is no row or a row of another class; wrong-row links from them | 4; 0 | 1; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 1; 0 | 0; 0 | 3; 0 | 2; 0 | 3; 3 | 0; 0 |
| **E.** Same name: links marked; settled (moved); settled to the expected row; unsettled with the right link | 0; 0 (0); 0; 0 | 0; 0 (0); 0; 0 | 11; 9 (1); 9; 1 | 9; 8 (0); 8; 1 | - | - | - | - | - | - | - | - |
| Diep (NGUD) expected links: right / to the other Diep Nguyen (NGDT), of | 4 / 0 of 6 | 6 / 0 of 6 | 6 / 1 of 6 | 6 / 0 of 6 | 2 / 4 of 6 | 0 / 6 of 6 | 0 / 6 of 6 | 2 / 5 of 6 | 5 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 |

**How the measures are counted.** The Diep row counts the 6 notes whose expected links include employee NGUD:
- "right" means the section is linked to a node tied to, or named for, NGUD;
- "to the other" means it is linked to a node tied to NGDT.

**How refusals are judged.** A key-check refusal is judged "right" when the node's class is not accepted for the offered table (`keys/accepted-classes.json`) and the offered row is not the node's own row by its name. Otherwise it is judged "wrong".

## F. What the closing runs still miss (of 82), and why

- **ux-w11, job 4471** (both runs): "their PO 4471". The worker links Toro and BSE but not the job; the number is the customer's PO and the job's number at once. Missed in every round.
- **ux-w14, Montana** (both): the worker searched, found nothing (the graph is empty of Montana), and linked the note to a class. Round six's added sentence did not change that. The seeded runs link the seeded Montana node.
- **ux-y02 HILL and PO 1, and ux-z04 HILL** (closing-1): the key check refused HILL's vendor hand-back, as above. Closing-2 linked HILL but made no node for the purchase order.
- **ux-v02, John Henry Foster:** refused by the key check three times in closing-1. In closing-2 the caller did not hand the read back.
- **ux-ac13 and ux-ad15, the 6061 aluminum bar** (both): the notes are about rack C1 and C2. The worker files the racks and the titanium, not the aluminum bar. Missed in every round.
- **ux-ad03 and ux-aw10, Diep / NGUD** (closing-1): no link to a Diep node tied to NGUD in these two notes; the caller did not hand back Diep's key there.
- **ux-am02, job 3260455** (both): the note gives no job number ("Brightline blanks run at about a 22 percent margin"). Missed in every round.
- **ux-aq07, Hyd-Mech and the saw** (both): "Ordered three saw blades for the Hyd-Mech". The worker files the blade order, not the vendor and the work center. Missed in every round.
- **ux-ai04, the Brightline blank** (closing-2): linked to the titanium bar instead (a wrong-row link).
- **ux-al04, Brightline** (closing-2): not linked.
- **Right node, right oracle, no key** (closing-1 only): Staffmark, Master Fluid, Blaser, Hangsterfer's and the Toyota forklift were refused by the key check. Job 3260372 and the 4140 bar were not handed back.

## Where this build departed from the brief

- **Same-name scope:** only `graph_link` triggers the mark. A new node is linked by `graph_new_instance`, and round four's refusal of an identical name in the same class covers most of that case.
- **The caller prompt with same name on** changes "two calls ... neither" to "three calls ... none" as well as adding the bullet. That is a forced second change.
- **A round-four self-test check was rewritten.** It tied a sales order in a class already tied to a job row, and the key check now refuses that. The test notes this and makes the tie directly.
- **How refusals are judged** is my rule, above.
- **The lanes for the closing runs** were seeded with the 85 standard rows only (`stack.sh reset LANE standard`). The scorer's name labels read the enlarged source in every run; round four to six's figures are unchanged under it.
- **Lanes:** wave one ran on lanes a (standard), b and c; wave two on a (standard) and b, seeded again, and d.
- **Plumbing checks:** two made-up notes, one unseeded on lane a and one seeded on lane b, both seeded again afterwards. Their files were deleted. The seeded check exercised `graph_settle` once, and it settled right.
- **Ranking code kept but off:** the Jev ranking code and the "full" arm's prompt are still in the files and are not used.

## Where the brief departs from the user's words

- **The key check is not in the user's words**, and it works against them. The user wants "the new or existing node" to get "relationships to the proper classes and instances" and the right oracle. A check that locks a class to the table of its first tie made the graph refuse correct ties for the rest of a run, whenever that first tie was wrong.
- **Same name is not in the user's words either.** It fits them: the graph says what it cannot tell apart, and the caller, who can read the source, settles it. It adds one optional call to the caller.
- **The reply listing relationships is the user's own:** "respond with what was created to the caller". The reply now also lists the relationships between instances, as round four's report asked. The caller did not act differently because of it.
- **Re-flagging existing nodes is the user's own** ("the new or existing node ... get flagged"). Under evidence rule "one" almost no node is left unflagged, so it had little to do.
- **The seeded runs** are a test device, as in round six.

## Not measured

- The key check with a rule that does not trust the first tie: for example a majority of the class's ties, or a check against the accepted-class key.
- Same name on in an unseeded graph with same-named nodes. The closing runs had no mark: no two nodes of one class got the same name.
- More than two runs of each kind, notes beyond the 68, and a later agent reading the signals.

## Spend

The account's usage went from $112.71 to $114.93: **$2.22**, covering two plumbing checks and the six runs. No call failed for lack of credit.

## Rules

None broken, as far as I know:
- **Nothing ran on the Mac but the ssh client.** Commands went as scripts on standard input, files through `tee`, and commit messages through `-F`.
- **The model key** was passed only by path and never read.
- **Only this round's own database copies were written:** `gwsynth-eval-signals-r7`'s SQL container.
- **Containers:** the list was saved to `/tmp/r7-containers-before.txt` (39 names) before anything started. After the project was removed, the list is identical.
- **Branch and rulings:** nothing was pushed, `main` was not moved, and the rulings file was not touched.

## Recompute

In `graph-rag/eval/signals-r7/`:

1. `./stack.sh up`
2. `node selftest.mjs`
3. `./stack.sh reset a standard`, then `./stack.sh run closing-1 a flow-run.mjs --name closing-1 --arm hand --evidence one --seed off --same-name on`
4. On an enlarged lane: `--seed on --same-name on|off`
5. `node b-score.mjs` (writes `runs/R7-summary.md`)
6. `./stack.sh down`
