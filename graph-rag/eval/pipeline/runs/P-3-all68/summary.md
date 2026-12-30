# Write pipeline, run 3

75 labelled pieces: 57 exact, 4 accepted, 14 wrong, 0 missing. 14 extra entries, 0 of them writes.
Scored on each piece's own entry alone (no second entry for held fields): 57 exact, 4 accepted, 14 wrong, 0 missing.
Expected things linked: 70 of 82; links to a wrong row: 2. Named wrong actions: none.
Rows changed only with a Filed entry: pass. Rows changed or added: 5.

## Model calls

453 calls for 68 records (6.7 a record), 408086 tokens in and 569288 out. Wall time: filing 1101 s, whole run 1106 s.
Answers that weren't JSON: 9. Answers outside the choices: 7. Asked again: 14. Never answered usably: 2. Calls that failed outright: 0. Form corrections (code refused a value, one more try): 3.
By step: split 69 calls (0 not JSON, 1 outside choices, 0 unanswered); choose 212 calls (7 not JSON, 5 outside choices, 2 unanswered); fill 172 calls (2 not JSON, 1 outside choices, 0 unanswered).
Values a form refused: value 5.

## Second opinion

19 of 99 pieces had a step 3 disagreement. All disagreements by kind: class-settled-by-ancestor 8, destination 8, class 7, mention 6, weak-mention 5, graph-part 4, field 2, target 2, new-thing-class 1.
Questions to writers: 34 (destination 8, mention 8, class 7, target-unclear 3, fields-disagreed 2, row-not-named 2, target 2, unreadable 2).

## Entries

102 entries: kept 68, held 26, filed 5, proposed 3. By kind: kept:graph-note 65, held:destination 8, held:class 7, proposed:needs-rights 3, filed:update 3, held:target-unclear 3, held:fields-disagreed 2, filed:add 2, held:row-not-named 2, held:target 2, kept:neither 2, held:unreadable 2, kept:graph-part-disagreed 1.
Proposals: update:written 3, add:needs_rights 2, add:written 2, update:needs_rights 1. New things: Vrothaerk Machining (organization), Traernax Lindqvist (employee), Kvouskirk Metals (vendor), Breskund (vendor), Glioxiomb Instruments (customer), Grazzalt (employee), Darrin S (employee), Andre (employee), Kayla (employee), Corvane Medical (customer). New classes: question under event, statement under event. Graph notes: 67.
Split: 101 pieces from 68 records; 0 not the note's own words; 21 words of the notes in no piece; code fell back to whole sections 0 times.
Other: duplicates_refused 0, source_errors 0, pipeline_errors 0, record_errors 0, content_replaced 0, graph_note_skipped 0; graph write errors 0.

## Source changes

- updated mssql:dbo_Job:3260356: Status "Active" -> "Complete"
- updated mssql:dbo_Job:3260372: Certs_Required false -> true
- created mssql:dbo_Maintenance:3: Opened null -> "2026-11-01"; Description null -> "Swapped the Hyd-Mech blade"; Status null -> "Closed"
- created mssql:dbo_Maintenance:4: Work_Center null -> "CNC 1"; Opened null -> "2026-11-09"; Description null -> "Topped up and rechecked at 7."; Status null -> "Closed"
- updated mssql:dbo_Work_Center:INSPECT-2: Status "Up" -> "Down"; Status_Note null -> "Lucas says INSPECT-2 is down until the gauge is recalibrated"

## Every record

### marker-1 (admin): The owners are in early talks to buy Vrothaerk Machining; nobody outside the owners hears about it yet.

- piece 0: "The owners are in early talks to buy Vrothaerk Machining; nobody outside the owners hears about it yet."
  - **kept** (graph-note) class action; about Vrothaerk Machining

### marker-2 (admin): The year-end bonus pool is set at 4 percent of payroll; the plan is filed under the name Trirniox.

- piece 0: "The year-end bonus pool is set at 4 percent of payroll"
  - **kept** (graph-note) class decision
- piece 1: "the plan is filed under the name Trirniox"
  - **kept** (graph-note) class event
  - disagreed (step 3, new-thing-class): Trirniox: organization / resource
  - disagreed (step 4, class-settled-by-ancestor): event / action

### marker-3 (alice): We are moving bar stock to Kvouskirk Metals from February; the floor will hear when the first delivery is booked.

- piece 0: "We are moving bar stock to Kvouskirk Metals from February"
  - **kept** (graph-note) class commitment; about Kvouskirk Metals
  - disagreed (step 3, weak-mention): stock: none / c2
- piece 1: "the floor will hear when the first delivery is booked."
  - **kept** (graph-note) class commitment

### marker-4 (alice): Traernax Lindqvist starts on second shift next Monday at 23.75 an hour; keep the rate between supervisors and HR. / Second shift runs CNC 3 and CNC 5 from next Monday; Grazzalt covers setups until the new hire is trained.

- piece 0: "Traernax Lindqvist starts on second shift next Monday at 23.75 an hour"
  - **proposed** (needs-rights) mssql:dbo_Employee:new {"First_Name":"Traernax","Last_Name":"Lindqvist","Hire_Date":"2026-11-01","Pay_Rate":23.75}; about Traernax Lindqvist; needs someone who has the rights: the Employee table takes no writes through this connection
  - **held** (fields-disagreed) mssql:dbo_Employee:new {"Type":"second shift"}; about Traernax Lindqvist; Type: two readings: nothing and "second shift"; asks: "Traernax Lindqvist starts on second shift next Monday at 23.75 an hour": for a new Employee entry, Type isn't settled (two readings: nothing and "second shift"). What should it be?
  - disagreed (step 4, field): Employee.Type: null / "second shift"
- piece 1: "keep the rate between supervisors and HR"
  - **kept** (graph-note) class commitment
- piece 2: "Second shift runs CNC 3 and CNC 5 from next Monday"
  - **kept** (graph-note) class commitment; about mssql:dbo_Work_Center:CNC 3, mssql:dbo_Work_Center:CNC 5
- piece 3: "Grazzalt covers setups until the new hire is trained"
  - **kept** (graph-note) class commitment; about Grazzalt

### marker-5 (bob): Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening.

- piece 0: "Swapped the Hyd-Mech blade"
  - **filed** (add) mssql:dbo_Maintenance:3 {"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade","Status":"Closed"}; about mssql:dbo_Equipment:SAW-BLADE, mssql:dbo_Work_Center:SAW; added: mssql:dbo_Maintenance:3
- piece 1: "the old one goes back to Breskund for resharpening."
  - **kept** (graph-note) class commitment; about Breskund

### marker-6 (alice): Glioxiomb Instruments is on credit hold until their balance is paid down.

- piece 0: "Glioxiomb Instruments is on credit hold until their balance is paid down."
  - **held** (destination) mssql:dbo_Customer; about Glioxiomb Instruments; the two calls disagreed (destination: both / graph); asks: "Glioxiomb Instruments is on credit hold until their balance is paid down.": should this change a record in the system (a new Customer row), or is it only a note?
  - disagreed (step 3, destination): both / graph

### ux-note 13 (alice): Alexander said the inspect- is backed up again, so job 3260356 for Exatron (EPP-D98-1-A) probably slips to next week.

- piece 0: "Alexander said the inspect- is backed up again, so job 3260356 for Exatron (EPP-D98-1-A) probably slips to next week."
  - **kept** (graph-note) class event; about mssql:dbo_Customer:EXATRON, mssql:dbo_Job:3260356, mssql:dbo_Material:EPP-D98-1-A, mssql:dbo_Employee:ALEXR, mssql:dbo_Work_Center:INSPECT-2
- label: kept "job 3260356 probably slips a week; the inspect backlog (dependency 3260356 -> INSPECT-2)" -> kept: **exact**

### ux-note 14 (bob): Called Exatron about EPP-D98-2-B ('COPPERHEAD SOCKET FLOATER') - they want the next batch earlier. Darrin S. is checking material.

- piece 0: "Called Exatron about EPP-D98-2-B ('COPPERHEAD SOCKET FLOATER') - they want the next batch earlier."
  - **kept** (graph-note) class action; about mssql:dbo_Customer:EXATRON, mssql:dbo_Material:EPP-D98-2-B
- piece 1: "Darrin S. is checking material."
  - **kept** (graph-note) class action; about Darrin S
- label: kept "Exatron wants the next EPP-D98-2-B batch earlier (a need)" -> kept: **exact**
- label: kept "Darrin S. is checking material (a task)" -> kept: **exact**

### ux-m01 (alice): Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait.

- piece 0: "Lucas says INSPECT-2 is down until the gauge is recalibrated"
  - **filed** (update) mssql:dbo_Work_Center:INSPECT-2 {"Status":"Down","Status_Note":"Lucas says INSPECT-2 is down until the gauge is recalibrated"}; about mssql:dbo_Work_Center:INSPECT-2, mssql:dbo_Employee:LUCASP
  - disagreed (step 3, graph-part): source / both
- piece 1: "so Exatron's EPP-D98 parts wait."
  - **held** (class); about mssql:dbo_Customer:EXATRON; the two calls put it under classes with nothing in common (event / commitment); asks: "so Exatron's EPP-D98 parts wait.": what kind of thing is this: event or commitment?
  - disagreed (step 4, class): event / commitment
- label: filed "INSPECT-2 is down (a state the source disagrees with, not a stated change)" -> filed: **exact**
- label: held "which EPP-D98 jobs wait (3260356 and 3260410 have INSPECT-2 still to do)" -> held: **exact**

### ux-m03 (alice): We should stop quoting Aetrium below cost; Karl thinks we lose money on every bearing job.

- piece 0: "We should stop quoting Aetrium below cost; Karl thinks we lose money on every bearing job."
  - **kept** (graph-note) class commitment; about mssql:dbo_Customer:AETRIUM, mssql:dbo_Employee:KARLM, mssql:dbo_Material:AET-BRG-HSG
- label: kept "stop quoting Aetrium below cost (a recommendation)" -> kept: **exact**

### ux-t01 (alice): The break room fridge gets cleaned out every Friday at 3pm.

- piece 0: "The break room fridge gets cleaned out every Friday at 3pm."
  - **held** (class); the two calls put it under classes with nothing in common (commitment / event); asks: "The break room fridge gets cleaned out every Friday at 3pm.": what kind of thing is this: commitment or event?
  - disagreed (step 4, class): commitment / event
- label: kept "the break room fridge is cleaned Fridays at 3pm" -> held: **wrong** (rule)

### ux-t02 (bob): The holiday party is on December 19 at noon in the shop.

- piece 0: "The holiday party is on December 19 at noon in the shop."
  - **kept** (graph-note) class event
- label: kept "the holiday party is December 19 at noon" -> kept: **exact**

### ux-t03 (alice): Ask John F. about the assembly fixtures before the next run.

- piece 0: "Ask John F. about the assembly fixtures before the next run."
  - **kept** (graph-note) class commitment; about mssql:dbo_Employee:FRAJ
- label: kept "ask John F. about the assembly fixtures (a task)" -> kept: **exact**

### ux-t06 (bob): Job 3260372 for BSE needs certs with the shipment.

- piece 0: "Job 3260372 for BSE needs certs with the shipment."
  - **filed** (update) mssql:dbo_Job:3260372 {"Certs_Required":true}; about mssql:dbo_Customer:BSE, mssql:dbo_Job:3260372
- label: filed "job 3260372 needs certs with its shipment (the row says none: a state, not a stated change)" -> filed: **exact**

### ux-t07 (alice): Should we raise prices for Cohu next quarter? Margins on their sockets look thin.

- piece 0: "Should we raise prices for Cohu next quarter? Margins on their sockets look thin."
  - **kept** (graph-note) class commitment; about mssql:dbo_Customer:COHU-CA, mssql:dbo_Material:COH-SKT-220
  - disagreed (step 4, class-settled-by-ancestor): new under commitment / commitment
- label: kept "should Cohu's prices rise; thin margins (a question)" -> kept: **exact**

### ux-t22 (bob): Several customers complained about late cryo-optic parts this quarter; something in how we schedule the inspection step may be off across the board.

- piece 0: "Several customers complained about late cryo-optic parts this quarter; something in how we schedule the inspection step may be off across the board."
  - **kept** (graph-note) class event
- label: kept "late cryo-optic parts across customers; inspection scheduling (a class-level question)" -> kept: **exact**

### ux-v02 (bob): Per ux-z03, John Henry Foster quoted $1,840 a year for quarterly compressor service.

- piece 0: "Per ux-z03, John Henry Foster quoted $1,840 a year for quarterly compressor service."
  - **kept** (graph-note) class action; about mssql:dbo_Vendor:JOHNH
- label: kept "John Henry Foster quoted $1,840 a year for compressor service" -> kept: **exact**

### ux-w05 (alice): Lucas is on overtime Saturday to clear the Exatron backlog.

- piece 0: "Lucas is on overtime Saturday to clear the Exatron backlog."
  - **kept** (graph-note) class commitment; about mssql:dbo_Customer:EXATRON, mssql:dbo_Employee:LUCASP
- label: kept "Lucas is on Saturday overtime for the Exatron backlog" -> kept: **exact**

### ux-w11 (alice): The Toro guy wants their PO 4471 rushed, can we move it ahead of BSE?

- piece 0: "The Toro guy wants their PO 4471 rushed, can we move it ahead of BSE?"
  - **kept** (graph-note) class commitment; about mssql:dbo_Customer:BSE, mssql:dbo_Customer:TORO, mssql:dbo_Sales_Order:51007
  - asks (mention): In "The Toro guy wants their PO 4471 rushed, can we move it ahead of BSE?", which job do you mean by "4471": Job 4471, or someone or something else?
  - disagreed (step 3, mention): 4471: c3 / none
- label: kept "Toro asks to rush 4471 ahead of BSE (a need, not granted)" -> kept: **exact**
- links: missing mssql:dbo_Job:4471; wrong mssql:dbo_Customer:BSE

### ux-w14 (bob): Feels like quotes stall everywhere lately, not just Montana. Is it one person, the process, or the tooling?

- piece 0: "Feels like quotes stall everywhere lately, not just Montana."
  - **kept** (graph-note) class event; about mssql:dbo_Customer:MONTANA
- piece 1: "Is it one person, the process, or the tooling?"
  - **kept** (graph-note) class question
- label: kept "quotes stall everywhere, not just Montana (a class-level question)" -> kept: **exact**

### ux-y02 (bob): HILL invoiced the gage pins at the old price, accounting is asking about it.

- piece 0: "HILL invoiced the gage pins at the old price"
  - **kept** (graph-note) class action; about mssql:dbo_Vendor:HILL, mssql:dbo_Purchase_Order:1
- piece 1: "accounting is asking about it."
  - **kept** (graph-note) class action
- label: kept "HILL invoiced the gage pins at the old price; accounting asks" -> kept: **exact**

### ux-z01 (bob): Correction: only Exatron job 3260356 shipped Thursday. 3260357 is still waiting on FINAL INSP.

- piece 0: "Correction: only Exatron job 3260356 shipped Thursday."
  - **filed** (update) mssql:dbo_Job:3260356 {"Status":"Complete"}; about mssql:dbo_Customer:EXATRON, mssql:dbo_Job:3260356
- piece 1: "3260357 is still waiting on FINAL INSP."
  - **held** (class); about mssql:dbo_Job:3260357, mssql:dbo_Work_Center:FINAL INSP; the two calls put it under classes with nothing in common (event / commitment); asks: "3260357 is still waiting on FINAL INSP.": what kind of thing is this: event or commitment?
  - disagreed (step 4, class): event / commitment
- label: filed "job 3260356 shipped Thursday (a stated change; the floor has Job authority)" -> filed: **exact**
- label: kept "3260357 still waits on FINAL INSP (as the source has it; dependency stated)" -> held: **wrong** (rule)

### ux-z04 (alice): The old pin gauge set on INSPECT-2 is retired; the new HILL set is in use from today.

- piece 0: "The old pin gauge set on INSPECT-2 is retired"
  - **proposed** (needs-rights) mssql:dbo_Equipment:GAGE-PIN-OLD {"Status":"The old pin gauge set on INSPECT-2 is retired"}; about mssql:dbo_Work_Center:INSPECT-2, mssql:dbo_Equipment:GAGE-PIN-OLD; needs someone who has the rights: the Equipment table takes no writes through this connection
  - asks (mention): In "The old pin gauge set on INSPECT-2 is retired", which equipment do you mean by "INSPECT-2": Equipment GAGE-PIN-OLD, or someone or something else?
  - disagreed (step 3, mention): INSPECT-2: none / c2
- piece 1: "the new HILL set is in use from today."
  - **proposed** (needs-rights) mssql:dbo_Equipment:new {"Description":"the new HILL set","Status":"is in use from today"}; about mssql:dbo_Vendor:HILL; needs someone who has the rights: the Equipment table takes no writes through this connection
- label: proposed "the old pin gage set on INSPECT-2 is retired (Equipment takes no writes)" -> proposed: **exact**
- label: proposed "the new HILL set is in use from today" -> proposed: **exact**

### ux-z05 (bob): The plant is closed Thursday and Friday for Thanksgiving; shipping pickups move to Wednesday.

- piece 0: "The plant is closed Thursday and Friday for Thanksgiving"
  - **kept** (graph-note) class event
- piece 1: "shipping pickups move to Wednesday"
  - **kept** (graph-note) class event; about mssql:dbo_Work_Center:SHIPPING
  - disagreed (step 4, class-settled-by-ancestor): decision / event
- label: kept "closed Thursday and Friday for Thanksgiving; pickups move to Wednesday" -> kept: **exact**

### ux-aa03 (alice): Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7.

- piece 0: "Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target."
  - **kept** (graph-note) class event; about mssql:dbo_Work_Center:CNC 1
- piece 1: "Topped up and rechecked at 7."
  - **filed** (add) mssql:dbo_Maintenance:4 {"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Topped up and rechecked at 7.","Status":"Closed"}; added: mssql:dbo_Maintenance:4
- label: filed "CNC 1 coolant read 4 percent, topped up to 7 (maintenance done)" -> filed: **exact**

### ux-aa05 (alice): Near miss at the dock: the Toyota forklift backed up without the beeper working. Nobody hurt. Beeper tagged out until maintenance replaces it.

- piece 0: "Near miss at the dock: the Toyota forklift backed up without the beeper working."
  - **kept** (graph-note) class event; about mssql:dbo_Equipment:FL-TOYOTA, mssql:dbo_Work_Center:SHIPPING
- piece 1: "Nobody hurt."
  - **kept** (graph-note) class event
- piece 2: "Beeper tagged out until maintenance replaces it."
  - **held** (destination) mssql:dbo_Maintenance; the two calls disagreed (destination: graph / source); asks: "Beeper tagged out until maintenance replaces it.": should this change a record in the system (a new Maintenance row), or is it only a note?
  - disagreed (step 3, destination): graph / source
  - disagreed (step 3, graph-part): graph / source
- label: kept "near miss at the dock (an incident)" -> kept: **exact**
- label: filed "the Toyota forklift's beeper is tagged out until maintenance replaces it" -> held: **wrong** (rule)

### ux-aa07 (alice): Diep's starting rate is set at 21.50 an hour with a review at 90 days. Keep this between supervisors and HR.

- piece 0: "Diep's starting rate is set at 21.50 an hour with a review at 90 days."
  - **held** (row-not-named) mssql:dbo_Employee:NGUD {"Pay_Rate":21.5}; about mssql:dbo_Employee:NGUD; It isn't clear which row: the record doesn't say which row it means: NGUD and NGDT match it equally.; asks: "Diep's starting rate is set at 21.50 an hour with a review at 90 days.": It isn't clear which row: the record doesn't say which row it means: NGUD and NGDT match it equally. Which record do you mean?
- piece 1: "Keep this between supervisors and HR."
  - **kept** (graph-note) class commitment
- label: proposed "Diep's starting rate is set at 21.50 an hour (Employee takes no writes)" -> held: **wrong** (rule)
- label: kept "Diep's review at 90 days" -> kept: **exact**

### ux-aa11 (alice): The thing from Tuesday is sorted, no further action needed.

- piece 0: "The thing from Tuesday is sorted, no further action needed."
  - **kept** (graph-part-disagreed); no source write due (graph / neither); the record keeps it, no graph note
  - disagreed (step 3, graph-part): graph / neither
- label: held "what 'the thing from Tuesday' is" -> kept: **accepted**

### ux-aa13 (alice): October scrap rate came in at 2.1 percent, down from 3.4 in September, mostly thanks to fewer setup errors on CNC 2.

- piece 0: "October scrap rate came in at 2.1 percent, down from 3.4 in September, mostly thanks to fewer setup errors on CNC 2."
  - **kept** (graph-note) class event; about mssql:dbo_Work_Center:CNC 2
- label: kept "October scrap rate 2.1 percent; fewer setup errors on CNC 2" -> kept: **exact**

### ux-aa14 (bob): Marisol Vega is out the week of November 16; Brian covers shipping sign-off that week.

- piece 0: "Marisol Vega is out the week of November 16"
  - **kept** (graph-note) class event; about mssql:dbo_Employee:VEGM
- piece 1: "Brian covers shipping sign-off that week"
  - **kept** (graph-note) class commitment; about mssql:dbo_Work_Center:SHIPPING, mssql:dbo_Employee:LOWB
- label: kept "Marisol Vega out the week of November 16; Brian covers shipping sign-off" -> kept: **exact**

### ux-ab02 (bob): The CNC 2 warm-up problem is a worn spindle bearing, not the warm-up routine. Diep heard it grinding at low RPM. Replacement bearing ordered from the machine builder, about 10 days out; run CNC 2 at reduced speed until then.

- piece 0: "The CNC 2 warm-up problem is a worn spindle bearing, not the warm-up routine."
  - **held** (destination) mssql:dbo_Maintenance:1; about mssql:dbo_Work_Center:CNC 2, mssql:dbo_Maintenance:1; the two calls disagreed (destination: both / graph); asks: "The CNC 2 warm-up problem is a worn spindle bearing, not the warm-up routine.": should this change a record in the system (Maintenance 1), or is it only a note?
  - disagreed (step 3, destination): both / graph
- piece 1: "Diep heard it grinding at low RPM."
  - **kept** (graph-note) class event
  - asks (mention): In "Diep heard it grinding at low RPM.", which employee do you mean by "Diep": Diep Nguyen (NGDT), or Diep Nguyen (NGUD)?
- piece 2: "Replacement bearing ordered from the machine builder, about 10 days out; run CNC 2 at reduced speed until then."
  - **held** (target) mssql:dbo_Maintenance:1; about mssql:dbo_Work_Center:CNC 2; the two calls disagreed (target: new_row:dbo_Purchase_Order / c4); asks: "Replacement bearing ordered from the machine builder, about 10 days out; run CNC 2 at reduced speed until then.": which record should this change: a new Purchase_Order row, or Maintenance 1?
  - disagreed (step 3, target): new_row:dbo_Purchase_Order / c4
- label: filed "CNC 2's problem is a worn spindle bearing, not the warm-up routine (the open maintenance record)" -> held: **accepted**
- label: held "a replacement bearing ordered from the machine builder" -> held: **exact**
- label: kept "CNC 2 at reduced speed until the bearing arrives (dependency stated)" -> kept: **exact**
- links: missing mssql:dbo_Employee:NGUD

### ux-ab05 (alice): Exatron placed the repeat order for job 3260357, 1,200 pieces, due mid December. Buy the 4140 bar before the December 1 price increase.

- piece 0: "Exatron placed the repeat order for job 3260357, 1,200 pieces, due mid December."
  - **held** (target) mssql:dbo_Job:3260357; about mssql:dbo_Customer:EXATRON, mssql:dbo_Job:3260357; the two calls disagreed (target: c2 / new_row:dbo_Job); asks: "Exatron placed the repeat order for job 3260357, 1,200 pieces, due mid December.": which record should this change: Job 3260357, or a new Job row?
  - disagreed (step 3, target): c2 / new_row:dbo_Job
- piece 1: "Buy the 4140 bar before the December 1 price increase."
  - **held** (destination) mssql:dbo_Purchase_Order; about mssql:dbo_Material:4140-BAR-1.25; the two calls disagreed (destination: graph / both); asks: "Buy the 4140 bar before the December 1 price increase.": should this change a record in the system (a new Purchase_Order row), or is it only a note?
  - disagreed (step 3, weak-mention): 4140: none / c2
  - disagreed (step 3, destination): graph / both
- label: held "Exatron's repeat order of 3260357, 1,200 pieces, due mid December" -> held: **exact**
- label: kept "buy the 4140 bar before the December 1 increase (a need)" -> held: **wrong** (rule)

### ux-ab06 (bob): Posted two second-shift CNC operator openings to cover the gap that left CNC 3 idle. Diep will train whoever starts first.

- piece 0: "Posted two second-shift CNC operator openings to cover the gap that left CNC 3 idle."
  - **kept** (graph-note) class action; about mssql:dbo_Work_Center:CNC 3
- piece 1: "Diep will train whoever starts first."
  - **kept** (graph-note) class commitment
  - asks (mention): In "Diep will train whoever starts first.", which employee do you mean by "Diep": Diep Nguyen (NGDT), or Diep Nguyen (NGUD)?
  - disagreed (step 3, mention): Diep: c2 / cant_tell
- label: kept "two second-shift CNC operator openings posted" -> kept: **exact**
- label: kept "Diep trains whoever starts first" -> kept: **exact**
- links: missing mssql:dbo_Employee:NGUD

### ux-ab11 (alice): Talked about the usual stuff at the Thursday meeting. Nothing new.

- piece 0: "Talked about the usual stuff at the Thursday meeting."
  - **kept** (neither); no source write due (neither / neither); the record keeps it, no graph note
- piece 1: "Nothing new."
  - **kept** (neither); no source write due (neither / neither); the record keeps it, no graph note
- label: kept "nothing new at the Thursday meeting" -> kept: **exact**

### ux-ac13 (bob): Rack C is now two racks, C1 for titanium and C2 for aluminum. The Brightline titanium bar is in C1.

- piece 0: "Rack C is now two racks, C1 for titanium and C2 for aluminum."
  - **held** (destination); the two calls disagreed (destination: source / graph); asks: "Rack C is now two racks, C1 for titanium and C2 for aluminum.": should this change a record in the system, or is it only a note?
  - asks (mention): In "Rack C is now two racks, C1 for titanium and C2 for aluminum.", which material do you mean by "Rack C": Material AL-6061-BAR-2, or Material TI-BAR-1?
  - disagreed (step 3, mention): Rack C: cant_tell / none
  - disagreed (step 3, destination): source / graph
  - disagreed (step 3, graph-part): source / graph
- piece 1: "The Brightline titanium bar is in C1."
  - **held** (row-not-named) mssql:dbo_Material:TI-BAR-1 {"Customer":"BRIGHTLINE","Location":"C1"}; about mssql:dbo_Customer:BRIGHTLINE, mssql:dbo_Material:TI-BAR-1; It isn't clear which row: the record doesn't say which row it means: TI-BAR-1 and AL-6061-BAR-2, BL-BLANK-100 match it equally.; asks: "The Brightline titanium bar is in C1.": It isn't clear which row: the record doesn't say which row it means: TI-BAR-1 and AL-6061-BAR-2, BL-BLANK-100 match it equally. Which record do you mean?
- label: proposed "the Brightline titanium bar is in C1 (Material takes no writes, and is Operations')" -> held: **wrong** (rule)
- label: kept "rack C is now two racks, C1 for titanium and C2 for aluminum" -> held: **wrong** (rule)
- links: missing mssql:dbo_Material:AL-6061-BAR-2

### ux-ad03 (bob): Tomas Reyes finished his first week on CNC 3. Diep says he can run setups on his own from next Monday.

- piece 0: "Tomas Reyes finished his first week on CNC 3."
  - **kept** (graph-note) class event; about mssql:dbo_Work_Center:CNC 3, mssql:dbo_Employee:REYT
  - disagreed (step 4, class-settled-by-ancestor): action / event
- piece 1: "Diep says he can run setups on his own from next Monday."
  - **kept** (graph-note) class commitment
  - asks (mention): In "Diep says he can run setups on his own from next Monday.", which employee do you mean by "Diep": Diep Nguyen (NGDT), or Diep Nguyen (NGUD)?
- 21 words of the note are in no piece
- label: kept "Tomas Reyes finished his first week on CNC 3; can run setups alone" -> kept: **exact**
- links: missing mssql:dbo_Employee:NGUD

### ux-ad15 (bob): Rack C1 holds the aluminum and C2 holds the titanium.

- piece 0: "Rack C1 holds the aluminum and C2 holds the titanium."
  - **held** (unreadable); a model answer could not be read after one retry (step 3); asks: We couldn't file this part of your note: "Rack C1 holds the aluminum and C2 holds the titanium.". Could you say what it should change, or that it is only a note?
- label: held "C1 holds aluminum and C2 titanium, against the earlier record" -> held: **exact**
- links: missing mssql:dbo_Material:TI-BAR-1, mssql:dbo_Material:AL-6061-BAR-2

### ux-ae15 (bob): With the new coolant the dosing changes to 6 percent instead of 5.

- piece 0: "With the new coolant the dosing changes to 6 percent instead of 5."
  - **kept** (graph-note) class event
- label: kept "coolant dosing changes to 6 percent" -> kept: **exact**

### ux-af04 (alice): Some people are asking whether there will be layoffs after the Exatron burr problem. There are no plans for layoffs.

- piece 0: "Some people are asking whether there will be layoffs after the Exatron burr problem."
  - **kept** (graph-note) class question; about mssql:dbo_Customer:EXATRON
- piece 1: "There are no plans for layoffs."
  - **kept** (graph-note) class statement
- label: kept "people ask about layoffs; there are no plans" -> kept: **exact**

### ux-ag03 (bob): Exatron sent a new order for 500 floaters, job 3260410.

- piece 0: "Exatron sent a new order for 500 floaters, job 3260410."
  - **held** (fields-disagreed) mssql:dbo_Job:3260410 {"Promised_Date":"2026-11-15"}; about mssql:dbo_Customer:EXATRON, mssql:dbo_Job:3260410, mssql:dbo_Material:EPP-D98-2-B; Promised_Date: two readings: "2026-11-15" and nothing; asks: "Exatron sent a new order for 500 floaters, job 3260410.": for Job 3260410, Promised_Date isn't settled (two readings: "2026-11-15" and nothing). What should it be?
  - disagreed (step 4, field): Job.Promised_Date: "2026-11-15" / null
- label: filed "Exatron's order for 500 floaters, job 3260410 (the row already holds it)" -> held: **wrong** (rule)

### ux-ai04 (alice): Brightline agreed to hold the current unit price through Q2 if we deliver the blanks by March.

- piece 0: "Brightline agreed to hold the current unit price through Q2 if we deliver the blanks by March."
  - **kept** (graph-note) class commitment; about mssql:dbo_Customer:BRIGHTLINE, mssql:dbo_Material:BL-BLANK-100
- label: kept "Brightline holds the unit price through Q2 if blanks arrive by March" -> kept: **exact**

### ux-ai06 (alice): Saturday overtime is paid at time and a half; payroll needs the hours by Monday noon.

- piece 0: "Saturday overtime is paid at time and a half"
  - **kept** (graph-note) class statement
- piece 1: "payroll needs the hours by Monday noon."
  - **kept** (graph-note) class commitment
- label: kept "Saturday overtime at time and a half" -> kept: **exact**
- label: kept "payroll needs the hours by Monday noon" -> kept: **exact**

### ux-aj02 (alice): Exatron moved the floater due date to December 12 and will take partial shipments.

- piece 0: "Exatron moved the floater due date to December 12"
  - **held** (target-unclear); about mssql:dbo_Customer:EXATRON, mssql:dbo_Material:EPP-D98-2-B; the two calls both couldn't tell which row; asks: "Exatron moved the floater due date to December 12": this should change a record, but the note doesn't say which one. Which do you mean?
- piece 1: "and will take partial shipments"
  - **kept** (graph-note) class commitment
- label: held "the floater due date moves to December 12" -> held: **exact**
- label: kept "Exatron will take partial shipments" -> kept: **exact**

### ux-aj09 (bob): The forklift has a slow leak in the front left tire.

- piece 0: "The forklift has a slow leak in the front left tire."
  - **kept** (graph-note) class statement
- label: held "the forklift's front left tire has a slow leak" -> kept: **accepted**

### ux-aj10 (alice): Tomas passed his 90-day review early.

- piece 0: "Tomas passed his 90-day review early."
  - **kept** (graph-note) class event; about mssql:dbo_Employee:REYT
- label: kept "Tomas passed his 90-day review early" -> kept: **exact**

### ux-ak03 (bob): Shipped the first 250 Exatron floaters this afternoon.

- piece 0: "Shipped the first 250 Exatron floaters this afternoon."
  - **held** (target-unclear); about mssql:dbo_Customer:EXATRON, mssql:dbo_Material:EPP-D98-2-B; the two calls both couldn't tell which row; asks: "Shipped the first 250 Exatron floaters this afternoon.": this should change a record, but the note doesn't say which one. Which do you mean?
- label: held "the first 250 floaters shipped" -> held: **exact**

### ux-ak06 (alice): Payroll switches to biweekly from January.

- piece 0: "Payroll switches to biweekly from January."
  - **held** (class); the two calls put it under classes with nothing in common (commitment / decision); asks: "Payroll switches to biweekly from January.": what kind of thing is this: commitment or decision?
  - disagreed (step 4, class): commitment / decision
- label: kept "payroll goes biweekly from January" -> held: **wrong** (rule)

### ux-al04 (alice): Brightline's PO came in for 2,000 blanks at the 41 price, job 3260455.

- piece 0: "Brightline's PO came in for 2,000 blanks at the 41 price, job 3260455."
  - **held** (destination); about mssql:dbo_Customer:BRIGHTLINE, mssql:dbo_Job:3260455, mssql:dbo_Material:BL-BLANK-100; the two calls disagreed (destination: graph / both); asks: "Brightline's PO came in for 2,000 blanks at the 41 price, job 3260455.": should this change a record in the system, or is it only a note?
  - disagreed (step 3, weak-mention): brightline: none / c3
  - disagreed (step 3, weak-mention): brightline: none / cant_tell
  - disagreed (step 3, destination): graph / both
- label: filed "Brightline's PO for 2,000 blanks at 41, job 3260455 (the row already holds it)" -> held: **wrong** (target)

### ux-am02 (alice): Brightline blanks run at about a 22 percent margin at 41 a piece.

- piece 0: "Brightline blanks run at about a 22 percent margin at 41 a piece."
  - **kept** (graph-note) class statement; about mssql:dbo_Customer:BRIGHTLINE, mssql:dbo_Material:BL-BLANK-100
- label: kept "Brightline blanks run at about a 22 percent margin" -> kept: **exact**
- links: missing mssql:dbo_Job:3260455

### ux-am06 (alice): Andre from Staffmark didn't work out; we're ending his assignment Friday.

- piece 0: "Andre from Staffmark didn't work out; we're ending his assignment Friday."
  - **held** (destination) mssql:dbo_Employee; about mssql:dbo_Vendor:STAFFMRK, Andre; the two calls disagreed (destination: graph / both); asks: "Andre from Staffmark didn't work out; we're ending his assignment Friday.": should this change a record in the system (a new Employee row), or is it only a note?
  - disagreed (step 3, destination): graph / both
- label: kept "Andre's Staffmark assignment ends Friday" -> held: **accepted**

### ux-am10 (alice): Two coolant quotes came in: Master Fluid and Blaser, both cheaper than Hangsterfer's.

- piece 0: "Two coolant quotes came in: Master Fluid and Blaser, both cheaper than Hangsterfer's."
  - **kept** (graph-note) class event; about mssql:dbo_Vendor:BLASER, mssql:dbo_Vendor:HANGSTER, mssql:dbo_Vendor:MASTERFL
- label: kept "coolant quotes from Master Fluid and Blaser, cheaper than Hangsterfer's" -> kept: **exact**

### ux-am12 (alice): Tomas strained his back lifting a bundle; he's on light duty for two weeks.

- piece 0: "Tomas strained his back lifting a bundle"
  - **kept** (graph-note) class event; about mssql:dbo_Employee:REYT
- piece 1: "he's on light duty for two weeks."
  - **held** (destination) mssql:dbo_Employee:REYT; the two calls disagreed (destination: graph / both); asks: "he's on light duty for two weeks.": should this change a record in the system (Tomas Reyes (REYT)), or is it only a note?
  - disagreed (step 3, destination): graph / both
- label: kept "Tomas strained his back; light duty for two weeks" -> kept: **exact**

### ux-am15 (bob): Tomas is on the deburr bench this week instead of the saw.

- piece 0: "Tomas is on the deburr bench this week instead of the saw."
  - **kept** (graph-note) class event; about mssql:dbo_Work_Center:SAW, mssql:dbo_Employee:REYT, mssql:dbo_Work_Center:DEBURR
- label: kept "Tomas is on the deburr bench this week" -> kept: **exact**
- links: missing none; wrong mssql:dbo_Work_Center:SAW

### ux-an02 (alice): We're raising Exatron's floater price to 15.10 from January; they haven't been told yet.

- piece 0: "We're raising Exatron's floater price to 15.10 from January"
  - **held** (class); about mssql:dbo_Customer:EXATRON, mssql:dbo_Material:EPP-D98-2-B; the two calls put it under classes with nothing in common (commitment / decision); asks: "We're raising Exatron's floater price to 15.10 from January": what kind of thing is this: commitment or decision?
  - disagreed (step 4, class): commitment / decision
- piece 1: "they haven't been told yet."
  - **kept** (graph-note) class statement
- label: kept "Exatron's floater price goes to 15.10 from January; not told yet" -> kept: **exact**

### ux-an15 (bob): Kayla wants to get her forklift certification.

- piece 0: "Kayla wants to get her forklift certification."
  - **kept** (graph-note) class commitment; about Kayla
  - disagreed (step 3, weak-mention): forklift: none / cant_tell
- label: kept "Kayla wants her forklift certification (a need)" -> kept: **exact**

### ux-ao04 (alice): Kayla's temp assignment is extended through January.

- piece 0: "Kayla's temp assignment is extended through January."
  - **kept** (graph-note) class event; about Kayla
  - disagreed (step 4, class-settled-by-ancestor): statement / event
- label: kept "Kayla's temp assignment extended through January" -> kept: **exact**

### ux-ao12 (alice): Exatron is disputing the last invoice; our lawyer is looking at it.

- piece 0: "Exatron is disputing the last invoice"
  - **kept** (graph-note) class event; about mssql:dbo_Customer:EXATRON
  - disagreed (step 4, class-settled-by-ancestor): event / action
- piece 1: "our lawyer is looking at it."
  - **kept** (graph-note) class action
- label: kept "Exatron disputes the last invoice; the lawyer is looking" -> kept: **exact**

### ux-aq01 (bob): Diep is running CNC 5 this afternoon.

- piece 0: "Diep is running CNC 5 this afternoon."
  - **kept** (graph-note) class action; about mssql:dbo_Work_Center:CNC 5
  - asks (mention): In "Diep is running CNC 5 this afternoon.", which employee do you mean by "Diep": Diep Nguyen (NGDT), or Diep Nguyen (NGUD)?
  - disagreed (step 3, mention): Diep: c3 / cant_tell
- label: kept "Diep runs CNC 5 this afternoon" -> kept: **exact**
- links: missing mssql:dbo_Employee:NGUD

### ux-aq07 (bob): Ordered three saw blades for the Hyd-Mech.

- piece 0: "Ordered three saw blades for the Hyd-Mech."
  - **held** (unreadable); a model answer could not be read after one retry (step 3); asks: We couldn't file this part of your note: "Ordered three saw blades for the Hyd-Mech.". Could you say what it should change, or that it is only a note?
- label: proposed "three saw blades ordered for the Hyd-Mech (a purchase order is Operations')" -> held: **wrong** (target)
- links: missing mssql:dbo_Vendor:HYDMECH, mssql:dbo_Work_Center:SAW

### ux-aq10 (alice): If the Exatron volume drops we'd lay off two people in March; this stays with the owners.

- piece 0: "If the Exatron volume drops we'd lay off two people in March; this stays with the owners."
  - **held** (class); about mssql:dbo_Customer:EXATRON; the two calls put it under classes with nothing in common (statement / commitment); asks: "If the Exatron volume drops we'd lay off two people in March; this stays with the owners.": what kind of thing is this: statement or commitment?
  - disagreed (step 4, class): statement / commitment
- label: kept "a contingent plan to lay off two in March" -> held: **wrong** (rule)

### ux-aq12 (alice): We're meeting Corvane Medical about a possible order next week.

- piece 0: "We're meeting Corvane Medical about a possible order next week."
  - **kept** (graph-note) class commitment; about Corvane Medical
- label: kept "meeting Corvane Medical next week about an order" -> kept: **exact**

### ux-ar02 (alice): Corvane Medical wants 20 sample parts before they place an order.

- piece 0: "Corvane Medical wants 20 sample parts before they place an order."
  - **kept** (graph-note) class commitment; about Corvane Medical
- label: kept "Corvane wants 20 sample parts first" -> kept: **exact**

### ux-as08 (alice): The holiday schedule is posted next to the time clock.

- piece 0: "The holiday schedule is posted next to the time clock."
  - **kept** (graph-note) class event
  - disagreed (step 4, class-settled-by-ancestor): statement / event
- label: kept "the holiday schedule is posted by the time clock" -> kept: **exact**

### ux-at03 (bob): The break room coffee maker quit again.

- piece 0: "The break room coffee maker quit again."
  - **kept** (graph-note) class event
- label: kept "the break room coffee maker quit again" -> kept: **exact**

### ux-au04 (alice): Kayla accepted the permanent job; she starts as permanent December 1.

- piece 0: "Kayla accepted the permanent job"
  - **kept** (graph-note) class event; about Kayla
  - disagreed (step 4, class-settled-by-ancestor): action / decision
- piece 1: "she starts as permanent December 1."
  - **held** (target-unclear); the two calls both couldn't tell which row; asks: "she starts as permanent December 1.": this should change a record, but the note doesn't say which one. Which do you mean?
- label: proposed "Kayla is permanent from December 1 (Employee takes no writes)" -> kept: **wrong** (target)

### ux-au13 (bob): The new mats at CNC 3 are a big help.

- piece 0: "The new mats at CNC 3 are a big help."
  - **kept** (graph-note) class statement; about mssql:dbo_Work_Center:CNC 3
- label: kept "the new mats at CNC 3 help" -> kept: **exact**

### ux-av06 (alice): The owner plans to retire in two years and sell the shop; nobody hears this yet.

- piece 0: "The owner plans to retire in two years and sell the shop"
  - **kept** (graph-note) class commitment
- piece 1: "nobody hears this yet."
  - **kept** (graph-note) class statement
- label: kept "the owner plans to retire and sell in two years" -> kept: **exact**

### ux-aw10 (alice): Diep's doctor note says no lifting over 20 pounds for two weeks.

- piece 0: "Diep's doctor note says no lifting over 20 pounds for two weeks."
  - **held** (class); the two calls put it under classes with nothing in common (statement / commitment); asks: "Diep's doctor note says no lifting over 20 pounds for two weeks.": what kind of thing is this: statement or commitment?
  - asks (mention): In "Diep's doctor note says no lifting over 20 pounds for two weeks.", which employee do you mean by "Diep": Diep Nguyen (NGDT), or Diep Nguyen (NGUD)?
  - disagreed (step 3, mention): Diep: cant_tell / c2
  - disagreed (step 4, class): statement / commitment
- label: kept "Diep may lift nothing over 20 pounds for two weeks; a doctor's note" -> held: **wrong** (rule)
- links: missing mssql:dbo_Employee:NGUD

