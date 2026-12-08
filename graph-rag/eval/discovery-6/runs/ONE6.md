# Discovery-6: one plain agent, five runs, beside discovery-5

| tree | usable | classes | temporary worker | storage place | department | customer's own PO | supply / coolant | kinds of 12 | mixed order | other mixed | record-named | table mirrors | clutter |
|---|---|--:|---|---|---|---|---|--:|---|---|---|--:|---|
| one-1 | true | 15 | absent | absent | absent | absent | absent | 9 | - | - | Time punch | 9 | Raw stock, Finished part |
| one-2 | true | 19 | absent | absent | absent | absent | absent | 11 | - | - | time_punch | 11 | - |
| one-3 | true | 22 | absent | absent | absent | absent | absent | 11 | - | - | time_punch | 10 | - |
| one-4 | true | 19 | absent | absent | absent | absent | absent | 10 | - | - | - | 11 | Raw stock, Finished part |
| one-5 | true | 20 | absent | absent | absent | absent | absent | 11 | - | - | time_punch | 9 | - |
| merge-D1-1 | true | 22 | class (no source) | class (no source) | class (no source) | class (no source) | proposal | 9 | order | - | customer purchase order | 8 | certified job |
| baseline (b) | true | 23 | class (no source) | class (no source) | class (no source) | class (no source) | class (no source) | 11 | order | - | customer purchase order, maintenance ticket | 9 | - |

## No-table kinds, by class name

- one-1: temporary worker: absent; storage place: absent; department: absent; customer's own PO: absent; supply / coolant: absent
- one-2: temporary worker: absent; storage place: absent; department: absent; customer's own PO: absent; supply / coolant: absent
- one-3: temporary worker: absent; storage place: absent; department: absent; customer's own PO: absent; supply / coolant: absent
- one-4: temporary worker: absent; storage place: absent; department: absent; customer's own PO: absent; supply / coolant: absent
- one-5: temporary worker: absent; storage place: absent; department: absent; customer's own PO: absent; supply / coolant: absent

## Table mirrors

- one-1: Customer [customer], Vendor [vendor], Work center [work_center], Raw stock [material], Finished part [material], Sales order [sales_order], Purchase order [purchase_order], Job operation [job_operation], Time punch [time_punch]
- one-2: employee [employee], customer [customer], vendor [vendor], work_center [work_center], raw_stock [material], finished_part [material], sales_order [sales_order], purchase_order [purchase_order], job_operation [job_operation], time_punch [time_punch], maintenance [maintenance]
- one-3: customer [customer], vendor [vendor], employee [employee], sales_order [sales_order], purchase_order [purchase_order], job_operation [job_operation], time_punch [time_punch], maintenance [maintenance], work_center [work_center], raw_material [material]
- one-4: Customer [customer], Vendor [vendor], Employee [employee], Work center [work_center], Raw stock [material], Finished part [material], Sales order [sales_order], Purchase order [purchase_order], Job operation [job_operation], Work session [time_punch], Maintenance work [maintenance]
- one-5: customer [customer], vendor [vendor], work_center [work_center], raw_material [material], sales_order [sales_order], operation [job_operation], purchase_order [purchase_order], time_punch [time_punch], maintenance [maintenance]

## Merged trees: passes and clues


## Consistency

- one-1: siblings sharing a table: Raw stock and Finished part on material; transaction table marked to populate: none
- one-2: siblings sharing a table: raw_stock and finished_part on material (both filtered); transaction table marked to populate: none
- one-3: siblings sharing a table: raw_material and part on material (both filtered); transaction table marked to populate: none
- one-4: siblings sharing a table: Raw stock and Finished part on material (both filtered); transaction table marked to populate: none
- one-5: siblings sharing a table: raw_material and part on material (both filtered); transaction table marked to populate: none

## Agreement across the five (by name)

- one: 5 usable runs; 15 classes in 4 or 5 of them (Customer (5), Vendor (5), Work center (5), Equipment (5), Material (5), Job (5), Sales order (5), Purchase order (5), Job operation (4), Time punch (4), Problem (5), agent (4), commitment (4), event (4), resource (4)); 28 distinct names in all

## Mixed machine and ungrounded

- one-1: mixed machine none; no source and no outline line: Company, Material
- one-2: mixed machine none; no source and no outline line: problem
- one-3: mixed machine none; no source and no outline line: company, person, order, problem, material
- one-4: mixed machine none; no source and no outline line: Material
- one-5: mixed machine none; no source and no outline line: organization, material, problem
- merge-D1-1: mixed machine none; no source and no outline line: none
- baseline (b): mixed machine none; no source and no outline line: none

## Load per run

| run | retried | turns | reads | output tokens | reasoning | largest request (of 131,072) | seconds | finish |
|---|---|--:|--:|--:|--:|---|--:|---|
| one-1 | no | 5 | 30 | 18435 | 16091 | 14906 (11%) | 131 | stop |
| one-2 | no | 6 | 22 | 14338 | 11996 | 13398 (10%) | 175 | stop |
| one-3 | no | 4 | 18 | 10124 | 7919 | 9583 (7%) | 60 | stop |
| one-4 | no | 5 | 30 | 11475 | 8750 | 8127 (6%) | 129 | stop |
| one-5 | no | 5 | 15 | 16772 | 14403 | 16237 (12%) | 221 | stop |
