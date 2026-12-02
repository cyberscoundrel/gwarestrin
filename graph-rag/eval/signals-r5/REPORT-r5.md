# The signals probe, fifth round: the candidate pool out of the worker's context

**What this test freezes or flattens.**

- The class tree is fixed for the whole run, by design: the 19-class hand tree only, read-only. The worker cannot ask for a class and nothing reviews the tree.
- One caller, a fresh agent for each note. Notes go in one at a time, in a fixed order. Each run starts from an empty graph.
- The same 68 notes as every earlier round, in the same order, so no figure here is from unseen notes.
- Three oracles carved from one synthetic database. No pruning worker and no class review.
- Two runs of each setting. Four runs went side by side (round four ran three at a time), so seconds are not strictly comparable.

Branch `claude/oracle-signals`, directory `graph-rag/eval/signals-r5/` (a copy of `signals-r4/`; nothing outside it changed). Agents: GLM 5.3 Flash (OpenInference excluded, as in round four). Every score: the Jev decision model. Freeze: 369186c. Runs and scores: 824ff71.

The user's words this round rests on: "can we keep the candidate pool large but not actually give it in context and instead have the linking agent filter and search through it, only putting class structure in context but limit the amount of instances so the agent still has a concept of the structure but has discretion on what instances to select as truly relevant candidates".

## What changed from round four

- **The pool** is computed as in round four: the classes the Jev descent reaches, every instance under them and their subclasses, and the one hop sideways along stated relationships. It is no longer printed to the worker.
- **In context:** each candidate class as before (name, parents, description), the number of pool instances under it (its subclasses included), and up to 3 examples. Each pool instance can be an example under one class only, its nearest candidate class. The examples are the instances with the most sections about them, ties to the most recently linked, then the older id. The note plays no part in choosing them. Pool instances under no candidate class (from the sideways hop) are given as a count.
- **Three new calls, answered by code from the pool, no model:**
  - `graph_search_instances {text, class?}`: up to 10 instances, best first. Each has its id, names, class and the oracle line as round four printed it.
  - `graph_list_instances {class, page?}`: 20 a page, ordered the same way as the examples.
  - `graph_get_instance {id}`: names, class, the oracle line, every stated relationship to another instance (with the other node's id and name), and the number of sections about it.
  
  Round four had no separate call for following relationships, so nothing was dropped.
- **The worker prompt:** only these parts changed.
  - The paragraph on what is shown now says the instances are examples and the rest are reached with the calls.
  - Step 1 says "in the graph under the candidate classes (among the examples, or found with the calls)".
  - Step 2 now opens with "Before you make a new node, look for an existing one with graph_search_instances."
  - Every other step is unchanged, including the read-only tree and `graph_relate`.
- **The guard, `--guard on|off`** (the coordinator's addition, not the user's).
  - **Every call, either setting:** each `graph_new_instance` call that passes round four's own checks is matched against every node in the graph and logged.
  - **On:** when a node's name is close, the new node is not made. The call answers with up to 5 matches and says to link one with `graph_link` or to repeat the call with `confirm_new: true`.
  - **Off:** the node is made as in round four.
- **Worker turn cap:** round four's was 6. It is now 12.

## How the search matches and ranks (`match.mjs`)

**Normalising.** This is `names.mjs`'s own, copied unchanged; the self-test checks the two copies agree:
- lower case;
- "gauge" read as "gage";
- a trailing "'s" dropped;
- split on anything that is not a letter or a digit;
- a word of five letters or more ending in a single "s" loses it.

A *significant* token is one that is not in names.mjs's NOISE list (the, a, job, po, order, machine, customer, vendor, part, material, ...) and is two characters or longer or all digits.

**Matching one name against the text.** Each instance is scored by its best-matching name. The tiers, best first:
- **Tier 3:** the same name. The compact forms (letters and digits only) are equal.
- **Tier 2:** the whole name sits inside the text, or the whole text inside the name, as an unbroken run of tokens. The contained side must have a significant token.
- **Tier 1:** the two share a significant token (a word or a number).

Anything else is no match.

**Ranking.** By tier, then more shared significant tokens, then the larger share of the name's significant tokens. Ties go to more sections about the instance, then the most recently linked, then the older id. The search covers the pool, plus nodes made earlier in the same note. A `class` given must be a candidate class, and it narrows the search to that class and its subclasses.

**The guard's rule.** A new name is close to an existing name when either:
- the compact forms are equal, or
- every significant token of the shorter name (the one with fewer significant tokens) is among the longer name's.

It is matched against every live node in the graph.

## Takeaway

1. **The context stops growing with the graph.** The worker's first message (note, classes, examples) has a median of about 5,000 / 6,000 / 7,000 characters in the first / middle / last third of the notes. In round four it was 5,000 / 9,300 / 14,700. The largest single worker request has a median of 3,500 → 4,300 tokens over the thirds and is never above 5,755. The pool itself grows exactly as before (median 47 to 50; 73 to 82 in the last third).
2. **Total worker input per note did not fall; it rose.** The summed tokens have a median of 14,177 to 16,978, against 11,115 and 11,366. The cause is more turns: the median is 4 to 5 against 3, and the worker makes about 4.3 model calls a note against 2.7. Each request carries the system text, seven tool definitions and the history so far. Worker time went from 15 to 25-30 seconds a note; a whole note took 47-58 seconds against 36. In the last third the summed figure is 17,000-20,000 against 12,300-13,500, but it grows more slowly: 13,500 → 17,500 against 6,200 → 12,300.
3. **The worker searches almost every note, and search finds what it needs.** It made a median of 2 searches a note (149 to 168 a run). Lists were rare (26-34 a run) and gets rarer (3-13). Of about 90 new nodes, 0, 3, 4 and 6 were made without a search for that name first, and those are event-like names such as "layoff plan" and "C2". For expected links to a node that already existed:
   - **Among the examples:** 28-30, of which 26-27 were linked.
   - **Not among the examples but returned by a call:** 3-6, of which 3, 4, 3 and 5 were linked.
   - **Never shown:** once in four runs.

   No expected link was lost to an existing node by making a new node instead.
4. **Links are slightly down: 67, 71, 69 and 69 of 82, against 71 and 75.** Wrong-row links are 2-3, against 6 and 2, and there are no two nodes for one row anywhere. The losses are not search misses:
   - **Montana (ux-w14), all four runs.** The worker searched, found nothing, and filed the note at the class level instead of making a node. Round four made the node.
   - **PO 1 (ux-y02), all four runs**, and also in hand-one-2. The worker made a node for HILL and the gage pins, but none for the purchase order.
   - **John Henry Foster (ux-v02), three runs.** Twice the worker gave a blank reply: once after three searches, once on its first turn. Once the search's shared word "john" returned the employee "John F." and the worker linked the note to him and added the name to him.
5. **Oracle flagging is unchanged:** 41 of 42, 44 of 44, 43 of 44 and 42 of 43 right, with one node flagged to a wrong oracle only in each guard-off run.
6. **The guard caught nothing, because there was nothing to catch.**
   - **Guard on:** it held 16 and 17 nodes. Afterwards the worker:
     - linked a match 3 and 4 times; by the key, 0 right, 2 wrong, the rest not judgeable;
     - confirmed a new node 12 and 11 times; 5 right, 0 duplicates, the rest have no row;
     - did neither 1 and 2 times.
   - **Guard off:** the guard would have held 18 and 16 nodes, and not one of them became a duplicate. Round four, reconstructed from its graphs, gives 14 and 11, also with no duplicate.
   - **What the holds are:** almost all are a name for an event or a decision that contains a member's name: "Exatron burr problem", "diep lifting limit", "Kayla's temp assignment", "three saw blades", "Brightline's PO".
   - **The two wrong links:** "Brightline blanks" and "Brightline's PO" were held, and the worker linked the customer Brightline. Both notes expect the customer link anyway, so neither cost an expected link.

   With this rule the guard costs turns and does not stop duplicates: the hand tree makes no duplicates to stop.
7. **More nodes nobody wanted:** 18 to 22 unlabelled against 13 and 14, and 87 to 96 nodes made against 87 and 84. These are mostly the event-like names above.

## The table

Round four's hand-one-1 and hand-one-2 are counted by the same code. "-" means the measure does not exist in that run.

| | guard-on-1 | guard-on-2 | guard-off-1 | guard-off-2 | hand-one-1 (round four) | hand-one-2 (round four) |
|---|--:|--:|--:|--:|--:|--:|
| Guard | on | on | off | off | (none) | (none) |
| **1.** Expected links made, of 82 (the five name-only ones counted) | 67 | 71 | 69 | 69 | 71 | 75 |
| Links to a wrong row; two nodes for one row | 3; 0 | 3; 0 | 2; 0 | 3; 0 | 6; 0 | 2; 0 |
| Nodes made; unwanted; unlabelled | 87; 15; 19 | 90; 17; 18 | 93; 17; 21 | 96; 19; 22 | 87; 16; 13 | 84; 14; 14 |
| **2.** New nodes with a row: right oracle / a wrong one only / none | 41 / 0 / 1 of 42 | 44 / 0 / 0 of 44 | 43 / 1 / 0 of 44 | 42 / 1 / 0 of 43 | 46 / 0 / 0 of 46 | 45 / 0 / 0 of 45 |
| **3.** graph_search_instances a note: median; largest; notes with none; in all | 2; 6; 3; 168 | 2; 5; 5; 161 | 2; 5; 3; 149 | 2; 7; 4; 156 | - | - |
| **3.** graph_list_instances a note: median; largest; notes with none; in all | 0; 4; 49; 29 | 0; 3; 45; 34 | 0; 4; 45; 32 | 0; 3; 50; 26 | - | - |
| **3.** graph_get_instance a note: median; largest; notes with none; in all | 0; 1; 65; 3 | 0; 3; 58; 13 | 0; 2; 59; 13 | 0; 3; 66; 4 | - | - |
| Notes with none of the three calls | 2 | 5 | 2 | 4 | - | - |
| New nodes made with no search for that name before it | 0 of 87 | 3 of 90 | 4 of 93 | 6 of 96 | - | - |
| Expected links to an existing node, (a) in context (round five: an example; round four: the candidate list): links; linked / a new node instead / neither | 30; 26 / 0 / 4 | 29; 27 / 0 / 2 | 28; 26 / 0 / 2 | 29; 26 / 0 / 3 | 34; 32 / 0 / 2 | 34; 33 / 0 / 1 |
| Expected links to an existing node, (b) returned by a search, list, get or the guard: links; linked / a new node instead / neither | 3; 3 / 0 / 0 | 4; 4 / 0 / 0 | 6; 3 / 0 / 3 | 5; 5 / 0 / 0 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 |
| Expected links to an existing node, (c) never shown: links; linked / a new node instead / neither | 0; 0 / 0 / 0 | 1; 0 / 0 / 1 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 |
| **4.** graph_new_instance calls; with a close node (round four: nodes made; with a close node, reconstructed) | 103; 28 | 107; 29 | 93; 18 | 96; 16 | 87; 14 | 84; 11 |
| Guard held the node | 16 | 17 | - | - | - | - |
| then linked a match: right / wrong / not judged by the key | 3: 0 / 1 / 2 | 4: 0 / 1 / 3 | - | - | - | - |
| then confirmed new: right / wrong (a duplicate) / not judged | 12: 2 / 0 / 10 | 11: 3 / 0 / 8 | - | - | - | - |
| then neither | 1 | 2 | - | - | - | - |
| Made with a close node (off, and round four reconstructed: the guard would have held it; on: made on a confirmed repeat after a hold): duplicate / not / not judged | 12: 0 / 3 / 9 | 12: 0 / 3 / 9 | 18: 0 / 3 / 15 | 16: 0 / 3 / 13 | 14: 0 / 7 / 7 (reconstructed) | 11: 0 / 3 / 8 (reconstructed) |
| **5.** Pool a note (round four: the candidate list shown): median; largest | 47; 86 | 49; 89 | 47; 92 | 50; 94 | 52; 86 | 46; 84 |
| Pool, median by thirds | 22 / 45 / 73 | 24 / 47 / 74 | 23 / 46 / 76 | 23 / 48 / 82 | 24 / 50 / 79 | 22 / 44 / 74 |
| Example instances shown a note: median; largest | 20; 39 | 21; 37 | 22; 38 | 22; 39 | (every candidate shown) | (every candidate shown) |
| Worker turns a note: median; largest | 4; 7 | 5; 9 | 4; 7 | 4; 8 | 3; 6 | 3; 6 |
| Worker turns, median by thirds | 4 / 4 / 4 | 5 / 4 / 5 | 4 / 4 / 4 | 4 / 4 / 4 | 3 / 3 / 2 | 3 / 3 / 3 |
| Worker input tokens a note, summed over its requests: median; largest | 14583; 30784 | 16978; 43241 | 16146; 27105 | 14177; 32871 | 11115; 25061 | 11366; 29964 |
| the same, median by thirds | 13439 / 15939 / 16991 | 14090 / 15866 / 20166 | 13462 / 16820 / 17498 | 13508 / 14322 / 17596 | 6244 / 10583 / 12312 | 6451 / 11859 / 13467 |
| Largest single worker request a note, input tokens: median; largest | 3710; 5755 | 3770; 5644 | 3946; 5497 | 3730; 5370 | not logged | not logged |
| the same, median by thirds | 3578 / 3727 / 4330 | 3576 / 3754 / 4181 | 3523 / 3813 / 4281 | 3504 / 3856 / 4280 | not logged | not logged |
| Seconds a note, descent: mean (median) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) |
| Seconds a note, worker: mean (median) | 25.2 (17.7) | 27.6 (19.7) | 29.9 (18.2) | 24.9 (18.7) | 15 (10.8) | 15.9 (11.9) |
| Seconds a note, flagging: mean (median) | 0.2 (0) | 0.2 (0) | 0.2 (0.3) | 0.2 (0.3) | 0.1 (0) | 0.1 (0) |
| Seconds a note, caller: mean (median) | 22.2 (15.9) | 18.7 (13.9) | 27.2 (15.5) | 20.6 (14.8) | 20.1 (14.9) | 19.8 (15.7) |
| Seconds a note, whole note: mean (median) | 48.2 (41.9) | 47.2 (31.8) | 58 (39) | 46.5 (37.4) | 36 (28.8) | 36.6 (28.7) |
| **6.** Worker calls refused by code (guard answers apart); guard answers; malformed; out of turns | 2; 16; 0; 0 | 3; 17; 0; 0 | 3; 0; 0; 0 | 7; 0; 0; 0 | 3; 0; 0; 1 | 4; 0; 0; 0 |
| Notes where the worker made no call | 1 | 2 | 0 | 0 | 2 | 1 |
| Spend: Jev (reported); GLM at list price | 0.0213; 0.151 | 0.0211; 0.1519 | 0.0222; 0.1624 | 0.0222; 0.1373 | 0.0205; 0.1338 | 0.0205; 0.1278 |

**How round four counted its token figure.** It is the input tokens the provider reported for every worker request in a note, summed over the turns, and then the median over the 68 notes: 11,115 and 11,366. Round five's "summed" row is the same count. Round four did not log single requests, so its largest request cannot be given. The comparable figure is the first message, above: in the last third, round four's median first message was about 2.1 times round five's (14,700 characters against 7,000).

**The recall measure.**
- **Which links count:** an expected link counts when a node made in an earlier note carries that row's label, by key or by name, at the end of the run.
- **Category (a):** "In context" means among the examples in round five, and on the candidate list in round four.
- **"Linked":** the worker itself linked that node.

**The guard's verdicts.**
- **How a match is judged:** by the key. The held name's row (`names.mjs`) is compared with the row of the node the worker linked or made.
- **"Not judged":** either side has no row, which is the case for most event-like names.
- **"Duplicate":** the node made carries the row of one of its close matches.

## Where this build departed from the brief

- **The pool keeps round four's sideways hop.** Round four's candidates included it, so "computed exactly as in round four" keeps it. Pool instances under no candidate class appear in the prompt as a count only.
- **Choosing and counting examples:**
  - Each pool instance is an example under its nearest candidate class only, so one instance is not shown under both a class and its parent.
  - The count under a class includes its subclasses.
  - Ties after "most recently linked" go to the older id.
  - Because the cap is 3 per class and a note reaches about 13 classes, the median is 20 to 22 examples a note (at most 39), not "a few".
- **Search scope:** besides the pool, search also covers nodes made earlier in the same note. NOISE words are ignored for shared words.
- **The guard's matches may lie outside the pool, and once shown they can be linked.** Otherwise `graph_link` would refuse the very node the guard named.
- **`confirm_new` only counts as the repeat of a held call for the same name in the same note.** The plumbing check showed the worker passing `confirm_new: true` on a first call, which would step round the guard. The change was made before the freeze. `confirm_new` appears only in the guard-on tool schema; the prompt is the same in both settings.
- **The guard runs after round four's own checks.** Round four's refusal of an identical name under the same class still applies in both settings.
- **Before the freeze:** the self-test, the scorer run on round four's two runs (it reproduces 71, 75, 11,115 and 11,366), and one plumbing check on two made-up notes on lane a, which was then seeded again. The check's files were deleted.
- **After the freeze, scorer only:** one row label and one list line of the guard measure were renamed. In a guard-on run, a node made with a close name is the confirmed repeat after a hold, not a call that gave `confirm_new` at once. No count changed.
- **Round four's guard figures are reconstructed** from its graphs: each node as first named, against every node made before it under any of its present names, with merges ignored.
- **Commits** were made with `git -c user.name=cyberscoundrel -c user.email=...`, because git on the host has no identity. That matches every earlier commit on the branch, and no git configuration was changed.

## Where the brief departs from the user's words

- **"Have the linking agent filter and search through it."** The search is code matching on names. The agent cannot search by what an instance is, by its relationships or by its oracle; only a list by class gets past a name. This held up here because almost every member has a distinctive name. Where a member is named by kind ("the saw", "the PO"), name search cannot find it. One such search ("John Henry Foster" finding "John F.") led to a wrong link.
- **"Limit the amount of instances."** The brief limits examples per class, not in total, so the amount in context grows with the number of classes the descent reaches (median 20, at most 39). It no longer grows with the graph.
- **"Discretion on what instances to select."** The guard (the coordinator's addition) takes some of it back. Code refuses the worker's choice and makes it argue again. It fired 33 times in two runs and never prevented a duplicate.
- **"Keep the candidate pool large."** The pool is as large as round four's, but it is still bounded by the descent. The guard is the only part that looks beyond it.

## Not measured

- A larger graph, or notes beyond the 68. The graph is still small (about 90 nodes), so a search seldom has more than a few hits and the pool fits in 5 pages.
- A different guard rule. Requiring the same normalised name, or excluding names that are clearly events, would have held 0 to 2 nodes here.
- Whether the same examples help or hurt compared with none at all.
- Spread beyond two runs of each setting.

## Spend

The OpenRouter account's usage went from $108.62 to $110.12 over the plumbing check and the four runs: **$1.50**. Of that, Jev reported $0.09, and GLM at list price was $0.60; the GLM providers charged more than list. The account's total credit rose from $115 to $135 while the runs were going. I did not do that. No call failed for lack of credit.

## Rules

None broken, as far as I know:
- **Nothing ran on the Mac but the ssh client.** Every command went to the host as a script on standard input, every file through `tee`, and every commit message as a file.
- **The model key** was passed only by path and never read.
- **Containers.** The stack was its own compose project (`gwsynth-eval-signals-r5`) and is removed. The container list was saved to `/tmp/r5-containers-before.txt` before anything started (39 names) and compared after the project was removed: the two lists are identical.
- **Branch and rulings.** Nothing was pushed, `main` was not moved, and `~/reviews/design-rulings.md` was not written to.
- **ssh dropped once,** before any work began. The first attempt found it refusing connections; that attempt did nothing on the host.

## Recompute

In `graph-rag/eval/signals-r5/`:

1. `./stack.sh up`
2. `node selftest.mjs`
3. `./stack.sh run guard-on-1 a flow-run.mjs --name guard-on-1 --arm hand --evidence one --guard on` (lanes b, c and d for the other three runs; `--guard off` for the off runs)
4. `node b-score.mjs` (no model; writes `runs/R5-summary.md`, which holds every list behind these tables)
5. `./stack.sh down`
