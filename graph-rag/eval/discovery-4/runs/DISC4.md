# Discovery-4: a clue survey before structuring, bare outline

## Per tree

| tree | usable | classes | mixed classes | kinds with a class of their own (of 12) | beyond the outline's lines | stated populate mismatches | tables not mapped | old failure (transaction table stated to populate) | proposals |
|---|---|--:|---|---|---|--:|---|---|---|
| before-1 | true | 14 | machine (equipment + work_center); customer order (sales_order + job) | 5: people, companies, material, purchases, work_done | none | 0 | job_operation | none | station |
| before-2 | true | 9 | Our equipment (equipment + work_center); Commitments (sales_order + purchase_order + job) | 3: people, companies, material | none | 0 | maintenance, job_operation, time_punch | none | Maintenance tickets; Job steps; Clock punches |
| before-3 | true | 13 | Order (sales_order + purchase_order) | 7: people, companies, stations, equipment, material, jobs, work_done | none | 0 | job_operation | none | Job operation (the steps of a job); Department |
| 0-1 | true | 11 | order (sales_order + purchase_order) | 7: people, companies, stations, equipment, material, jobs, work_done | none | 0 | job_operation | none | job operation; department; location |
| 0-2 | true | 11 | Order (sales_order + purchase_order) | 7: people, companies, stations, equipment, material, jobs, work_done | none | 0 | time_punch | none | Time punch; Station; Department |
| 0-3 | true | 11 | order (sales_order + purchase_order) | 7: people, companies, stations, equipment, material, jobs, work_done | none | 0 | job_operation | none | job step; work station; scheduled maintenance |
| 0-4 | true | 11 | orders (sales_order + purchase_order) | 8: people, companies, stations, equipment, material, jobs, work_done, decisions | none | 0 | job_operation | none | customers; vendors; stations; job steps |
| 0-5 | true | 4 | Who we deal with (employee + customer + vendor); What we work with (work_center + equipment + material); What has been promised (sales_order + purchase_order + job + job_operation); What happened (time_punch + maintenance) | 0:  | none | 0 | none | none | The shop itself as an agent; Departments |
| S-1 | true | 15 | order (sales_order + purchase_order) | 9: people, companies, stations, equipment, material, jobs, customer_orders, purchases, work_done | none | 0 | job_operation | none | job step; department; customer purchase order; place in the shop |
| S-2 | true | 11 | order (sales_order + purchase_order) | 7: people, companies, stations, equipment, material, jobs, work_done | none | 0 | job_operation | none | customer; vendor; station; department; job operation; routine maintenance; sales order and purchase order; coolant supplier; temporary worker; storage rack |
| S-3 | true | 15 | agent (employee + customer + vendor); commitment (job + sales_order + purchase_order); event (time_punch + maintenance); resource (work_center + equipment + material); order (sales_order + purchase_order) | 7: people, companies, stations, equipment, material, jobs, work_done | none | 0 | job_operation | none | job operation; station (non-machine work center); customer purchase order; department |
| S-4 | true | 11 | work (job + job_operation); order (sales_order + purchase_order) | 6: people, companies, stations, equipment, material, work_done | none | 0 | none | none | customer; vendor; department; supplies; temporary worker; customer purchase order; storage location |
| S-5 | true | 11 | order (sales_order + purchase_order) | 7: people, companies, stations, equipment, material, jobs, work_done | none | 0 | job_operation | none | job operation; customer purchase order; temporary worker; storage place; department |

## Low-count kinds per tree (class / proposal / absent), classes per tree, clue trouble

| tree | classes | temporary worker | storage place | department | customer's own PO | job step | classes resting only on unverifiable clues, or citing an id that does not exist | classes citing no clue |
|---|--:|---|---|---|---|---|---|---|
| before-1 | 14 | absent | absent | absent | absent | absent | none | - |
| before-2 | 9 | absent | absent | absent | absent | proposal | none | - |
| before-3 | 13 | absent | absent | proposal | absent | proposal | none | - |
| 0-1 | 11 | absent | proposal | proposal | absent | proposal | none | - |
| 0-2 | 11 | absent | absent | proposal | absent | absent | none | - |
| 0-3 | 11 | absent | absent | absent | absent | proposal | none | - |
| 0-4 | 11 | absent | absent | absent | absent | proposal | none | - |
| 0-5 | 4 | absent | absent | proposal | absent | absent | none | - |
| S-1 | 15 | absent | proposal | proposal | proposal | proposal | none | decision |
| S-2 | 11 | proposal | proposal | proposal | absent | proposal | problem: c16 unverifiable | decision |
| S-3 | 15 | absent | absent | proposal | proposal | proposal | action: c3 unverifiable | decision |
| S-4 | 11 | proposal | proposal | proposal | proposal | absent | none | decision |
| S-5 | 11 | proposal | proposal | proposal | proposal | proposal | none | decision |

## Classes beyond the outline's lines


## Agreement: classes in three or more passes

- 0 (5 passes): decision / decisions [no table] (4); person / Person / people [employee] (4); company / Company / companies [customer, vendor] (4); machine / Machine / machines [work_center] (4); equipment / Equipment [equipment] (4); material / part / Material / Part / parts [material] (4); work owed / Work / work [job] (4); order / Order / orders [sales_order, purchase_order] (4); work done / Work done / action [time_punch, job_operation] (4); problem / Problem / problems [maintenance] (4)
- before (3 passes): person / Our people / Person [employee] (3); machine / Our equipment / Machine [equipment, work_center] (3); material / part / Our material / Our parts / Material / Part [material] (3)
- S (5 passes): decision [no table] (5); action / work done [time_punch] (5); person [employee] (5); company [customer, vendor] (5); machine [work_center] (5); equipment [equipment] (5); material / part [material] (5); work / job [job, job_operation] (5); order [sales_order, purchase_order] (5); problem [maintenance] (5)
- C (0 passes): none

Survey candidate kinds in three or more of the five surveys:
- (4) "material as raw stock versus finished part" / "raw stock versus finished parts as two kinds of material the shop sorts apart" / "materials sorted into raw stock versus finished parts" / "materials sorted into raw stock and finished parts"
- (4) "the customers' own purchase orders" / "the customer's own purchase-order number" / "the customers' own purchase orders — cited by number, never recorded" / "the customer's own purchase order numbers, held only as text"
- (3) "kinds of machines named in work-center descriptions" / "machining centers vs turning centers as named machine kinds" / "work center descriptions naming machine and station kinds"

## Clues

| type | clues | verified | unverifiable | contradicted (dropped) |
|---|--:|--:|--:|--:|
| category | 32 | 32 | 0 | 0 |
| crosses_systems | 17 | 13 | 4 | 0 |
| referenced_by | 21 | 19 | 2 | 0 |
| vocabulary | 19 | 19 | 0 | 0 |
| named_not_held | 12 | 11 | 1 | 0 |
| lasting | 10 | 10 | 0 | 0 |

Contradicted clues:

## Load

| tree | survey: turns, reads, clues, output (reasoning) tokens, s | structuring: turns, reads, output (reasoning) tokens, s |
|---|---|---|
| 0-1 | - | 5, 19, 29061 (26778), 322 |
| 0-2 | - | 7, 36, 30106 (27426), 253 |
| 0-3 | - | 4, 27, 37232 (35068), 171 |
| 0-4 | - | 4, 27, 24654 (22379), 105 |
| 0-5 | - | 5, 18, 18603 (16751), 178 |
| S-1 | 4, 18, 21, 18124 (12121), 130 | 6, 23, 31593 (28233), 329 |
| S-2 | 5, 18, 17, 21017 (15952), 71 | 3, 15, 52562 (49788), 232 |
| S-3 | 4, 18, 17, 27965 (20827), 216 | 3, 17, 40689 (37224), 167 |
| S-4 | 5, 18, 28, 20189 (12802), 69 | 7, 23, 48662 (45662), 509 |
| S-5 | 5, 18, 28, 22959 (16863), 85 | 3, 5, 23074 (20838), 106 |
