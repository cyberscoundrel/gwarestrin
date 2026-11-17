### p3-holds-1 (embedded text: holds; 114 nodes, 12 real)

| measure | result |
|---|---|
| (a) every expected node in the top 3 | 34 of 60 (57%) |
| (a) one-table questions: node in the top 3 | 33 of 48 (69%) (first place: 21) |
| (a) two-table questions: both in the top 3 | 1 of 12 (8%) (one of the two: 8) |
| (a) expected nodes in the top 3, counted one by one | 43 of 72 (60%) |
| (a) every expected node in the top 10 (the ceiling for b) | 49 of 60 (82%); one-table 44 of 48; both of two 5 of 12 |
| (a) false returns on the 15 | 15 of 15 by construction: a top 3 always returns three nodes. Nearest node's similarity: median 0.3717 on these against 0.3822 on answerable questions (highest here 0.5937, lowest there 0.1397) |
| (b) every expected node chosen | 48 of 60 (80%) (exactly the expected set and nothing else: 42) |
| (b) one-table questions: node chosen | 43 of 48 (90%) |
| (b) two-table questions: both chosen | 5 of 12 (42%) (one of the two: 6) |
| (b) answerable questions where it chose none | 2 |
| (b) answerable questions where it chose a decoy | 9 |
| (b) false returns on the 15 | 2 of 15 (13%) |
| (b) model calls, asked again, seconds | 75, 0, 64 |

Misses of (a), with the top 3 returned instead (and the place of each expected node in the whole ranking):

- Q01 "Has 3260356 shipped yet?" expects Job; missing Job (place 6); got Purchase_Order 0.245; Ship_To_Address (decoy) 0.243; Purchase_Requisition (decoy) 0.243
- Q02 "When is 3260357 due to Exatron?" expects Job; missing Job (place 10); got PM_Schedule (decoy) 0.2704; Gage_Calibration (decoy) 0.2674; Engineering_Change (decoy) 0.2457
- Q03 "Does 3260372 need certs with the shipment?" expects Job; missing Job (place 4); got Cert_Of_Conformance (decoy) 0.5296; Mill_Cert (decoy) 0.419; Approved_Supplier (decoy) 0.3815
- Q04 "How many pieces is 3260410 for?" expects Job; missing Job (place 25); got Scrap_Ticket (decoy) 0.4748; Production_Count (decoy) 0.4721; Spare_Part (decoy) 0.4421
- Q05 "Is Aetrium net 30 or net 45?" expects Customer; missing Customer (place 29); got Remnant (decoy) 0.1888; Work_Center 0.1842; Equipment 0.1804
- Q10 "How long do we have to pay Staffmark?" expects Vendor; missing Vendor (place 79); got Payroll_Run (decoy) 0.3957; Vendor_Payment (decoy) 0.3609; Pay_Check (decoy) 0.3482
- Q12 "Who sells us bar stock?" expects Vendor; missing Vendor (place 9); got Material 0.4439; Material_Issue (decoy) 0.436; Stock_On_Hand (decoy) 0.401
- Q13 "What does Diep make an hour?" expects Employee; missing Employee (place 10); got Overtime_Approval (decoy) 0.3275; Shift_Schedule (decoy) 0.2654; Pay_Check (decoy) 0.2526
- Q14 "When did Tomas start with us?" expects Employee; missing Employee (place 5); got Vendor_Payment (decoy) 0.1482; Stock_Transaction (decoy) 0.1325; First_Article (decoy) 0.1316
- Q17 "Is INSPECT-2 back up?" expects Work_Center; missing Work_Center (place 6); got Tool_Regrind (decoy) 0.3068; Forklift_Checklist (decoy) 0.2914; Machine_Downtime (decoy) 0.2858
- Q30 "When did order 51036 come in?" expects Sales_Order; missing Sales_Order (place 6); got Purchase_Order 0.3332; Purchase_Requisition (decoy) 0.2947; Customer_Deviation (decoy) 0.2874
- Q33 "Where is 3260357 sitting right now?" expects Job_Operation; missing Job_Operation (place 10); got Shift_Schedule (decoy) 0.3067; Work_Center 0.3033; Shipment (decoy) 0.2469
- Q36 "Has 3260356 cleared INSPECT-2?" expects Job_Operation; missing Job_Operation (place 16); got First_Article (decoy) 0.3266; Engineering_Change (decoy) 0.2806; Inspection_Report (decoy) 0.2699
- Q41 "What did the replacement pin gage set cost us?" expects Purchase_Order; missing Purchase_Order (place 7); got Gage (decoy) 0.3568; Equipment 0.3021; Vendor_Quote (decoy) 0.2982
- Q47 "When was the Hyster's annual inspection written up?" expects Maintenance; missing Maintenance (place 5); got Inspection_Report (decoy) 0.3338; First_Article (decoy) 0.3301; Forklift_Checklist (decoy) 0.3132
- Q49 "What are we running for Brightline right now, and when is it due?" expects Job + Customer; missing Job (place 28), Customer (place 69); got PM_Schedule (decoy) 0.3338; Schedule_Slot (decoy) 0.2612; Budget (decoy) 0.245
- Q50 "What time did Marisol clock out on the 4th?" expects Time_Punch + Employee; missing Employee (place 21); got Time_Punch 0.3743; Attendance_Point (decoy) 0.3436; Shift_Schedule (decoy) 0.2829
- Q51 "Was Lucas on the clock on November 3?" expects Time_Punch + Employee; missing Employee (place 63); got Time_Punch 0.2719; Shift_Schedule (decoy) 0.2547; Holiday_Calendar (decoy) 0.2392
- Q52 "What is the part on 3260401, in plain words?" expects Job + Material; missing Job (place 7); got Material 0.4261; Engineering_Change (decoy) 0.3711; Fixture (decoy) 0.3673
- Q53 "Which runs still have to pass through a station that is down?" expects Job_Operation + Work_Center; missing Job_Operation (place 11); got Work_Center 0.4988; Schedule_Slot (decoy) 0.3326; Routing_Step (decoy) 0.2845
- Q55 "What was the PO number from the company that 3260372 is for?" expects Job + Sales_Order; missing Job (place 11); got Sales_Order 0.4459; Purchase_Order_Line (decoy) 0.4248; Receiving (decoy) 0.351
- Q56 "Which of the machining machines have an open repair ticket?" expects Work_Center + Maintenance; missing Work_Center (place 5); got Spare_Part (decoy) 0.4561; Maintenance 0.4415; Tool_Regrind (decoy) 0.4092
- Q57 "Has the forklift at the dock had any repairs written up?" expects Equipment + Maintenance; missing Equipment (place 6), Maintenance (place 9); got Forklift_Checklist (decoy) 0.3232; Dock_Appointment (decoy) 0.2994; Receiving (decoy) 0.2932
- Q58 "Which finished parts do we make for companies in California?" expects Material + Customer; missing Customer (place 10); got Material 0.3723; Bill_Of_Material (decoy) 0.3721; Spare_Part (decoy) 0.3315
- Q59 "How long does the company on order 51036 have to pay?" expects Sales_Order + Customer; missing Sales_Order (place 16), Customer (place 6); got Vendor_Payment (decoy) 0.3731; Payable (decoy) 0.345; Purchase_Order 0.3445
- Q60 "What steps are left on the Toro shafts?" expects Job + Job_Operation; missing Job (place 33); got Routing (decoy) 0.4244; Job_Operation 0.378; Routing_Step (decoy) 0.3421

Misses of (b):

- Q04 "How many pieces is 3260410 for?" expects Job; chose none; not among the ten: Job
- Q05 "Is Aetrium net 30 or net 45?" expects Customer; chose none; not among the ten: Customer
- Q10 "How long do we have to pay Staffmark?" expects Vendor; chose Payable; not among the ten: Vendor
- Q30 "When did order 51036 come in?" expects Sales_Order; chose Purchase_Order
- Q36 "Has 3260356 cleared INSPECT-2?" expects Job_Operation; chose Inspection_Report; not among the ten: Job_Operation
- Q49 "What are we running for Brightline right now, and when is it due?" expects Job + Customer; chose Schedule_Slot; not among the ten: Job, Customer
- Q50 "What time did Marisol clock out on the 4th?" expects Time_Punch + Employee; chose Time_Punch; not among the ten: Employee
- Q51 "Was Lucas on the clock on November 3?" expects Time_Punch + Employee; chose Time_Punch; not among the ten: Employee
- Q53 "Which runs still have to pass through a station that is down?" expects Job_Operation + Work_Center; chose Work_Center, Schedule_Slot; not among the ten: Job_Operation
- Q55 "What was the PO number from the company that 3260372 is for?" expects Job + Sales_Order; chose Sales_Order; not among the ten: Job
- Q59 "How long does the company on order 51036 have to pay?" expects Sales_Order + Customer; chose Customer; not among the ten: Sales_Order
- Q60 "What steps are left on the Toro shafts?" expects Job + Job_Operation; chose Job_Operation, Routing; not among the ten: Job

False returns of (b):

- N03 "Why are quotes stalling lately, is it one person or the process?": chose Customer_RFQ, Employee
- N12 "Where is the holiday schedule posted?": chose Holiday_Calendar
