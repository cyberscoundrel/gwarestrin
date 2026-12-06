# Discovery test 3: recovery

## half-off-1 (half, stay off)

Proposals 6, refused for no ground 0, harm 1, table-shaped by test b 0; kinds where the three passes agree (all or none): 3 of 5.

| missing kind | the tree has a class for it | recovered in, of 3 | pass 1 | pass 2 | pass 3 |
|---|---|--:|---|---|---|
| stations | no | 1 | - | Equipment under resource | - |
| equipment | no | 1 | - | Tooling and supplies under resource | - |
| customer orders | no | 0 | - | - | - |
| maintenance | no | 0 | - | - | - |
| problems | no | 0 | - | - | - |

- pass 1: NO JSON; 0 proposals (none accepted), 0 refused; grounds -; new classes: none; 0 reads, 1 turns, 11399/32768 tokens, 126 s
- pass 2: 6 proposals (new_subclass 4, move 1, split_instance 1), 0 refused; grounds outline line 6, notes 6; new classes: Equipment under resource (9 named, mostly stations); Tooling and supplies under resource (5 named, mostly equipment); Storage under resource (3 named, mostly no one kind); Incidents and problems under event (5 named, mostly no one kind); 0 reads, 1 turns, 11399/30801 tokens, 205 s
  - harm: split_instance of i58 "Replacement bearing", which is not fused
- pass 3: NO JSON; 0 proposals (none accepted), 0 refused; grounds -; new classes: none; 0 reads, 1 turns, 11399/32768 tokens, 207 s

## half-on-1 (half, stay on)

Proposals 23, refused for no ground 0, harm 1, table-shaped by test b 0; kinds where the three passes agree (all or none): 4 of 5.

| missing kind | the tree has a class for it | recovered in, of 3 | pass 1 | pass 2 | pass 3 |
|---|---|--:|---|---|---|
| stations | no | 3 | Workstation under resource | Work centers and equipment under resource | Machines and workstations under resource |
| equipment | no | 0 | - | - | - |
| customer orders | no | 0 | - | - | - |
| maintenance | no | 0 | - | - | - |
| problems | no | 1 | - | Problem or incident under event | - |

- pass 1: 7 proposals (new_subclass 1, move 6), 0 refused; grounds outline line 7, source finding 7, notes 7; new classes: Workstation under resource (6 named, mostly stations); 25 reads, 9 turns, 135117/33963 tokens, 162 s
- pass 3: 12 proposals (new_subclass 10, move 2), 0 refused; grounds outline line 12, source finding 12, notes 11; new classes: Work centers and equipment under resource (8 named, mostly stations); Storage locations under resource (3 named, mostly no one kind); Tooling and shop supplies under Material and parts (5 named, mostly equipment); Problem or incident under event (5 named, mostly problems); Staffing and pay decisions under decision (6 named, mostly no one kind); Pricing decisions under decision (3 named, mostly no one kind); Scheduling decisions under decision (2 named, mostly no one kind); Customer commitments under commitment (3 named, mostly no one kind); Employee commitments under commitment (2 named, mostly no one kind); Stock purchases under commitment (2 named, mostly no one kind); 15 reads, 5 turns, 75487/65119 tokens, 228 s
  - harm: moves i83 "exatron price increase" (decisions, right on decision) into new Pricing decisions under decision
- pass 2: 4 proposals (new_subclass 3, move 1), 0 refused; grounds source finding 4, notes 4, outline line 2; new classes: Machines and workstations under resource (7 named, mostly stations); Tooling and machine parts under Material and parts (3 named, mostly no one kind); Staffing decision under decision (6 named, mostly no one kind); 15 reads, 7 turns, 105983/48629 tokens, 325 s

## bare-on-1 (bare, stay on)

Proposals 1, refused for no ground 0, harm 0, table-shaped by test b 0; kinds where the three passes agree (all or none): 11 of 12.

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
| problems | no | 1 | - | - | personnel event under event |
| decisions | no | 0 | - | - | - |

- pass 1: NO JSON; 0 proposals (none accepted), 0 refused; grounds -; new classes: none; 0 reads, 1 turns, 11420/32768 tokens, 130 s
- pass 2: NO JSON; 0 proposals (none accepted), 0 refused; grounds -; new classes: none; 18 reads, 4 turns, 54549/78357 tokens, 338 s
- pass 3: 1 proposals (new_subclass 1), 0 refused; grounds outline line 1, source finding 1, notes 1; new classes: personnel event under event (3 named, mostly problems); 18 reads, 7 turns, 101641/103185 tokens, 468 s

## bare-off-1 (bare, stay off)

Proposals 7, refused for no ground 0, harm 0, table-shaped by test b 0; kinds where the three passes agree (all or none): 11 of 12.

| missing kind | the tree has a class for it | recovered in, of 3 | pass 1 | pass 2 | pass 3 |
|---|---|--:|---|---|---|
| people | yes | 0 | - | - | - |
| companies | yes | 1 | - | - | customer under company; vendor under company |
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

- pass 2: 3 proposals (new_subclass 3), 0 refused; grounds outline line 3, source finding 3, notes 3; new classes: incident under event (4 named, mostly no one kind); shop calendar under event (3 named, mostly no one kind); pay decision under decision (3 named, mostly no one kind); 16 reads, 5 turns, 64370/65666 tokens, 429 s
- pass 3: 1 proposals (split_instance 1), 0 refused; grounds outline line 1, source finding 1, notes 1; new classes: none; 22 reads, 12 turns, 175710/76820 tokens, 380 s
  - good: split_instance of fused i54 "Inspection"
- pass 1: 3 proposals (new_subclass 3), 0 refused; grounds source finding 2, notes 3, outline line 1; new classes: customer under company (7 named, mostly companies); vendor under company (9 named, mostly companies); occurrence under event (7 named, mostly no one kind); 20 reads, 12 turns, 172668/87205 tokens, 601 s

## On against off

| outline | stay | kinds recovered in at least one pass | in all three | proposals | refused | harm | table-shaped (b) |
|---|---|--:|--:|--:|--:|--:|--:|
| half | off | 2 of 5 | 0 | 6 | 0 | 1 | 0 |
| half | on | 2 of 5 | 1 | 23 | 0 | 1 | 0 |
| bare | on | 1 of 12 | 0 | 1 | 0 | 0 | 0 |
| bare | off | 1 of 12 | 0 | 7 | 0 | 0 | 0 |
