# Part A: a new node against the three oracles, offline

77 cases from the first probe's two runs: 48 with a row, 22 looked for and not in the source, 7 graph only. 45 tune, 32 held out. 462 calls to the decision model, median 167 ms, $0.00922.

Chosen on the tuning half: **question text "context" at 0.5** (2 settings tied before the tie-breaks).

## Held-out half

| question text | threshold | row cases: right oracle clears | no other oracle clears | exactly the right one | wrong relationships made | not in source: its class's oracle clears / any clears / none | graph only: none clears |
|---|--:|--:|--:|--:|--:|--:|--:|
| plain | 0.02 | 18 of 18 | 0 of 18 | 0 of 18 | 36 | 10 / 10 / 0 of 10 | 0 of 4 |
| plain | 0.05 | 18 of 18 | 0 of 18 | 0 of 18 | 28 | 10 / 10 / 0 of 10 | 0 of 4 |
| plain | 0.1 | 18 of 18 | 3 of 18 | 3 of 18 | 18 | 10 / 10 / 0 of 10 | 1 of 4 |
| plain | 0.25 | 17 of 18 | 9 of 18 | 9 of 18 | 9 | 10 / 10 / 0 of 10 | 2 of 4 |
| plain | 0.5 | 17 of 18 | 13 of 18 | 12 of 18 | 5 | 7 / 7 / 3 of 10 | 4 of 4 |
| plain | 0.75 | 13 of 18 | 17 of 18 | 12 of 18 | 1 | 3 / 3 / 7 of 10 | 4 of 4 |
| plain | 0.9 | 0 of 18 | 18 of 18 | 0 of 18 | 0 | 1 / 1 / 9 of 10 | 4 of 4 |
| context | 0.02 | 18 of 18 | 0 of 18 | 0 of 18 | 36 | 10 / 10 / 0 of 10 | 0 of 4 |
| context | 0.05 | 18 of 18 | 1 of 18 | 1 of 18 | 26 | 10 / 10 / 0 of 10 | 0 of 4 |
| context | 0.1 | 18 of 18 | 4 of 18 | 4 of 18 | 15 | 10 / 10 / 0 of 10 | 1 of 4 |
| context | 0.25 | 17 of 18 | 9 of 18 | 9 of 18 | 9 | 9 / 9 / 1 of 10 | 4 of 4 |
| context **(chosen)** | 0.5 | 14 of 18 | 17 of 18 | 13 of 18 | 1 | 5 / 5 / 5 of 10 | 4 of 4 |
| context | 0.75 | 6 of 18 | 18 of 18 | 6 of 18 | 0 | 0 / 0 / 10 of 10 | 4 of 4 |
| context | 0.9 | 0 of 18 | 18 of 18 | 0 of 18 | 0 | 0 / 0 / 10 of 10 | 4 of 4 |

## Tuning half

| question text | threshold | row cases: right oracle clears | no other oracle clears | exactly the right one | wrong relationships made | not in source: its class's oracle clears / any clears / none | graph only: none clears |
|---|--:|--:|--:|--:|--:|--:|--:|
| plain | 0.02 | 30 of 30 | 0 of 30 | 0 of 30 | 60 | 12 / 12 / 0 of 12 | 0 of 3 |
| plain | 0.05 | 30 of 30 | 1 of 30 | 1 of 30 | 43 | 12 / 12 / 0 of 12 | 0 of 3 |
| plain | 0.1 | 30 of 30 | 5 of 30 | 5 of 30 | 33 | 12 / 12 / 0 of 12 | 0 of 3 |
| plain | 0.25 | 29 of 30 | 12 of 30 | 12 of 30 | 20 | 11 / 11 / 1 of 12 | 0 of 3 |
| plain | 0.5 | 25 of 30 | 22 of 30 | 20 of 30 | 8 | 9 / 10 / 2 of 12 | 0 of 3 |
| plain | 0.75 | 15 of 30 | 27 of 30 | 15 of 30 | 3 | 1 / 2 / 10 of 12 | 3 of 3 |
| plain | 0.9 | 1 of 30 | 30 of 30 | 1 of 30 | 0 | 0 / 0 / 12 of 12 | 3 of 3 |
| context | 0.02 | 30 of 30 | 0 of 30 | 0 of 30 | 60 | 12 / 12 / 0 of 12 | 0 of 3 |
| context | 0.05 | 30 of 30 | 0 of 30 | 0 of 30 | 44 | 12 / 12 / 0 of 12 | 0 of 3 |
| context | 0.1 | 30 of 30 | 5 of 30 | 5 of 30 | 31 | 12 / 12 / 0 of 12 | 0 of 3 |
| context | 0.25 | 30 of 30 | 21 of 30 | 21 of 30 | 11 | 11 / 11 / 1 of 12 | 1 of 3 |
| context **(chosen)** | 0.5 | 20 of 30 | 29 of 30 | 20 of 30 | 1 | 6 / 6 / 6 of 12 | 2 of 3 |
| context | 0.75 | 2 of 30 | 30 of 30 | 2 of 30 | 0 | 0 / 0 / 12 of 12 | 3 of 3 |
| context | 0.9 | 0 of 30 | 30 of 30 | 0 of 30 | 0 | 0 / 0 / 12 of 12 | 3 of 3 |

## The chosen setting on the held-out half

Median score of the right oracle on row cases: 0.67; of the best wrong oracle: 0.27. Median top score of a not-in-source case: 0.53; of a graph-only case: 0.11.

Row and graph-only cases that did not come out exactly right:

- ux-m03 "Aetrium" (Customer): true trade; scores production 0.2, people 0.08, trade 0.48
- ux-t06 "BSE" (Customer): true trade; scores production 0.32, people 0.09, trade 0.41
- ux-z01 "FINAL INSP" (Work Center): true production; scores production 0.41, people 0.07, trade 0.35
- ux-ag03 "3260410" (Job): true production; scores production 0.85, people 0.04, trade 0.55
- ux-am06 "Staffmark" (Vendor): true trade; scores production 0.06, people 0.31, trade 0.17

The not-in-source cases:

- marker-4 "Grazzalt" (Employee): production 0.09, people 0.65, trade 0.05
- marker-4 "Traernax Lindqvist" (Employee): production 0.04, people 0.57, trade 0.06
- marker-6 "Glioxiomb Instruments" (Customer): production 0.05, people 0.04, trade 0.47
- ux-note 14 "Darrin S." (Employee): production 0.17, people 0.53, trade 0.21
- ux-ae15 "the new coolant" (Material): production 0.68, people 0.03, trade 0.16
- ux-aj09 "forklift tire leak" (Maintenance Issue): production 0.65, people 0.03, trade 0.05
- ux-am06 "Andre" (Employee): production 0.05, people 0.38, trade 0.13
- ux-ar02 "Corvane Medical" (Customer): production 0.09, people 0.04, trade 0.44
- ux-at03 "break room coffee maker" (Equipment): production 0.21, people 0.03, trade 0.04
- ux-au13 "The new mats" (Equipment): production 0.47, people 0.03, trade 0.13

