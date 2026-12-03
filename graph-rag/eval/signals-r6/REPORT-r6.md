# The signals probe, sixth round: the search under load, on a seeded graph

**What this test freezes or flattens.**

- **The source was enlarged with invented rows, for this round only.** 325 rows were added to the 85 standard ones, in round six's own database copies.
- **The graph was seeded from the source by code before note one:** 410 nodes, one per row, each resolved to its row.

  Neither is the design. The design keeps rows in the source, and the graph holds only what notes and signals put there.
- **The class tree is fixed for the whole run, by design:** the 19-class hand tree only, read-only.
- **One caller and one note at a time:** a fresh caller agent for each note, and the notes in a fixed order.
- **The same 68 notes as every earlier round**, so no figure here is from unseen notes.
- **Seeded nodes are thin:** they carry only the names the code took from their rows. They have no sections and no relationships between instances.
- **Two runs of each arm**, in two waves of three.

Branch `claude/oracle-signals`, directory `graph-rag/eval/signals-r6/` (copied from `signals-r5/`; nothing outside it changed). Agents: GLM 5.3 Flash (OpenInference excluded). Every score is Jev's. Freeze: 403cc1c. Runs and scores: bea45c0.

The user's words, still the standard: "can we keep the candidate pool large but not actually give it in context and instead have the linking agent filter and search through it, only putting class structure in context but limit the amount of instances so the agent still has a concept of the structure but has discretion on what instances to select as truly relevant candidates".

## What changed from round five

- **The source, enlarged.** `extra/gen-rows.mjs` writes `extra/extra-rows.json` from a fixed seed. `extra/load-sql.mjs` loads it into each of round six's lanes after the standard seed, and only into those lanes (it refuses any database name but GwSynthA to GwSynthD).
  - Every reference in the new rows points at a real row: a job's customer, sales order and part; a step's job and work center; a punch's employee, job and work center; a purchase order's vendor; a ticket's equipment.
  - The standard 85 rows are unchanged. For tables whose key the database assigns, the counter is set back to the largest standard key, so a row the caller adds gets the same key as in earlier rounds.

  Rows per table, standard + invented = total:

  | Table | Standard | Invented | Total |
  |---|--:|--:|--:|
  | Customer | 7 | 35 | 42 |
  | Vendor | 8 | 35 | 43 |
  | Work_Center | 10 | 12 | 22 |
  | Employee | 9 | 45 | 54 |
  | Equipment | 4 | 18 | 22 |
  | Material | 9 | 45 | 54 |
  | Sales_Order | 6 | 35 | 41 |
  | Job | 8 | 40 | 48 |
  | Job_Operation | 15 | 20 | 35 |
  | Time_Punch | 5 | 5 | 10 |
  | Purchase_Order | 2 | 30 | 32 |
  | Maintenance | 2 | 5 | 7 |
  | **All** | **85** | **325** | **410** |

- **The check that no invented row is a plausible referent** (`extra/check-rows.mjs`, run in the self-test).
  - *The vocabulary:* every significant token (names.mjs's normalising) of the 68 notes, of the key's names, and of the standard rows' key and name cells.
  - *The rule:* an invented row's key and name or description may share a token with that vocabulary only when the token is a generic word:
    - in company names: instrument, medical, metal, supply, staffing, system, tool, tooling, industrial, service, product;
    - in work centers: vertical, horizontal, machining, center, turning, cnc;
    - in purchase orders and equipment: set, restock, temporary, staff, shipping, calibration, and.
  - *Never allowed:* a shared number. No invented employee carries any first or last name in the vocabulary. This is stricter than the brief, which allowed a first name the notes use together with more. No invented name equals a standard row's name or a name in the key.
  - *Result:* no violation. 47 invented rows share a token, all generic: 7 customers ("Instruments", "Medical"), 18 vendors ("Metals", "Supply", "Services", "Staffing", "Tooling"), 5 work centers ("CNC 24" to "CNC 29", with words such as "machining center"), 3 equipment sets and 14 purchase orders. All 47 are in `REPORT-r6-rows.txt`.
  - *Changed by the check before the freeze:*
    - CNC 11/13/14 became 24/26/27, because those numbers are standard step keys;
    - "Height gage" and "Bore gage set" became "Height stand" and "Bore micrometer set" (the notes say gauge);
    - "Gear blank", "Pump cover" and "Valve body" were renamed (blank, cover and body are note or standard words);
    - two-letter Customer_PO prefixes such as "IS-" and "NO-" became three letters;
    - "Shop crane", "Bench grinder" and "Floor scale" were renamed;
    - "Calibration due", "Annual certification" and "Filter change" were renamed.

  No forklift, saw, blade, bar, blank, socket, floater, titanium, aluminum, compressor or gage row was invented, because notes name those things by kind.
- **The seeding** (`seed.mjs`). One node per row, of the hand-tree class made for its table, resolved to its row (`made_by` "seed"), in a fixed shuffled order. Names, as separate names of the node:

  | Table | Names |
  |---|---|
  | Customer, Vendor | the key; Name |
  | Employee | the key; "First Last" |
  | Work_Center, Equipment, Material | the key; Description |
  | Sales_Order | the number; "customer PO P from C" |
  | Job | the number; "job J for C, part P" |
  | Job_Operation | "operation K"; "job J step S at W" |
  | Time_Punch | "punch K"; "E punch on DATE" |
  | Purchase_Order | "PO K"; Description |
  | Maintenance | "maintenance K"; Description |

- **Examples:** one per candidate class, at most 10 in all, the classes taken in descent-score order. The per-class counts stay.
- **The guard is removed.**
- **One sentence added to step 2:** "When you have looked and the member is not there, make the node with graph_new_instance; do not link the section to a class instead." The only other prompt change is the one the examples force: "for some classes one of them is shown as an example (ten at most in all)".
- **The rank switch** (the coordinator's addition):
  - *How it works:* the code match gathers up to 30 matches. Jev scores each one against the note, and both orders are logged for every search in both search arms. "plain" returns the code order's first 10; "jev" returns the score order's first 10, with ties kept in the code order.
  - *The frozen question:* "The machine shop work note in `note` is being filed in the shop's knowledge graph. The filer searched the graph for the words in `search`, and `node` is one instance the search found: its names, its class, and the data source row it stands for, if any. Is the note about this one instance, so that the note should be linked to it? Judge this instance, not the note as a whole. A different member of the same class (another company, another person, another machine, another job, another order) is not it, even when the names share a word. An instance the note does not mention, by name or clearly, is not it."
  - *The state:* `{ note, search, node: { names, classes, stands_for } }`.
- **The "full" arm:** round four's worker prompt, copied unchanged and checked in the self-test, with the whole candidate list in context and round four's four calls.
- **Unchanged:** the 19-class tree read-only, evidence rule "one", the caller, the write wrapper, receipts as signals only, and a turn cap of 12 for every arm.

## Takeaway

1. **Search carried the load, and found what it had to.** About 76 expected links per run went to a node that already existed: a seeded node, or one made earlier.
   - Among the 10 examples: 11 to 15, all of them linked.
   - Returned by a search or a list: 61 to 64, of which 48 to 52 were linked.
   - Never shown: 1 to 3.

   In round five the split was the other way round (28 to 29 from examples, 5 to 6 from calls).
2. **When a search gathered the right node, it was always in the first 10, in both orders.** That happened in 80 to 91 searches a run.
   - **Ranked first:** the Jev order put the right node first in 65, 69, 70 and 65 of them; the code order did so in 59, 60, 67 and 62 of the same searches.
   - **In the top 3:** 78-90 against 76-84.
   - **Effect on links:** returning the Jev order did not add links (jev 70 and 66 against plain 67 and 71).
   - **Cost:** 7 to 8 Jev calls and 0.5 seconds a note, about a cent a run.
3. **Links are level across the arms and with round five:** plain 67 and 71, jev 70 and 66, full 74 and 69, against round five's unseeded 69 and 69. The spread within an arm is as large as the spread between arms.
4. **Most wrong-row links come from one thing in the standard data: two employees named Diep Nguyen.** NGDT is inactive and NGUD active. On a seeded graph both are nodes, and every arm sometimes links the wrong one: 6, 5, 1, 5, 0 and 6 of the 8, 8, 2, 7, 1 and 8 wrong-row links. In the unseeded rounds only the active row was ever tied, by the caller's read. Without Diep, wrong-row links are 0 to 2 a run. The same pair accounts for 1 to 6 of the expected links not made.
5. **The other misses are round four's hard notes:** rack C1/C2 (ux-ac13, ux-ad15), "PO 4471" (ux-w11), PO 1 (ux-y02), the Brightline margin note (ux-am02) and Hyd-Mech (ux-aq07). Search did not make them worse or better.
6. **Load:**
   - **Search arms:** the worker's first message stays at about 3,700 to 3,900 characters for the whole run. The largest single request has a median of 3,200 to 3,800 tokens. Summed over a note's requests, the median is 12,400 to 13,100 tokens, lower than round five's 14,200 to 16,100 because there are fewer examples.
   - **Full arm:** its first message is 50,000 to 59,000 characters and its largest request about 18,300 tokens a note. Summed, it is 37,500 to 38,600, about three times the search arms. But it takes 2 turns against 4, and the worker's time is 16 to 18 seconds against 21 to 32.
   - **No request failed for length.**
7. **The worker makes half as many nodes, because the rows already exist:** 45 to 61 in the search arms and 39 to 41 in full, against 93 to 96 unseeded.
   - **Duplicates:** 1 to 3 a run, and every one ended merged into the seeded node by the caller's key.
   - **New nodes made without a search for the name first:** 0 to 3.
   - **Unlabelled nodes:** 18 to 31 in the search arms against 11 to 15 in full.
8. **Oracle flagging** among new nodes with a row is right every time, but there are only 2 to 6 such nodes a run.
9. **Links to a seeded node the key does not expect:** 23 to 29 a run. Most are to things the note does name but the key never listed as links: EPP-D98 parts, CNC 3 and CNC 5 in marker-4, SHIPPING, the saw blade. The key lists expected links only, so these are counted, not judged. Those in a table the note expects a row of are the wrong-row links above.

## The table

Round five's guard-off-1 and guard-off-2 (unseeded) are counted by the same code. "-" means the measure does not exist in that run.

| | plain-1 | plain-2 | jev-1 | jev-2 | full-1 | full-2 | guard-off-1 (round five, unseeded) | guard-off-2 (round five, unseeded) |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| Arm; nodes seeded | plain; 410 | plain; 410 | jev; 410 | jev; 410 | full; 410 | full; 410 | (round five); 0 | (round five); 0 |
| **1.** Expected links made, of 82 (the five name-only ones counted) | 67 | 71 | 70 | 66 | 74 | 69 | 69 | 69 |
| Links to a wrong row (of them to a seeded node) | 8 (8) | 8 (8) | 2 (2) | 7 (7) | 1 (1) | 8 (8) | 2 (0) | 3 (0) |
| Links to a seeded node the key does not expect for the note (of them in a table the note expects) | 29 (8) | 27 (8) | 23 (2) | 27 (7) | 23 (1) | 29 (8) | 0 (0) | 0 (0) |
| Duplicates (a worker's node for a row an older node stands for; of them of a seeded node) | 3 (3) | 1 (1) | 2 (2) | 1 (1) | 1 (1) | 1 (1) | 0 (0) | 0 (0) |
| Nodes the worker made; unwanted (by ruling); unlabelled | 54; 14; 23 | 61; 15; 31 | 45; 12; 19 | 49; 15; 18 | 39; 14; 11 | 41; 13; 15 | 93; 17; 21 | 96; 19; 22 |
| **2.** Expected links to an existing node, (a) in context (an example; for full and round four, the candidate list): links; linked / a new node instead / neither | 11; 11 / 0 / 0 | 12; 12 / 0 / 0 | 15; 15 / 0 / 0 | 11; 11 / 0 / 0 | 77; 69 / 0 / 8 | 77; 64 / 0 / 13 | 28; 26 / 0 / 2 | 29; 26 / 0 / 3 |
| **2.** Expected links to an existing node, (b) returned by a search or a list: links; linked / a new node instead / neither | 64; 50 / 1 / 13 | 63; 52 / 1 / 10 | 61; 48 / 1 / 12 | 63; 49 / 1 / 13 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 | 6; 3 / 0 / 3 | 5; 5 / 0 / 0 |
| **2.** Expected links to an existing node, (c) never shown: links; linked / a new node instead / neither | 2; 0 / 0 / 2 | 2; 1 / 0 / 1 | 1; 1 / 0 / 0 | 3; 0 / 0 / 3 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 |
| Searches that gathered the right node (its first 30 by code) | 80 | 86 | 91 | 84 | - | - | 0 | 0 |
| plain order: first / top 3 / top 10 / left out of the 10 | 59 / 77 / 80 / 0 | 60 / 80 / 86 / 0 | 67 / 84 / 91 / 0 | 62 / 76 / 84 / 0 | - | - | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 |
| jev order: first / top 3 / top 10 / left out of the 10 | 65 / 78 / 80 / 0 | 69 / 86 / 86 / 0 | 70 / 90 / 91 / 0 | 65 / 83 / 84 / 0 | - | - | - | - |
| **3.** graph_search_instances a note: median; largest; notes with none; in all | 2; 8; 1; 193 | 3; 7; 0; 207 | 3; 12; 1; 209 | 3; 9; 2; 195 | - | - | 2; 5; 3; 149 | 2; 7; 4; 156 |
| **3.** graph_list_instances a note: median; largest; notes with none; in all | 0; 3; 56; 21 | 0; 3; 59; 18 | 0; 4; 53; 28 | 0; 3; 56; 19 | - | - | 0; 4; 45; 32 | 0; 3; 50; 26 |
| **3.** graph_get_instance a note: median; largest; notes with none; in all | 0; 4; 53; 28 | 0; 3; 52; 27 | 0; 5; 47; 48 | 0; 3; 47; 37 | - | - | 0; 2; 59; 13 | 0; 3; 66; 4 |
| Notes with none of the three calls | 1 | 0 | 1 | 2 | - | - | 2 | 4 |
| New nodes made with no search for that name before it | 0 of 54 | 3 of 61 | 1 of 45 | 0 of 49 | - | - | 4 of 93 | 6 of 96 |
| **4.** Pool a note: median; largest | 417; 452 | 420; 463 | 421; 447 | 418; 451 | 418; 442 | 420; 442 | 47; 92 | 50; 94 |
| Pool, median by thirds | 418 / 340 / 369 | 420 / 428 / 376 | 418 / 423 / 438 | 418 / 425 / 367 | 418 / 423 / 354 | 418 / 422 / 431 | 23 / 46 / 76 | 23 / 48 / 82 |
| Example instances shown a note: median; largest | 10; 10 | 10; 10 | 10; 10 | 10; 10 | (every candidate shown) | (every candidate shown) | 22; 38 | 22; 39 |
| Worker's first message, characters, median by thirds | 3706 / 3777 / 3840 | 3747 / 3883 / 3893 | 3840 / 3756 / 3826 | 3879 / 3621 / 3892 | 54173 / 55858 / 50378 | 54071 / 55821 / 59121 | 5096 / 6501 / 7317 | 4895 / 6013 / 7084 |
| Worker turns a note: median; largest | 4; 11 | 4; 9 | 4; 11 | 4; 9 | 2; 4 | 2; 5 | 4; 7 | 4; 8 |
| Worker turns, median by thirds | 4 / 4 / 4 | 4 / 5 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 2 / 2 / 2 | 2 / 2 / 3 | 4 / 4 / 4 | 4 / 4 / 4 |
| Worker input tokens a note, summed over its requests: median; largest | 12638; 47161 | 12995; 38240 | 12423; 50685 | 13066; 33641 | 38618; 77823 | 37546; 101838 | 16146; 27105 | 14177; 32871 |
| the same, median by thirds | 10525 / 13633 / 13312 | 11986 / 16112 / 12995 | 12423 / 13521 / 11571 | 11861 / 13528 / 13066 | 36752 / 38224 / 40831 | 36451 / 37348 / 40811 | 13462 / 16820 / 17498 | 13508 / 14322 / 17596 |
| Largest single worker request a note, input tokens: median; largest | 3372; 6541 | 3392; 5889 | 3396; 6052 | 3292; 5894 | 18302; 20636 | 18325; 20473 | 3946; 5497 | 3730; 5370 |
| the same, median by thirds | 3243 / 3724 / 3232 | 3231 / 3570 / 3241 | 3358 / 3838 / 3163 | 3193 / 3539 / 3281 | 18302 / 18868 / 17113 | 18232 / 18734 / 19840 | 3523 / 3813 / 4281 | 3504 / 3856 / 4280 |
| Seconds a note, descent: mean (median) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) |
| Seconds a note, worker: mean (median) | 21.5 (14.2) | 32.1 (18.7) | 26.1 (17.3) | 24.1 (13.6) | 18.4 (9.2) | 16.1 (12.3) | 29.9 (18.2) | 24.9 (18.7) |
| Seconds a note, flagging: mean (median) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.2 (0.3) | 0.2 (0.3) |
| Seconds a note, caller: mean (median) | 23.1 (15.3) | 30.2 (17.6) | 20.1 (12.3) | 22.9 (12.4) | 23.9 (13.9) | 23.8 (12.8) | 27.2 (15.5) | 20.6 (14.8) |
| Seconds a note, whole note: mean (median) | 45.5 (32) | 63.2 (51.7) | 47.1 (35) | 47.8 (34.1) | 43.1 (28.1) | 40.8 (26) | 58 (39) | 46.5 (37.4) |
| Seconds a note, Jev ranking (inside the worker's): mean (median) | 0.5 (0.4) | 0.5 (0.5) | 0.5 (0.5) | 0.5 (0.4) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Seconds a note, the worker without the ranking: mean (median) | 21.1 (13.9) | 31.6 (18.4) | 25.7 (16.8) | 23.6 (13) | 18.4 (9.2) | 16.1 (12.3) | 29.9 (18.2) | 24.9 (18.7) |
| Jev ranking calls a note; searches whose ranking failed | 7.1; 0 | 8.2; 0 | 8.3; 0 | 7.1; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Worker requests that failed (for length or otherwise) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| **5.** New nodes with a row: right oracle / a wrong one only / none | 6 / 0 / 0 of 6 | 4 / 0 / 0 of 4 | 3 / 0 / 0 of 3 | 5 / 0 / 0 of 5 | 2 / 0 / 0 of 2 | 2 / 0 / 0 of 2 | 43 / 1 / 0 of 44 | 42 / 1 / 0 of 43 |
| **6.** Worker calls refused by code; malformed; out of turns | 2; 0; 0 | 8; 0; 0 | 1; 0; 0 | 2; 0; 0 | 0; 0; 0 | 4; 0; 0 | 3; 0; 0 | 7; 0; 0 |
| Notes where the worker made no call | 0 | 0 | 0 | 0 | 2 | 2 | 0 | 0 |
| Spend: Jev reported (of it the ranking); GLM at list price | $0.0305 ($0.0105); $0.1505 | $0.0326 ($0.0122); $0.1641 | $0.0323 ($0.0124); $0.1452 | $0.0308 ($0.0106); $0.144 | $0.0192 ($0); $0.2156 | $0.0195 ($0); $0.2079 | $0.0222 ($0); $0.1624 | $0.0222 ($0); $0.1373 |

**How the measures are counted.**
- **A link** is made when the section is linked to the node resolved to the expected row, seeded or not.
- **A duplicate** is a node the worker made whose row, by merge, key or name, an older node already stands for. In round five it is "two nodes for one row" counted from the newer node. "Unwanted" now counts only nodes unwanted by ruling; second nodes are the duplicates.
- **Recall:** an expected link counts when its row had a node when the note arrived, seeded or made earlier. (a) means an example, or the candidate list for full and round five. (b) means returned by a search or a list. (c) means never shown.
- **Ranks** are counted over every search whose 30 gathered matches included the right node. "Left out" means rank 11 or below.
- **Tokens:** "summed" is the input tokens of all the worker's requests in a note, as round four counted them.

## Where this build departed from the brief

- **All 410 rows were seeded,** at the coordinator's instruction after round six first stopped: the database had only 85 rows.
- **Jobs and sales orders got a descriptive second name.** A job has no name column. The plumbing check showed "the Toro shaft job" could not be found by the job number alone, so a seeded job is also named "job J for C, part P", and a sales order "customer PO P from C". This was decided before the freeze.
- **Seed order:** the rows were seeded in a fixed shuffled order, so the examples' last tie-break (the older node) is not always a standard row.
- **Example classes:** a class with no instance of its own is passed over, and the next class is taken.
- **The extra-row check is stricter than the brief:** no shared first name at all.
- **The full arm** has a turn cap of 12, as the brief's point H sets, not round four's 6. Its prompt is round four's word for word.
- **Recall (b)** counts searches and lists only; a get needs the id already.
- **The scorer's name labels read the enlarged source.** Round five's figures are unchanged under it: 69 and 69 links; 17 and 19 unwanted; 21 and 22 unlabelled.
- **Plumbing checks:** two made-up notes, run on lanes a and b, which were then seeded again. Their files were deleted.
- **Lanes:** wave one ran on lanes a, b and c; wave two on a and b (seeded again) and d.
- **ssh dropped once,** during wave one. It was only my waiting connection: the runs were started with nohup on the host and carried on. I reconnected, checked their state (31 of 68 notes each), restarted nothing, and waited again.

## Where the brief departs from the user's words

- **Seeding is not the user's design.** The user's graph holds what ingestion makes; rows stay in the source. Seeding tests the search at a size the 68 notes alone never reach. On this test the user's idea holds up: about 400 instances stayed out of context, and the agent found its candidates by searching.
- **The Jev order (the coordinator's addition) moves part of the choosing from the agent to a model score.** It ranked better but changed no outcome, because the agent already picks well from a list of 10.
- **"Filter and search"** is still name matching only. Jobs, orders and steps can only be found through the names given to them. That is why jobs got a descriptive name here.
- **The added sentence** pushes the agent to make a node when it finds nothing. That is a small cut to its discretion, aimed at the Montana miss. In these runs Montana (ux-w14) was linked in all six; round five missed it in both runs.
- **The "full" arm** puts the whole list in context, the opposite of the user's words. It is a baseline only.

## Not measured

- Seeded nodes with relationships or sections.
- A graph of thousands of nodes. Here a search seldom has more than 30 matches.
- Notes about rows that are in the source but not in the graph, which is the design's own case.
- Spread beyond two runs of each arm.

## Spend

The account's usage went from $110.12 to $112.70: **$2.58**, covering the two plumbing checks and the six runs. Jev reported $0.02 to $0.03 a run. GLM at list price was $0.14 to $0.22 a run, the full arm the most. No call failed for lack of credit.

## Rules

None broken, as far as I know:
- **Nothing ran on the Mac but the ssh client.** Every command went as a script on standard input, every file through `tee`, every commit message through `-F`.
- **The model key** was passed only by path and never read.
- **Only round six's own database copies were written:** the SQL container of `gwsynth-eval-signals-r6`. `test-sql/data.mjs` is untouched.
- **Containers:** the container list was saved to `/tmp/r6-containers-before.txt` (39 names) before anything started. After the project was removed, the list is identical.
- **Branch and rulings:** nothing was pushed, `main` was not moved, and the rulings file was not touched.

## Recompute

In `graph-rag/eval/signals-r6/`:

1. `node extra/gen-rows.mjs` (writes the same rows), then `node extra/check-rows.mjs`
2. `./stack.sh up`
3. `node selftest.mjs`
4. `./stack.sh run plain-1 a flow-run.mjs --name plain-1 --arm hand --evidence one --rank plain` (and `--rank jev`, `--rank full`)
5. `node b-score.mjs` (writes `runs/R6-summary.md`)
6. `./stack.sh down`
