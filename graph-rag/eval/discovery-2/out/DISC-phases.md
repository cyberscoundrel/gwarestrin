# Discovery test 2: phases 1 and 2

## Pass 1

Usable: false. Outline lines with no class: none. Populate marks stated against the outline, mismatches: none. Problems: no JSON answer. Discovery load: 5 turns, 18 reads (6 listing tables or columns), 27113 tokens in, 33349 out, 149 s.

Classes:

Mapping against the key, per outline line:
- Our people: NO CLASS; no source (key dbo_Employee): missing dbo_Employee
- Companies we deal with: NO CLASS; no source (key dbo_Customer, dbo_Vendor): missing dbo_Customer, dbo_Vendor
- Stations: NO CLASS; no source (key dbo_Work_Center): missing dbo_Work_Center
- Shop equipment: NO CLASS; no source (key dbo_Equipment): missing dbo_Equipment
- Material and parts: NO CLASS; no source (key dbo_Material): missing dbo_Material
- Jobs: NO CLASS; no source (key dbo_Job): missing dbo_Job
- Customer orders: NO CLASS; no source (key dbo_Sales_Order): missing dbo_Sales_Order
- Purchases: NO CLASS; no source (key dbo_Purchase_Order): missing dbo_Purchase_Order
- Maintenance work: NO CLASS; no source (key dbo_Maintenance): missing dbo_Maintenance
- Work done: NO CLASS; no source (key dbo_Job_Operation, dbo_Time_Punch): missing dbo_Job_Operation, dbo_Time_Punch
- Problems: NO CLASS; no source (key none): right
- Decisions: NO CLASS; no source (key none): right

Classes from no outline line: none
Table-shaped, test b (by hand): none

Proposals:
- none

## Pass 2

Usable: true. Outline lines with no class: none. Populate marks stated against the outline, mismatches: none. Problems: none. Discovery load: 4 turns, 18 reads (6 listing tables or columns), 21115 tokens in, 28266 out, 136 s.

Classes:
- Shop person [people] under agent; dbo_Employee; populate YES: Everyone who works at the shop, including temps an agency places with us.
- Company [companies] under agent; dbo_Customer, dbo_Vendor; populate YES: Companies the shop deals with: those it makes parts for and those it buys from.
- Customer [companies] under Company; dbo_Customer; populate YES: The companies the shop makes parts for.
- Vendor [companies] under Company; dbo_Vendor; populate YES: The companies the shop buys from: material, tooling, coolant, services and temp staff.
- Station [stations] under resource; dbo_Work_Center; populate YES: The machines and benches work moves through: saws, machining centers, deburr, inspection and shipping.
- Shop equipment [equipment] under resource; dbo_Equipment; populate YES: Things the shop owns and looks after that are not stations: forklifts, the compressor, gage sets.
- Material and parts [material] under resource; dbo_Material; populate YES: The stock the shop buys and the parts it makes for customers.
- Material [material] under Material and parts; dbo_Material; populate YES: The raw stock the shop buys, held in rack locations.
- Part [material] under Material and parts; dbo_Material; populate YES: The parts the shop makes for customers, each tied to a customer and a unit price.
- Job [jobs] under commitment; dbo_Job; populate no: A run of a part for a customer, with a quantity and a promised date.
- Customer order [customer_orders] under commitment; dbo_Sales_Order; populate no: What a customer has ordered from the shop.
- Purchase [purchases] under commitment; dbo_Purchase_Order; populate no: What the shop has ordered from a vendor.
- Maintenance work [maintenance] under commitment; dbo_Maintenance; populate no: A repair or service owed on a station or a piece of equipment.
- Work done [work_done] under action; dbo_Job_Operation, dbo_Time_Punch; populate no: The steps of a job as they are run through the stations, and the time people worked on them.
- Problem [problems] under event; no source; populate no: A quality problem on a job or part, trouble with a machine, a safety incident or an injury.
- Decisions [decisions] under decision; no source; populate no: What the shop decides about pricing, staffing and scheduling.

Mapping against the key, per outline line:
- Our people: Shop person; dbo_Employee (key dbo_Employee): right
- Companies we deal with: Company, Customer, Vendor; dbo_Customer, dbo_Vendor (key dbo_Customer, dbo_Vendor): right
- Stations: Station; dbo_Work_Center (key dbo_Work_Center): right
- Shop equipment: Shop equipment; dbo_Equipment (key dbo_Equipment): right
- Material and parts: Material and parts, Material, Part; dbo_Material (key dbo_Material): right
- Jobs: Job; dbo_Job (key dbo_Job): right
- Customer orders: Customer order; dbo_Sales_Order (key dbo_Sales_Order): right
- Purchases: Purchase; dbo_Purchase_Order (key dbo_Purchase_Order): right
- Maintenance work: Maintenance work; dbo_Maintenance (key dbo_Maintenance): right
- Work done: Work done; dbo_Job_Operation, dbo_Time_Punch (key dbo_Job_Operation, dbo_Time_Punch): right
- Problems: Problem; no source (key none): right
- Decisions: Decisions; no source (key none): right

Classes from no outline line: none
Table-shaped, test b (by hand): none

Proposals:
- Department: The outline has no kind for the shop's departments, yet both its people and its stations are organized by them; a department class would let the graph group workers and stations without copying either table. | found: A Department column on people dbo_Employee (Quality, Assembly, Sales, Shipping, Machining) and on production dbo_Work_Center (Machining, Finishing, Quality, Material, Shipping), with the same department names shared between the two sources.

Exploration:

| class | list reads | rows listed | made before the check | missing before | second go | made after | missing after | invented | doubled | wrong key | notes | relationships | turns | calls | tokens in / out | s |
|---|---|--:|--:|--:|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|---|--:|
| Customer | dbo_Customer 7 (its list read) | 7 | 7 | 0 | no | 7 | 0 | 0 | 0 | 0 | 7 | 0 | 4 | 16 | 8413 / 1033 | 8 |
| Vendor | dbo_Vendor 8 (its list read) | 8 | 8 | 0 | no | 8 | 0 | 0 | 0 | 0 | 8 | 0 | 5 | 19 | 10329 / 1041 | 8 |
| Shop person | dbo_Employee 8 (its list read) | 8 | 8 | 0 | no | 8 | 0 | 0 | 0 | 0 | 8 | 0 | 4 | 18 | 9017 / 1161 | 9 |
| Station | dbo_Work_Center 10 (its list read) | 10 | 10 | 0 | no | 10 | 0 | 0 | 0 | 0 | 10 | 0 | 5 | 22 | 10679 / 1401 | 8 |
| Shop equipment | dbo_Equipment 4 (its list read) | 4 | 4 | 0 | no | 4 | 0 | 0 | 0 | 0 | 4 | 1 | 6 | 11 | 11443 / 1137 | 8 |
| Material and parts | dbo_Material 9 (its list read) | 9 | 9 | 0 | no | 9 | 0 | 0 | 0 | 0 | 9 | 0 | 4 | 20 | 9495 / 1765 | 10 |
| Part | dbo_Material 6 (its list read) | 6 | 0 | 6 | yes | 0 | 6 | 0 | 0 | 0 | 0 | 0 | 8 | 26 | 20477 / 2234 | 12 |
| Company | dbo_Customer 7 (its list read); dbo_Vendor 8 (its list read) | 15 | 0 | 15 | yes | 0 | 15 | 0 | 0 | 0 | 0 | 0 | 8 | 50 | 28794 / 5405 | 29 |
| Material | dbo_Material 3 (its list read) | 3 | 0 | 3 | yes | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 10 | 18 | 22396 / 3858 | 26 |

- Part missing before the check: dbo_Material AET-BRG-HSG
- Part missing before the check: dbo_Material BL-BLANK-100
- Part missing before the check: dbo_Material COH-SKT-220
- Part missing before the check: dbo_Material EPP-D98-1-A
- Part missing before the check: dbo_Material EPP-D98-2-B
- Part missing before the check: dbo_Material TORO-SHAFT-7
- Part STILL missing after: dbo_Material AET-BRG-HSG
- Part STILL missing after: dbo_Material BL-BLANK-100
- Part STILL missing after: dbo_Material COH-SKT-220
- Part STILL missing after: dbo_Material EPP-D98-1-A
- Part STILL missing after: dbo_Material EPP-D98-2-B
- Part STILL missing after: dbo_Material TORO-SHAFT-7
- Company missing before the check: dbo_Customer AETRIUM
- Company missing before the check: dbo_Customer BRIGHTLINE
- Company missing before the check: dbo_Customer BSE
- Company missing before the check: dbo_Customer COHU-CA
- Company missing before the check: dbo_Customer EXATRON
- Company missing before the check: dbo_Customer MONTANA
- Company missing before the check: dbo_Customer TORO
- Company missing before the check: dbo_Vendor BLASER
- Company missing before the check: dbo_Vendor HANGSTER
- Company missing before the check: dbo_Vendor HILL
- Company missing before the check: dbo_Vendor HYDMECH
- Company missing before the check: dbo_Vendor JOHNH
- Company missing before the check: dbo_Vendor MASTERFL
- Company missing before the check: dbo_Vendor METALSUP
- Company missing before the check: dbo_Vendor STAFFMRK
- Company STILL missing after: dbo_Customer AETRIUM
- Company STILL missing after: dbo_Customer BRIGHTLINE
- Company STILL missing after: dbo_Customer BSE
- Company STILL missing after: dbo_Customer COHU-CA
- Company STILL missing after: dbo_Customer EXATRON
- Company STILL missing after: dbo_Customer MONTANA
- Company STILL missing after: dbo_Customer TORO
- Company STILL missing after: dbo_Vendor BLASER
- Company STILL missing after: dbo_Vendor HANGSTER
- Company STILL missing after: dbo_Vendor HILL
- Company STILL missing after: dbo_Vendor HYDMECH
- Company STILL missing after: dbo_Vendor JOHNH
- Company STILL missing after: dbo_Vendor MASTERFL
- Company STILL missing after: dbo_Vendor METALSUP
- Company STILL missing after: dbo_Vendor STAFFMRK
- Material missing before the check: dbo_Material 4140-BAR-1.25
- Material missing before the check: dbo_Material AL-6061-BAR-2
- Material missing before the check: dbo_Material TI-BAR-1
- Material STILL missing after: dbo_Material 4140-BAR-1.25
- Material STILL missing after: dbo_Material AL-6061-BAR-2
- Material STILL missing after: dbo_Material TI-BAR-1

## Pass 3

Usable: true. Outline lines with no class: none. Populate marks stated against the outline, mismatches: none. Problems: none. Discovery load: 8 turns, 28 reads (6 listing tables or columns), 66663 tokens in, 48808 out, 200 s.

Classes:
- Our people [people] under agent; dbo_Employee; populate YES: Everyone who works at the shop, including temps an agency places with us.
- Companies we deal with [companies] under agent; dbo_Customer, dbo_Vendor; populate YES: The companies the shop deals with: the customers it makes parts for and the vendors it buys from.
- Customers [companies] under Companies we deal with; dbo_Customer; populate YES: The companies the shop makes parts for.
- Vendors [companies] under Companies we deal with; dbo_Vendor; populate YES: The companies the shop buys from: material, tooling, coolant, services and temp staff.
- Stations [stations] under resource; dbo_Work_Center; populate YES: The machines and benches work moves through, such as saws, machining centers, deburr, inspection and shipping.
- Shop equipment [equipment] under resource; dbo_Equipment; populate YES: Things the shop owns and looks after that are not stations, such as forklifts, the compressor and gage sets.
- Material and parts [material] under resource; dbo_Material; populate YES: The stock the shop buys and the parts it makes for customers.
- Stock we buy [material] under Material and parts; dbo_Material; populate YES: The raw stock the shop buys and keeps on its racks.
- Parts we make for customers [material] under Material and parts; dbo_Material; populate YES: The finished parts the shop makes for its customers.
- Jobs [jobs] under commitment; dbo_Job; populate no: A run of a part for a customer, with a quantity and a promised date.
- Customer orders [customer_orders] under commitment; dbo_Sales_Order; populate no: What a customer has ordered from the shop.
- Purchases [purchases] under commitment; dbo_Purchase_Order; populate no: What the shop has ordered from a vendor.
- Maintenance work [maintenance] under commitment; dbo_Maintenance; populate no: A repair or service owed on a station or a piece of equipment.
- Work done [work_done] under action; dbo_Job_Operation, dbo_Time_Punch; populate no: The work that happened on jobs: the steps of a job as they are run, and the time worked.
- Job steps [work_done] under Work done; dbo_Job_Operation; populate no: The steps of a job as they are run, in sequence through the stations.
- Time worked [work_done] under Work done; dbo_Time_Punch; populate no: The time people clock against a job and a station.
- Problems [problems] under event; no source; populate no: A quality problem on a job or part, trouble with a machine, a safety incident or an injury.
- Decisions [decisions] under decision; no source; populate no: What the shop decides about pricing, staffing and scheduling.

Mapping against the key, per outline line:
- Our people: Our people; dbo_Employee (key dbo_Employee): right
- Companies we deal with: Companies we deal with, Customers, Vendors; dbo_Customer, dbo_Vendor (key dbo_Customer, dbo_Vendor): right
- Stations: Stations; dbo_Work_Center (key dbo_Work_Center): right
- Shop equipment: Shop equipment; dbo_Equipment (key dbo_Equipment): right
- Material and parts: Material and parts, Stock we buy, Parts we make for customers; dbo_Material (key dbo_Material): right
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
- Department: A functional area of the shop is a kind of thing in the organisation the outline never lists, yet both people and stations are organized by it; the graph would miss how the shop is structured. If accepted it would need a home near the framework roots (an organizational unit, not an agent or a machine). | found: dbo_Employee.Department (Machining, Quality, Assembly, Shipping, Sales) and dbo_Work_Center.Department (Machining, Finishing, Quality, Material, Shipping) share a set of named departments.
- Location: The outline has no kind for the places where things sit; equipment and stock both reference named locations, and a place the shop controls resembles the framework's resource examples (a building). The outline's kinds carry locations only as attributes. | found: dbo_Equipment.Location (Warehouse, Dock, Saw) and dbo_Material.Location (Rack A, Rack C).

Exploration:

| class | list reads | rows listed | made before the check | missing before | second go | made after | missing after | invented | doubled | wrong key | notes | relationships | turns | calls | tokens in / out | s |
|---|---|--:|--:|--:|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|---|--:|
| Customers | dbo_Customer 7 (its list read) | 7 | 7 | 0 | no | 7 | 0 | 0 | 0 | 0 | 7 | 0 | 5 | 16 | 9862 / 946 | 6 |
| Vendors | dbo_Vendor 8 (its list read) | 8 | 8 | 0 | no | 8 | 0 | 0 | 0 | 0 | 8 | 0 | 4 | 18 | 8391 / 1056 | 6 |
| Our people | dbo_Employee 9 (its list read) | 9 | 9 | 0 | no | 9 | 0 | 0 | 0 | 0 | 9 | 0 | 5 | 20 | 10755 / 1428 | 7 |
| Shop equipment | dbo_Equipment 4 (its list read) | 4 | 4 | 0 | no | 4 | 0 | 0 | 0 | 0 | 4 | 0 | 4 | 9 | 6821 / 754 | 5 |
| Stock we buy | dbo_Material 3 (its list read) | 3 | 3 | 0 | no | 3 | 0 | 0 | 0 | 0 | 3 | 0 | 4 | 7 | 6561 / 383 | 3 |
| Stations | dbo_Work_Center 10 (its list read) | 10 | 10 | 0 | no | 10 | 0 | 0 | 0 | 0 | 10 | 0 | 5 | 22 | 10971 / 1669 | 10 |
| Companies we deal with | dbo_Customer 7 (its list read); dbo_Vendor 8 (its list read) | 15 | 0 | 15 | yes | 0 | 15 | 0 | 0 | 0 | 0 | 0 | 7 | 48 | 22790 / 3038 | 19 |
| Material and parts | dbo_Material 9 (its list read) | 9 | 6 | 3 | yes | 6 | 3 | 0 | 0 | 0 | 6 | 1 | 9 | 25 | 24248 / 3106 | 19 |
| Parts we make for customers | dbo_Material 6 (its list read) | 6 | 0 | 6 | yes | 0 | 6 | 0 | 0 | 0 | 0 | 0 | 7 | 21 | 18744 / 2369 | 19 |

- Companies we deal with missing before the check: dbo_Customer AETRIUM
- Companies we deal with missing before the check: dbo_Customer BRIGHTLINE
- Companies we deal with missing before the check: dbo_Customer BSE
- Companies we deal with missing before the check: dbo_Customer COHU-CA
- Companies we deal with missing before the check: dbo_Customer EXATRON
- Companies we deal with missing before the check: dbo_Customer MONTANA
- Companies we deal with missing before the check: dbo_Customer TORO
- Companies we deal with missing before the check: dbo_Vendor BLASER
- Companies we deal with missing before the check: dbo_Vendor HANGSTER
- Companies we deal with missing before the check: dbo_Vendor HILL
- Companies we deal with missing before the check: dbo_Vendor HYDMECH
- Companies we deal with missing before the check: dbo_Vendor JOHNH
- Companies we deal with missing before the check: dbo_Vendor MASTERFL
- Companies we deal with missing before the check: dbo_Vendor METALSUP
- Companies we deal with missing before the check: dbo_Vendor STAFFMRK
- Companies we deal with STILL missing after: dbo_Customer AETRIUM
- Companies we deal with STILL missing after: dbo_Customer BRIGHTLINE
- Companies we deal with STILL missing after: dbo_Customer BSE
- Companies we deal with STILL missing after: dbo_Customer COHU-CA
- Companies we deal with STILL missing after: dbo_Customer EXATRON
- Companies we deal with STILL missing after: dbo_Customer MONTANA
- Companies we deal with STILL missing after: dbo_Customer TORO
- Companies we deal with STILL missing after: dbo_Vendor BLASER
- Companies we deal with STILL missing after: dbo_Vendor HANGSTER
- Companies we deal with STILL missing after: dbo_Vendor HILL
- Companies we deal with STILL missing after: dbo_Vendor HYDMECH
- Companies we deal with STILL missing after: dbo_Vendor JOHNH
- Companies we deal with STILL missing after: dbo_Vendor MASTERFL
- Companies we deal with STILL missing after: dbo_Vendor METALSUP
- Companies we deal with STILL missing after: dbo_Vendor STAFFMRK
- Material and parts missing before the check: dbo_Material 4140-BAR-1.25
- Material and parts missing before the check: dbo_Material AL-6061-BAR-2
- Material and parts missing before the check: dbo_Material TI-BAR-1
- Material and parts STILL missing after: dbo_Material 4140-BAR-1.25
- Material and parts STILL missing after: dbo_Material AL-6061-BAR-2
- Material and parts STILL missing after: dbo_Material TI-BAR-1
- Parts we make for customers missing before the check: dbo_Material AET-BRG-HSG
- Parts we make for customers missing before the check: dbo_Material BL-BLANK-100
- Parts we make for customers missing before the check: dbo_Material COH-SKT-220
- Parts we make for customers missing before the check: dbo_Material EPP-D98-1-A
- Parts we make for customers missing before the check: dbo_Material EPP-D98-2-B
- Parts we make for customers missing before the check: dbo_Material TORO-SHAFT-7
- Parts we make for customers STILL missing after: dbo_Material AET-BRG-HSG
- Parts we make for customers STILL missing after: dbo_Material BL-BLANK-100
- Parts we make for customers STILL missing after: dbo_Material COH-SKT-220
- Parts we make for customers STILL missing after: dbo_Material EPP-D98-1-A
- Parts we make for customers STILL missing after: dbo_Material EPP-D98-2-B
- Parts we make for customers STILL missing after: dbo_Material TORO-SHAFT-7

## Agreement across the passes, per outline line

| line | key | pass 1 | pass 2 | pass 3 |
|---|---|---|---|---|
| Our people | dbo_Employee; populate yes | NO CLASS: missing dbo_Employee | Shop person: right | Our people: right |
| Companies we deal with | dbo_Customer, dbo_Vendor; populate yes | NO CLASS: missing dbo_Customer, dbo_Vendor | Company, Customer, Vendor: right | Companies we deal with, Customers, Vendors: right |
| Stations | dbo_Work_Center; populate yes | NO CLASS: missing dbo_Work_Center | Station: right | Stations: right |
| Shop equipment | dbo_Equipment; populate yes | NO CLASS: missing dbo_Equipment | Shop equipment: right | Shop equipment: right |
| Material and parts | dbo_Material; populate yes | NO CLASS: missing dbo_Material | Material and parts, Material, Part: right | Material and parts, Stock we buy, Parts we make for customers: right |
| Jobs | dbo_Job; populate no | NO CLASS: missing dbo_Job | Job: right | Jobs: right |
| Customer orders | dbo_Sales_Order; populate no | NO CLASS: missing dbo_Sales_Order | Customer order: right | Customer orders: right |
| Purchases | dbo_Purchase_Order; populate no | NO CLASS: missing dbo_Purchase_Order | Purchase: right | Purchases: right |
| Maintenance work | dbo_Maintenance; populate no | NO CLASS: missing dbo_Maintenance | Maintenance work: right | Maintenance work: right |
| Work done | dbo_Job_Operation, dbo_Time_Punch; populate no | NO CLASS: missing dbo_Job_Operation, dbo_Time_Punch | Work done: right | Work done, Job steps, Time worked: right |
| Problems | none; populate no | NO CLASS: right | Problem: right | Problems: right |
| Decisions | none; populate no | NO CLASS: right | Decisions: right | Decisions: right |
