# Part D, the replay on B-1 and B-2 (not held out)

The chosen combined variant: kind-ev + evidence by code, top score, min 0.5, margin 0.2.

## B-1

76 new nodes. Class evidence decided 47 of them by code and the decision model the other 29: 87 calls, 1.14 a node (the run: 3 a node).

| | the run (context text, fixed 0.5) | the chosen variant |
|---|--:|--:|
| Nodes that have a row: the right oracle related | 30 of 44 | 44 of 44 |
| Nodes that have a row: exactly the right oracle | 29 of 44 | 44 of 44 |
| Wrong-oracle relationships on those nodes | 2 | 0 |
| valid without a row: related to an oracle | 7 of 11 | 10 of 11 |
| unwanted: related to an oracle | 6 of 13 | 9 of 13 |
| unlabelled: related to an oracle | 0 of 8 | 0 of 8 |

The code pruning rule, with the run's own signals:

| label | nodes | the run: prune / keep / set aside | the chosen variant: prune / keep / set aside |
|---|--:|--:|--:|
| has a row | 44 | 0 / 42 / 2 | 1 / 41 / 2 |
| valid without a row | 11 | 0 / 1 / 10 | 0 / 1 / 10 |
| unwanted | 13 | 1 / 5 / 7 | 2 / 4 / 7 |
| unlabelled | 8 | 0 / 7 / 1 | 0 / 7 / 1 |

Nodes that have a row and are not exactly right under the chosen variant (0):

- none

Nodes the rule would prune under the chosen variant (3):

- "Montana" (Customer; has a row, trade): the run related none; the chosen variant trade by class evidence (production 0, people 0, trade 5)
- "forklift tire leak" (Maintenance Issue; unwanted): the run related production; the chosen variant production by class evidence (production 1, people 0, trade 0)
- "the time clock" (Equipment; unwanted): the run related none; the chosen variant production by class evidence (production 3, people 0, trade 0)

Nodes with no row that the chosen variant relates to an oracle (19):

- "Kvouskirk Metals" (Vendor; valid without a row): the run related trade; the chosen variant trade (production 0.05, people 0.03, trade 0.95)
- "Traernax Lindqvist" (Employee; valid without a row): the run related people; the chosen variant people (production 0.03, people 0.94, trade 0.03)
- "Grazzalt" (Employee; valid without a row): the run related people; the chosen variant people (production 0.03, people 0.9, trade 0.04)
- "Breskund" (Vendor; valid without a row): the run related trade; the chosen variant trade (production 0.11, people 0.1, trade 0.87)
- "Glioxiomb Instruments" (Customer; valid without a row): the run related trade; the chosen variant trade (production 0.29, people 0.03, trade 0.94)
- "Darrin S." (Employee; valid without a row): the run related people; the chosen variant people by class evidence (production 0, people 1, trade 0)
- "the break room fridge" (Equipment; unwanted): the run related none; the chosen variant production by class evidence (production 1, people 0, trade 0)
- "the new HILL set" (Equipment; valid without a row): the run related production; the chosen variant production by class evidence (production 1, people 0, trade 0)
- "Rack C" (Equipment; unwanted): the run related production; the chosen variant production by class evidence (production 3, people 0, trade 0)
- "C1" (Equipment; unwanted): the run related production; the chosen variant production by class evidence (production 3, people 0, trade 0)
- "C2" (Equipment; unwanted): the run related production; the chosen variant production by class evidence (production 3, people 0, trade 0)
- "the new coolant" (Material; unwanted): the run related production; the chosen variant production by class evidence (production 3, people 0, trade 0)
- "forklift tire leak" (Maintenance Issue; unwanted): the run related production; the chosen variant production by class evidence (production 1, people 0, trade 0)
- "Andre" (Employee; valid without a row): the run related none; the chosen variant people by class evidence (production 0, people 8, trade 0)
- "Kayla" (Employee; valid without a row): the run related none; the chosen variant people by class evidence (production 0, people 8, trade 0)
- "Corvane Medical" (Customer; valid without a row): the run related none; the chosen variant trade by class evidence (production 0, people 0, trade 5)
- "the time clock" (Equipment; unwanted): the run related none; the chosen variant production by class evidence (production 3, people 0, trade 0)
- "the break room coffee maker" (Equipment; unwanted): the run related none; the chosen variant production by class evidence (production 3, people 0, trade 0)
- "the new mats" (Equipment; unwanted): the run related production; the chosen variant production by class evidence (production 3, people 0, trade 0)

Nodes with no row that the chosen variant relates to none (13):

- "Vrothaerk Machining" (Organization; valid without a row): the run related none; the chosen variant none (production 0.05, people 0.04, trade 0.31)
- "the year-end bonus pool" (resource; unlabelled): the run related none; the chosen variant none (production 0.08, people 0.11, trade 0.09)
- "holiday party" (event; unwanted): the run related none; the chosen variant none (production 0.03, people 0.04, trade 0.03)
- "thanksgiving closure" (event; unwanted): the run related none; the chosen variant none (production 0.06, people 0.08, trade 0.06)
- "forklift near miss" (event; unlabelled): the run related none; the chosen variant none (production 0.16, people 0.06, trade 0.05)
- "brightline price hold" (commitment; unwanted): the run related none; the chosen variant none (production 0.07, people 0.04, trade 0.18)
- "tomas review passed" (event; unlabelled): the run related none; the chosen variant none (production 0.04, people 0.07, trade 0.03)
- "first floaters shipped" (action; unlabelled): the run related none; the chosen variant none (production 0.3, people 0.06, trade 0.21)
- "payroll biweekly" (decision; unlabelled): the run related none; the chosen variant none (production 0.04, people 0.12, trade 0.07)
- "tomas injury" (event; unwanted): the run related none; the chosen variant none (production 0.07, people 0.07, trade 0.04)
- "exatron price increase" (decision; unlabelled): the run related none; the chosen variant none (production 0.07, people 0.06, trade 0.12)
- "layoff plan" (decision; unlabelled): the run related none; the chosen variant none (production 0.06, people 0.08, trade 0.04)
- "the holiday schedule" (resource; unlabelled): the run related none; the chosen variant none (production 0.09, people 0.12, trade 0.07)

## B-2

66 new nodes. Class evidence decided 41 of them by code and the decision model the other 25: 75 calls, 1.14 a node (the run: 3 a node).

| | the run (context text, fixed 0.5) | the chosen variant |
|---|--:|--:|
| Nodes that have a row: the right oracle related | 29 of 43 | 43 of 43 |
| Nodes that have a row: exactly the right oracle | 28 of 43 | 43 of 43 |
| Wrong-oracle relationships on those nodes | 1 | 0 |
| valid without a row: related to an oracle | 6 of 10 | 9 of 10 |
| unwanted: related to an oracle | 3 of 10 | 6 of 10 |
| unlabelled: related to an oracle | 0 of 3 | 0 of 3 |

The code pruning rule, with the run's own signals:

| label | nodes | the run: prune / keep / set aside | the chosen variant: prune / keep / set aside |
|---|--:|--:|--:|
| has a row | 43 | 0 / 42 / 1 | 1 / 41 / 1 |
| valid without a row | 10 | 0 / 1 / 9 | 0 / 1 / 9 |
| unwanted | 10 | 1 / 4 / 5 | 2 / 3 / 5 |
| unlabelled | 3 | 0 / 2 / 1 | 0 / 2 / 1 |

Nodes that have a row and are not exactly right under the chosen variant (0):

- none

Nodes the rule would prune under the chosen variant (3):

- "The break room fridge" (Equipment; unwanted): the run related none; the chosen variant production (production 0.83, people 0.03, trade 0.05)
- "FINAL INSP" (Work Center; has a row, production): the run related none; the chosen variant production by class evidence (production 3, people 0, trade 0)
- "forklift tire leak" (Maintenance Issue; unwanted): the run related production; the chosen variant production by class evidence (production 2, people 0, trade 0)

Nodes with no row that the chosen variant relates to an oracle (15):

- "Kvouskirk Metals" (Vendor; valid without a row): the run related trade; the chosen variant trade (production 0.06, people 0.03, trade 0.94)
- "Traernax Lindqvist" (Employee; valid without a row): the run related people; the chosen variant people (production 0.03, people 0.95, trade 0.05)
- "Grazzalt" (Employee; valid without a row): the run related people; the chosen variant people (production 0.04, people 0.94, trade 0.02)
- "Breskund" (Vendor; valid without a row): the run related trade; the chosen variant trade (production 0.15, people 0.09, trade 0.87)
- "Glioxiomb Instruments" (Customer; valid without a row): the run related trade; the chosen variant trade (production 0.32, people 0.03, trade 0.95)
- "Darrin S." (Employee; valid without a row): the run related people; the chosen variant people by class evidence (production 0, people 1, trade 0)
- "The break room fridge" (Equipment; unwanted): the run related none; the chosen variant production (production 0.83, people 0.03, trade 0.05)
- "C1" (Equipment; unwanted): the run related production; the chosen variant production by class evidence (production 1, people 0, trade 0)
- "C2" (Equipment; unwanted): the run related production; the chosen variant production by class evidence (production 1, people 0, trade 0)
- "forklift tire leak" (Maintenance Issue; unwanted): the run related production; the chosen variant production by class evidence (production 2, people 0, trade 0)
- "Andre" (Employee; valid without a row): the run related none; the chosen variant people by class evidence (production 0, people 8, trade 0)
- "Kayla" (Employee; valid without a row): the run related none; the chosen variant people by class evidence (production 0, people 8, trade 0)
- "Corvane Medical" (Customer; valid without a row): the run related none; the chosen variant trade by class evidence (production 0, people 0, trade 6)
- "The break room coffee maker" (Equipment; unwanted): the run related none; the chosen variant production by class evidence (production 2, people 0, trade 0)
- "the new mats" (Equipment; unwanted): the run related none; the chosen variant production by class evidence (production 2, people 0, trade 0)

Nodes with no row that the chosen variant relates to none (8):

- "Vrothaerk Machining" (Organization; valid without a row): the run related none; the chosen variant none (production 0.05, people 0.03, trade 0.3)
- "Trirniox" (resource; unwanted): the run related none; the chosen variant none (production 0.15, people 0.07, trade 0.11)
- "holiday party" (event; unwanted): the run related none; the chosen variant none (production 0.03, people 0.03, trade 0.03)
- "Thanksgiving closure" (event; unwanted): the run related none; the chosen variant none (production 0.07, people 0.08, trade 0.06)
- "brightline price hold" (commitment; unwanted): the run related none; the chosen variant none (production 0.07, people 0.03, trade 0.17)
- "payroll biweekly" (decision; unlabelled): the run related none; the chosen variant none (production 0.07, people 0.13, trade 0.06)
- "exatron price increase" (decision; unlabelled): the run related none; the chosen variant none (production 0.07, people 0.04, trade 0.11)
- "layoff plan" (decision; unlabelled): the run related none; the chosen variant none (production 0.06, people 0.09, trade 0.07)

