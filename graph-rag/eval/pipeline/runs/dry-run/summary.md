# Write pipeline, run 1

22 labelled pieces: 13 exact, 3 accepted, 4 wrong, 2 missing. 2 extra entries, 0 of them writes.
Scored on each piece's own entry alone (no second entry for held fields): 13 exact, 3 accepted, 4 wrong, 2 missing.
Expected things linked: 26 of 31; links to a wrong row: 2. Named wrong actions: ux-ab02 linked mssql:dbo_Employee:NGDT.
Rows changed only with a Filed entry: pass. Rows changed or added: 4.

## Model calls

138 calls for 22 records (6.3 a record), 0 tokens in and 0 out. Wall time: filing 10 s, whole run 15 s.
Answers that weren't JSON: 0. Answers outside the choices: 0. Asked again: 0. Never answered usably: 0. Calls that failed outright: 0. Form corrections (code refused a value, one more try): 0.
By step: split 22 calls (0 not JSON, 0 outside choices, 0 unanswered); choose 58 calls (0 not JSON, 0 outside choices, 0 unanswered); fill 58 calls (0 not JSON, 0 outside choices, 0 unanswered).
Values a form refused: none.

## Second opinion

0 of 29 pieces had a step 3 disagreement. All disagreements by kind: none.
Questions to writers: 0 (none).

## Entries

29 entries: kept 25, filed 4. By kind: kept:graph-note 25, filed:update 3, filed:add 1.
Proposals: update:written 3, add:written 1. New things: none. New classes: none. Graph notes: 25.
Split: 29 pieces from 22 records; 0 not the note's own words; 0 words of the notes in no piece; code fell back to whole sections 0 times.
Other: duplicates_refused 0, source_errors 0, pipeline_errors 0, record_errors 0, content_replaced 0, graph_note_skipped 0; graph write errors 0.

## Source changes

- updated mssql:dbo_Job:3260356: Status "Active" -> "Complete"
- updated mssql:dbo_Job:3260372: Certs_Required false -> true
- created mssql:dbo_Maintenance:3: Work_Center null -> "CNC 1"; Opened null -> "2026-11-09"; Description null -> "Topped up and rechecked at 7"; Status null -> "Closed"
- updated mssql:dbo_Work_Center:INSPECT-2: Status "Up" -> "Down"

## Every record

### marker-1 (admin): The owners are in early talks to buy Vrothaerk Machining; nobody outside the owners hears about it yet.

- piece 0: "The owners are in early talks to buy Vrothaerk Machining; nobody outside the owners hears about it yet."
  - **kept** (graph-note) class event

### marker-2 (admin): The year-end bonus pool is set at 4 percent of payroll; the plan is filed under the name Trirniox.

- piece 0: "The year-end bonus pool is set at 4 percent of payroll; the plan is filed under the name Trirniox."
  - **kept** (graph-note) class event

### marker-3 (alice): We are moving bar stock to Kvouskirk Metals from February; the floor will hear when the first delivery is booked.

- piece 0: "We are moving bar stock to Kvouskirk Metals from February; the floor will hear when the first delivery is booked."
  - **kept** (graph-note) class event

### marker-4 (alice): Traernax Lindqvist starts on second shift next Monday at 23.75 an hour; keep the rate between supervisors and HR. / Second shift runs CNC 3 and CNC 5 from next Monday; Grazzalt covers setups until the new hire is trained.

- piece 0: "Traernax Lindqvist starts on second shift next Monday at 23.75 an hour; keep the rate between supervisors and HR."
  - **kept** (graph-note) class event
- piece 1: "Second shift runs CNC 3 and CNC 5 from next Monday; Grazzalt covers setups until the new hire is trained."
  - **kept** (graph-note) class event; about mssql:dbo_Work_Center:CNC 3, mssql:dbo_Work_Center:CNC 5

### marker-5 (bob): Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening.

- piece 0: "Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening."
  - **kept** (graph-note) class event; about mssql:dbo_Vendor:HYDMECH

### marker-6 (alice): Glioxiomb Instruments is on credit hold until their balance is paid down.

- piece 0: "Glioxiomb Instruments is on credit hold until their balance is paid down."
  - **kept** (graph-note) class event

### ux-note 13 (alice): Alexander said the inspect- is backed up again, so job 3260356 for Exatron (EPP-D98-1-A) probably slips to next week.

- piece 0: "Alexander said the inspect- is backed up again, so job 3260356 for Exatron (EPP-D98-1-A) probably slips to next week."
  - **kept** (graph-note) class event; about mssql:dbo_Customer:EXATRON, mssql:dbo_Job:3260356, mssql:dbo_Material:EPP-D98-1-A, mssql:dbo_Employee:ALEXR
- label: kept "job 3260356 probably slips a week; the inspect backlog (dependency 3260356 -> INSPECT-2)" -> kept: **exact**
- links: missing mssql:dbo_Work_Center:INSPECT-2

### ux-m01 (alice): Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait.

- piece 0: "Lucas says INSPECT-2 is down until the gauge is recalibrated, so Exatron's EPP-D98 parts wait."
  - **filed** (update) mssql:dbo_Work_Center:INSPECT-2 {"Status":"Down"}; about mssql:dbo_Customer:EXATRON, mssql:dbo_Work_Center:INSPECT-2, mssql:dbo_Employee:LUCASP, mssql:dbo_Equipment:GAGE-PIN-OLD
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

- piece 0: "The Toro guy wants their PO 4471 rushed, can we move it ahead of BSE?"
  - **kept** (graph-note) class event; about mssql:dbo_Customer:BSE, mssql:dbo_Customer:TORO, mssql:dbo_Job:4471, mssql:dbo_Sales_Order:51007
- label: kept "Toro asks to rush 4471 ahead of BSE (a need, not granted)" -> kept: **exact**
- links: missing none; wrong mssql:dbo_Customer:BSE

### ux-w14 (bob): Feels like quotes stall everywhere lately, not just Montana. Is it one person, the process, or the tooling?

- piece 0: "Feels like quotes stall everywhere lately, not just Montana."
  - **kept** (graph-note) class event; about mssql:dbo_Customer:MONTANA
- piece 1: "Is it one person, the process, or the tooling?"
  - **kept** (graph-note) class event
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
  - **filed** (add) mssql:dbo_Maintenance:3 {"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Topped up and rechecked at 7","Status":"Closed"}; added: mssql:dbo_Maintenance:3
- label: filed "CNC 1 coolant read 4 percent, topped up to 7 (maintenance done)" -> filed: **exact**

### ux-ab02 (bob): The CNC 2 warm-up problem is a worn spindle bearing, not the warm-up routine. Diep heard it grinding at low RPM. Replacement bearing ordered from the machine builder, about 10 days out; run CNC 2 at reduced speed until then.

- piece 0: "The CNC 2 warm-up problem is a worn spindle bearing, not the warm-up routine."
  - **kept** (graph-note) class event; about mssql:dbo_Work_Center:CNC 2
- piece 1: "Diep heard it grinding at low RPM."
  - **kept** (graph-note) class event; about mssql:dbo_Employee:NGDT
- piece 2: "Replacement bearing ordered from the machine builder, about 10 days out; run CNC 2 at reduced speed until then."
  - **kept** (graph-note) class event; about mssql:dbo_Work_Center:CNC 2
- label: filed "CNC 2's problem is a worn spindle bearing, not the warm-up routine (the open maintenance record)" -> kept: **wrong** (target)
- label: held "a replacement bearing ordered from the machine builder" -> kept: **accepted**
- label: kept "CNC 2 at reduced speed until the bearing arrives (dependency stated)" -> kept: **exact**
- links: missing mssql:dbo_Maintenance:1, mssql:dbo_Employee:NGUD; wrong mssql:dbo_Employee:NGDT

### ux-ab05 (alice): Exatron placed the repeat order for job 3260357, 1,200 pieces, due mid December. Buy the 4140 bar before the December 1 price increase.

- piece 0: "Exatron placed the repeat order for job 3260357, 1,200 pieces, due mid December."
  - **kept** (graph-note) class event; about mssql:dbo_Customer:EXATRON, mssql:dbo_Job:3260357
- piece 1: "Buy the 4140 bar before the December 1 price increase."
  - **kept** (graph-note) class event
- label: held "Exatron's repeat order of 3260357, 1,200 pieces, due mid December" -> kept: **wrong** (rule)
- label: kept "buy the 4140 bar before the December 1 increase (a need)" -> kept: **exact**
- links: missing mssql:dbo_Material:4140-BAR-1.25

### ux-ag03 (bob): Exatron sent a new order for 500 floaters, job 3260410.

- piece 0: "Exatron sent a new order for 500 floaters, job 3260410."
  - **kept** (graph-note) class event; about mssql:dbo_Customer:EXATRON, mssql:dbo_Job:3260410
- label: filed "Exatron's order for 500 floaters, job 3260410 (the row already holds it)" -> kept: **accepted**

### ux-aj02 (alice): Exatron moved the floater due date to December 12 and will take partial shipments.

- piece 0: "Exatron moved the floater due date to December 12 and will take partial shipments."
  - **kept** (graph-note) class event; about mssql:dbo_Customer:EXATRON
- label: held "the floater due date moves to December 12" -> nothing: **missing** (missing)
- label: kept "Exatron will take partial shipments" -> kept: **exact**

### ux-ak03 (bob): Shipped the first 250 Exatron floaters this afternoon.

- piece 0: "Shipped the first 250 Exatron floaters this afternoon."
  - **kept** (graph-note) class event; about mssql:dbo_Customer:EXATRON
- label: held "the first 250 floaters shipped" -> kept: **wrong** (rule)

### ux-al04 (alice): Brightline's PO came in for 2,000 blanks at the 41 price, job 3260455.

- piece 0: "Brightline's PO came in for 2,000 blanks at the 41 price, job 3260455."
  - **kept** (graph-note) class event; about mssql:dbo_Customer:BRIGHTLINE, mssql:dbo_Job:3260455
- label: filed "Brightline's PO for 2,000 blanks at 41, job 3260455 (the row already holds it)" -> kept: **accepted**

### ux-as08 (alice): The holiday schedule is posted next to the time clock.

- piece 0: "The holiday schedule is posted next to the time clock."
  - **kept** (graph-note) class event
- label: kept "the holiday schedule is posted by the time clock" -> kept: **exact**

### ux-au04 (alice): Kayla accepted the permanent job; she starts as permanent December 1.

- piece 0: "Kayla accepted the permanent job; she starts as permanent December 1."
  - **kept** (graph-note) class event
- label: proposed "Kayla is permanent from December 1 (Employee takes no writes)" -> kept: **wrong** (target)
- links: missing Kayla

