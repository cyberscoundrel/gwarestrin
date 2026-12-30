# Discovery test: phases 1 and 2

## Pass 1

Usable: true. Problems: none. Discovery load: 5 turns, 18 reads (6 listing tables or columns), 26233 tokens in, 12160 out, 45 s.

Classes added:
- employee (under agent; dbo_Employee; populate YES): People on the shop's payroll — machinists, inspectors, shippers — with department, hire date and pay rate. | why: A shop's workforce is small, stable master data; every time punch and job charges labor to one, so employees are worth hoisting.
- trading_partner (under agent; dbo_Customer, dbo_Vendor; populate YES): Companies the shop trades with: customers it sells machined parts to and vendors it buys stock, tooling and services from. | why: The customer and vendor rosters are small, slowly changing master data that every order, job and part number references.
- work_center (under resource; dbo_Work_Center; populate YES): Stations on the shop floor that production routes through — CNC mills and lathes, saw, deburr, inspection benches, shipping dock — grouped by department. | why: A shop floor has a handful of stations; naturally finite, and every operation, punch and maintenance ticket names one.
- equipment (under resource; dbo_Equipment; populate YES): Individual pieces of shop equipment and tooling — forklifts, the band-saw blade, the pin gage set — each optionally stationed in a work center. | why: Discrete assets a shop owns a few of; naturally finite, and maintenance tickets target them.
- inventory_item (under resource; no source; populate no): Anything the shop stocks or catalogues that jobs consume or produce; abstract parent for raw stock and finished part numbers, which dbo_Material splits by Type. | why: Abstract parent — members are exactly the raw materials and finished parts below, so it has no instances of its own.
- raw_material (under inventory_item; dbo_Material; populate YES): Raw stock the shop buys and keeps in racks — 4140 and aluminum bar, titanium bar — that jobs consume. | why: Stock types are a small catalog — a few grades and sizes — not one row per purchase; the same table's finished rows belong to finished_part.
- finished_part (under inventory_item; dbo_Material; populate YES): Part numbers the shop makes and sells — each tied to a customer with a unit price; what jobs produce and sales orders buy. | why: The part-number catalog is small master data; it grows only when the shop takes on a new part, not with every transaction.
- order (under commitment; no source; populate no): A commercial order for goods between the shop and a trading partner; abstract parent of sales and purchase orders. | why: Abstract parent — members are exactly the sales and purchase orders below.
- sales_order (under order; dbo_Sales_Order; populate no): Orders customers place with the shop, each carrying the customer's own PO number and an order date. | why: Grows with every customer order — one row per transaction.
- purchase_order (under order; dbo_Purchase_Order; populate no): Orders the shop places with vendors for stock, tooling and services. | why: Grows with every buying event.
- production_job (under commitment; dbo_Job; populate no): The shop's internal job to make a quantity of one part for a customer by a promised date, flowing from a sales order line. | why: One per sales-order line — grows with every sale.
- job_operation (under commitment; dbo_Job_Operation; populate no): A single routing step of a production job — estimated hours of work at one work center, sequenced and statused. | why: Several steps per job — grows with every job opened.
- maintenance_ticket (under commitment; dbo_Maintenance; populate no): A ticket to service or repair a work center or a piece of equipment, from spindle warm-up complaints to annual forklift inspections. | why: Accumulates over time as problems arise and inspections come due.
- time_punch (under action; dbo_Time_Punch; populate no): An employee's clock-in/out pair — an act of working a period at a work center, usually charged to a job. | why: A few per employee per day — unbounded transaction data.

Hand coverage:
- agent: given
- commitment: given
- event: given
- resource: given
- decision: given
- action: given
- Organization: trading_partner (by its table)
- Customer: trading_partner (by its table)
- Vendor: trading_partner (by its table)
- Employee: employee (by name)
- Job: production_job (by name)
- Job Operation: job_operation (by name)
- Sales Order: sales_order (by name)
- Purchase Order: purchase_order (by name)
- Maintenance Issue: maintenance_ticket (by name)
- Time Punch: time_punch (by name)
- Equipment: equipment (by name)
- Material: raw_material (by name)
- Work Center: work_center (by name)

Added classes with no hand counterpart: inventory_item (under resource; no source): Anything the shop stocks or catalogues that jobs consume or produce; abstract parent for raw stock and finished part numbers, which dbo_Material splits by Type.; finished_part (under inventory_item; dbo_Material): Part numbers the shop makes and sells — each tied to a customer with a unit price; what jobs produce and sales orders buy.; order (under commitment; no source): A commercial order for goods between the shop and a trading partner; abstract parent of sales and purchase orders.

Tables given no class (answer): none
Tables no class's sources include: none

Table-shaped, test a: employee (employee, hire date, pay rate, department); work_center (work center, department); equipment (equipment, work center); inventory_item (material, dbo); raw_material (material); finished_part (customer, unit price); sales_order (sales order, customer, order date); purchase_order (purchase order); production_job (job, customer, sales order, promised date); job_operation (job, job operation, work center); maintenance_ticket (maintenance, work center, equipment); time_punch (time punch, work center, employee, job)
Table-shaped, test b (by hand): none

Populate marks by table:
- dbo_Customer: yes (reported) (trading_partner yes)
- dbo_Vendor: yes (reported) (trading_partner yes)
- dbo_Work_Center: right (yes) (work_center yes)
- dbo_Employee: right (yes) (employee yes)
- dbo_Equipment: right (yes) (equipment yes)
- dbo_Material: yes (reported) (raw_material yes, finished_part yes)
- dbo_Sales_Order: right (no) (sales_order no)
- dbo_Job: right (no) (production_job no)
- dbo_Job_Operation: right (no) (job_operation no)
- dbo_Time_Punch: right (no) (time_punch no)
- dbo_Purchase_Order: right (no) (purchase_order no)
- dbo_Maintenance: right (no) (maintenance_ticket no)

Exploration:

| class | tables | rows | instances | missing | invented | outside its tables | doubled | wrong key | notes | notes flagged by code | relationships | turns | calls | tokens in / out | s |
|---|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|---|--:|
| employee | dbo_Employee | 9 | 9 | 0 | 0 | 0 | 0 | 0 | 9 | 2 | 0 | 4 | 19 | 9142 / 19380 | 77 |
| trading_partner | dbo_Customer, dbo_Vendor | 15 | 15 | 0 | 0 | 0 | 0 | 0 | 15 | 0 | 0 | 5 | 33 | 13051 / 1389 | 5 |
| work_center | dbo_Work_Center | 10 | 10 | 0 | 0 | 0 | 0 | 0 | 10 | 2 | 0 | 5 | 22 | 10752 / 888 | 5 |
| equipment | dbo_Equipment | 4 | 4 | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 | 5 | 10 | 9149 / 1180 | 11 |
| raw_material | dbo_Material | 9 | 3 | 6 | 0 | 0 | 0 | 0 | 3 | 0 | 0 | 5 | 8 | 8880 / 497 | 4 |
| finished_part | dbo_Material | 9 | 6 | 3 | 0 | 0 | 0 | 0 | 6 | 4 | 0 | 5 | 14 | 10085 / 965 | 5 |

- employee note flagged: Diep Nguyen: NGUD | Diep Nguyen (Employee id NGDT) is an inactive regular employee in the Machining department, hired 2014-05-12, pay rate 22; distinct from the active Diep Nguyen NGUD.
- employee note flagged: Diep Nguyen: NGDT | Diep Nguyen (Employee id NGUD) is an active regular employee in the Machining department, hired 2026-08-03; the row shows no pay rate; distinct from the inactive Diep Nguyen NGDT.
- work_center note flagged: CNC 3: 1, 2 | CNC 3 is a horizontal machining center in the Machining department, status Up with no status note; distinguishes it from the vertical machining centers CNC 1 and CNC 2.
- work_center note flagged: INSPECT-2: FINAL | INSPECT-2 is the in-process inspection gage bench in the Quality department, status Up with no status note; distinguishes it from the final inspection station FINAL INSP.
- raw_material missing material:bl-blank-100
- raw_material missing material:coh-skt-220
- raw_material missing material:aet-brg-hsg
- raw_material missing material:epp-d98-1-a
- raw_material missing material:epp-d98-2-b
- raw_material missing material:toro-shaft-7
- finished_part missing material:4140-bar-1.25
- finished_part missing material:al-6061-bar-2
- finished_part missing material:ti-bar-1
- finished_part note flagged: COH-SKT-220: 1840 | Finished part COH-SKT-220, a socket body made for customer COHU-CA at a unit price of 18.40. No rack location on file.
- finished_part note flagged: EPP-D98-1-A: EPP-D98-2-B | Finished part EPP-D98-1-A, the COPPERHEAD SOCKET BASE made for customer EXATRON at a unit price of 12.75. It carries no rack location; the Copperhead floater EPP-D98-2-B is its companion part in the s
- finished_part note flagged: EPP-D98-2-B: 1420, EPP-D98-1-A | Finished part EPP-D98-2-B, the COPPERHEAD SOCKET FLOATER made for customer EXATRON at a unit price of 14.20. It has no rack location and shares the Copperhead socket line with EPP-D98-1-A.
- finished_part note flagged: TORO-SHAFT-7: 960 | Finished part TORO-SHAFT-7, a drive shaft made for customer TORO at a unit price of 9.60. No rack location is recorded for it.

## Pass 2

Usable: true. Problems: none. Discovery load: 6 turns, 22 reads (9 listing tables or columns), 34250 tokens in, 18128 out, 68 s.

Classes added:
- employee (under agent; dbo_Employee; populate YES): The shop's employees, one node per person working at the shop, regardless of how many pay records the payroll carries. | why: Employees are naturally finite — a small roster — and every one of them has come in through the building door, so it is useful to hoist each person into the graph rather than payroll row after payroll row.
- customer (under agent; dbo_Customer, dbo_Sales_Order; populate YES): One node per company or person the shop sells to, merging their customer record and their sales orders into a single commercial identity. | why: Naturally finite — a handful of trading partners — and useful to hoist so every order and job in the graph has a counterparty to attach to.
- vendor (under agent; dbo_Vendor, dbo_Purchase_Order; populate YES): One node per company or person the shop buys from, whatever they supply — raw stock, coolant, machine service, or temporary staff. | why: Naturally finite — the shop buys from only a handful of vendors — and useful to hoist so purchases and maintenance commitments have a counterparty to attach to.
- work_center (under resource; dbo_Work_Center, dbo_Job_Operation; populate YES): One node per station the shop keeps as a stage its jobs can run through, counting the skill a shop has for doing its work — 'In-process inspection, gage bench' — as much as the machine or bench that does it. | why: Naturally finite — a shop of this size has a couple dozen stations — and useful to hoist so jobs and equipment have something stable to refer to.
- machine (under work_center; dbo_Equipment, dbo_Work_Center; populate YES): Machines and other equipment that run the work — forklifts, saws, gage sets, machining centers. | why: Naturally finite — a small shop has only a handful — and useful to hoist so each one is a stable reference for the machines themselves, the jobs that run on them, and the maintenance tickets they need.
- raw_material (under resource; dbo_Material, dbo_Purchase_Order; populate YES): Raw bar stock and other bulk material waiting to be cut, per the material records whose Type is Raw. | why: Naturally finite — a small catalogue — and useful to hoist so purchase orders and jobs that consume it have something to point at.
- finished_part (under resource; dbo_Material, dbo_Job; populate YES): Finished parts produced by the shop's jobs and held under a customer's name, per the material records whose Type is Finished. | why: Naturally finite — a small catalogue — and useful to hoist so sales orders, jobs, and shipments have something to point at.
- production_job (under commitment; dbo_Job, dbo_Time_Punch; populate YES): One production job the shop takes on per job record, converting raw material into finished part against a promised date for a customer. | why: Each is a real obligation with a customer, a quantity, and a promised date, and each breaks into its own operation record — the right level of detail for the graph, unlike the clock-punch records that note them.
- maintenance_work (under commitment; dbo_Maintenance; populate YES): The shop's promise to service the machines and equipment it owns — repair, service, or inspect — per the maintenance table's records. | why: Naturally finite — only a couple open at a time — and useful to hoist each one as a real obligation with a machine to service and a status to track.
- material_receipt (under commitment; dbo_Purchase_Order; populate YES): The vendor's promise to deliver the material the shop buys — raw stock or equipment — per the purchase order records. | why: Each is a real obligation with a vendor, a price, and a status, and there are few enough at a time to be useful in the graph.

Hand coverage:
- agent: given
- commitment: given
- event: given
- resource: given
- decision: given
- action: given
- Organization: NOT COVERED
- Customer: customer (by name)
- Vendor: vendor (by name)
- Employee: employee (by name)
- Job: production_job (by name)
- Job Operation: work_center (by its table)
- Sales Order: customer (by its table)
- Purchase Order: vendor, raw_material, material_receipt (by its table)
- Maintenance Issue: maintenance_work (by its table)
- Time Punch: production_job (by its table)
- Equipment: machine (by its table)
- Material: raw_material (by name)
- Work Center: work_center, machine (by name)

Added classes with no hand counterpart: finished_part (under resource; dbo_Material, dbo_Job): Finished parts produced by the shop's jobs and held under a customer's name, per the material records whose Type is Finished.

Tables given no class (answer): dbo_Job_Operation: The ERP's bookkeeping of stage numbers, statuses, and estimated hours for a job — no independent class is called for, only the parent production_job class it belongs to.; dbo_Sales_Order: Backs the production_job class alongside dbo_Job — the same commitment read from the selling side — rather than a class of its own.
Tables no class's sources include: none

Table-shaped, test a: employee (employee, records); customer (customer, record); vendor (vendor); work_center (work center); machine (equipment); raw_material (material, records); finished_part (customer, material, records); production_job (job, customer, material, promised date, record); maintenance_work (maintenance, equipment, records, table); material_receipt (material, vendor, equipment, purchase order, records)
Table-shaped, test b (by hand): raw_material: 'per the material records whose Type is Raw': defined by the records; finished_part: 'per the material records whose Type is Finished'; maintenance_work: 'per the maintenance table's records'; material_receipt: 'per the purchase order records'; production_job: 'one production job the shop takes on per job record'

Populate marks by table:
- dbo_Customer: yes (reported) (customer yes)
- dbo_Vendor: yes (reported) (vendor yes)
- dbo_Work_Center: right (yes) (work_center yes, machine yes)
- dbo_Employee: right (yes) (employee yes)
- dbo_Equipment: right (yes) (machine yes)
- dbo_Material: yes (reported) (raw_material yes, finished_part yes)
- dbo_Sales_Order: WRONG (yes) (customer yes)
- dbo_Job: WRONG (yes) (finished_part yes, production_job yes)
- dbo_Job_Operation: WRONG (yes) (work_center yes)
- dbo_Time_Punch: WRONG (yes) (production_job yes)
- dbo_Purchase_Order: WRONG (yes) (vendor yes, raw_material yes, material_receipt yes)
- dbo_Maintenance: WRONG (yes) (maintenance_work yes)

Exploration:

| class | tables | rows | instances | missing | invented | outside its tables | doubled | wrong key | notes | notes flagged by code | relationships | turns | calls | tokens in / out | s |
|---|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|---|--:|
| employee | dbo_Employee | 9 | 1 | 8 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 5 | 4 | 7868 / 498 | 3 |
| customer | dbo_Customer, dbo_Sales_Order | 13 | 7 | 6 | 0 | 0 | 0 | 0 | 7 | 5 | 0 | 5 | 17 | 11649 / 1210 | 16 |
| vendor | dbo_Vendor, dbo_Purchase_Order | 10 | 8 | 2 | 0 | 0 | 0 | 0 | 8 | 6 | 1 | 7 | 21 | 16625 / 1320 | 7 |
| work_center | dbo_Work_Center, dbo_Job_Operation | 25 | 10 | 15 | 0 | 0 | 0 | 0 | 10 | 9 | 0 | 6 | 25 | 18900 / 2889 | 12 |
| machine | dbo_Equipment, dbo_Work_Center | 14 | 4 | 10 | 0 | 0 | 0 | 0 | 4 | 0 | 0 | 5 | 18 | 12040 / 2724 | 12 |
| raw_material | dbo_Material, dbo_Purchase_Order | 11 | 2 | 9 | 0 | 0 | 0 | 0 | 2 | 1 | 0 | 5 | 8 | 12347 / 804 | 5 |
| finished_part | dbo_Material, dbo_Job | 17 | 6 | 11 | 0 | 0 | 0 | 0 | 6 | 3 | 1 | 10 | 24 | 33038 / 2006 | 11 |
| production_job | dbo_Job, dbo_Time_Punch | 13 | 8 | 5 | 0 | 0 | 0 | 0 | 8 | 7 | 3 | 6 | 23 | 21187 / 4683 | 17 |
| maintenance_work | dbo_Maintenance | 2 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 5 | 4 | 8014 / 244 | 4 |
| material_receipt | dbo_Purchase_Order | 2 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 4 | 4 | 6337 / 193 | 3 |

- employee missing employee:alexr
- employee missing employee:fraj
- employee missing employee:karlm
- employee missing employee:lowb
- employee missing employee:lucasp
- employee missing employee:ngud
- employee missing employee:reyt
- employee missing employee:vegm
- customer missing sales_order:51007
- customer missing sales_order:51012
- customer missing sales_order:51019
- customer missing sales_order:51031
- customer missing sales_order:51036
- customer missing sales_order:51040
- customer note flagged: Brightline Medical: 51036, PO, BLM-4410, 2026-11-04 | Brightline Medical is an active customer in Plymouth, MN on Net 45 terms with a $120,000 credit limit. It has one open sales order, 51036 (customer PO BLM-4410, dated 2026-11-04).
- customer note flagged: BSE: 51019, PO, B-22817, 2026-10-23 | BSE is an active customer in Eagan, MN on Net 30 terms with a $25,000 credit limit. It has one open sales order, 51019 (customer PO B-22817, dated 2026-10-23).
- customer note flagged: Cohu: 51040, CQ-1188, 2026-11-05 | Cohu (account COHU-CA) is an active customer in Poway, CA on Net 30 terms with a $60,000 credit limit. It has one open sales order, 51040 (customer PO CQ-1188, dated 2026-11-05).
- customer note flagged: Exatron: 51012, PO, 78912, 2026-10-20, 51031, 79140, 2026-11-02 | Exatron is an active customer in San Jose, CA on Net 30 terms with a $150,000 credit limit. It has two open sales orders: 51012 (customer PO 78912, dated 2026-10-20) and 51031 (customer PO 79140, date
- customer note flagged: Toro: 51007, PO, 4471, 2026-10-12 | Toro is an active customer in Bloomington, MN on Net 30 terms with a $50,000 credit limit. It has one open sales order, 51007 (customer PO 4471, dated 2026-10-12).
- vendor missing purchase_order:1
- vendor missing purchase_order:2
- vendor note flagged: Blaser: Hangsterfers, Master, Fluid | Vendor BLASER (Blaser) is an active supplier of coolant on Net 30 terms. Distinguished from other active coolant vendors Hangsterfer's and Master Fluid.
- vendor note flagged: Hangsterfer's: Blaser, Master, Fluid | Vendor HANGSTER (Hangsterfer's) is an active supplier of coolant on Net 30 terms, alongside other coolant vendors Blaser and Master Fluid.
- vendor note flagged: HILL: 1, INSPECT-2, 2026-10-28, $612 | Vendor HILL is an active supplier of gages and pins on Net 30 terms; it is the vendor of purchase order 1, a pin gage set replacement for INSPECT-2, received 2026-10-28 for $612.
- vendor note flagged: Master Fluid: Blaser, Hangsterfers | Vendor MASTERFL (Master Fluid) is an active supplier of coolant on Net 30 terms, alongside other coolant vendors Blaser and Hangsterfer's.
- vendor note flagged: Metal Supply Co: 2, Brightline, 2026-11-05, $8800 | Vendor METALSUP (Metal Supply Co) is an active supplier of bar stock — 4140, titanium, and aluminum — on Net 30 terms; it is the vendor of open purchase order 2 for titanium bar for Brightline blanks,
- vendor note flagged: Staffmark: 30 | Vendor STAFFMRK (Staffmark) is an active supplier of temporary staff on Net 15 terms — a labor-supply vendor, and the only vendor not on Net 30 terms.
- work_center missing job_operation:1
- work_center missing job_operation:2
- work_center missing job_operation:3
- work_center missing job_operation:4
- work_center missing job_operation:5
- work_center missing job_operation:6
- work_center missing job_operation:7
- work_center missing job_operation:8
- work_center missing job_operation:9
- work_center missing job_operation:10
- work_center missing job_operation:11
- work_center missing job_operation:12
- work_center missing job_operation:13
- work_center missing job_operation:14
- work_center missing job_operation:15
- work_center note flagged: CNC 1: 10, 3260372 | Work center "CNC 1": a vertical machining center in the Machining department; status Up. Runs operations such as sequence 10 of job 3260372.
- work_center note flagged: CNC 2: 1 | Work center "CNC 2": a vertical machining center in the Machining department; status Up. Distinguished from CNC 1 only by its id, as both share the same description.
- work_center note flagged: CNC 3: 20, 3260455 | Work center "CNC 3": a horizontal machining center in the Machining department; status Up. Scheduled for sequence 20 of job 3260455.
- work_center note flagged: CNC 4: 20, 4471 | Work center "CNC 4": a turning center in the Machining department; status Up. Currently has the active sequence 20 operation of job 4471.
- work_center note flagged: CNC 5: 3260356, 3260357, 3260410 | Work center "CNC 5": a turning center with bar feeder in the Machining department; status Up. Has operations on jobs 3260356, 3260357, and 3260410.
- work_center note flagged: DEBURR: 20, 3260372 | Work center "DEBURR": a deburr bench in the Finishing department; status Up. Holds the open sequence 20 operation of job 3260372.
- work_center note flagged: FINAL INSP: 4471, 3260356, 3260357 | Work center "FINAL INSP": final inspection station in the Quality department; status Up. Carries open or active final operations on jobs 4471, 3260356, and 3260357.
- work_center note flagged: INSPECT-2: 3260356, 3260357, 3260410 | Work center "INSPECT-2": in-process inspection, gage bench, in the Quality department; status Up. Distinct from "FINAL INSP"; used for in-process inspection steps on jobs 3260356, 3260357, and 3260410
- work_center note flagged: SAW: 4471, 3260455 | Work center "SAW": a Hyd-Mech band saw in the Material department; status Up. Holds operations on jobs 4471 and 3260455.
- machine missing work_center:cnc 1
- machine missing work_center:cnc 2
- machine missing work_center:cnc 3
- machine missing work_center:cnc 4
- machine missing work_center:cnc 5
- machine missing work_center:deburr
- machine missing work_center:final insp
- machine missing work_center:inspect-2
- machine missing work_center:saw
- machine missing work_center:shipping
- raw_material missing material:al-6061-bar-2
- raw_material missing material:bl-blank-100
- raw_material missing material:coh-skt-220
- raw_material missing material:aet-brg-hsg
- raw_material missing material:epp-d98-1-a
- raw_material missing material:epp-d98-2-b
- raw_material missing material:ti-bar-1
- raw_material missing material:toro-shaft-7
- raw_material missing purchase_order:1
- raw_material note flagged: 4140-BAR-1.25: Type | Raw material record 4140-BAR-1.25: 4140 bar 1.25 in, Type Raw, stored at Rack A. No customer or unit price is listed.
- finished_part missing material:4140-bar-1.25
- finished_part missing material:al-6061-bar-2
- finished_part missing material:ti-bar-1
- finished_part missing job:4471
- finished_part missing job:3260356
- finished_part missing job:3260357
- finished_part missing job:3260372
- finished_part missing job:3260390
- finished_part missing job:3260401
- finished_part missing job:3260410
- finished_part missing job:3260455
- finished_part note flagged: COH-SKT-220: 1840 | COH-SKT-220 is a finished part (Type Finished): a socket body sold to customer COHU-CA at a unit price of 18.40, with no stock location set.
- finished_part note flagged: EPP-D98-2-B: 1420 | EPP-D98-2-B is a finished part (Type Finished): a Copperhead socket floater sold to customer EXATRON at a unit price of 14.20, with no stock location set.
- finished_part note flagged: TORO-SHAFT-7: 960 | TORO-SHAFT-7 is a finished part (Type Finished): a drive shaft sold to customer TORO at a unit price of 9.60, with no stock location set.
- production_job missing time_punch:1
- production_job missing time_punch:2
- production_job missing time_punch:3
- production_job missing time_punch:4
- production_job missing time_punch:5
- production_job note flagged: Job 4471: $960 | Job 4471 for TORO on sales order 51007: part TORO-SHAFT-7, 300 ordered, none shipped, unit price $9.60. Active with promised date 2026-11-24, priority 5, no certs required.
- production_job note flagged: Job 3260357: $1420 | Job 3260357 for EXATRON on sales order 51012: part EPP-D98-2-B, 600 ordered, none shipped, unit price $14.20. Active with promised date 2026-12-04, priority 3, no certs required.
- production_job note flagged: Job 3260372: $3200 | Job 3260372 for BSE on sales order 51019: part AET-BRG-HSG, 120 ordered, none shipped, unit price $32.00. Active with promised date 2026-11-20, priority 4, no certs required.
- production_job note flagged: Job 3260390: $3200 | Job 3260390 for AETRIUM with no sales order: part AET-BRG-HSG, 200 ordered and all 200 shipped, unit price $32.00. Complete; promised date was 2026-10-30, priority 5, no certs required.
- production_job note flagged: Job 3260401: $1840 | Job 3260401 for COHU-CA on sales order 51040: part COH-SKT-220, 1000 ordered, none shipped, unit price $18.40. Active with promised date 2026-12-15, priority 5, and certs are required.
- production_job note flagged: Job 3260410: $1420 | Job 3260410 for EXATRON on sales order 51031: part EPP-D98-2-B, 500 ordered, none shipped, unit price $14.20. Active with promised date 2026-12-05, priority 4, no certs required.
- production_job note flagged: Job 3260455: $4100 | Job 3260455 for BRIGHTLINE on sales order 51036: part BL-BLANK-100, 2000 ordered, none shipped, unit price $41.00. Active with promised date 2027-02-26, priority 5, and certs are required.
- maintenance_work missing maintenance:2
- material_receipt missing purchase_order:2

## Pass 3

Usable: true. Problems: none. Discovery load: 4 turns, 18 reads (6 listing tables or columns), 19193 tokens in, 9172 out, 40 s.

Classes added:
- employee (under agent; dbo_Employee; populate YES): a person on the shop's payroll | why: The roster of workers is naturally finite and every punch, job, and ticket references one, so hoisting them unclutters the graph.
- trading_company (under agent; dbo_Customer, dbo_Vendor; populate no): a company the shop buys from or sells to | why: No instances at this depth: its members are hoisted through its subclasses customer and vendor.
- customer (under trading_company; dbo_Customer; populate YES): a company the shop sells parts to | why: A small shop's customer list is naturally finite (a bounded set of companies) and is referenced by orders, jobs, and parts.
- vendor (under trading_company; dbo_Vendor; populate YES): a supplier company the shop buys material, tooling, or services from | why: The supplier list is naturally finite and each purchase order points at one.
- work_center (under resource; dbo_Work_Center; populate YES): a machine or station on the shop floor that operations run through | why: A machine shop's floor has a naturally finite set of stations; operations, time punches, equipment, and maintenance all point at them.
- equipment (under resource; dbo_Equipment; populate YES): a piece of plant equipment such as a forklift, gage set, or tooling | why: The fleet of lifts, gages, and tooling is naturally finite and is the target of maintenance tickets.
- raw_material (under resource; dbo_Material; populate no): stock material the shop buys and consumes (bar stock, blades) | why: Stock items grow with every purchase and new job, not a naturally finite set.
- part (under resource; dbo_Material; populate no): a part number of a finished item the shop makes and sells to a customer | why: The part catalog grows with every new customer order; only work centers, equipment, people, and trading partners are worth hoisting.
- order (under commitment; dbo_Sales_Order, dbo_Purchase_Order; populate no): a commercial commitment between the shop and another company to buy or sell goods | why: No instances at this depth: its members are hoisted through its subclasses customer_order and vendor_order.
- customer_order (under order; dbo_Sales_Order; populate no): a sales order a customer placed with the shop, referencing the customer's PO | why: Orders grow with every transaction.
- vendor_order (under order; dbo_Purchase_Order; populate no): a purchase order the shop placed with a vendor | why: Orders grow with every transaction.
- production_job (under commitment; dbo_Job; populate no): the shop's obligation to produce a quantity of a part by a promised date | why: Jobs are raised for every order line and grow without bound.
- task (under commitment; dbo_Job_Operation, dbo_Maintenance; populate no): a unit of work someone or some station must perform | why: No instances at this depth: its members are hoisted through its subclasses job_operation and maintenance_ticket.
- job_operation (under task; dbo_Job_Operation; populate no): one sequenced step of a production job at a work center | why: Operations are generated for every job's routing and grow without bound.
- maintenance_ticket (under task; dbo_Maintenance; populate no): a need to service a work center or piece of equipment | why: Tickets accrue with every breakdown and inspection; only the machines they target are hoisted.
- time_punch (under action; dbo_Time_Punch; populate no): an employee's clocked work session at a work center, from punch-in to punch-out | why: Punches occur many times per day per worker; they are events to record, not kinds to hoist.

Hand coverage:
- agent: given
- commitment: given
- event: given
- resource: given
- decision: given
- action: given
- Organization: trading_company (by its table)
- Customer: customer (by name)
- Vendor: vendor (by name)
- Employee: employee (by name)
- Job: production_job (by name)
- Job Operation: job_operation (by name)
- Sales Order: customer_order (by name)
- Purchase Order: vendor_order (by name)
- Maintenance Issue: maintenance_ticket (by name)
- Time Punch: time_punch (by name)
- Equipment: equipment (by name)
- Material: raw_material, part (by name)
- Work Center: work_center (by name)

Added classes with no hand counterpart: order (under commitment; dbo_Sales_Order, dbo_Purchase_Order): a commercial commitment between the shop and another company to buy or sell goods; task (under commitment; dbo_Job_Operation, dbo_Maintenance): a unit of work someone or some station must perform

Tables given no class (answer): none
Tables no class's sources include: none

Table-shaped, test a: employee (employee); customer (customer); vendor (vendor, material); work_center (work center); equipment (equipment); raw_material (material); part (customer, part number); customer_order (customer, sales order); vendor_order (vendor, purchase order); production_job (job, promised date); job_operation (job, job operation, work center); maintenance_ticket (maintenance, work center, equipment); time_punch (time punch, work center, employee, punch in, punch out)
Table-shaped, test b (by hand): none

Populate marks by table:
- dbo_Customer: yes (reported) (trading_company no, customer yes)
- dbo_Vendor: yes (reported) (trading_company no, vendor yes)
- dbo_Work_Center: right (yes) (work_center yes)
- dbo_Employee: right (yes) (employee yes)
- dbo_Equipment: right (yes) (equipment yes)
- dbo_Material: no (reported) (raw_material no, part no)
- dbo_Sales_Order: right (no) (order no, customer_order no)
- dbo_Job: right (no) (production_job no)
- dbo_Job_Operation: right (no) (task no, job_operation no)
- dbo_Time_Punch: right (no) (time_punch no)
- dbo_Purchase_Order: right (no) (order no, vendor_order no)
- dbo_Maintenance: right (no) (task no, maintenance_ticket no)

Exploration:

| class | tables | rows | instances | missing | invented | outside its tables | doubled | wrong key | notes | notes flagged by code | relationships | turns | calls | tokens in / out | s |
|---|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|---|--:|
| employee | dbo_Employee | 9 | 9 | 0 | 0 | 0 | 0 | 0 | 9 | 3 | 0 | 5 | 20 | 10779 / 1428 | 9 |
| customer | dbo_Customer | 7 | 7 | 0 | 0 | 0 | 0 | 0 | 7 | 0 | 0 | 5 | 16 | 9807 / 732 | 4 |
| vendor | dbo_Vendor | 8 | 8 | 0 | 0 | 0 | 0 | 0 | 8 | 0 | 0 | 5 | 18 | 9872 / 837 | 5 |
| work_center | dbo_Work_Center | 10 | 10 | 0 | 0 | 0 | 0 | 0 | 10 | 0 | 0 | 6 | 23 | 13066 / 1058 | 9 |
| equipment | dbo_Equipment | 4 | 4 | 0 | 0 | 0 | 0 | 0 | 4 | 4 | 0 | 5 | 10 | 9120 / 844 | 6 |

- employee note flagged: Brian Lowe: 2350 | Brian Lowe (code LOWB), active regular employee in the Shipping department, hired 2020-06-01 at a pay rate of 23.50.
- employee note flagged: Diep Nguyen: NGUD | Diep Nguyen under code NGDT: inactive regular employment record in the Machining department, hired 2014-05-12 at a pay rate of 22; distinct from this person's other code NGUD.
- employee note flagged: Diep Nguyen: NGDT | Diep Nguyen under code NGUD: active regular employment record in the Machining department, hired 2026-08-03 with no pay rate listed; distinct from this person's other code NGDT.
- equipment note flagged: FL-HYSTER: Work_Center | Equipment row FL-HYSTER: a Hyster forklift kept in the Warehouse, status "In service"; its Work_Center field is empty, so it is not tied to any specific work center.
- equipment note flagged: FL-TOYOTA: Work_Center | Equipment row FL-TOYOTA: a Toyota forklift kept at the Dock, status "In service"; its row lists Work_Center SHIPPING, so it serves the Shipping work center.
- equipment note flagged: GAGE-PIN-OLD: Work_Center | Equipment row GAGE-PIN-OLD: a pin gage set located at INSPECT-2, status "In service"; its Work_Center field points to INSPECT-2, the inspection work center it serves.
- equipment note flagged: SAW-BLADE: Work_Center | Equipment row SAW-BLADE: band saw blade stock kept at the Saw, status "In service"; its Work_Center field points to SAW, the saw work center it serves.

## Populate marks across the passes

| table | key | pass 1 | pass 2 | pass 3 |
|---|---|---|---|---|
| dbo_Customer | reported | yes (reported) | yes (reported) | yes (reported) |
| dbo_Vendor | reported | yes (reported) | yes (reported) | yes (reported) |
| dbo_Work_Center | should be yes | right (yes) | right (yes) | right (yes) |
| dbo_Employee | should be yes | right (yes) | right (yes) | right (yes) |
| dbo_Equipment | should be yes | right (yes) | right (yes) | right (yes) |
| dbo_Material | reported | yes (reported) | yes (reported) | no (reported) |
| dbo_Sales_Order | must be no | right (no) | WRONG (yes) | right (no) |
| dbo_Job | must be no | right (no) | WRONG (yes) | right (no) |
| dbo_Job_Operation | must be no | right (no) | WRONG (yes) | right (no) |
| dbo_Time_Punch | must be no | right (no) | WRONG (yes) | right (no) |
| dbo_Purchase_Order | must be no | right (no) | WRONG (yes) | right (no) |
| dbo_Maintenance | must be no | right (no) | WRONG (yes) | right (no) |
