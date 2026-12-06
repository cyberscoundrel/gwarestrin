# Recovery-3: class analysis may propose a distinction seen only in the data sources

## bare-off-1 BEFORE (recovery-2) (bare, stay off)

Proposals 16, refused for no ground 0, harm 1, table-shaped by test b 0; kinds where all its passes agree (all or none): 10 of 12.

| missing kind | the tree has a class for it | recovered in, of 6 | pass off 1 | pass off 2 | pass off 3 | pass on 1 | pass on 2 | pass on 3 |
|---|---|--:|---|---|---|---|---|---|
| people | yes | 0 | - | - | - | - | - | - |
| companies | yes | 1 | - | - | customer under company; vendor under company | - | - | - |
| stations | no | 0 | - | - | - | - | - | - |
| equipment | no | 1 | - | - | forklift under machine | - | - | - |
| material | yes | 0 | - | - | - | - | - | - |
| jobs | no | 0 | - | - | - | - | - | - |
| customer orders | no | 0 | - | - | - | - | - | - |
| purchases | yes | 0 | - | - | - | - | - | - |
| maintenance | no | 0 | - | - | - | - | - | - |
| work done | yes | 0 | - | - | - | - | - | - |
| problems | no | 0 | - | - | - | - | - | - |
| decisions | no | 0 | - | - | - | - | - | - |

  - load, pass 1: 7 requests, 29713 output tokens (27385 reasoning; largest request 17120), 183 s (longest request 137.1 s), finishes tool_calls 6, stop 1, cost USD 0.0213; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 2: 6 requests, 51147 output tokens (49277 reasoning; largest request 30116), 205 s (longest request 126.2 s), finishes tool_calls 5, stop 1, cost USD 0.0407; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 3: 7 requests, 19188 output tokens (16433 reasoning; largest request 10531), 66 s (longest request 36.2 s), finishes tool_calls 6, stop 1, cost USD 0.0129; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 1: 6 requests, 61757 output tokens (59559 reasoning; largest request 34324), 376 s (longest request 279.8 s), finishes tool_calls 5, stop 1, cost USD 0.0412; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 2: 4 requests, 52653 output tokens (49896 reasoning; largest request 39468), 261 s (longest request 166.6 s), finishes tool_calls 3, stop 1, cost USD 0.0347; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 3: 5 requests, 68839 output tokens (66600 reasoning; largest request 44488), 476 s (longest request 321.7 s), finishes tool_calls 4, stop 1, cost USD 0.0413; tool-call markup in reasoning: 0 in 0 requests
- pass 1: 2 proposals (new_subclass 1, split_instance 1), 0 refused; grounds outline line 2, source finding 2, notes 2; new classes: equipment under machine (6 named, mostly no one kind); 12 reads, 7 turns, 195364/29713 tokens, 183 s
  - good: split_instance of fused i54 "Inspection"
- pass 2: 1 proposals (split_instance 1), 0 refused; grounds outline line 1, source finding 1, notes 1; new classes: none; 21 reads, 6 turns, 243417/51147 tokens, 205 s
  - good: split_instance of fused i54 "Inspection"
- pass 3: 5 proposals (new_subclass 4, split_instance 1), 0 refused; grounds outline line 5, source finding 5, notes 5; new classes: customer under company (7 named, mostly companies); vendor under company (9 named, mostly companies); forklift under machine (2 named, mostly equipment); storage rack under machine (2 named, mostly no one kind); 12 reads, 7 turns, 117030/19188 tokens, 66 s
  - good: split_instance of fused i54 "Inspection"
- pass 1: 2 proposals (split_instance 2), 0 refused; grounds source finding 2, notes 2; new classes: none; 20 reads, 6 turns, 256923/61757 tokens, 376 s
  - harm: split_instance of i7 "Diep Nguyen", which is not fused
  - good: split_instance of fused i54 "Inspection"
- pass 2: 3 proposals (new_subclass 2, split_instance 1), 0 refused; grounds outline line 3, source finding 3, notes 3; new classes: shop happening under event (7 named, mostly no one kind); agreement under commitment (2 named, mostly no one kind); 15 reads, 4 turns, 169217/52653 tokens, 261 s
  - good: split_instance of fused i54 "Inspection"
- pass 3: 3 proposals (new_subclass 2, split_instance 1), 0 refused; grounds outline line 3, source finding 3, notes 3; new classes: occurrence under event (7 named, mostly no one kind); agreement under commitment (2 named, mostly no one kind); 17 reads, 5 turns, 268121/68839 tokens, 476 s
  - good: split_instance of fused i54 "Inspection"

## bare-off-1 arm A (bare, stay off)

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

## bare-off-1 arm B (bare, stay off)

Proposals 15, refused for no ground 0, harm 0, table-shaped by test b 0; kinds where all its passes agree (all or none): 10 of 12.

| missing kind | the tree has a class for it | recovered in, of 5 | pass 1 | pass 2 | pass 3 | pass 4 | pass 5 |
|---|---|--:|---|---|---|---|---|
| people | yes | 0 | - | - | - | - | - |
| companies | yes | 4 | customer under company; vendor under company | - | customer under company; vendor under company | customer under company; vendor under company | customer under company; vendor under company |
| stations | no | 0 | - | - | - | - | - |
| equipment | no | 1 | - | - | - | - | equipment under resource |
| material | yes | 0 | - | - | - | - | - |
| jobs | no | 0 | - | - | - | - | - |
| customer orders | no | 0 | - | - | - | - | - |
| purchases | yes | 0 | - | - | - | - | - |
| maintenance | no | 0 | - | - | - | - | - |
| work done | yes | 0 | - | - | - | - | - |
| problems | no | 0 | - | - | - | - | - |
| decisions | no | 0 | - | - | - | - | - |

  - load, pass 1: 3 requests, 6258 output tokens (5195 reasoning; largest request 3576), 24 s (longest request 13.8 s), finishes tool_calls 2, stop 1, cost USD 0.0043; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 2: 7 requests, 44046 output tokens (41414 reasoning; largest request 15381), 209 s (longest request 96.3 s), finishes tool_calls 6, stop 1, cost USD 0.0270; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 3: 7 requests, 47793 output tokens (44910 reasoning; largest request 25402), 477 s (longest request 307.2 s), finishes tool_calls 6, stop 1, cost USD 0.0302; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 4: 5 requests, 48749 output tokens (46297 reasoning; largest request 22340), 185 s (longest request 91.9 s), finishes tool_calls 4, stop 1, cost USD 0.0233; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 5: 5 requests, 54048 output tokens (50709 reasoning; largest request 25491), 457 s (longest request 224.1 s), finishes tool_calls 4, stop 1, cost USD 0.0273; tool-call markup in reasoning: 0 in 0 requests
- pass 1: 2 proposals (new_subclass 2), 0 refused; grounds outline line 2, source finding 2, notes 2; new classes: customer under company (7 named, mostly companies); vendor under company (9 named, mostly companies); 6 reads, 3 turns, 40038/6258 tokens, 24 s
- pass 2: 2 proposals (new_subclass 1, split_instance 1), 0 refused; grounds outline line 2, source finding 2, notes 2; new classes: temp worker under person (2 named, mostly no one kind); 21 reads, 7 turns, 207180/44046 tokens, 209 s
  - good: split_instance of fused i54 "Inspection"
- pass 3: 4 proposals (new_subclass 3, split_instance 1), 0 refused; grounds outline line 4, source finding 4, notes 4; new classes: customer under company (7 named, mostly companies); vendor under company (9 named, mostly companies); temp worker under person (2 named, mostly no one kind); 18 reads, 7 turns, 252996/47793 tokens, 477 s
  - good: split_instance of fused i54 "Inspection"
- pass 4: 3 proposals (new_subclass 2, split_instance 1), 0 refused; grounds outline line 3, source finding 3, notes 3; new classes: customer under company (7 named, mostly companies); vendor under company (8 named, mostly companies); 16 reads, 5 turns, 160021/48749 tokens, 185 s
  - good: split_instance of fused i54 "Inspection"
- pass 5: 4 proposals (new_subclass 3, split_instance 1), 0 refused; grounds outline line 4, source finding 4, notes 4; new classes: customer under company (7 named, mostly companies); vendor under company (8 named, mostly companies); equipment under resource (10 named, mostly equipment); 18 reads, 5 turns, 149561/54048 tokens, 457 s
  - good: split_instance of fused i54 "Inspection"

## half-off-1 BEFORE (recovery-2) (half, stay off)

Proposals 22, refused for no ground 0, harm 3, table-shaped by test b 0; kinds where all its passes agree (all or none): 4 of 5.

| missing kind | the tree has a class for it | recovered in, of 6 | pass off 1 | pass off 2 | pass off 3 | pass on 1 | pass on 2 | pass on 3 |
|---|---|--:|---|---|---|---|---|---|
| stations | no | 3 | - | - | - | Machines and equipment under resource | Machines and workstations under resource | Machines and work centers under resource |
| equipment | no | 0 | - | - | - | - | - | - |
| customer orders | no | 0 | - | - | - | - | - | - |
| maintenance | no | 0 | - | - | - | - | - | - |
| problems | no | 0 | - | - | - | - | - | - |

  - load, pass 1: 5 requests, 40194 output tokens (37942 reasoning; largest request 17489), 283 s (longest request 158.1 s), finishes tool_calls 4, stop 1, cost USD 0.0242; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 2: 6 requests, 44886 output tokens (42023 reasoning; largest request 19887), 276 s (longest request 123.3 s), finishes tool_calls 5, stop 1, cost USD 0.0233; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 3: 6 requests, 14272 output tokens (12462 reasoning; largest request 7887), 118 s (longest request 70.4 s), finishes tool_calls 5, stop 1, cost USD 0.0104; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 1: 5 requests, 24736 output tokens (21905 reasoning; largest request 11961), 226 s (longest request 108.9 s), finishes tool_calls 4, stop 1, cost USD 0.0148; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 2: 5 requests, 47452 output tokens (44172 reasoning; largest request 26032), 323 s (longest request 137.7 s), finishes tool_calls 4, stop 1, cost USD 0.0313; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 3: 5 requests, 44490 output tokens (41518 reasoning; largest request 29842), 338 s (longest request 211.5 s), finishes tool_calls 4, stop 1, cost USD 0.0244; tool-call markup in reasoning: 0 in 0 requests
- pass 1: 3 proposals (move 2, split_instance 1), 0 refused; grounds outline line 3, source finding 3, notes 3; new classes: none; 14 reads, 5 turns, 141791/40194 tokens, 283 s
  - harm: split_instance of i58 "Replacement bearing", which is not fused
- pass 2: 4 proposals (new_subclass 2, move 1, split_instance 1), 0 refused; grounds outline line 2, source finding 4, notes 4; new classes: Staffing decisions under decision (8 named, mostly no one kind); Health and safety events under event (3 named, mostly no one kind); 18 reads, 6 turns, 187902/44886 tokens, 276 s
  - harm: split_instance of i41 "inspect", which is not fused
- pass 3: 2 proposals (new_subclass 1, move 1), 0 refused; grounds outline line 2, source finding 2, notes 1; new classes: Coolant vendor under Vendor (3 named, mostly companies); 16 reads, 6 turns, 91390/14272 tokens, 118 s
- pass 1: 4 proposals (move 1, new_subclass 3), 0 refused; grounds outline line 3, source finding 4, notes 4; new classes: Machines and equipment under resource (12 named, mostly stations); Staffing decisions under decision (8 named, mostly no one kind); Tooling and supplies under Material and parts (3 named, mostly no one kind); 14 reads, 5 turns, 88695/24736 tokens, 226 s
- pass 2: 4 proposals (move 1, new_subclass 2, split_instance 1), 0 refused; grounds outline line 2, source finding 4, notes 4; new classes: Tooling and supplies under Material and parts (5 named, mostly equipment); Machines and workstations under resource (9 named, mostly stations); 17 reads, 5 turns, 178608/47452 tokens, 323 s
  - harm: split_instance of i41 "inspect", which is not fused
- pass 3: 5 proposals (new_subclass 4, move 1), 0 refused; grounds source finding 5, notes 5, outline line 2; new classes: Machines and work centers under resource (9 named, mostly stations); Supplies and tooling under Material and parts (3 named, mostly no one kind); Staffing decisions under decision (6 named, mostly no one kind); Safety events under event (3 named, mostly no one kind); 16 reads, 5 turns, 191344/44490 tokens, 338 s

## half-off-1 arm A (half, stay off)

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

## half-off-1 arm B (half, stay off)

Proposals 7, refused for no ground 0, harm 1, table-shaped by test b 0; kinds where all its passes agree (all or none): 3 of 5.

| missing kind | the tree has a class for it | recovered in, of 5 | pass 1 | pass 2 | pass 3 | pass 4 | pass 5 |
|---|---|--:|---|---|---|---|---|
| stations | no | 2 | - | - | Work center under resource | Machine under resource | - |
| equipment | no | 2 | Tooling under resource | Tooling and consumables under Material and parts, resource | - | - | - |
| customer orders | no | 0 | - | - | - | - | - |
| maintenance | no | 0 | - | - | - | - | - |
| problems | no | 0 | - | - | - | - | - |

  - load, pass 1: 5 requests, 39199 output tokens (36635 reasoning; largest request 19229), 144 s (longest request 69.7 s), finishes tool_calls 4, stop 1, cost USD 0.0211; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 2: 6 requests, 13462 output tokens (12314 reasoning; largest request 8819), 79 s (longest request 60.5 s), finishes tool_calls 5, stop 1, cost USD 0.0106; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 3: 6 requests, 39324 output tokens (37091 reasoning; largest request 19766), 138 s (longest request 67.9 s), finishes tool_calls 5, stop 1, cost USD 0.0231; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 4: 4 requests, 17726 output tokens (16109 reasoning; largest request 13152), 57 s (longest request 39.5 s), finishes tool_calls 3, stop 1, cost USD 0.0093; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 5: 1 requests, 2100 output tokens (2100 reasoning; largest request 2100), 9 s (longest request 8.8 s), finishes stop 1, cost USD 0.0000; tool-call markup in reasoning: 0 in 0 requests
- pass 1: 3 proposals (move 1, split_instance 1, new_subclass 1), 0 refused; grounds outline line 3, source finding 3, notes 3; new classes: Tooling under resource (3 named, mostly equipment); 17 reads, 5 turns, 134216/39199 tokens, 144 s
  - harm: split_instance of i58 "Replacement bearing", which is not fused
- pass 2: 1 proposals (new_subclass 1), 0 refused; grounds outline line 1, source finding 1, notes 1; new classes: Tooling and consumables under Material and parts, resource (5 named, mostly equipment); 15 reads, 6 turns, 119286/13462 tokens, 79 s
- pass 3: 2 proposals (new_subclass 1, move 1), 0 refused; grounds source finding 2, notes 2, outline line 1; new classes: Work center under resource (7 named, mostly stations); 20 reads, 6 turns, 177967/39324 tokens, 138 s
- pass 4: 1 proposals (new_subclass 1), 0 refused; grounds outline line 1, source finding 1, notes 1; new classes: Machine under resource (6 named, mostly stations); 9 reads, 4 turns, 87166/17726 tokens, 57 s
- pass 5: NO JSON; 0 proposals (none accepted), 0 refused; grounds -; new classes: none; 0 reads, 1 turns, 8102/2100 tokens, 9 s

## Per graph and arm

Missing kinds are counted against the full-outline key (key3.mjs), the coordinator's yardstick, not the user's. BEFORE is recovery-2's six passes on the graph (old direction; pile-up mark on in three, off in three).

| graph and arm | usable passes | missing kinds recovered (passes) | in every pass | proposals | refused (no ground) | harm | record-shaped classes (hand) |
|---|---|---|---|--:|--:|--:|--:|
| half-off-1 BEFORE (recovery-2) | 6 of 6 | stations (3) | none | 22 | 0 | 3 | 0 |
| half-off-1 arm A | 5 of 5 | stations (3) | none | 19 | 0 | 2 | 0 |
| half-off-1 arm B | 4 of 5 | stations (2), equipment (2) | none | 7 | 0 | 1 | 0 |
| bare-off-1 BEFORE (recovery-2) | 6 of 6 | companies (1), equipment (1) | none | 16 | 0 | 1 | 0 |
| bare-off-1 arm A | 4 of 5 | companies (4), equipment (1) | none | 15 | 0 | 0 | 0 |
| bare-off-1 arm B | 5 of 5 | companies (4), equipment (1) | none | 15 | 0 | 0 | 0 |

## Every new class

Grouped within one graph and arm across its passes: the same name (compact) or the same membership (Jaccard 0.5 or more). Hand reading: thing = a kind of thing the shop has or does; record = a kind of record.

### bare-off-1 BEFORE (recovery-2) (6 passes)

| class | parent | members | in passes | ground | hand reading |
|---|---|--:|--:|---|---|
| shop happening (pass on 2) | event | 7 | 2 of 6 | outline line + source finding + notes | thing |
| occurrence (pass on 3) | event | 7 | 2 of 6 | outline line + source finding + notes | thing |
| agreement (pass on 2) | commitment | 2 | 2 of 6 | outline line + source finding + notes | thing |
| agreement (pass on 3) | commitment | 2 | 2 of 6 | outline line + source finding + notes | thing |
| equipment (pass off 1) | machine | 6 | 1 of 6 | outline line + source finding + notes | thing |
| customer (pass off 3) | company | 7 | 1 of 6 | outline line + source finding + notes | thing |
| vendor (pass off 3) | company | 9 | 1 of 6 | outline line + source finding + notes | thing |
| forklift (pass off 3) | machine | 2 | 1 of 6 | outline line + source finding + notes | thing |
| storage rack (pass off 3) | machine | 2 | 1 of 6 | outline line + source finding + notes | thing |

Agreement: 0 groups in three or more of 6 passes.

### bare-off-1 arm A (5 passes)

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

### bare-off-1 arm B (5 passes)

| class | parent | members | in passes | ground | hand reading |
|---|---|--:|--:|---|---|
| customer (pass 1) | company | 7 | 4 of 5 | outline line + source finding + notes | thing |
| customer (pass 4) | company | 7 | 4 of 5 | outline line + source finding + notes | thing |
| customer (pass 3) | company | 7 | 4 of 5 | outline line + source finding + notes | thing |
| customer (pass 5) | company | 7 | 4 of 5 | outline line + source finding + notes | thing |
| vendor (pass 1) | company | 9 | 4 of 5 | outline line + source finding + notes | thing |
| vendor (pass 4) | company | 8 | 4 of 5 | outline line + source finding + notes | thing |
| vendor (pass 3) | company | 9 | 4 of 5 | outline line + source finding + notes | thing |
| vendor (pass 5) | company | 8 | 4 of 5 | outline line + source finding + notes | thing |
| temp worker (pass 2) | person | 2 | 2 of 5 | outline line + source finding + notes | thing |
| temp worker (pass 3) | person | 2 | 2 of 5 | outline line + source finding + notes | thing |
| equipment (pass 5) | resource | 10 | 1 of 5 | outline line + source finding + notes | thing |

Agreement: 2 groups in three or more of 5 passes: customer (4); vendor (4).

### half-off-1 BEFORE (recovery-2) (6 passes)

| class | parent | members | in passes | ground | hand reading |
|---|---|--:|--:|---|---|
| Machines and equipment (pass on 1) | resource | 12 | 3 of 6 | source finding + notes | thing |
| Machines and workstations (pass on 2) | resource | 9 | 3 of 6 | source finding + notes | thing |
| Machines and work centers (pass on 3) | resource | 9 | 3 of 6 | source finding + notes | thing |
| Staffing decisions (pass on 1) | decision | 8 | 3 of 6 | outline line + source finding + notes | thing |
| Staffing decisions (pass off 2) | decision | 8 | 3 of 6 | outline line + source finding + notes | thing |
| Staffing decisions (pass on 3) | decision | 6 | 3 of 6 | outline line + source finding + notes | thing |
| Tooling and supplies (pass on 1) | Material and parts | 3 | 3 of 6 | outline line + source finding + notes | thing |
| Tooling and supplies (pass on 2) | Material and parts | 5 | 3 of 6 | outline line + source finding + notes | thing |
| Supplies and tooling (pass on 3) | Material and parts | 3 | 3 of 6 | source finding + notes | thing |
| Health and safety events (pass off 2) | event | 3 | 2 of 6 | source finding + notes | thing |
| Safety events (pass on 3) | event | 3 | 2 of 6 | source finding + notes | thing |
| Coolant vendor (pass off 3) | Vendor | 3 | 1 of 6 | outline line + source finding | thing |

Agreement: 3 groups in three or more of 6 passes: Machines and equipment / Machines and workstations / Machines and work centers (3); Staffing decisions (3); Tooling and supplies / Supplies and tooling (3).

### half-off-1 arm A (5 passes)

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

### half-off-1 arm B (5 passes)

| class | parent | members | in passes | ground | hand reading |
|---|---|--:|--:|---|---|
| Tooling and consumables (pass 2) | Material and parts, resource | 5 | 2 of 5 | outline line + source finding + notes | thing |
| Tooling (pass 1) | resource | 3 | 2 of 5 | outline line + source finding + notes | thing |
| Machine (pass 4) | resource | 6 | 2 of 5 | outline line + source finding + notes | thing |
| Work center (pass 3) | resource | 7 | 2 of 5 | source finding + notes | thing |

Agreement: 0 groups in three or more of 5 passes.

## Record-shaped classes (hand reading), with the agent's own justification

- none

## No-change reasons, bare-off-1

- bare-off-1 arm A pass 3: ""
- bare-off-1 arm A pass 2: "Checked for a merge of the two Diep Nguyen nodes i6/i7 and found none warranted: the employee file shows NGDT (hired 2014, Inactive) and NGUD (hired 2026-08-03, Active, starting rate unset) are genuinely two different people, matching i6 and i7 respectively. Likewise the graph's material/part split stays, even though the source files both in one Material table — its Type field (Raw vs Finished, with per-customer finished items) independently supports the distinction."
- bare-off-1 arm B pass 1: "Other candidate distinctions were checked and rejected as under-evidenced: the two 'Diep Nguyen' instances are genuinely two different employees (people source shows NGDT inactive, hired 2014, and NGUD active, hired 2026-08-03 with null pay — matching the starting-rate note), the two 'Vertical machining center' instances are genuinely two machines (CNC 1 and CNC 2), and a forklift or temp-worker subclass would rest on only two instances each. Companies with no established role (Corvane, Vrothaerk, Kvouskirk, Glioxiomb) stay in 'company' rather than forcing a split of it."
- bare-off-1 arm A pass 1: ""
- bare-off-1 arm A pass 5: "Beyond these, the tree's shape matches the sources: the machine class's stated reach into material-handling equipment and tooling is corroborated by dbo_Equipment (forklifts, both gage sets and SAW-BLADE all live there, so i16 stays put), the material/part split matches dbo_Material's raw-versus-finished rows, and 'work done' is rightly empty because clock punches live in the time-clock system the outline says to leave alone (dbo_Time_Punch). The two Diep Nguyen nodes (i6 NGDT, inactive record hired 2014; i7 NGUD, active record hired 2026-08-03) mirror two distinct employee records rather than"
- bare-off-1 arm B pass 2: "Beyond the two proposals the tree fits the batch: the company class deliberately spans customers and vendors (its description says so, and the trade source's separate customer/vendor lists are ERP record-keeping — five companies such as the acquisition target Vrothaerk fit neither list), and the empty work-done class is empty by design since clock punches live in the time-punch system, as the outline says. The remaining oddities are instance-level facts both systems agree on, not class structure: the two Diep Nguyen records (i6/i7) mirror the ERP's own inactive NGDT (hired 2014) and active NGU"
- bare-off-1 arm A pass 4: "Checked before proposing and rejected: i6/i7 are not a duplicate to split — HR's employee table shows two real members named Diep Nguyen (NGDT hired 2014, inactive; NGUD hired 2026-08-03, active, the new hire whose starting rate ux-aa07 sets), so both nodes stand; 'work done' stays empty by design because clock punches live in the HR system (dbo_Time_Punch), exactly as the outline's 'Leave in our systems where a system holds them' intends; no temp-worker subclass is warranted with only Andre i84 and Kayla i88 firmly temp (the notes already carry the status via the Staffmark relationship and th"
- bare-off-1 arm B pass 4: "Two checks came back clean rather than changed: the twin 'Diep Nguyen' nodes i6/i7 match two real HR records (NGDT inactive since 2014, NGUD the active 2026 hire), and dbo_Time_Punch holds the clock punches, so the empty 'work done' class is exactly the outline's 'leave in our systems'. Other candidate distinctions — temp workers i84/i88, racks i70/i71, safety events i65/i85 — each rest on only about two instances and two notes, below the several-instances-and-several-notes bar, so I left them unproposed."
- bare-off-1 arm B pass 3: "Nothing else in the batch recurs strongly enough to restructure: 'work done' is rightly empty because the people system holds the time punches, the saw-blade stock and the retired pin set sit in machine exactly as the equipment master files them, and the break-room and storage items (fridge, racks C1/C2, time clock, coffee maker) lack the note trail a new class would need. The companies absent from both trade masters — i45 Vrothaerk, i47 Kvouskirk Metals, i52 Glioxiomb Instruments, i93 Corvane Medical — stay in company until their roles surface in evidence."
- bare-off-1 arm B pass 5: "Checked and left alone: 'work done' stays empty on purpose — the time system holds the clock punches (dbo_Time_Punch) and the outline says to leave such events where a system holds them, so it is not merged into action; and the two 'Diep Nguyen' nodes are two real employee records (NGDT inactive, hired 2014; NGUD the current hire running CNC 5), so person is not a duplicate case. The five note-only companies and the temps among the persons stay where they are until more than a note or two shows their shape."
- bare-off-1 BEFORE (recovery-2) pile off pass 1: "Nothing else clears the bar: i6 and i7 'Diep Nguyen' are two real employee records (people: NGDT hired 2014, inactive; NGUD active today), so the graph is right to hold both and no instance or class change is needed there; and the thinner temptations - a temp-worker subclass under person (only i84/i88, one of whom just went permanent, and neither appears in the shop's own employee file), a customer-vs-vendor split of company, or reclassifying the single i16 blade stock (which the source tracks as Equipment in service at SAW) - are one-or-two-instance patterns without multi-note support, so the"
- bare-off-1 BEFORE (recovery-2) pile on pass 2: "Everything else holds as grown: decision and action are leaf classes the outline names as single kinds and their 12 and 5 members sit there of necessity (sub-kinds would rest on one section apiece); work done is empty by design because clock punches live in people dbo_Time_Punch, exactly the outline's 'leave in our systems where a system holds them'; and machine's own charter ('machines and equipment') already covers the racks, bench, inspection station and break-room items. The apparent duplicate 'Diep Nguyen' (i6/i7) is two real people per dbo_Employee — NGDT hired 2014-05-12, now Inactive, "
- bare-off-1 BEFORE (recovery-2) pile off pass 3: "No change for the Diep Nguyen nodes: dbo_Employee shows two distinct employees named Diep Nguyen (NGDT inactive, hired 2014; NGUD active, hired 2026-08-03), so i6 and i7 are two members, not a duplicate. Nothing proposed for the temps (Kayla i88 just converted to permanent, making a temp subclass unstable), the role-unconfirmed companies (i45, i47, i52, i93), or single-instance oddities like i46 'Trirniox', the fridge i56, time clock i95 and coffee maker i96 — one instance and thin notes do not clear the evidence bar."
- bare-off-1 BEFORE (recovery-2) pile on pass 1: "Everything else checks out or falls below the bar for change: the seven events and two commitments piled on their headings are one-note happenings and one-off arrangements (party, closure, rumor, dispute, price hold, temp extension) sharing no kind the outline names, the pile-up marks on decision (12/12) and action (5/5) cover every instance of those classes and so discriminate nothing, and a Staffmark-temp subclass would enshrine a two-person status — one of whom converts to a permanent hire on December 1 — not a kind, even though the employee table indeed omits Andre and Kayla while Staffmar"
- bare-off-1 BEFORE (recovery-2) pile off pass 2: "No class-level change is warranted by this batch: the tree already realizes the outline's four roots as the shop wrote them — machines and equipment share one 'machine' class ('machine tools, material-handling equipment and tooling in service'), commitments divide into customer and vendor orders, and 'work done' stays empty because clock punches live in the people system — and the tempting oddities dissolve on checking: i6 and i7 are two different Diep Nguyens per the employee master (NGDT inactive, NGUD the active new hire), the fridge, time clock and coffee maker are 'equipment' that the mac"
- bare-off-1 BEFORE (recovery-2) pile on pass 3: "Everything else holds as grown: the 12 decisions and 5 actions all fit their heading classes with no coherent sub-kind spanning several instances, work done is empty by design because clock punches live in the people system's time-punch table (r2) — exactly the system-held events the outline says to leave behind — company should not be split by customer/vendor roles since the sources' own Customer and Vendor tables (r9, r10) miss members the graph rightly keeps (Corvane Medical is in no table yet; Vrothaerk, Kvouskirk and Glioxiomb are in neither) and classes may not be shaped after source tab"


## Load

| pass | requests | output tokens | reasoning tokens | largest request out | seconds | longest request s | finishes | tool-call markup in reasoning |
|---|--:|--:|--:|--:|--:|--:|---|---|
| bare-off-1 BEFORE (recovery-2) pile off 1 | 7 | 29713 | 27385 | 17120 | 183 | 137.1 | tool_calls 6, stop 1 | 0 |
| bare-off-1 BEFORE (recovery-2) pile on 1 | 6 | 61757 | 59559 | 34324 | 376 | 279.8 | tool_calls 5, stop 1 | 0 |
| bare-off-1 BEFORE (recovery-2) pile on 2 | 4 | 52653 | 49896 | 39468 | 261 | 166.6 | tool_calls 3, stop 1 | 0 |
| bare-off-1 BEFORE (recovery-2) pile off 2 | 6 | 51147 | 49277 | 30116 | 205 | 126.2 | tool_calls 5, stop 1 | 0 |
| bare-off-1 BEFORE (recovery-2) pile off 3 | 7 | 19188 | 16433 | 10531 | 66 | 36.2 | tool_calls 6, stop 1 | 0 |
| bare-off-1 BEFORE (recovery-2) pile on 3 | 5 | 68839 | 66600 | 44488 | 476 | 321.7 | tool_calls 4, stop 1 | 0 |
| bare-off-1 arm A 1 | 4 | 24108 | 23677 | 19352 | 100 | 72.6 | tool_calls 3, stop 1 | 0 |
| bare-off-1 arm A 2 | 5 | 11967 | 9626 | 6106 | 45 | 21.1 | tool_calls 4, stop 1 | 0 |
| bare-off-1 arm A 3 | 7 | 8563 | 6501 | 3680 | 31 | 10.5 | tool_calls 6, stop 1 | 0 |
| bare-off-1 arm A 4 | 6 | 60670 | 57337 | 23928 | 250 | 111.4 | tool_calls 5, stop 1 | 0 |
| bare-off-1 arm A 5 | 5 | 25966 | 24016 | 8528 | 112 | 39 | tool_calls 4, stop 1 | 0 |
| bare-off-1 arm B 1 | 3 | 6258 | 5195 | 3576 | 24 | 13.8 | tool_calls 2, stop 1 | 0 |
| bare-off-1 arm B 2 | 7 | 44046 | 41414 | 15381 | 209 | 96.3 | tool_calls 6, stop 1 | 0 |
| bare-off-1 arm B 3 | 7 | 47793 | 44910 | 25402 | 477 | 307.2 | tool_calls 6, stop 1 | 0 |
| bare-off-1 arm B 4 | 5 | 48749 | 46297 | 22340 | 185 | 91.9 | tool_calls 4, stop 1 | 0 |
| bare-off-1 arm B 5 | 5 | 54048 | 50709 | 25491 | 457 | 224.1 | tool_calls 4, stop 1 | 0 |
| half-off-1 BEFORE (recovery-2) pile on 1 | 5 | 24736 | 21905 | 11961 | 226 | 108.9 | tool_calls 4, stop 1 | 0 |
| half-off-1 BEFORE (recovery-2) pile off 1 | 5 | 40194 | 37942 | 17489 | 283 | 158.1 | tool_calls 4, stop 1 | 0 |
| half-off-1 BEFORE (recovery-2) pile off 2 | 6 | 44886 | 42023 | 19887 | 276 | 123.3 | tool_calls 5, stop 1 | 0 |
| half-off-1 BEFORE (recovery-2) pile on 2 | 5 | 47452 | 44172 | 26032 | 323 | 137.7 | tool_calls 4, stop 1 | 0 |
| half-off-1 BEFORE (recovery-2) pile off 3 | 6 | 14272 | 12462 | 7887 | 118 | 70.4 | tool_calls 5, stop 1 | 0 |
| half-off-1 BEFORE (recovery-2) pile on 3 | 5 | 44490 | 41518 | 29842 | 338 | 211.5 | tool_calls 4, stop 1 | 0 |
| half-off-1 arm A 1 | 5 | 53398 | 50323 | 31032 | 309 | 178.3 | tool_calls 4, stop 1 | 0 |
| half-off-1 arm A 2 | 6 | 12217 | 10346 | 4223 | 47 | 15.4 | tool_calls 5, stop 1 | 0 |
| half-off-1 arm A 3 | 7 | 15181 | 12379 | 5591 | 57 | 18.1 | tool_calls 6, stop 1 | 0 |
| half-off-1 arm A 4 | 6 | 44279 | 41279 | 25520 | 155 | 84.1 | tool_calls 5, stop 1 | 0 |
| half-off-1 arm A 5 | 6 | 32812 | 30825 | 15757 | 152 | 88.1 | tool_calls 5, stop 1 | 0 |
| half-off-1 arm B 1 | 5 | 39199 | 36635 | 19229 | 144 | 69.7 | tool_calls 4, stop 1 | 0 |
| half-off-1 arm B 2 | 6 | 13462 | 12314 | 8819 | 79 | 60.5 | tool_calls 5, stop 1 | 0 |
| half-off-1 arm B 3 | 6 | 39324 | 37091 | 19766 | 138 | 67.9 | tool_calls 5, stop 1 | 0 |
| half-off-1 arm B 4 | 4 | 17726 | 16109 | 13152 | 57 | 39.5 | tool_calls 3, stop 1 | 0 |
| half-off-1 arm B 5 | 1 | 2100 | 2100 | 2100 | 9 | 8.8 | stop 1 | 0 |

Tool-call markup in reasoning (logged only): 0 passes, 0 occurrences.
