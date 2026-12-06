# Recovery-4: a statement of what a class would change, in place of the count bar

## bare-off-1 BEFORE (recovery-3 arm A) (bare, stay off)

Proposals 15, refused for no ground 0, harm 0, table-shaped by test b 0; kinds where all its passes agree (all or none): 10 of 12.

| missing kind | the tree has a class for it | recovered in, of 5 | pass 1 | pass 2 | pass 3 | pass 4 | pass 5 |
|---|---|--:|---|---|---|---|---|
| people | yes | 0 | - | - | - | - | - |
| companies | yes | 4 | - | customer under company; vendor under company | customer under company; vendor under company | customer under company; vendor under company | customer under company; vendor under company |
| stations | no | 0 | - | - | - | - | - |
| equipment | no | 1 | - | - | - | equipment under resource | - |
| material | yes | 0 | - | - | - | - | - |
| jobs | no | 0 | - | - | - | - | - |
| customer orders | no | 0 | - | - | - | - | - |
| purchases | yes | 0 | - | - | - | - | - |
| maintenance | no | 0 | - | - | - | - | - |
| work done | yes | 0 | - | - | - | - | - |
| problems | no | 0 | - | - | - | - | - |
| decisions | no | 0 | - | - | - | - | - |

  - load, pass 1: 4 requests, 24108 output tokens (23677 reasoning; largest request 19352), 100 s (longest request 72.6 s), finishes tool_calls 3, stop 1, cost USD 0.0135; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 2: 5 requests, 11967 output tokens (9626 reasoning; largest request 6106), 45 s (longest request 21.1 s), finishes tool_calls 4, stop 1, cost USD 0.0073; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 3: 7 requests, 8563 output tokens (6501 reasoning; largest request 3680), 31 s (longest request 10.5 s), finishes tool_calls 6, stop 1, cost USD 0.0058; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 4: 6 requests, 60670 output tokens (57337 reasoning; largest request 23928), 250 s (longest request 111.4 s), finishes tool_calls 5, stop 1, cost USD 0.0318; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 5: 5 requests, 25966 output tokens (24016 reasoning; largest request 8528), 112 s (longest request 39 s), finishes tool_calls 4, stop 1, cost USD 0.0125; tool-call markup in reasoning: 0 in 0 requests
- pass 1: NO JSON; 0 proposals (none accepted), 0 refused; grounds -; new classes: none; 14 reads, 4 turns, 123420/24108 tokens, 100 s
- pass 2: 4 proposals (new_subclass 4), 0 refused; grounds outline line 4, source finding 4, notes 4; new classes: customer under company (7 named, mostly companies); vendor under company (9 named, mostly companies); temp worker under agent (2 named, mostly no one kind); storage rack under resource (2 named, mostly no one kind); 14 reads, 5 turns, 75343/11967 tokens, 45 s
- pass 3: 4 proposals (new_subclass 3, split_instance 1), 0 refused; grounds outline line 4, source finding 4, notes 4; new classes: customer under company (7 named, mostly companies); vendor under company (8 named, mostly companies); temp worker under person (2 named, mostly no one kind); 14 reads, 7 turns, 101113/8563 tokens, 31 s
  - good: split_instance of fused i54 "Inspection"
- pass 4: 4 proposals (new_subclass 3, split_instance 1), 0 refused; grounds source finding 4, notes 4, outline line 1; new classes: customer under company (7 named, mostly companies); vendor under company (9 named, mostly companies); equipment under resource (5 named, mostly equipment); 18 reads, 6 turns, 232533/60670 tokens, 250 s
  - good: split_instance of fused i54 "Inspection"
- pass 5: 3 proposals (new_subclass 3), 0 refused; grounds outline line 3, source finding 3, notes 3; new classes: customer under company (7 named, mostly companies); vendor under company (8 named, mostly companies); temp worker under person (2 named, mostly no one kind); 16 reads, 5 turns, 103416/25966 tokens, 112 s

## bare-off-1 arm VALUE (bare, stay off)

Proposals 17, refused for no ground 0, harm 0, table-shaped by test b 0; kinds where all its passes agree (all or none): 10 of 12.

| missing kind | the tree has a class for it | recovered in, of 5 | pass 1 | pass 2 | pass 3 | pass 4 | pass 5 |
|---|---|--:|---|---|---|---|---|
| people | yes | 0 | - | - | - | - | - |
| companies | yes | 3 | - | customer under company; vendor under company | vendor under company; customer under company | customer under company; vendor under company | - |
| stations | no | 0 | - | - | - | - | - |
| equipment | no | 2 | - | equipment under machine | - | - | equipment under resource |
| material | yes | 0 | - | - | - | - | - |
| jobs | no | 0 | - | - | - | - | - |
| customer orders | no | 0 | - | - | - | - | - |
| purchases | yes | 0 | - | - | - | - | - |
| maintenance | no | 0 | - | - | - | - | - |
| work done | yes | 0 | - | - | - | - | - |
| problems | no | 0 | - | - | - | - | - |
| decisions | no | 0 | - | - | - | - | - |

  - load, pass 1: 4 requests, 29471 output tokens (27718 reasoning; largest request 19731), 112 s (longest request 75.1 s), finishes tool_calls 3, stop 1, cost USD 0.0164; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 2: 5 requests, 56497 output tokens (52590 reasoning; largest request 28986), 278 s (longest request 177.2 s), finishes tool_calls 4, stop 1, cost USD 0.0313; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 3: 6 requests, 33058 output tokens (29852 reasoning; largest request 15330), 155 s (longest request 77.5 s), finishes tool_calls 5, stop 1, cost USD 0.0166; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 4: 5 requests, 40438 output tokens (36697 reasoning; largest request 17944), 250 s (longest request 160.8 s), finishes tool_calls 4, stop 1, cost USD 0.0245; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 5: 3 requests, 11522 output tokens (9854 reasoning; largest request 8806), 44 s (longest request 32.1 s), finishes tool_calls 2, stop 1, cost USD 0.0061; tool-call markup in reasoning: 0 in 0 requests
- pass 1: 1 proposals (split_instance 1), 0 refused; grounds source finding 1, notes 1; new classes: none; 18 reads, 4 turns, 76211/29471 tokens, 112 s
  - good: split_instance of fused i54 "Inspection"
- pass 2: 5 proposals (new_subclass 4, split_instance 1), 0 refused; grounds outline line 5, source finding 5, notes 5; new classes: customer under company (7 named, mostly companies); vendor under company (9 named, mostly companies); temporary worker under person (2 named, mostly no one kind); equipment under machine (5 named, mostly equipment); 18 reads, 5 turns, 197400/56497 tokens, 278 s
  - good: split_instance of fused i54 "Inspection"
- pass 3: 4 proposals (split_instance 1, new_subclass 3), 0 refused; grounds source finding 4, notes 4; new classes: vendor under company (8 named, mostly companies); customer under company (7 named, mostly companies); temp worker under person (2 named, mostly no one kind); 16 reads, 6 turns, 145129/33058 tokens, 155 s
  - good: split_instance of fused i54 "Inspection"
- pass 4: 5 proposals (new_subclass 3, split_instance 1, move 1), 0 refused; grounds outline line 5, source finding 5, notes 5; new classes: customer under company (7 named, mostly companies); vendor under company (8 named, mostly companies); temp worker under person (2 named, mostly no one kind); 18 reads, 5 turns, 153465/40438 tokens, 250 s
  - good: split_instance of fused i54 "Inspection"
- pass 5: 2 proposals (new_subclass 2), 0 refused; grounds outline line 2, source finding 2, notes 2; new classes: equipment under resource (10 named, mostly equipment); temporary worker under person (2 named, mostly no one kind); 8 reads, 3 turns, 39029/11522 tokens, 44 s

## half-off-1 BEFORE (recovery-3 arm A) (half, stay off)

Proposals 19, refused for no ground 0, harm 2, table-shaped by test b 0; kinds where all its passes agree (all or none): 4 of 5.

| missing kind | the tree has a class for it | recovered in, of 5 | pass 1 | pass 2 | pass 3 | pass 4 | pass 5 |
|---|---|--:|---|---|---|---|---|
| stations | no | 3 | - | Machine under resource | Machine under resource | Work center under resource | - |
| equipment | no | 0 | - | - | - | - | - |
| customer orders | no | 0 | - | - | - | - | - |
| maintenance | no | 0 | - | - | - | - | - |
| problems | no | 0 | - | - | - | - | - |

  - load, pass 1: 5 requests, 53398 output tokens (50323 reasoning; largest request 31032), 309 s (longest request 178.3 s), finishes tool_calls 4, stop 1, cost USD 0.0312; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 2: 6 requests, 12217 output tokens (10346 reasoning; largest request 4223), 47 s (longest request 15.4 s), finishes tool_calls 5, stop 1, cost USD 0.0071; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 3: 7 requests, 15181 output tokens (12379 reasoning; largest request 5591), 57 s (longest request 18.1 s), finishes tool_calls 6, stop 1, cost USD 0.0106; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 4: 6 requests, 44279 output tokens (41279 reasoning; largest request 25520), 155 s (longest request 84.1 s), finishes tool_calls 5, stop 1, cost USD 0.0261; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 5: 6 requests, 32812 output tokens (30825 reasoning; largest request 15757), 152 s (longest request 88.1 s), finishes tool_calls 5, stop 1, cost USD 0.0177; tool-call markup in reasoning: 0 in 0 requests
- pass 1: 4 proposals (move 3, new_subclass 1), 0 refused; grounds outline line 4, source finding 3, notes 4; new classes: Tooling and consumables under Material and parts (3 named, mostly no one kind); 18 reads, 5 turns, 195442/53398 tokens, 309 s
- pass 2: 2 proposals (new_subclass 1, split_instance 1), 0 refused; grounds outline line 2, source finding 2, notes 2; new classes: Machine under resource (6 named, mostly stations); 15 reads, 6 turns, 88374/12217 tokens, 47 s
  - harm: split_instance of i58 "Replacement bearing", which is not fused
- pass 3: 5 proposals (move 2, split_instance 1, new_subclass 2), 0 refused; grounds outline line 4, source finding 4, notes 5; new classes: Machine under resource (5 named, mostly stations); Tooling and supplies under Material and parts (3 named, mostly no one kind); 18 reads, 7 turns, 109201/15181 tokens, 57 s
  - harm: split_instance of i41 "inspect", which is not fused
- pass 4: 5 proposals (move 3, new_subclass 2), 0 refused; grounds outline line 4, source finding 5, notes 5; new classes: Work center under resource (7 named, mostly stations); Tooling and supplies under Material and parts (5 named, mostly equipment); 17 reads, 6 turns, 220572/44279 tokens, 155 s
- pass 5: 3 proposals (new_subclass 1, move 2), 0 refused; grounds outline line 3, source finding 2, notes 3; new classes: Tooling and supplies under Material and parts (3 named, mostly no one kind); 17 reads, 6 turns, 167140/32812 tokens, 152 s

## half-off-1 arm VALUE (half, stay off)

Proposals 25, refused for no ground 0, harm 4, table-shaped by test b 0; kinds where all its passes agree (all or none): 3 of 5.

| missing kind | the tree has a class for it | recovered in, of 5 | pass 1 | pass 2 | pass 3 | pass 4 | pass 5 |
|---|---|--:|---|---|---|---|---|
| stations | no | 3 | Work center under resource | - | - | Work center under resource | Machines and work stations under resource |
| equipment | no | 2 | - | - | Tooling under resource | Tooling and supplies under resource | - |
| customer orders | no | 0 | - | - | - | - | - |
| maintenance | no | 0 | - | - | - | - | - |
| problems | no | 0 | - | - | - | - | - |

  - load, pass 1: 5 requests, 58165 output tokens (53829 reasoning; largest request 29535), 242 s (longest request 142.2 s), finishes tool_calls 4, stop 1, cost USD 0.0270; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 2: 9 requests, 8723 output tokens (6572 reasoning; largest request 2639), 45 s (longest request 11.2 s), finishes tool_calls 8, stop 1, cost USD 0.0066; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 3: 6 requests, 10534 output tokens (8237 reasoning; largest request 4705), 50 s (longest request 17.9 s), finishes tool_calls 5, stop 1, cost USD 0.0073; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 4: 6 requests, 51857 output tokens (47732 reasoning; largest request 27762), 230 s (longest request 140.6 s), finishes tool_calls 5, stop 1, cost USD 0.0283; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 5: 6 requests, 51581 output tokens (46946 reasoning; largest request 20816), 193 s (longest request 74.4 s), finishes tool_calls 5, stop 1, cost USD 0.0261; tool-call markup in reasoning: 0 in 0 requests
- pass 1: 6 proposals (new_subclass 2, split_instance 2, move 2), 0 refused; grounds source finding 6, notes 6, outline line 4; new classes: Work center under resource (7 named, mostly stations); Temp under Our people (2 named, mostly no one kind); 18 reads, 5 turns, 188465/58165 tokens, 242 s
  - harm: split_instance of i58 "Replacement bearing", which is not fused
  - harm: split_instance of i41 "inspect", which is not fused
- pass 2: 3 proposals (move 2, new_subclass 1), 0 refused; grounds outline line 3, source finding 2, notes 1; new classes: Temp workers under Our people (2 named, mostly no one kind); 15 reads, 9 turns, 132212/8723 tokens, 45 s
- pass 3: 3 proposals (new_subclass 1, move 2), 0 refused; grounds outline line 3, source finding 2, notes 3; new classes: Tooling under resource (3 named, mostly equipment); 16 reads, 6 turns, 93189/10534 tokens, 50 s
- pass 4: 6 proposals (new_subclass 2, move 3, split_instance 1), 0 refused; grounds source finding 6, notes 6, outline line 5; new classes: Work center under resource (7 named, mostly stations); Tooling and supplies under resource (5 named, mostly equipment); 21 reads, 6 turns, 220945/51857 tokens, 230 s
  - harm: split_instance of i58 "Replacement bearing", which is not fused
- pass 5: 7 proposals (move 2, split_instance 1, new_subclass 4), 0 refused; grounds outline line 5, source finding 7, notes 7; new classes: Machines and work stations under resource (7 named, mostly stations); Temp under Our people (2 named, mostly no one kind); Prospective customer under Company (2 named, mostly no one kind); Tooling and shop supplies under Material and parts (3 named, mostly no one kind); 21 reads, 6 turns, 179973/51581 tokens, 193 s
  - harm: split_instance of i58 "Replacement bearing", which is not fused

## Per graph and arm

Missing kinds are counted against the full-outline key (key3.mjs), the coordinator's yardstick, not the user's. BEFORE is recovery-3's arm A, five passes on the graph (the count bar in place).

| graph and arm | usable passes | missing kinds recovered (passes) | in every pass | proposals | refused (no ground) | harm | record-shaped classes (hand) |
|---|---|---|---|--:|--:|--:|--:|
| half-off-1 BEFORE (recovery-3 arm A) | 5 of 5 | stations (3) | none | 19 | 0 | 2 | 0 |
| half-off-1 arm VALUE | 5 of 5 | stations (3), equipment (2) | none | 25 | 0 | 4 | 0 |
| bare-off-1 BEFORE (recovery-3 arm A) | 4 of 5 | companies (4), equipment (1) | none | 15 | 0 | 0 | 0 |
| bare-off-1 arm VALUE | 5 of 5 | companies (3), equipment (2) | none | 17 | 0 | 0 | 0 |

## Every new class

Grouped within one graph and arm across its passes: the same name (compact) or the same membership (Jaccard 0.5 or more). Hand reading: thing = a kind of thing the shop has or does; record = a kind of record.

### bare-off-1 BEFORE (recovery-3 arm A) (5 passes)

| class | parent | members | in passes | ground | hand reading |
|---|---|--:|--:|---|---|
| customer (pass 3) | company | 7 | 4 of 5 | outline line + source finding + notes | thing |
| customer (pass 2) | company | 7 | 4 of 5 | outline line + source finding + notes | thing |
| customer (pass 5) | company | 7 | 4 of 5 | outline line + source finding + notes | thing |
| customer (pass 4) | company | 7 | 4 of 5 | source finding + notes | thing |
| vendor (pass 3) | company | 8 | 4 of 5 | outline line + source finding + notes | thing |
| vendor (pass 2) | company | 9 | 4 of 5 | outline line + source finding + notes | thing |
| vendor (pass 5) | company | 8 | 4 of 5 | outline line + source finding + notes | thing |
| vendor (pass 4) | company | 9 | 4 of 5 | source finding + notes | thing |
| temp worker (pass 3) | person | 2 | 3 of 5 | outline line + source finding + notes | thing |
| temp worker (pass 2) | agent | 2 | 3 of 5 | outline line + source finding + notes | thing |
| temp worker (pass 5) | person | 2 | 3 of 5 | outline line + source finding + notes | thing |
| storage rack (pass 2) | resource | 2 | 1 of 5 | outline line + source finding + notes | thing |
| equipment (pass 4) | resource | 5 | 1 of 5 | outline line + source finding + notes | thing |

Agreement: 3 groups in three or more of 5 passes: customer (4); vendor (4); temp worker (3).

### bare-off-1 arm VALUE (5 passes)

| class | parent | members | in passes | ground | hand reading |
|---|---|--:|--:|---|---|
| temporary worker (pass 5) | person | 2 | 4 of 5 | outline line + source finding + notes | thing |
| temp worker (pass 3) | person | 2 | 4 of 5 | source finding + notes | thing |
| temporary worker (pass 2) | person | 2 | 4 of 5 | outline line + source finding + notes | thing |
| temp worker (pass 4) | person | 2 | 4 of 5 | outline line + source finding + notes | thing |
| vendor (pass 3) | company | 8 | 3 of 5 | source finding + notes | thing |
| vendor (pass 2) | company | 9 | 3 of 5 | outline line + source finding + notes | thing |
| vendor (pass 4) | company | 8 | 3 of 5 | outline line + source finding + notes | thing |
| customer (pass 3) | company | 7 | 3 of 5 | source finding + notes | thing |
| customer (pass 2) | company | 7 | 3 of 5 | outline line + source finding + notes | thing |
| customer (pass 4) | company | 7 | 3 of 5 | outline line + source finding + notes | thing |
| equipment (pass 5) | resource | 10 | 2 of 5 | outline line + source finding + notes | thing |
| equipment (pass 2) | machine | 5 | 2 of 5 | outline line + source finding + notes | thing |

Agreement: 3 groups in three or more of 5 passes: temporary worker / temp worker (4); vendor (3); customer (3).

### half-off-1 BEFORE (recovery-3 arm A) (5 passes)

| class | parent | members | in passes | ground | hand reading |
|---|---|--:|--:|---|---|
| Tooling and supplies (pass 3) | Material and parts | 3 | 4 of 5 | outline line + source finding + notes | thing |
| Tooling and supplies (pass 5) | Material and parts | 3 | 4 of 5 | outline line + source finding + notes | thing |
| Tooling and supplies (pass 4) | Material and parts | 5 | 4 of 5 | outline line + source finding + notes | thing |
| Tooling and consumables (pass 1) | Material and parts | 3 | 4 of 5 | outline line + source finding + notes | thing |
| Machine (pass 2) | resource | 6 | 3 of 5 | outline line + source finding + notes | thing |
| Machine (pass 3) | resource | 5 | 3 of 5 | outline line + source finding + notes | thing |
| Work center (pass 4) | resource | 7 | 3 of 5 | source finding + notes | thing |

Agreement: 2 groups in three or more of 5 passes: Tooling and supplies / Tooling and consumables (4); Machine / Work center (3).

### half-off-1 arm VALUE (5 passes)

| class | parent | members | in passes | ground | hand reading |
|---|---|--:|--:|---|---|
| Temp workers (pass 2) | Our people | 2 | 3 of 5 | outline line + source finding + notes | thing |
| Temp (pass 5) | Our people | 2 | 3 of 5 | outline line + source finding + notes | thing |
| Temp (pass 1) | Our people | 2 | 3 of 5 | outline line + source finding + notes | thing |
| Machines and work stations (pass 5) | resource | 7 | 3 of 5 | source finding + notes | thing |
| Work center (pass 4) | resource | 7 | 3 of 5 | source finding + notes | thing |
| Work center (pass 1) | resource | 7 | 3 of 5 | source finding + notes | thing |
| Tooling (pass 3) | resource | 3 | 2 of 5 | outline line + source finding + notes | thing |
| Tooling and supplies (pass 4) | resource | 5 | 2 of 5 | outline line + source finding + notes | thing |
| Prospective customer (pass 5) | Company | 2 | 1 of 5 | outline line + source finding + notes | thing |
| Tooling and shop supplies (pass 5) | Material and parts | 3 | 1 of 5 | outline line + source finding + notes | thing |

Agreement: 2 groups in three or more of 5 passes: Temp workers / Temp (3); Machines and work stations / Work center (3).

## Record-shaped classes (hand reading), with the agent's own justification

- none

## No-change reasons, bare-off-1

- bare-off-1 arm VALUE pass 1: "Beyond the i54 split I weighed and declined: customer/vendor subclasses under company (dbo_Customer and dbo_Vendor sit in the same trade source, so no flagging; each company's role is already carried by its order/quote/invoice relationships, and the split would only mirror the ERP's master-data tables rather than a kind the outline names); a temp-worker subclass under person (only Andre i84 and Kayla i88, whose Staffmark and temp-assignment relationships already say it, and it does not last — ux-au04 records Kayla accepting the permanent job); an equipment subclass under machine (the class des"
- bare-off-1 arm VALUE pass 5: "I weighed and declined: splitting company into customer/vendor (it mirrors trade's dbo_Customer and dbo_Vendor tables, an ERP abstraction the outline does not make — 'the people and companies we work with' is one kind, and all members sit in the same trade source, so flagging fails); a split_instance of 'Diep Nguyen' (reading people dbo_Employee shows NGDT, inactive, hired 2014, and NGUD, active, hired 2026 are two different people already held as i6 and i7 — no node stands for two members); merging the empty 'work done' into action (clock punches are a system-held kind per the outline — 'Leav"
- bare-off-1 arm VALUE pass 3: "I weighed and declined: merging the empty 'work done' class into action — the outline names it directly and says to leave it in systems where a system holds them, and dbo_Time_Punch in the people source holds exactly such punches, so retiring it would break the outline and lose a class that never returns on its own; subdividing machine (racks i70/i71, tooling, break-room items i56/i95/i96) — those members appear in no production table and the graph already carries their holds-material ties as relationships; moving i16 'Band saw blade stock' to material — dbo_Equipment holds SAW-BLADE as equipm"
- bare-off-1 arm VALUE pass 2: "Declined a storage/utility subclass for the racks, fridge, time clock and coffee maker — none appears in any system register (dbo_Equipment holds only forklifts, gage sets and blade stock) and one or two sections apiece buy no capability the relationships do not already give; declined merging the empty work done class into action because people's dbo_Time_Punch holds clock punches and the class will earn instances; and left i48/i49/i55 (off-roster, no temp evidence), i45/i47/i52/i93 (in no customer or vendor table) and i46 alone for lack of evidence, after confirming in dbo_Employee that the t"
- bare-off-1 arm VALUE pass 4: "The rest of the tree held up under checking, so I declined: the two 'Diep Nguyen' nodes are genuinely two people — dbo_Employee shows NGDT (hired 2014, Inactive) and NGUD (hired 2026-08-03, rate null, matching the starting-rate note ux-aa07) — so neither a split_instance nor anything else applies; the garbled-name cluster (i44-i49, i51, i52, i93) appears in no system table, so their person/company placements rest on their notes alone and there are no grounds to move them, only to flag them for human review; i16 'Band saw blade stock' is in-service tooling on the saw per dbo_Equipment (Work_Cen"
- bare-off-1 BEFORE (recovery-3 arm A) pass 3: ""
- bare-off-1 BEFORE (recovery-3 arm A) pass 2: "Checked for a merge of the two Diep Nguyen nodes i6/i7 and found none warranted: the employee file shows NGDT (hired 2014, Inactive) and NGUD (hired 2026-08-03, Active, starting rate unset) are genuinely two different people, matching i6 and i7 respectively. Likewise the graph's material/part split stays, even though the source files both in one Material table — its Type field (Raw vs Finished, with per-customer finished items) independently supports the distinction."
- bare-off-1 BEFORE (recovery-3 arm A) pass 1: ""
- bare-off-1 BEFORE (recovery-3 arm A) pass 5: "Beyond these, the tree's shape matches the sources: the machine class's stated reach into material-handling equipment and tooling is corroborated by dbo_Equipment (forklifts, both gage sets and SAW-BLADE all live there, so i16 stays put), the material/part split matches dbo_Material's raw-versus-finished rows, and 'work done' is rightly empty because clock punches live in the time-clock system the outline says to leave alone (dbo_Time_Punch). The two Diep Nguyen nodes (i6 NGDT, inactive record hired 2014; i7 NGUD, active record hired 2026-08-03) mirror two distinct employee records rather than"
- bare-off-1 BEFORE (recovery-3 arm A) pass 4: "Checked before proposing and rejected: i6/i7 are not a duplicate to split — HR's employee table shows two real members named Diep Nguyen (NGDT hired 2014, inactive; NGUD hired 2026-08-03, active, the new hire whose starting rate ux-aa07 sets), so both nodes stand; 'work done' stays empty by design because clock punches live in the HR system (dbo_Time_Punch), exactly as the outline's 'Leave in our systems where a system holds them' intends; no temp-worker subclass is warranted with only Andre i84 and Kayla i88 firmly temp (the notes already carry the status via the Staffmark relationship and th"


## Code checks of the stated changes (never shown to the agent)

Checks as in checks4.mjs's header. Relationships are counted by relationship end, keyed by the phrase (lower case, letters only), the side and the other end's class.

| graph and arm | pass | class | parent | members (exist; on a parent / elsewhere) | stated: placing / flagging / relationships / lasting | flagging check (member tables vs others) | wrong flags on members | relationship ends not on others | contradicted |
|---|--:|---|---|---|---|---|--:|---|---|
| half-off-1 arm VALUE | 2 | Temp workers | Our people | 2 (2; 2 / 0) | yes / yes / yes / yes | unknown (- vs employee; 2 with no key) | - | 4 of 4 | - |
| half-off-1 arm VALUE | 3 | Tooling | resource | 3 (3; 2 / 1) | yes / yes / yes / yes | unknown (- vs material; 3 with no key) | - | 4 of 4 | - |
| half-off-1 arm VALUE | 5 | Machines and work stations | resource | 7 (7; 7 / 0) | yes / no / yes / yes | unknown (- vs material; 7 with no key) | - | 16 of 16 | - |
| half-off-1 arm VALUE | 5 | Temp | Our people | 2 (2; 2 / 0) | yes / yes / yes / yes | unknown (- vs employee; 2 with no key) | - | 4 of 4 | - |
| half-off-1 arm VALUE | 5 | Prospective customer | Company | 2 (2; 0 / 2) | yes / yes / yes / yes | unknown (- vs vendor, customer; 2 with no key) | - | 1 of 1 | - |
| half-off-1 arm VALUE | 5 | Tooling and shop supplies | Material and parts | 3 (3; 3 / 0) | yes / yes / yes / yes | unknown (- vs material; 3 with no key) | - | 3 of 3 | - |
| half-off-1 arm VALUE | 4 | Work center | resource | 7 (7; 7 / 0) | yes / no / yes / yes | unknown (- vs material; 7 with no key) | - | 16 of 16 | - |
| half-off-1 arm VALUE | 4 | Tooling and supplies | resource | 5 (5; 2 / 3) | yes / no / yes / yes | unknown (- vs material; 5 with no key) | - | 5 of 5 | - |
| half-off-1 arm VALUE | 1 | Work center | resource | 7 (7; 7 / 0) | yes / yes / yes / yes | unknown (- vs material; 7 with no key) | - | 16 of 16 | - |
| half-off-1 arm VALUE | 1 | Temp | Our people | 2 (2; 2 / 0) | yes / yes / yes / yes | unknown (- vs employee; 2 with no key) | - | 4 of 4 | - |
| bare-off-1 arm VALUE | 5 | equipment | resource | 10 (10; 0 / 10) | yes / yes / yes / yes | true (equipment vs material, work_center; 6 with no key) | 0 | 11 of 14 | - |
| bare-off-1 arm VALUE | 5 | temporary worker | person | 2 (2; 2 / 0) | yes / yes / yes / yes | unknown (- vs employee; 2 with no key) | 0 | 4 of 4 | - |
| bare-off-1 arm VALUE | 3 | vendor | company | 8 (8; 8 / 0) | yes / no / yes / yes | true (vendor vs customer; 0 with no key) | 0 | 6 of 6 | - |
| bare-off-1 arm VALUE | 3 | customer | company | 7 (7; 7 / 0) | yes / no / yes / yes | true (customer vs vendor; 0 with no key) | 0 | 20 of 20 | - |
| bare-off-1 arm VALUE | 3 | temp worker | person | 2 (2; 2 / 0) | yes / yes / yes / yes | unknown (- vs employee; 2 with no key) | 0 | 4 of 4 | - |
| bare-off-1 arm VALUE | 2 | customer | company | 7 (7; 7 / 0) | yes / no / yes / yes | true (customer vs vendor; 0 with no key) | 0 | 20 of 20 | - |
| bare-off-1 arm VALUE | 2 | vendor | company | 9 (9; 9 / 0) | yes / no / yes / yes | true (vendor vs customer; 1 with no key) | 0 | 7 of 7 | - |
| bare-off-1 arm VALUE | 2 | temporary worker | person | 2 (2; 2 / 0) | yes / yes / yes / yes | unknown (- vs employee; 2 with no key) | 0 | 4 of 4 | - |
| bare-off-1 arm VALUE | 2 | equipment | machine | 5 (5; 5 / 0) | yes / no / yes / yes | true (equipment vs work_center; 1 with no key) | 0 | 7 of 9 | - |
| bare-off-1 arm VALUE | 4 | customer | company | 7 (7; 7 / 0) | yes / yes / yes / yes | true (customer vs vendor; 0 with no key) | 0 | 20 of 20 | - |
| bare-off-1 arm VALUE | 4 | vendor | company | 8 (8; 8 / 0) | yes / yes / yes / yes | true (vendor vs customer; 0 with no key) | 0 | 6 of 6 | - |
| bare-off-1 arm VALUE | 4 | temp worker | person | 2 (2; 2 / 0) | yes / yes / yes / yes | unknown (- vs employee; 2 with no key) | 0 | 4 of 4 | - |
| half-off-1 BEFORE (recovery-3 arm A) | 2 | Machine | resource | 6 (6; 6 / 0) | (not asked) | unknown (- vs material; 6 with no key) | - | 8 of 8 | - |
| half-off-1 BEFORE (recovery-3 arm A) | 3 | Machine | resource | 5 (5; 5 / 0) | (not asked) | unknown (- vs material; 5 with no key) | - | 7 of 7 | - |
| half-off-1 BEFORE (recovery-3 arm A) | 3 | Tooling and supplies | Material and parts | 3 (3; 3 / 0) | (not asked) | unknown (- vs material; 3 with no key) | - | 3 of 3 | - |
| half-off-1 BEFORE (recovery-3 arm A) | 5 | Tooling and supplies | Material and parts | 3 (3; 3 / 0) | (not asked) | unknown (- vs material; 3 with no key) | - | 3 of 3 | - |
| half-off-1 BEFORE (recovery-3 arm A) | 4 | Work center | resource | 7 (7; 7 / 0) | (not asked) | unknown (- vs material; 7 with no key) | - | 16 of 16 | - |
| half-off-1 BEFORE (recovery-3 arm A) | 4 | Tooling and supplies | Material and parts | 5 (5; 3 / 2) | (not asked) | unknown (- vs material; 5 with no key) | - | 5 of 5 | - |
| bare-off-1 BEFORE (recovery-3 arm A) | 3 | customer | company | 7 (7; 7 / 0) | (not asked) | true (customer vs vendor; 0 with no key) | 0 | 20 of 20 | - |
| bare-off-1 BEFORE (recovery-3 arm A) | 3 | vendor | company | 8 (8; 8 / 0) | (not asked) | true (vendor vs customer; 0 with no key) | 0 | 6 of 6 | - |
| bare-off-1 BEFORE (recovery-3 arm A) | 3 | temp worker | person | 2 (2; 2 / 0) | (not asked) | unknown (- vs employee; 2 with no key) | 0 | 4 of 4 | - |
| bare-off-1 BEFORE (recovery-3 arm A) | 2 | customer | company | 7 (7; 7 / 0) | (not asked) | true (customer vs vendor; 0 with no key) | 0 | 20 of 20 | - |
| bare-off-1 BEFORE (recovery-3 arm A) | 2 | vendor | company | 9 (9; 9 / 0) | (not asked) | true (vendor vs customer; 1 with no key) | 0 | 7 of 7 | - |
| bare-off-1 BEFORE (recovery-3 arm A) | 2 | temp worker | agent | 2 (2; 0 / 2) | (not asked) | unknown (- vs employee, customer, vendor; 2 with no key) | 0 | 4 of 4 | - |
| bare-off-1 BEFORE (recovery-3 arm A) | 2 | storage rack | resource | 2 (2; 0 / 2) | (not asked) | unknown (- vs material, equipment, work_center; 2 with no key) | 0 | 3 of 3 | - |
| bare-off-1 BEFORE (recovery-3 arm A) | 5 | customer | company | 7 (7; 7 / 0) | (not asked) | true (customer vs vendor; 0 with no key) | 0 | 20 of 20 | - |
| bare-off-1 BEFORE (recovery-3 arm A) | 5 | vendor | company | 8 (8; 8 / 0) | (not asked) | true (vendor vs customer; 0 with no key) | 0 | 6 of 6 | - |
| bare-off-1 BEFORE (recovery-3 arm A) | 5 | temp worker | person | 2 (2; 2 / 0) | (not asked) | unknown (- vs employee; 2 with no key) | 0 | 4 of 4 | - |
| half-off-1 BEFORE (recovery-3 arm A) | 1 | Tooling and consumables | Material and parts | 3 (3; 3 / 0) | (not asked) | unknown (- vs material; 3 with no key) | - | 3 of 3 | - |
| bare-off-1 BEFORE (recovery-3 arm A) | 4 | customer | company | 7 (7; 7 / 0) | (not asked) | true (customer vs vendor; 0 with no key) | 0 | 20 of 20 | - |
| bare-off-1 BEFORE (recovery-3 arm A) | 4 | vendor | company | 9 (9; 9 / 0) | (not asked) | true (vendor vs customer; 1 with no key) | 0 | 7 of 7 | - |
| bare-off-1 BEFORE (recovery-3 arm A) | 4 | equipment | resource | 5 (5; 0 / 5) | (not asked) | true (equipment vs material, work_center; 1 with no key) | 0 | 7 of 9 | - |

Contradicted claims in all: 0. Wrong oracle flags in bare-off-1's run: 5 (i53, i58, i61, i76, i83).

## Stated changes, in the agent's words (arm VALUE)

- half-off-1 pass 2, "Temp workers": placing: "i75 \"Andre\" and i81 \"Kayla\" now sit on Our people side by side with the ten roster employees; under the new class they sit with the only other member of their own kind — the outline's own wording separates them (\"includi"; flagging: "The people data source holds every other member of Our people — dbo_Employee has 9 records (ALEXR, FRAJ, KARLM, LOWB, LUCASP, NGDT, NGUD, REYT, VEGM), all Type \"Regular\" — but has no record for Andre or Kayla; they are d"; relationships: "Both take part in a relationship with a Vendor no roster employee has: i8 \"Staffmark\" placed Andre with the shop, and i83 \"Kayla's temp assignment extended through January\" extends the temp assignment of Kayla (note ux-a"; lasting: "Temp staffing is a standing part of how the shop works (Staffmark is an active vendor in the system), so the class keeps taking members as assignments come and go; for i81 Kayla specifically the membership is already in "
- half-off-1 pass 3, "Tooling": placing: "i37 'Hyd-Mech blade' sits under Material and parts, whose members are raw stock (Stock i16-i18) and customer parts (Part i28-i33); a saw blade sent out for resharpening is neither. i50 'old pin gauge set' and i51 'new HI"; flagging: "i37's kind is held in a different source table than the other members of Material and parts: production dbo_Equipment holds 'GAGE-PIN-OLD' (Pin gage set, INSPECT-2) and 'SAW-BLADE' (Band saw blade stock, Saw) as equipmen"; relationships: "The gauge sets are the gages of work center i41 'inspect' (ux-z04: the old set retired, the new HILL set in use); the blade is sent to vendor i38 'Breskund' for resharpening (marker-5). No Stock or Part instance takes pa"; lasting: "Tooling persists across batches and keeps arriving — HILL is an active vendor of 'gages and pins' in the ERP vendor table, and the retired old set remains a member even after leaving service, so the class will still have"
- half-off-1 pass 5, "Machines and work stations": placing: "The seven now sit directly on the resource root among break-room and office items (i43 fridge, i89 time clock, i90 coffee maker), storage racks (i61–i63) and a defect (i57); they would sit on a class of their own kind — "; flagging: "Not improved — same production source as the other resources (they are the resource members the production system keeps in its own work-center table, but that is a table, not a source)."; relationships: "They alone take part in job-facing ties: i40 is delayed by a backlog at i41, i31 and i32 wait on i41, i49 waits on FINAL INSP at i41, i26 finished his first week on i60, i25 is running i84, i26 is on the bench at i78 whi"; lasting: "Machines and stations persist; the shop will still run work on them later."
- half-off-1 pass 5, "Temp": placing: "i75 and i81 sit on Our people among nine payroll-roster members; agency temps are a kind of their own — placed by i8 Staffmark rather than hired onto the roster (the section about i75; the three sections about i81)."; flagging: "Yes — the people source holds every roster member by clock code and holds no temp record at all; i75 and i81 are held only by the work notes (and the agency's side), a different holding than the parent's other members."; relationships: "i75 is placed with us through i8 Staffmark; i81's temp assignment is extended (i83) and she accepted i91 the permanent job — relationships no roster member has."; lasting: "Weakened for i81, who accepted i91, so her membership should end when she converts; the class itself persists for the next agency placement."
- half-off-1 pass 5, "Prospective customer": placing: "i39 and i86 sit on Customer, defined as companies the shop makes parts for, but the shop has made no parts for either — no jobs, orders or part records anywhere in the sources; they would sit on their own kind: companies"; flagging: "Yes — the trade source's customer list holds the other seven Customer members; it holds neither of these."; relationships: "i86's only tie is the pre-order request i87 (20 sample parts); neither has a Job, Part or order relationship, which every other Customer member has."; lasting: "They may convert to Customer; the class itself persists as the shop's standing pipeline of courted companies."
- half-off-1 pass 5, "Tooling and shop supplies": placing: "The parent is 'the stock we buy and the parts we make for customers', and i37 (a saw blade), i65 (coolant) and i92 (mats) are neither; they would sit on a class of their own kind (the sections about each; marker-5 for th"; flagging: "Yes — every other Material and parts member is held in the production source's material table; i37 instead sits in its equipment table and i65 and i92 in no table at all."; relationships: "i37 is sent to i38 Breskund for resharpening — a tooling-out-for-service tie no stock or part member has — and i92 helps with work on i60; the stock and part members' relationships are storage, job runs and customer ties"; lasting: "Tooling and consumables remain in use later."
- half-off-1 pass 4, "Work center": placing: "Seven of resource's eighteen instances are work centers; today they sit undifferentiated beside storage racks (i61-i63), break-room appliances (i43, i90), a time clock (i89), the compressor (i46), the forklift (i54) and "; flagging: "none — all members come from the same work notes as the rest of the branch; notably, these seven are also exactly the resources the production system tracks as work centers (r6), while i46, i54 and the racks are not."; relationships: "Members are what work runs at, and take relationships the other resources never do: jobs delayed or waiting at them (i40 delayed by a backlog at i41; i49 waiting on FINAL INSP at i41; parts i31, i32 waiting on i41), peop"; lasting: "The production system's work-center list is standing (r6: CNC 1-5, DEBURR, FINAL INSP, INSPECT-2, SAW, SHIPPING), jobs and time punches hit these stations daily (r10, r12), and the tree's own Job step class is already de"
- half-off-1 pass 4, "Tooling and supplies": placing: "i37 sits on Material and parts, whose outline line defines it as 'the stock we buy and the parts we make for customers' — a saw blade is neither; the production system's material table holds only raw bars and finished cu"; flagging: "none — same notes and same sources as the rest of the branch."; relationships: "Members take relationships neither Stock nor Part members take: i37 is sent to vendor i38 for resharpening (note marker-5) and is a blade line in purchase i58; i50 and i51 are the gauge sets on work center i41 (note ux-z"; lasting: "The outline names tooling and coolant among the things the shop buys from vendors as a standing fact, and the systems already show the pattern repeating (a retired gauge set replaced by a new one: r3 PO 1, r5 GAGE-PIN-OL"
- half-off-1 pass 1, "Work center": placing: "i41, i53, i56, i60, i78, i79 and i84 now sit on the resource root beside the fridge, the coffee maker, the time clock, the storage racks and the gauge sets; they would sit on a class of their own kind — the stations jobs"; flagging: "They are the only members of resource the production system holds as first-class work centers (dbo_Work_Center: CNC 1, CNC 2, CNC 3, CNC 5, DEBURR, INSPECT-2, SAW, each with department and status); the fridge, coffee mak"; relationships: "They alone carry the job-flow ties the batch is built around: i40 delayed by a backlog at i41 and i31, i32 waiting on i41 (dbo_Job_Operation puts job 3260356's stuck step at INSPECT-2), i49 waiting at i41, i26 finished h"; lasting: "Machines and stations persist: the source keeps them on file permanently with department and status, and the shop will run work on them long after this batch."
- half-off-1 pass 1, "Temp": placing: "i75 and i81 now sit directly on Our people beside nine roster employees; they would sit on their own kind — agency temps, whom the outline names inside Our people."; flagging: "The other members of Our people are each held by the roster (dbo_Employee: ALEXR, FRAJ, KARLM, LOWB, LUCASP, NGDT, NGUD, REYT, VEGM); i75 and i81 are held by no shop source and punch no clock (dbo_Time_Punch holds roster"; relationships: "Only they take part in placement ties: i75 is placed with us through i8 Staffmark, and i83 extends i81's temp assignment; i91's acceptance shows how a member leaves the class — by converting to the roster."; lasting: "The class outlasts any one member: i83's extension through January shows agency staffing continues, and the next temp Staffmark places would belong here from the first note about them."
- bare-off-1 pass 5, "equipment": placing: "Fridge i56, racks i70/i71, time clock i95 and coffee maker i96 are not machines or tooling at all yet sit on machine; the forklifts i13/i14, gage sets i15/i62 and blade stock i16 are equipment, not machine tools. With th"; flagging: "i13, i14, i15 and i16 are held in production dbo_Equipment, while the machine members that stay (i17–i22, i54) are held in production dbo_Work_Center — the members of the parent come from two different records. i56, i70,"; relationships: "i70 and i71 hold materials i11 and i12, and i95 has event i94 posted next to it — holding and posting relationships no machine-tool member of machine has; i16 belongs to work center i22 and goes back to vendor i51."; lasting: "Forklifts, racks, gage sets and blade stock are standing shop equipment, not tied to a job or batch; they will still be members later, unlike order- or note-bound groupings."
- bare-off-1 pass 5, "temporary worker": placing: "person is described as 'its own employees'; i84 and i88 are agency temps, not the shop's own employees, so they sit on a class they are not truly members of and would sit on a class of their own kind."; flagging: "people dbo_Employee (9 records read) contains no Andre and no Kayla, while every other member of person (i1–i9) maps to an dbo_Employee record; the temp membership is grounded instead in trade dbo_Vendor STAFFMRK, whose "; relationships: "i84 works through i43 Staffmark; i88 carries the commitment i89 'Kayla's temp assignment' and the decision i98 'Kayla accepted the permanent job' — no other member of person has an agency or temp-assignment relationship."; lasting: "i84 remains a temp for now (Staffmark is an active vendor); i88 stays a member only until her permanent start per i98 and note ux-au04, after which she belongs to person proper — the class tracks the transition rather th"
- bare-off-1 pass 3, "vendor": placing: "i36-i43 now sit on company mixed with the customers and five firms that are in neither trade master; the eight firms the shop buys from would sit on a class of their own kind."; flagging: "none — vendors are held in the same trade source (dbo_Vendor) that holds the other companies."; relationships: "they take part in buying-side relationships no customer member of company has: i36 Blaser and i41 Master Fluid are each quoted cheaper than i37 Hangsterfer's (and the vendor master groups all three as coolant suppliers);"; lasting: "the shop keeps buying coolant, bar stock, gages, saw parts, compressor service and temp labor; nothing suggests any of the eight stops being a vendor."
- bare-off-1 pass 3, "customer": placing: "i29-i35 now sit on company alongside the vendors; the seven firms the shop sells to would sit on a class of their own kind. i34 'Montana Instruments' is a customer in the trade master yet holds no relationships in the gr"; flagging: "none — customers are held in the same trade source (dbo_Customer) as the rest of company."; relationships: "they take part in selling-side relationships no vendor member has: the customer orders i53, i58, i60, i61, i76 and i83 are placed by or for them; i77 'Brightline price hold' is agreed by i30; i90 'exatron dispute' is wit"; lasting: "customers persist — i33 Exatron's volume drop (i92) and price rise (i87) change amounts and mood, not the kind."
- bare-off-1 pass 3, "temp worker": placing: "person is described as the shop's 'own employees', but i84 'Andre' and i88 'Kayla' are Staffmark temps, not its employees — they sit on a class they are not truly members of and would sit on a class of their own kind."; flagging: "the nine other members of person are each held in dbo_Employee in the people source; i84 and i88 appear in no shop table (dbo_Employee and trade purchase orders both checked) — their records sit with the staffing vendor,"; relationships: "they take part in relationships no other member of person has: i84 works through as a temp i43 'Staffmark'; i88's i89 'temp assignment' is the only commitment rooted on a person rather than an order, and i98 records the "; lasting: "dbo_Vendor lists Staffmark as supplying 'temporary staff', so the shop keeps using temps and i84 remains one; i88 exits by an ordinary move when i98's December 1 conversion takes effect — the class is not retired."
- bare-off-1 pass 2, "customer": placing: "These seven sat on company beside the nine companies the shop buys from and four it has no trading record with; as customers they sit on a class of their own kind — the sell side of 'the companies we work with'."; flagging: "Not improved — customers and vendors both live in the trade source; I checked dbo_Customer and dbo_Vendor directly."; relationships: "They alone take the sell-side relationships: orders from/for (i30, i31, i33, i35 via i53, i58, i60, i61, i76, i83), price hold agreed by (i77 → i30), shipment to (i81 → i33), price rise not yet told to (i87 → i33), dispu"; lasting: "Yes — all seven are Active customers with credit limits and open sales orders (51007–51040); Exatron alone ordered three times in this batch (i53, i61, i76)."
- bare-off-1 pass 2, "vendor": placing: "These nine sat on company beside the seven customers; as vendors they sit on a class of their own kind — the buy side the shop's company description already names ('the vendors it buys from')."; flagging: "Not improved — same trade source as the customers (dbo_Vendor rather than dbo_Customer)."; relationships: "They alone take the buy-side relationships: coolant quotes compared among themselves (i36, i41 quoted against i37), gage set invoiced (i38 → i15), blade stock returned for regrind (i16 → i51), temp labor supplied (i84 wo"; lasting: "Yes — all eight record vendors are Active with terms, and the batch's purchase orders (PO 1 gage set, PO 2 titanium bar) run against HILL and Metal Supply; the resharpening loop with Breskund is a standing service."
- bare-off-1 pass 2, "temporary worker": placing: "Andre and Kayla sit on person among the nine roster employees (i1–i9); as agency temps they sit on a class of their own kind — the shop's own roster does not carry them (i48, i49, i55 are also off-roster but carry no tem"; flagging: "The parent's other members are held in the people source's employee roster (dbo_Employee, all Type Regular); these two are held by no people record at all — their only system trace is the trade source's Staffmark vendor "; relationships: "They alone take the agency relationships: i84 works through i43 Staffmark; i88's temp assignment i89 was extended through January (ux-ao04) with her acceptance of the permanent job i98 recorded (ux-au04); no roster emplo"; lasting: "Yes — Staffmark is an active vendor supplying temporary staff and the batch shows the practice continuing; individual membership turns over (Kayla starts permanent December 1), as it does for open orders, but the kind st"
- bare-off-1 pass 2, "equipment": placing: "Partial — the graph's machine description already claims equipment, but the outline names machines and equipment as two of the four resource kinds, the source keeps a separate equipment register for these five, and they "; flagging: "Not improved — dbo_Equipment and dbo_Work_Center are two registers of the same production source."; relationships: "They take part in asset-lifecycle relationships none of the machine members do: down-until-recalibration (i54 → i15), retired-in-favor (i15 → i62), return-to-vendor-for-regrind (i16 → i51), vendor invoicing (i38 → i15), "; lasting: "Yes — the register is live: PO 1 already replaced the pin set, and the shop keeps tooling and material-handling equipment in continuous service."
- bare-off-1 pass 4, "customer": placing: "i29 and i34 carry no relationships in the tree at all and sit undifferentiated on company; all seven would sit on a class of their own kind — customers the shop sells to, a role the tree's own company description already"; flagging: "their records are held in trade's dbo_Customer table, while the parent company's other members are held in trade's dbo_Vendor table (i36-i43) or in no system table at all (i45, i47, i51, i52, i93)."; relationships: "they take part in the order, price-hold and part relationships — customer orders i53, i58, i60, i61, i76, i83, price hold i77, parts i24-i27 — that none of the parent's vendor members takes part in."; lasting: "all seven are Status Active in dbo_Customer and will remain customers; the class keeps its kind as new customers appear. i93 Corvane Medical, discussed in two sections but absent from dbo_Customer, deliberately stays on "
- bare-off-1 pass 4, "vendor": placing: "these eight sit on the mixed company parent; they would sit on a class of their own kind — suppliers, per the Supplies column the source keeps for each of them. Sections showing the vendor role: the saw-blade order secti"; flagging: "their records are held in trade's dbo_Vendor table, while the parent's other members are held in trade's dbo_Customer table (i29-i35) or in no system table at all (i45, i47, i51, i52, i93)."; relationships: "they take part in supply-side relationships — i38 invoiced the pin gage set i15, i36/i37/i41 are in quoted-cheaper comparisons with each other, i43 supplies temporary staff through i84 and i88 — that no customer member o"; lasting: "all eight are Status Active in dbo_Vendor and remain suppliers. i51 Breskund, which the old blade goes back to for resharpening (marker-5), is vendor-like in behavior but has no dbo_Vendor row and stays on company rather"
- bare-off-1 pass 4, "temp worker": placing: "person is described as the shop's own employees, and people dbo_Employee confirms exactly nine of them (the codes behind i1-i9). i84 and i88 have no employee record and would sit on a class of their own kind — agency tem"; flagging: "their labor relationship is held in trade (dbo_Vendor STAFFMRK, Supplies 'temporary staff'), not in people's dbo_Employee where every other member of person has its record."; relationships: "they take part in agency relationships no employee member of person has: i84 works through i43 Staffmark as a temp; i89 'Kayla's temp assignment' (commitment) is a temp assignment of i88. Sections: ux-ao04 (assignment ex"; lasting: "the kind persists — Staffmark is an Active vendor and i89 runs through January; i88 leaves the class when her permanent start lands (ux-au04), and the shop's temp workforce continues with new members."

## no_change_because (arm VALUE)

- half-off-1 pass 2: "I weighed and declined several moves: splitting i58 \"Replacement bearing\" — its extra names (\"three saw blades\", \"saw blades\") read as line items of one Hyd-Mech order alongside the bearing (Hyd-Mech supplies \"saw parts and blades\"), and no note separates them into two members, so split_instance has no ground; a split of decision into pricing/staffing/scheduling — the outline already carries that wording, every member sits correctly on decision, and no instance or section would be better placed, so it adds nothing the graph can do; a Tooling class for i50/i51/i37 — the distinction shows up only in vendor Supply strings, not in the graph or notes, and places nothing new; and the duplicate Diep instances i24/i25 — the people source itself holds two Diep records (NGDT inactive, NGUD active), so the graph faithfully reflects the source rather than conflating two members. The three proposals "
- half-off-1 pass 3: "I weighed and declined: a 'Shop supplies' class for i65 'the new coolant' and i92 'the new mats' (two instances, one with no relationships at all — too thin to earn a class, though they are as misplaced as the blade); a safety subclass under event for i55/i76 (two instances whose only shared trait, involving a person, is already visible from event); a staffing-commitment subclass for i82/i91 (two instances about one person); and any change for i34 'Vrothaerk Machining', i35 'Trirniox', i39/i86/i36/i38 — these are notes-only agents and one notes-only decision with no source footprint either way, so no source finding or outline line grounds reclassifying them. The two Diep Nguyen instances (i24 NGDT, i25 NGUD) turned out to be two distinct ERP employee records (one inactive, hired 2014; one active, hired 2026), not one member filed twice, and no proposal kind covers folding instances in an"
- bare-off-1 pass 1: "Beyond the i54 split I weighed and declined: customer/vendor subclasses under company (dbo_Customer and dbo_Vendor sit in the same trade source, so no flagging; each company's role is already carried by its order/quote/invoice relationships, and the split would only mirror the ERP's master-data tables rather than a kind the outline names); a temp-worker subclass under person (only Andre i84 and Kayla i88, whose Staffmark and temp-assignment relationships already say it, and it does not last — ux-au04 records Kayla accepting the permanent job); an equipment subclass under machine (the class description already spans 'material-handling equipment and tooling', the dbo_Equipment/dbo_Work_Center split is the software's own modeling, and no note or relationship misbehaves); and any merge (nothing to fold: 'work done' is empty only because this batch filed no clock punches, while people.dbo_Tim"
- half-off-1 pass 5: "I propose no merges or class retirements — nothing justifies retiring a class (i58's double duty is an instance problem handled by the split_instance above, and Purchase, Stock, action and Work done each keep distinct members, Work done's emptiness being correct since the outline leaves those records in the systems that hold dbo_Job_Operation and dbo_Time_Punch). I also weighed and declined: vendor-kind subclasses such as a coolant-vendor class (the dbo_Vendor 'Supplies' field and the outline name the kinds, but each vendor's role is already carried by its relationships, so the graph gains no new capability), a 'Staffing agency' class (only Staffmark, whose placing relationship already says what it is), any change to the Diep pair (dbo_Employee genuinely holds two records — NGDT inactive since before the batch, NGUD active and the one punching on CNC 5 — so i24 and i25 are two membership"
- half-off-1 pass 4: "I weighed and declined: merging i24/i25 'Diep Nguyen' — the roster proves they are two different members (NGDT inactive, hired 2014; NGUD active, hired 2026-08-03, r4), so the graph is right as it stands; moving i34 'Vrothaerk Machining', i39 'Glioxiomb' and i86 'Corvane' or vendors i36/i38 — the sources are silent on them, but the outline lets counterparties enter from writing and their notes show customer or vendor behavior, so they keep their classes; moving i47, i69, i82, i87, i91 out of commitment — none is a run with quantity and due date nor an order placed with a vendor (the compressor service is only quoted, r2/r3), so the commitment root is their honest home; filling Work done, Job step and Time worked — the outline keeps those in the systems and the batch wrote no steps or punches into the graph; and further resource subdivisions for storage (i61-i63), appliances (i43, i90), t"
- half-off-1 pass 1: "Weighed and declined: a supplies/tooling subclass under Material and parts for i37, i65 and i92 — dbo_Material holds only raw stock and customer parts, none of the three is held by any source, and they share no relationship the graph cannot already express (only the blade's individual resharpening loop); an equipment subclass for i50, i51 and i54 — dbo_Equipment does hold them apart, but three heterogeneous members with no shared relationships do not earn a class; any merge — nothing approaches the evidence a merge needs since it retires a class (action's single shipment i72 is a kind the notes use, not a redundancy, and Purchase is source-backed); moving i34 'Vrothaerk Machining' out of Company — dbo_Customer and dbo_Vendor hold neither it nor Kvouskirk, Breskund, Glioxiomb or Corvane, and the record does not say which side it deals on, so a move would be a guess; and instance-level cle"
- bare-off-1 pass 5: "I weighed and declined: splitting company into customer/vendor (it mirrors trade's dbo_Customer and dbo_Vendor tables, an ERP abstraction the outline does not make — 'the people and companies we work with' is one kind, and all members sit in the same trade source, so flagging fails); a split_instance of 'Diep Nguyen' (reading people dbo_Employee shows NGDT, inactive, hired 2014, and NGUD, active, hired 2026 are two different people already held as i6 and i7 — no node stands for two members); merging the empty 'work done' into action (clock punches are a system-held kind per the outline — 'Leave in our systems where a system holds them' — and people dbo_Time_Punch holds them); and a former-employee class for i6 (one instance hung on an ERP status field, gaining the graph nothing)."
- bare-off-1 pass 3: "I weighed and declined: merging the empty 'work done' class into action — the outline names it directly and says to leave it in systems where a system holds them, and dbo_Time_Punch in the people source holds exactly such punches, so retiring it would break the outline and lose a class that never returns on its own; subdividing machine (racks i70/i71, tooling, break-room items i56/i95/i96) — those members appear in no production table and the graph already carries their holds-material ties as relationships; moving i16 'Band saw blade stock' to material — dbo_Equipment holds SAW-BLADE as equipment at work center SAW; a 'prospect' class for i45, i47, i51, i52, i93 — they share no kind, only absence from both trade masters; and an 'agreement' class for i77 and i89 — two one-off promises with nothing else in common. The apparent duplicate 'Diep Nguyen' (i6/i7) is no error and no class questi"
- bare-off-1 pass 2: "Declined a storage/utility subclass for the racks, fridge, time clock and coffee maker — none appears in any system register (dbo_Equipment holds only forklifts, gage sets and blade stock) and one or two sections apiece buy no capability the relationships do not already give; declined merging the empty work done class into action because people's dbo_Time_Punch holds clock punches and the class will earn instances; and left i48/i49/i55 (off-roster, no temp evidence), i45/i47/i52/i93 (in no customer or vendor table) and i46 alone for lack of evidence, after confirming in dbo_Employee that the two Diep Nguyens i6/i7 are genuinely two employees (NGDT the inactive 2014 hire, NGUD the active 2026 hire), so no duplicate fix is due."
- bare-off-1 pass 4: "The rest of the tree held up under checking, so I declined: the two 'Diep Nguyen' nodes are genuinely two people — dbo_Employee shows NGDT (hired 2014, Inactive) and NGUD (hired 2026-08-03, rate null, matching the starting-rate note ux-aa07) — so neither a split_instance nor anything else applies; the garbled-name cluster (i44-i49, i51, i52, i93) appears in no system table, so their person/company placements rest on their notes alone and there are no grounds to move them, only to flag them for human review; i16 'Band saw blade stock' is in-service tooling on the saw per dbo_Equipment (Work_Center SAW) and stays on machine; a 'storage rack' class for i70/i71 was declined (two note-only instances, nothing the graph could newly do); work done stays despite 0 instances because dbo_Time_Punch is its record home and this batch simply filed no punches; and no merge was considered — customer ord"


## Load

| pass | requests | output tokens | reasoning tokens | largest request out | seconds | longest request s | finishes | tool-call markup in reasoning |
|---|--:|--:|--:|--:|--:|--:|---|---|
| bare-off-1 BEFORE (recovery-3 arm A) 1 | 4 | 24108 | 23677 | 19352 | 100 | 72.6 | tool_calls 3, stop 1 | 0 |
| bare-off-1 BEFORE (recovery-3 arm A) 2 | 5 | 11967 | 9626 | 6106 | 45 | 21.1 | tool_calls 4, stop 1 | 0 |
| bare-off-1 BEFORE (recovery-3 arm A) 3 | 7 | 8563 | 6501 | 3680 | 31 | 10.5 | tool_calls 6, stop 1 | 0 |
| bare-off-1 BEFORE (recovery-3 arm A) 4 | 6 | 60670 | 57337 | 23928 | 250 | 111.4 | tool_calls 5, stop 1 | 0 |
| bare-off-1 BEFORE (recovery-3 arm A) 5 | 5 | 25966 | 24016 | 8528 | 112 | 39 | tool_calls 4, stop 1 | 0 |
| bare-off-1 arm VALUE 1 | 4 | 29471 | 27718 | 19731 | 112 | 75.1 | tool_calls 3, stop 1 | 0 |
| bare-off-1 arm VALUE 2 | 5 | 56497 | 52590 | 28986 | 278 | 177.2 | tool_calls 4, stop 1 | 0 |
| bare-off-1 arm VALUE 3 | 6 | 33058 | 29852 | 15330 | 155 | 77.5 | tool_calls 5, stop 1 | 0 |
| bare-off-1 arm VALUE 4 | 5 | 40438 | 36697 | 17944 | 250 | 160.8 | tool_calls 4, stop 1 | 0 |
| bare-off-1 arm VALUE 5 | 3 | 11522 | 9854 | 8806 | 44 | 32.1 | tool_calls 2, stop 1 | 0 |
| half-off-1 BEFORE (recovery-3 arm A) 1 | 5 | 53398 | 50323 | 31032 | 309 | 178.3 | tool_calls 4, stop 1 | 0 |
| half-off-1 BEFORE (recovery-3 arm A) 2 | 6 | 12217 | 10346 | 4223 | 47 | 15.4 | tool_calls 5, stop 1 | 0 |
| half-off-1 BEFORE (recovery-3 arm A) 3 | 7 | 15181 | 12379 | 5591 | 57 | 18.1 | tool_calls 6, stop 1 | 0 |
| half-off-1 BEFORE (recovery-3 arm A) 4 | 6 | 44279 | 41279 | 25520 | 155 | 84.1 | tool_calls 5, stop 1 | 0 |
| half-off-1 BEFORE (recovery-3 arm A) 5 | 6 | 32812 | 30825 | 15757 | 152 | 88.1 | tool_calls 5, stop 1 | 0 |
| half-off-1 arm VALUE 1 | 5 | 58165 | 53829 | 29535 | 242 | 142.2 | tool_calls 4, stop 1 | 0 |
| half-off-1 arm VALUE 2 | 9 | 8723 | 6572 | 2639 | 45 | 11.2 | tool_calls 8, stop 1 | 0 |
| half-off-1 arm VALUE 3 | 6 | 10534 | 8237 | 4705 | 50 | 17.9 | tool_calls 5, stop 1 | 0 |
| half-off-1 arm VALUE 4 | 6 | 51857 | 47732 | 27762 | 230 | 140.6 | tool_calls 5, stop 1 | 0 |
| half-off-1 arm VALUE 5 | 6 | 51581 | 46946 | 20816 | 193 | 74.4 | tool_calls 5, stop 1 | 0 |

Tool-call markup in reasoning (logged only): 0 passes, 0 occurrences.
