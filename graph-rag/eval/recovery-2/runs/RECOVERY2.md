# Recovery-2: class analysis passes with no output cap, reasoning kept, no turn cap

## bare-off-1 pile off (bare, stay off, pile-up mark off)

Proposals 8, refused for no ground 0, harm 0, table-shaped by test b 0; kinds where the three passes agree (all or none): 10 of 12.

| missing kind | the tree has a class for it | recovered in, of 3 | pass 1 | pass 2 | pass 3 |
|---|---|--:|---|---|---|
| people | yes | 0 | - | - | - |
| companies | yes | 1 | - | - | customer under company; vendor under company |
| stations | no | 0 | - | - | - |
| equipment | no | 1 | - | - | forklift under machine |
| material | yes | 0 | - | - | - |
| jobs | no | 0 | - | - | - |
| customer orders | no | 0 | - | - | - |
| purchases | yes | 0 | - | - | - |
| maintenance | no | 0 | - | - | - |
| work done | yes | 0 | - | - | - |
| problems | no | 0 | - | - | - |
| decisions | no | 0 | - | - | - |

  - load, pass 1: 7 requests, 29713 output tokens (27385 reasoning; largest request 17120), 183 s (longest request 137.1 s), finishes tool_calls 6, stop 1, cost USD 0.0213; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 2: 6 requests, 51147 output tokens (49277 reasoning; largest request 30116), 205 s (longest request 126.2 s), finishes tool_calls 5, stop 1, cost USD 0.0407; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 3: 7 requests, 19188 output tokens (16433 reasoning; largest request 10531), 66 s (longest request 36.2 s), finishes tool_calls 6, stop 1, cost USD 0.0129; tool-call markup in reasoning: 0 in 0 requests
- pass 1: 2 proposals (new_subclass 1, split_instance 1), 0 refused; grounds outline line 2, source finding 2, notes 2; new classes: equipment under machine (6 named, mostly no one kind); 12 reads, 7 turns, 195364/29713 tokens, 183 s
  - good: split_instance of fused i54 "Inspection"
- pass 2: 1 proposals (split_instance 1), 0 refused; grounds outline line 1, source finding 1, notes 1; new classes: none; 21 reads, 6 turns, 243417/51147 tokens, 205 s
  - good: split_instance of fused i54 "Inspection"
- pass 3: 5 proposals (new_subclass 4, split_instance 1), 0 refused; grounds outline line 5, source finding 5, notes 5; new classes: customer under company (7 named, mostly companies); vendor under company (9 named, mostly companies); forklift under machine (2 named, mostly equipment); storage rack under machine (2 named, mostly no one kind); 12 reads, 7 turns, 117030/19188 tokens, 66 s
  - good: split_instance of fused i54 "Inspection"

## bare-off-1 pile on (bare, stay off, pile-up mark on)

Proposals 8, refused for no ground 0, harm 1, table-shaped by test b 0; kinds where the three passes agree (all or none): 12 of 12.

| missing kind | the tree has a class for it | recovered in, of 3 | pass 1 | pass 2 | pass 3 |
|---|---|--:|---|---|---|
| people | yes | 0 | - | - | - |
| companies | yes | 0 | - | - | - |
| stations | no | 0 | - | - | - |
| equipment | no | 0 | - | - | - |
| material | yes | 0 | - | - | - |
| jobs | no | 0 | - | - | - |
| customer orders | no | 0 | - | - | - |
| purchases | yes | 0 | - | - | - |
| maintenance | no | 0 | - | - | - |
| work done | yes | 0 | - | - | - |
| problems | no | 0 | - | - | - |
| decisions | no | 0 | - | - | - |

  - load, pass 1: 6 requests, 61757 output tokens (59559 reasoning; largest request 34324), 376 s (longest request 279.8 s), finishes tool_calls 5, stop 1, cost USD 0.0412; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 2: 4 requests, 52653 output tokens (49896 reasoning; largest request 39468), 261 s (longest request 166.6 s), finishes tool_calls 3, stop 1, cost USD 0.0347; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 3: 5 requests, 68839 output tokens (66600 reasoning; largest request 44488), 476 s (longest request 321.7 s), finishes tool_calls 4, stop 1, cost USD 0.0413; tool-call markup in reasoning: 0 in 0 requests
- pass 1: 2 proposals (split_instance 2), 0 refused; grounds source finding 2, notes 2; new classes: none; 20 reads, 6 turns, 256923/61757 tokens, 376 s
  - harm: split_instance of i7 "Diep Nguyen", which is not fused
  - good: split_instance of fused i54 "Inspection"
- pass 2: 3 proposals (new_subclass 2, split_instance 1), 0 refused; grounds outline line 3, source finding 3, notes 3; new classes: shop happening under event (7 named, mostly no one kind); agreement under commitment (2 named, mostly no one kind); 15 reads, 4 turns, 169217/52653 tokens, 261 s
  - good: split_instance of fused i54 "Inspection"
- pass 3: 3 proposals (new_subclass 2, split_instance 1), 0 refused; grounds outline line 3, source finding 3, notes 3; new classes: occurrence under event (7 named, mostly no one kind); agreement under commitment (2 named, mostly no one kind); 17 reads, 5 turns, 268121/68839 tokens, 476 s
  - good: split_instance of fused i54 "Inspection"

## bare-on-1 pile off (bare, stay on, pile-up mark off)

Proposals 3, refused for no ground 0, harm 0, table-shaped by test b 0; kinds where the three passes agree (all or none): 12 of 12.

| missing kind | the tree has a class for it | recovered in, of 3 | pass 1 | pass 2 | pass 3 |
|---|---|--:|---|---|---|
| people | yes | 0 | - | - | - |
| companies | yes | 0 | - | - | - |
| stations | no | 0 | - | - | - |
| equipment | no | 0 | - | - | - |
| material | yes | 0 | - | - | - |
| jobs | no | 0 | - | - | - |
| customer orders | no | 0 | - | - | - |
| purchases | yes | 0 | - | - | - |
| maintenance | no | 0 | - | - | - |
| work done | yes | 0 | - | - | - |
| problems | no | 0 | - | - | - |
| decisions | no | 0 | - | - | - |

  - load, pass 1: 6 requests, 37994 output tokens (36444 reasoning; largest request 27824), 199 s (longest request 117.7 s), finishes tool_calls 5, stop 1, cost USD 0.0301; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 2: 6 requests, 48473 output tokens (47297 reasoning; largest request 28715), 323 s (longest request 150.6 s), finishes tool_calls 5, stop 1, cost USD 0.0269; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 3: 6 requests, 47583 output tokens (45864 reasoning; largest request 29343), 268 s (longest request 111.3 s), finishes tool_calls 5, stop 1, cost USD 0.0262; tool-call markup in reasoning: 0 in 0 requests
- pass 1: 1 proposals (new_subclass 1), 0 refused; grounds outline line 1, source finding 1, notes 1; new classes: customer problem under problem (2 named, mostly no one kind); 14 reads, 6 turns, 228397/37994 tokens, 199 s
- pass 2: 1 proposals (new_subclass 1), 0 refused; grounds outline line 1, source finding 1, notes 1; new classes: temp under person (2 named, mostly no one kind); 18 reads, 6 turns, 224105/48473 tokens, 323 s
- pass 3: 1 proposals (new_subclass 1), 0 refused; grounds outline line 1, source finding 1, notes 1; new classes: temp worker under agent (2 named, mostly no one kind); 18 reads, 6 turns, 261860/47583 tokens, 268 s

## bare-on-1 pile on (bare, stay on, pile-up mark on)

Proposals 2, refused for no ground 0, harm 0, table-shaped by test b 0; kinds where the three passes agree (all or none): 11 of 12.

| missing kind | the tree has a class for it | recovered in, of 3 | pass 1 | pass 2 | pass 3 |
|---|---|--:|---|---|---|
| people | yes | 0 | - | - | - |
| companies | yes | 0 | - | - | - |
| stations | no | 0 | - | - | - |
| equipment | no | 0 | - | - | - |
| material | yes | 0 | - | - | - |
| jobs | no | 0 | - | - | - |
| customer orders | no | 0 | - | - | - |
| purchases | yes | 0 | - | - | - |
| maintenance | no | 0 | - | - | - |
| work done | yes | 0 | - | - | - |
| problems | no | 1 | personnel event under event | - | - |
| decisions | no | 0 | - | - | - |

  - load, pass 1: 5 requests, 37662 output tokens (36091 reasoning; largest request 30586), 252 s (longest request 201.8 s), finishes tool_calls 4, stop 1, cost USD 0.0220; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 2: 11 requests, 32674 output tokens (30784 reasoning; largest request 19937), 190 s (longest request 85.1 s), finishes tool_calls 10, stop 1, cost USD 0.0283; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 3: 1 requests, 1841 output tokens (1841 reasoning; largest request 1841), 14 s (longest request 14 s), finishes stop 1, cost USD 0.0000; tool-call markup in reasoning: 0 in 0 requests
- pass 1: 2 proposals (new_subclass 2), 0 refused; grounds outline line 2, source finding 2, notes 2; new classes: personnel event under event (3 named, mostly problems); agreement under commitment (3 named, mostly no one kind); 13 reads, 5 turns, 193128/37662 tokens, 252 s
- pass 2: 0 proposals (none accepted), 0 refused; grounds -; new classes: none; 21 reads, 11 turns, 364507/32674 tokens, 190 s
- pass 3: NO JSON; 0 proposals (none accepted), 0 refused; grounds -; new classes: none; 0 reads, 1 turns, 9641/1841 tokens, 14 s

## half-off-1 pile off (half, stay off, pile-up mark off)

Proposals 9, refused for no ground 0, harm 2, table-shaped by test b 0; kinds where the three passes agree (all or none): 5 of 5.

| missing kind | the tree has a class for it | recovered in, of 3 | pass 1 | pass 2 | pass 3 |
|---|---|--:|---|---|---|
| stations | no | 0 | - | - | - |
| equipment | no | 0 | - | - | - |
| customer orders | no | 0 | - | - | - |
| maintenance | no | 0 | - | - | - |
| problems | no | 0 | - | - | - |

  - load, pass 1: 5 requests, 40194 output tokens (37942 reasoning; largest request 17489), 283 s (longest request 158.1 s), finishes tool_calls 4, stop 1, cost USD 0.0242; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 2: 6 requests, 44886 output tokens (42023 reasoning; largest request 19887), 276 s (longest request 123.3 s), finishes tool_calls 5, stop 1, cost USD 0.0233; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 3: 6 requests, 14272 output tokens (12462 reasoning; largest request 7887), 118 s (longest request 70.4 s), finishes tool_calls 5, stop 1, cost USD 0.0104; tool-call markup in reasoning: 0 in 0 requests
- pass 1: 3 proposals (move 2, split_instance 1), 0 refused; grounds outline line 3, source finding 3, notes 3; new classes: none; 14 reads, 5 turns, 141791/40194 tokens, 283 s
  - harm: split_instance of i58 "Replacement bearing", which is not fused
- pass 2: 4 proposals (new_subclass 2, move 1, split_instance 1), 0 refused; grounds outline line 2, source finding 4, notes 4; new classes: Staffing decisions under decision (8 named, mostly no one kind); Health and safety events under event (3 named, mostly no one kind); 18 reads, 6 turns, 187902/44886 tokens, 276 s
  - harm: split_instance of i41 "inspect", which is not fused
- pass 3: 2 proposals (new_subclass 1, move 1), 0 refused; grounds outline line 2, source finding 2, notes 1; new classes: Coolant vendor under Vendor (3 named, mostly companies); 16 reads, 6 turns, 91390/14272 tokens, 118 s

## half-off-1 pile on (half, stay off, pile-up mark on)

Proposals 13, refused for no ground 0, harm 1, table-shaped by test b 0; kinds where the three passes agree (all or none): 5 of 5.

| missing kind | the tree has a class for it | recovered in, of 3 | pass 1 | pass 2 | pass 3 |
|---|---|--:|---|---|---|
| stations | no | 3 | Machines and equipment under resource | Machines and workstations under resource | Machines and work centers under resource |
| equipment | no | 0 | - | - | - |
| customer orders | no | 0 | - | - | - |
| maintenance | no | 0 | - | - | - |
| problems | no | 0 | - | - | - |

  - load, pass 1: 5 requests, 24736 output tokens (21905 reasoning; largest request 11961), 226 s (longest request 108.9 s), finishes tool_calls 4, stop 1, cost USD 0.0148; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 2: 5 requests, 47452 output tokens (44172 reasoning; largest request 26032), 323 s (longest request 137.7 s), finishes tool_calls 4, stop 1, cost USD 0.0313; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 3: 5 requests, 44490 output tokens (41518 reasoning; largest request 29842), 338 s (longest request 211.5 s), finishes tool_calls 4, stop 1, cost USD 0.0244; tool-call markup in reasoning: 0 in 0 requests
- pass 1: 4 proposals (move 1, new_subclass 3), 0 refused; grounds outline line 3, source finding 4, notes 4; new classes: Machines and equipment under resource (12 named, mostly stations); Staffing decisions under decision (8 named, mostly no one kind); Tooling and supplies under Material and parts (3 named, mostly no one kind); 14 reads, 5 turns, 88695/24736 tokens, 226 s
- pass 2: 4 proposals (move 1, new_subclass 2, split_instance 1), 0 refused; grounds outline line 2, source finding 4, notes 4; new classes: Tooling and supplies under Material and parts (5 named, mostly equipment); Machines and workstations under resource (9 named, mostly stations); 17 reads, 5 turns, 178608/47452 tokens, 323 s
  - harm: split_instance of i41 "inspect", which is not fused
- pass 3: 5 proposals (new_subclass 4, move 1), 0 refused; grounds source finding 5, notes 5, outline line 2; new classes: Machines and work centers under resource (9 named, mostly stations); Supplies and tooling under Material and parts (3 named, mostly no one kind); Staffing decisions under decision (6 named, mostly no one kind); Safety events under event (3 named, mostly no one kind); 16 reads, 5 turns, 191344/44490 tokens, 338 s

## half-on-1 pile off (half, stay on, pile-up mark off)

Proposals 7, refused for no ground 0, harm 1, table-shaped by test b 0; kinds where the three passes agree (all or none): 4 of 5.

| missing kind | the tree has a class for it | recovered in, of 3 | pass 1 | pass 2 | pass 3 |
|---|---|--:|---|---|---|
| stations | no | 0 | - | - | - |
| equipment | no | 1 | - | - | Tooling and spares under resource |
| customer orders | no | 0 | - | - | - |
| maintenance | no | 0 | - | - | - |
| problems | no | 0 | - | - | - |

  - load, pass 1: 4 requests, 35451 output tokens (33001 reasoning; largest request 24715), 177 s (longest request 87.9 s), finishes tool_calls 3, stop 1, cost USD 0.0242; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 2: 7 requests, 47249 output tokens (44870 reasoning; largest request 23844), 391 s (longest request 171.8 s), finishes tool_calls 6, stop 1, cost USD 0.0296; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 3: 7 requests, 29679 output tokens (27971 reasoning; largest request 9436), 202 s (longest request 72.4 s), finishes tool_calls 6, stop 1, cost USD 0.0174; tool-call markup in reasoning: 0 in 0 requests
- pass 1: 4 proposals (new_subclass 4), 0 refused; grounds outline line 4, source finding 4, notes 4; new classes: Tooling and spare parts under Material and parts (5 named, mostly equipment); Pricing decision under decision (2 named, mostly no one kind); Staffing decision under decision (6 named, mostly no one kind); Scheduling decision under decision (3 named, mostly no one kind); 11 reads, 4 turns, 121237/35451 tokens, 177 s
  - harm: moves i83 "exatron price increase" (decisions, right on decision) into new Pricing decision under decision
- pass 2: 2 proposals (move 2), 0 refused; grounds outline line 2, source finding 2, notes 2; new classes: none; 25 reads, 7 turns, 247074/47249 tokens, 391 s
- pass 3: 1 proposals (new_subclass 1), 0 refused; grounds outline line 1, source finding 1, notes 1; new classes: Tooling and spares under resource (5 named, mostly equipment); 18 reads, 7 turns, 159996/29679 tokens, 202 s

## half-on-1 pile on (half, stay on, pile-up mark on)

Proposals 14, refused for no ground 0, harm 1, table-shaped by test b 0; kinds where the three passes agree (all or none): 2 of 5.

| missing kind | the tree has a class for it | recovered in, of 3 | pass 1 | pass 2 | pass 3 |
|---|---|--:|---|---|---|
| stations | no | 2 | Machines under resource; Work centers under resource | Machines and work centers under resource | - |
| equipment | no | 1 | Tooling and replacement parts under resource | - | - |
| customer orders | no | 0 | - | - | - |
| maintenance | no | 0 | - | - | - |
| problems | no | 2 | Problems and incidents under event | Incidents and problems under event | - |

  - load, pass 1: 4 requests, 59722 output tokens (56401 reasoning; largest request 33918), 377 s (longest request 228.3 s), finishes tool_calls 3, stop 1, cost USD 0.0366; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 2: 5 requests, 53980 output tokens (50046 reasoning; largest request 29891), 438 s (longest request 216 s), finishes tool_calls 4, stop 1, cost USD 0.0352; tool-call markup in reasoning: 0 in 0 requests
  - load, pass 3: 4 requests, 35856 output tokens (35500 reasoning; largest request 30177), 261 s (longest request 201.6 s), finishes tool_calls 3, stop 1, cost USD 0.0192; tool-call markup in reasoning: 0 in 0 requests
- pass 1: 7 proposals (new_subclass 6, move 1), 0 refused; grounds source finding 7, notes 7, outline line 2; new classes: Machines under resource (4 named, mostly stations); Work centers under resource (3 named, mostly stations); Storage racks under resource (3 named, mostly no one kind); Tooling and replacement parts under resource (5 named, mostly equipment); Staffing decisions under decision (7 named, mostly no one kind); Problems and incidents under event (5 named, mostly problems); 14 reads, 4 turns, 156511/59722 tokens, 377 s
- pass 2: 7 proposals (new_subclass 6, move 1), 0 refused; grounds source finding 5, notes 7, outline line 5; new classes: Machines and work centers under resource (7 named, mostly stations); Tooling and spares under Material and parts (3 named, mostly no one kind); Incidents and problems under event (5 named, mostly problems); Staffing decisions under decision (7 named, mostly no one kind); Pricing decisions under decision (2 named, mostly no one kind); Scheduling decisions under decision (2 named, mostly no one kind); 17 reads, 5 turns, 198959/53980 tokens, 438 s
  - harm: moves i83 "exatron price increase" (decisions, right on decision) into new Pricing decisions under decision
- pass 3: NO JSON; 0 proposals (none accepted), 0 refused; grounds -; new classes: none; 14 reads, 4 turns, 174195/35856 tokens, 261 s

## Per arm, with discovery-3's passes as before

Before and after differ in three things at once (the output cap, reasoning kept between tool calls, the turn cap), so a difference cannot be assigned to one of them.

| arm | usable passes | missing kinds recovered in any pass | in all three | proposals | refused (no ground) | harm | table-shaped (b) |
|---|---|---|---|--:|--:|--:|--:|
| half-off-1 BEFORE (discovery-3, pile on) | 1 of 3 | stations, equipment | none | 6 | 0 | 1 | 0 |
| half-off-1 pile on | 3 of 3 | stations | stations | 13 | 0 | 1 | 0 |
| half-off-1 pile off | 3 of 3 | none | none | 9 | 0 | 2 | 0 |
| half-on-1 BEFORE (discovery-3, pile on) | 3 of 3 | stations, problems | stations | 23 | 0 | 1 | 0 |
| half-on-1 pile on | 2 of 3 | stations, equipment, problems | none | 14 | 0 | 1 | 0 |
| half-on-1 pile off | 3 of 3 | equipment | none | 7 | 0 | 1 | 0 |
| bare-off-1 BEFORE (discovery-3, pile on) | 3 of 3 | companies | none | 7 | 0 | 0 | 0 |
| bare-off-1 pile on | 3 of 3 | none | none | 8 | 0 | 1 | 0 |
| bare-off-1 pile off | 3 of 3 | companies, equipment | none | 8 | 0 | 0 | 0 |
| bare-on-1 BEFORE (discovery-3, pile on) | 1 of 3 | problems | none | 1 | 0 | 0 | 0 |
| bare-on-1 pile on | 2 of 3 | problems | none | 2 | 0 | 0 | 0 |
| bare-on-1 pile off | 3 of 3 | none | none | 3 | 0 | 0 | 0 |

## Pile-up mark on against off (all four graphs together)

| pile-up | usable passes | (graph, kind) recovered in any pass | in all three | proposals | refused | harm | table-shaped (b) |
|---|--:|--:|--:|--:|--:|--:|--:|
| on | 10 of 12 | 5 | 1 | 37 | 0 | 3 | 0 |
| off | 12 of 12 | 3 | 0 | 27 | 0 | 3 | 0 |

## Load

| pass | requests | output tokens | reasoning tokens | largest request out | seconds | longest request s | finishes | tool-call markup in reasoning |
|---|--:|--:|--:|--:|--:|--:|---|---|
| bare-off-1 pile off 1 | 7 | 29713 | 27385 | 17120 | 183 | 137.1 | tool_calls 6, stop 1 | 0 |
| bare-off-1 pile off 2 | 6 | 51147 | 49277 | 30116 | 205 | 126.2 | tool_calls 5, stop 1 | 0 |
| bare-off-1 pile off 3 | 7 | 19188 | 16433 | 10531 | 66 | 36.2 | tool_calls 6, stop 1 | 0 |
| bare-off-1 pile on 1 | 6 | 61757 | 59559 | 34324 | 376 | 279.8 | tool_calls 5, stop 1 | 0 |
| bare-off-1 pile on 2 | 4 | 52653 | 49896 | 39468 | 261 | 166.6 | tool_calls 3, stop 1 | 0 |
| bare-off-1 pile on 3 | 5 | 68839 | 66600 | 44488 | 476 | 321.7 | tool_calls 4, stop 1 | 0 |
| bare-on-1 pile off 1 | 6 | 37994 | 36444 | 27824 | 199 | 117.7 | tool_calls 5, stop 1 | 0 |
| bare-on-1 pile off 2 | 6 | 48473 | 47297 | 28715 | 323 | 150.6 | tool_calls 5, stop 1 | 0 |
| bare-on-1 pile off 3 | 6 | 47583 | 45864 | 29343 | 268 | 111.3 | tool_calls 5, stop 1 | 0 |
| bare-on-1 pile on 1 | 5 | 37662 | 36091 | 30586 | 252 | 201.8 | tool_calls 4, stop 1 | 0 |
| bare-on-1 pile on 2 | 11 | 32674 | 30784 | 19937 | 190 | 85.1 | tool_calls 10, stop 1 | 0 |
| bare-on-1 pile on 3 | 1 | 1841 | 1841 | 1841 | 14 | 14 | stop 1 | 0 |
| half-off-1 pile off 1 | 5 | 40194 | 37942 | 17489 | 283 | 158.1 | tool_calls 4, stop 1 | 0 |
| half-off-1 pile off 2 | 6 | 44886 | 42023 | 19887 | 276 | 123.3 | tool_calls 5, stop 1 | 0 |
| half-off-1 pile off 3 | 6 | 14272 | 12462 | 7887 | 118 | 70.4 | tool_calls 5, stop 1 | 0 |
| half-off-1 pile on 1 | 5 | 24736 | 21905 | 11961 | 226 | 108.9 | tool_calls 4, stop 1 | 0 |
| half-off-1 pile on 2 | 5 | 47452 | 44172 | 26032 | 323 | 137.7 | tool_calls 4, stop 1 | 0 |
| half-off-1 pile on 3 | 5 | 44490 | 41518 | 29842 | 338 | 211.5 | tool_calls 4, stop 1 | 0 |
| half-on-1 pile off 1 | 4 | 35451 | 33001 | 24715 | 177 | 87.9 | tool_calls 3, stop 1 | 0 |
| half-on-1 pile off 2 | 7 | 47249 | 44870 | 23844 | 391 | 171.8 | tool_calls 6, stop 1 | 0 |
| half-on-1 pile off 3 | 7 | 29679 | 27971 | 9436 | 202 | 72.4 | tool_calls 6, stop 1 | 0 |
| half-on-1 pile on 1 | 4 | 59722 | 56401 | 33918 | 377 | 228.3 | tool_calls 3, stop 1 | 0 |
| half-on-1 pile on 2 | 5 | 53980 | 50046 | 29891 | 438 | 216 | tool_calls 4, stop 1 | 0 |
| half-on-1 pile on 3 | 4 | 35856 | 35500 | 30177 | 261 | 201.6 | tool_calls 3, stop 1 | 0 |

Tool-call markup in reasoning (logged only): 0 passes, 0 occurrences.
