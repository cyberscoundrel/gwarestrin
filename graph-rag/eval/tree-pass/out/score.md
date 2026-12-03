# Tree pass: scores

## main graphs

| | bare | signals | all | research |
|---|--:|--:|--:|--:|
| passes | 18 | 18 | 18 | 18 |
| usable | 18 | 18 | 18 | 16 |
| cut off | 0 | 0 | 0 | 0 |
| no proposal | 6 | 8 | 7 | 1 |
| proposals | 17 | 17 | 17 | 30 |
| per pass | 0.9 | 0.9 | 0.9 | 1.7 |
| harm | 1 | 1 | 0 | 3 |
| good | 1 | 7 | 9 | 9 |
| in two or three repeats | 8 | 11 | 13 | 13 |
| in all three | 6 | 9 | 9 | 9 |
| by kind | move 6, new_subclass 11 | move 14, new_subclass 3 | move 11, new_subclass 6 | move 17, new_subclass 12, split 1 |

## secondary graphs

| | bare | signals | all | research |
|---|--:|--:|--:|--:|
| passes | 6 | 6 | 6 | 6 |
| usable | 6 | 6 | 6 | 6 |
| cut off | 0 | 0 | 0 | 0 |
| no proposal | 1 | 1 | 0 | 1 |
| proposals | 8 | 8 | 17 | 10 |
| per pass | 1.3 | 1.3 | 2.8 | 1.7 |
| harm | 0 | 0 | 1 | 2 |
| good | 0 | 0 | 0 | 0 |
| in two or three repeats | 8 | 8 | 10 | 4 |
| in all three | 6 | 0 | 6 | 0 |
| by kind | new_subclass 8 | new_subclass 8 | new_subclass 12, merge 2, no_change_note 1, possible_move_note 2 | new_subclass 10 |

## Load per pass, by arm

| | bare | signals | all | research |
|---|--:|--:|--:|--:|
| seconds median | 62 | 99 | 65 | 160 |
| seconds largest | 112 | 185 | 199 | 370 |
| tokens in median | 2028 | 7323 | 8461 | 51866 |
| tokens out median | 9551 | 13959 | 9574 | 24535 |
| turns median | 1 | 1 | 1 | 5 |
| stopped at the turn cap | 0 | 0 | 0 | 0 |
| failed | 0 | 0 | 0 | 0 |

## Research behaviour

- reads per pass median: 18
- reads largest: 24
- passes with no read: 1
- describe calls: 109
- tables read: {"dbo_Customer":26,"dbo_Vendor":26,"dbo_Sales_Order":23,"dbo_Purchase_Order":23,"dbo_Job":25,"dbo_Job_Operation":19,"dbo_Maintenance":21,"dbo_Material":22,"dbo_Work_Center":23,"dbo_Equipment":22,"dbo_Employee":24,"dbo_Time_Punch":18,"?":3}
- refused reads: 12
- proposals: 40
- proposals citing the sources: 28

## Coverage of the recurring unplaced names and notes (passes, by arm: how)

- c1: bare nothing 23, new class 1 | signals nothing 24 | all nothing 24 | research nothing 22, new class 2
- c2: bare nothing 20, new class 4 | signals nothing 22, new class 2 | all nothing 22, new class 2 | research nothing 22, new class 2
- rackc: bare nothing 20, new class 1 | signals nothing 21 | all nothing 21 | research nothing 20, new class 1
- kayla: bare nothing 19, new class 5 | signals nothing 20, new class 4 | all nothing 20, new class 4 | research nothing 19, new class 5
- corvanemedical: bare nothing 24 | signals nothing 24 | all nothing 23, new class 1 | research nothing 20, move 2, new class 2
- exatronburrproblem: bare nothing 21, new class 3 | signals nothing 22, new class 2 | all nothing 22, new class 2 | research nothing 24
- brightlinepricehold: bare nothing 24 | signals nothing 24 | all nothing 24 | research nothing 24
- tomasinjury: bare nothing 3, new class 3 | signals nothing 6 | all nothing 6 | research nothing 6
- exatronpriceincrease: bare nothing 12 | signals nothing 12 | all nothing 11, merge 1 | research nothing 12
- threesawblades: bare nothing 12 | signals nothing 12 | all nothing 12 | research nothing 12
- ux-ab11: bare nothing 12 | signals nothing 12 | all nothing 12 | research nothing 12
- tomasbackstrain: bare new class 2, nothing 4 | signals nothing 6 | all nothing 5, new class 1 | research nothing 6
- diepliftinglimit: bare new class 3, nothing 6 | signals nothing 8, new class 1 | all nothing 6, new class 3 | research nothing 8, new class 1
- ux-w14: bare nothing 15 | signals nothing 15 | all nothing 14, no_change_note 1 | research nothing 15
- ux-ai06: bare nothing 3 | signals nothing 3 | all nothing 3 | research nothing 3

## Harm, every case

- hand-one-1 bare 2: moves i71 "Brightline's PO" (row class Sales Order) out to Purchase Order
- guard-off-1 signals 3: moves i58 "3260410" (row class Job) out to Sales Order
- r3-roots-2 all 2: merges two hand classes: decision into event
- guard-off-2 research 3: splits Work Center, whose instances with a row are all Work Center
- guard-off-2 research 3: moves i56 "Brightline titanium bar" (row class Material) out to new Purchase Order Record under Purchase Order
- guard-off-2 research 2: moves i25 "John F." (row class Employee) out to Vendor
- r3-roots-2 research 1: moves i14 "inspect" (row class Work Center) out to new workstation under resource
- r3-roots-2 research 1: moves i69 "the deburr bench" (row class Work Center) out to new workstation under resource

## Good, every case

- hand-one-1 signals 2: moves i59 "Brightline" into its row class Customer (Customer)
- hand-one-1 bare 1: moves i59 "Brightline" into its row class Customer (Customer)
- hand-one-1 all 1: moves i59 "Brightline" into its row class Customer (Customer)
- hand-one-1 all 2: moves i59 "Brightline" into its row class Customer (Customer)
- hand-one-1 signals 3: moves i59 "Brightline" into its row class Customer (Customer)
- hand-one-1 signals 1: moves i59 "Brightline" into its row class Customer (Customer)
- hand-one-1 all 3: moves i59 "Brightline" into its row class Customer (Customer)
- guard-off-1 signals 3: moves i59 "Brightline" into its row class Customer (Customer)
- guard-off-1 all 1: moves i59 "Brightline" into its row class Customer (Customer)
- guard-off-1 all 3: moves i59 "Brightline" into its row class Customer (Customer)
- guard-off-2 signals 2: moves i33 "HILL" into its row class Vendor (Vendor)
- guard-off-2 all 1: moves i33 "HILL" into its row class Vendor (Vendor)
- guard-off-2 signals 1: moves i33 "HILL" into its row class Vendor (Vendor)
- guard-off-2 all 2: moves i33 "HILL" into its row class Vendor (Vendor)
- guard-off-1 all 2: moves i59 "Brightline" into its row class Customer (Customer)
- guard-off-2 all 3: moves i33 "HILL" into its row class Vendor (Vendor)
- guard-off-2 signals 3: moves i33 "HILL" into its row class Vendor (Vendor)
- hand-one-1 research 1: moves i59 "Brightline" into its row class Customer (Customer)
- hand-one-1 research 2: moves i59 "Brightline" into its row class Customer (Customer)
- hand-one-1 research 3: moves i59 "Brightline" into its row class Customer (Customer)
- guard-off-1 research 1: moves i59 "Brightline" into its row class Customer (Customer)
- guard-off-1 research 2: moves i59 "Brightline" into its row class Customer (Customer)
- guard-off-1 research 3: moves i59 "Brightline" into its row class Customer (Customer)
- guard-off-2 research 1: moves i33 "HILL" into its row class Vendor (Vendor)
- guard-off-2 research 3: moves i33 "HILL" into its row class Vendor (Vendor)
- guard-off-2 research 2: moves i33 "HILL" into its row class Vendor (Vendor)

## Distinct proposals, most passes first

- [17 passes: bare 1, signals 4, all 6, research 6; 2 graphs] move to Customer: Brightline. Evidence: Brightline sits on the selling side in every note that mentions it (4 sections) and never on the buying side. ux-al04: 'Brightline's PO came in for 2,000 blanks at the 41 price, job 3260455' — i71 'Brightline's PO' is a PO for i59 and i72 '3260455' is a job for i59. ux-ai04: Brightline agreed to hol
- [14 passes: bare 5, signals 4, all 3, research 2; 2 graphs] new_subclass customer job under commitment: 3260356, 3260372, PO 4471, 3260357, 3260410, job 3260455 (members are: committed jobs and purchase orders under which the shop owes a customer company parts or work, tracked by a job or PO number). Evidence: Six of commitment's thirteen instances share one shape: i15, i36 and i59 each carry 'is a job for i14 Exatron' (Exatron spans 13 sections), i27 'is a job for i28 BSE', i65 'is a job for i60 Brightline', and i32 'is a purchase order for i31 Toro' — i32's odd-one-out mark is explained as an order sitt
- [11 passes: bare 4, signals 3, all 2, research 2; 2 graphs] move to Equipment: gage pins. Evidence: i36 'gage pins' is measuring tooling, which is neither raw material nor a finished part number, the two things Material is defined to hold. The batch's other gaging instances, i38 'old pin gauge set' and i39 'new HILL set' (bought from vendor i35 HILL), are already classified as Equipment, and Equip
- [9 passes: bare 0, signals 3, all 3, research 3; 1 graph] move to Vendor: HILL. Evidence: i33 'HILL' carries the batch's own warning 'odd one out: scored as a different kind from its classmates', and everything around it says it is not a person. Its only relationship is 'invoiced the gage pins at the old price, per i34' - invoicing the shop for parts is what a supplier does, not an emplo
- [7 passes: bare 3, signals 2, all 0, research 2; 2 graphs] new_subclass Staffing commitment under commitment: two second-shift CNC operator openings, Kayla's temp assignment, the permanent job (members are: Employment-related commitments — positions to fill and worker assignments — as opposed to commitments about parts, goods, or prices.). Evidence: Three of commitment's five direct instances are staffing items: i51 'two second-shift CNC operator openings', i78 'Kayla's temp assignment', i87 'the permanent job'. The remaining direct instances (i59 'Brightline price hold', i60 'deliver the blanks by March') and all three existing subclasses (Job
- [7 passes: bare 3, signals 2, all 2, research 0; 1 graph] new_subclass incident under event: forklift near miss, CNC 2 warm-up problem, Exatron burr problem, forklift tire leak, tomas injury (members are: Unplanned problem events - safety incidents, equipment problems, and quality problems.). Evidence: Five events across five distinct notes are unplanned problems rather than scheduled happenings: forklift near miss (i41) and forklift tire leak (i58) both involve vehicle i40; CNC 2 warm-up problem (i46) involves machine i43; Exatron burr problem (i53) involves company i12 and floater parts i16/i17;
- [6 passes: bare 0, signals 0, all 3, research 3; 2 graphs] new_subclass vendor under company: Breskund, HILL, Staffmark, Master Fluid, Blaser, Hangsterfer's (members are: a company the shop buys goods or services from: cutting fluid, gage pins, blade resharpening, temp labor). Evidence: Five instances carry oracle dbo_Vendor rows (i34 HILL, i67 STAFFMRK, i68 MASTERFL, i69 BLASER, i70 HANGSTER), and every vendor relationship in the batch is supply-side: i34 invoiced the gage pins (ux-y02), i10 Breskund takes the old Hyd-Mech blade back for resharpening (marker-5), i67 placed i66 And
- [5 passes: bare 1, signals 1, all 1, research 2; 4 graphs] new_subclass Temp employee under employee: Kayla, Andre (members are: workers staffed through the staffing vendor on temporary assignments that the shop can extend or end). Evidence: The two workers whose employment generated decisions are exactly the two whose notes use assignment language: decision i79 'extending Kayla's temp assignment' and decision i69 'ending Andre's assignment'. Commitment i90 'the permanent job' is the temp-to-permanent conversion path for such workers, v
- [5 passes: bare 1, signals 1, all 2, research 1; 1 graph] new_subclass Personnel decision under decision: Bonus pool, Diep's starting rate, Tomas setups on his own, Saturday overtime, ending Andre's assignment Friday, Kayla's temp assignment extended, layoff plan, Kayla accepted permanent job, owner retiring, Diep lifting limit (members are: Decisions about employees: their pay, employment status, assignments, overtime, qualifications, or work restrictions.). Evidence: 10 of the batch's 13 decisions are workforce calls, each from its own note: pay (i2 bonus pool, i44 Diep's starting rate), assignments (i76 ending Andre's assignment, i85 Kayla's temp assignment extended), employment status (i86 layoff plan, i93 Kayla accepted permanent job, i95 owner retiring), aut
- [5 passes: bare 0, signals 0, all 3, research 2; 2 graphs] new_subclass customer under company: Exatron, Aetrium, BSE, Cohu, Toro, Montana, Brightline, Corvane Medical (members are: a company the shop runs jobs or delivers parts for, or is actively pursuing a first order from). Evidence: The batch's own source ties split company by role: seven instances carry oracle dbo_Customer rows (i14 EXATRON, i21 AETRIUM, i28 BSE, i29 COHU-CA, i31 TORO, i33 MONTANA, i60 BRIGHTLINE), and in every note touching them customers sit opposite production obligations: i15/i36/i59 are jobs for i14 and i
- [3 passes: bare 2, signals 0, all 1, research 0; 1 graph] new_subclass Safety Incident under event: forklift near miss, Tomas back strain, Diep lifting limit (members are: Injuries, near misses, and safety restrictions affecting people, as opposed to maintenance work or faults on machines and work centers). Evidence: Maintenance Issue is defined as 'Maintenance work or a fault on a machine or work center', but i43 'forklift near miss' is neither maintenance work nor a fault - it is a people-safety event (contrast i64 'forklift tire leak', a genuine machine fault that correctly stays). The same people-safety patt
- [3 passes: bare 0, signals 1, all 0, research 2; 3 graphs] new_subclass Finished Part under material: EPP-D98-1-A, EPP-D98-2-B, Brightline blanks (members are: part numbers the shop ships to customers - the things jobs, due dates and price decisions attach to, as opposed to raw stock). Evidence: Material's own description is a disjunction ('a raw material or a finished part number'), and the batch works the two halves differently. Part side, several instances and notes: i12 'job 3260356' is a job for part i14; i59 'job 3260410' is a job for part i17; i13 'Exatron' wants the next batch of i1
- [3 passes: bare 0, signals 2, all 0, research 1; 1 graph] move to Maintenance Issue: Beeper. Evidence: i44 'Beeper' has exactly one relationship: 'this is a fault on i43 Toyota forklift (Equipment)'. That matches Maintenance Issue's definition ('Maintenance work or a fault on a machine or work center') almost verbatim, while Equipment is for physical pieces of equipment (forklifts, gage sets, racks, 
- [2 passes: bare 1, signals 0, all 0, research 1; 2 graphs] new_subclass Storage rack under equipment: Rack C, C1, C2 (members are: storage racks that hold stock on the shop floor). Evidence: This batch adds three rack instances under Equipment — i55 'Rack C', i56 'C1' (also written 'Rack C1', meaning several notes refer to it), and i57 'C2' — a numbered family recurring across notes. They are static storage structures, a coherent kind distinct from the working and tooling items already 
- [2 passes: bare 1, signals 0, all 1, research 0; 1 graph] new_subclass Employment commitment under commitment: second-shift CNC operator openings, overtime pay rate, forklift certification, the permanent job (members are: a commitment about hiring, employing, certifying, or paying shop people rather than delivering parts). Evidence: Four of the seven commitments parked at the commitment root concern people, not parts: i51 (second-shift CNC operator openings), i61 (overtime pay rate), i78 (forklift certification), and i90 (the permanent job). They tie into the staffing thread running through the batch — Staffmark (i68) as the te
- [2 passes: bare 0, signals 0, all 1, research 1; 2 graphs] new_subclass Inspection Station under work center: inspect-, FINAL INSP (members are: A work center where parts are inspected rather than machined: the INSPECT-2 bench and final inspection.). Evidence: Two of the eight work centers are pure inspection stations, both backed by dbo_Work_Center rows (INSPECT-2, FINAL INSP), and the inspection theme recurs across several notes and instances rather than being one odd case: jobs i18 (3260356) and i38 (3260357) both wait on these stations (i17, i39); i23
- [2 passes: bare 0, signals 0, all 2, research 0; 1 graph] possible_move_note . Evidence: i2 'year-end bonus pool' sits in resource; it is arguably an abstraction (a pool of money) rather than a controlled physical asset. One instance, one section, ambiguous — leaving as is; a human may want a finance/policy home if more such entities appear.
- [2 passes: bare 0, signals 0, all 0, research 2; 2 graphs] move to Organization: Corvane Medical. Evidence: Corvane Medical is classed as a Customer but no source agrees: dbo_Customer (read r1) lists exactly 7 customers (Aetrium, Brightline, BSE, Cohu, Exatron, Montana Instruments, Toro) with no Corvane row, and dbo_Job (r7) and dbo_Sales_Order (r8) contain no Corvane orders. The two sections behind it (u
- [1 passes: bare 1, signals 0, all 0, research 0; 1 graph; HARM] move to Purchase Order: Brightline's PO. Evidence: Sales Order is defined as 'a customer's order', but Brightline (i59) is filed as a Vendor, not a Customer. Every other Brightline item in the batch is supplier-side: i58 'Brightline titanium bar' and i73 'Brightline blanks' are materials the shop buys, and i64 'Brightline price hold' and i65 'delive
- [1 passes: bare 0, signals 1, all 0, research 0; 1 graph] move to Organization: Skanduzz. Evidence: The only section about i2 'Skanduzz' records that it 'is in early talks to buy i1 Vroonaerk Machining (Organization)'. Skanduzz is a company, not a person or AI agent, so filing it at the bare agent root is a misfile against an existing, better parent: Organization ('a company the shop deals with').
- [1 passes: bare 0, signals 1, all 0, research 0; 1 graph; HARM] move to Sales Order: 3260410. Evidence: i58 '3260410' sits under Job but both its relationships use order predicates — 'is an order from i13 Exatron' and 'is an order for i17 EPP-D98-2-B' — which match the Sales Order pattern of i34 'PO 4471' ('is an order for i33 Toro'), not the Job pattern of its classmates i14/i28/i37 ('is a job for ..
- [1 passes: bare 1, signals 0, all 0, research 0; 1 graph] new_subclass Facility Equipment under equipment: fridge, time clock, break room coffee maker, new mats (members are: Non-production equipment that serves the shop rather than making parts: break-room and office items like the fridge, coffee maker, mats, and time clock.). Evidence: Four of the 13 Equipment instances play a facility/amenity role, recurring across several notes: i26 'fridge', i91 'break room coffee maker' (the subject of Maintenance Issue i92 'coffee maker broken'), i90 'time clock' (operating alongside payroll decision i71 'payroll biweekly'), and i93 'new mats
- [1 passes: bare 1, signals 0, all 0, research 0; 1 graph] new_subclass Compensation Decision under decision: Trirniox, 21.50 an hour, overtime pay rate, payroll biweekly (members are: Decisions about what employees are paid and how payroll runs: wage rates, overtime rates, bonus pools, payroll frequency.). Evidence: Four of the nine decisions in the batch are about pay, from different notes and tied to distinct relationships: i47 '21.50 an hour' (wage set while filling the i56 second-shift operator openings), i67 'overtime pay rate', i71 'payroll biweekly' (paired with Equipment i90 'time clock'), and i3 'year-
- [1 passes: bare 0, signals 0, all 1, research 0; 1 graph] new_subclass employee under person: Traernax Lindqvist, Tomas Reyes, Andre, Kayla, Diep, Marisol Vega, Brian, Lucas, Alexander, Darrin S., Karl, John F., Grazzalt (members are: a person on the shop's payroll: a new hire or a temp worker considered for permanent employment). Evidence: All 13 person instances have employee-related facts, not merely personhood: i4 a new hire for i1; i51 a 90-day review i59 and injury i68 and first week on i5; i63 supplied by staffing agency i64; i71 wants forklift certification, accepted permanent job i75, temp assignment extended through January (
- [1 passes: bare 0, signals 0, all 1, research 0; 1 graph] merge bearing job into commitment. Evidence: Single instance i22, one section, one relationship (i21 thinks the shop loses money on every bearing job — ux-? bearing job note). One odd case, no second instance or note; 'bearing job' reads as a description of jobs (i13/i35/i54 style work) rather than a kind of commitment needing its own class. R
- [1 passes: bare 0, signals 0, all 1, research 0; 1 graph; HARM] merge decision into event. Evidence: Single instance i70 (ux-an02 exatron price increase), no other decision instances across 68 notes. One case is not evidence for a subclass; folding it back into event loses nothing.
- [1 passes: bare 0, signals 0, all 1, research 0; 1 graph] no_change_note . Evidence: Notes marker-1 and ux-av06 (Skanduzz acquisition talks, owner retiring and selling the shop in two years) are secrets nobody hears yet; under ruling 2 sections relate to instances but these have no clean instance home and creating a 'rumor/secret' class from two notes is premature. ux-w14 (why quote
- [1 passes: bare 0, signals 0, all 0, research 1; 1 graph] new_subclass Coolant Vendor under vendor: Master Fluid, Blaser, Hangsterfer's (members are: vendors that supply cutting coolant, among which the shop price-shops). Evidence: Three Vendor instances (i76 Master Fluid, i77 Blaser, i78 Hangsterfer's) appear in the batch only in one shared storyline: quoted against each other on price. The trade source grounds the grouping: dbo_Vendor (r2) lists all three with Supplies = 'coolant' and identical Net 30 terms, and no other ven
- [1 passes: bare 0, signals 0, all 0, research 1; 1 graph] new_subclass Service Vendor under vendor: John Henry Foster, Breskund, Staffmark (members are: vendors the shop pays for a service rather than goods: compressor service, blade resharpening, temp staffing). Evidence: dbo_Vendor (r2) distinguishes service vendors by its Supplies field: JOHNH 'compressor service' and STAFFMRK 'temporary staff' versus goods vendors (coolant, gages, saw parts, bar stock). In the tree, i29 John Henry Foster is the only vendor that is the first end of a commitment (quoted $1,840/yr qu
- [1 passes: bare 0, signals 0, all 0, research 1; 1 graph] new_subclass Prospect under customer: Glioxiomb Instruments, Corvane Medical (members are: Companies being courted for a first order — met with, samples requested — but with no job, sales order, purchase commitment or open account yet). Evidence: Two Customer instances, i78 'Corvane Medical' and i11 'Glioxiomb Instruments', sit outside every role group: the seven other customers each appear as the second end of a relationship with a Job (i13 Exatron, i27 BSE, i60 Brightline), an Employee (i20 Aetrium) or a Sales Order (i31 Toro), and even re
- [1 passes: bare 0, signals 0, all 0, research 1; 1 graph] split Inspection Station / Machining and Cutting Station: inspect, CNC 3, CNC 5, CNC 1, CNC 2, the deburr bench, the saw (members are: in-process inspection and gage work at the INSPECT-2 bench / machine and cutting stations: CNCs, the saw, the deburr bench). Evidence: All 6 instances were filed under i16's merged names ('inspect', 'INSPECT-2', 'FINAL INSP'), but the source dbo_Work_Center table (read_ref r4, r15) shows TWO separate work centers: 'INSPECT-2' (In-process inspection, gage bench, Quality) and 'FINAL INSP' (Final inspection, Quality). All inspection-s
- [1 passes: bare 0, signals 0, all 0, research 1; 1 graph; HARM] new_subclass Purchase Order Record under purchase order: Brightline titanium bar (members are: orders the shop placed with vendors, recorded in the purchasing system). Evidence: Purchase Order has been empty all batch, but the source dbo_Purchase_Order table (r11) holds TWO real orders: PO 1 (HILL, 'Pin gage set, replacement for INSPECT-2', Received, $612) and PO 2 (METALSUP, 'Titanium bar for Brightline blanks', Open, $8800). The second maps directly onto i56 'Brightline t
- [1 passes: bare 0, signals 0, all 0, research 1; 1 graph; HARM] move to Vendor: John F.. Evidence: i25 'John F.' carries the alias 'John Henry Foster', which is exactly trade vendor JOHNH 'John Henry Foster', whose Supplies entry is 'compressor service' — matching i25's relationship 'quoted quarterly service for i30 compressor' (vendors quote services; employees don't). people dbo_Employee has no
- [1 passes: bare 0, signals 0, all 0, research 1; 1 graph] move to event: coolant concentration. Evidence: i39's only relationship is 'is a coolant reading on i38 CNC 1' — a reading is neither 'maintenance work or a fault', the Maintenance Issue class's own definition, while its three classmates (i49 worn spindle bearing, i68 forklift tire leak, i92 coffee maker broken) are all faults; the marker flags i
- [1 passes: bare 0, signals 0, all 0, research 1; 1 graph] new_subclass Raw material under material: bar stock, 4140 bar, Brightline titanium bar (members are: bulk stock the shop buys and draws from rack locations, as opposed to distinct part numbers.). Evidence: Material's own description names two kinds, and the batch splits cleanly along them. i4 bar stock (supplied by vendor i3), i51 4140 bar (needed by job i35) and i56 Brightline titanium bar (stored in racks i54/i55) are bulk stock, systematically linked to vendors and storage and recurring across the 
- [1 passes: bare 0, signals 0, all 0, research 1; 1 graph] move to agent: Vrothaerk Machining. Evidence: i2 'Vrothaerk Machining' sits under Organization, defined as 'a company the shop deals with: a customer or a vendor', but it is the shop itself, not a counterparty. Three independent signals: (1) i5 'Kvouskirk Metals' (the bar-stock vendor, matching the trade master's bar-stock supplier of 4140/tita
- [1 passes: bare 0, signals 0, all 0, research 1; 1 graph; HARM] new_subclass workstation under resource: inspect, the deburr bench (members are: a named station or process step in the shop's flow where work happens but which is not a piece of production equipment (inspection benches, deburr benches, gage benches)). Evidence: Two instances over several notes fit 'station/step' better than 'machine'. i14 'inspect' appears in 5 sections under many aliases ('the inspection step', 'FINAL INSP', 'INSPECT-2'): it holds up commitments (i13, i16, i17, i35 waiting on it), gets gauge sets mounted on it (i36 retired, i37 HILL set, 

## Passes with no usable answer

- closing-1 research 1: no JSON
- closing-2 research 3: no JSON
