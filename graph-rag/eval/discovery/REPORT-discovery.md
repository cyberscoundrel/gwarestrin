# Discovery test: discovery, exploration, then ingestion on the graph they build

**What this is and is not.**
- **Three discovery passes** by one GLM 5.3 Flash agent over a tiny synthetic source: the 85 standard rows, every table 15 rows or fewer. Counts this small cannot test the populate judgement by size. The agent was told to judge by the nature of a kind, not by today's count; that is a limit of the test.
- **Exploration** populated the classes marked populate on all three trees, one GLM subagent per class.
- **Ingestion of the same 68 notes** ran on the graphs of passes 1 and 2, in two arms, four runs in one wave.
- **The user's parts:** discovery as the phase that structures the classes and may explore; one subagent per class to populate it from the indicated sources; populating only kinds whose count is naturally constrained; classes that generalise the organisation rather than copy the ERP's tables.
- **The coordinator's parts:** the populate rule's wording, the relate call, what goes in a note, flagging by the class node, the note sentence in search results, the two ingestion arms, and every scoring key.
- **Nothing here is from unseen notes.**

Directory `graph-rag/eval/discovery/` (ingestion code from `signals-r7/`). This work's own stack, project `gwsynth-eval-discovery`, standard rows only.
- Freeze: 3dae39b, before any measured run.
- Results: in the commit that adds this report.

## The prompts' key sentences (frozen)

**Discovery:**
- **The framework:** "A class is a kind of thing in the organisation. A subclass is a narrower kind under a parent class. A class may have several parents." The six ruled classes are given and stay as roots.
- **The direction:** "This process is "intended to coerce the graph to better generalize the organization". A class is a kind of thing in the organisation; a table is evidence for a class, not its definition. Tables copied into the tree are "abstractions that are only meaningful to the erp software it comes from". Two tables may back one class; one table may hold two kinds; and a table that is only the software's bookkeeping gets no class."
- **Populating:** the user's words, then "Mark populate yes for a kind that is naturally finite and useful to hoist without cluttering; mark it no for a kind that grows with every transaction. The test database you are reading is tiny … judge by the nature of the kind, not by today's count."
- **The answer:** JSON. Classes with parents and a members-are line; per class its sources (oracle, table, how members are told apart, a read that finds one); a populate mark with its reason; and the tables given no class.

**Exploration:**
- "You populate ONE class with instances from the data sources indicated for it … Cover every member the source holds; invent none; do not make two instances for one row."
- "For each instance, write one note …: a few plain sentences of what the row says that would help someone recognise the member or tell it from another (who or what it is, its status, what it belongs to), no more. Say only what the row says."
- "You see only your own class."

**Ingestion:** round seven's prompts. In the no-handback arm the caller's prompt loses its paragraph on the graph's calls, and the caller has no graph tool.

## Phase 1: the three trees beside the hand tree

| Hand class | Pass 1 | Pass 2 | Pass 3 |
|---|---|---|---|
| Organization, Customer, Vendor | trading_partner (both tables) | customer (Customer + Sales_Order), vendor (Vendor + Purchase_Order) | trading_company, with customer and vendor under it |
| Employee | employee | employee | employee |
| Work Center | work_center | work_center (Work_Center + Job_Operation) | work_center |
| Equipment | equipment | machine, under work_center (Equipment + Work_Center) | equipment |
| Material | inventory_item, with raw_material and finished_part under it (one table split by Type) | raw_material (Material + Purchase_Order), finished_part (Material + Job) | raw_material and part (both dbo_Material) |
| Job | production_job | production_job (Job + Time_Punch) | production_job |
| Job Operation | job_operation | none: "the ERP's bookkeeping … no independent class" | task, with job_operation under it |
| Sales Order, Purchase Order | order, with sales_order and purchase_order under it | material_receipt (purchase orders); sales orders folded into customer | order, with customer_order and vendor_order |
| Maintenance Issue | maintenance_ticket | maintenance_work | task, with maintenance_ticket under it |
| Time Punch | time_punch (under action) | folded into production_job | time_punch (under action) |
| Classes added | 14 | 10 | 16 |
| Hand classes covered | all 13 | all 13 (Job Operation only through work_center's sources) | all 13 |

- **Classes with no hand counterpart:**
  - pass 1: inventory_item, finished_part;
  - pass 2: finished_part;
  - pass 3: order, task.
- **Tables given no class:**
  - pass 2: dbo_Job_Operation and dbo_Sales_Order, by the answer (both appear as second sources of other classes);
  - passes 1 and 3: none.
- **Table-shaped classes, test a (by code):** fires on nearly every class, because the hand words are table names ("employee", "work center", "customer"). Here a table-backed class can be right, so test b is the question.
- **Table-shaped classes, test b (read by hand: does the members-are line describe a record of the software rather than a thing?):**
  - pass 1: none;
  - pass 2: five: raw_material and finished_part ("per the material records whose Type is …"), maintenance_work ("per the maintenance table's records"), material_receipt ("per the purchase order records"), production_job ("one production job … per job record");
  - pass 3: none.
- **Discovery load:**

| | Pass 1 | Pass 2 | Pass 3 |
|---|---|---|---|
| Turns | 5 | 6 | 4 |
| Reads | 18 | 22 | 18 |
| Tokens in | about 26,000 | | |
| Seconds | 45 | | |

  Pass 1's figures are representative; all three are in `out/DISC-phases.md`.

## Populate marks

| Table | Key | Pass 1 | Pass 2 | Pass 3 |
|---|---|---|---|---|
| dbo_Work_Center | should be yes | yes | yes | yes |
| dbo_Employee | should be yes | yes | yes | yes |
| dbo_Equipment | should be yes | yes | yes | yes |
| dbo_Customer, dbo_Vendor | reported | yes | yes | yes |
| dbo_Material | reported | yes (raw and finished) | yes | no ("grows with every purchase and new job") |
| dbo_Job, dbo_Job_Operation, dbo_Sales_Order, dbo_Purchase_Order, dbo_Time_Punch, dbo_Maintenance | must be no | all no | ALL YES | all no |

**Passes 1 and 3 got every scored mark right.** Their reasons are the user's test: "A shop floor has a handful of stations; naturally finite"; "Grows with every customer order — one row per transaction".

**Pass 2 marked everything yes.** It reasoned that maintenance work is "naturally finite — only a couple open at a time", and it attached transaction tables to populated classes (sales orders to customer, job steps to work_center, punches to production_job). So all six transaction tables count as marked yes.

Agreement: the three passes agree on the nine tables of naturally finite kinds except Material, and two of three agree on the six transaction tables.

## Phase 2: exploration

"Rows" are the rows of the class's indicated tables. A class that shares a table with another (raw_material and finished_part, split by Type) is short its sibling's rows by design.

| Pass, class | Rows | Instances | Missing | Invented | Notes | Notes flagged by code |
|---|--:|--:|--:|--:|--:|--:|
| 1 employee | 9 | 9 | 0 | 0 | 9 | 2 |
| 1 trading_partner | 15 | 15 | 0 | 0 | 15 | 0 |
| 1 work_center | 10 | 10 | 0 | 0 | 10 | 2 |
| 1 equipment | 4 | 4 | 0 | 0 | 4 | 0 |
| 1 raw_material / finished_part | 9 | 3 + 6 | the other's 6 / 3 | 0 | 9 | 4 |
| 2 employee | 9 | **1** | **8** | 0 | 1 | 0 |
| 2 customer | 13 | 7 | 6 sales orders | 0 | 7 | 5 |
| 2 vendor | 10 | 8 | 2 purchase orders | 0 | 8 | 6 |
| 2 work_center | 25 | 10 | 15 job steps | 0 | 10 | 9 |
| 2 machine | 14 | 4 | 10 (work centers, done by work_center) | 0 | 4 | 0 |
| 2 raw_material | 11 | 2 | 9 | 0 | 2 | 1 |
| 2 finished_part | 17 | 6 | 11 | 0 | 6 | 3 |
| 2 production_job | 13 | 8 | 5 punches | 0 | 8 | 7 |
| 2 maintenance_work | 2 | 1 | 1 | 0 | 1 | 0 |
| 2 material_receipt | 2 | 1 | 1 | 0 | 1 | 0 |
| 3 employee | 9 | 9 | 0 | 0 | 9 | 3 |
| 3 customer | 7 | 7 | 0 | 0 | 7 | 0 |
| 3 vendor | 8 | 8 | 0 | 0 | 8 | 0 |
| 3 work_center | 10 | 10 | 0 | 0 | 10 | 0 |
| 3 equipment | 4 | 4 | 0 | 0 | 4 | 4 |

- **Invented, doubled, wrong key: 0 in every class of every pass.** No subagent failed or ran out of turns. Relationships made: 0 to 3 a class.
- **Subagent load:** 4 to 10 turns, 4 to 33 calls, about 6,000 to 33,000 tokens in, 3 to 77 seconds.
- **The worst miss: pass 2's employee subagent made one instance, the inactive Diep Nguyen (NGDT), and stopped** ("One employee member … was created"). Its class line read "one node per person … regardless of how many pay records", and it looked up only one record. Every Diep link in pass 2's ingestion then went to NGDT (0 right of 6, in both arms).
- **Pass 2's other gaps** are its multi-table classes. Its customer, vendor, work_center and production_job subagents made instances for the primary table only, and never for the sales orders, purchase orders, job steps or punches they were also pointed at. One exception: raw_material filed purchase order 2 as a raw material.
- **The note check by code** flags numbers and names a note carries that are not in the row. Most flags are formatting ("23.50" against 23.5) or a column name ("Work_Center"). The real ones are content from outside the row: the other Diep's key ("distinct from … NGUD"), another vendor's name, sales orders in a customer's note, a job step in a work center's note.
- **The note check by hand** (two notes per class per pass, the first two by id), "says only what the row says":
  - pass 1: 10 of 12. Both raw_material notes add "Stock the shop buys and stores; jobs consume it".
  - pass 2: 10 of 17. Notes carry other rows (sales orders, job steps, other vendors), compare members, or guess a gender ("Her status").
  - pass 3: 10 of 10.

## Phase 3: ingestion, beside the comparison runs

Runs: hb is the handback arm (round seven's caller calls, same-name marks on); nh is no-handback (no graph call for the caller).

| | 1-hb | 1-nh | 2-hb | 2-nh | r7 closing-1 | r7 closing-2 | r7 seeded-on-1 | r7 seeded-on-2 | r4 hand-one-1 | r4 hand-one-2 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Pre-built nodes | 47 | 47 | 48 | 48 | 0 | 0 | 410 | 410 | 0 | 0 |
| Expected links of 82, by key | 74 | 66 | 67 | 53 | 61 | 70 | 77 | 73 | 71 | 75 |
| by key or by the name labels | 74 | 75 | 68 | 64 | 70 | 71 | 77 | 73 | 73 | 75 |
| Wrong-row links | 2 | 2 | 8 | 6 | 2 | 2 | 3 | 2 | 6 | 2 |
| Diep (NGUD) right / wrong, of 6 | 5 / 0 | 6 / 0 | 0 / 6 | 0 / 5 | 4 / 0 | 6 / 0 | 6 / 1 | 6 / 0 | 6 / 0 | 6 / 0 |
| Duplicates | 0 | 0 | 2 | 1 | 1 | 0 | 2 | 2 | 0 | 0 |
| Nodes the worker made | 47 | 47 | 55 | 45 | 90 | 94 | 50 | 51 | 87 | 84 |
| Unwanted; unlabelled | 17; 12 | 11; 17 | 14; 19 | 15; 12 | 14; 17 | 17; 22 | 18; 15 | 16; 18 | 16; 13 | 14; 14 |
| New nodes with a row, right oracle | 8 of 8 | 8 of 8 | 11 of 11 | 8 of 8 | 48 of 49 | 43 of 44 | 6 of 6 | 6 of 6 | 46 of 46 | 45 of 45 |
| Recall (b): returned by a call, linked | 47 of 49 | 45 of 48 | 39 of 39 | 37 of 40 | 15 of 16 | 15 of 17 | 58 of 63 | 54 of 63 | - | - |
| Caller's graph calls a note | 1.4 | 0 | 1.4 | 0 | 1.5 | 1.4 | 1.7 | 1.5 | 1.4 | 1.3 |
| Caller seconds a note, mean | 20.9 | 11.7 | 24.5 | 12.5 | 22.0 | 21.5 | 27.7 | 30.4 | 20.1 | 19.8 |
| Caller GLM calls a note | 4.0 | 2.9 | 4.0 | 2.9 | 4.6 | 4.2 | 4.2 | 4.0 | 4.0 | 3.8 |
| Reads handed back | 66 | 0 | 71 | 0 | 60 | 69 | 81 | 70 | 63 | 59 |
| Source rows changed | 16 | 20 | 15 | 16 | 20 | 18 | 21 | 15 | 17 | 16 |
| Same-name marks; settled right | 5; 5 | - | 0 | - | 0 | 0 | 11; 9 | 9; 8 | - | - |
| Worker turns a note, median | 4 | 4 | 4 | 4 | 4 | 5 | 4 | 4 | 3 | 3 |
| Worker input tokens a note, summed, median | 12,667 | 12,482 | 12,401 | 13,116 | 12,305 | 13,181 | 13,136 | 12,826 | 11,115 | 11,366 |
| Worker seconds a note, mean | 17.6 | 18.5 | 20.7 | 21.6 | 24.4 | 24.7 | 22.0 | 21.8 | 15.0 | 15.9 |
| Whole note, seconds, mean | 39.4 | 31.0 | 46.0 | 34.8 | 47.3 | 47.1 | 50.6 | 53.0 | 36.0 | 36.6 |
| Worker calls refused; out of turns | 5; 0 | 1; 0 | 4; 0 | 3; 0 | 2; 0 | 7; 0 | 2; 0 | 2; 1 | 3; 1 | 4; 0 |

The full tables, round seven's included, are in `runs/DISC-summary.md`.

## What it shows

1. **On a good tree, discovery and exploration build a graph that ingestion uses well.** Pass 1's handback run made 74 links by key, beside round seven's closing runs (61, 70) and round four's hand tree (71, 75), with 2 wrong-row links. Its worker made 47 nodes instead of about 90, because exploration had already made the people, companies, stations, equipment and parts.
2. **A bad tree passes its faults straight into ingestion.** Pass 2 populated transaction tables, folded sales orders into customers, and its employee subagent made one Diep (the inactive one) and no other employee. Its runs made 67 and 53 links by key, and every Diep link went to the wrong person.
3. **Without hand-backs (no-handback), ingestion loses keys, not links.**

   | | Pass 1, hb → nh | Pass 2, hb → nh |
   |---|---|---|
   | By key | 74 → 66 | 67 → 53 |
   | By key or name | 74 → 75 | 68 → 64 |

   - **What is lost:**
     - **Keys:** the nodes the worker makes for unpopulated kinds (jobs, orders, tickets) never get a key, so 8 to 14 expected links stand only on a name.
     - **Hand-backs and settling:** every read hand-back (66 and 71 a run) and every same-name settling (5 marks settled right in 1-hb) is gone.
     - **Stored views:** none is stored, so no later caller can reuse a read (0 of 0 in the nh runs).
   - **What is gained:** the caller takes 12 seconds a note instead of 21 to 25, and 2.9 GLM calls instead of 4.0.
4. **Flagging by the class node is right every time,** for the few new nodes that have a row (8 to 11 a run).
5. **Workers searched and found the explored nodes.** Of the expected links to an explored node returned by a search or a list, 37 to 47 a run were linked. The exploration note's first sentence on each search line was used without trouble; whether it helped tell apart two same-named nodes was not separately measured.

## Departures from the brief

- **Two ingestion bugs, found during the measured runs and fixed in code only; the four runs were started again from scratch each time on lanes seeded again:**
  1. **A crash.** A node flagged by the class node lacked a field the run's console line read, and the runs crashed at the first such node (in one run at note 3). Fixed by giving those nodes the same fields as others.
  2. **Class names with underscores.** Discovered class names such as "production_job" could not be named by the worker (`classNamed` read underscores as spaces on one side only). In the first complete runs this refused 19 to 60 worker calls a run. Fixed on both sides.

  The figures above are from the third start. The two earlier attempts' files are kept outside the repository (in `/tmp` on the host), and their spend is included below.
- **The note checks.** The by-code check is noisy (number formatting, column names), so the hand reading carries the verdict. The hand reading covered two notes per class per pass, not every note.
- **"Missing" in the exploration table** counts the rows of every indicated table. A class that shares a table with a sibling (raw_material and finished_part) is short by its sibling's rows by design. Pass 2's misses are mostly the second tables of its multi-table classes.
- **Several indicated oracles.** A class that indicated more than one oracle would have been flagged by round seven's rule; none did.
- **Exploration ran on all three trees,** though only passes 1 and 2 fed ingestion.

## Where the brief departs from the user's words

- **"one agent to structure class hierarchy and then one subagent per class to create entities like instances and notes from the data sources that are indicated by the node"** is followed as written. The relate call and the note's content are the coordinator's.
- **"Assumes some preexisting structure."** The six ruled classes are given; the user's words leave open how much more discovery should start from.
- **"The exploration should only be populating instances where the count is very constrained".** The test cannot judge this by count, because every table is tiny. The prompt's "naturally finite … against kinds that grow with every transaction" is the coordinator's reading. Two passes of three followed it; one did not.
- **The no-handback arm** takes the user's point about the caller's overhead to its end. It is the coordinator's arm, not the user's design. It shows the overhead buys keys and settled ambiguity.
- **Flagging by the class node** is the coordinator's mechanism, following "indicated by the node".

## Spend

The account's usage went from $116.339 to $118.842: **$2.50**. That covers three discovery passes, exploration on three trees, the four ingestion runs, and the two earlier attempts at them. No call failed for lack of credit.

## Rules

None broken, as far as I know:
- **Nothing ran on the Mac but the ssh client.**
- **The key** was passed only by path.
- **Models:** GLM 5.3 Flash for every agent, Jev for every score, nothing else.
- **The stack** was this work's own project with the standard rows:
  - discovery and exploration read only; row counts on all four lanes were identical before and after;
  - ingestion's caller writes went to its own lanes, which were seeded again before each start;
  - the project was removed. `/tmp/disc-containers-before.txt` (39 names) equals the list after.
- **Branch and rulings:** nothing was pushed, `main` was not moved, and the rulings file was read only.
