# Discovery-8: note-to-note links, with three class-link changes

**Takeaway.** Notes now link to earlier notes well.
- Note links found 12 and 11 of my key's 13 strong pairs.
- Most links outside the key were right pairs I had left out (10 of 12, and 6 of 8).
- Every note searched earlier notes. The cost per note did not rise.
- The class-link changes worked as meant: 10 of 10 class links in combo-1 name a kind, and the "words" field was used well.

**What got worse:**
- combo-2 made 74 links of 82 (nocap: 76 and 76).
- combo-2 brought back two class links that only label the note.
- combo-2 never added employee to Kayla, and it gave two instances (the replacement bearing and three saw blades) both purchase order and resource.
- Change 2 refused the ux-ac13 → material link in both runs, a link nocap had made and I read as right, because the note also names a material.

**The user's words:**
- "yes notes should relate to other notes if they are relevant to each other"
- "Yes, together"

**What is the coordinator's and what is mine:**
- The three class-link changes are the coordinator's wording.
- The note-pair key (out/key8.json: 13 strong, 18 weak) is mine.
- My key had 13 strong pairs, at least the 8 asked for, so I wrote no add-on notes.

**Setup:**
- The harness carries no note audience. "position" is the writer's role, not who may read a note, so no audience rule was applied.
- Base: discovery-7 at a6aa28e with --nocap on. Freeze: 53e31e0.

| old columns | nocap-1 / nocap-2 | combo-1 / combo-2 |
|---|---|---|
| links by key or name, of 82 | 76 / 76 | 76 / 74 |
| oracle flags right / wrong | 6/0, 7/0 | 6/0, 6/0 |
| lacked kinds placed right | 5 / 6 | 5 / 6 |
| wrong-row links | 2 / 2 | 2 / 2 |
| doubled rows | 1 / 1 | 1 / 1 |
| Diep right, of 6 | 6 / 6 | 6 / 6 |

| per note | nocap-1 | nocap-2 | combo-1 | combo-2 |
|---|---|---|---|---|
| output tokens, median / max | 5,425 / 21,833 | 4,425 / 20,746 | 4,298 / 20,157 | 4,266 / 18,556 |
| turns, median / max | 4 / 6 | 4 / 6 | 4 / 8 | 4 / 7 |
| seconds, median / max | 35 / 108 | 26 / 134 | 26 / 117 | 30 / 138 |
| replies cut / blank; notes with no worker call | 0/0; 0 | 0/0; 0 | 0/0; 0 | 0/0; 0 |

| class links | nocap-1 / nocap-2 | combo-1 / combo-2 |
|---|---|---|
| count | 14 / 11 | 10 / 14 |
| my sort: names a kind / only labels the note / class where the note names one member / other wrong | 12/0/2/0, 9/0/2/0 | 10/0/0/0, 11/2/0/1 |
| refused by change 2 / dropped by change 2 | – | 3/0, 3/0 |

**Class links using the words field** (my reading):
- combo-1, all good except one:
  - bar stock → material
  - bearing job → production job
  - assembly fixtures → equipment
  - cryo-optic parts → part
  - inspection step → job step
  - Saturday overtime hours → work done
  - payroll → department
  - sample parts → part
  - overtime pay rate → employee (weak: the words name a pay rate, not a kind of employee)
- combo-2, good:
  - bearing job → production job
  - assembly fixtures → equipment
  - cryo-optic parts → part
  - the inspection step → job step
  - several customers complaining → customer
  - overtime → work done
  - quote → commitment (no quote class; good use)
  - setup errors → problem
  - Saturday overtime → work done
  - saw blades → equipment
  - mats → equipment
- combo-2, label only: "cleaning out the break room fridge…" → action; coolant concentration → problem.
- combo-2, wrong: forklift certification → equipment.

**Class relationships:**
- combo-1: 8, of which 7 right and 1 debatable (forklift tire leak "a problem on" equipment).
- combo-2: 11, of which 9 right and 2 debatable (CNC 2 "fewer setup errors on" problem; mats → equipment).
- Dependencies: combo-2 has 2 (material on Kvouskirk; payroll on work done), combo-1 has 0.

**Add-class and instances with two classes:**
- combo-1: Kayla gained temporary worker and is employee + temporary worker (right); Corvane moved down to customer (debatable).
- combo-2: Kayla gained temporary worker only. Two wrong two-class instances: replacement bearing and three saw blades, each purchase order + resource.

| note links | combo-1 | combo-2 |
|---|---|---|
| links | 30 | 24 |
| strong pairs found, of 13 | 12 | 11 |
| weak pairs found, of 18 | 6 | 5 |
| outside the key: right but missing from the key / only shares a mention / wrong | 10 / 2 / 0 | 6 / 1 / 1 |
| notes that searched / read / linked | 68 / 16 / 23 | 65 / 16 / 19 |

**Key pairs and links outside it:**
- Strong pairs missed:
  - ux-ab05–ux-aj02 (both runs): ux-aj02 linked the 500-floater order ux-ag03 instead, arguably also right;
  - ux-al04–ux-am02 (combo-2).
- Only shares a mention: combo-1's Diep's rate → Traernax's rate, and owner retiring → owners buying Vrothaerk; combo-2's ux-aj02 → ux-m01.
- Wrong: combo-2's Diep's lifting limit → Tomas's back strain.

**Example note links:**
- ux-ad15 → ux-ac13 (corrects): "Rack C1 holds the aluminum and C2 holds the titanium." → "Rack C is now two racks, C1 for titanium and C2 for aluminum."
- ux-au04 → ux-ao04 (follows up): "Kayla accepted the permanent job…" → "Kayla's temp assignment is extended through January."
- ux-aq10 → ux-af04 (answers the layoff rumor): "If the Exatron volume drops we'd lay off two people in March…" → "Some people are asking whether there will be layoffs…"
- ux-ak03 → ux-aj02 (reports the first partial shipment): "Shipped the first 250 Exatron floaters this afternoon." → "Exatron moved the floater due date to December 12 and will take partial shipments."

**Spend:** $0.84 (130.576 → 131.417; combo-1 alone $0.40). $23.58 left.

**Commits:** 53e31e0 (freeze), plus the results commit.
