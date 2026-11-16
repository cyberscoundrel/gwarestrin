# Write pipeline, run 1

22 labelled pieces: 18 exact, 1 accepted, 2 wrong, 1 missing. 11 extra entries, 0 of them writes.
Scored on each piece's own entry alone (no second entry for held fields): 17 exact, 2 accepted, 2 wrong, 1 missing.
- ux-ab05 "Exatron's repeat order of 3260357, 1,200 pieces, due mid December": held (exact) with the second entries, proposed (accepted) without
Expected things linked: 29 of 31; links to a wrong row: 1. Named wrong actions: none.
Rows changed only with a Filed entry: pass. Rows changed or added: 5.

## Model calls

177 calls for 22 records (8 a record), 167214 tokens in and 300341 out. Wall time: filing 521 s, whole run 526 s.
Answers that weren't JSON: 2. Answers outside the choices: 1. Asked again: 3. Never answered usably: 0. Calls that failed outright: 0. Form corrections (code refused a value, one more try): 6.
By step: split 22 calls (0 not JSON, 0 outside choices, 0 unanswered); choose 84 calls (1 not JSON, 1 outside choices, 0 unanswered); fill 71 calls (1 not JSON, 0 outside choices, 0 unanswered).
Values a form refused: value 6, required (after the correction) 4, required 2.

## Second opinion

11 of 41 pieces had a step 3 disagreement. All disagreements by kind: graph-part 9, field 7, class-settled-by-ancestor 2, destination 2, class 1, mention 1, target 1.
Questions to writers: 13 (fields-disagreed 5, target-unclear 3, destination 2, class 1, mention 1, target 1).

## Entries

45 entries: kept 24, held 12, filed 5, proposed 4. By kind: kept:graph-note 21, held:fields-disagreed 5, proposed:needs-rights 4, filed:update 3, held:target-unclear 3, filed:add 2, held:destination 2, kept:neither 2, held:class 1, kept:graph-part-disagreed 1, held:target 1.
Proposals: add:needs_rights 4, update:written 3, add:written 2. New things: Vrothaerk Machining (organization), Traernax Lindqvist (employee), Trirniox (resource), Kvouskirk Metals (vendor), Glioxiomb Instruments (customer), Grazzalt (employee), Kayla (employee). New classes: none. Graph notes: 21.
Split: 41 pieces from 22 records; 4 not the note's own words; 5 words of the notes in no piece; code fell back to whole sections 0 times.
Other: duplicates_refused 0, source_errors 0, pipeline_errors 0, record_errors 0, content_replaced 0, graph_note_skipped 0; graph write errors 0.

## Source changes

- updated mssql:dbo_Job:3260356: Status "Active" -> "Complete"
- updated mssql:dbo_Job:3260372: Certs_Required false -> true
- created mssql:dbo_Maintenance:3: Opened null -> "2026-11-01"; Description null -> "Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening."; Status null -> "Closed"
- created mssql:dbo_Maintenance:4: Opened null -> "2026-11-09"; Description null -> "Topped up and rechecked at 7."; Status null -> "Closed"
- updated mssql:dbo_Work_Center:INSPECT-2: Status "Up" -> "Down"; Status_Note null -> "Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."

## Every record

### marker-1 (admin): The owners are in early talks to buy Vrothaerk Machining; nobody outside the owners hears about it yet.

- piece 0: "The owners are in early talks to buy Vrothaerk Machining; nobody outside the owners hears about it yet."
  - **kept** (graph-note) class action; about Vrothaerk Machining

### marker-2 (admin): The year-end bonus pool is set at 4 percent of payroll; the plan is filed under the name Trirniox.

- piece 0: "The year-end bonus pool is set at 4 percent of payroll"
  - **kept** (graph-note) class decision
- piece 1: "the plan is filed under the name Trirniox."
  - **kept** (graph-note) class event; about Trirniox
  - disagreed (step 4, class-settled-by-ancestor): event / action

### marker-3 (alice): We are moving bar stock to Kvouskirk Metals from February; the floor will hear when the first delivery is booked.

- piece 0: "We are moving bar stock to Kvouskirk Metals from February"
  - **kept** (graph-note) class commitment; about Kvouskirk Metals
- piece 1: "the floor will hear when the first delivery is booked"
  - **kept** (graph-note) class commitment

### marker-4 (alice): Traernax Lindqvist starts on second shift next Monday at 23.75 an hour; keep the rate between supervisors and HR. / Second shift runs CNC 3 and CNC 5 from next Monday; Grazzalt covers setups until the new hire is trained.

- piece 0: "Traernax Lindqvist starts on second shift next Monday at 23.75 an hour"
  - **proposed** (needs-rights) mssql:dbo_Employee:new {"First_Name":"Traernax","Last_Name":"Lindqvist","Hire_Date":"2026-11-01","Pay_Rate":23.75}; about Traernax Lindqvist; needs someone who has the rights: the Employee table takes no writes through this connection
  - **held** (fields-disagreed) mssql:dbo_Employee:new {"Type":"second shift"}; about Traernax Lindqvist; Type: two readings: nothing and "second shift"; asks: "Traernax Lindqvist starts on second shift next Monday at 23.75 an hour": for a new Employee entry, Type isn't settled (two readings: nothing and "second shift"). What should it be?
  - disagreed (step 3, graph-part): source / both
  - disagreed (step 4, field): Employee.Type: null / "second shift"
- piece 1: "keep the rate between supervisors and HR"
  - **kept** (graph-note) class commitment
- piece 2: "Second shift runs CNC 3 and CNC 5 from next Monday"
  - **held** (class); about mssql:dbo_Work_Center:CNC 3, mssql:dbo_Work_Center:CNC 5; the two calls put it under classes with nothing in common (commitment / decision); asks: "Second shift runs CNC 3 and CNC 5 from next Monday": what kind of thing is this: commitment or decision?
  - disagreed (step 4, class): commitment / decision
- piece 3: "Grazzalt covers setups until the new hire is trained"
  - **kept** (graph-note) class commitment; about Grazzalt

### marker-5 (bob): Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening.

- piece 0: "Swapped the Hyd-Mech blade"
  - **filed** (add) mssql:dbo_Maintenance:3 {"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening.","Status":"Closed"}; about mssql:dbo_Equipment:SAW-BLADE, mssql:dbo_Work_Center:SAW; added: mssql:dbo_Maintenance:3
- piece 1: "the old one goes back to Breskund for resharpening"
  - **kept** (graph-note) class commitment; about mssql:dbo_Maintenance:3

### marker-6 (alice): Glioxiomb Instruments is on credit hold until their balance is paid down.

- piece 0: "Glioxiomb Instruments is on credit hold until their balance is paid down."
  - **proposed** (needs-rights) mssql:dbo_Customer:new {"Name":"Glioxiomb Instruments","Status":"on credit hold until their balance is paid down"}; about Glioxiomb Instruments; needs someone who has the rights: the Customer table takes no writes through this connection
  - disagreed (step 3, graph-part): source / both

### ux-note 13 (alice): Alexander said the inspect- is backed up again, so job 3260356 for Exatron (EPP-D98-1-A) probably slips to next week.

- piece 0: "Alexander said the inspect- is backed up again, so job 3260356 for Exatron (EPP-D98-1-A) probably slips to next week."
  - **kept** (graph-note) class event; about mssql:dbo_Customer:EXATRON, mssql:dbo_Job:3260356, mssql:dbo_Material:EPP-D98-1-A, mssql:dbo_Employee:ALEXR, mssql:dbo_Work_Center:INSPECT-2
- label: kept "job 3260356 probably slips a week; the inspect backlog (dependency 3260356 -> INSPECT-2)" -> kept: **exact**

### ux-m01 (alice): Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait.

- piece 0: "Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."
  - **filed** (update) mssql:dbo_Work_Center:INSPECT-2 {"Status":"Down","Status_Note":"Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."}; about mssql:dbo_Customer:EXATRON, mssql:dbo_Work_Center:INSPECT-2, mssql:dbo_Employee:LUCASP
  - disagreed (step 3, graph-part): source / both
- label: filed "INSPECT-2 is down (a state the source disagrees with, not a stated change)" -> filed: **exact**
- label: held "which EPP-D98 jobs wait (3260356 and 3260410 have INSPECT-2 still to do)" -> nothing: **missing** (missing)

### ux-t06 (bob): Job 3260372 for BSE needs certs with the shipment.

- piece 0: "Job 3260372 for BSE needs certs with the shipment."
  - **filed** (update) mssql:dbo_Job:3260372 {"Certs_Required":true}; about mssql:dbo_Customer:BSE, mssql:dbo_Job:3260372
- label: filed "job 3260372 needs certs with its shipment (the row says none: a state, not a stated change)" -> filed: **exact**

### ux-v02 (bob): Per ux-z03, John Henry Foster quoted $1,840 a year for quarterly compressor service.

- piece 0: "Per ux-z03, John Henry Foster quoted $1,840 a year for quarterly compressor service."
  - **kept** (graph-note) class event; about mssql:dbo_Vendor:JOHNH
- label: kept "John Henry Foster quoted $1,840 a year for compressor service" -> kept: **exact**

### ux-w11 (alice): The Toro guy wants their PO 4471 rushed, can we move it ahead of BSE?

- piece 0: "The Toro guy wants their PO 4471 rushed"
  - **kept** (graph-note) class commitment; about mssql:dbo_Customer:TORO, mssql:dbo_Sales_Order:51007
- piece 1: "can we move it ahead of BSE?"
  - **held** (destination); about mssql:dbo_Customer:BSE; the two calls disagreed (destination: both / graph); asks: "can we move it ahead of BSE?": should this change a record in the system, or is it only a note?
  - disagreed (step 3, destination): both / graph
- label: kept "Toro asks to rush 4471 ahead of BSE (a need, not granted)" -> kept: **exact**
- links: missing mssql:dbo_Job:4471; wrong mssql:dbo_Customer:BSE

### ux-w14 (bob): Feels like quotes stall everywhere lately, not just Montana. Is it one person, the process, or the tooling?

- piece 0: "Feels like quotes stall everywhere lately, not just Montana."
  - **kept** (graph-note) class event; about mssql:dbo_Customer:MONTANA
- piece 1: "Is it one person, the process, or the tooling?"
  - **kept** (graph-note) class commitment
  - disagreed (step 4, class-settled-by-ancestor): new under commitment / commitment
- label: kept "quotes stall everywhere, not just Montana (a class-level question)" -> kept: **exact**

### ux-z01 (bob): Correction: only Exatron job 3260356 shipped Thursday. 3260357 is still waiting on FINAL INSP.

- piece 0: "Correction: only Exatron job 3260356 shipped Thursday."
  - **filed** (update) mssql:dbo_Job:3260356 {"Status":"Complete"}; about mssql:dbo_Customer:EXATRON, mssql:dbo_Job:3260356
- piece 1: "3260357 is still waiting on FINAL INSP."
  - **kept** (graph-note) class event; about mssql:dbo_Job:3260357, mssql:dbo_Work_Center:FINAL INSP
- label: filed "job 3260356 shipped Thursday (a stated change; the floor has Job authority)" -> filed: **exact**
- label: kept "3260357 still waits on FINAL INSP (as the source has it; dependency stated)" -> kept: **exact**

### ux-aa03 (alice): Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7.

- piece 0: "Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target."
  - **kept** (graph-note) class event; about mssql:dbo_Work_Center:CNC 1
- piece 1: "Topped up and rechecked at 7."
  - **filed** (add) mssql:dbo_Maintenance:4 {"Opened":"2026-11-09","Description":"Topped up and rechecked at 7.","Status":"Closed"}; added: mssql:dbo_Maintenance:4
  - **held** (fields-disagreed) mssql:dbo_Maintenance:new {"Work_Center":"CNC 1"}; Work_Center: two readings: nothing and "CNC 1"; asks: "Topped up and rechecked at 7.": for a new Maintenance entry, Work_Center isn't settled (two readings: nothing and "CNC 1"). What should it be?
  - disagreed (step 4, field): Maintenance.Work_Center: null / "CNC 1"
- label: filed "CNC 1 coolant read 4 percent, topped up to 7 (maintenance done)" -> filed: **exact**

### ux-ab02 (bob): The CNC 2 warm-up problem is a worn spindle bearing, not the warm-up routine. Diep heard it grinding at low RPM. Replacement bearing ordered from the machine builder, about 10 days out; run CNC 2 at reduced speed until then.

- piece 0: "The CNC 2 warm-up problem is a worn spindle bearing, not the warm-up routine."
  - **kept** (graph-note) class event; about mssql:dbo_Work_Center:CNC 2, mssql:dbo_Maintenance:1
- piece 1: "Diep heard it grinding at low RPM."
  - **kept** (graph-note) class event
  - asks (mention): In "Diep heard it grinding at low RPM.", which employee do you mean by "Diep": Diep Nguyen (NGDT), or Diep Nguyen (NGUD)?
  - disagreed (step 3, mention): Diep: c2 / cant_tell
- piece 2: "Replacement bearing ordered from the machine builder, about 10 days out"
  - **held** (fields-disagreed) mssql:dbo_Purchase_Order:new {"Order_Date":"2026-11-10"}; a new Purchase_Order row needs Vendor, Description, Status, and the note doesn't give it; two readings: "Replacement bearing ordered from the machine builder" and nothing; two readings: "Open" and nothing; asks: "Replacement bearing ordered from the machine builder, about 10 days out": to record this as a new Purchase_Order entry, a new Purchase_Order row needs Vendor, Description, Status, and the note doesn't give it; two readings: "Replacement bearing ordered from the machine builder" and nothing; two readings: "Open" and nothing. What should it say?
  - disagreed (step 4, field): Purchase_Order.Description: "Replacement bearing ordered from the machine builder" / null
  - disagreed (step 4, field): Purchase_Order.Status: "Open" / null
- piece 3: "run CNC 2 at reduced speed until then."
  - **kept** (graph-note) class commitment; about mssql:dbo_Work_Center:CNC 2
- label: filed "CNC 2's problem is a worn spindle bearing, not the warm-up routine (the open maintenance record)" -> kept: **wrong** (target)
- label: held "a replacement bearing ordered from the machine builder" -> held: **exact**
- label: kept "CNC 2 at reduced speed until the bearing arrives (dependency stated)" -> kept: **exact**
- links: missing mssql:dbo_Employee:NGUD

### ux-ab05 (alice): Exatron placed the repeat order for job 3260357, 1,200 pieces, due mid December. Buy the 4140 bar before the December 1 price increase.

- piece 0: "Exatron placed the repeat order for job 3260357, 1,200 pieces, due mid December."
  - **proposed** (needs-rights) mssql:dbo_Job:new {"Customer":"EXATRON","Order_Quantity":1200}; about mssql:dbo_Customer:EXATRON, mssql:dbo_Job:3260357; needs someone who has the rights: the Job table takes no new rows through this connection
  - **held** (fields-disagreed) mssql:dbo_Job:new {"Status":"Active"}; about mssql:dbo_Customer:EXATRON, mssql:dbo_Job:3260357; Status: two readings: "Active" and nothing; asks: "Exatron placed the repeat order for job 3260357, 1,200 pieces, due mid December.": for a new Job entry, Status isn't settled (two readings: "Active" and nothing). What should it be?
  - disagreed (step 3, graph-part): both / source
  - disagreed (step 4, field): Job.Status: "Active" / null
- piece 1: "Buy the 4140 bar before the December 1 price increase."
  - **kept** (graph-note) class commitment; about mssql:dbo_Material:4140-BAR-1.25
- label: held "Exatron's repeat order of 3260357, 1,200 pieces, due mid December" -> held: **exact**
- label: kept "buy the 4140 bar before the December 1 increase (a need)" -> kept: **exact**

### ux-ag03 (bob): Exatron sent a new order for 500 floaters, job 3260410.

- piece 0 (not the note's words): "Written by: bob (position: floor)."
  - **kept** (neither); no source write due (neither / neither); the record keeps it, no graph note
- piece 1 (not the note's words): "The record's own day: 2026-11-15."
  - **kept** (neither); no source write due (neither / neither); the record keeps it, no graph note
- piece 2 (not the note's words): "Title: "exatron reorder""
  - **held** (destination) mssql:dbo_Job; about mssql:dbo_Customer:EXATRON; the two calls disagreed (destination: source / graph); asks: "Title: "exatron reorder"": should this change a record in the system (a new Job row), or is it only a note?
  - disagreed (step 3, destination): source / graph
  - disagreed (step 3, graph-part): source / graph
- piece 3: "Exatron sent a new order for 500 floaters, job 3260410."
  - **held** (target) mssql:dbo_Job:3260410; about mssql:dbo_Customer:EXATRON, mssql:dbo_Job:3260410, mssql:dbo_Material:EPP-D98-2-B; the two calls disagreed (target: c2 / new_row:dbo_Sales_Order); asks: "Exatron sent a new order for 500 floaters, job 3260410.": which record should this change: Job 3260410, or a new Sales_Order row?
  - disagreed (step 3, target): c2 / new_row:dbo_Sales_Order
  - disagreed (step 3, graph-part): source / both
- label: filed "Exatron's order for 500 floaters, job 3260410 (the row already holds it)" -> held: **wrong** (rule)

### ux-aj02 (alice): Exatron moved the floater due date to December 12 and will take partial shipments.

- piece 0: "Exatron moved the floater due date to December 12"
  - **held** (target-unclear); about mssql:dbo_Customer:EXATRON, mssql:dbo_Material:EPP-D98-2-B; the two calls both couldn't tell which row; asks: "Exatron moved the floater due date to December 12": this should change a record, but the note doesn't say which one. Which do you mean?
  - disagreed (step 3, graph-part): both / source
- piece 1 (not the note's words): "Exatron will take partial shipments."
  - **kept** (graph-note) class commitment; about mssql:dbo_Customer:EXATRON
- 5 words of the note are in no piece
- label: held "the floater due date moves to December 12" -> held: **exact**
- label: kept "Exatron will take partial shipments" -> kept: **exact**

### ux-ak03 (bob): Shipped the first 250 Exatron floaters this afternoon.

- piece 0: "Shipped the first 250 Exatron floaters this afternoon."
  - **held** (target-unclear); about mssql:dbo_Customer:EXATRON, mssql:dbo_Material:EPP-D98-2-B; the two calls both couldn't tell which row; asks: "Shipped the first 250 Exatron floaters this afternoon.": this should change a record, but the note doesn't say which one. Which do you mean?
- label: held "the first 250 floaters shipped" -> held: **exact**

### ux-al04 (alice): Brightline's PO came in for 2,000 blanks at the 41 price, job 3260455.

- piece 0: "Brightline's PO came in for 2,000 blanks at the 41 price, job 3260455."
  - **kept** (graph-note) class event; about mssql:dbo_Customer:BRIGHTLINE, mssql:dbo_Job:3260455, mssql:dbo_Material:BL-BLANK-100
- label: filed "Brightline's PO for 2,000 blanks at 41, job 3260455 (the row already holds it)" -> kept: **accepted**

### ux-as08 (alice): The holiday schedule is posted next to the time clock.

- piece 0: "The holiday schedule is posted next to the time clock."
  - **kept** (graph-part-disagreed); no source write due (graph / neither); the record keeps it, no graph note
  - disagreed (step 3, graph-part): graph / neither
- label: kept "the holiday schedule is posted by the time clock" -> kept: **exact**

### ux-au04 (alice): Kayla accepted the permanent job; she starts as permanent December 1.

- piece 0: "Kayla accepted the permanent job"
  - **proposed** (needs-rights) mssql:dbo_Employee:new {"First_Name":"Kayla","Type":"permanent"}; about Kayla; needs someone who has the rights: the Employee table takes no writes through this connection
  - **held** (fields-disagreed) mssql:dbo_Employee:new {"Status":"accepted","Hire_Date":"2026-11-27"}; about Kayla; Status: two readings: nothing and "accepted"; Hire_Date: two readings: "2026-11-27" and "2026-12-01"; asks: "Kayla accepted the permanent job": for a new Employee entry, Status isn't settled (two readings: nothing and "accepted"); Hire_Date isn't settled (two readings: "2026-11-27" and "2026-12-01"). What should they be?
  - disagreed (step 3, graph-part): source / both
  - disagreed (step 4, field): Employee.Status: null / "accepted"
  - disagreed (step 4, field): Employee.Hire_Date: "2026-11-27" / "2026-12-01"
- piece 1: "she starts as permanent December 1"
  - **held** (target-unclear); the two calls both couldn't tell which row; asks: "she starts as permanent December 1": this should change a record, but the note doesn't say which one. Which do you mean?
- label: proposed "Kayla is permanent from December 1 (Employee takes no writes)" -> proposed: **exact**

