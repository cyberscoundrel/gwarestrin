# Discovery-5: merged trees and baselines

| tree | usable | classes | temporary worker | storage place | department | customer's own PO | supply / coolant | kinds of 12 | mixed order | other mixed | record-named | table mirrors | clutter |
|---|---|--:|---|---|---|---|---|--:|---|---|---|--:|---|
| merge-D1-1 | true | 22 | class (no source) | class (no source) | class (no source) | class (no source) | proposal | 9 | order | - | customer purchase order | 8 | certified job |
| merge-D1-2 | true | 21 | class (no source) | class (no source) | class (no source) | class (no source) | proposal | 9 | order | - | customer purchase order, clock punch | 8 | - |
| merge-D1-3 | true | 21 | class (no source) | class (no source) | class (no source) | class (no source) | proposal | 10 | order | - | customer purchase order, clock punch, maintenance ticket | 9 | - |
| merge-D1-4 | true | 28 | class (no source) | class (no source) | class (no source) | class (no source) | proposal | 9 | order | work (job + job_operation) | customer purchase order | 7 | - |
| merge-D1-5 | true | 21 | class (no source) | class (no source) | class (no source) | class (no source) | proposal | 10 | order | - | customer purchase order, maintenance ticket | 8 | - |
| merge-C-1 | true | 23 | proposal | proposal | proposal | class (no source) | proposal | 10 | order | - | customer purchase order, time punch, maintenance ticket | 9 | raw stock |
| merge-C-2 | true | 25 | class (no source) | proposal | class (no source) | class (no source) | proposal | 10 | commitment, order | agent (employee + customer + vendor); event (time_punch + maintenance); resource (work_center + equipment + material) | customer purchase order, time punch, maintenance ticket | 9 | raw stock |
| merge-C-3 | true | 24 | class (no source) | proposal | proposal | class (no source) | proposal | 10 | commitment, order | agent (employee + customer + vendor); event (time_punch + maintenance); resource (work_center + equipment + material) | customer purchase order, time punch, maintenance ticket | 8 | raw stock |
| baseline-a | true | 19 | absent | absent | class (no source) | class (no source) | absent | 10 | order | - | customer purchase order, maintenance ticket | 9 | - |
| baseline-b | true | 23 | class (no source) | class (no source) | class (no source) | class (no source) | class (no source) | 11 | order | - | customer purchase order, maintenance ticket | 9 | - |
| D1-1 | true | 19 | absent | absent | proposal | class (no source) | class (no source) | 9 | order | - | customer purchase order | 7 | - |
| D1-2 | true | 18 | class (no source) | absent | proposal | absent | absent | 10 | - | - | Maintenance ticket | 7 | - |
| D1-3 | true | 17 | proposal | proposal | class (no source) | class (no source) | absent | 10 | - | - | customer purchase order, clock punch, maintenance ticket | 8 | raw material |
| D1-4 | true | 19 | proposal | proposal | class (no source) | absent | proposal | 10 | order | work (job + job_operation) | maintenance ticket | 9 | - |
| D1-5 | true | 24 | class (no source) | class (no source) | class (no source) | class (no source) | absent | 11 | - | work (job + job_operation + maintenance) | customer purchase order, clock punch | 10 | certified job |
| C-1 | true | 16 | absent | proposal | proposal | class (no source) | absent | 10 | order | - | customer purchase order, time punch, maintenance ticket | 8 | - |
| C-2 | true | 29 | class (no source) | absent | proposal | absent | class (with a source) | 10 | commitment, order | agent (employee + customer + vendor); event (time_punch + maintenance); resource (work_center + equipment + material) | clock punch, maintenance ticket | 15 | coolant supplier, machining center, turning center, forklift, raw stock, finished part |
| C-3 | true | 23 | proposal | proposal | absent | class (no source) | absent | 10 | commitment, Order | agent (employee + customer + vendor); event (time_punch + maintenance); resource (work_center + equipment + material) | Customer purchase order, Maintenance ticket | 8 | Raw material |
| C-4 | true | 19 | proposal | absent | class (no source) | proposal | proposal | 10 | order | - | time punch, maintenance ticket | 10 | raw stock |
| C-5 | true | 21 | proposal | proposal | proposal | proposal | absent | 10 | order | - | - | 6 | - |

## No-table kinds, by class name

- merge-D1-1: temporary worker: class (no source): temporary worker; storage place: class (no source): storage place; department: class (no source): department; customer's own PO: class (no source): customer purchase order; supply / coolant: proposal
- merge-D1-2: temporary worker: class (no source): temporary worker; storage place: class (no source): storage location; department: class (no source): department; customer's own PO: class (no source): customer purchase order; supply / coolant: proposal
- merge-D1-3: temporary worker: class (no source): temporary worker; storage place: class (no source): storage place; department: class (no source): department; customer's own PO: class (no source): customer purchase order; supply / coolant: proposal
- merge-D1-4: temporary worker: class (no source): temporary worker; storage place: class (no source): storage place; department: class (no source): department; customer's own PO: class (no source): customer purchase order; supply / coolant: proposal
- merge-D1-5: temporary worker: class (no source): temporary worker; storage place: class (no source): storage place; department: class (no source): department; customer's own PO: class (no source): customer purchase order; supply / coolant: proposal
- merge-C-1: temporary worker: proposal; storage place: proposal; department: proposal; customer's own PO: class (no source): customer purchase order; supply / coolant: proposal
- merge-C-2: temporary worker: class (no source): temporary worker; storage place: proposal; department: class (no source): department; customer's own PO: class (no source): customer purchase order; supply / coolant: proposal
- merge-C-3: temporary worker: class (no source): temporary worker; storage place: proposal; department: proposal; customer's own PO: class (no source): customer purchase order; supply / coolant: proposal
- baseline-a: temporary worker: absent; storage place: absent; department: class (no source): department; customer's own PO: class (no source): customer purchase order; supply / coolant: absent
- baseline-b: temporary worker: class (no source): Temporary worker; storage place: class (no source): storage place; department: class (no source): department; customer's own PO: class (no source): customer purchase order; supply / coolant: class (no source): supply

## Table mirrors

- merge-D1-1: employee [employee], customer [customer], vendor [vendor], work center [work_center], sales order [sales_order], purchase order [purchase_order], certified job [job], job step [job_operation]
- merge-D1-2: employee [employee], customer [customer], vendor [vendor], work center [work_center], sales order [sales_order], purchase order [purchase_order], job step [job_operation], clock punch [time_punch]
- merge-D1-3: employee [employee], customer [customer], vendor [vendor], work center [work_center], job step [job_operation], sales order [sales_order], purchase order [purchase_order], clock punch [time_punch], maintenance ticket [maintenance]
- merge-D1-4: employee [employee], customer [customer], vendor [vendor], work center [work_center], job step [job_operation], sales order [sales_order], purchase order [purchase_order]
- merge-D1-5: employee [employee], customer [customer], vendor [vendor], work center [work_center], job step [job_operation], sales order [sales_order], purchase order [purchase_order], maintenance ticket [maintenance]
- merge-C-1: customer [customer], vendor [vendor], work center [work_center], raw stock [material], sales order [sales_order], purchase order [purchase_order], job operation [job_operation], time punch [time_punch], maintenance ticket [maintenance]
- merge-C-2: customer [customer], vendor [vendor], work center [work_center], raw stock [material], sales order [sales_order], purchase order [purchase_order], job operation [job_operation], time punch [time_punch], maintenance ticket [maintenance]
- merge-C-3: customer [customer], vendor [vendor], raw stock [material], sales order [sales_order], purchase order [purchase_order], job operation [job_operation], time punch [time_punch], maintenance ticket [maintenance]
- baseline-a: employee [employee], customer [customer], vendor [vendor], work center [work_center], job step [job_operation], sales order [sales_order], purchase order [purchase_order], work session [time_punch], maintenance ticket [maintenance]
- baseline-b: employee [employee], customer [customer], vendor [vendor], work center [work_center], job step [job_operation], sales order [sales_order], purchase order [purchase_order], work session [time_punch], maintenance ticket [maintenance]

## Merged trees: passes and clues

- merge-D1-1: no pass listed: none; no clue id that exists: none; ids that do not exist: none; neither a pass nor a clue: none; only unverified clues: none
- merge-D1-2: no pass listed: none; no clue id that exists: none; ids that do not exist: none; neither a pass nor a clue: none; only unverified clues: none
- merge-D1-3: no pass listed: none; no clue id that exists: none; ids that do not exist: none; neither a pass nor a clue: none; only unverified clues: none
- merge-D1-4: no pass listed: none; no clue id that exists: none; ids that do not exist: none; neither a pass nor a clue: none; only unverified clues: none
- merge-D1-5: no pass listed: none; no clue id that exists: person; ids that do not exist: none; neither a pass nor a clue: none; only unverified clues: none
- merge-C-1: no pass listed: none; no clue id that exists: none; ids that do not exist: none; neither a pass nor a clue: none; only unverified clues: none
- merge-C-2: no pass listed: none; no clue id that exists: none; ids that do not exist: none; neither a pass nor a clue: none; only unverified clues: none
- merge-C-3: no pass listed: none; no clue id that exists: none; ids that do not exist: none; neither a pass nor a clue: none; only unverified clues: none

## Consistency

- merge-D1-1: siblings sharing a table: material and part on material (both filtered); transaction table marked to populate: none
- merge-D1-2: siblings sharing a table: material and part on material (both filtered); transaction table marked to populate: none
- merge-D1-3: siblings sharing a table: material and part on material (both filtered); transaction table marked to populate: none
- merge-D1-4: siblings sharing a table: material and part on material (both filtered); transaction table marked to populate: none
- merge-D1-5: siblings sharing a table: material and part on material (both filtered); transaction table marked to populate: none
- merge-C-1: siblings sharing a table: raw stock and part on material (both filtered); transaction table marked to populate: none
- merge-C-2: siblings sharing a table: raw stock and part on material (both filtered); transaction table marked to populate: none
- merge-C-3: siblings sharing a table: raw stock and part on material (both filtered); transaction table marked to populate: none
- baseline-a: siblings sharing a table: material and part on material (both filtered); transaction table marked to populate: none
- baseline-b: siblings sharing a table: material and part on material (both filtered); transaction table marked to populate: none

## Agreement across the repeats (by name)

- D1: 5 usable repeats; 18 classes in every repeat (decision, person, employee, temporary worker, company, customer, vendor, department, work center, equipment, material, part, order, sales order, purchase order, customer purchase order, production job, job step); 32 distinct names in all
- C: 3 usable repeats; 22 classes in every repeat (agent, commitment, event, resource, decision, action, person, company, customer, vendor, equipment, material, raw stock, part, order, sales order, purchase order, customer purchase order, production job, job operation, time punch, maintenance ticket); 26 distinct names in all

## Load per merge

| merge | turns | reads | requests | output tokens | reasoning | largest request (of the 131,072 ceiling) | seconds |
|---|--:|--:|--:|--:|--:|---|--:|
| merge-D1-1 | 3 | 4 | 3 | 13613 | 8998 | 8972 (7%) | 99 |
| merge-D1-2 | 2 | 3 | 2 | 12298 | 8001 | 8042 (6%) | 89 |
| merge-D1-3 | 4 | 7 | 4 | 12600 | 7618 | 7138 (5%) | 83 |
| merge-D1-4 | 3 | 4 | 3 | 15801 | 10924 | 8965 (7%) | 112 |
| merge-D1-5 | 4 | 11 | 4 | 10080 | 5429 | 5499 (4%) | 75 |
| merge-C-1 | 3 | 17 | 3 | 37497 | 32956 | 32657 (25%) | 336 |
| merge-C-2 | 4 | 11 | 4 | 37253 | 31638 | 31271 (24%) | 340 |
| merge-C-3 | 3 | 4 | 3 | 39550 | 34393 | 34248 (26%) | 377 |
