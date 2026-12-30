# Discovery-4: a clue survey before structuring, bare outline

**Takeaway.** The survey found the low-count kinds the earlier passes missed, but none of them became a class.
- **What the surveys found:** temporary workers in 3 of 5 surveys, storage places in 2, the customer's own purchase order in 4, and departments in all 5. 104 clues in all, 94 verified by code, none contradicted.
- **Why none became a class:** the structuring agent turned every one of them into a *proposal*, because discovery-3's prompt, which both arms keep, says a subclass may be made "only where the outline itself names the narrower kinds" and that anything else "is NOT a class: return it as a proposal".
- **So the survey changed what is proposed, not what is structured.** The survey arm proposes more and more specific kinds (temporary worker in 3 passes, storage place or rack in 3, customer purchase order in 4) than the control arm, which proposes temporary workers in none and a location once.
- **Both arms now agree far more than discovery-3 did:** about 10 classes in 4 or 5 of 5 passes, against 3 classes in 3 of 3 before. Both arms also give each kind a class of its own more often: 7 of 12 in most passes, against 3–7 before. This is the same for both arms, so it comes from the new client and the new sentence, not from the survey. The two can't be told apart here.
- **One mixed class stays in nearly every tree of both arms:** "order", holding the customers' sales orders and the shop's purchase orders. The bare outline's line "the work and orders we owe or are owed" invites it.
- Spend this round: $0.26.

## What this is and is not

- **The user's words:** "the discovery process needs to be able to distill useful abstractions from the data sources, even if a count is low it needs to be able to use context clues, i dont know what the best way to do this would be".
- **Still standing from earlier:**
  - the outline is "a rough outline of the structure to grow off of";
  - "row count is a crude and bad metric because not only could items be ephemeral they could also be very unimportant";
  - classes copied from tables are "abstractions that are only meaningful to the erp software it comes from".
- **The survey design is mine, not the user's and not the coordinator's.** That covers the survey agent's prompt (`survey.mjs`) and the clue format. The coordinator's brief set the six clue types and their wording, the code check, and the two arms.
- **Setup:**
  - bare outline only (`discovery-3/outline-bare.md`, unchanged);
  - discovery only: no exploration, no ingestion;
  - recovery-2's stream client: no max_tokens, no turn cap, reasoning sent back, 15-minute idle abort only;
  - recovery-2's lane: litellm timeouts at 86400 s, OpenInference and Darkbloom ignored;
  - GLM 5.3 Flash; tiny synthetic database.
- **The two arms:**
  - **Arm 0:** discovery-3's discovery prompt plus one sentence, in both arms: "A class is for a kind of thing the organization has or does, never for a kind of record."
  - **Arm S:** a survey agent first, one per pass. Its clues are checked by code; contradicted clues are dropped and unverifiable ones are marked "unverified". The structuring agent then gets the clues and lists the clue ids on every class.
- **"Before"** is discovery-3's three bare trees. They ran on the old capped client, without the record sentence.
- **Freeze:** commit 24be13d.

## 1–2. Mixed classes, and kinds with a class of their own

The full-outline key is the coordinator's yardstick, not the user's. Mixed means a class whose own source tables the full outline puts in different kinds. Mixed classes:

| tree | mixed classes | kinds with a class of their own (of 12) |
|---|---|---|
| before-1 | machine (equipment + work centres); customer order (sales orders + jobs) | 5 |
| before-2 | equipment (equipment + work centres); Commitments (sales + purchase orders + jobs) | 3 |
| before-3 | Order (sales + purchase orders) | 7 |
| 0-1, 0-2, 0-3 | order (sales + purchase orders) | 7 each |
| 0-4 | orders (sales + purchase orders) | 8 |
| 0-5 | all four classes are the outline's headings mapped directly onto tables (people + customers + vendors, work centres + equipment + material, and so on) | 0 |
| S-1 | order (sales + purchase orders) | 9 |
| S-2, S-5 | order (sales + purchase orders) | 7 each |
| S-3 | order, plus the four given roots carrying tables (agent: employees + customers + vendors; resource: work centres + equipment + material; commitment: jobs + sales + purchase orders; event: time punches + maintenance) | 7 |
| S-4 | work (jobs + job steps); order (sales + purchase orders) | 6 |

- Machines and equipment are no longer mixed in any new tree: a machine class with work centres and an equipment class with equipment, in 9 of 10. The bare outline itself names "machines, equipment, material and parts".
- 0-5 is the old failure of mapping headings straight onto tables.
- S-3 attached tables to the given framework roots.
- Customer orders and purchases have classes of their own only in S-1. Everywhere else they share "order".

## 3–4. Low-count kinds and classes beyond the outline's lines

**No tree, in either arm, has a class beyond the outline's lines.** Every low-count kind went to the proposals. Where the proposals came from:

| candidate | survey clues (verified by code) | proposed in |
|---|---|---|
| temporary worker | S-2 c15 named_not_held; S-5 c27 named_not_held; S-4 (proposed; its survey's clues cite Staffmark only in the purchase-order text, c26) | S-2, S-4, S-5 (arm 0: none) |
| storage place / rack / location | S-5 c28 named_not_held; S-1 proposes "place in the shop" from the Material location text | S-1, S-2, S-4, S-5; arm 0: 0-1 "location" |
| customer's own purchase order | S-1 c17, S-4 c15, S-5 c26 named_not_held | S-1, S-3, S-4, S-5 |
| department | S-1 c2/c3, S-2 c2/c14, S-3 c5/c15, S-4 c1/c21/c22, S-5 c2/c24 (category, crosses_systems) | all five S passes; arm 0: 0-1, 0-2, 0-5 |
| job step / operation | – | S-1, S-2, S-3, S-5; arm 0: 0-1, 0-2, 0-3, 0-4 |
| routine or scheduled maintenance | – | S-2; arm 0: 0-3 |
| coolant supplier; supplies | – | S-2; S-4 |

All of those clues were verified.

My hand reading of these proposals:
- Things the shop has or does: temporary worker, storage place, department, job step, routine maintenance, coolant supplier, supplies.
- Nearest to a kind of record: "customer purchase order" (a document number the shop types on each sales order) and S-2's "sales order and purchase order" (named after two record types).

## 5. Populate marks and mapping

- **Populate marks:** every stated mark matches the outline line in all 13 trees. No class on a transaction table is stated to populate, so the old failure does not happen in any tree.
- **Tables not mapped to any class:** job steps (Job_Operation) in 7 of 10 new trees, time punches in one (0-2); none in 0-5 or S-4.
- In most passes job steps went to the proposals as "job operation" or "job step".

## 6. Agreement

Classes in three or more passes, grouped by the same name or the same tables:
- **Arm 0 (5 passes)**, each in 4 of 5 (0-5 is the outlier): decision, person, company, machine [work centres], equipment, material/part, work [jobs], order [sales + purchase orders], work done [time punches + job steps], problem [maintenance]. That is 10 groups.
- **Arm S (5 passes)**, each in 5 of 5: the same 10 groups.
- **Before (3 passes):** 3 groups (person, machine/equipment, material/part).

Survey candidate kinds in three or more of the five surveys, grouped by word overlap:
- raw stock against finished parts (4);
- the customer's own purchase order (4);
- machine and station kinds in the work-centre descriptions (3).

Departments appear in every survey, but under wordings too different for the word-overlap rule to group.

## 7. Clues

| type | clues | verified | unverifiable | contradicted |
|---|--:|--:|--:|--:|
| category | 32 | 32 | 0 | 0 |
| referenced_by | 21 | 19 | 2 | 0 |
| vocabulary | 19 | 19 | 0 | 0 |
| crosses_systems | 17 | 13 | 4 | 0 |
| named_not_held | 12 | 11 | 1 | 0 |
| lasting | 10 | 10 | 0 | 0 |

- No clue was invented (none contradicted).
- The unverifiable ones cite values found only in part, or cite no concrete value.
- The structuring agent cited clue ids on every class except "decision" in every pass (24 to 47 citations per tree).

The check (survey.mjs):
- **Contradicted:** the table is not the source's, a cited column is missing, or none of the cited values or keys is there.
- **Unverifiable:** values or keys found only in part, or nothing concrete cited.
- A value counts as there when a cell equals it, or contains it (three characters or more), ignoring case.

## 8. Load, spend

- **Survey:** 4–5 turns, 18 reads, 17–28 clues, 18–28k output tokens, 69–216 s.
- **Structuring:**
  - arm 0: 4–7 turns, 19–36 reads, 19–37k output tokens, 105–322 s;
  - arm S: 3–7 turns, 5–23 reads, 23–53k output tokens, 106–509 s.
- No pass ended without an answer.
- **Spend:** account usage went from 125.324 to 125.588, so $0.26 including the aborted first launch (stop line $3).

## Departures

1. **The first launch crashed before any tree was written** (commit b1cfeeb). `prompts.mjs` reads `--outline` when first imported, and `disc4.mjs` pushed the argument too late.
   - The arm-0 passes of that launch had answered but wrote nothing. Their partial log is kept in `out/aborted-first-launch/`.
   - The fix was to pass `--outline bare` on the command line. All ten passes were then run once, from the start.
2. **Discovery-3's prompt steps 1 and 4 were kept unchanged in both arms**, as the brief said ("discovery-3's discovery prompt as it was"). They forbid a subclass the outline does not name. This, not the survey, is why every low-count kind became a proposal.
3. **The "beyond the outline's lines" rule and the hand readings are mine.** With no such class, the hand readings cover the proposals instead.

## Whose is what

- **The user's:** the quotes above.
- **The coordinator's:**
  - the two-arm design;
  - the six clue types and their wording;
  - the code-check rule (verified, unverifiable, contradicted);
  - the sentence "never for a kind of record";
  - the full-outline key as yardstick;
  - the items to score.
- **Mine:**
  - the survey prompt and clue format;
  - how the check matches values and keys;
  - the "beyond" and "narrower" rules;
  - the grouping rules;
  - the hand readings;
  - the Darkbloom exclusion and the 86400 s timeouts carried over from recovery-2.

---

# Part 2, discovery-4b: arm C, structuring opened to clue-backed kinds

**Takeaway.** Once the structuring steps allow clue-backed kinds, the surveys do change the trees. But most of what enters is the data's own record types, and only a little of it is low-count kinds.

- **Classes beyond the bare outline:** 6 to 15 per tree in arm C, against 0 to 4 in arm S. They agree well across the five passes:
  - in 5 of 5: customer, vendor, sales order, purchase order, job step, and maintenance ticket (or maintenance);
  - in 4 of 5: time punch or work session.
- **Kinds with a class of their own** (the coordinator's twelve-kind yardstick): 10 of 12 in every arm C tree, against 6 to 9 in arm S. Only problems and decisions stay without one.
- **The low-count kinds mostly stay proposals:**
  - temporary worker became a class once (C-2);
  - the customer's own purchase order twice (C-1, C-3);
  - department once (C-4);
  - storage place never (it is a proposal in 3 passes).
- **Clutter grows:** 16 to 29 classes per tree, against 11 to 15 in arm S. C-2 adds machining center, turning center, forklift and coolant supplier.
- **Some new classes are named as records.** By my hand reading: "maintenance ticket" (4 passes), "time punch" or "clock punch" (3), and "customer purchase order" (2). Arm C's own step 4 forbids "a kind of record".
- **"order" (sales orders + purchase orders) is still a mixed class in every tree.** It now has sales order and purchase order under it.
- Spend: $0.10.

## What changed (the coordinator's wording for step 4; step 1 opened by me as little as needed)

Everything else is arm S's prompt, client and lane. The arm C passes reuse the five surveys S-1 to S-5 and their checked clues unchanged. Freeze: commit 84bdb74.

**Step 1:**
- Before: "Make a subclass under an outline kind only where the outline itself names the narrower kinds (for example customers and vendors under companies)."
- Arm C: "Make a subclass under an outline kind where the outline itself names the narrower kinds (for example customers and vendors under companies), or where step 4 allows it."

**Step 4:**
- Before: "4. Anything you find in the data sources that the outline lacks is NOT a class: return it as a proposal, with its reason and what you found."
- Arm C: "4. Something you find in the data sources that the outline lacks becomes a class when checked clues show the organization treats it as a kind of thing: place it under the outline line or framework class it belongs to, and list the clue ids it rests on. A low count does not matter. What rests on no checked clue stays a proposal. A class is for a kind of thing the organization has or does, never for a kind of record."

**Populate:** in code, a class with no matched outline line takes the line, and so the populate mark, of its nearest ancestor that has one. In fact no class needed it: every arm C class named an outline line.

## 1. Classes beyond the outline

"Beyond" is read by hand (out/hand-d4.json): a class the bare outline does not name. The bare outline names people, companies, machines, equipment, material, parts, the work and orders owed (a job counts as the work owed), work done, problems and decisions, under the four framework roots.

Counts are by hand, merging the same thing under other names. All the clues these classes cite exist, and all but one are verified (see 2).

| class (names across passes) | parent | clue types it rests on | passes of 5 | my reading |
|---|---|---|--:|---|
| customer | company | referenced_by, category, crosses_systems | 5 | thing (a role) |
| vendor (C-2 adds coolant supplier under it) | company | referenced_by, category, vocabulary | 5 | thing |
| sales order / sales_order | order | referenced_by, category, named_not_held | 5 | thing (the customer's order); the name is also the ERP's record type |
| purchase order / purchase_order | order | referenced_by, category | 5 | thing (the shop's order to a vendor); the name is the record type |
| job step / operation / job operation | commitment | referenced_by, category | 5 | thing (a step the shop runs) |
| maintenance ticket (C-1..C-4) / maintenance (C-5) | event | category, referenced_by | 5 | **record** for "ticket"; thing for "maintenance" |
| time punch / clock punch (C-1, C-2, C-4) / work session (C-3) | action | referenced_by, crosses_systems | 4 | **record** for "punch"; thing for "work session" |
| station / work center | resource | category, vocabulary | 3 (C-1, C-2, C-4) | thing |
| raw stock / raw material / finished part | material | category | 3 (C-2, C-3, C-4) | thing |
| employee | person | category | 2 | thing |
| customer purchase order | order | named_not_held | 2 (C-1, C-3) | **record** (a number typed on the shop's sales orders; no record of its own) |
| temporary worker | person | named_not_held (S-2 c15) | 1 | thing |
| department | agent | category, crosses_systems | 1 | thing |
| machining center, turning center | machine | vocabulary | 1 | thing |
| forklift | equipment | category | 1 | thing |
| coolant supplier | vendor | vocabulary | 1 | thing |

**My grouping rule** (same name, or the same set of tables) reports 14 groups in 5 of 5 passes in arm C. It merges a class with its subclasses when they share a table, so the by-hand counts above are the ones to read.

**A correction to part 1:** part 1 said no tree had a class beyond the outline. That used the code rule. With this hand rule, S-1 has four (customer, vendor, sales order, purchase order); the other S trees have none.

## 2. Classes resting only on unverifiable clues, or citing an id that does not exist

- No class cites an id that is not in its survey.
- One class rests only on an unverifiable clue: C-3's "Work session", on c3.
- Some classes cite no clue at all:
  - the framework roots in C-2, C-3 and C-5;
  - in C-4: person, company and order;
  - in C-3: Order.
- In arm S, only "decision" was left uncited.

## 3. The low-count kinds per pass

| tree | temporary worker | storage place | department | customer's own PO | job step |
|---|---|---|---|---|---|
| S-1 | absent | proposal | proposal | proposal | proposal |
| S-2 | proposal | proposal | proposal | absent | proposal |
| S-3 | absent | absent | proposal | proposal | proposal |
| S-4 | proposal | proposal | proposal | proposal | absent |
| S-5 | proposal | proposal | proposal | proposal | proposal |
| C-1 | absent | proposal | proposal | **class** | **class** |
| C-2 | **class** | absent | proposal | absent | **class** |
| C-3 | proposal | proposal | absent | **class** | **class** |
| C-4 | proposal | absent | **class** | proposal | **class** |
| C-5 | proposal | proposal | proposal | proposal | **class** |

- Where a low-count kind stayed a proposal, the answers put it outside the outline's kinds or the clues as thin. In C-4 the proposals for temporary worker and customer PO stand beside its new department class.
- Job step became a class in every arm C pass. It is one of the full outline's kinds, not a low-count one.

## 4. Mixed classes, kinds with a class of their own

**Mixed classes:**
- "order" (sales + purchase orders) in all five C trees, now with sales order and purchase order under it.
- C-2 and C-3 also put tables on the four framework roots (agent with employees + customers + vendors, and so on).

**Kinds with a class of their own** (of 12):
- arm C: 10 in all five passes;
- arm S: 9, 7, 7, 6, 7.

## 5. Size

| | pass 1 | pass 2 | pass 3 | pass 4 | pass 5 |
|---|--:|--:|--:|--:|--:|
| arm S | 15 | 11 | 15 | 11 | 11 |
| arm C | 16 | 29 | 23 | 19 | 21 |

(Classes per tree, given roots counted when they carry a line or tables.)

## 6. Populate marks and unmapped tables

- **Unmapped tables:** none in any C tree. Arm S left job steps unmapped in 4 of 5.
- **Stated mismatches:** one in C-4. "department" under agent was stated false; the agents line says "in the graph from the start", so the tree takes true. The class has no source table, so nothing would populate it.
- **The old failure** (a transaction table marked to populate): none.
- **Populated classes** are only on the agents and resources lines in every C tree, plus the framework roots agent and resource in C-2, C-3 and C-5.

## 7. Load, spend

- **Arm C structuring:** 3 to 8 turns, 15 to 23 reads, 37k to 62k output tokens, 221 to 501 s.
- The surveys were not run again.
- **Spend:** account usage went from 125.588 to 125.689, so $0.10 (stop line $2).

## Departures (part 2)

1. disc4.mjs's run is now guarded so disc4c.mjs can import its prompt builder. The arms 0 and S code is unchanged; it was already run.
2. Step 1 was opened by one clause: "or where step 4 allows it".
3. The ancestor-line rule for populate is in code, not in the prompt. No class used it.
4. Beyond and the hand readings are read by hand (out/hand-d4.json). That corrects part 1's code-rule count for S-1.

## Whose is what (part 2)

- **The user's:** the quotes in part 1.
- **The coordinator's:**
  - step 4's wording, its last clause included;
  - the rule that a class beyond the outline takes its line's populate direction;
  - the arm design;
  - the twelve-kind yardstick.
- **Mine:**
  - the step 1 clause;
  - the code for the populate rule;
  - the hand rule for "beyond" and the hand readings;
  - the by-hand pass counts;
  - the Darkbloom exclusion and the 86400 s timeouts carried over.

---

# Part 3, discovery-4c: arms D1 and D2, kinds no table holds

**Takeaway.** Telling the structuring agent that a kind no table holds is where the graph is needed most (D1) did bring those kinds in as classes, but not in every pass, and it did not stop the table mirrors.

1. **No-table kinds as classes** (counts are passes):

   | kind | arm C (of 5) | D1 (of 5) | D2 (of 4 usable) |
   |---|--:|--:|--:|
   | temporary worker | 1 | 2 | 2 |
   | storage place | 0 | 1 | 1 |
   | department | 1 | 3 | 0 |
   | customer's own PO | 2 | 3 | 2 |

   In D1 these are classes in 9 of 25 kind-and-pass slots, against 4 in arm C.
2. **Every class with no source rests on a verified clue that names its kind in the data.** None is invented.
3. **Table mirrors** (classes beyond the outline whose only ground is one table of their own) barely move:
   - arm C: 8, 15, 8, 10, 6;
   - D1: 7, 7, 8, 9, 10;
   - D2: 11, 12, 10, 11.
   - D2's extra sentence ("do not make a class only because a table exists") did not reduce them. It loses no yardstick kind: 10 of 12 in every usable D2 tree.
4. **Record-named classes stay** (maintenance ticket, time or clock punch, customer purchase order): 9 in arm C, 8 in D1, 9 in D2's four trees.
5. **The mixed "order" class** (sales orders + purchase orders) is gone in two D1 trees (D1-2, D1-3) and still present in the rest.
6. **One D2 pass (D2-4) produced no tree.** Its third request ran to 131,072 output tokens, 131,057 of them reasoning, and stopped with finish "length". That is the output ceiling of the provider that served it (OpenRouter lists 131072 for several providers). The client sends no max_tokens, so this is the route's own cap.
7. **Spend:** $0.27.

## What this is and is not

**The wordings are the coordinator's.** The D1 sentence leans on the user's ruling 3, "A row earns a node when the graph must say something the source cannot hold", which the coordinator applied to classes. The user's words do not say this about classes. The user said "Yes, rerun" to this rerun.

**Setup:**
- Arm C's prompt with step 4 extended, the same five surveys S-1..S-5 and their checked clues unchanged, and the same client, lane and exclusions.
- Freeze: commit b013f65.
- Arm C is "before".

**Step 4 in D1:**
> arm C's step 4 with, after "list the clue ids it rests on.": "A kind that the data names but no table holds is where the graph is needed most, because no source can say it. Such a class has no data source, and that is not a defect: its members will come from what people write."

**D2** adds:
> "A table of its own is not what makes something a kind: do not make a class only because a table exists, and do not withhold one only because no table does."

**Step 2, relaxed (mine), because it tied a missing source to the outline only:**
- Before: "A kind the outline says no system holds gets no source."
- Now: "A kind the outline says no system holds, or a kind no table holds, gets no source."
- The JSON template needed no change: an empty "sources" list was already accepted.

**How a class with no source is represented:**
- It has an empty sources list and keeps the populate mark of its outline line.
- Exploration (phases.mjs) starts a subagent only for a class marked to populate *and* with at least one source. So such a class gets no exploration subagent and stays empty until notes are filed.
- Example: D1's temporary worker and department under the agents line are marked to populate, but nothing would explore them.

## 1. The kinds no table holds, per pass

| tree | temporary worker | storage place | department | customer's own PO | coolant / supply |
|---|---|---|---|---|---|
| C-1 | absent | proposal | proposal | class | absent |
| C-2 | class | absent | proposal | absent | class (coolant supplier, a Vendor subset) |
| C-3 | proposal | proposal | absent | class | absent |
| C-4 | proposal | absent | class | proposal | proposal |
| C-5 | proposal | proposal | proposal | proposal | absent |
| D1-1 | absent | absent | proposal | class (c17) | class "supply" (c15) |
| D1-2 | class (c15) | absent | proposal | absent | absent |
| D1-3 | proposal | proposal | class (c5, c15) | class (c12) | absent |
| D1-4 | proposal | proposal | class (c1, c21, c22) | absent | absent |
| D1-5 | class (c27) | class (c28) | class (c2, c24) | class (c26) | absent |
| D2-1 | proposal | absent | proposal | class (c17) | absent |
| D2-2 | class (c15) | absent | proposal | absent | class (coolant supplier, c5) |
| D2-3 | absent | absent | proposal | absent | absent |
| D2-4 | (no tree) | | | | |
| D2-5 | class (c7, c27) | class (c28) | proposal | class (c26) | absent |

The clues behind these classes, by type:
- temporary worker: named_not_held (Staffmark supplies "temporary staff"; every employee is Type "Regular");
- storage place: named_not_held (Equipment and Material Location: Warehouse, Dock, Rack A, Rack C);
- department: category and crosses_systems (Department on work centres and on employees);
- customer's own PO: named_not_held (Sales_Order.Customer_PO typed text);
- supply: vocabulary (Vendor.Supplies).

All of these clues are verified.

## 2. Classes with no source: named in the data, or invented?

All named in the data. I checked each by hand against its cited clue:

| class | where the data names it | trees |
|---|---|---|
| customer purchase order | Sales_Order.Customer_PO values "4471", "78912", "B-22817" … | D1-1, D1-3, D1-5, D2-1, D2-5 |
| temporary worker | Vendor STAFFMRK Supplies "temporary staff" | D1-2, D1-5, D2-2, D2-5 |
| department | Work_Center.Department and Employee.Department values | D1-3, D1-4, D1-5 |
| storage place | Equipment.Location "Warehouse", "Dock"; Material.Location "Rack A", "Rack C" | D1-5, D2-5 |
| supply | Vendor.Supplies "coolant", "gages and pins", "saw parts and blades" … | D1-1 |

Containers with no own source also appear (person, company, order, problem). They are parents whose members sit in subclasses, not kinds without data.

One class rests only on an unverifiable clue: D2-3's "clock punch" (c3). It also has a table.

## 3. Table mirrors and record-named classes

**Table mirrors** (beyond the outline, exactly one table of their own; the lists are in runs/DISC4.md):

| arm | per tree | mean |
|---|---|--:|
| C | 8, 15, 8, 10, 6 | 9.4 |
| D1 | 7, 7, 8, 9, 10 | 8.2 |
| D2 | 11, 12, 10, 11 (four usable trees) | 11.0 |

- Every tree mirrors customer, vendor, sales order, purchase order and job step (or operation); most also mirror employee, station or work centre, and maintenance ticket.
- For customer and vendor, the full outline itself names them.
- **D2 does not reduce mirrors.** Its trees add raw stock and finished part, machining and turning centre, forklift, and coolant supplier.

**Record-named classes**, by my reading:

| arm | maintenance ticket | time or clock punch | customer purchase order | total |
|---|--:|--:|--:|--:|
| C (5 trees) | 4 | 3 | 2 | 9 |
| D1 (5 trees) | 3 | 2 | 3 | 8 |
| D2 (4 trees) | 4 | 3 | 2 | 9 |

**Kinds with a class of their own** (the coordinator's 12-kind yardstick):
- arm C: 10 in every tree;
- D1: 9, 10, 10, 10, 11;
- D2: 10 in each usable tree.

D2 loses no kind.

## 4. Size and agreement

| arm | classes per tree |
|---|---|
| C | 16, 29, 23, 19, 21 |
| D1 | 19, 18, 17, 19, 24 |
| D2 | 18, 22, 19, –, 27 |

Classes in at least four of five passes, by hand (merging the same thing under other names):
- **D1 (5 trees), each in 5:**
  - person or employee, company, customer, vendor, station or work centre or machine, equipment, material, part, job, job step or operation, sales order, purchase order, work done or clock punch or work session, maintenance ticket or maintenance or problem, decision;
  - order is in 4.
  - Customer's own PO and department are in 3.
- **D2 (4 usable):**
  - in all four: employee, company, customer, vendor, station or machine or work station, equipment, material, job, job step or operation, order, sales or customer order, purchase order, clock punch or work session, maintenance ticket, decision;
  - temporary worker, raw stock and finished part are in 2 or 3.
- **C:** the same table-backed core, in 5 of 5.

## 5. Mixed classes, populate marks, unmapped tables

**Mixed:**
- "order" (sales + purchase orders): C in all 5; D1 in 3 (absent in D1-2, D1-3); D2 in all 4 usable.
- "work" (jobs + job steps): D1-4, D2-5.
- D1-5's "work" also holds maintenance.
- D2-5 puts tables on the four framework roots.

**Stated populate mismatches** (the tree takes the outline line's mark):
- D1-1 decision, stated true;
- D1-3 department, stated false;
- D1-5 problem and decision, stated true.

**The old failure** (a transaction table marked to populate): none.

**Unmapped tables:** none in any usable tree.

## 6. The agents' reasoning on a no-table kind (from out/D*-n/discovery-conv.json)

- D1-3: "departments are named in data but no table holds them! Hmm! That's the exact pattern of c12 (customer PO) → class with no source."
- D2-5: "So a "storage place" class under resource, with no source, resting on c28."

Not every pass followed through. D2-1 kept temporary staff and department as proposals: "Could be a proposal? "temporary staff — workers supplied by Staffmark; named in vendor Supplies but no records"".

## 7. Load, spend

- Structuring: 3 to 7 turns, 15 to 24 reads per pass.
- D2-4 spent its third request on 131,072 output tokens and ended "length" with no answer.
- Spend: account usage went from 125.689 to 125.957 (read after teardown), so $0.27 (stop line $2).

## Departures (part 3)

1. Step 2's source sentence was relaxed (shown above). This is mine, as the brief allowed.
2. D2-4 produced no tree (the route's 131,072-token ceiling) and was not rerun. D2 is scored on four trees.
3. The hand readings and by-hand counts are mine. The rules for table mirrors and no-source classes are in score4.mjs's header.

## Whose is what (part 3)

- **The user's:** "Yes, rerun", and ruling 3's words as quoted.
- **The coordinator's:**
  - both step 4 additions, and applying ruling 3 to classes;
  - the arm design;
  - the 12-kind yardstick.
- **Mine:**
  - the step 2 relaxation;
  - how a class with no source is represented;
  - the hand checks and readings;
  - the by-hand counts;
  - the Darkbloom exclusion and the 86,400 s timeouts carried over.
