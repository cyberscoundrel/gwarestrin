# Discovery-4: a clue survey before structuring, bare outline

**Takeaway.** The survey found the low-count kinds the earlier passes missed, but none of them became a class.
- **What the surveys found:** temporary workers in 3 of 5 surveys, storage places in 2, the customer's own purchase order in 4, and departments in all 5. 104 clues in all, 94 verified by code, none contradicted.
- **Why none became a class:** the structuring agent turned every one of them into a *proposal*, because discovery-3's prompt, which both arms keep, says a subclass may be made "only where the outline itself names the narrower kinds" and that anything else "is NOT a class: return it as a proposal".
- **So the survey changed what is proposed, not what is structured.** The survey arm proposes more and more specific kinds (temporary worker in 3 passes, storage place or rack in 3, customer purchase order in 4) than the control arm, which proposes temporary workers in none and a location once.
- **Both arms now agree far more than discovery-3 did:** about 10 classes in 4 or 5 of 5 passes, against 3 classes in 3 of 3 before. Both arms also give each kind a class of its own more often: 7 of 12 in most passes, against 3–7 before. This is the same for both arms, so it comes from the new client and the new sentence, not from the survey. The two can't be told apart here.
- **One mixed class stays in nearly every tree of both arms:** "order", holding the customers' sales orders and the shop's purchase orders. The bare outline's line "the work and orders we owe or are owed" invites it.
- Spend this round: $0.24.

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
- **Spend:** account usage went from 125.324 to 125.568 (before teardown), so $0.24 including the aborted first launch (stop line $3).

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
