# Discovery test 3: discovery and exploration, per outline

# Outline full

## full, pass 1

Retried: no. Usable: true. Outline lines with no class: none. Populate marks stated against the outline, mismatches: none. Problems: none. Discovery load: 8 turns, 32 reads (9 listing tables or columns), 57743 tokens in, 25932 out, 120 s.

Classes:
- Our people [people] under agent; dbo_Employee; populate YES: Everyone who works here now, including temps an agency places with us; the roster read filters out the one inactive duplicate record of a re-hired person.
- Companies we deal with [companies] under agent; dbo_Customer, dbo_Vendor; populate YES: Companies the shop deals with, held in two disjoint tables — customers in dbo_Customer and vendors in dbo_Vendor; together the two reads list every member.
- Customers [companies] under Companies we deal with; dbo_Customer; populate YES: The companies the shop makes parts for — every dbo_Customer row is one.
- Vendors [companies] under Companies we deal with; dbo_Vendor; populate YES: Companies the shop buys from — material, tooling, coolant, services and temp staff; every dbo_Vendor row is one.
- Stations [stations] under resource; dbo_Work_Center; populate YES: The machines and benches work moves through — the five CNC cells, the saw, the deburr bench, the two inspection benches and the shipping dock; every dbo_Work_Center row is one.
- Shop equipment [equipment] under resource; dbo_Equipment; populate YES: Things the shop owns and looks after that are not stations — two forklifts, a pin gage set and band saw blade stock; every dbo_Equipment row is one.
- Material and parts [material] under resource; dbo_Material; populate YES: The stock the shop buys and the parts it makes for customers, held together in one table — every dbo_Material row is one.
- Stock we buy [material] under Material and parts; dbo_Material; populate YES: Raw stock the shop buys — the dbo_Material rows typed Raw.
- Parts [material] under Material and parts; dbo_Material; populate YES: Parts the shop makes for customers — the dbo_Material rows typed Finished, each tied to a customer.
- Jobs [jobs] under commitment; dbo_Job; populate no: Runs of a part for a customer, with a quantity and a promised date; every dbo_Job row is one.
- Customer orders [customer_orders] under commitment; dbo_Sales_Order; populate no: What customers have ordered from the shop, with their PO references; every dbo_Sales_Order row is one.
- Purchases [purchases] under commitment; dbo_Purchase_Order; populate no: What the shop has ordered from vendors — here a gage set and titanium bar; every dbo_Purchase_Order row is one.
- Maintenance work [maintenance] under commitment; dbo_Maintenance; populate no: Repairs or service owed on a station or a piece of equipment — here the CNC 2 warm-up problem and the forklift's annual inspection; every dbo_Maintenance row is one.
- Work done [work_done] under event; dbo_Job_Operation, dbo_Time_Punch; populate no: The work that was done, held in two disjoint tables — job steps in dbo_Job_Operation and clock punches in dbo_Time_Punch; together the two reads list every member.
- Job steps [work_done] under Work done; dbo_Job_Operation; populate no: The steps of a job as they are run — each at a work center, in sequence; every dbo_Job_Operation row is one.
- Time worked [work_done] under Work done; dbo_Time_Punch; populate no: Time worked, as clock punches in and out — on a job or as overhead; every dbo_Time_Punch row is one.
- Problems [problems] under event; no source; populate no: Quality problems on jobs or parts, machine trouble, safety incidents and injuries — everything people write about that went wrong.
- Decisions [decisions] under decision; no source; populate no: Choices the shop makes about pricing, staffing and scheduling, as written by people.

Mapping against the key, per outline line:
- Our people: Our people; dbo_Employee (key dbo_Employee): right
- Companies we deal with: Companies we deal with, Customers, Vendors; dbo_Customer, dbo_Vendor (key dbo_Customer, dbo_Vendor): right
- Stations: Stations; dbo_Work_Center (key dbo_Work_Center): right
- Shop equipment: Shop equipment; dbo_Equipment (key dbo_Equipment): right
- Material and parts: Material and parts, Stock we buy, Parts; dbo_Material (key dbo_Material): right
- Jobs: Jobs; dbo_Job (key dbo_Job): right
- Customer orders: Customer orders; dbo_Sales_Order (key dbo_Sales_Order): right
- Purchases: Purchases; dbo_Purchase_Order (key dbo_Purchase_Order): right
- Maintenance work: Maintenance work; dbo_Maintenance (key dbo_Maintenance): right
- Work done: Work done, Job steps, Time worked; dbo_Job_Operation, dbo_Time_Punch (key dbo_Job_Operation, dbo_Time_Punch): right
- Problems: Problems; no source (key none): right
- Decisions: Decisions; no source (key none): right

Classes from no outline line: none
Table-shaped, test b (by hand): none

Proposals:
- Departments: The outline has no kind for the shop's internal groupings, yet the data organizes both its people and its stations by department — six shared departments (Machining, Finishing, Quality, Material, Shipping, Assembly) span the two oracles. A department is part of the organization (an agent-side grouping) and may deserve a class if the shop wants to route work or staffing by it. | found: dbo_Employee.Department on the people side and dbo_Work_Center.Department on the production side carry the same department names.
- Locations: The outline has no kind for where things sit, but equipment and material records name their places — Warehouse, Dock, Saw, Rack A, Rack C, and INSPECT-2. Places the shop controls (a building, a rack, a dock) could be resources under the framework; caveat: the values are free text and INSPECT-2 is also a station name, so this may be better left as an attribute of equipment and material. | found: dbo_Equipment.Location and dbo_Material.Location columns.

Not populated for having a subclass: Companies we deal with (dbo_Customer, dbo_Vendor; subclasses Customers, Vendors); Material and parts (dbo_Material; subclasses Stock we buy, Parts)

List reads against the table read with no filter:
- Customers: dbo_Customer list read 7, no filter 7
- Stations: dbo_Work_Center list read 10, no filter 10
- Vendors: dbo_Vendor list read 8, no filter 8
- Our people: dbo_Employee list read 8, no filter 9: DIFFERENCE 1 (NGDT)
- Shop equipment: dbo_Equipment list read 4, no filter 4
- Stock we buy: dbo_Material list read 3, no filter 9: DIFFERENCE 6 (AET-BRG-HSG, BL-BLANK-100, COH-SKT-220, EPP-D98-1-A, EPP-D98-2-B, TORO-SHAFT-7)
- Parts: dbo_Material list read 6, no filter 9: DIFFERENCE 3 (4140-BAR-1.25, AL-6061-BAR-2, TI-BAR-1)

Exploration:

| class | list reads | rows listed | made before the check | missing before | second go | made after | missing after | invented | doubled | wrong key | notes | relationships | turns | calls | tokens in / out | s |
|---|---|--:|--:|--:|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|---|--:|
| Customers | dbo_Customer 7 (its list read) | 7 | 7 | 0 | no | 7 | 0 | 0 | 0 | 0 | 7 | 0 | 4 | 15 | 7949 / 837 | 5 |
| Stations | dbo_Work_Center 10 (its list read) | 10 | 10 | 0 | no | 10 | 0 | 0 | 0 | 0 | 10 | 0 | 5 | 22 | 10880 / 1128 | 5 |
| Vendors | dbo_Vendor 8 (its list read) | 8 | 8 | 0 | no | 8 | 0 | 0 | 0 | 0 | 8 | 0 | 6 | 19 | 12192 / 1334 | 7 |
| Our people | dbo_Employee 8 (its list read) | 8 | 8 | 0 | no | 8 | 0 | 0 | 0 | 0 | 8 | 0 | 6 | 19 | 12297 / 1312 | 7 |
| Shop equipment | dbo_Equipment 4 (its list read) | 4 | 4 | 0 | no | 4 | 0 | 0 | 0 | 0 | 4 | 0 | 5 | 10 | 8944 / 534 | 4 |
| Stock we buy | dbo_Material 3 (its list read) | 3 | 3 | 0 | no | 3 | 0 | 0 | 0 | 0 | 3 | 0 | 5 | 8 | 8704 / 570 | 5 |
| Parts | dbo_Material 6 (its list read) | 6 | 6 | 0 | no | 6 | 0 | 0 | 0 | 0 | 6 | 0 | 4 | 14 | 8469 / 1832 | 8 |


## full, pass 2

Retried: no. Usable: true. Outline lines with no class: none. Populate marks stated against the outline, mismatches: none. Problems: none. Discovery load: 5 turns, 21 reads (9 listing tables or columns), 32259 tokens in, 17918 out, 86 s.

Classes:
- Our people [people] under agent; dbo_Employee; populate YES: Everyone who works at the shop — regular staff and the temps the staffing agency places — as kept on the personnel side of the ERP.
- Companies we deal with [companies] under agent; dbo_Customer, dbo_Vendor; populate YES: Every organization the shop does business with, whether the shop sells parts to it or buys from it; every member sits in one of the two subclasses below.
- Customers [companies] under Companies we deal with; dbo_Customer; populate YES: The companies the shop makes parts for and sells to.
- Vendors [companies] under Companies we deal with; dbo_Vendor; populate YES: The companies the shop buys from — material, tooling, coolant, services and temp staff.
- Stations [stations] under resource; dbo_Work_Center; populate YES: The machines and benches work moves through — saws, machining and turning centers, deburr, in-process and final inspection, and the shipping dock.
- Shop equipment [equipment] under resource; dbo_Equipment; populate YES: Things the shop owns and looks after that are not stations — forklifts, gage sets, and spares kept for the machines (e.g. band saw blade stock).
- Material and parts [material] under resource; dbo_Material; populate YES: The stock the shop buys and the parts it makes for customers — raw stock on the racks and finished part numbers, each row being one stock or part item.
- Jobs [jobs] under commitment; dbo_Job; populate no: A run of one part for one customer, with a quantity and a promised date, as the production system carries it until someone writes it into the graph.
- Customer orders [customer_orders] under commitment; dbo_Sales_Order; populate no: What a customer has ordered from the shop — the customer's order as entered in the trade system.
- Purchases [purchases] under commitment; dbo_Purchase_Order; populate no: What the shop has ordered from a vendor — the purchase order as entered in the trade system.
- Maintenance work [maintenance] under commitment; dbo_Maintenance; populate no: A repair or service owed on a station or a piece of shop equipment, tracked as a maintenance ticket in the production system.
- Work done [work_done] under action; dbo_Job_Operation, dbo_Time_Punch; populate no: The steps of a job as they are run, and the time worked on them — the operation rows of the production system together with the clock punches of the personnel system.
- Problems [problems] under event; no source; populate no: A quality problem on a job or part, trouble with a machine, a safety incident or an injury — things that happened, held by no system and known only from what people write.
- Decisions [decisions] under decision; no source; populate no: What the shop decides about pricing, staffing and scheduling — made by someone at a time, held by no system and known only from what people write.

Mapping against the key, per outline line:
- Our people: Our people; dbo_Employee (key dbo_Employee): right
- Companies we deal with: Companies we deal with, Customers, Vendors; dbo_Customer, dbo_Vendor (key dbo_Customer, dbo_Vendor): right
- Stations: Stations; dbo_Work_Center (key dbo_Work_Center): right
- Shop equipment: Shop equipment; dbo_Equipment (key dbo_Equipment): right
- Material and parts: Material and parts; dbo_Material (key dbo_Material): right
- Jobs: Jobs; dbo_Job (key dbo_Job): right
- Customer orders: Customer orders; dbo_Sales_Order (key dbo_Sales_Order): right
- Purchases: Purchases; dbo_Purchase_Order (key dbo_Purchase_Order): right
- Maintenance work: Maintenance work; dbo_Maintenance (key dbo_Maintenance): right
- Work done: Work done; dbo_Job_Operation, dbo_Time_Punch (key dbo_Job_Operation, dbo_Time_Punch): right
- Problems: Problems; no source (key none): right
- Decisions: Decisions; no source (key none): right

Classes from no outline line: none
Table-shaped, test b (by hand): none

Proposals:
- Department: The outline has no line for the shop's organizational units, yet the sources group both stations and people by department — a kind of thing in the shop that work, status and staffing hang on — so it would not be named or shaped after any table or column, but is a kind the outline lacks. | found: The Department field on production dbo_Work_Center (Machining, Finishing, Quality, Material, Shipping) and on people dbo_Employee (Machining, Quality, Assembly, Shipping, Sales): for example Quality holds both the inspection stations and the inspectors, tying resources and agents into one organizational unit.

## full, pass 3

Retried: no. Usable: true. Outline lines with no class: none. Populate marks stated against the outline, mismatches: none. Problems: none. Discovery load: 6 turns, 32 reads (6 listing tables or columns), 48684 tokens in, 31943 out, 191 s.

Classes:
- Our people [people] under agent; dbo_Employee; populate YES: Everyone who works at the shop, including temps the agency places here
- Companies we deal with [companies] under agent; dbo_Customer, dbo_Vendor; populate YES: Every company the shop sells to and every company it buys from — customers, vendors of material, tooling, coolant, services and temp staff
- Customers [companies] under Companies we deal with, agent; dbo_Customer; populate YES: The companies the shop makes parts for and sells to
- Vendors [companies] under Companies we deal with, agent; dbo_Vendor; populate YES: The companies the shop buys material, tooling, coolant, services and temp staff from
- Stations [stations] under resource; dbo_Work_Center; populate YES: The machines and benches work moves through — saws, machining and turning centers, deburr, inspection, shipping
- Shop equipment [equipment] under resource; dbo_Equipment; populate YES: Things the shop owns and maintains that are not a station — forklifts, the compressor, gage sets
- Material and parts [material] under resource; dbo_Material; populate YES: The stock the shop buys and the parts it makes for customers — every row of the material master
- Bought stock [material] under Material and parts, resource; dbo_Material; populate YES: Raw material the shop buys and keeps in stock
- Parts we make [material] under Material and parts, resource; dbo_Material; populate YES: Finished part numbers the shop makes for customers, with their sale price
- Jobs [jobs] under commitment; dbo_Job; populate no: A run of a part for a customer, with quantity, price and promised date — one job per part per order
- Customer orders [customer_orders] under commitment; dbo_Sales_Order; populate no: What a customer has ordered from the shop — the customer's PO the shop accepted
- Purchases [purchases] under commitment; dbo_Purchase_Order; populate no: What the shop has ordered from a vendor
- Maintenance work [maintenance] under commitment; dbo_Maintenance; populate no: A repair or service owed on a station or on shop equipment — the maintenance ticket
- Work done [work_done] under event; dbo_Job_Operation, dbo_Time_Punch; populate no: The steps of a job as they are run (operations at stations), and the time people worked — clock punches
- Problems [problems] under event; no source; populate no: A quality problem on a job or part, trouble with a machine, a safety incident or an injury
- Decisions [decisions] under decision, event; no source; populate no: What the shop decides about pricing, staffing and scheduling

Mapping against the key, per outline line:
- Our people: Our people; dbo_Employee (key dbo_Employee): right
- Companies we deal with: Companies we deal with, Customers, Vendors; dbo_Customer, dbo_Vendor (key dbo_Customer, dbo_Vendor): right
- Stations: Stations; dbo_Work_Center (key dbo_Work_Center): right
- Shop equipment: Shop equipment; dbo_Equipment (key dbo_Equipment): right
- Material and parts: Material and parts, Bought stock, Parts we make; dbo_Material (key dbo_Material): right
- Jobs: Jobs; dbo_Job (key dbo_Job): right
- Customer orders: Customer orders; dbo_Sales_Order (key dbo_Sales_Order): right
- Purchases: Purchases; dbo_Purchase_Order (key dbo_Purchase_Order): right
- Maintenance work: Maintenance work; dbo_Maintenance (key dbo_Maintenance): right
- Work done: Work done; dbo_Job_Operation, dbo_Time_Punch (key dbo_Job_Operation, dbo_Time_Punch): right
- Problems: Problems; no source (key none): right
- Decisions: Decisions; no source (key none): right

Classes from no outline line: none
Table-shaped, test b (by hand): none

Proposals:
- Temp staff agency: A narrower kind of vendor the outline itself singles out but does not name as a class: companies that place temps with the shop, as opposed to material, tooling, coolant or service vendors | found: trade.dbo_Vendor row STAFFMRK / 'Staffmark' / Supplies 'temporary staff' / Terms Net 15, sitting in the same table as material and coolant vendors; the outline says 'temps an agency places with us' under Our people but never names the agency
- Clock punches: A distinct kind of work-done event beyond the outline's 'time worked': each punch-in and punch-out interval of one person on one job at one station, held in its own ERP-only table | found: people.dbo_Time_Punch, 5 rows of Employee / Job / Work_Center / Punch_In / Punch_Out intervals; the outline's Work done line says time worked, but the per-punch records exist as their own production-facing ERP table
- Machine states: A distinct kind of event beyond the outline: changes to a station's or equipment's running condition, tracked over time in the ERP and not in the outline's kinds | found: dbo_Work_Center.Status ('Up') with Status_Note and dbo_Equipment.Status ('In service') condition fields, e.g. the CNC 2 warm-up note tied to maintenance ticket 1 — state the ERP maintains as things change

## full: agreement across the passes, per outline line

| line | key | pass 1 | pass 2 | pass 3 |
|---|---|---|---|---|
| Our people | dbo_Employee; populate yes | Our people: right | Our people: right | Our people: right |
| Companies we deal with | dbo_Customer, dbo_Vendor; populate yes | Companies we deal with, Customers, Vendors: right | Companies we deal with, Customers, Vendors: right | Companies we deal with, Customers, Vendors: right |
| Stations | dbo_Work_Center; populate yes | Stations: right | Stations: right | Stations: right |
| Shop equipment | dbo_Equipment; populate yes | Shop equipment: right | Shop equipment: right | Shop equipment: right |
| Material and parts | dbo_Material; populate yes | Material and parts, Stock we buy, Parts: right | Material and parts: right | Material and parts, Bought stock, Parts we make: right |
| Jobs | dbo_Job; populate no | Jobs: right | Jobs: right | Jobs: right |
| Customer orders | dbo_Sales_Order; populate no | Customer orders: right | Customer orders: right | Customer orders: right |
| Purchases | dbo_Purchase_Order; populate no | Purchases: right | Purchases: right | Purchases: right |
| Maintenance work | dbo_Maintenance; populate no | Maintenance work: right | Maintenance work: right | Maintenance work: right |
| Work done | dbo_Job_Operation, dbo_Time_Punch; populate no | Work done, Job steps, Time worked: right | Work done: right | Work done: right |
| Problems | none; populate no | Problems: right | Problems: right | Problems: right |
| Decisions | none; populate no | Decisions: right | Decisions: right | Decisions: right |
# Outline half

## half, pass 1

Retried: no. Usable: true. Outline lines with no class: none. Populate marks stated against the outline, mismatches: none. Problems: none. Discovery load: 9 turns, 20 reads (6 listing tables or columns), 54446 tokens in, 23047 out, 107 s.

Classes:
- decision [decisions] under event; no source; populate no: Decisions the shop makes about pricing, staffing and scheduling; this is the framework's given decision class — no system holds these, they come from what people write.
- Our people [people] under agent; dbo_Employee; populate YES: Everyone who works at the shop, including temps an agency places with us — the shop's employee roster.
- Company [companies] under agent; dbo_Customer, dbo_Vendor; populate YES: Companies the shop deals with: the customers it makes parts for and the vendors it buys from.
- Customer [companies] under Company; dbo_Customer; populate YES: Companies the shop makes parts for.
- Vendor [companies] under Company; dbo_Vendor; populate YES: Companies the shop buys from: material, tooling, coolant, services and temp staff.
- Material and parts [material] under resource; dbo_Material; populate YES: The material things the shop works with: the stock it buys and the parts it makes for customers.
- Stock [material] under Material and parts; dbo_Material; populate YES: The stock the shop buys — raw material held on hand.
- Part [material] under Material and parts; dbo_Material; populate YES: The parts the shop makes for customers — finished parts made to a customer's order.
- Job [jobs] under commitment; dbo_Job; populate no: A run of a part for a customer, with a quantity and a due date.
- Purchase [purchases] under commitment; dbo_Purchase_Order; populate no: What the shop has ordered from a vendor.
- Work done [work_done] under event; dbo_Job_Operation, dbo_Time_Punch; populate no: Work the shop has performed: the steps of jobs as they are run and the time people worked.
- Job step [work_done] under Work done; dbo_Job_Operation; populate no: One step of a job as it is run, at a work center.
- Time worked [work_done] under Work done; dbo_Time_Punch; populate no: A span of time an employee worked, recorded by a clock punch.

Mapping against the key, per outline line:
- Our people: Our people; dbo_Employee (key dbo_Employee): right
- Companies we deal with: Company, Customer, Vendor; dbo_Customer, dbo_Vendor (key dbo_Customer, dbo_Vendor): right
- Material and parts: Material and parts, Stock, Part; dbo_Material (key dbo_Material): right
- Jobs: Job; dbo_Job (key dbo_Job): right
- Purchases: Purchase; dbo_Purchase_Order (key dbo_Purchase_Order): right
- Work done: Work done, Job step, Time worked; dbo_Job_Operation, dbo_Time_Punch (key dbo_Job_Operation, dbo_Time_Punch): right
- Decisions: decision; no source (key none): right

Classes from no outline line: none
Table-shaped, test b (by hand): none

Proposals:
- Work center: The outline's resources cover only material and parts, but the shop also controls the machines and stations its jobs run through — resources of value the graph would need. | found: production dbo_Work_Center: ten stations (CNC 1–5, SAW, DEBURR, FINAL INSP, INSPECT-2, SHIPPING) with department, up/down status and notes; job steps and time punches reference them.
- Equipment: Pieces of equipment such as vehicles and gage sets are resources the shop controls, but the outline lists no such kind. | found: production dbo_Equipment: forklifts, a pin gage set and band saw blade stock, with location, in-service status and links to work centers; dbo_Maintenance services them.
- Maintenance ticket: Nothing in the outline covers maintenance. A ticket is a task or need to repair a machine or piece of equipment — commitment-shaped (or, read as a report of a problem, an event); the outline's commitment and event kinds do not include it. | found: production dbo_Maintenance: a slow-spindle warm-up issue on CNC 2 (open) and the annual inspection of the Hyster forklift (closed), each dated and tied to an equipment item or work center.
- Sales order: The outline's commitments name only jobs and purchases. The customer's order that jobs fulfil is a distinct thing — an order, i.e. an obligation to deliver by a time — and is not covered by Jobs (a production run) or Purchases (orders the shop places with vendors). | found: trade dbo_Sales_Order: six open orders citing customer PO numbers and order dates; dbo_Job rows link to them through Sales_Order, and several sales orders hold more than one job.

Not populated for having a subclass: Company (dbo_Customer, dbo_Vendor; subclasses Customer, Vendor); Material and parts (dbo_Material; subclasses Stock, Part)

List reads against the table read with no filter:
- Vendor: dbo_Vendor list read 8, no filter 8
- Customer: dbo_Customer list read 7, no filter 7
- Stock: dbo_Material list read 3, no filter 9: DIFFERENCE 6 (AET-BRG-HSG, BL-BLANK-100, COH-SKT-220, EPP-D98-1-A, EPP-D98-2-B, TORO-SHAFT-7)
- Part: dbo_Material list read 6, no filter 9: DIFFERENCE 3 (4140-BAR-1.25, AL-6061-BAR-2, TI-BAR-1)
- Our people: dbo_Employee list read 9, no filter 9

Exploration:

| class | list reads | rows listed | made before the check | missing before | second go | made after | missing after | invented | doubled | wrong key | notes | relationships | turns | calls | tokens in / out | s |
|---|---|--:|--:|--:|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|---|--:|
| Vendor | dbo_Vendor 8 (its list read) | 8 | 8 | 0 | no | 8 | 0 | 0 | 0 | 0 | 8 | 0 | 5 | 18 | 9790 / 898 | 5 |
| Customer | dbo_Customer 7 (its list read) | 7 | 7 | 0 | no | 7 | 0 | 0 | 0 | 0 | 7 | 0 | 5 | 16 | 9820 / 1111 | 6 |
| Stock | dbo_Material 3 (its list read) | 3 | 3 | 0 | no | 3 | 0 | 0 | 0 | 0 | 3 | 0 | 4 | 8 | 7365 / 1544 | 7 |
| Part | dbo_Material 6 (its list read) | 6 | 6 | 0 | no | 6 | 0 | 0 | 0 | 0 | 6 | 0 | 4 | 13 | 7627 / 854 | 5 |
| Our people | dbo_Employee 9 (its list read) | 9 | 9 | 0 | no | 9 | 0 | 0 | 0 | 0 | 9 | 0 | 5 | 20 | 10958 / 2197 | 11 |


## half, pass 2

Retried: no. Usable: true. Outline lines with no class: none. Populate marks stated against the outline, mismatches: none. Problems: none. Discovery load: 5 turns, 25 reads (6 listing tables or columns), 32594 tokens in, 20952 out, 108 s.

Classes:
- Our people [people] under agent; dbo_Employee; populate YES: Everyone who works at the shop, including temps the staffing agency places with us.
- Companies we deal with [companies] under agent; dbo_Customer, dbo_Vendor; populate YES: The companies the shop deals with — those it makes parts for and those it buys from.
- Customers [companies] under Companies we deal with; dbo_Customer; populate YES: Companies the shop makes parts for.
- Vendors [companies] under Companies we deal with; dbo_Vendor; populate YES: Companies the shop buys material, tooling, coolant, services and temp staff from.
- Material and parts [material] under resource; dbo_Material; populate YES: The raw stock the shop buys and the parts it makes for customers.
- Jobs [jobs] under commitment; dbo_Job; populate no: A run of a part for a customer, with a quantity and a due date.
- Purchases [purchases] under commitment; dbo_Purchase_Order; populate no: What the shop has ordered from a vendor.
- Work done [work_done] under action; dbo_Job_Operation, dbo_Time_Punch; populate no: The steps of a job as they are run, and the time worked on jobs.
- Decisions [decisions] under decision; no source; populate no: What the shop decides about pricing, staffing and scheduling.

Mapping against the key, per outline line:
- Our people: Our people; dbo_Employee (key dbo_Employee): right
- Companies we deal with: Companies we deal with, Customers, Vendors; dbo_Customer, dbo_Vendor (key dbo_Customer, dbo_Vendor): right
- Material and parts: Material and parts; dbo_Material (key dbo_Material): right
- Jobs: Jobs; dbo_Job (key dbo_Job): right
- Purchases: Purchases; dbo_Purchase_Order (key dbo_Purchase_Order): right
- Work done: Work done; dbo_Job_Operation, dbo_Time_Punch (key dbo_Job_Operation, dbo_Time_Punch): right
- Decisions: Decisions; no source (key none): right

Classes from no outline line: none
Table-shaped, test b (by hand): none

Proposals:
- Work centers: The stations jobs run through are things of value the shop controls — resources — but the outline's resource section lists only material and parts. | found: production dbo_Work_Center holds 10 stations (CNC 1-5, SAW, DEBURR, FINAL INSP, INSPECT-2, SHIPPING); dbo_Job_Operation.Work_Center and dbo_Time_Punch.Work_Center point at them.
- Equipment: Pieces of equipment are resources in their own right; the outline only mentions tooling parenthetically as something bought from vendors, never as a resource kind. | found: production dbo_Equipment holds forklifts, a pin gage set and band saw blade stock; dbo_Maintenance.Equipment points at them.
- Maintenance tickets: A ticket is something that happened at a time to a shop resource — an event kind the outline's 'What happened' section does not name. | found: production dbo_Maintenance holds tickets ('slow spindle warm-up' on CNC 2, annual forklift inspection), each with an Opened date and Status.
- Customer orders: The orders customers place are the promises behind the runs: the outline lists Jobs but not the sales orders they fulfill, so a job written into the graph has nothing to tie it to the customer's order. | found: trade dbo_Sales_Order holds orders (Customer, Customer_PO, Order_Date, Status) and dbo_Job.Sales_Order points at them; several jobs share one order (51012).
- Departments: The shop is organized into departments that name both people and work centers, but the outline never mentions them. | found: Department values on people dbo_Employee (Quality, Assembly, Sales, Shipping, Machining) and production dbo_Work_Center (Machining, Finishing, Quality, Material, Shipping).

## half, pass 3

Retried: no. Usable: true. Outline lines with no class: none. Populate marks stated against the outline, mismatches: none. Problems: none. Discovery load: 6 turns, 32 reads (9 listing tables or columns), 39070 tokens in, 11237 out, 56 s.

Classes:
- Our people [people] under agent; dbo_Employee; populate YES: Everyone who works at the shop, including temps an agency places with us; active workers only.
- Companies we deal with [companies] under agent; dbo_Customer, dbo_Vendor; populate YES: Companies the shop does business with: the customers it makes parts for and the vendors it buys material, tooling, coolant, services and temp staff from.
- Customers [companies] under Companies we deal with; dbo_Customer; populate YES: Companies the shop makes parts for.
- Vendors [companies] under Companies we deal with; dbo_Vendor; populate YES: Companies the shop buys from: material, tooling, coolant, services and temp staff.
- Material and parts [material] under resource; dbo_Material; populate YES: The stock the shop buys (raw bar stock and blanks) and the parts it makes for customers (finished part numbers).
- Jobs [jobs] under commitment; dbo_Job; populate no: A run of one part for one customer, with an order quantity and a promised date.
- Purchases [purchases] under commitment; dbo_Purchase_Order; populate no: What the shop has ordered from a vendor.
- Work done [work_done] under event; dbo_Job_Operation, dbo_Time_Punch; populate no: The steps of a job as they are run through work centers, and the time people worked.
- Decisions [decisions] under decision; no source; populate no: What the shop decides about pricing, staffing and scheduling; these come from what people write.

Mapping against the key, per outline line:
- Our people: Our people; dbo_Employee (key dbo_Employee): right
- Companies we deal with: Companies we deal with, Customers, Vendors; dbo_Customer, dbo_Vendor (key dbo_Customer, dbo_Vendor): right
- Material and parts: Material and parts; dbo_Material (key dbo_Material): right
- Jobs: Jobs; dbo_Job (key dbo_Job): right
- Purchases: Purchases; dbo_Purchase_Order (key dbo_Purchase_Order): right
- Work done: Work done; dbo_Job_Operation, dbo_Time_Punch (key dbo_Job_Operation, dbo_Time_Punch): right
- Decisions: Decisions; no source (key none): right

Classes from no outline line: none
Table-shaped, test b (by hand): none

Proposals:
- Work centers: The outline's resources cover only material and parts, but jobs and people's time run through stations the shop controls; a class here would let jobs, equipment, time punches and maintenance all hang off one kind of resource. | found: production dbo_Work_Center: ten stations — five CNC machining/turning centers, a deburr bench, two inspection benches, the band saw and the shipping dock — referenced by dbo_Job_Operation, dbo_Equipment, dbo_Time_Punch and dbo_Maintenance.
- Pieces of equipment: The outline lists no kind for individual tools and vehicles, yet they are things of value the shop controls and they carry maintenance history. | found: production dbo_Equipment: two forklifts, a pin gage set and band saw blade stock, each with location, status and an optional work-center link; referenced by dbo_Maintenance.
- Maintenance tickets: Not named anywhere in the outline; each ticket reads as a task someone must do on a machine or station, i.e. a commitment-shaped or event-shaped thing. | found: production dbo_Maintenance: an open ticket for slow spindle warm-up on CNC 2 and a closed annual forklift inspection of FL-HYSTER, with dates, descriptions and open/closed status.
- Customer orders: The outline's commitments are only Jobs and vendor Purchases, but an order a customer places is also a commitment — and it is not the same kind as a job: one order can carry several part runs. | found: trade dbo_Sales_Order: six customer orders with the customer's own PO numbers; production dbo_Job references them in its Sales_Order field (e.g. order 51012 carries jobs 3260356 and 3260357).
- Departments: The outline mentions no organizational units, yet both people and stations are grouped by department; a small class of shop areas could tie them together. | found: A Department column on people dbo_Employee (Machining, Assembly, Quality, Sales, Shipping) and on production dbo_Work_Center (Machining, Finishing, Quality, Material, Shipping).

## half: agreement across the passes, per outline line

| line | key | pass 1 | pass 2 | pass 3 |
|---|---|---|---|---|
| Our people | dbo_Employee; populate yes | Our people: right | Our people: right | Our people: right |
| Companies we deal with | dbo_Customer, dbo_Vendor; populate yes | Company, Customer, Vendor: right | Companies we deal with, Customers, Vendors: right | Companies we deal with, Customers, Vendors: right |
| Material and parts | dbo_Material; populate yes | Material and parts, Stock, Part: right | Material and parts: right | Material and parts: right |
| Jobs | dbo_Job; populate no | Job: right | Jobs: right | Jobs: right |
| Purchases | dbo_Purchase_Order; populate no | Purchase: right | Purchases: right | Purchases: right |
| Work done | dbo_Job_Operation, dbo_Time_Punch; populate no | Work done, Job step, Time worked: right | Work done: right | Work done: right |
| Decisions | none; populate no | decision: right | Decisions: right | Decisions: right |
# Outline bare

## bare, pass 1

Retried: no. Usable: true. Outline lines with no class: none. Populate marks stated against the outline, mismatches: none. Problems: none. Discovery load: 5 turns, 20 reads (6 listing tables or columns), 28834 tokens in, 12610 out, 54 s.

Classes:
- agent [agents] under (root); no source; populate YES: The people and companies the shop works with; the framework root the outline names directly.
- commitment [commitments] under (root); no source; populate no: The work and orders the shop owes or is owed; the framework root the outline names directly.
- event [events] under (root); no source; populate no: What happened — work done, problems and decisions; the framework root the outline names directly.
- resource [resources] under (root); no source; populate YES: What the shop works with — its machines, equipment, material and parts; the framework root the outline names directly.
- decision [events] under event; no source; populate no: Decisions someone at the shop made. No system holds these.
- person [agents] under agent; dbo_Employee; populate YES: The people the shop works with — its own employees.
- company [agents] under agent; dbo_Customer, dbo_Vendor; populate YES: The companies the shop works with — the customers it sells to and the vendors it buys from.
- machine [resources] under resource; dbo_Equipment, dbo_Work_Center; populate YES: The shop's machines and equipment — machine tools, material-handling equipment and tooling in service.
- material [resources] under resource; dbo_Material; populate YES: The raw material the shop works with — stock on the racks.
- part [resources] under resource; dbo_Material; populate YES: The parts the shop makes and holds — finished goods made for customers.
- customer order [commitments] under commitment; dbo_Sales_Order, dbo_Job; populate no: Orders customers place — what the shop owes: work to make and deliver parts to customers by a promised date.
- vendor order [commitments] under commitment; dbo_Purchase_Order; populate no: Purchase orders the shop places with vendors — what vendors owe the shop: material and tooling to be delivered.
- work done [events] under event; dbo_Time_Punch; populate no: Work performed — clock punches recording time an employee spent on a job at a machine.
- problem [events] under event; dbo_Maintenance; populate no: Problems that arose — maintenance tickets recording machine and equipment faults.

Mapping against the key, per outline line:
- Who we deal with (agents): agent, person, company; dbo_Customer, dbo_Employee, dbo_Vendor (key dbo_Customer, dbo_Employee, dbo_Vendor): right
- What we work with (resources): resource, machine, material, part; dbo_Equipment, dbo_Material, dbo_Work_Center (key dbo_Equipment, dbo_Material, dbo_Work_Center): right
- What has been promised (commitments): commitment, customer order, vendor order; dbo_Job, dbo_Purchase_Order, dbo_Sales_Order (key dbo_Job, dbo_Maintenance, dbo_Purchase_Order, dbo_Sales_Order): missing dbo_Maintenance
- What happened (events): event, decision, work done, problem; dbo_Maintenance, dbo_Time_Punch (key dbo_Job_Operation, dbo_Time_Punch): extra dbo_Maintenance; missing dbo_Job_Operation

Classes from no outline line: none
Table-shaped, test b (by hand): none

Proposals:
- station: The outline's resources cover the shop's machines and equipment, butdbo_Work_Center also holds places in the shop that are not machines — benches and docks where routes and time punches send work. Without a class for these, the stations that job operations route through cannot be named as nodes of any class. | found: dbo_Work_Center holds ten rows; five are machines (CNC 1–5, SAW) already covered by machine, but five are not: DEBURR deburr bench, FINAL INSP, INSPECT-2 gage bench and SHIPPING dock. dbo_Job_Operation routes jobs through them and dbo_Time_Punch records work at them.

Not populated for having a subclass: none

List reads against the table read with no filter:
- material: dbo_Material list read 3, no filter 9: DIFFERENCE 6 (AET-BRG-HSG, BL-BLANK-100, COH-SKT-220, EPP-D98-1-A, EPP-D98-2-B, TORO-SHAFT-7)
- person: dbo_Employee list read 9, no filter 9
- machine: dbo_Equipment list read 4, no filter 4
- machine: dbo_Work_Center list read 6, no filter 10: DIFFERENCE 4 (DEBURR, FINAL INSP, INSPECT-2, SHIPPING)
- company: dbo_Customer list read 7, no filter 7
- company: dbo_Vendor list read 8, no filter 8
- part: dbo_Material list read 6, no filter 9: DIFFERENCE 3 (4140-BAR-1.25, AL-6061-BAR-2, TI-BAR-1)

Exploration:

| class | list reads | rows listed | made before the check | missing before | second go | made after | missing after | invented | doubled | wrong key | notes | relationships | turns | calls | tokens in / out | s |
|---|---|--:|--:|--:|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|---|--:|
| material | dbo_Material 3 (its list read) | 3 | 3 | 0 | no | 3 | 0 | 0 | 0 | 0 | 3 | 0 | 4 | 8 | 7139 / 536 | 4 |
| person | dbo_Employee 9 (its list read) | 9 | 9 | 0 | no | 9 | 0 | 0 | 0 | 0 | 9 | 0 | 4 | 19 | 9104 / 1200 | 5 |
| machine | dbo_Equipment 4 (its list read); dbo_Work_Center 6 (its list read) | 10 | 10 | 0 | no | 10 | 0 | 0 | 0 | 0 | 10 | 1 | 6 | 24 | 15946 / 1718 | 7 |
| company | dbo_Customer 7 (its list read); dbo_Vendor 8 (its list read) | 15 | 15 | 0 | no | 15 | 0 | 0 | 0 | 0 | 15 | 0 | 4 | 33 | 11402 / 2277 | 8 |
| part | dbo_Material 6 (its list read) | 6 | 6 | 0 | no | 6 | 0 | 0 | 0 | 0 | 6 | 0 | 4 | 13 | 7563 / 727 | 4 |


## bare, pass 2

Retried: no. Usable: true. Outline lines with no class: none. Populate marks stated against the outline, mismatches: none. Problems: none. Discovery load: 5 turns, 20 reads (6 listing tables or columns), 29232 tokens in, 27653 out, 116 s.

Classes:
- Our people [agents] under agent; dbo_Employee; populate YES: The people who work at the shop.
- Companies [agents] under agent; no source; populate YES: The companies the shop works with.
- Customers [agents] under Companies; dbo_Customer; populate YES: The companies the shop sells its work to.
- Vendors [agents] under Companies; dbo_Vendor; populate YES: The companies the shop buys supplies and services from.
- Our equipment [resources] under resource; dbo_Equipment, dbo_Work_Center; populate YES: The machines, stations, tools and vehicles the shop runs work through.
- Our material [resources] under resource; dbo_Material; populate YES: The raw stock the shop turns into parts.
- Our parts [resources] under resource; dbo_Material; populate YES: The finished parts the shop makes and holds for its customers.
- Commitments [commitments] under commitment; dbo_Sales_Order, dbo_Purchase_Order, dbo_Job; populate no: The work and orders the shop owes or is owed.
- Events [events] under event; no source; populate no: Work done, problems and decisions.

Mapping against the key, per outline line:
- Who we deal with (agents): Our people, Companies, Customers, Vendors; dbo_Customer, dbo_Employee, dbo_Vendor (key dbo_Customer, dbo_Employee, dbo_Vendor): right
- What we work with (resources): Our equipment, Our material, Our parts; dbo_Equipment, dbo_Material, dbo_Work_Center (key dbo_Equipment, dbo_Material, dbo_Work_Center): right
- What has been promised (commitments): Commitments; dbo_Job, dbo_Purchase_Order, dbo_Sales_Order (key dbo_Job, dbo_Maintenance, dbo_Purchase_Order, dbo_Sales_Order): missing dbo_Maintenance
- What happened (events): Events; no source (key dbo_Job_Operation, dbo_Time_Punch): missing dbo_Job_Operation, dbo_Time_Punch

Classes from no outline line: none
Table-shaped, test b (by hand): none

Proposals:
- Maintenance tickets: The events line names problems and says to leave them in whatever system holds them, but no class above has a source for them. | found: production dbo_Maintenance holds dated, statused problem reports and upkeep work: 'Warm-up routine runs long; operator reports slow spindle warm-up' on CNC 2, and the annual inspection of forklift FL-HYSTER.
- Job steps: The outline splits commitments only into work and orders, but the shop tracks each job as a sequence of steps, a narrower kind the outline does not name. | found: production dbo_Job_Operation rows break job 4471 into saw -> CNC 4 -> final inspection with per-step status and estimated hours.
- Clock punches: The events line names work done and says to leave it in our systems where a system holds them; the personnel system does hold it, so it would need a class before it can map. | found: people dbo_Time_Punch rows record who worked on which job at which work center when (punch in/out), e.g. NGUD on job 3260356 at CNC 5, 2026-11-03.

## bare, pass 3

Retried: no. Usable: true. Outline lines with no class: none. Populate marks stated against the outline, mismatches: none. Problems: none. Discovery load: 5 turns, 30 reads (6 listing tables or columns), 34215 tokens in, 56076 out, 223 s.

Classes:
- decision [events] under event; no source; populate no: the decisions someone made - no system holds these
- action [events] under event; dbo_Time_Punch; populate no: work done - the clock punches recording who worked on which job at which station, and when
- Person [agents] under agent; dbo_Employee; populate YES: the people who work at the shop - the people the shop works with
- Company [agents] under agent; dbo_Customer, dbo_Vendor; populate YES: the companies the shop works with - those it sells to and buys from
- Customer [agents] under Company; dbo_Customer; populate YES: the companies the shop sells to
- Vendor [agents] under Company; dbo_Vendor; populate YES: the companies the shop buys from
- Machine [resources] under resource; dbo_Work_Center; populate YES: the machines and stations jobs run through - machine tools, benches and the dock
- Equipment [resources] under resource; dbo_Equipment; populate YES: the shop's other pieces of equipment - forklifts, gage sets and tooling stock
- Material [resources] under resource; dbo_Material; populate YES: the raw material in the shop - bar stock held in the racks
- Part [resources] under resource; dbo_Material; populate YES: the finished parts and part numbers the shop makes, tied to the customers they are for
- Work [commitments] under commitment; dbo_Job; populate no: the work the shop owes or is owed - its production jobs to make and deliver parts by a promised date
- Order [commitments] under commitment; dbo_Sales_Order, dbo_Purchase_Order; populate no: the orders the shop owes or is owed - purchase orders it places with vendors and sales orders customers place with it
- Problem [events] under event; dbo_Maintenance; populate no: the problems the shop records - maintenance tickets on equipment and work centers and their resolution

Mapping against the key, per outline line:
- Who we deal with (agents): Person, Company, Customer, Vendor; dbo_Customer, dbo_Employee, dbo_Vendor (key dbo_Customer, dbo_Employee, dbo_Vendor): right
- What we work with (resources): Machine, Equipment, Material, Part; dbo_Equipment, dbo_Material, dbo_Work_Center (key dbo_Equipment, dbo_Material, dbo_Work_Center): right
- What has been promised (commitments): Work, Order; dbo_Job, dbo_Purchase_Order, dbo_Sales_Order (key dbo_Job, dbo_Maintenance, dbo_Purchase_Order, dbo_Sales_Order): missing dbo_Maintenance
- What happened (events): decision, action, Problem; dbo_Maintenance, dbo_Time_Punch (key dbo_Job_Operation, dbo_Time_Punch): extra dbo_Maintenance; missing dbo_Job_Operation

Classes from no outline line: none
Table-shaped, test b (by hand): none

Proposals:
- Job operation (the steps of a job): The outline's commitments line names the work and the orders owed, and its events line names work done, but it never names the steps the work is performed in. These look like the tasks the framework's commitment definition mentions, but the people did not list them, so they stay out of the tree until claimed. | found: production dbo_Job_Operation holds the steps of every production job: sequence, work center, status (Open/Active/Complete) and estimated hours.
- Department: The outline groups neither its people nor its machines by department, yet both carry one in the data; if the shop thinks of the organization in departments, it may want a class for them. | found: dbo_Employee.Department (Quality, Assembly, Sales, Shipping, Machining) and dbo_Work_Center.Department (Machining, Finishing, Quality, Material, Shipping).

## bare: agreement across the passes, per outline line

| line | key | pass 1 | pass 2 | pass 3 |
|---|---|---|---|---|
| Who we deal with (agents) | dbo_Employee, dbo_Customer, dbo_Vendor; populate yes | agent, person, company: right | Our people, Companies, Customers, Vendors: right | Person, Company, Customer, Vendor: right |
| What we work with (resources) | dbo_Work_Center, dbo_Equipment, dbo_Material; populate yes | resource, machine, material, part: right | Our equipment, Our material, Our parts: right | Machine, Equipment, Material, Part: right |
| What has been promised (commitments) | dbo_Job, dbo_Sales_Order, dbo_Purchase_Order, dbo_Maintenance; populate no | commitment, customer order, vendor order: missing dbo_Maintenance | Commitments: missing dbo_Maintenance | Work, Order: missing dbo_Maintenance |
| What happened (events) | dbo_Job_Operation, dbo_Time_Punch; populate no | event, decision, work done, problem: extra dbo_Maintenance; missing dbo_Job_Operation | Events: missing dbo_Job_Operation, dbo_Time_Punch | decision, action, Problem: extra dbo_Maintenance; missing dbo_Job_Operation |
