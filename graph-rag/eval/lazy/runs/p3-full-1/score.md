### p3-full-1 (embedded text: full; 114 nodes, 12 real)

| measure | result |
|---|---|
| (a) every expected node in the top 3 | 24 of 60 (40%) |
| (a) one-table questions: node in the top 3 | 24 of 48 (50%) (first place: 15) |
| (a) two-table questions: both in the top 3 | 0 of 12 (0%) (one of the two: 8) |
| (a) expected nodes in the top 3, counted one by one | 32 of 72 (44%) |
| (a) every expected node in the top 10 (the ceiling for b) | 39 of 60 (65%); one-table 37 of 48; both of two 2 of 12 |
| (a) false returns on the 15 | 15 of 15 by construction: a top 3 always returns three nodes. Nearest node's similarity: median 0.2747 on these against 0.2954 on answerable questions (highest here 0.4764, lowest there 0.0672) |
| (b) every expected node chosen | 39 of 60 (65%) (exactly the expected set and nothing else: 36) |
| (b) one-table questions: node chosen | 37 of 48 (77%) |
| (b) two-table questions: both chosen | 2 of 12 (17%) (one of the two: 7) |
| (b) answerable questions where it chose none | 3 |
| (b) answerable questions where it chose a decoy | 14 |
| (b) false returns on the 15 | 4 of 15 (27%) |
| (b) model calls, asked again, seconds | 77, 2, 146 |

Misses of (a), with the top 3 returned instead (and the place of each expected node in the whole ranking):

- Q01 "Has 3260356 shipped yet?" expects Job; missing Job (place 13); got Purchase_Order 0.2291; Purchase_Order_Line (decoy) 0.2273; Shipment (decoy) 0.2174
- Q02 "When is 3260357 due to Exatron?" expects Job; missing Job (place 15); got PM_Schedule (decoy) 0.2872; Blanket_Release (decoy) 0.2371; Gage_Calibration (decoy) 0.2264
- Q03 "Does 3260372 need certs with the shipment?" expects Job; missing Job (place 4); got Cert_Of_Conformance (decoy) 0.5228; Approved_Supplier (decoy) 0.4384; Mill_Cert (decoy) 0.3283
- Q04 "How many pieces is 3260410 for?" expects Job; missing Job (place 24); got Production_Count (decoy) 0.3528; Spare_Part (decoy) 0.351; Material 0.3313
- Q05 "Is Aetrium net 30 or net 45?" expects Customer; missing Customer (place 13); got Equipment 0.1503; Material 0.1432; Vendor 0.1344
- Q06 "How much credit do we give Exatron?" expects Customer; missing Customer (place 5); got Credit_Memo (decoy) 0.3114; Fixed_Asset (decoy) 0.2547; Receivable (decoy) 0.2424
- Q07 "Where is Cohu based?" expects Customer; missing Customer (place 4); got Work_Center 0.0672; Vendor 0.0671; Approved_Supplier (decoy) 0.067
- Q08 "Is BSE still an active account?" expects Customer; missing Customer (place 9); got GL_Account (decoy) 0.2408; Journal_Entry (decoy) 0.2225; Operator_Certification (decoy) 0.1965
- Q10 "How long do we have to pay Staffmark?" expects Vendor; missing Vendor (place 57); got Payroll_Run (decoy) 0.2992; Pay_Rate_History (decoy) 0.2852; Vendor_Payment (decoy) 0.2723
- Q12 "Who sells us bar stock?" expects Vendor; missing Vendor (place 9); got Stock_On_Hand (decoy) 0.3232; Material 0.3071; Vendor_Price_List (decoy) 0.2933
- Q13 "What does Diep make an hour?" expects Employee; missing Employee (place 9); got Time_Punch 0.2789; Machine_Downtime (decoy) 0.2532; Labor_Rate (decoy) 0.2458
- Q14 "When did Tomas start with us?" expects Employee; missing Employee (place 10); got First_Article (decoy) 0.0919; Carrier (decoy) 0.0821; Benefit_Enrollment (decoy) 0.0816
- Q15 "Is Lucas regular staff or a temp?" expects Employee; missing Employee (place 12); got Temp_Assignment (decoy) 0.2206; Outside_Service (decoy) 0.1967; PM_Schedule (decoy) 0.1884
- Q16 "Who works in shipping?" expects Employee; missing Employee (place 7); got Ship_To_Address (decoy) 0.3193; Shipment (decoy) 0.3061; Freight_Charge (decoy) 0.2647
- Q17 "Is INSPECT-2 back up?" expects Work_Center; missing Work_Center (place 7); got Machine_Downtime (decoy) 0.2858; Inspection_Report (decoy) 0.2642; Forklift_Checklist (decoy) 0.2522
- Q30 "When did order 51036 come in?" expects Sales_Order; missing Sales_Order (place 5); got Purchase_Order 0.3167; Purchase_Order_Line (decoy) 0.2954; Purchase_Requisition (decoy) 0.2747
- Q33 "Where is 3260357 sitting right now?" expects Job_Operation; missing Job_Operation (place 34); got Work_Center 0.2444; Schedule_Slot (decoy) 0.2071; Customer_RFQ (decoy) 0.2037
- Q34 "What steps are left on 4471?" expects Job_Operation; missing Job_Operation (place 5); got Routing (decoy) 0.3166; Routing_Step (decoy) 0.2726; Setup_Sheet (decoy) 0.2696
- Q35 "How many hours did we figure for the CNC 3 step on 3260455?" expects Job_Operation; missing Job_Operation (place 4); got Routing_Step (decoy) 0.418; Machine_Downtime (decoy) 0.336; Time_Punch 0.3265
- Q36 "Has 3260356 cleared INSPECT-2?" expects Job_Operation; missing Job_Operation (place 62); got Inspection_Report (decoy) 0.2964; Inspection_Plan (decoy) 0.2623; Engineering_Change (decoy) 0.2617
- Q41 "What did the replacement pin gage set cost us?" expects Purchase_Order; missing Purchase_Order (place 27); got Gage (decoy) 0.2826; Quote_Line (decoy) 0.2662; Vendor_Price_List (decoy) 0.2456
- Q44 "Did the gage pins we ordered from HILL come in?" expects Purchase_Order; missing Purchase_Order (place 17); got Gage (decoy) 0.2143; Gage_Calibration (decoy) 0.1827; Equipment 0.1681
- Q45 "Is the CNC 2 warm-up ticket still open?" expects Maintenance; missing Maintenance (place 7); got Material_Review (decoy) 0.2526; Blanket_Release (decoy) 0.2475; Holiday_Calendar (decoy) 0.2275
- Q47 "When was the Hyster's annual inspection written up?" expects Maintenance; missing Maintenance (place 23); got Inspection_Report (decoy) 0.3342; Inspection_Plan (decoy) 0.2713; Audit (decoy) 0.2292
- Q49 "What are we running for Brightline right now, and when is it due?" expects Job + Customer; missing Job (place 35), Customer (place 61); got PM_Schedule (decoy) 0.2627; Receivable (decoy) 0.1668; Customer_Forecast (decoy) 0.1653
- Q50 "What time did Marisol clock out on the 4th?" expects Time_Punch + Employee; missing Employee (place 31); got Time_Punch 0.2927; Attendance_Point (decoy) 0.2299; Shift_Schedule (decoy) 0.204
- Q51 "Was Lucas on the clock on November 3?" expects Time_Punch + Employee; missing Time_Punch (place 4), Employee (place 69); got Shift_Schedule (decoy) 0.1712; Holiday_Calendar (decoy) 0.1459; PM_Schedule (decoy) 0.126
- Q52 "What is the part on 3260401, in plain words?" expects Job + Material; missing Job (place 27); got Spare_Part (decoy) 0.3179; Material 0.2847; Equipment 0.2791
- Q53 "Which runs still have to pass through a station that is down?" expects Job_Operation + Work_Center; missing Job_Operation (place 19); got Work_Center 0.2832; Routing_Step (decoy) 0.2284; Machine_Downtime (decoy) 0.2094
- Q54 "Who is our open order for titanium bar with, and how long do we have to pay them?" expects Purchase_Order + Vendor; missing Vendor (place 9); got Purchase_Order 0.29; Purchase_Order_Line (decoy) 0.2349; Purchase_Requisition (decoy) 0.2258
- Q55 "What was the PO number from the company that 3260372 is for?" expects Job + Sales_Order; missing Job (place 25); got Sales_Order 0.3194; Stock_Transaction (decoy) 0.302; Purchase_Order_Line (decoy) 0.2912
- Q56 "Which of the machining machines have an open repair ticket?" expects Work_Center + Maintenance; missing Work_Center (place 13); got Spare_Part (decoy) 0.3737; Tool_Regrind (decoy) 0.3414; Maintenance 0.3371
- Q57 "Has the forklift at the dock had any repairs written up?" expects Equipment + Maintenance; missing Maintenance (place 5); got Forklift_Checklist (decoy) 0.2692; Equipment 0.2436; Dock_Appointment (decoy) 0.2377
- Q58 "Which finished parts do we make for companies in California?" expects Material + Customer; missing Customer (place 41); got Material 0.2857; Spare_Part (decoy) 0.2247; Bill_Of_Material (decoy) 0.2012
- Q59 "How long does the company on order 51036 have to pay?" expects Sales_Order + Customer; missing Sales_Order (place 19), Customer (place 29); got Purchase_Order 0.3544; Vendor_Payment (decoy) 0.3366; Purchase_Requisition (decoy) 0.3214
- Q60 "What steps are left on the Toro shafts?" expects Job + Job_Operation; missing Job (place 15), Job_Operation (place 4); got Routing_Step (decoy) 0.2833; Routing (decoy) 0.2771; Spare_Part (decoy) 0.2066

Misses of (b):

- Q01 "Has 3260356 shipped yet?" expects Job; chose Shipment; not among the ten: Job
- Q02 "When is 3260357 due to Exatron?" expects Job; chose none; not among the ten: Job
- Q04 "How many pieces is 3260410 for?" expects Job; chose Sales_Order_Line; not among the ten: Job
- Q05 "Is Aetrium net 30 or net 45?" expects Customer; chose Vendor; not among the ten: Customer
- Q10 "How long do we have to pay Staffmark?" expects Vendor; chose Temp_Assignment, Payable; not among the ten: Vendor
- Q15 "Is Lucas regular staff or a temp?" expects Employee; chose Temp_Assignment; not among the ten: Employee
- Q33 "Where is 3260357 sitting right now?" expects Job_Operation; chose Schedule_Slot, Time_Punch; not among the ten: Job_Operation
- Q36 "Has 3260356 cleared INSPECT-2?" expects Job_Operation; chose Inspection_Report; not among the ten: Job_Operation
- Q41 "What did the replacement pin gage set cost us?" expects Purchase_Order; chose Vendor_Price_List; not among the ten: Purchase_Order
- Q44 "Did the gage pins we ordered from HILL come in?" expects Purchase_Order; chose Purchase_Order_Line; not among the ten: Purchase_Order
- Q47 "When was the Hyster's annual inspection written up?" expects Maintenance; chose PM_Schedule; not among the ten: Maintenance
- Q49 "What are we running for Brightline right now, and when is it due?" expects Job + Customer; chose none; not among the ten: Job, Customer
- Q50 "What time did Marisol clock out on the 4th?" expects Time_Punch + Employee; chose Time_Punch; not among the ten: Employee
- Q51 "Was Lucas on the clock on November 3?" expects Time_Punch + Employee; chose Time_Punch; not among the ten: Employee
- Q52 "What is the part on 3260401, in plain words?" expects Job + Material; chose Invoice_Line, Material; not among the ten: Job
- Q53 "Which runs still have to pass through a station that is down?" expects Job_Operation + Work_Center; chose Work_Center, Schedule_Slot; not among the ten: Job_Operation
- Q55 "What was the PO number from the company that 3260372 is for?" expects Job + Sales_Order; chose Sales_Order; not among the ten: Job
- Q56 "Which of the machining machines have an open repair ticket?" expects Work_Center + Maintenance; chose Maintenance; not among the ten: Work_Center
- Q58 "Which finished parts do we make for companies in California?" expects Material + Customer; chose none; not among the ten: Customer
- Q59 "How long does the company on order 51036 have to pay?" expects Sales_Order + Customer; chose Invoice; not among the ten: Sales_Order, Customer
- Q60 "What steps are left on the Toro shafts?" expects Job + Job_Operation; chose Job_Operation; not among the ten: Job

False returns of (b):

- N03 "Why are quotes stalling lately, is it one person or the process?": chose Customer_RFQ
- N10 "What did Brightline agree to on price if we deliver by March?": chose Quote, Quote_Line
- N12 "Where is the holiday schedule posted?": chose Holiday_Calendar
- N14 "What did Corvane ask for before they will place an order?": chose Quote
