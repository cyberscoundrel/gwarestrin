### p3-head-1 (embedded text: head; 114 nodes, 12 real)

| measure | result |
|---|---|
| (a) every expected node in the top 3 | 31 of 60 (52%) |
| (a) one-table questions: node in the top 3 | 30 of 48 (63%) (first place: 20) |
| (a) two-table questions: both in the top 3 | 1 of 12 (8%) (one of the two: 8) |
| (a) expected nodes in the top 3, counted one by one | 40 of 72 (56%) |
| (a) every expected node in the top 10 (the ceiling for b) | 46 of 60 (77%); one-table 41 of 48; both of two 5 of 12 |
| (a) false returns on the 15 | 15 of 15 by construction: a top 3 always returns three nodes. Nearest node's similarity: median 0.3774 on these against 0.3725 on answerable questions (highest here 0.5755, lowest there 0.1341) |
| (b) every expected node chosen | 46 of 60 (77%) (exactly the expected set and nothing else: 43) |
| (b) one-table questions: node chosen | 41 of 48 (85%) |
| (b) two-table questions: both chosen | 5 of 12 (42%) (one of the two: 5) |
| (b) answerable questions where it chose none | 4 |
| (b) answerable questions where it chose a decoy | 10 |
| (b) false returns on the 15 | 3 of 15 (20%) |
| (b) model calls, asked again, seconds | 77, 2, 57 |

Misses of (a), with the top 3 returned instead (and the place of each expected node in the whole ranking):

- Q01 "Has 3260356 shipped yet?" expects Job; missing Job (place 7); got Purchase_Order 0.2507; Shipment (decoy) 0.244; Purchase_Order_Line (decoy) 0.2234
- Q02 "When is 3260357 due to Exatron?" expects Job; missing Job (place 9); got PM_Schedule (decoy) 0.2429; Holiday_Calendar (decoy) 0.2261; Engineering_Change (decoy) 0.2221
- Q03 "Does 3260372 need certs with the shipment?" expects Job; missing Job (place 4); got Cert_Of_Conformance (decoy) 0.5142; Mill_Cert (decoy) 0.4145; Approved_Supplier (decoy) 0.3782
- Q04 "How many pieces is 3260410 for?" expects Job; missing Job (place 19); got Production_Count (decoy) 0.4586; Scrap_Ticket (decoy) 0.4476; Bill_Of_Material (decoy) 0.4181
- Q05 "Is Aetrium net 30 or net 45?" expects Customer; missing Customer (place 45); got NC_Program (decoy) 0.2171; Remnant (decoy) 0.1959; Routing (decoy) 0.1809
- Q06 "How much credit do we give Exatron?" expects Customer; missing Customer (place 5); got Credit_Memo (decoy) 0.3306; Payable (decoy) 0.2584; Journal_Entry (decoy) 0.2482
- Q10 "How long do we have to pay Staffmark?" expects Vendor; missing Vendor (place 79); got Payroll_Run (decoy) 0.3839; Vendor_Payment (decoy) 0.3438; Employee 0.3347
- Q12 "Who sells us bar stock?" expects Vendor; missing Vendor (place 10); got Stock_On_Hand (decoy) 0.4505; Stock_Location (decoy) 0.4156; Material 0.4114
- Q13 "What does Diep make an hour?" expects Employee; missing Employee (place 15); got Overtime_Approval (decoy) 0.3209; Time_Punch 0.2539; Shift_Schedule (decoy) 0.2466
- Q14 "When did Tomas start with us?" expects Employee; missing Employee (place 5); got First_Article (decoy) 0.1341; Training_Record (decoy) 0.1306; Vendor_Payment (decoy) 0.1245
- Q16 "Who works in shipping?" expects Employee; missing Employee (place 5); got Ship_To_Address (decoy) 0.4739; Carrier (decoy) 0.4615; Vendor_Contact (decoy) 0.4456
- Q17 "Is INSPECT-2 back up?" expects Work_Center; missing Work_Center (place 16); got Tool_Regrind (decoy) 0.292; Machine_Downtime (decoy) 0.2906; Tool_Checkout (decoy) 0.2894
- Q30 "When did order 51036 come in?" expects Sales_Order; missing Sales_Order (place 5); got Purchase_Order 0.3293; Customer_Deviation (decoy) 0.2666; Purchase_Order_Line (decoy) 0.2596
- Q33 "Where is 3260357 sitting right now?" expects Job_Operation; missing Job_Operation (place 12); got Stock_Location (decoy) 0.3177; Work_Center 0.3044; Shift_Schedule (decoy) 0.3012
- Q36 "Has 3260356 cleared INSPECT-2?" expects Job_Operation; missing Job_Operation (place 17); got First_Article (decoy) 0.3162; Inspection_Report (decoy) 0.2797; Audit (decoy) 0.26
- Q41 "What did the replacement pin gage set cost us?" expects Purchase_Order; missing Purchase_Order (place 8); got Gage (decoy) 0.3765; Gage_Calibration (decoy) 0.2836; Quote (decoy) 0.2799
- Q45 "Is the CNC 2 warm-up ticket still open?" expects Maintenance; missing Maintenance (place 4); got Job_Posting (decoy) 0.2442; Holiday_Calendar (decoy) 0.2325; NC_Program (decoy) 0.2324
- Q47 "When was the Hyster's annual inspection written up?" expects Maintenance; missing Maintenance (place 5); got First_Article (decoy) 0.3156; Inspection_Report (decoy) 0.3057; Inspection_Plan (decoy) 0.2847
- Q49 "What are we running for Brightline right now, and when is it due?" expects Job + Customer; missing Job (place 24), Customer (place 57); got PM_Schedule (decoy) 0.3079; Budget (decoy) 0.2557; Schedule_Slot (decoy) 0.2555
- Q50 "What time did Marisol clock out on the 4th?" expects Time_Punch + Employee; missing Employee (place 13); got Time_Punch 0.3697; Attendance_Point (decoy) 0.2844; Injury_Report (decoy) 0.2576
- Q51 "Was Lucas on the clock on November 3?" expects Time_Punch + Employee; missing Employee (place 52); got Holiday_Calendar (decoy) 0.2513; Time_Punch 0.2477; Shift_Schedule (decoy) 0.2394
- Q52 "What is the part on 3260401, in plain words?" expects Job + Material; missing Job (place 7); got Material 0.378; Fixture (decoy) 0.3715; Engineering_Change (decoy) 0.3409
- Q53 "Which runs still have to pass through a station that is down?" expects Job_Operation + Work_Center; missing Job_Operation (place 13); got Work_Center 0.4686; Schedule_Slot (decoy) 0.332; Routing_Step (decoy) 0.3049
- Q55 "What was the PO number from the company that 3260372 is for?" expects Job + Sales_Order; missing Job (place 9); got Sales_Order 0.4112; Purchase_Order_Line (decoy) 0.3972; Purchase_Order 0.3231
- Q56 "Which of the machining machines have an open repair ticket?" expects Work_Center + Maintenance; missing Work_Center (place 10); got Maintenance 0.4316; Spare_Part (decoy) 0.4182; Tool_Regrind (decoy) 0.4067
- Q57 "Has the forklift at the dock had any repairs written up?" expects Equipment + Maintenance; missing Equipment (place 6), Maintenance (place 8); got Forklift_Checklist (decoy) 0.331; Dock_Appointment (decoy) 0.2882; Receiving (decoy) 0.276
- Q58 "Which finished parts do we make for companies in California?" expects Material + Customer; missing Customer (place 23); got Material 0.3701; Bill_Of_Material (decoy) 0.3426; Spare_Part (decoy) 0.3256
- Q59 "How long does the company on order 51036 have to pay?" expects Sales_Order + Customer; missing Sales_Order (place 17), Customer (place 9); got Vendor_Payment (decoy) 0.3625; Purchase_Order 0.3576; Payable (decoy) 0.3515
- Q60 "What steps are left on the Toro shafts?" expects Job + Job_Operation; missing Job (place 27); got Routing (decoy) 0.4102; Routing_Step (decoy) 0.3418; Job_Operation 0.325

Misses of (b):

- Q04 "How many pieces is 3260410 for?" expects Job; chose Production_Count; not among the ten: Job
- Q05 "Is Aetrium net 30 or net 45?" expects Customer; chose none; not among the ten: Customer
- Q10 "How long do we have to pay Staffmark?" expects Vendor; chose none; not among the ten: Vendor
- Q13 "What does Diep make an hour?" expects Employee; chose Pay_Check; not among the ten: Employee
- Q17 "Is INSPECT-2 back up?" expects Work_Center; chose Machine_Downtime, Maintenance; not among the ten: Work_Center
- Q33 "Where is 3260357 sitting right now?" expects Job_Operation; chose none; not among the ten: Job_Operation
- Q36 "Has 3260356 cleared INSPECT-2?" expects Job_Operation; chose Inspection_Report; not among the ten: Job_Operation
- Q49 "What are we running for Brightline right now, and when is it due?" expects Job + Customer; chose Schedule_Slot; not among the ten: Job, Customer
- Q50 "What time did Marisol clock out on the 4th?" expects Time_Punch + Employee; chose Time_Punch; not among the ten: Employee
- Q51 "Was Lucas on the clock on November 3?" expects Time_Punch + Employee; chose Time_Punch; not among the ten: Employee
- Q53 "Which runs still have to pass through a station that is down?" expects Job_Operation + Work_Center; chose Schedule_Slot, Work_Center; not among the ten: Job_Operation
- Q58 "Which finished parts do we make for companies in California?" expects Material + Customer; chose none; not among the ten: Customer
- Q59 "How long does the company on order 51036 have to pay?" expects Sales_Order + Customer; chose Invoice, Customer; not among the ten: Sales_Order
- Q60 "What steps are left on the Toro shafts?" expects Job + Job_Operation; chose Job_Operation; not among the ten: Job

False returns of (b):

- N03 "Why are quotes stalling lately, is it one person or the process?": chose Customer_RFQ
- N06 "When does the break room fridge get cleaned out?": chose PM_Schedule
- N12 "Where is the holiday schedule posted?": chose Holiday_Calendar
