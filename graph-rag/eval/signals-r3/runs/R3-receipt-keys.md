# Offline: a receipt sets the key only when the row's table is where the node's class was resolved before

No run used this. A receipt gave no key in any run of this round.

## hand-1

10 receipts were filed on a named node. 3 would have set the node's key: for 2 the run later gave the same key by a read, for 0 another key, for 1 none (0 expected links would be added). No key: the table is not the one the node's class was resolved in, 1; no earlier instance of the class was resolved, 2; the node already had a key, 4.

- updated dbo_Work_Center INSPECT-2, filed on "inspect" (Work Center): the node already had this key
- updated dbo_Job 3260372, filed on "3260372" (Job): WOULD SET THE KEY; the run later gave the node the same key by a read
- updated dbo_Job 3260356, filed on "3260356" (Job): the node already had this key
- updated dbo_Work_Center INSPECT-2, filed on "inspect" (Work Center): the node already had this key
- created dbo_Maintenance 3, filed on "gage pins" (Equipment): the node already had another key
- created dbo_Maintenance 4, filed on "coolant concentration" (Maintenance Issue): no earlier instance of its class was resolved: no key
- created dbo_Maintenance 5, filed on "forklift near miss" (event): no earlier instance of its class was resolved: no key
- created dbo_Purchase_Order 3, filed on "4140 bar" (Material): its class was resolved in dbo_Material, not dbo_Purchase_Order: no key
- created dbo_Maintenance 6, filed on "forklift tire leak" (Maintenance Issue): WOULD SET THE KEY; the run never gave the node a key for that oracle
- created dbo_Maintenance 7, filed on "coffee maker broken" (Maintenance Issue): WOULD SET THE KEY; the run later gave the node the same key by a read

## hand-2

16 receipts were filed on a named node. 2 would have set the node's key: for 1 the run later gave the same key by a read, for 0 another key, for 1 none (0 expected links would be added). No key: the table is not the one the node's class was resolved in, 5; no earlier instance of the class was resolved, 4; the node already had a key, 5.

- created dbo_Maintenance 3, filed on "Hyd-Mech blade" (Equipment): no earlier instance of its class was resolved: no key
- updated dbo_Job 3260372, filed on "Job 3260372" (Job): WOULD SET THE KEY; the run later gave the node the same key by a read
- updated dbo_Job 3260356, filed on "job 3260356" (Job): the node already had this key
- updated dbo_Work_Center INSPECT-2, filed on "inspect" (Work Center): the node already had this key
- updated dbo_Work_Center SHIPPING, filed on "Thanksgiving closure" (event): no earlier instance of its class was resolved: no key
- created dbo_Maintenance 5, filed on "CNC 1" (Work Center): its class was resolved in dbo_Work_Center, not dbo_Maintenance: no key
- created dbo_Maintenance 6, filed on "beeper" (Equipment): its class was resolved in dbo_Equipment, not dbo_Maintenance: no key
- updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (Maintenance Issue): no earlier instance of its class was resolved: no key
- updated dbo_Work_Center CNC 2, filed on "CNC 2" (Work Center): the node already had this key
- created dbo_Purchase_Order 3, filed on "4140 bar" (Material): its class was resolved in dbo_Material, not dbo_Purchase_Order: no key
- updated dbo_Job 3260357, filed on "3260357" (Job): the node already had this key
- created dbo_Sales_Order 51041, filed on "Exatron" (Customer): the node already had another key
- created dbo_Maintenance 7, filed on "forklift tire leak" (Maintenance Issue): no earlier instance of its class was resolved: no key
- created dbo_Maintenance 8, filed on "strained his back" (event): its class was resolved in dbo_Work_Center, not dbo_Maintenance: no key
- created dbo_Purchase_Order 4, filed on "saw blades ordered" (Purchase Order): its class was resolved in dbo_Sales_Order, not dbo_Purchase_Order: no key
- created dbo_Maintenance 9, filed on "coffee maker broken" (Maintenance Issue): WOULD SET THE KEY; the run never gave the node a key for that oracle

## roots-1

14 receipts were filed on a named node. 1 would have set the node's key: for 1 the run later gave the same key by a read, for 0 another key, for 0 none (0 expected links would be added). No key: the table is not the one the node's class was resolved in, 1; no earlier instance of the class was resolved, 5; the node already had a key, 7.

- created dbo_Maintenance 3, filed on "the Hyd-Mech blade" (Saw blade): no earlier instance of its class was resolved: no key
- updated dbo_Work_Center INSPECT-2, filed on "the inspect-" (Machine): the node already had this key
- updated dbo_Job 3260372, filed on "3260372" (commitment): WOULD SET THE KEY; the run later gave the node the same key by a read
- updated dbo_Job 3260356, filed on "3260356" (commitment): the node already had this key
- updated dbo_Work_Center INSPECT-2, filed on "the inspect-" (Machine): the node already had this key
- created dbo_Maintenance 4, filed on "coolant topped up and rechecked at 7" (action): no earlier instance of its class was resolved: no key
- created dbo_Maintenance 5, filed on "beeper tagged out" (action): no earlier instance of its class was resolved: no key
- created dbo_Purchase_Order 3, filed on "the 4140 bar" (Raw material): no earlier instance of its class was resolved: no key
- updated dbo_Job 3260357, filed on "3260357" (commitment): the node already had this key
- updated dbo_Job 3260410, filed on "EPP-D98-2-B" (Part): the node already had another key
- updated dbo_Job 3260357, filed on "EPP-D98-2-B" (Part): the node already had another key
- created dbo_Maintenance 6, filed on "the Toyota forklift" (Vehicle): the node already had another key
- created dbo_Purchase_Order 4, filed on "the saw" (Machine): its class was resolved in dbo_Work_Center, not dbo_Purchase_Order: no key
- created dbo_Maintenance 7, filed on "the break room coffee maker" (Appliance): no earlier instance of its class was resolved: no key

## roots-2

14 receipts were filed on a named node. 2 would have set the node's key: for 2 the run later gave the same key by a read, for 0 another key, for 0 none (0 expected links would be added). No key: the table is not the one the node's class was resolved in, 2; no earlier instance of the class was resolved, 4; the node already had a key, 6.

- updated dbo_Work_Center INSPECT-2, filed on "inspect" (machine): the node already had this key
- updated dbo_Job 3260372, filed on "3260372" (commitment): WOULD SET THE KEY; the run later gave the node the same key by a read
- updated dbo_Job 3260356, filed on "3260356" (commitment): the node already had this key
- created dbo_Maintenance 3, filed on "old pin gauge set" (gauge set): no earlier instance of its class was resolved: no key
- created dbo_Maintenance 4, filed on "CNC 1" (machine): the node already had another key
- created dbo_Maintenance 5, filed on "Toyota forklift" (vehicle): no earlier instance of its class was resolved: no key
- updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (event): no earlier instance of its class was resolved: no key
- updated dbo_Work_Center CNC 2, filed on "CNC 2" (machine): the node already had this key
- updated dbo_Job 3260357, filed on "3260357" (commitment): the node already had this key
- created dbo_Purchase_Order 3, filed on "3260357" (commitment): its class was resolved in dbo_Job, not dbo_Purchase_Order: no key
- created dbo_Sales_Order 51041, filed on "3260357" (commitment): its class was resolved in dbo_Job, not dbo_Sales_Order: no key
- created dbo_Maintenance 6, filed on "forklift tire leak" (event): WOULD SET THE KEY; the run later gave the node the same key by a read
- updated dbo_Job_Operation 12, filed on "CNC 5" (machine): the node already had another key
- created dbo_Maintenance 7, filed on "break room coffee maker" (appliance): no earlier instance of its class was resolved: no key

