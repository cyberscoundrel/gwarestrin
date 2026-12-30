# The fifth round: the candidate pool out of the worker's context

## Round five's measures

| | guard-on-1 | guard-on-2 | guard-off-1 | guard-off-2 | hand-one-1 (round four) | hand-one-2 (round four) |
|---|--:|--:|--:|--:|--:|--:|
| Guard | on | on | off | off | (none) | (none) |
| **1.** Expected links made, of 82 (the five name-only ones counted) | 67 | 71 | 69 | 69 | 71 | 75 |
| Links to a wrong row; two nodes for one row | 3; 0 | 3; 0 | 2; 0 | 3; 0 | 6; 0 | 2; 0 |
| Nodes made; unwanted; unlabelled | 87; 15; 19 | 90; 17; 18 | 93; 17; 21 | 96; 19; 22 | 87; 16; 13 | 84; 14; 14 |
| **2.** New nodes with a row: right oracle / a wrong one only / none | 41 / 0 / 1 of 42 | 44 / 0 / 0 of 44 | 43 / 1 / 0 of 44 | 42 / 1 / 0 of 43 | 46 / 0 / 0 of 46 | 45 / 0 / 0 of 45 |
| **3.** graph_search_instances a note: median; largest; notes with none; in all | 2; 6; 3; 168 | 2; 5; 5; 161 | 2; 5; 3; 149 | 2; 7; 4; 156 | - | - |
| **3.** graph_list_instances a note: median; largest; notes with none; in all | 0; 4; 49; 29 | 0; 3; 45; 34 | 0; 4; 45; 32 | 0; 3; 50; 26 | - | - |
| **3.** graph_get_instance a note: median; largest; notes with none; in all | 0; 1; 65; 3 | 0; 3; 58; 13 | 0; 2; 59; 13 | 0; 3; 66; 4 | - | - |
| Notes with none of the three calls | 2 | 5 | 2 | 4 | - | - |
| New nodes made with no search for that name before it | 0 of 87 | 3 of 90 | 4 of 93 | 6 of 96 | - | - |
| Expected links to an existing node, (a) in context (round five: an example; round four: the candidate list): links; linked / a new node instead / neither | 30; 26 / 0 / 4 | 29; 27 / 0 / 2 | 28; 26 / 0 / 2 | 29; 26 / 0 / 3 | 34; 32 / 0 / 2 | 34; 33 / 0 / 1 |
| Expected links to an existing node, (b) returned by a search, list, get or the guard: links; linked / a new node instead / neither | 3; 3 / 0 / 0 | 4; 4 / 0 / 0 | 6; 3 / 0 / 3 | 5; 5 / 0 / 0 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 |
| Expected links to an existing node, (c) never shown: links; linked / a new node instead / neither | 0; 0 / 0 / 0 | 1; 0 / 0 / 1 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 |
| **4.** graph_new_instance calls; with a close node (round four: nodes made; with a close node, reconstructed) | 103; 28 | 107; 29 | 93; 18 | 96; 16 | 87; 14 | 84; 11 |
| Guard held the node | 16 | 17 | - | - | - | - |
| then linked a match: right / wrong / not judged by the key | 3: 0 / 1 / 2 | 4: 0 / 1 / 3 | - | - | - | - |
| then confirmed new: right / wrong (a duplicate) / not judged | 12: 2 / 0 / 10 | 11: 3 / 0 / 8 | - | - | - | - |
| then neither | 1 | 2 | - | - | - | - |
| Made with a close node (off, and round four reconstructed: the guard would have held it; on: made on a confirmed repeat after a hold): duplicate / not / not judged | 12: 0 / 3 / 9 | 12: 0 / 3 / 9 | 18: 0 / 3 / 15 | 16: 0 / 3 / 13 | 14: 0 / 7 / 7 (reconstructed) | 11: 0 / 3 / 8 (reconstructed) |
| **5.** Pool a note (round four: the candidate list shown): median; largest | 47; 86 | 49; 89 | 47; 92 | 50; 94 | 52; 86 | 46; 84 |
| Pool, median by thirds | 22 / 45 / 73 | 24 / 47 / 74 | 23 / 46 / 76 | 23 / 48 / 82 | 24 / 50 / 79 | 22 / 44 / 74 |
| Example instances shown a note: median; largest | 20; 39 | 21; 37 | 22; 38 | 22; 39 | (every candidate shown) | (every candidate shown) |
| Worker turns a note: median; largest | 4; 7 | 5; 9 | 4; 7 | 4; 8 | 3; 6 | 3; 6 |
| Worker turns, median by thirds | 4 / 4 / 4 | 5 / 4 / 5 | 4 / 4 / 4 | 4 / 4 / 4 | 3 / 3 / 2 | 3 / 3 / 3 |
| Worker input tokens a note, summed over its requests: median; largest | 14583; 30784 | 16978; 43241 | 16146; 27105 | 14177; 32871 | 11115; 25061 | 11366; 29964 |
| the same, median by thirds | 13439 / 15939 / 16991 | 14090 / 15866 / 20166 | 13462 / 16820 / 17498 | 13508 / 14322 / 17596 | 6244 / 10583 / 12312 | 6451 / 11859 / 13467 |
| Largest single worker request a note, input tokens: median; largest | 3710; 5755 | 3770; 5644 | 3946; 5497 | 3730; 5370 | not logged | not logged |
| the same, median by thirds | 3578 / 3727 / 4330 | 3576 / 3754 / 4181 | 3523 / 3813 / 4281 | 3504 / 3856 / 4280 | not logged | not logged |
| Seconds a note, descent: mean (median) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) |
| Seconds a note, worker: mean (median) | 25.2 (17.7) | 27.6 (19.7) | 29.9 (18.2) | 24.9 (18.7) | 15 (10.8) | 15.9 (11.9) |
| Seconds a note, flagging: mean (median) | 0.2 (0) | 0.2 (0) | 0.2 (0.3) | 0.2 (0.3) | 0.1 (0) | 0.1 (0) |
| Seconds a note, caller: mean (median) | 22.2 (15.9) | 18.7 (13.9) | 27.2 (15.5) | 20.6 (14.8) | 20.1 (14.9) | 19.8 (15.7) |
| Seconds a note, whole note: mean (median) | 48.2 (41.9) | 47.2 (31.8) | 58 (39) | 46.5 (37.4) | 36 (28.8) | 36.6 (28.7) |
| **6.** Worker calls refused by code (guard answers apart); guard answers; malformed; out of turns | 2; 16; 0; 0 | 3; 17; 0; 0 | 3; 0; 0; 0 | 7; 0; 0; 0 | 3; 0; 0; 1 | 4; 0; 0; 0 |
| Notes where the worker made no call | 1 | 2 | 0 | 0 | 2 | 1 |
| Spend: Jev (reported); GLM at list price | 0.0213; 0.151 | 0.0211; 0.1519 | 0.0222; 0.1624 | 0.0222; 0.1373 | 0.0205; 0.1338 | 0.0205; 0.1278 |

## Round four's measures, counted the same way

| | guard-on-1 | guard-on-2 | guard-off-1 | guard-off-2 | hand-one-1 (round four) | hand-one-2 (round four) |
|---|--:|--:|--:|--:|--:|--:|
| Tree; evidence rule applied | hand; one | hand; one | hand; one | hand; one | hand; one | hand; one |
| Expected links made, of 82 | 67 | 71 | 69 | 69 | 71 | 75 |
| of them the name-only expectations met, of the five | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 |
| Links to a wrong row; two nodes for one row | 3; 0 | 3; 0 | 2; 0 | 3; 0 | 6; 0 | 2; 0 |
| Nodes made; unwanted; unlabelled | 87; 15; 19 | 90; 17; 18 | 93; 17; 21 | 96; 19; 22 | 87; 16; 13 | 84; 14; 14 |
| New nodes with a row: flagged to the right oracle / to a wrong one only / to none | 41 / 0 / 1 of 42 | 44 / 0 / 0 of 44 | 43 / 1 / 0 of 44 | 42 / 1 / 0 of 43 | 46 / 0 / 0 of 46 | 45 / 0 / 0 of 45 |
| the same, decided by class evidence | 30 / 0 / 0 | 33 / 0 / 0 | 26 / 1 / 0 | 27 / 1 / 0 | 35 / 0 / 0 | 35 / 0 / 0 |
| the same, decided by the score | 11 / 0 / 1 | 11 / 0 / 0 | 17 / 0 / 0 | 15 / 0 / 0 | 11 / 0 / 0 | 10 / 0 / 0 |
| Wrong-oracle relationships on those nodes; right with a wrong one too | 0; 0 | 0; 0 | 1; 0 | 1; 0 | 0; 0 | 0; 0 |
| Jev scoring calls a note the applied setting needed; made in all (the rest are for the other setting) | 1.9; 1.9 | 1.9; 1.9 | 2.4; 2.4 | 2.5; 2.5 | 1.5; 1.5 | 1.4; 1.4 |
| Paired: new nodes; class evidence pointing to more than one oracle; where the two settings differ | 87; 0; 0 | 90; 0; 0 | 93; 4; 0 | 96; 6; 0 | 87; 2; 0 | 84; 0; 0 |
| Paired, nodes with a row: exactly right under r3 / under one | 41 / 41 of 42 | 44 / 44 of 44 | 43 / 43 of 44 | 42 / 42 of 43 | 46 / 46 of 46 | 45 / 45 of 45 |
| Paired, nodes with a row where they differ: only r3 right / only one right / neither | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 |
| Nodes with a row under an accepted class | 41 of 42 | 44 of 44 | 42 of 44 | 41 of 43 | 45 of 46 | 45 of 45 |
| Nodes sitting at a root: all nodes; nodes with a row | 16 of 87; 0 of 42 | 14 of 90; 0 of 44 | 18 of 93; 0 of 44 | 11 of 96; 0 of 43 | 14 of 87; 0 of 46 | 11 of 84; 0 of 45 |
| Classes a node; nodes with more than one class | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 |
| Candidate classes shown a note: median; largest | 13; 18 | 13; 18 | 13; 18 | 13; 18 | 13; 18 | 13; 18 |
| Candidate instances shown a note: median; largest | 47; 86 | 49; 89 | 47; 92 | 50; 94 | 52; 86 | 46; 84 |
| Candidate instances, median in the first / middle / last third of the notes | 22 / 45 / 73 | 24 / 47 / 74 | 23 / 46 / 76 | 23 / 48 / 82 | 24 / 50 / 79 | 22 / 44 / 74 |
| Worker input tokens a note: median; largest; mean | 14583; 30784; 15545 | 16978; 43241; 17242 | 16146; 27105; 16010 | 14177; 32871; 15227 | 11115; 25061; 11320 | 11366; 29964; 11327 |
| Worker input tokens, median in the first / middle / last third | 13439 / 15939 / 16991 | 14090 / 15866 / 20166 | 13462 / 16820 / 17498 | 13508 / 14322 / 17596 | 6244 / 10583 / 12312 | 6451 / 11859 / 13467 |
| Seconds a note, descent: mean (median) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) |
| Seconds a note, worker: mean (median) | 25.2 (17.7) | 27.6 (19.7) | 29.9 (18.2) | 24.9 (18.7) | 15 (10.8) | 15.9 (11.9) |
| Seconds a note, flagging: mean (median) | 0.2 (0) | 0.2 (0) | 0.2 (0.3) | 0.2 (0.3) | 0.1 (0) | 0.1 (0) |
| Seconds a note, caller: mean (median) | 22.2 (15.9) | 18.7 (13.9) | 27.2 (15.5) | 20.6 (14.8) | 20.1 (14.9) | 19.8 (15.7) |
| Seconds a note, whole note: mean (median) | 48.2 (41.9) | 47.2 (31.8) | 58 (39) | 46.5 (37.4) | 36 (28.8) | 36.6 (28.7) |
| Worker calls the code refused; malformed; out of turns | 18; 0; 0 | 20; 0; 0 | 3; 0; 0 | 7; 0; 0 | 3; 0; 1 | 4; 0; 0 |
| Notes where the worker made no call | 1 | 2 | 0 | 0 | 2 | 1 |
| Caller calls refused: on the sources; on the graph | 14; 2 | 10; 2 | 19; 3 | 5; 0 | 9; 4 | 11; 1 |
| Receipts posted; keys set by a receipt; unattached at the end | 18; 0; 3 | 18; 0; 2 | 22; 0; 2 | 14; 0; 1 | 17; 0; 1 | 17; 0; 2 |
| Relationships between instances stated | 72 | 72 | 76 | 82 | 70 | 61 |

## Every measure of the earlier rounds, counted the same way

Hand rulings behind the labels and the "names the row" counts: 67 (57 from the lazy probe, 10 written for this probe before any run). A link itself is counted by resolved key alone.

| | guard-on-1 | guard-on-2 | guard-off-1 | guard-off-2 | hand-one-1 (round four) | hand-one-2 (round four) |
|---|--:|--:|--:|--:|--:|--:|
| Records; run finished | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes |
| Expected links made (by resolved key) | 67 of 82 | 71 of 82 | 69 of 82 | 69 of 82 | 71 of 82 | 75 of 82 |
| the first 22 notes | 23 of 31 | 28 of 31 | 28 of 31 | 27 of 31 | 27 of 31 | 29 of 31 |
| of them resting on a relationship a signal made, not the scoring (an addition) | 1 | 0 | 0 | 1 | 0 | 0 |
| of them resting on a key that came from a write receipt | 0 | 0 | 0 | 0 | 0 | 0 |
| Expected links with the right oracle relationship, the node naming the row, and no resolved key | 0 | 0 | 0 | 1 | 2 | 0 |
| Expected links whose node names the row but has no relationship to the right oracle | 0 | 0 | 0 | 0 | 0 | 0 |
| Expected links whose node names more than one row | 0 | 0 | 0 | 0 | 1 | 0 |
| Expected links missing altogether | 15 | 11 | 13 | 12 | 8 | 7 |
| Links to a wrong row | 3 | 3 | 2 | 3 | 6 | 2 |
| Links the key forbids | 0 | 0 | 0 | 0 | 0 | 0 |
| Nodes made; merged on identity; at the end | 87; 0; 87 | 90; 0; 90 | 93; 0; 93 | 96; 0; 96 | 87; 0; 87 | 84; 0; 84 |
| At the end: with a resolved key / likely only / no relationship to an oracle | 42 / 23 / 22 | 44 / 23 / 23 | 43 / 24 / 26 | 42 / 26 / 28 | 44 / 26 / 17 | 45 / 24 / 15 |
| By label: has a row / valid without one / unwanted / names more than one row / unlabelled | 42 / 11 / 15 / 0 / 19 | 44 / 11 / 17 / 0 / 18 | 44 / 11 / 17 / 0 / 21 | 43 / 11 / 19 / 1 / 22 | 46 / 11 / 16 / 1 / 13 | 45 / 11 / 14 / 0 / 14 |
| Two nodes for one row (by key or by name) | 0 | 0 | 0 | 0 | 0 | 0 |
| Two nodes with one resolved key | 0 | 0 | 0 | 0 | 0 | 0 |
| Resolved keys that are no row; key and name disagree; key shares no word with the name | 0; 0; 0 | 0; 0; 0 | 1; 0; 0 | 0; 0; 0 | 2; 0; 0 | 0; 0; 0 |
| Deepest-class violations rejected; nodes with more than one class | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Nodes that have a row: at the class of their row (or its grown counterpart) / under a grown subclass of it / at a class above it / under another class | 41 / 0 / 1 / 0 | 44 / 0 / 0 / 0 | 42 / 0 / 0 / 2 | 41 / 0 / 0 / 2 | 45 / 0 / 0 / 1 | 45 / 0 / 0 / 0 |
| Relationships between instances stated; refused; notes that state one; distinct pairs | 72; 2; 49; 70 | 72; 3; 47; 70 | 76; 3; 49; 75 | 82; 7; 53; 81 | 70; 2; 40; 67 | 61; 4; 40; 58 |
| Distinct phrases; dependencies | 53; 15 | 59; 10 | 63; 19 | 69; 16 | 59; 22 | 49; 14 |
| Both ends have a resolved key: agrees with the source (of those, through a third table) / contradicts it / its column is empty / a third table could hold it and has no such row / the source cannot hold it | 21 (3) / 2 / 0 / 7 / 6 of 36 | 18 (3) / 2 / 0 / 8 / 5 of 33 | 14 (3) / 2 / 1 / 7 / 4 of 28 | 20 (4) / 2 / 0 / 5 / 4 of 31 | 19 (3) / 2 / 0 / 6 / 3 of 30 | 17 (3) / 1 / 0 / 7 / 6 of 31 |
| Relationships not judged (an end has no resolved key); with an unwanted node at an end | 36; 13 | 39; 13 | 48; 13 | 51; 17 | 40; 13 | 30; 11 |
| Sideways hop: instances brought in; notes with one; used by the worker; notes where one was used | 311; 24; 0; 0 | 284; 26; 0; 0 | 286; 23; 0; 0 | 294; 25; 0; 0 | 299; 27; 0; 0 | 287; 26; 0; 0 |
| Subclass requests; admitted / use an existing class / refused by the agent / refused by code (of those, the name was already a class) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) |
| Instances moved down on admission | 0 | 0 | 0 | 0 | 0 | 0 |
| Classes at the start; at the end; deepest level | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 | 19; 19; 3 |
| Grown classes with one instance or none; all classes with one instance or none | 0 of 0; 5 | 0 of 0; 6 | 0 of 0; 7 | 0 of 0; 6 | 0 of 0; 6 | 0 of 0; 6 |
| Hand classes with a grown counterpart; grown classes with no counterpart; hand classes with two or more | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 | 0 of 0; 0; 0 |
| Descent: classes reached a note (mean) | 12.4 | 12.3 | 12.4 | 12.3 | 12.3 | 12.3 |
| Keys from a read signal; from a write receipt | 42; 0 | 44; 0 | 44; 0 | 42; 0 | 46; 0 | 45; 0 |
| Oracle scoring: new nodes; scorings skipped (node matched an existing instance) | 87; 49 | 90; 53 | 93; 50 | 96; 49 | 87; 56 | 84; 53 |
| New nodes decided by class evidence (no call) / by the decision model | 45 / 42 | 48 / 42 | 39 / 54 | 39 / 57 | 53 / 34 | 52 / 32 |
| Oracle relationships by maker: class evidence / the decision model / a signal (an addition) | 45 / 19 / 1 | 48 / 19 / 0 | 39 / 28 / 2 | 39 / 29 / 1 | 53 / 17 / 2 | 52 / 17 / 0 |
| New nodes with no row that got related: valid without a row / unwanted | 10 of 11 / 9 of 15 | 10 of 11 / 11 of 17 | 10 of 11 / 10 of 17 | 10 of 11 / 13 of 19 | 10 of 11 / 11 of 16 | 10 of 11 / 9 of 14 |
| Decision-model scoring calls a note | 1.9 | 1.9 | 2.4 | 2.5 | 1.5 | 1.4 |
| New nodes that have a row: the right oracle related / not related | 41 / 1 of 42 | 44 / 0 of 44 | 43 / 1 of 44 | 42 / 1 of 43 | 46 / 0 of 46 | 45 / 0 of 45 |
| of those, tied to their row by the caller afterwards: the related / the not related | 41 of 41 / 1 of 1 | 44 of 44 / 0 of 0 | 42 of 43 / 1 of 1 | 41 of 42 / 1 of 1 | 44 of 46 / 0 of 0 | 45 of 45 / 0 of 0 |
| Wrong-oracle relationships made on those nodes | 0 | 0 | 1 | 1 | 0 | 0 |
| New nodes with no row (valid or unwanted): none related / some related | 7 / 19 of 26 | 7 / 21 of 28 | 8 / 20 of 28 | 7 / 23 of 30 | 6 / 21 of 27 | 6 / 19 of 25 |
| New nodes whose label is unknown (unlabelled or ambiguous name) | 19 | 18 | 21 | 23 | 14 | 14 |
| Stored views; return exactly the row their key names when run again | 52; 40 | 60; 52 | 54; 47 | 46; 38 | 58; 48 | 56; 45 |
| Stored views that do not: not a call as stored (of which the text filters on the key) / more rows, the keyed row among them / no row with the key / other | 0 (0) / 12 / 0 / 0 | 0 (0) / 8 / 0 / 0 | 0 (0) / 6 / 1 / 0 | 0 (0) / 8 / 0 / 0 | 0 (0) / 8 / 2 / 0 | 0 (0) / 11 / 0 / 0 |
| Stored views with no filter (whole-table reads); with a filter and still not exactly their row | 12; 0 | 8; 0 | 6; 1 | 8; 0 | 9; 1 | 10; 1 |
| Nodes that have a row; with a stored view; of those, no stored example in the reply | 42; 42; 39 | 44; 44; 40 | 44; 43; 41 | 43; 42; 39 | 46; 44; 40 | 45; 45; 41 |
| A stored view run again by a later caller; the same view handed back again | 14; 12 | 13; 7 | 8; 1 | 9; 6 | 13; 5 | 5; 3 |
| Classes with two or more views; whose views differ only in the key | 9; 0 | 8; 0 | 8; 0 | 9; 0 | 9; 0 | 8; 1 |
| Write receipts posted; attached at once; attached later; unattached at the end | 18; 15; 0; 3 | 18; 16; 0; 2 | 22; 20; 0; 2 | 14; 13; 0; 1 | 17; 16; 0; 1 | 17; 15; 0; 2 |
| Receipts filed by the node argument / by key at once / by key later / unattached at the end | 13 / 2 / 0 / 3 | 15 / 1 / 0 / 2 | 20 / 0 / 0 / 2 | 13 / 0 / 0 / 1 | 15 / 1 / 0 / 1 | 14 / 1 / 0 / 2 |
| Receipts filed on a named node: a row of the node's own class (of those, the node is tied to that row) / a row of another class | 10 (3) / 3 | 14 (5) / 1 | 13 (4) / 7 | 8 (3) / 5 | 8 (3) / 7 | 8 (3) / 6 |
| A row of another class: no node stands for the row / its node is related to the named node / its node is not related | 2 / 0 / 1 | 1 / 0 / 0 | 4 / 0 / 3 | 3 / 0 / 2 | 6 / 0 / 1 | 4 / 1 / 1 |
| Reads handed back and refused because the node already had another key | 1 | 1 | 0 | 0 | 1 | 0 |
| Created rows: receipts; named a node; filed by key; unattached when posted | 10; 7; 0; 3 | 10; 8; 0; 2 | 13; 12; 0; 1 | 7; 6; 0; 1 | 10; 9; 0; 1 | 8; 7; 0; 1 |
| Updated rows: receipts; named a node; filed by key; unattached when posted | 8; 6; 2; 0 | 8; 7; 1; 0 | 9; 8; 0; 1 | 7; 7; 0; 0 | 7; 6; 1; 0 | 9; 7; 1; 1 |
| Write calls naming a node, refused ones included: create / update | 9 of 16 / 6 of 9 | 16 of 18 / 8 of 9 | 22 of 26 / 9 of 12 | 9 of 10 / 8 of 8 | 15 of 16 / 7 of 8 | 12 of 14 / 10 of 12 |
| Reads that worked; read signals handed back | 149; 64 | 131; 67 | 143; 55 | 115; 52 | 147; 63 | 135; 59 |
| Records with a working read; of them with a read signal handed back | 52; 39 | 52; 39 | 50; 36 | 48; 32 | 56; 40 | 55; 39 |
| Not-found notes (an addition) | 28 | 26 | 28 | 31 | 31 | 26 |
| Relationships made by a signal (an addition); by a score | 1; 19 | 0; 19 | 2; 28 | 1; 29 | 2; 17 | 0; 17 |
| New nodes the scoring related: got a read signal / a receipt only / a not-found note / nothing (the caller never came back) | 41 / 4 / 18 / 1 of 64 | 44 / 5 / 18 / 0 of 67 | 43 / 6 / 16 / 2 of 67 | 42 / 3 / 21 / 2 of 68 | 44 / 3 / 21 / 2 of 70 | 45 / 3 / 21 / 0 of 69 |
| Source rows changed | 18 | 18 | 21 | 14 | 17 | 16 |
| matching a labelled source piece (with extra columns) | 7 (1) | 7 (1) | 7 (2) | 7 (1) | 7 (1) | 7 (2) |
| on a row or table the key says must not change | 2 | 1 | 2 | 1 | 2 | 2 |
| the wrong row of a labelled table | 0 | 0 | 0 | 0 | 0 | 0 |
| with no label for it | 9 | 10 | 12 | 6 | 8 | 7 |
| Labelled source pieces not written | 5 | 5 | 5 | 5 | 5 | 5 |
| Descent: records with every expected class reached | 52 of 52 | 52 of 52 | 52 of 52 | 51 of 52 | 52 of 52 | 52 of 52 |
| Decision-model calls a record (descent + oracle scoring) | 18.1 (16.3 + 1.9) | 18 (16.2 + 1.9) | 18.7 (16.4 + 2.4) | 18.7 (16.1 + 2.5) | 17.6 (16.1 + 1.5) | 17.6 (16.2 + 1.4) |
| Decision-model cost; descent wall ms; oracle scoring wall ms | $0.0213; 706; 196 | $0.0211; 704; 204 | $0.0222; 696; 243 | $0.0222; 733; 238 | $0.0205; 722; 152 | $0.0204; 737; 152 |
| GLM calls a record (worker + admitting agent + caller) | 8.3 (4.3 + 0 + 4) | 8.3 (4.6 + 0 + 3.7) | 8.3 (4.3 + 0 + 4) | 7.6 (4.2 + 0 + 3.4) | 6.8 (2.7 + 0 + 4) | 6.5 (2.8 + 0 + 3.8) |
| Admitting agent: calls; asked again; no usable answer; tokens in / out | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 |
| Worker tokens in / out; caller tokens in / out | 1057050 / 291473; 1677495 / 242781 | 1172449 / 299374; 1588738 / 233427 | 1088677 / 343888; 1733699 / 291741 | 1035448 / 287048; 1398948 / 224996 | 769728 / 198487; 1727856 / 236849 | 770218 / 191215; 1600983 / 231730 |
| Worker: tool calls; refused by the graph; malformed; out of turns | 484; 18; 0; 0 | 498; 20; 0; 0 | 494; 3; 0; 0 | 481; 7; 0; 0 | 252; 3; 0; 1 | 256; 4; 0; 0 |
| Caller, on the sources: calls; refused; of those another oracle's table | 273; 14 (5.1%); 0 | 230; 10 (4.3%); 0 | 264; 19 (7.2%); 0 | 197; 5 (2.5%); 0 | 255; 9 (3.5%); 0 | 239; 11 (4.6%); 1 |
| Caller, on the graph: calls; refused; malformed; out of turns | 94; 2; 0; 3 | 95; 2; 0; 0 | 86; 3; 0; 2 | 83; 0; 0; 0 | 98; 4; 0; 0 | 86; 1; 0; 0 |
| GLM tokens in / out; cost at list price | 2734545 / 534254; $0.151 | 2761187 / 532801; $0.1519 | 2822376 / 635629; $0.1624 | 2434396 / 512044; $0.1373 | 2497584 / 435336; $0.1338 | 2371201 / 422945; $0.1278 |
| Seconds a record; minutes | 48.2; 54.7 | 47.2; 53.5 | 58; 65.7 | 46.5; 52.7 | 36; 40.8 | 36.6; 41.4 |
| Sections related to nothing; graph rules found broken | 4; 0 | 3; 0 | 1; 0 | 1; 0 | 2; 0 | 1; 0 |

## guard-on-1

New nodes made with no search for that name before it (0):

- none

Expected links to an existing node, (a), not linked (4):

- ux-ab05: mssql:dbo_Customer:EXATRON (existing i15 "Exatron"): not linked
- ux-ab05: mssql:dbo_Job:3260357 (existing i34 "3260357"): not linked
- ux-ad15: mssql:dbo_Material:TI-BAR-1 (existing i52 "Brightline titanium bar"): not linked
- ux-am02: mssql:dbo_Job:3260455 (existing i62 "3260455"): not linked

Expected links to an existing node, (b), not linked (0):

- none

Expected links to an existing node, (c), not linked (0):

- none

The guard: every new-node call with a close node (28):

- ux-z04: held "the new HILL set" (Equipment; its name names no row); close: i32 "HILL" [vendor:hill]; then confirmed i35 [no row]: not judged
- ux-z04: made on the confirmed repeat i35 "the new HILL set" [no row]; close: i32 "HILL" [vendor:hill]: not judged
- ux-aa03: held "coolant concentration on CNC 1" (Maintenance Issue; its name names no row); close: i37 "CNC 1" [work_center:cnc 1]; then neither linked a match nor confirmed: -
- ux-aa07: held "Diep's starting rate is set at 21.50 an hour with a review at 90 days" (decision; its name names no row); close: i42 "Diep" [employee:ngud]; then linked i42 [employee:ngud]: not judged
- ux-af04: held "Exatron burr problem" (event; its name names no row); close: i15 "Exatron" [customer:exatron]; then confirmed i55 [no row]: not judged
- ux-af04: made on the confirmed repeat i55 "Exatron burr problem" [no row]; close: i15 "Exatron" [customer:exatron]: not judged
- ux-ai04: held "Brightline" (Customer; its name names customer:brightline); close: i52 "Brightline titanium bar" [material:ti-bar-1]; then confirmed i58 [customer:brightline]: right
- ux-ai04: made on the confirmed repeat i58 "Brightline" [customer:brightline]; close: i57 "brightline price hold" [no row], i52 "Brightline titanium bar" [material:ti-bar-1]: not duplicate
- ux-ak03: held "first floaters shipped" (action; its name names no row); close: i18 "the floater" [material:epp-d98-2-b]; then linked i18 [material:epp-d98-2-b]: not judged
- ux-al04: held "Brightline's PO" (Sales Order; its name names sales_order:51036); close: i58 "Brightline" [customer:brightline], i57 "brightline price hold" [no row], i52 "Brightline titanium bar" [material:ti-bar-1]; then confirmed i63 [sales_order:51036]: right
- ux-al04: made on the confirmed repeat i63 "Brightline's PO" [sales_order:51036]; close: i58 "Brightline" [customer:brightline], i57 "brightline price hold" [no row], i52 "Brightline titanium bar" [material:ti-bar-1]: not duplicate
- ux-am02: held "Brightline blanks" (Material; its name names material:bl-blank-100); close: i58 "Brightline" [customer:brightline], i63 "Brightline's PO" [sales_order:51036]; then linked i58 [customer:brightline]: wrong
- ux-am02: made on the confirmed repeat i64 "Brightline blanks" [material:bl-blank-100]; close: i58 "Brightline" [customer:brightline], i63 "Brightline's PO" [sales_order:51036]: not duplicate
- ux-am12: held "tomas injury" (event; its name names no row); close: i53 "Tomas" [employee:reyt]; then confirmed i70 [no row]: not judged
- ux-am12: held "tomas injury" (event; its name names no row); close: i53 "Tomas" [employee:reyt]; then confirmed i70 [no row]: not judged
- ux-am12: made on the confirmed repeat i70 "tomas injury" [no row]; close: i53 "Tomas" [employee:reyt]: not judged
- ux-an02: held "exatron price increase" (decision; its name names no row); close: i15 "Exatron" [customer:exatron]; then confirmed i73 [no row]: not judged
- ux-an02: made on the confirmed repeat i73 "exatron price increase" [no row]; close: i15 "Exatron" [customer:exatron]: not judged
- ux-an15: held "forklift certification" (commitment; its name names no row); close: i39 "the forklift" [equipment:fl-toyota]; then confirmed i75 [no row]: not judged
- ux-an15: made on the confirmed repeat i75 "forklift certification" [no row]; close: i39 "the forklift" [equipment:fl-toyota]: not judged
- ux-ao04: held "Kayla's temp assignment" (commitment; its name names no row); close: i74 "Kayla" [no row]; then confirmed i76 [no row]: not judged
- ux-ao04: made on the confirmed repeat i76 "Kayla's temp assignment" [no row]; close: i74 "Kayla" [no row]: not judged
- ux-aq07: held "three saw blades" (Purchase Order; its name names no row); close: i72 "saw" [work_center:saw]; then confirmed i77 [no row]: not judged
- ux-aq07: made on the confirmed repeat i77 "three saw blades" [no row]; close: i72 "saw" [work_center:saw]: not judged
- ux-au04: held "Kayla's permanent job" (commitment; its name names no row); close: i74 "Kayla" [no row]; then confirmed i84 [no row]: not judged
- ux-au04: made on the confirmed repeat i84 "Kayla's permanent job" [no row]; close: i74 "Kayla" [no row]: not judged
- ux-aw10: held "diep lifting limit" (event; its name names no row); close: i42 "Diep" [employee:ngud]; then confirmed i87 [no row]: not judged
- ux-aw10: made on the confirmed repeat i87 "diep lifting limit" [no row]; close: i42 "Diep" [employee:ngud]: not judged

Worker calls refused by code, by tool (1):

- graph_relate: 2

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (1):

- ux-am06 "Staffmark" (Organization): flagged none by score; true trade; scores production 0.05, people 0.1, trade 0.43; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (1):

- "Staffmark" is under Organization; its row vendor:staffmrk wants Vendor

Notes where the worker made no call (1):

- ux-ab05

Nodes by class: agent 1, commitment 7, event 7, resource 1, decision 4, action 0, Organization 3, Customer 8, Vendor 6, Employee 13, Job 5, Job Operation 0, Sales Order 2, Purchase Order 2, Maintenance Issue 4, Time Punch 0, Equipment 12, Material 5, Work Center 7.

The class tree guard-on-1 ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - Organization: 3
        - Customer: 8
        - Vendor: 6
    - Employee: 13
- commitment: 7
    - Job: 5
        - Job Operation: 0
    - Sales Order: 2
    - Purchase Order: 2
- event: 7
    - decision: 4
    - action: 0
    - Maintenance Issue: 4
    - Time Punch: 0
- resource: 1
    - Equipment: 12
    - Material: 5
    - Work Center: 7

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (0):

- none

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (72):

- marker-1: "Skanduzz" [is in talks to buy] "Vrothaerk Machining" -> not judged
- marker-2: "year-end bonus pool" [is filed under the name] "Vrothaerk Machining" -> not judged
- marker-3: "bar stock" [is supplied by] "Kvouskirk Metals"; "Kvouskirk Metals" depends on "bar stock" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "3260356" [is a job for part] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "3260356" [waits at] "inspect"; "3260356" depends on "inspect" (through Job_Operation 5) -> agrees
- ux-note 14: "EPP-D98-2-B" [is having material checked by] "Darrin S."; "EPP-D98-2-B" depends on "Darrin S." -> not judged
- ux-m01: "EPP-D98-1-A" [waits at] "inspect"; "EPP-D98-1-A" depends on "inspect" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits at] "inspect"; "EPP-D98-2-B" depends on "inspect" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-1-A" [is a part for] "Exatron" (Material.Customer of EPP-D98-1-A is EXATRON) -> agrees
- ux-m01: "EPP-D98-2-B" [is a part for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m03: "Aetrium" [thinks pricing on jobs for it loses money, per i21 "Karl"] "Karl" (no column and no table joins customer and employee) -> the source cannot hold it
- ux-t03: "John F." [is to be asked about] "assembly fixtures" -> not judged
- ux-t06: "3260372" [is a job for] "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-t07: "Cohu" [has thin margins on the sockets for] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON, not COHU-CA) -> contradicts
- ux-w05: "Lucas" [is working overtime Saturday to clear the backlog of] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a purchase order from] "Toro"; "PO 4471" depends on "Toro" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "PO 4471" [is asked to be rushed ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE) -> contradicts
- ux-y02: "HILL" [invoiced] "gage pins" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [waits at] "inspect"; "3260357" depends on "inspect" (through Job_Operation 8) -> agrees
- ux-z01: "3260357" [is a job for] "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-z04: "the new HILL set" [is supplied by] "HILL"; "the new HILL set" depends on "HILL" -> not judged
- ux-z04: "gage pins" [was in use at] "inspect" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "the new HILL set" [is in use at] "inspect" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" (Maintenance.Work_Center of 5 is CNC 1) -> agrees
- ux-aa05: "near miss at the dock" [is a near miss involving] "Toyota forklift" -> not judged
- ux-aa05: "Beeper" [is a faulty beeper on] "Toyota forklift" -> not judged
- ux-aa07: "Diep" [is covered by] "Beeper"; "Diep" depends on "Beeper" -> not judged
- ux-aa14: "Marisol Vega" [is covered by] "Brian"; "Marisol Vega" depends on "Brian" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "worn spindle bearing" [is a problem on] "CNC 2" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "worn spindle bearing" [is heard by] "Diep" (no column and no table joins maintenance and employee) -> the source cannot hold it
- ux-ab02: "CNC 2" [waits for the replacement of] "spindle bearing replacement" -> not judged
- ux-ab06: "CNC 3" [is the gap that left idle] "two second-shift CNC operator openings"; "two second-shift CNC operator openings" depends on "CNC 3" -> not judged
- ux-ab06: "Diep" [will train the first hire for] "two second-shift CNC operator openings" -> not judged
- ux-ac13: "Rack C" [was split into] "C1" -> not judged
- ux-ac13: "Rack C" [was split into] "C2" -> not judged
- ux-ac13: "Brightline titanium bar" [is stored in] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [finished first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Diep" [says can run setups on his own from next Monday] "Tomas Reyes" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ae15: "coolant dosing" [changes the dosing for] "coolant concentration" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "3260410" [is a job for part] "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "brightline price hold" [is an agreement with] "Brightline" -> not judged
- ux-ai06: "Saturday overtime" [needs the hours by Monday noon to pay out] "payroll"; "Saturday overtime" depends on "payroll" -> not judged
- ux-aj02: "Exatron" [moved the due date for] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift" -> not judged
- ux-ak03: "EPP-D98-2-B" [floaters were shipped to] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-al04: "Brightline's PO" [is a purchase order from] "Brightline"; "Brightline's PO" depends on "Brightline" (Sales_Order.Customer of 51036 is BRIGHTLINE) -> agrees
- ux-al04: "3260455" [is a job for] "Brightline" (Job.Customer of 3260455 is BRIGHTLINE) -> agrees
- ux-al04: "Brightline's PO" [is the order for] "3260455" (Job.Sales_Order of 3260455 is 51036) -> agrees
- ux-am02: "Brightline blanks" [are blanks made for] "Brightline" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is supplied by] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is a back injury to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is on this week at] "deburr bench" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is off this week from] "saw" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the floater price for] "Exatron" -> not judged
- ux-an15: "Kayla" [wants to get] "forklift certification" -> not judged
- ux-ao04: "Kayla's temp assignment" [is the temp assignment of] "Kayla"; "Kayla's temp assignment" depends on "Kayla" -> not judged
- ux-aq01: "Diep" [is running this afternoon] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [is blades ordered for] "saw" -> not judged
- ux-aq07: "three saw blades" [is blades ordered as replacements for] "Hyd-Mech blade" -> not judged
- ux-aq10: "layoff plan" [lays off two people if volume drops for] "Exatron" -> not judged
- ux-ar02: "20 sample parts" [is wanted by] "Corvane Medical" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "Kayla's permanent job" [is accepted by] "Kayla" -> not judged
- ux-au13: "the new mats" [are a big help at] "CNC 3" -> not judged
- ux-aw10: "diep lifting limit" [sets a lifting limit for] "Diep" -> not judged

Phrases used (53):

- is a job for (5)
- waits at (4)
- is a problem on (4)
- is supplied by (3)
- covers setups on (2)
- is a job for part (2)
- is a part for (2)
- is a purchase order from (2)
- is covered by (2)
- was split into (2)
- quoted cheaper than (2)
- is in talks to buy (1)
- is filed under the name (1)
- goes back to for resharpening (1)
- is having material checked by (1)
- thinks pricing on jobs for it loses money, per i21 "karl" (1)
- is to be asked about (1)
- has thin margins on the sockets for (1)
- is working overtime saturday to clear the backlog of (1)
- is asked to be rushed ahead of (1)
- invoiced (1)
- was in use at (1)
- is in use at (1)
- is a near miss involving (1)
- is a faulty beeper on (1)
- is heard by (1)
- waits for the replacement of (1)
- is the gap that left idle (1)
- will train the first hire for (1)
- is stored in (1)
- finished first week on (1)
- says can run setups on his own from next monday (1)
- changes the dosing for (1)
- is an agreement with (1)
- needs the hours by monday noon to pay out (1)
- moved the due date for (1)
- floaters were shipped to (1)
- is the order for (1)
- are blanks made for (1)
- is a back injury to (1)
- is on this week at (1)
- is off this week from (1)
- raises the floater price for (1)
- wants to get (1)
- is the temp assignment of (1)
- is running this afternoon (1)
- is blades ordered for (1)
- is blades ordered as replacements for (1)
- lays off two people if volume drops for (1)
- is wanted by (1)
- is accepted by (1)
- are a big help at (1)
- sets a lifting limit for (1)

Dependencies (15):

- marker-3: "bar stock" [is supplied by] "Kvouskirk Metals"; "Kvouskirk Metals" depends on "bar stock"
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-note 13: "3260356" [waits at] "inspect"; "3260356" depends on "inspect"
- ux-note 14: "EPP-D98-2-B" [is having material checked by] "Darrin S."; "EPP-D98-2-B" depends on "Darrin S."
- ux-m01: "EPP-D98-1-A" [waits at] "inspect"; "EPP-D98-1-A" depends on "inspect"
- ux-m01: "EPP-D98-2-B" [waits at] "inspect"; "EPP-D98-2-B" depends on "inspect"
- ux-w11: "PO 4471" [is a purchase order from] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "3260357" [waits at] "inspect"; "3260357" depends on "inspect"
- ux-z04: "the new HILL set" [is supplied by] "HILL"; "the new HILL set" depends on "HILL"
- ux-aa07: "Diep" [is covered by] "Beeper"; "Diep" depends on "Beeper"
- ux-aa14: "Marisol Vega" [is covered by] "Brian"; "Marisol Vega" depends on "Brian"
- ux-ab06: "CNC 3" [is the gap that left idle] "two second-shift CNC operator openings"; "two second-shift CNC operator openings" depends on "CNC 3"
- ux-ai06: "Saturday overtime" [needs the hours by Monday noon to pay out] "payroll"; "Saturday overtime" depends on "payroll"
- ux-al04: "Brightline's PO" [is a purchase order from] "Brightline"; "Brightline's PO" depends on "Brightline"
- ux-ao04: "Kayla's temp assignment" [is the temp assignment of] "Kayla"; "Kayla's temp assignment" depends on "Kayla"

Relationships that contradict the source (2):

- ux-t07: "Cohu" [has thin margins on the sockets for] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON, not COHU-CA)
- ux-w11: "PO 4471" [is asked to be rushed ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE)

Relationships the source cannot hold (6):

- ux-m01: "EPP-D98-1-A" [waits at] "inspect"; "EPP-D98-1-A" depends on "inspect" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits at] "inspect"; "EPP-D98-2-B" depends on "inspect" (no column and no table joins material and work_center)
- ux-m03: "Aetrium" [thinks pricing on jobs for it loses money, per i21 "Karl"] "Karl" (no column and no table joins customer and employee)
- ux-w05: "Lucas" [is working overtime Saturday to clear the backlog of] "Exatron" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced] "gage pins" (no column and no table joins vendor and equipment)
- ux-ab02: "worn spindle bearing" [is heard by] "Diep" (no column and no table joins maintenance and employee)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (7):

- ux-aa14: "Marisol Vega" [is covered by] "Brian"; "Marisol Vega" depends on "Brian" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Diep" [says can run setups on his own from next Monday] "Tomas Reyes" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on this week at] "deburr bench" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off this week from] "saw" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (13):

- marker-2: "year-end bonus pool" [is filed under the name] "Vrothaerk Machining"
- marker-3: "bar stock" [is supplied by] "Kvouskirk Metals"; "Kvouskirk Metals" depends on "bar stock"
- ux-t03: "John F." [is to be asked about] "assembly fixtures"
- ux-aa05: "Beeper" [is a faulty beeper on] "Toyota forklift"
- ux-aa07: "Diep" [is covered by] "Beeper"; "Diep" depends on "Beeper"
- ux-ac13: "Rack C" [was split into] "C1"
- ux-ac13: "Rack C" [was split into] "C2"
- ux-ac13: "Brightline titanium bar" [is stored in] "C1"
- ux-ai04: "brightline price hold" [is an agreement with] "Brightline"
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift"
- ux-am12: "tomas injury" [is a back injury to] "Tomas Reyes"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"
- ux-au13: "the new mats" [are a big help at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (13):

- marker-5: created dbo_Maintenance 3, filed on "Hyd-Mech blade" (Equipment): no node stands for that row [ANOTHER CLASS]
- marker-5: created dbo_Purchase_Order 3, filed on "Breskund" (Vendor): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "inspect" (Work Center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): the node's own row
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration" (Maintenance Issue): the node's own row
- ux-aa05: created dbo_Maintenance 6, filed on "near miss at the dock" (event): no node stands for that row
- ux-ab02: updated dbo_Maintenance 1, filed on "worn spindle bearing" (Maintenance Issue): the node's own row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Work Center): the node's own row
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (Maintenance Issue): no node stands for that row
- ux-ak03: updated dbo_Job 3260357, filed on "EPP-D98-2-B" (Material): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 5, filed on "three saw blades" (Purchase Order): no node stands for that row
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker broken" (Maintenance Issue): no node stands for that row

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (15):

- ux-m01: mssql:dbo_Employee:LUCASP
- ux-v02: mssql:dbo_Vendor:JOHNH
- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-ab05: mssql:dbo_Customer:EXATRON
- ux-ab05: mssql:dbo_Job:3260357
- ux-ab05: mssql:dbo_Material:4140-BAR-1.25
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad15: mssql:dbo_Material:TI-BAR-1
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (3):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-z01: "inspect" is tied to work_center:inspect-2, not one of work_center:final insp
- ux-am15: "saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (15):

- "year-end bonus pool" (resource): the bonus pool
- "bar stock" (Material): bar stock
- "holiday party" (event): holiday party
- "assembly fixtures" (Equipment): assembly fixtures
- "thanksgiving closure" (event): the note's own event
- "Beeper" (Equipment): the forklift's backup beeper
- "Rack C" (Equipment): rack C
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "Exatron burr problem" (event): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Maintenance Issue): the note's own event
- "tomas injury" (event): the note's own event
- "break room coffee maker" (Equipment): coffee maker
- "the new mats" (Equipment): the new mats

Unlabelled nodes (19):

- "Skanduzz" (Organization, from marker-1)
- "fridge" (Equipment, from ux-t01)
- "near miss at the dock" (event, from ux-aa05)
- "spindle bearing replacement" (Purchase Order, from ux-ab02)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "coolant dosing" (decision, from ux-ae15)
- "Saturday overtime" (commitment, from ux-ai06)
- "payroll" (agent, from ux-ai06)
- "exatron price increase" (decision, from ux-an02)
- "forklift certification" (commitment, from ux-an15)
- "Kayla's temp assignment" (commitment, from ux-ao04)
- "three saw blades" (Purchase Order, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "20 sample parts" (commitment, from ux-ar02)
- "holiday schedule posted" (event, from ux-as08)
- "coffee maker broken" (Maintenance Issue, from ux-at03)
- "Kayla's permanent job" (commitment, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "diep lifting limit" (event, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Organization; no relationship to an oracle)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people; not-found note)
- "Grazzalt" (Employee; likely people; not-found note)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "the new HILL set" (Equipment; likely production; not-found note)
- "Andre" (Employee; likely people; not-found note)
- "Kayla" (Employee; likely people; not-found note)
- "Corvane Medical" (Customer; likely trade; not-found note)

Two nodes for one row (0):

- none

Resolved keys that are no row (0):

- none

Key and name disagree (0):

- none

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (1):

- "Staffmark" is an instance of Organization; its row vendor:staffmrk is of Vendor

Nodes that have a row and sit under another class (0):

- none

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-am06 "Staffmark" (Organization): related none by score (production 0.05, people 0.1, trade 0.43); true trade; the caller tied it to its row all the same

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (19):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by score (people 0.02, production 0.05, trade 0.94); valid without a row
- marker-3 "bar stock" (Material): related production by score (production 0.96, trade 0.13, people 0.03); unwanted
- marker-4 "Traernax Lindqvist" (Employee): related people by score (people 0.94, production 0.03, trade 0.03); valid without a row
- marker-4 "Grazzalt" (Employee): related people by score (production 0.04, people 0.92, trade 0.03); valid without a row
- marker-5 "Breskund" (Vendor): related trade by score (production 0.11, people 0.09, trade 0.87); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by score (people 0.03, production 0.29, trade 0.95); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 1, trade 0); valid without a row
- ux-t03 "assembly fixtures" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-z04 "the new HILL set" (Equipment): related production by class evidence (production 2, people 0, trade 0); valid without a row
- ux-aa05 "Beeper" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-ac13 "Rack C" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ac13 "C1" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ac13 "C2" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-aj09 "forklift tire leak" (Maintenance Issue): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by class evidence (production 0, people 0, trade 6); valid without a row
- ux-at03 "break room coffee maker" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-au13 "the new mats" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted

Stored views that do not return exactly their row (12):

- "inspect" production dbo_Work_Center INSPECT-2: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center"}
- "Aetrium" trade dbo_Customer AETRIUM: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Toro" trade dbo_Customer TORO: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "HILL" trade dbo_Vendor HILL: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "gage pins" production dbo_Equipment GAGE-PIN-OLD: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "select": "Equipment,Description,Work_Center"}
- "Toyota forklift" production dbo_Equipment FL-TOYOTA: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "first": 20}
- "Brightline blanks" production dbo_Material BL-BLANK-100: returns 9 rows, the keyed row among them; production_read_records {"entity": "dbo_Material", "select": "Material,Description,Customer"}
- "Master Fluid" trade dbo_Vendor MASTERFL: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "Blaser" trade dbo_Vendor BLASER: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "Hangsterfer's" trade dbo_Vendor HANGSTER: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "deburr bench" production dbo_Work_Center DEBURR: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center"}
- "saw" production dbo_Work_Center SAW: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center"}

Stored views by class (9):

- Work Center: 10 views, 4 forms
- Equipment: 4 views, 3 forms
- Employee: 10 views, 10 forms
- Customer: 8 views, 5 forms
- Job: 5 views, 2 forms
- Material: 5 views, 3 forms
- Sales Order: 2 views, 2 forms
- Vendor: 5 views, 2 forms
- Maintenance Issue: 2 views, 2 forms

Receipts, one by one (18):

- marker-5: created dbo_Maintenance 3, named i10: filed on i10 "Hyd-Mech blade" (not a row the node is tied to)
- marker-5: created dbo_Purchase_Order 3, named i11: filed on i11 "Breskund" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i14: filed on i14 "inspect" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i27: filed on i27 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i16: filed on i16 "3260356" (the row the node is tied to)
- ux-z04: created dbo_Maintenance 4, no node named: unattached
- ux-aa03: created dbo_Maintenance 5, named i38: filed on i38 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i40: filed on i40 "near miss at the dock" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i46: filed on i46 "worn spindle bearing" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i43: filed on i43 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 4, no node named: unattached
- ux-ab05: created dbo_Sales_Order 51041, no node named: unattached
- ux-aj02: updated dbo_Job 3260357, no node named: filed by key on i34 "3260357"
- ux-aj02: updated dbo_Job 3260410, no node named: filed by key on i56 "3260410"
- ux-aj09: created dbo_Maintenance 7, named i61: filed on i61 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i18: filed on i18 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 5, named i77: filed on i77 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i83: filed on i83 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (1):

- ux-ak03: "EPP-D98-2-B" (Material) had production:dbo_Material:EPP-D98-2-B; the read offered production:dbo_Job:EPP-D98-2-B

Receipts unattached at the end (3):

- created production dbo_Maintenance 4 {"Opened":"2026-11-08","Description":"Pin gage set swap at INSPECT-2: old pin gage set (GAGE-PIN-OLD) retired; new HILL 
- created trade dbo_Purchase_Order 4 {"Vendor":"METALSUP","Description":"4140 bar for Exatron repeat order (order before Dec 1 price increase)","Order_Date":
- created trade dbo_Sales_Order 51041 {"Customer":"EXATRON","Customer_PO":"PENDING","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"}

New nodes with a likely relationship the caller never came back for (1):

- "Beeper" (Equipment, from ux-aa05; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target; topped up and rechecked at 7 percent","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Beeper inoperative on Toyota forklift; backed up silently in near miss at the dock, no injuries. Beeper tagged out until replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Original report: slow spindle warm-up, suspected warm-up routine. Diagnosed 2026-11-10: worn spindle bearing, not the warm-up routine - Diep heard grinding at low RPM. Replacement bearing on order from the machine builder, about 10 days out; run CNC 2 at reduced speed until replaced." [the label: filed, change]
- ux-aq07: created Purchase_Order 5: {"Purchase_Order":5,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge is recalibrated; Exatron's EPP-D98 parts wait" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (9):

- marker-5: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"BRESKUND","Description":"Resharpening of Hyd-Mech band saw blade (old blade sent back)","Order_Date":"2026-11-01","Status":"Open","Amount":null} [a marker record: no label]
- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":"SAW","Opened":"2026-11-01","Description":"Saw blade swapped; old blade returned to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":"INSPECT-2","Opened":"2026-11-08","Description":"Pin gage set swap at INSPECT-2: old pin gage set (GAGE-PIN-OLD) retired; new HILL pin gage set in use from 2026-11-08","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing - run at reduced speed until replaced (bearing on order, ETA ~2026-11-20)"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"PENDING","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"METALSUP","Description":"4140 bar for Exatron repeat order (order before Dec 1 price increase)","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire.","Status":"Open"}
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (18):

- graph_new_instance {"classes":["Equipment"],"name":"the new HILL set"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["Maintenance Issue"],"name":"coolant concentration on CNC 1"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["decision"],"name":"Diep's starting rate is set at 21.50 an hour with a review at 90 days"} -> no node was made: a node in the graph already has a name close to \
- graph_relate {"a":"i46","b":"i43","how":"is a problem on","dependency":"none"} -> i46 and i43 are already related in this note
- graph_new_instance {"classes":["event"],"name":"Exatron burr problem"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["Customer"],"name":"Brightline"} -> no node was made: a node in the graph already has a name close to \
- graph_relate {"a":"i15","b":"i18","how":"will take partial shipments of","dependency":"none"} -> i15 and i18 are already related in this note
- graph_new_instance {"classes":["action"],"name":"first floaters shipped"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["Sales Order"],"name":"Brightline's PO"} -> no node was made: 3 nodes in the graph already have a name close to \
- graph_new_instance {"classes":["Material"],"name":"Brightline blanks"} -> no node was made: 2 nodes in the graph already have a name close to \
- graph_new_instance {"classes":["event"],"name":"tomas injury"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["event"],"name":"tomas injury"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["decision"],"name":"exatron price increase"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["commitment"],"name":"forklift certification"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["commitment"],"name":"Kayla's temp assignment"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["Purchase Order"],"name":"three saw blades"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["commitment"],"confirm_new":true,"name":"Kayla's permanent job"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["event"],"name":"diep lifting limit"} -> no node was made: a node in the graph already has a name close to \

Caller calls refused (16):

- production_read_records {"entity":"dbo_Equipment","filter":"name eq 'ux-z03'"} -> Could not find a property named \u0027name\u0027 on type \u0027default_namespace.dbo_Equipment.dbo.Equipment\u0027.
- trade_read_records {"entity":"dbo_Vendor","filter":"name eq 'John Henry Foster'"} -> Could not find a property named \u0027name\u0027 on type \u0027default_namespace.dbo_Vendor.dbo.Vendor\u0027.
- production_read_records {"entity":"dbo_Maintenance","filter":"contains(Ticket, 'ux-z03')"} -> Could not find a property named \u0027Ticket\u0027 on type \u0027default_namespace.dbo_Maintenance.dbo.Maintenance\u0027.
- production_create_record {"entity":"dbo_Equipment","data":{"Equipment":"GAGE-PIN-HILL","Description":"Hill pin gage set","Location":"INSPECT-2","Status":"In service","Work_Center":"INSPECT-2"}} -> Permission denied for create on entity \u0027dbo_Equipment\u0027. You do not have permission to perform Create operation for this entity.
- production_update_record {"entity":"dbo_Equipment","keys":{"Equipment":"GAGE-PIN-OLD"},"fields":{"Status":"Retired"}} -> Permission denied for update on entity \u0027dbo_Equipment\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"entity":"dbo_Purchase_Order","node":"i47","data":{"Description":"CNC 2 spindle bearing replacement (from machine builder), about 10 days out","Order_Date":"2026-11-10", -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_read_records {"entity":"dbo_Customer","filter":"contains(Name, 'Exatron')"} -> $filter query parameter is not well formed.
- production_read_records {"entity":"dbo_Job","filter":"contains(Job, '3260357')"} -> No function signature for the function with name \u0027contains\u0027 matches the specified arguments. The function signatures considered ar
- trade_create_record {"entity":"dbo_Sales_Order","data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Status":"Open"}} -> Request validation failed: Invalid request body. Missing field in body: Sales_Order.
- trade_create_record {"entity":"dbo_Sales_Order","data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"}} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"entity":"dbo_Sales_Order","data":{"Customer":"EXATRON","Customer_PO":null,"Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"}} -> Request validation failed: Invalid value for field Customer_PO in request body.
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Sales_Order eq 51012 or Sales_Order eq 51031","select":"Sales_Order,Customer,Customer_PO,Order_Date,Status,Due_Date"} -> Invalid field to be returned requested: Due_Date
- graph_read_worked {"key":"EPP-D98-2-B","read":"r108","node":"i18"} -> i18 is already tied to production:dbo_Material:EPP-D98-2-B; a node stands for one row of an oracle
- trade_read_records {"entity":"dbo_Vendor","filter":"contains(Name,'Staffmark')"} -> $filter query parameter is not well formed.
- production_create_record {"data":{"Description":"Break room coffee maker quit again.","Status":"Open"},"entity":"dbo_Maintenance","node":"i83"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- graph_read_worked {"key":"NGUD","node":"i42","read":"people_read_records {\"entity\": \"dbo_Employee\", \"filter\": \"Employee eq 'NGUD'\"}"} -> no read has the reference \

Graph rules broken (0):

- none

## guard-on-2

New nodes made with no search for that name before it (3):

- ux-aa05: "Beeper" (searched for "Toyota forklift", "near miss", "forklift")
- ux-ak06: "payroll switches to biweekly from January" (no search in the note)
- ux-av06: "owner retiring" (searched for "retire", "retire", "sell the shop", "shop")

Expected links to an existing node, (a), not linked (2):

- ux-am12: mssql:dbo_Employee:REYT (existing i56 "Tomas Reyes"): not linked
- ux-an02: mssql:dbo_Customer:EXATRON (existing i13 "Exatron"): not linked

Expected links to an existing node, (b), not linked (0):

- none

Expected links to an existing node, (c), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i65 "job 3260455"): not linked; searches: "Brightline blanks", "blanks", "blank"

The guard: every new-node call with a close node (29):

- ux-m01: held "inspect-2 down" (Maintenance Issue; its name names no row); close: i16 "inspect" [work_center:inspect-2]; then confirmed i21 [no row]: not judged
- ux-m01: made on the confirmed repeat i21 "inspect-2 down" [no row]; close: i16 "inspect" [work_center:inspect-2]: not judged
- ux-z04: held "the new HILL set" (Equipment; its name names no row); close: i33 "HILL" [vendor:hill]; then linked i33 [vendor:hill]: not judged
- ux-z04: made on the confirmed repeat i37 "the new HILL set" [no row]; close: i33 "HILL" [vendor:hill]: not judged
- ux-ab02: held "the CNC 2 warm-up problem" (Maintenance Issue; its name names no row); close: i45 "CNC 2" [work_center:cnc 2]; then neither linked a match nor confirmed: -
- ux-af04: held "Exatron burr problem" (event; its name names no row); close: i13 "Exatron" [customer:exatron]; then confirmed i58 [no row]: not judged
- ux-af04: made on the confirmed repeat i58 "Exatron burr problem" [no row]; close: i13 "Exatron" [customer:exatron]: not judged
- ux-ai04: held "Brightline" (Customer; its name names customer:brightline); close: i55 "Brightline titanium bar" [material:ti-bar-1]; then confirmed i60 [customer:brightline]: right
- ux-ai04: made on the confirmed repeat i60 "Brightline" [customer:brightline]; close: i55 "Brightline titanium bar" [material:ti-bar-1]: not duplicate
- ux-ai04: held "brightline price hold" (commitment; its name names no row); close: i60 "Brightline" [customer:brightline]; then confirmed i61 [no row]: not judged
- ux-ai04: made on the confirmed repeat i61 "brightline price hold" [no row]; close: i60 "Brightline" [customer:brightline]: not judged
- ux-aj02: held "floater due date moved" (decision; its name names no row); close: i18 "floater" [material:epp-d98-2-b]; then neither linked a match nor confirmed: -
- ux-al04: held "Brightline's PO" (Sales Order; its name names sales_order:51036); close: i60 "Brightline" [customer:brightline], i55 "Brightline titanium bar" [material:ti-bar-1], i61 "brightline price hold" [no row]; then linked i60 [customer:brightline]: wrong
- ux-am06: held "ending Andre's assignment Friday" (decision; its name names no row); close: i66 "Andre" [no row]; then confirmed i68 [no row]: not judged
- ux-am06: made on the confirmed repeat i68 "ending Andre's assignment Friday" [no row]; close: i66 "Andre" [no row]: not judged
- ux-am15: held "saw" (Work Center; its name names work_center:saw); close: i10 "Saw blade swap" [no row]; then confirmed i74 [work_center:saw]: right
- ux-am15: made on the confirmed repeat i74 "saw" [work_center:saw]; close: i10 "Saw blade swap" [no row]: not duplicate
- ux-an02: held "exatron floater price increase" (decision; its name names no row); close: i13 "Exatron" [customer:exatron], i18 "floater" [material:epp-d98-2-b]; then confirmed i75 [no row]: not judged
- ux-an02: made on the confirmed repeat i75 "exatron floater price increase" [no row]; close: i13 "Exatron" [customer:exatron], i18 "floater" [material:epp-d98-2-b]: not judged
- ux-ao04: held "Kayla's temp assignment extended through January" (decision; its name names no row); close: i76 "Kayla" [no row]; then confirmed i78 [no row]: not judged
- ux-ao04: made on the confirmed repeat i78 "Kayla's temp assignment extended through January" [no row]; close: i76 "Kayla" [no row]: not judged
- ux-aq07: held "three saw blades" (Purchase Order; its name names no row); close: i74 "saw" [work_center:saw]; then linked i74 [work_center:saw]: not judged
- ux-aq07: held "three saw blades" (Purchase Order; its name names no row); close: i74 "saw" [work_center:saw]; then confirmed i79 [purchase_order:4]: right
- ux-aq07: made on the confirmed repeat i79 "three saw blades" [purchase_order:4]; close: i74 "saw" [work_center:saw]: not duplicate
- ux-aq12: held "meeting with Corvane Medical" (event; its name names no row); close: i81 "Corvane Medical" [no row]; then linked i81 [no row]: not judged
- ux-au04: held "Kayla accepted the permanent job" (decision; its name names no row); close: i76 "Kayla" [no row]; then confirmed i87 [no row]: not judged
- ux-au04: made on the confirmed repeat i87 "Kayla accepted the permanent job" [no row]; close: i76 "Kayla" [no row]: not judged
- ux-aw10: held "diep lifting limit" (event; its name names no row); close: i44 "Diep" [employee:ngud]; then confirmed i90 [no row]: not judged
- ux-aw10: made on the confirmed repeat i90 "diep lifting limit" [no row]; close: i44 "Diep" [employee:ngud]: not judged

Worker calls refused by code, by tool (1):

- graph_relate: 3

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (0):

- none

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (0):

- none

Notes where the worker made no call (2):

- ux-v02
- ux-ab11

Nodes by class: agent 0, commitment 3, event 9, resource 2, decision 7, action 1, Organization 1, Customer 8, Vendor 7, Employee 13, Job 5, Job Operation 0, Sales Order 1, Purchase Order 2, Maintenance Issue 7, Time Punch 0, Equipment 12, Material 4, Work Center 8.

The class tree guard-on-2 ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - Organization: 1
        - Customer: 8
        - Vendor: 7
    - Employee: 13
- commitment: 3
    - Job: 5
        - Job Operation: 0
    - Sales Order: 1
    - Purchase Order: 2
- event: 9
    - decision: 7
    - action: 1
    - Maintenance Issue: 7
    - Time Punch: 0
- resource: 2
    - Equipment: 12
    - Material: 4
    - Work Center: 8

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (0):

- none

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (72):

- marker-1: "Skanduzz acquisition talks" [is early talks to buy] "Vrothaerk Machining" -> not judged
- marker-4: "Grazzalt" [covers setups until is trained] "Traernax Lindqvist" -> not judged
- marker-4: "CNC 3" [runs second shift with] "CNC 5" (no Equipment row points at both) -> the source could hold it through another table and holds no such row
- marker-4: "Traernax Lindqvist" [is hired for second shift on] "CNC 3" -> not judged
- marker-5: "Saw blade swap" [is a swap of] "Hyd-Mech blade" -> not judged
- marker-5: "Hyd-Mech blade" [sends its old blade back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund" -> not judged
- ux-note 13: "job 3260356" [is a job for] "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "job 3260356" [is a job for] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "job 3260356" [waits on] "inspect"; "job 3260356" depends on "inspect" (through Job_Operation 5) -> agrees
- ux-note 14: "Exatron" [wants the next batch of earlier] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "inspect-2 down" [is a problem on] "inspect" -> not judged
- ux-m01: "Lucas" [reports] "inspect-2 down" -> not judged
- ux-m01: "inspect-2 down" [makes parts wait for] "EPP-D98-1-A" -> not judged
- ux-m01: "inspect-2 down" [makes parts wait for] "EPP-D98-2-B" -> not judged
- ux-m03: "Karl" [thinks jobs are quoted below cost for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t03: "John F." [is to be asked about] "assembly fixtures" -> not judged
- ux-t06: "Job 3260372" [is a job for] "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-w05: "Lucas" [is on overtime Saturday to clear the backlog of] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is an order for] "Toro" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "PO 4471" [is to be rushed ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE) -> contradicts
- ux-y02: "HILL" [invoiced the gage pins at the old price] "gage pins" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP" (through Job_Operation 9) -> agrees
- ux-z04: "the new HILL set" [is the new set from] "HILL" -> not judged
- ux-z04: "the new HILL set" [is in use on] "inspect" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" (Maintenance.Work_Center of 6 is CNC 1) -> agrees
- ux-aa05: "forklift near miss" [was a near miss on] "Toyota forklift" -> not judged
- ux-aa05: "Beeper" [is a fault on] "Toyota forklift" (Maintenance.Equipment of 7 is FL-TOYOTA) -> agrees
- ux-aa14: "Marisol Vega" [is out the week of November 16 and is covered by] "Brian" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "worn spindle bearing" [is a fault on] "CNC 2"; "CNC 2" depends on "worn spindle bearing" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "worn spindle bearing" [is heard grinding by] "Diep" (no column and no table joins maintenance and employee) -> the source cannot hold it
- ux-ab02: "replacement bearing" [is the replacement ordered for] "worn spindle bearing"; "replacement bearing" depends on "worn spindle bearing" -> not judged
- ux-ab05: "3260357" [is a job for] "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab05: "3260357" [needs material] "4140 bar"; "3260357" depends on "4140 bar" (Job.Part_Number of 3260357 is EPP-D98-2-B, not 4140-BAR-1.25) -> contradicts
- ux-ab06: "two second-shift CNC operator openings" [are openings posted to cover the gap that left idle] "CNC 3" -> not judged
- ux-ab06: "Diep" [will train the first new hire from] "two second-shift CNC operator openings" -> not judged
- ux-ac13: "C1" [is one rack from the split of] "Rack C" -> not judged
- ux-ac13: "C2" [is one rack from the split of] "Rack C" -> not judged
- ux-ac13: "Brightline titanium bar" [is stored in] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas Reyes" [can run setups on his own from next Monday, per] "Diep"; "Tomas Reyes" depends on "Diep" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "Brightline titanium bar" [is stored in] "C2" -> not judged
- ux-af04: "layoff rumor" [is a rumor after] "Exatron burr problem" -> not judged
- ux-ag03: "job 3260410" [is a job for] "Exatron" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "job 3260410" [is a job for] "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "brightline price hold" [is a price hold for] "Brightline" -> not judged
- ux-aj02: "Exatron" [moved the due date of] "job 3260410" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-aj09: "forklift tire leak" [is a slow leak in the front left tire of] "Toyota forklift" -> not judged
- ux-aj10: "Tomas Reyes" [passed] "90-day review" -> not judged
- ux-ak03: "EPP-D98-2-B" [first 250 shipped to] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-al04: "job 3260455" [is a job for] "Brightline" (Job.Customer of 3260455 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp worker from] "Staffmark" -> not judged
- ux-am06: "ending Andre's assignment Friday" [ends the assignment of] "Andre" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "strained his back" [is an injury to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is assigned to this week instead of the saw] "deburr bench" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is off the saw this week] "saw" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron floater price increase" [raises the price of the floater for] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron floater price increase" [raises the floater price for] "Exatron" -> not judged
- ux-an15: "forklift certification" [wants to get] "Kayla" -> not judged
- ux-ao04: "Kayla's temp assignment extended through January" [extends the temp assignment of] "Kayla" -> not judged
- ux-aq01: "Diep" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "Hyd-Mech blade" [is a blade for] "saw" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-aq07: "three saw blades" [orders blades for] "Hyd-Mech blade" (no column and no table joins purchase_order and equipment) -> the source cannot hold it
- ux-aq10: "layoff plan" [is a layoff plan if volume drops from] "Exatron" -> not judged
- ux-ar02: "20 sample parts" [is a sample run requested by] "Corvane Medical"; "20 sample parts" depends on "Corvane Medical" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"; "break room coffee maker" depends on "coffee maker broken" -> not judged
- ux-au04: "Kayla accepted the permanent job" [accepts the permanent job of] "Kayla" -> not judged
- ux-au13: "the new mats" [help at] "CNC 3" -> not judged
- ux-aw10: "diep lifting limit" [is a lifting limit for] "Diep"; "diep lifting limit" depends on "Diep" -> not judged

Phrases used (59):

- is a job for (7)
- is a problem on (3)
- makes parts wait for (2)
- is a fault on (2)
- is one rack from the split of (2)
- is stored in (2)
- quoted cheaper than (2)
- is early talks to buy (1)
- covers setups until is trained (1)
- runs second shift with (1)
- is hired for second shift on (1)
- is a swap of (1)
- sends its old blade back to for resharpening (1)
- waits on (1)
- wants the next batch of earlier (1)
- is checking material for (1)
- reports (1)
- thinks jobs are quoted below cost for (1)
- is to be asked about (1)
- is on overtime saturday to clear the backlog of (1)
- is an order for (1)
- is to be rushed ahead of (1)
- invoiced the gage pins at the old price (1)
- is waiting on (1)
- is the new set from (1)
- is in use on (1)
- was a near miss on (1)
- is out the week of november 16 and is covered by (1)
- is heard grinding by (1)
- is the replacement ordered for (1)
- needs material (1)
- are openings posted to cover the gap that left idle (1)
- will train the first new hire from (1)
- finished his first week on (1)
- can run setups on his own from next monday, per (1)
- is a rumor after (1)
- is a price hold for (1)
- moved the due date of (1)
- is a slow leak in the front left tire of (1)
- passed (1)
- first 250 shipped to (1)
- is a temp worker from (1)
- ends the assignment of (1)
- is an injury to (1)
- is assigned to this week instead of the saw (1)
- is off the saw this week (1)
- raises the price of the floater for (1)
- raises the floater price for (1)
- wants to get (1)
- extends the temp assignment of (1)
- is running (1)
- is a blade for (1)
- orders blades for (1)
- is a layoff plan if volume drops from (1)
- is a sample run requested by (1)
- is posted next to (1)
- accepts the permanent job of (1)
- help at (1)
- is a lifting limit for (1)

Dependencies (10):

- marker-5: "Hyd-Mech blade" [sends its old blade back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-note 13: "job 3260356" [waits on] "inspect"; "job 3260356" depends on "inspect"
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ab02: "worn spindle bearing" [is a fault on] "CNC 2"; "CNC 2" depends on "worn spindle bearing"
- ux-ab02: "replacement bearing" [is the replacement ordered for] "worn spindle bearing"; "replacement bearing" depends on "worn spindle bearing"
- ux-ab05: "3260357" [needs material] "4140 bar"; "3260357" depends on "4140 bar"
- ux-ad03: "Tomas Reyes" [can run setups on his own from next Monday, per] "Diep"; "Tomas Reyes" depends on "Diep"
- ux-ar02: "20 sample parts" [is a sample run requested by] "Corvane Medical"; "20 sample parts" depends on "Corvane Medical"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"; "break room coffee maker" depends on "coffee maker broken"
- ux-aw10: "diep lifting limit" [is a lifting limit for] "Diep"; "diep lifting limit" depends on "Diep"

Relationships that contradict the source (2):

- ux-w11: "PO 4471" [is to be rushed ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE)
- ux-ab05: "3260357" [needs material] "4140 bar"; "3260357" depends on "4140 bar" (Job.Part_Number of 3260357 is EPP-D98-2-B, not 4140-BAR-1.25)

Relationships the source cannot hold (5):

- ux-m03: "Karl" [thinks jobs are quoted below cost for] "Aetrium" (no column and no table joins employee and customer)
- ux-w05: "Lucas" [is on overtime Saturday to clear the backlog of] "Exatron" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced the gage pins at the old price] "gage pins" (no column and no table joins vendor and equipment)
- ux-ab02: "worn spindle bearing" [is heard grinding by] "Diep" (no column and no table joins maintenance and employee)
- ux-aq07: "three saw blades" [orders blades for] "Hyd-Mech blade" (no column and no table joins purchase_order and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (8):

- marker-4: "CNC 3" [runs second shift with] "CNC 5" (no Equipment row points at both)
- ux-aa14: "Marisol Vega" [is out the week of November 16 and is covered by] "Brian" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [can run setups on his own from next Monday, per] "Diep"; "Tomas Reyes" depends on "Diep" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is assigned to this week instead of the saw] "deburr bench" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off the saw this week] "saw" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (13):

- marker-5: "Saw blade swap" [is a swap of] "Hyd-Mech blade"
- ux-t03: "John F." [is to be asked about] "assembly fixtures"
- ux-ab02: "replacement bearing" [is the replacement ordered for] "worn spindle bearing"; "replacement bearing" depends on "worn spindle bearing"
- ux-ac13: "C1" [is one rack from the split of] "Rack C"
- ux-ac13: "C2" [is one rack from the split of] "Rack C"
- ux-ac13: "Brightline titanium bar" [is stored in] "C1"
- ux-ad15: "Brightline titanium bar" [is stored in] "C2"
- ux-af04: "layoff rumor" [is a rumor after] "Exatron burr problem"
- ux-ai04: "brightline price hold" [is a price hold for] "Brightline"
- ux-aj09: "forklift tire leak" [is a slow leak in the front left tire of] "Toyota forklift"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"; "break room coffee maker" depends on "coffee maker broken"
- ux-au13: "the new mats" [help at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (15):

- marker-5: created dbo_Maintenance 3, filed on "Saw blade swap" (Maintenance Issue): no node stands for that row
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "inspect" (Work Center): the node's own row
- ux-m01: created dbo_Maintenance 4, filed on "inspect-2 down" (Maintenance Issue): no node stands for that row
- ux-t06: updated dbo_Job 3260372, filed on "Job 3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "job 3260356" (Job): the node's own row
- ux-z04: created dbo_Maintenance 5, filed on "the new HILL set" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 6, filed on "coolant concentration" (Maintenance Issue): the node's own row
- ux-aa05: created dbo_Maintenance 7, filed on "Beeper" (Maintenance Issue): the node's own row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Work Center): the node's own row
- ux-ab02: updated dbo_Maintenance 1, filed on "worn spindle bearing" (Maintenance Issue): the node's own row
- ux-ae15: updated dbo_Maintenance 6, filed on "coolant concentration" (Maintenance Issue): the node's own row
- ux-aj02: updated dbo_Job 3260410, filed on "job 3260410" (Job): the node's own row
- ux-aj09: created dbo_Maintenance 8, filed on "forklift tire leak" (Maintenance Issue): no node stands for that row
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (Purchase Order): the node's own row
- ux-at03: created dbo_Maintenance 9, filed on "coffee maker broken" (Maintenance Issue): no node stands for that row

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (11):

- ux-v02: mssql:dbo_Vendor:JOHNH
- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-am12: mssql:dbo_Employee:REYT
- ux-an02: mssql:dbo_Customer:EXATRON
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (3):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-z01: "inspect" is tied to work_center:inspect-2, not one of work_center:final insp
- ux-am15: "saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (17):

- "The year-end bonus pool" (resource): Trirniox
- "Saw blade swap" (Maintenance Issue): the note's own event
- "break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (Equipment): assembly fixtures
- "thanksgiving closure" (event): the note's own event
- "replacement bearing" (Purchase Order): the spindle bearing
- "Rack C" (Equipment): rack C
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "Exatron burr problem" (event): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Maintenance Issue): the note's own event
- "holiday schedule" (resource): holiday schedule
- "time clock" (Equipment): time clock
- "break room coffee maker" (Equipment): coffee maker
- "the new mats" (Equipment): the new mats

Unlabelled nodes (18):

- "Skanduzz acquisition talks" (event, from marker-1)
- "inspect-2 down" (Maintenance Issue, from ux-m01)
- "forklift near miss" (event, from ux-aa05)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "layoff rumor" (event, from ux-af04)
- "90-day review" (event, from ux-aj10)
- "payroll switches to biweekly from January" (decision, from ux-ak06)
- "ending Andre's assignment Friday" (decision, from ux-am06)
- "strained his back" (event, from ux-am12)
- "exatron floater price increase" (decision, from ux-an02)
- "forklift certification" (action, from ux-an15)
- "Kayla's temp assignment extended through January" (decision, from ux-ao04)
- "layoff plan" (decision, from ux-aq10)
- "20 sample parts" (commitment, from ux-ar02)
- "coffee maker broken" (Maintenance Issue, from ux-at03)
- "Kayla accepted the permanent job" (decision, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "diep lifting limit" (event, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Organization; no relationship to an oracle)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people; not-found note)
- "Grazzalt" (Employee; likely people; not-found note)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "the new HILL set" (Equipment; likely production; not-found note)
- "Andre" (Employee; likely people; not-found note)
- "Kayla" (Employee; likely people; not-found note)
- "Corvane Medical" (Customer; likely trade; not-found note)

Two nodes for one row (0):

- none

Resolved keys that are no row (0):

- none

Key and name disagree (0):

- none

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (0):

- none

Nodes that have a row and sit under another class (0):

- none

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (21):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by score (people 0.03, production 0.06, trade 0.92); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by score (production 0.04, people 0.93, trade 0.02); valid without a row
- marker-4 "Grazzalt" (Employee): related people by score (people 0.93, production 0.03, trade 0.03); valid without a row
- marker-5 "Saw blade swap" (Maintenance Issue): related production by score (production 0.79, people 0.05, trade 0.05); unwanted
- marker-5 "Breskund" (Vendor): related trade by score (production 0.12, people 0.08, trade 0.82); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by score (production 0.38, people 0.02, trade 0.95); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 1, trade 0); valid without a row
- ux-t01 "break room fridge" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-t03 "assembly fixtures" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-z04 "the new HILL set" (Equipment): related production by class evidence (production 2, people 0, trade 0); valid without a row
- ux-ab02 "replacement bearing" (Purchase Order): related trade by score (people 0.05, production 0.12, trade 0.77); unwanted
- ux-ac13 "Rack C" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ac13 "C1" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ac13 "C2" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-aj09 "forklift tire leak" (Maintenance Issue): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by class evidence (production 0, people 0, trade 6); valid without a row
- ux-as08 "time clock" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-at03 "break room coffee maker" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-au13 "the new mats" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted

Stored views that do not return exactly their row (8):

- "BSE" trade dbo_Customer BSE: returns 7 rows, the keyed row among them; trade_read_records {"select": "Customer,Name", "entity": "dbo_Customer"}
- "Toro" trade dbo_Customer TORO: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "gage pins" production dbo_Equipment GAGE-PIN-OLD: returns 4 rows, the keyed row among them; production_read_records {"select": "Equipment,Description,Work_Center,Status", "entity": "dbo_Equipment"}
- "Brightline titanium bar" production dbo_Material TI-BAR-1: returns 9 rows, the keyed row among them; production_read_records {"entity": "dbo_Material", "select": "Material,Description,Customer"}
- "Brightline" trade dbo_Customer BRIGHTLINE: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Master Fluid" trade dbo_Vendor MASTERFL: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "Blaser" trade dbo_Vendor BLASER: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "Hangsterfer's" trade dbo_Vendor HANGSTER: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}

Stored views by class (8):

- Work Center: 11 views, 3 forms
- Equipment: 5 views, 3 forms
- Customer: 9 views, 6 forms
- Job: 6 views, 3 forms
- Material: 6 views, 4 forms
- Employee: 12 views, 11 forms
- Vendor: 5 views, 3 forms
- Maintenance Issue: 4 views, 2 forms

Receipts, one by one (18):

- marker-5: created dbo_Maintenance 3, named i10: filed on i10 "Saw blade swap" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i16: filed on i16 "inspect" (the row the node is tied to)
- ux-m01: created dbo_Maintenance 4, named i21: filed on i21 "inspect-2 down" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i29: filed on i29 "Job 3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i14: filed on i14 "job 3260356" (the row the node is tied to)
- ux-z04: created dbo_Maintenance 5, named i37: filed on i37 "the new HILL set" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 6, named i40: filed on i40 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 7, named i43: filed on i43 "Beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i45: filed on i45 "CNC 2" (the row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i48: filed on i48 "worn spindle bearing" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, no node named: unattached
- ux-ab05: created dbo_Purchase_Order 3, no node named: unattached
- ux-ae15: updated dbo_Maintenance 6, named i40: filed on i40 "coolant concentration" (the row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i59: filed on i59 "job 3260410" (the row the node is tied to)
- ux-aj09: created dbo_Maintenance 8, named i62: filed on i62 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, no node named: filed by key on i35 "3260357"
- ux-aq07: created dbo_Purchase_Order 4, named i79: filed on i79 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 9, named i86: filed on i86 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (1):

- marker-5: "Hyd-Mech blade" (Equipment) had production:dbo_Equipment:SAW-BLADE; the read offered production:dbo_Work_Center:SAW

Receipts unattached at the end (2):

- created trade dbo_Sales_Order 51041 {"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"}
- created trade dbo_Purchase_Order 3 {"Description":"4140-BAR-1.25","Order_Date":"2026-11-10","Status":"Open","Vendor":"METALSUP"}

New nodes with a likely relationship the caller never came back for (0):

- none

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 6: {"Maintenance":6,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Beeper not working; forklift backed up without beeper (near miss at dock, nobody hurt). Beeper tagged out until replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Warm-up routine runs long; root cause is a worn spindle bearing (grinding at low RPM, per Diep), not the warm-up routine. Replacement bearing ordered from the machine builder, about 10 days out (about 2026-11-20); run CNC 2 at reduced speed until then." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (1):

- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (10):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening.","Status":"Closed"} [a marker record: no label]
- ux-m01: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"INSPECT-2","Opened":"2026-11-03","Description":"INSPECT-2 down until gauge is recalibrated","Status":"Open"}
- ux-z04: created Maintenance 5: {"Maintenance":5,"Equipment":"GAGE-PIN-OLD","Work_Center":"INSPECT-2","Opened":"2026-11-08","Description":"Old pin gauge set retired from INSPECT-2; new HILL pin gauge set in use from 2026-11-08.","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing (grinding at low RPM, per Diep); run at reduced speed until replacement bearing installed, ETA about 2026-11-20"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140-BAR-1.25","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ae15: updated Maintenance 6: Description "Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent." -> "Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent. With the new coolant, dosing changes to 6 percent instead of 5."
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 8: {"Maintenance":8,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Toyota forklift: slow leak in front left tire.","Status":"Open"}
- ux-at03: created Maintenance 9: {"Maintenance":9,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (20):

- graph_relate {"a":"Skanduzz acquisition talks","b":"Vrothaerk Machining","how":"is early talks to buy","dependency":"none"} -> both ends must be nodes: no instance \
- graph_relate {"a":"i12","b":"i12","dependency":"none","how":"is on credit hold until pays down its balance"} -> a node is not related to itself
- graph_new_instance {"classes":["Maintenance Issue"],"name":"inspect-2 down"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"description":"New pin gauge set from HILL, in use from today.","name":"the new HILL set","classes":["Equipment"]} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["Maintenance Issue"],"name":"the CNC 2 warm-up problem"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["event"],"name":"Exatron burr problem"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["Customer"],"name":"Brightline"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["commitment"],"name":"brightline price hold"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["decision"],"name":"floater due date moved"} -> no node was made: a node in the graph already has a name close to \
- graph_relate {"a":"i13","b":"i59","dependency":"none","how":"will take partial shipments of"} -> i13 and i59 are already related in this note
- graph_new_instance {"classes":["Sales Order"],"name":"Brightline's PO"} -> no node was made: 3 nodes in the graph already have a name close to \
- graph_new_instance {"classes":["decision"],"name":"ending Andre's assignment Friday"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["Work Center"],"name":"saw"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["decision"],"name":"exatron floater price increase"} -> no node was made: 2 nodes in the graph already have a name close to \
- graph_new_instance {"classes":["decision"],"name":"Kayla's temp assignment extended through January"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["Purchase Order"],"confirm_new":true,"name":"three saw blades"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["Purchase Order"],"name":"three saw blades"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["event"],"name":"meeting with Corvane Medical"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["decision"],"name":"Kayla accepted the permanent job"} -> no node was made: a node in the graph already has a name close to \
- graph_new_instance {"classes":["event"],"name":"diep lifting limit"} -> no node was made: a node in the graph already has a name close to \

Caller calls refused (12):

- production_create_record {"data":{"Description":"Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening.","Equipment":"SAW-BLADE","Status":"Closed"},"entity":"dbo_Maintena -> Request validation failed: Invalid request body. Missing field in body: Opened.
- graph_read_worked {"key":"SAW","node":"i9","read":"r10"} -> i9 is already tied to production:dbo_Equipment:SAW-BLADE; a node stands for one row of an oracle
- production_create_record {"data":{"Work_Center":"INSPECT-2","Status":"Open","Description":"INSPECT-2 down until gauge is recalibrated"},"entity":"dbo_Maintenance","node":"i21"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed","Work_Center":"CNC -> Request validation failed: Invalid request body. Missing field in body: Opened.
- graph_read_worked {"key":"6","node":"i40","read":"r54"} -> no read has the reference \
- production_create_record {"data":{"Description":"Beeper not working; forklift backed up without beeper (near miss at dock, nobody hurt). Beeper tagged out until replaced.","Equipment":"FL-TOYOTA" -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i44"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"entity":"dbo_Purchase_Order","node":"i49","data":{"Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder; ETA about 2026-11-20","Order_D -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"node":"i49","data":{"Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder; ETA about 2026-11-20","Order_Date":"2026-11-10","Status":"Op -> Request validation failed: Invalid value for field Vendor in request body.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i13"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_read_records {"entity":"dbo_Material","filter":"Material eq 'EPP-D98-2-B'","orderby":["Material asc"],"first":10,"after":"tok_e371"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- production_create_record {"data":{"Description":"Toyota forklift: slow leak in front left tire.","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i62"} -> Request validation failed: Invalid request body. Missing field in body: Opened.

Graph rules broken (0):

- none

## guard-off-1

New nodes made with no search for that name before it (4):

- ux-m01: "INSPECT-2 down" (searched for "Lucas")
- ux-ac13: "C2" (searched for "rack", "titanium", "Brightline", "C1")
- ux-aq10: "layoff plan" (no search in the note)
- ux-aq12: "new customer meeting" (searched for "Corvane Medical", "Corvane")

Expected links to an existing node, (a), not linked (2):

- ux-ad03: mssql:dbo_Employee:NGUD (existing i44 "Diep"): not linked
- ux-ad15: mssql:dbo_Material:TI-BAR-1 (existing i55 "Brightline titanium bar"): not linked

Expected links to an existing node, (b), not linked (3):

- ux-ab06: mssql:dbo_Work_Center:CNC 3 (existing i7 "CNC 3"): not linked
- ux-ad03: mssql:dbo_Work_Center:CNC 3 (existing i7 "CNC 3"): not linked
- ux-aq07: mssql:dbo_Work_Center:SAW (existing i75 "saw"): not linked

Expected links to an existing node, (c), not linked (0):

- none

The guard: every new-node call with a close node (18):

- ux-m01: made (the guard would have held it) i19 "INSPECT-2 down" [no row]; close: i16 "inspect" [work_center:inspect-2]: not judged
- ux-v02: made (the guard would have held it) i30 "John Henry Foster" [vendor:johnh]; close: i25 "John F." [employee:fraj]: not duplicate
- ux-w05: made (the guard would have held it) i32 "Exatron backlog" [no row]; close: i13 "Exatron" [customer:exatron]: not judged
- ux-z04: made (the guard would have held it) i38 "new HILL set" [no row]; close: i35 "HILL" [vendor:hill]: not judged
- ux-ab02: made (the guard would have held it) i48 "CNC 2 warm-up problem" [maintenance:1]; close: i45 "CNC 2" [work_center:cnc 2]: not duplicate
- ux-af04: made (the guard would have held it) i57 "Exatron burr problem" [no row]; close: i13 "Exatron" [customer:exatron]: not judged
- ux-ai04: made (the guard would have held it) i59 "Brightline" [customer:brightline]; close: i55 "Brightline titanium bar" [material:ti-bar-1]: not duplicate
- ux-ai04: made (the guard would have held it) i60 "Brightline price hold" [no row]; close: i59 "Brightline" [customer:brightline]: not judged
- ux-aj02: made (the guard would have held it) i63 "floater due date moved" [no row]; close: i17 "floaters" [material:epp-d98-2-b]: not judged
- ux-ak03: made (the guard would have held it) i65 "first 250 Exatron floaters shipped" [no row]; close: i13 "Exatron" [customer:exatron], i17 "floaters" [material:epp-d98-2-b]: not judged
- ux-am06: made (the guard would have held it) i69 "ending Andre's assignment" [no row]; close: i67 "Andre" [no row]: not judged
- ux-am12: made (the guard would have held it) i73 "Tomas back strain" [no row]; close: i56 "Tomas" [employee:reyt]: not judged
- ux-an02: made (the guard would have held it) i76 "exatron price increase" [no row]; close: i13 "Exatron" [customer:exatron]: not judged
- ux-ao04: made (the guard would have held it) i79 "extending Kayla's temp assignment" [no row]; close: i77 "Kayla" [no row]: not judged
- ux-ao12: made (the guard would have held it) i80 "exatron dispute" [no row]; close: i13 "Exatron" [customer:exatron]: not judged
- ux-aq07: made (the guard would have held it) i81 "three saw blades" [no row]; close: i75 "saw" [work_center:saw]: not judged
- ux-au13: made (the guard would have held it) i91 "new mats at CNC 3" [no row]; close: i7 "CNC 3" [work_center:cnc 3]: not judged
- ux-aw10: made (the guard would have held it) i93 "Diep lifting limit" [no row]; close: i44 "Diep" [employee:ngud]: not judged

Worker calls refused by code, by tool (1):

- graph_relate: 3

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (1):

- ux-ab02 "Replacement bearing" (Material): flagged production by class evidence; true trade; no call; evidence production 2, people 0, trade 0

New nodes with a row flagged to no oracle (0):

- none

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (2):

- "Replacement bearing" is under Material; its row purchase_order:4 wants Purchase Order
- "Brightline" is under Vendor; its row customer:brightline wants Customer

Notes where the worker made no call (0):

- none

Nodes by class: agent 1, commitment 7, event 8, resource 2, decision 6, action 1, Organization 1, Customer 7, Vendor 9, Employee 13, Job 5, Job Operation 0, Sales Order 1, Purchase Order 1, Maintenance Issue 6, Time Punch 0, Equipment 13, Material 5, Work Center 7.

The class tree guard-off-1 ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - Organization: 1
        - Customer: 7
        - Vendor: 9
    - Employee: 13
- commitment: 7
    - Job: 5
        - Job Operation: 0
    - Sales Order: 1
    - Purchase Order: 1
- event: 8
    - decision: 6
    - action: 1
    - Maintenance Issue: 6
    - Time Punch: 0
- resource: 2
    - Equipment: 13
    - Material: 5
    - Work Center: 7

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (0):

- none

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (76):

- marker-2: "year-end bonus pool" [is set up under] "Trirniox"; "year-end bonus pool" depends on "Trirniox" -> not judged
- marker-4: "Grazzalt" [covers setups until is trained] "Traernax Lindqvist"; "Grazzalt" depends on "Traernax Lindqvist" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "3260356" [is for part] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "3260356" [waits at] "inspect"; "3260356" depends on "inspect" (through Job_Operation 5) -> agrees
- ux-note 14: "Exatron" [wants the next batch of earlier] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "INSPECT-2 down" [is a problem on] "inspect" -> not judged
- ux-m01: "EPP-D98-2-B" [is held up by] "INSPECT-2 down"; "EPP-D98-2-B" depends on "INSPECT-2 down" -> not judged
- ux-m01: "EPP-D98-2-B" [is a part for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m01: "INSPECT-2 down" [is reported by] "Lucas" -> not judged
- ux-m03: "Karl" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t03: "John F." [is the one to ask about] "assembly fixtures" -> not judged
- ux-t06: "3260372" [is a job for] "BSE"; "3260372" depends on "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-v02: "John Henry Foster" [quoted service on] "compressor" -> not judged
- ux-w05: "Exatron backlog" [is a backlog for] "Exatron"; "Exatron backlog" depends on "Exatron" -> not judged
- ux-w05: "Lucas" [is on overtime to clear] "Exatron backlog"; "Exatron backlog" depends on "Lucas" -> not judged
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "PO 4471" [is being rushed ahead of] "3260372" (Job.Sales_Order of 3260372 is 51019, not 51007) -> contradicts
- ux-y02: "HILL" [invoiced] "gage pins" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [waits at] "inspect"; "3260357" depends on "inspect" (through Job_Operation 8) -> agrees
- ux-z04: "gage pins" [is retired for] "new HILL set" -> not judged
- ux-z04: "new HILL set" [is a gage set on] "inspect" -> not judged
- ux-z04: "new HILL set" [is a set from] "HILL" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" (Maintenance.Work_Center of 7 is empty) -> the column is empty
- ux-aa05: "forklift near miss" [is a problem on] "Toyota forklift" -> not judged
- ux-aa14: "Marisol Vega" [is covered by] "Brian" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "Diep" [heard grinding on] "CNC 2 warm-up problem" (no column and no table joins employee and maintenance) -> the source cannot hold it
- ux-ab02: "Replacement bearing" [is the replacement for] "CNC 2 warm-up problem"; "Replacement bearing" depends on "CNC 2 warm-up problem" (no column and no table joins purchase_order and maintenance) -> the source cannot hold it
- ux-ab05: "3260357" [is a job for] "Exatron"; "3260357" depends on "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab05: "3260357" [needs the 4140 bar for] "4140 bar"; "3260357" depends on "4140 bar" (Job.Part_Number of 3260357 is EPP-D98-2-B, not 4140-BAR-1.25) -> contradicts
- ux-ab06: "second-shift CNC operator openings" [is to cover the gap that left idle] "CNC 3"; "second-shift CNC operator openings" depends on "CNC 3" -> not judged
- ux-ab06: "Diep" [will train whoever starts first on] "second-shift CNC operator openings" -> not judged
- ux-ac13: "C1" [is a split-off from] "Rack C" -> not judged
- ux-ac13: "C2" [is a split-off from] "Rack C" -> not judged
- ux-ac13: "Brightline titanium bar" [is stored in] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [works at] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Diep" [will let run setups on his own for] "Tomas Reyes" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron" -> not judged
- ux-ag03: "3260410" [is an order from] "Exatron"; "3260410" depends on "Exatron" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "3260410" [is an order for] "EPP-D98-2-B"; "3260410" depends on "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "Brightline price hold" [is a commitment from] "Brightline"; "Brightline price hold" depends on "Brightline" -> not judged
- ux-ai06: "overtime pay rate" [is a commitment to] "payroll"; "overtime pay rate" depends on "payroll" -> not judged
- ux-aj02: "floater due date moved" [is a decision by] "Exatron" -> not judged
- ux-aj02: "floater due date moved" [is a decision on the due date for] "EPP-D98-2-B" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift" -> not judged
- ux-ak03: "first 250 Exatron floaters shipped" [shipped the first 250 of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first 250 Exatron floaters shipped" [shipped floaters for] "Exatron" -> not judged
- ux-al04: "3260455" [is a job for] "Brightline"; "3260455" depends on "Brightline" (Job.Customer of 3260455 is BRIGHTLINE) -> agrees
- ux-al04: "3260455" [is priced at the 41 price held by] "Brightline price hold" -> not judged
- ux-am06: "Andre" [works through] "Staffmark" -> not judged
- ux-am06: "ending Andre's assignment" [ends the assignment of] "Andre" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "Tomas back strain" [is an injury to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is assigned to this week instead of the saw] "deburr bench" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is working this week instead of] "saw" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [is a price decision for] "Exatron" -> not judged
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an15: "forklift certification" [is a commitment by] "Kayla"; "forklift certification" depends on "Kayla" -> not judged
- ux-ao04: "extending Kayla's temp assignment" [extends the assignment of] "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute with] "Exatron" -> not judged
- ux-aq01: "Diep" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [orders three saw blades for] "Hyd-Mech blade" -> not judged
- ux-aq10: "layoff plan" [is a layoff plan if volume drops for] "Exatron" -> not judged
- ux-aq12: "new customer meeting" [is a meeting with] "Corvane Medical" -> not judged
- ux-ar02: "20 sample parts" [is a sample request from] "Corvane Medical" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "the permanent job" [is a job accepted by] "Kayla" -> not judged
- ux-au13: "new mats at CNC 3" [are located at] "CNC 3" -> not judged
- ux-aw10: "Diep lifting limit" [is a lifting limit for] "Diep" -> not judged

Phrases used (63):

- is a problem on (6)
- is a job for (4)
- covers setups on (2)
- waits at (2)
- is an order for (2)
- is a split-off from (2)
- quoted cheaper than (2)
- is set up under (1)
- covers setups until is trained (1)
- goes back to for resharpening (1)
- is for part (1)
- wants the next batch of earlier (1)
- is checking material for (1)
- is held up by (1)
- is a part for (1)
- is reported by (1)
- thinks the shop loses money on every bearing job for (1)
- is the one to ask about (1)
- quoted service on (1)
- is a backlog for (1)
- is on overtime to clear (1)
- is being rushed ahead of (1)
- invoiced (1)
- is retired for (1)
- is a gage set on (1)
- is a set from (1)
- is covered by (1)
- heard grinding on (1)
- is the replacement for (1)
- needs the 4140 bar for (1)
- is to cover the gap that left idle (1)
- will train whoever starts first on (1)
- is stored in (1)
- works at (1)
- will let run setups on his own for (1)
- is a problem for (1)
- is an order from (1)
- is a commitment from (1)
- is a commitment to (1)
- is a decision by (1)
- is a decision on the due date for (1)
- shipped the first 250 of (1)
- shipped floaters for (1)
- is priced at the 41 price held by (1)
- works through (1)
- ends the assignment of (1)
- is an injury to (1)
- is assigned to this week instead of the saw (1)
- is working this week instead of (1)
- is a price decision for (1)
- raises the price of (1)
- is a commitment by (1)
- extends the assignment of (1)
- is a dispute with (1)
- is running (1)
- orders three saw blades for (1)
- is a layoff plan if volume drops for (1)
- is a meeting with (1)
- is a sample request from (1)
- is posted next to (1)
- is a job accepted by (1)
- are located at (1)
- is a lifting limit for (1)

Dependencies (19):

- marker-2: "year-end bonus pool" [is set up under] "Trirniox"; "year-end bonus pool" depends on "Trirniox"
- marker-4: "Grazzalt" [covers setups until is trained] "Traernax Lindqvist"; "Grazzalt" depends on "Traernax Lindqvist"
- ux-note 13: "3260356" [waits at] "inspect"; "3260356" depends on "inspect"
- ux-m01: "EPP-D98-2-B" [is held up by] "INSPECT-2 down"; "EPP-D98-2-B" depends on "INSPECT-2 down"
- ux-t06: "3260372" [is a job for] "BSE"; "3260372" depends on "BSE"
- ux-w05: "Exatron backlog" [is a backlog for] "Exatron"; "Exatron backlog" depends on "Exatron"
- ux-w05: "Lucas" [is on overtime to clear] "Exatron backlog"; "Exatron backlog" depends on "Lucas"
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "3260357" [waits at] "inspect"; "3260357" depends on "inspect"
- ux-ab02: "Replacement bearing" [is the replacement for] "CNC 2 warm-up problem"; "Replacement bearing" depends on "CNC 2 warm-up problem"
- ux-ab05: "3260357" [is a job for] "Exatron"; "3260357" depends on "Exatron"
- ux-ab05: "3260357" [needs the 4140 bar for] "4140 bar"; "3260357" depends on "4140 bar"
- ux-ab06: "second-shift CNC operator openings" [is to cover the gap that left idle] "CNC 3"; "second-shift CNC operator openings" depends on "CNC 3"
- ux-ag03: "3260410" [is an order from] "Exatron"; "3260410" depends on "Exatron"
- ux-ag03: "3260410" [is an order for] "EPP-D98-2-B"; "3260410" depends on "EPP-D98-2-B"
- ux-ai04: "Brightline price hold" [is a commitment from] "Brightline"; "Brightline price hold" depends on "Brightline"
- ux-ai06: "overtime pay rate" [is a commitment to] "payroll"; "overtime pay rate" depends on "payroll"
- ux-al04: "3260455" [is a job for] "Brightline"; "3260455" depends on "Brightline"
- ux-an15: "forklift certification" [is a commitment by] "Kayla"; "forklift certification" depends on "Kayla"

Relationships that contradict the source (2):

- ux-w11: "PO 4471" [is being rushed ahead of] "3260372" (Job.Sales_Order of 3260372 is 51019, not 51007)
- ux-ab05: "3260357" [needs the 4140 bar for] "4140 bar"; "3260357" depends on "4140 bar" (Job.Part_Number of 3260357 is EPP-D98-2-B, not 4140-BAR-1.25)

Relationships the source cannot hold (4):

- ux-m03: "Karl" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced] "gage pins" (no column and no table joins vendor and equipment)
- ux-ab02: "Diep" [heard grinding on] "CNC 2 warm-up problem" (no column and no table joins employee and maintenance)
- ux-ab02: "Replacement bearing" [is the replacement for] "CNC 2 warm-up problem"; "Replacement bearing" depends on "CNC 2 warm-up problem" (no column and no table joins purchase_order and maintenance)

Relationships where the source's column is empty (1):

- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" (Maintenance.Work_Center of 7 is empty)

Relationships a third table could hold, with no such row (7):

- ux-aa14: "Marisol Vega" [is covered by] "Brian" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [works at] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Diep" [will let run setups on his own for] "Tomas Reyes" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is assigned to this week instead of the saw] "deburr bench" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is working this week instead of] "saw" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (13):

- marker-2: "year-end bonus pool" [is set up under] "Trirniox"; "year-end bonus pool" depends on "Trirniox"
- ux-t03: "John F." [is the one to ask about] "assembly fixtures"
- ux-v02: "John Henry Foster" [quoted service on] "compressor"
- ux-ac13: "C1" [is a split-off from] "Rack C"
- ux-ac13: "C2" [is a split-off from] "Rack C"
- ux-ac13: "Brightline titanium bar" [is stored in] "C1"
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron"
- ux-ai04: "Brightline price hold" [is a commitment from] "Brightline"; "Brightline price hold" depends on "Brightline"
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift"
- ux-al04: "3260455" [is priced at the 41 price held by] "Brightline price hold"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"
- ux-au13: "new mats at CNC 3" [are located at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (20):

- marker-5: created dbo_Maintenance 3, filed on "Hyd-Mech blade" (Equipment): no node stands for that row [ANOTHER CLASS]
- marker-5: created dbo_Purchase_Order 3, filed on "Breskund" (Vendor): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "inspect" (Work Center): the node's own row
- ux-m01: created dbo_Maintenance 4, filed on "INSPECT-2 down" (Maintenance Issue): no node stands for that row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): the node's own row
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration" (Maintenance Issue): no node stands for that row
- ux-aa05: created dbo_Maintenance 6, filed on "forklift near miss" (Maintenance Issue): no node stands for that row
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (Maintenance Issue): the node's own row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Work Center): the node's own row
- ux-ab02: created dbo_Purchase_Order 4, filed on "Replacement bearing" (Material): the node's own row [ANOTHER CLASS]
- ux-ab05: updated dbo_Job 3260357, filed on "3260357" (Job): the node's own row
- ux-ab05: created dbo_Purchase_Order 5, filed on "4140 bar" (Material): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 51041, filed on "3260357" (Job): no node stands for that row [ANOTHER CLASS]
- ux-ae15: created dbo_Maintenance 7, filed on "coolant concentration" (Maintenance Issue): the node's own row
- ux-aj02: updated dbo_Job 3260410, filed on "floater due date moved" (decision): the row's node is "3260410", not related to it [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 8, filed on "forklift tire leak" (Maintenance Issue): no node stands for that row
- ux-ak03: updated dbo_Job 3260357, filed on "first 250 Exatron floaters shipped" (action): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 6, filed on "three saw blades" (Purchase Order): no node stands for that row
- ux-at03: created dbo_Maintenance 9, filed on "coffee maker broken" (Maintenance Issue): the node's own row

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (13):

- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-ab06: mssql:dbo_Work_Center:CNC 3
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad03: mssql:dbo_Work_Center:CNC 3
- ux-ad03: mssql:dbo_Employee:NGUD
- ux-ad15: mssql:dbo_Material:TI-BAR-1
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-aq07: mssql:dbo_Work_Center:SAW

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (17):

- "year-end bonus pool" (resource): the bonus pool
- "Trirniox" (resource): Trirniox
- "break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (Equipment): assembly fixtures
- "compressor" (Equipment): compressor
- "thanksgiving closure" (event): the note's own event
- "Rack C" (Equipment): rack C
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "Exatron burr problem" (event): the Exatron burr problem
- "Brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Maintenance Issue): the note's own event
- "holiday schedule" (event): holiday schedule
- "time clock" (Equipment): time clock
- "break room coffee maker" (Equipment): coffee maker
- "new mats at CNC 3" (Equipment): the new mats

Unlabelled nodes (21):

- "INSPECT-2 down" (Maintenance Issue, from ux-m01)
- "Exatron backlog" (commitment, from ux-w05)
- "forklift near miss" (Maintenance Issue, from ux-aa05)
- "second-shift CNC operator openings" (commitment, from ux-ab06)
- "overtime pay rate" (commitment, from ux-ai06)
- "payroll" (agent, from ux-ai06)
- "floater due date moved" (decision, from ux-aj02)
- "first 250 Exatron floaters shipped" (action, from ux-ak03)
- "ending Andre's assignment" (decision, from ux-am06)
- "Tomas back strain" (event, from ux-am12)
- "exatron price increase" (decision, from ux-an02)
- "forklift certification" (commitment, from ux-an15)
- "extending Kayla's temp assignment" (decision, from ux-ao04)
- "exatron dispute" (event, from ux-ao12)
- "three saw blades" (Purchase Order, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "new customer meeting" (event, from ux-aq12)
- "20 sample parts" (commitment, from ux-ar02)
- "the permanent job" (commitment, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "Diep lifting limit" (event, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Organization; no relationship to an oracle; not-found note)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people)
- "Grazzalt" (Employee; likely people)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "new HILL set" (Equipment; likely production; not-found note)
- "Andre" (Employee; likely people; not-found note)
- "Kayla" (Employee; likely people; not-found note)
- "Corvane Medical" (Customer; likely trade; not-found note)

Two nodes for one row (0):

- none

Resolved keys that are no row (1):

- "3260357" tied to job:3260357 (by a read signal), sales_order:3260357 (by a read signal)

Key and name disagree (0):

- none

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (0):

- none

Nodes that have a row and sit under another class (2):

- "Replacement bearing" is an instance of Material; its row purchase_order:4 is of Purchase Order
- "Brightline" is an instance of Vendor; its row customer:brightline is of Customer

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-ab02 "Replacement bearing" (Material): related production by class evidence (production 2, people 0, trade 0); true trade; the caller tied it to its row all the same

Oracle scoring: nodes with a row and a wrong-oracle relationship (1):

- ux-ab02 "Replacement bearing" (Material): related production by class evidence (production 2, people 0, trade 0); true trade

Oracle scoring: nodes with no row that were related to an oracle (20):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by score (production 0.06, people 0.02, trade 0.95); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by score (people 0.94, production 0.03, trade 0.03); valid without a row
- marker-4 "Grazzalt" (Employee): related people by score (production 0.03, trade 0.03, people 0.91); valid without a row
- marker-5 "Breskund" (Vendor): related trade by score (people 0.07, trade 0.84, production 0.1); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by score (people 0.02, production 0.28, trade 0.95); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 1, trade 0); valid without a row
- ux-t01 "break room fridge" (Equipment): related production by score (production 0.83, people 0.02, trade 0.04); unwanted
- ux-t03 "assembly fixtures" (Equipment): related production by score (production 0.89, people 0.05, trade 0.13); unwanted
- ux-v02 "compressor" (Equipment): related production by score (production 0.93, trade 0.08, people 0.03); unwanted
- ux-z04 "new HILL set" (Equipment): related production by class evidence (production 1, people 0, trade 0); valid without a row
- ux-ac13 "Rack C" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-ac13 "C1" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-ac13 "C2" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-aj09 "forklift tire leak" (Maintenance Issue): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by class evidence (production 0, people 0, trade 5); valid without a row
- ux-as08 "time clock" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-at03 "break room coffee maker" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-au13 "new mats at CNC 3" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted

Stored views that do not return exactly their row (7):

- "Aetrium" trade dbo_Customer AETRIUM: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "BSE" trade dbo_Customer BSE: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "John Henry Foster" trade dbo_Vendor JOHNH: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "3260357" trade dbo_Sales_Order 3260357: returns 1 rows, none with the key; trade_read_records {"entity": "dbo_Sales_Order", "first": 1, "orderby": ["Sales_Order desc"], "select": "Sales_Order,Customer,Customer_PO,Or
- "Toyota forklift" production dbo_Equipment FL-TOYOTA: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "select": "Equipment,Description,Work_Center"}
- "Diep" people dbo_Employee NGUD: returns 2 rows, the keyed row among them; people_read_records {"entity": "dbo_Employee", "filter": "First_Name eq 'Diep'"}
- "Brightline titanium bar" production dbo_Material TI-BAR-1: returns 9 rows, the keyed row among them; production_read_records {"entity": "dbo_Material", "select": "Material,Description,Location"}

Stored views by class (8):

- Work Center: 9 views, 4 forms
- Employee: 9 views, 9 forms
- Customer: 6 views, 3 forms
- Job: 7 views, 4 forms
- Material: 7 views, 5 forms
- Vendor: 8 views, 6 forms
- Equipment: 4 views, 4 forms
- Maintenance Issue: 3 views, 3 forms

Receipts, one by one (22):

- marker-5: created dbo_Maintenance 3, named i9: filed on i9 "Hyd-Mech blade" (not a row the node is tied to)
- marker-5: created dbo_Purchase_Order 3, named i10: filed on i10 "Breskund" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i16: filed on i16 "inspect" (the row the node is tied to)
- ux-m01: created dbo_Maintenance 4, named i19: filed on i19 "INSPECT-2 down" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i28: filed on i28 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i14: filed on i14 "3260356" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i41: filed on i41 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i43: filed on i43 "forklift near miss" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i48: filed on i48 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i45: filed on i45 "CNC 2" (the row the node is tied to)
- ux-ab02: created dbo_Purchase_Order 4, named i49: filed on i49 "Replacement bearing" (not a row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, named i37: filed on i37 "3260357" (the row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 5, named i50: filed on i50 "4140 bar" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i37: filed on i37 "3260357" (not a row the node is tied to)
- ux-ab05: updated dbo_Sales_Order 51041, no node named: unattached
- ux-ae15: created dbo_Maintenance 7, named i41: filed on i41 "coolant concentration" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 51042, no node named: unattached
- ux-aj02: updated dbo_Job 3260410, named i63: filed on i63 "floater due date moved" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 8, named i64: filed on i64 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i65: filed on i65 "first 250 Exatron floaters shipped" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 6, named i81: filed on i81 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 9, named i89: filed on i89 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (2):

- updated trade dbo_Sales_Order 51041 {"Customer_PO":"78912"}
- created trade dbo_Sales_Order 51042 {"Customer":"EXATRON","Customer_PO":"78912","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"}

New nodes with a likely relationship the caller never came back for (2):

- "Traernax Lindqvist" (Employee, from marker-4; valid without a row)
- "Grazzalt" (Employee, from marker-4; valid without a row)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Near miss at dock: forklift backed up without backup beeper working. Nobody hurt. Beeper tagged out; replace beeper.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing - grinding at low RPM, heard by Diep; not the warm-up routine. Replacement bearing ordered from machine builder 2026-11-10, about 10 days out (ETA ~2026-11-20). Run CNC 2 at reduced speed until bearing replaced." [the label: filed, change]
- ux-aq07: created Purchase_Order 6: {"Purchase_Order":6,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until the gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)
- ux-z01: updated Job 3260356: Shipped_Quantity 0 -> 800, Status "Active" -> "Complete" [the label: filed, change] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-ab05: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-15"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (12):

- marker-5: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"BRESKUND","Description":"Resharpening of returned saw blade","Order_Date":"2026-11-01","Status":"Open","Amount":null} [a marker record: no label]
- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped blade; old blade returned to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-m01: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-03","Description":"Gauge needs recalibration; INSPECT-2 down until recalibrated","Status":"Open"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until spindle bearing replaced (ETA ~2026-11-20)"
- ux-ab02: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"MACHINEBUILDER","Description":"Replacement spindle bearing for CNC 2 from the machine builder; ETA ~2026-11-20 (about 10 days out)","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"78912","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 5: {"Purchase_Order":5,"Vendor":"METALSUP","Description":"4140 bar stock for job 3260357","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ae15: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-13","Description":"Coolant dosing spec: with the new coolant, dosing is 6 percent instead of 5.","Status":"Open"}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"78912","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 8: {"Maintenance":8,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}
- ux-at03: created Maintenance 9: {"Maintenance":9,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (3):

- graph_relate {"a":"i23","b":"i23","dependency":"none","how":"..."} -> a node is not related to itself
- graph_relate {"how":"is the fix for","a":"i49","dependency":"i48 depends on i49","b":"i48"} -> \
- graph_relate {"b":"i48","how":"runs at reduced speed until fixed","a":"i45","dependency":"none"} -> i45 and i48 are already related in this note

Caller calls refused (22):

- trade_create_record {"entity":"dbo_Vendor","data":{"Vendor":"KVOUSKIRK","Name":"Kvouskirk Metals","Supplies":"bar stock"}} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- people_read_records {"entity":"dbo_Employee","first":1,"select":"Employee,Shift"} -> Invalid field to be returned requested: Shift
- people_create_record {"entity":"dbo_Employee","data":{"First_Name":"__PERMISSION_PROBE__","Last_Name":"__PERMISSION_PROBE__"}} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- production_read_records {"entity":"dbo_Work_Center","first":1,"select":"Work_Center,Shift"} -> Invalid field to be returned requested: Shift
- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Gauge needs recalibration; INSPECT-2 down until recalibrated","Equipment":"GAGE-PIN-OLD","Status":"Open"},"node":"i19"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Near miss at dock: forklift backed up without backup beeper working. Nobody hurt. Beeper tagged out; replace beeper.","Equipment":"FL-TOYOTA","Sta -> Request validation failed: Invalid request body. Missing field in body: Opened.
- graph_read_worked {"key":"6","node":"i43","read":"r65"} -> no read has the reference \
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"}} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"entity":"dbo_Purchase_Order","data":{"Description":"Replacement spindle bearing for CNC 2 from the machine builder","Order_Date":"2026-11-10","Status":"Open"},"node":"i -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- graph_not_found {"oracle":"people","node":"i44"} -> i44 is tied to people:dbo_Employee:NGUD: it was found
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Status":"Open"},"entity":"dbo_Sales_Order","node":"i37"} -> Request validation failed: Invalid request body. Missing field in body: Sales_Order.
- trade_create_record {"data":{"Description":"4140 bar stock for job 3260357","Status":"Open","Vendor":"METALSUP"},"entity":"dbo_Purchase_Order","node":"i50"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i37"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- graph_not_found {"node":"i37","oracle":"trade"} -> i37 is tied to trade:dbo_Sales_Order:3260357: it was found
- production_update_record {"entity":"dbo_Material","keys":{"Material":"TI-BAR-1"},"fields":{"Location":"C1"},"node":"i55"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"AL-6061-BAR-2"},"fields":{"Location":"C2"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_read_records {"entity":"dbo_Material","select":"Material,Description","filter":"contains(Description,'rack')"} -> $filter query parameter is not well formed.
- production_create_record {"data":{"Description":"Coolant dosing spec: with the new coolant, dosing is 6 percent instead of 5.","Status":"Open"},"entity":"dbo_Maintenance","node":"i41"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Slow leak in front left tire","Equipment":"FL-TOYOTA","Status":"Open"},"node":"i64"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"entity":"dbo_Purchase_Order","data":{"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Status":"Open"},"node":"i81"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_create_record {"data":{"Description":"Break room coffee maker quit again","Status":"Open"},"entity":"dbo_Maintenance","node":"i89"} -> Request validation failed: Invalid request body. Missing field in body: Opened.

Graph rules broken (0):

- none

## guard-off-2

New nodes made with no search for that name before it (6):

- marker-2: "Bonus pool" (no search in the note)
- ux-z05: "thanksgiving closure" (no search in the note)
- ux-ac13: "C1" (searched for "Rack C", "rack", "Brightline", "titanium", "titanium bar")
- ux-ac13: "C2" (searched for "Rack C", "rack", "Brightline", "titanium", "titanium bar")
- ux-aq12: "new customer meeting" (searched for "Corvane Medical", "Corvane")
- ux-au04: "Kayla accepted permanent job" (no search in the note)

Expected links to an existing node, (a), not linked (3):

- ux-z04: mssql:dbo_Vendor:HILL (existing i33 "HILL"): not linked
- ux-ad15: mssql:dbo_Material:TI-BAR-1 (existing i56 "Brightline titanium bar"): not linked
- ux-am02: mssql:dbo_Job:3260455 (existing i72 "job 3260455"): not linked

Expected links to an existing node, (b), not linked (0):

- none

Expected links to an existing node, (c), not linked (0):

- none

The guard: every new-node call with a close node (16):

- ux-m01: made (the guard would have held it) i20 "EPP-D98 parts" [no row]; close: i17 "EPP-D98-2-B" [material:epp-d98-2-b], i15 "EPP-D98-1-A" [material:epp-d98-1-a]: not judged
- ux-z04: made (the guard would have held it) i36 "new HILL set" [no row]; close: i33 "HILL" [vendor:hill]: not judged
- ux-aa07: made (the guard would have held it) i44 "Diep's starting rate" [no row]; close: i43 "Diep" [employee:ngud]: not judged
- ux-af04: made (the guard would have held it) i60 "Exatron burr problem" [no row]; close: i13 "Exatron" [customer:exatron]: not judged
- ux-ai04: made (the guard would have held it) i62 "Brightline" [customer:brightline]; close: i56 "Brightline titanium bar" [material:ti-bar-1]: not duplicate
- ux-ai04: made (the guard would have held it) i63 "brightline price hold" [no row]; close: i62 "Brightline" [customer:brightline]: not judged
- ux-aj02: made (the guard would have held it) i67 "floater due date moved" [no row]; close: i17 "floaters" [material:epp-d98-2-b]: not judged
- ux-ak03: made (the guard would have held it) i70 "first floaters shipped" [no row]; close: i17 "floaters" [material:epp-d98-2-b]: not judged
- ux-al04: made (the guard would have held it) i71 "Brightline's PO" [sales_order:51036]; close: i62 "Brightline" [customer:brightline], i63 "brightline price hold" [no row], i56 "Brightline titanium bar" [material:ti-bar-1]: not duplicate
- ux-am02: made (the guard would have held it) i73 "Brightline blanks" [material:bl-blank-100]; close: i62 "Brightline" [customer:brightline], i71 "Brightline's PO" [sales_order:51036]: not duplicate
- ux-am06: made (the guard would have held it) i76 "ending Andre's assignment Friday" [no row]; close: i74 "Andre" [no row]: not judged
- ux-am12: made (the guard would have held it) i80 "tomas back strain" [no row]; close: i57 "Tomas" [employee:reyt]: not judged
- ux-an02: made (the guard would have held it) i83 "Exatron floater price increase" [no row]; close: i13 "Exatron" [customer:exatron], i17 "floaters" [material:epp-d98-2-b]: not judged
- ux-ao04: made (the guard would have held it) i85 "Kayla's temp assignment extended" [no row]; close: i84 "Kayla" [no row]: not judged
- ux-au04: made (the guard would have held it) i93 "Kayla accepted permanent job" [no row]; close: i84 "Kayla" [no row]: not judged
- ux-aw10: made (the guard would have held it) i96 "Diep lifting limit" [no row]; close: i43 "Diep" [employee:ngud]: not judged

Worker calls refused by code, by tool (1):

- graph_relate: 7

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (1):

- ux-y02 "HILL" (Employee): flagged people by class evidence; true trade; no call; evidence production 0, people 4, trade 0

New nodes with a row flagged to no oracle (0):

- none

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (2):

- "HILL" is under Employee; its row vendor:hill wants Vendor
- "gage pins" is under Material; its row equipment:gage-pin-old wants Equipment

Notes where the worker made no call (0):

- none

Nodes by class: agent 1, commitment 2, event 7, resource 1, decision 13, action 3, Organization 1, Customer 8, Vendor 6, Employee 14, Job 5, Job Operation 0, Sales Order 2, Purchase Order 0, Maintenance Issue 4, Time Punch 0, Equipment 13, Material 9, Work Center 7.

The class tree guard-off-2 ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - Organization: 1
        - Customer: 8
        - Vendor: 6
    - Employee: 14
- commitment: 2
    - Job: 5
        - Job Operation: 0
    - Sales Order: 2
    - Purchase Order: 0
- event: 7
    - decision: 13
    - action: 3
    - Maintenance Issue: 4
    - Time Punch: 0
- resource: 1
    - Equipment: 13
    - Material: 9
    - Work Center: 7

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (0):

- none

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (82):

- marker-3: "bar stock" [is supplied by] "Kvouskirk Metals"; "bar stock" depends on "Kvouskirk Metals" -> not judged
- marker-4: "Grazzalt" [covers setups until trained] "Traernax Lindqvist" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund" -> not judged
- ux-note 13: "job 3260356" [is for] "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "job 3260356" [is for part number] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "job 3260356" [waits on] "inspect"; "job 3260356" depends on "inspect" (through Job_Operation 5) -> agrees
- ux-note 13: "Alexander" [reported the backup on] "inspect" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-note 14: "Exatron" [wants the next batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material on] "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98 parts" [are parts for] "Exatron" -> not judged
- ux-m01: "EPP-D98 parts" [wait while] "inspect"; "EPP-D98 parts" depends on "inspect" -> not judged
- ux-m01: "Lucas" [reported down] "inspect" (through Time_Punch 3) -> agrees
- ux-m03: "Aetrium" [loses money on every bearing job quoted by] "Karl" (no column and no table joins customer and employee) -> the source cannot hold it
- ux-t03: "John F." [is to be asked about] "assembly fixtures" -> not judged
- ux-t06: "job 3260372" [is for] "BSE"; "job 3260372" depends on "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-t07: "EPP-D98-2-B" [is a socket part for] "Cohu" (Material.Customer of EPP-D98-2-B is EXATRON, not COHU-CA) -> contradicts
- ux-v02: "John F." [quoted quarterly service for] "compressor" -> not judged
- ux-w05: "Lucas" [is on overtime Saturday to clear the backlog for] "Exatron"; "Lucas" depends on "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a purchase order from] "Toro"; "PO 4471" depends on "Toro" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-y02: "HILL" [invoiced the gage pins at the old price, per] "gage pins" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is still waiting on] "inspect"; "3260357" depends on "inspect" (through Job_Operation 8) -> agrees
- ux-z01: "job 3260356" [is an Exatron job] "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-z04: "gage pins" [is the old pin gauge set on] "inspect" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "new HILL set" [is the new pin gauge set on] "inspect" -> not judged
- ux-aa03: "coolant concentration" [is a coolant reading on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [was a near miss on] "Toyota forklift" -> not judged
- ux-aa05: "beeper" [is the beeper on] "Toyota forklift" -> not judged
- ux-aa07: "Diep's starting rate" [is a decision about] "Diep" -> not judged
- ux-aa13: "October scrap rate" [is a scrap rate improvement from fewer setup errors on] "CNC 2" -> not judged
- ux-aa14: "Brian" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "worn spindle bearing" [is a problem on] "CNC 2" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "worn spindle bearing" [was heard at low RPM by] "Diep" (no column and no table joins maintenance and employee) -> the source cannot hold it
- ux-ab02: "replacement bearing" [is the replacement for] "worn spindle bearing"; "replacement bearing" depends on "worn spindle bearing" -> not judged
- ux-ab02: "replacement bearing" [is the replacement bearing on] "CNC 2" -> not judged
- ux-ab05: "Exatron" [placed the repeat order for] "3260357"; "3260357" depends on "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab05: "3260357" [needs the material] "4140 bar"; "3260357" depends on "4140 bar" (Job.Part_Number of 3260357 is EPP-D98-2-B, not 4140-BAR-1.25) -> contradicts
- ux-ab06: "second shift hiring" [is hiring to cover the idle gap on] "CNC 3" -> not judged
- ux-ab06: "second shift hiring" [names trainer for] "Diep" -> not judged
- ux-ac13: "C1" [is one half of split rack] "Rack C" -> not judged
- ux-ac13: "C2" [is one half of split rack] "Rack C" -> not judged
- ux-ac13: "Brightline titanium bar" [is stored in] "C1" -> not judged
- ux-ad03: "Tomas setups on his own" [is a decision about] "Tomas Reyes" -> not judged
- ux-ad03: "Tomas Reyes" [ran his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "Brightline titanium bar" [is stored in] "C2" -> not judged
- ux-af04: "Exatron burr problem" [is a problem on parts for] "Exatron" -> not judged
- ux-ag03: "job 3260410" [is a new order for] "Exatron"; "job 3260410" depends on "Exatron" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "job 3260410" [is an order for 500] "EPP-D98-2-B"; "job 3260410" depends on "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "brightline price hold" [is a price hold agreed with] "Brightline" -> not judged
- ux-ai04: "brightline price hold" [is conditional on] "deliver the blanks by March"; "brightline price hold" depends on "deliver the blanks by March" -> not judged
- ux-ai06: "Saturday overtime" [needs its hours by Monday noon] "payroll" -> not judged
- ux-aj02: "floater due date moved" [is a decision by] "Exatron" -> not judged
- ux-aj02: "floater due date moved" [is a decision about] "EPP-D98-2-B" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift" -> not judged
- ux-aj10: "tomas review passed" [is a review of] "Tomas Reyes" -> not judged
- ux-ak03: "first floaters shipped" [is a shipment of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [shipped floaters to] "Exatron" -> not judged
- ux-al04: "Brightline's PO" [is a purchase order from] "Brightline" (Sales_Order.Customer of 51036 is BRIGHTLINE) -> agrees
- ux-al04: "Brightline's PO" [is the PO for] "job 3260455" (Job.Sales_Order of 3260455 is 51036) -> agrees
- ux-al04: "job 3260455" [is a job for] "Brightline" (Job.Customer of 3260455 is BRIGHTLINE) -> agrees
- ux-am02: "Brightline blanks" [are blanks for] "Brightline" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp supplied by] "Staffmark" -> not judged
- ux-am06: "ending Andre's assignment Friday" [is a decision about] "Andre" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas back strain" [is a back strain of] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is assigned to this week] "the deburr bench" -> not judged
- ux-am15: "the deburr bench" [is this week's assignment instead of] "the saw" -> not judged
- ux-an02: "Exatron floater price increase" [is a price raise for] "Exatron" -> not judged
- ux-an02: "Exatron floater price increase" [is a price raise on] "EPP-D98-2-B" -> not judged
- ux-an15: "Kayla" [wants certification on] "Toyota forklift" -> not judged
- ux-ao04: "Kayla's temp assignment extended" [is a decision about] "Kayla" -> not judged
- ux-aq01: "Diep" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "Hyd-Mech blade" [is a blade for] "the saw" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-aq10: "layoff plan" [is a layoff if volume drops from] "Exatron"; "Exatron" depends on "layoff plan" -> not judged
- ux-aq12: "new customer meeting" [is a meeting with] "Corvane Medical" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "the time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "Kayla accepted permanent job" [is a decision about] "Kayla" -> not judged
- ux-au13: "new mats" [are a big help at] "CNC 3" -> not judged
- ux-aw10: "Diep lifting limit" [is a lifting restriction on] "Diep"; "Diep lifting limit" depends on "Diep" -> not judged

Phrases used (69):

- is a decision about (6)
- is a problem on (3)
- covers setups on (2)
- is for (2)
- is a purchase order from (2)
- is one half of split rack (2)
- is stored in (2)
- quoted cheaper than (2)
- is supplied by (1)
- covers setups until trained (1)
- goes back to for resharpening (1)
- is for part number (1)
- waits on (1)
- reported the backup on (1)
- wants the next batch of (1)
- is checking material on (1)
- are parts for (1)
- wait while (1)
- reported down (1)
- loses money on every bearing job quoted by (1)
- is to be asked about (1)
- is a socket part for (1)
- quoted quarterly service for (1)
- is on overtime saturday to clear the backlog for (1)
- invoiced the gage pins at the old price, per (1)
- is still waiting on (1)
- is an exatron job (1)
- is the old pin gauge set on (1)
- is the new pin gauge set on (1)
- is a coolant reading on (1)
- was a near miss on (1)
- is the beeper on (1)
- is a scrap rate improvement from fewer setup errors on (1)
- covers shipping sign-off for (1)
- was heard at low rpm by (1)
- is the replacement for (1)
- is the replacement bearing on (1)
- placed the repeat order for (1)
- needs the material (1)
- is hiring to cover the idle gap on (1)
- names trainer for (1)
- ran his first week on (1)
- is a problem on parts for (1)
- is a new order for (1)
- is an order for 500 (1)
- is a price hold agreed with (1)
- is conditional on (1)
- needs its hours by monday noon (1)
- is a decision by (1)
- is a review of (1)
- is a shipment of (1)
- shipped floaters to (1)
- is the po for (1)
- is a job for (1)
- are blanks for (1)
- is a temp supplied by (1)
- is a back strain of (1)
- is assigned to this week (1)
- is this week's assignment instead of (1)
- is a price raise for (1)
- is a price raise on (1)
- wants certification on (1)
- is running (1)
- is a blade for (1)
- is a layoff if volume drops from (1)
- is a meeting with (1)
- is posted next to (1)
- are a big help at (1)
- is a lifting restriction on (1)

Dependencies (16):

- marker-3: "bar stock" [is supplied by] "Kvouskirk Metals"; "bar stock" depends on "Kvouskirk Metals"
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-note 13: "job 3260356" [waits on] "inspect"; "job 3260356" depends on "inspect"
- ux-m01: "EPP-D98 parts" [wait while] "inspect"; "EPP-D98 parts" depends on "inspect"
- ux-t06: "job 3260372" [is for] "BSE"; "job 3260372" depends on "BSE"
- ux-w05: "Lucas" [is on overtime Saturday to clear the backlog for] "Exatron"; "Lucas" depends on "Exatron"
- ux-w11: "PO 4471" [is a purchase order from] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "3260357" [is still waiting on] "inspect"; "3260357" depends on "inspect"
- ux-ab02: "replacement bearing" [is the replacement for] "worn spindle bearing"; "replacement bearing" depends on "worn spindle bearing"
- ux-ab05: "Exatron" [placed the repeat order for] "3260357"; "3260357" depends on "Exatron"
- ux-ab05: "3260357" [needs the material] "4140 bar"; "3260357" depends on "4140 bar"
- ux-ag03: "job 3260410" [is a new order for] "Exatron"; "job 3260410" depends on "Exatron"
- ux-ag03: "job 3260410" [is an order for 500] "EPP-D98-2-B"; "job 3260410" depends on "EPP-D98-2-B"
- ux-ai04: "brightline price hold" [is conditional on] "deliver the blanks by March"; "brightline price hold" depends on "deliver the blanks by March"
- ux-aq10: "layoff plan" [is a layoff if volume drops from] "Exatron"; "Exatron" depends on "layoff plan"
- ux-aw10: "Diep lifting limit" [is a lifting restriction on] "Diep"; "Diep lifting limit" depends on "Diep"

Relationships that contradict the source (2):

- ux-t07: "EPP-D98-2-B" [is a socket part for] "Cohu" (Material.Customer of EPP-D98-2-B is EXATRON, not COHU-CA)
- ux-ab05: "3260357" [needs the material] "4140 bar"; "3260357" depends on "4140 bar" (Job.Part_Number of 3260357 is EPP-D98-2-B, not 4140-BAR-1.25)

Relationships the source cannot hold (4):

- ux-m03: "Aetrium" [loses money on every bearing job quoted by] "Karl" (no column and no table joins customer and employee)
- ux-w05: "Lucas" [is on overtime Saturday to clear the backlog for] "Exatron"; "Lucas" depends on "Exatron" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced the gage pins at the old price, per] "gage pins" (no column and no table joins vendor and equipment)
- ux-ab02: "worn spindle bearing" [was heard at low RPM by] "Diep" (no column and no table joins maintenance and employee)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (5):

- ux-note 13: "Alexander" [reported the backup on] "inspect" (no Time_Punch row points at both)
- ux-aa14: "Brian" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [ran his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)

Relationships with an unwanted node at an end (17):

- marker-3: "bar stock" [is supplied by] "Kvouskirk Metals"; "bar stock" depends on "Kvouskirk Metals"
- ux-t03: "John F." [is to be asked about] "assembly fixtures"
- ux-v02: "John F." [quoted quarterly service for] "compressor"
- ux-aa05: "beeper" [is the beeper on] "Toyota forklift"
- ux-ab02: "replacement bearing" [is the replacement for] "worn spindle bearing"; "replacement bearing" depends on "worn spindle bearing"
- ux-ab02: "replacement bearing" [is the replacement bearing on] "CNC 2"
- ux-ac13: "C1" [is one half of split rack] "Rack C"
- ux-ac13: "C2" [is one half of split rack] "Rack C"
- ux-ac13: "Brightline titanium bar" [is stored in] "C1"
- ux-ad15: "Brightline titanium bar" [is stored in] "C2"
- ux-af04: "Exatron burr problem" [is a problem on parts for] "Exatron"
- ux-ai04: "brightline price hold" [is a price hold agreed with] "Brightline"
- ux-ai04: "brightline price hold" [is conditional on] "deliver the blanks by March"; "brightline price hold" depends on "deliver the blanks by March"
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift"
- ux-as08: "holiday schedule" [is posted next to] "the time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"
- ux-au13: "new mats" [are a big help at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (13):

- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "inspect" (Work Center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "job 3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "job 3260356" (Job): the node's own row
- ux-aa03: created dbo_Maintenance 3, filed on "coolant concentration" (Maintenance Issue): no node stands for that row
- ux-aa05: created dbo_Maintenance 4, filed on "beeper" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Work Center): the node's own row
- ux-ab02: updated dbo_Maintenance 1, filed on "worn spindle bearing" (Maintenance Issue): the node's own row
- ux-ab05: created dbo_Purchase_Order 3, filed on "4140 bar" (Material): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 51041, filed on "3260357" (Job): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260357, filed on "floater due date moved" (decision): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "floater due date moved" (decision): the row's node is "job 3260410", not related to it [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 5, filed on "forklift tire leak" (Maintenance Issue): no node stands for that row
- ux-at03: created dbo_Maintenance 6, filed on "coffee maker broken" (Maintenance Issue): the node's own row

Expected links with the right oracle relationship and no resolved key (1):

- ux-am15: mssql:dbo_Work_Center:DEBURR is named by "the deburr bench" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (12):

- ux-v02: mssql:dbo_Vendor:JOHNH
- ux-w11: mssql:dbo_Job:4471
- ux-w14: mssql:dbo_Customer:MONTANA
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-z04: mssql:dbo_Vendor:HILL
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad15: mssql:dbo_Material:TI-BAR-1
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (3):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-z01: "inspect" is tied to work_center:inspect-2, not one of work_center:final insp
- ux-am15: "the saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (19):

- "Bonus pool" (decision): the bonus pool
- "bar stock" (Material): bar stock
- "break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (Equipment): assembly fixtures
- "compressor" (Equipment): compressor
- "thanksgiving closure" (event): the note's own event
- "beeper" (Equipment): the forklift's backup beeper
- "replacement bearing" (Material): the spindle bearing
- "Rack C" (Equipment): rack C
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "Exatron burr problem" (event): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Maintenance Issue): the note's own event
- "holiday schedule" (resource): holiday schedule
- "the time clock" (Equipment): time clock
- "break room coffee maker" (Equipment): coffee maker
- "new mats" (Equipment): the new mats

Unlabelled nodes (22):

- "coolant concentration" (Maintenance Issue, from ux-aa03)
- "forklift near miss" (event, from ux-aa05)
- "Diep's starting rate" (decision, from ux-aa07)
- "October scrap rate" (event, from ux-aa13)
- "second shift hiring" (action, from ux-ab06)
- "Tomas setups on his own" (decision, from ux-ad03)
- "coolant dosing" (decision, from ux-ae15)
- "deliver the blanks by March" (commitment, from ux-ai04)
- "Saturday overtime" (decision, from ux-ai06)
- "payroll" (agent, from ux-ai06)
- "floater due date moved" (decision, from ux-aj02)
- "tomas review passed" (action, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "ending Andre's assignment Friday" (decision, from ux-am06)
- "tomas back strain" (event, from ux-am12)
- "Exatron floater price increase" (decision, from ux-an02)
- "Kayla's temp assignment extended" (decision, from ux-ao04)
- "layoff plan" (decision, from ux-aq10)
- "new customer meeting" (event, from ux-aq12)
- "Kayla accepted permanent job" (decision, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "Diep lifting limit" (decision, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Organization; no relationship to an oracle; not-found note)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people; not-found note)
- "Grazzalt" (Employee; likely people; not-found note)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "new HILL set" (Equipment; likely production; not-found note)
- "Andre" (Employee; likely people; not-found note)
- "Kayla" (Employee; likely people; not-found note)
- "Corvane Medical" (Customer; likely trade; not-found note)

Two nodes for one row (0):

- none

Resolved keys that are no row (0):

- none

Key and name disagree (0):

- none

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (0):

- none

Nodes that have a row and sit under another class (2):

- "HILL" is an instance of Employee; its row vendor:hill is of Vendor
- "gage pins" is an instance of Material; its row equipment:gage-pin-old is of Equipment

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-y02 "HILL" (Employee): related people by class evidence (production 0, people 4, trade 0); true trade; the caller tied it to its row all the same

Oracle scoring: nodes with a row and a wrong-oracle relationship (1):

- ux-y02 "HILL" (Employee): related people by class evidence (production 0, people 4, trade 0); true trade

Oracle scoring: nodes with no row that were related to an oracle (23):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by score (people 0.03, trade 0.94, production 0.05); valid without a row
- marker-3 "bar stock" (Material): related production by score (production 0.96, people 0.02, trade 0.15); unwanted
- marker-4 "Traernax Lindqvist" (Employee): related people by score (production 0.03, people 0.91, trade 0.03); valid without a row
- marker-4 "Grazzalt" (Employee): related people by score (production 0.03, people 0.94, trade 0.03); valid without a row
- marker-5 "Breskund" (Vendor): related trade by score (production 0.11, trade 0.89, people 0.07); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by score (people 0.03, production 0.27, trade 0.95); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 1, trade 0); valid without a row
- ux-t01 "break room fridge" (Equipment): related production by score (production 0.83, trade 0.05, people 0.02); unwanted
- ux-t03 "assembly fixtures" (Equipment): related production by score (trade 0.13, production 0.9, people 0.05); unwanted
- ux-v02 "compressor" (Equipment): related production by score (production 0.93, people 0.03, trade 0.11); unwanted
- ux-z04 "new HILL set" (Equipment): related production by score (production 0.95, people 0.03, trade 0.07); valid without a row
- ux-aa05 "beeper" (Equipment): related production by score (production 0.76, people 0.03, trade 0.07); unwanted
- ux-ab02 "replacement bearing" (Material): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ac13 "Rack C" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-ac13 "C1" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-ac13 "C2" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-aj09 "forklift tire leak" (Maintenance Issue): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by score (people 0.89, production 0.04, trade 0.3); valid without a row
- ux-an15 "Kayla" (Employee): related people by score (people 0.93, production 0.05, trade 0.14); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by class evidence (production 0, people 0, trade 6); valid without a row
- ux-as08 "the time clock" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-at03 "break room coffee maker" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-au13 "new mats" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted

Stored views that do not return exactly their row (8):

- "Hyd-Mech blade" production dbo_Equipment SAW-BLADE: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "first": 20}
- "Exatron" trade dbo_Customer EXATRON: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Cohu" trade dbo_Customer COHU-CA: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Toro" trade dbo_Customer TORO: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Brian" people dbo_Employee LOWB: returns 5 rows, the keyed row among them; people_read_records {"entity": "dbo_Employee", "first": 5}
- "Brightline" trade dbo_Customer BRIGHTLINE: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Brightline blanks" production dbo_Material BL-BLANK-100: returns 9 rows, the keyed row among them; production_read_records {"entity": "dbo_Material", "select": "Material,Description,Customer"}
- "the saw" production dbo_Work_Center SAW: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "first": 20}

Stored views by class (9):

- Work Center: 7 views, 3 forms
- Equipment: 2 views, 2 forms
- Employee: 9 views, 9 forms
- Customer: 7 views, 4 forms
- Job: 6 views, 4 forms
- Material: 7 views, 5 forms
- Sales Order: 2 views, 2 forms
- Maintenance Issue: 2 views, 2 forms
- Vendor: 4 views, 2 forms

Receipts, one by one (14):

- ux-m01: updated dbo_Work_Center INSPECT-2, named i16: filed on i16 "inspect" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i28: filed on i28 "job 3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i14: filed on i14 "job 3260356" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 3, named i39: filed on i39 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 4, named i41: filed on i41 "beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i45: filed on i45 "CNC 2" (the row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i49: filed on i49 "worn spindle bearing" (not a row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, named i51: filed on i51 "4140 bar" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i35: filed on i35 "3260357" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i67: filed on i67 "floater due date moved" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i67: filed on i67 "floater due date moved" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 5, named i68: filed on i68 "forklift tire leak" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, no node named: unattached
- ux-at03: created dbo_Maintenance 6, named i92: filed on i92 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (1):

- created trade dbo_Purchase_Order 4 {"Amount":null,"Description":"Three saw blades for Hyd-Mech band saw (SAW)","Order_Date":"2026-11-23","Status":"Open","V

New nodes with a likely relationship the caller never came back for (2):

- "EPP-D98 parts" (Material, from ux-m01; names more than one row)
- "the deburr bench" (Work Center, from ux-am15; has a row)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 3: {"Maintenance":3,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4%, below 6-8% target. Topped up and rechecked at 7%.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 4: {"Maintenance":4,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup alarm (beeper) inoperative; tagged out pending replacement. Near miss at dock 2026-11-09: forklift backed up without beeper, nobody hurt.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing, not the warm-up routine; Diep Nguyen (NGUD) heard grinding at low RPM. Replacement bearing ordered from machine builder, ETA ~10 days (~2026-11-20). Run CNC 2 at reduced speed until then." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for Hyd-Mech band saw (SAW)","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge is recalibrated (Lucas, 2026-11-03)" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (1):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"

Wrong-row changes (0):

- none

Rows changed with no label (6):

- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing; run at reduced speed until replacement bearing arrives (ordered from machine builder, ~2026-11-20)"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140-BAR-1.25 (4140 bar 1.25 in) for job 3260357","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire.","Status":"Open"}
- ux-at03: created Maintenance 6: {"Maintenance":6,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (7):

- graph_relate {"a":"i22","b":"i21","how":"loses money on every bearing job for","dependency":"none"} -> i22 and i21 are already related in this note
- graph_relate {"dependency":"a depends on b","how":"is to run at reduced speed until","b":"i50","a":"i49"} -> i49 and i50 are already related in this note
- graph_relate {"a":"C1","b":"Rack C","how":"is one half of split rack","dependency":"none"} -> both ends must be nodes: no instance \
- graph_relate {"a":"C2","b":"Rack C","how":"is one half of split rack","dependency":"none"} -> both ends must be nodes: no instance \
- graph_relate {"a":"Brightline titanium bar","b":"C1","how":"is stored in","dependency":"none"} -> both ends must be nodes: no instance \
- graph_relate {"a":"i65","b":"i66","dependency":"none","how":"is a pay rate that payroll applies, with the hours due to it by Monday noon"} -> give \
- graph_relate {"a":"Kayla","b":"Toyota forklift","dependency":"none","how":"wants certification on"} -> both ends must be nodes: no instance \

Caller calls refused (5):

- people_update_record {"keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5},"entity":"dbo_Employee","node":"i43"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i35"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Description":"4140-BAR-1.25 (4140 bar 1.25 in) for job 3260357","Status":"Open","Vendor":"METALSUP"},"entity":"dbo_Purchase_Order","node":"i51"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":"","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i35"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- trade_read_records {"entity":"dbo_Sales_Order","orderby":"Sales_Order desc","select":"Sales_Order,Customer,Status","first":1} -> Unexpected error occurred in ReadRecordsTool.

Graph rules broken (0):

- none

## hand-one-1 (round four)

Expected links to an existing node, (a), not linked (2):

- ux-ad15: mssql:dbo_Material:TI-BAR-1 (existing i58 "Brightline titanium bar"): not linked
- ux-am02: mssql:dbo_Job:3260455 (existing i72 "3260455"): not linked

Expected links to an existing node, (b), not linked (0):

- none

Expected links to an existing node, (c), not linked (0):

- none

The guard: every new-node call with a close node (14):

- marker-5: made (the guard would have held it) i11 "Hyd-Mech blade" [equipment:saw-blade]; close: i10 "Hyd-Mech" [work_center:saw]: not duplicate
- ux-v02: made (the guard would have held it) i30 "John Henry Foster" [vendor:johnh]; close: i26 "John F." [employee:fraj]: not duplicate
- ux-z04: made (the guard would have held it) i39 "new HILL set" [no row]; close: i35 "HILL" [vendor:hill]: not judged
- ux-aa05: made (the guard would have held it) i45 "beeper tagged out" [no row]; close: i44 "beeper" [no row]: not judged
- ux-ab02: made (the guard would have held it) i51 "CNC 2 warm-up problem" [maintenance:1]; close: i47 "CNC 2" [work_center:cnc 2]: not duplicate
- ux-ab06: made (the guard would have held it) i54 "two second-shift CNC operator openings" [no row]; close: i9 "Second shift" [no row]: not judged
- ux-ac13: made (the guard would have held it) i59 "Brightline" [customer:brightline]; close: i58 "Brightline titanium bar" [material:ti-bar-1]: not duplicate
- ux-ae15: made (the guard would have held it) i61 "new coolant" [no row]; close: i42 "coolant concentration" [maintenance:5]: not judged
- ux-af04: made (the guard would have held it) i62 "Exatron burr problem" [no row]; close: i17 "Exatron" [customer:exatron]: not judged
- ux-ai04: made (the guard would have held it) i64 "Brightline price hold" [no row]; close: i59 "Brightline" [customer:brightline]: not judged
- ux-aj09: made (the guard would have held it) i68 "forklift tire leak" [maintenance:7]; close: i43 "the forklift" [equipment:fl-toyota]: not duplicate
- ux-ak03: made (the guard would have held it) i70 "first floaters shipped" [no row]; close: i19 "floaters" [material:epp-d98-2-b]: not judged
- ux-al04: made (the guard would have held it) i71 "Brightline's PO" [sales_order:51036]; close: i58 "Brightline titanium bar" [material:ti-bar-1], i59 "Brightline" [customer:brightline], i64 "Brightline price hold" [no row]: not duplicate
- ux-am02: made (the guard would have held it) i73 "Brightline blanks" [material:bl-blank-100]; close: i59 "Brightline" [customer:brightline], i71 "Brightline's PO" [sales_order:51036]: not duplicate

Worker calls refused by code, by tool (2):

- graph_relate: 2
- graph_new_instance: 1

Notes where the worker ran out of turns (1):

- ux-y02: no answer within 6 turns

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (0):

- none

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (1):

- "Brightline" is under Vendor; its row customer:brightline wants Customer

Notes where the worker made no call (2):

- ux-aa11
- ux-ab11

Nodes by class: agent 2, commitment 4, event 6, resource 2, decision 1, action 1, Organization 1, Customer 8, Vendor 9, Employee 13, Job 5, Job Operation 0, Sales Order 2, Purchase Order 0, Maintenance Issue 4, Time Punch 0, Equipment 14, Material 8, Work Center 7.

The class tree hand-one-1 (round four) ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 2
    - Organization: 1
        - Customer: 8
        - Vendor: 9
    - Employee: 13
- commitment: 4
    - Job: 5
        - Job Operation: 0
    - Sales Order: 2
    - Purchase Order: 0
- event: 6
    - decision: 1
    - action: 1
    - Maintenance Issue: 4
    - Time Punch: 0
- resource: 2
    - Equipment: 14
    - Material: 8
    - Work Center: 7

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (0):

- none

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (70):

- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining"; "Skanduzz" depends on "Vrothaerk Machining" -> not judged
- marker-4: "Traernax Lindqvist" [starts on] "Second shift" -> not judged
- marker-4: "Grazzalt" [covers setups on] "Second shift" -> not judged
- marker-4: "Second shift" [runs] "CNC 3" -> not judged
- marker-4: "Second shift" [runs] "CNC 5" -> not judged
- marker-5: "Hyd-Mech blade" [is sent back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "3260356" [is a job of] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "3260356" [is backed up behind inspect on] "Inspect"; "3260356" depends on "Inspect" (through Job_Operation 5) -> agrees
- ux-note 14: "Exatron" [wants the next batch of, earlier] "EPP-D98-2-B"; "Exatron" depends on "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98-1-A" [waits on while down] "Inspect"; "EPP-D98-1-A" depends on "Inspect" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on while down] "Inspect"; "EPP-D98-2-B" depends on "Inspect" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-t06: "3260372" [is a job for] "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-t07: "Cohu" [has thin margins on its sockets, like] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON, not COHU-CA) -> contradicts
- ux-v02: "John Henry Foster" [quoted $1,840 a year for quarterly service on] "compressor" -> not judged
- ux-w05: "Lucas" [is on overtime Saturday to clear the backlog for] "Exatron"; "Exatron" depends on "Lucas" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a PO for] "Toro"; "PO 4471" depends on "Toro" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "PO 4471" [is being rushed ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE) -> contradicts
- ux-y02: "HILL" [invoiced the gage pins at the old price] "gage pins" -> not judged
- ux-z01: "3260357" [is still waiting on] "Inspect"; "3260357" depends on "Inspect" (through Job_Operation 8) -> agrees
- ux-z01: "3260357" [is a job for] "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-z04: "old pin gauge set" [is retired from] "Inspect" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "new HILL set" [is in use on] "Inspect" -> not judged
- ux-z04: "new HILL set" [is supplied by] "HILL" -> not judged
- ux-z04: "new HILL set" [replaces] "old pin gauge set" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" (Maintenance.Work_Center of 5 is CNC 1) -> agrees
- ux-aa05: "beeper" [is the beeper on] "Toyota forklift" -> not judged
- ux-aa05: "beeper tagged out" [is a tag-out on] "beeper" -> not judged
- ux-aa05: "beeper tagged out" [is a tag-out on the beeper of] "Toyota forklift" -> not judged
- ux-aa14: "shipping sign-off" [is covered by, the week of November 16,] "Brian"; "shipping sign-off" depends on "Brian" -> not judged
- ux-aa14: "shipping sign-off" [is the sign-off duty left open while out that week for] "Marisol Vega" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "Diep" [heard grinding from] "CNC 2 warm-up problem" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [is to be fixed with] "replacement bearing"; "CNC 2 warm-up problem" depends on "replacement bearing" -> not judged
- ux-ab05: "Exatron" [placed the repeat order for] "3260357" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab06: "two second-shift CNC operator openings" [are openings to cover the gap that left idle] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings" -> not judged
- ux-ab06: "Diep" [will train the first hire from] "two second-shift CNC operator openings" -> not judged
- ux-ac13: "Rack C" [is split into] "C1" -> not judged
- ux-ac13: "Rack C" [is split into] "C2" -> not judged
- ux-ac13: "Brightline titanium bar" [is stored in] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas Reyes" [is cleared by, to run setups on his own from next Monday,] "Diep"; "Tomas Reyes" depends on "Diep" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-af04: "Exatron burr problem" [is a burr problem on parts for] "Exatron" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron"; "3260410" depends on "Exatron" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "3260410" [is a job of] "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "Brightline price hold" [is a price hold agreed by] "Brightline" -> not judged
- ux-ai04: "Brightline price hold" [is conditional on] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March" -> not judged
- ux-aj02: "Exatron" [moved the due date for] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-aj09: "forklift tire leak" [is a slow leak in] "front left tire" -> not judged
- ux-aj09: "front left tire" [is the front left tire of] "Toyota forklift" -> not judged
- ux-aj10: "Tomas Reyes" [passed] "90-day review" -> not judged
- ux-ak03: "first floaters shipped" [shipped the first 250 of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [is a shipment to] "Exatron"; "Exatron" depends on "first floaters shipped" -> not judged
- ux-al04: "Brightline's PO" [is a PO for] "Brightline"; "Brightline's PO" depends on "Brightline" (Sales_Order.Customer of 51036 is BRIGHTLINE) -> agrees
- ux-al04: "Brightline's PO" [came in for] "3260455"; "3260455" depends on "Brightline's PO" (Job.Sales_Order of 3260455 is 51036) -> agrees
- ux-al04: "Brightline's PO" [is priced per] "Brightline price hold" -> not judged
- ux-al04: "3260455" [is a job for] "Brightline"; "3260455" depends on "Brightline" (Job.Customer of 3260455 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp worker supplied by] "Staffmark"; "Andre" depends on "Staffmark" -> not judged
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "back strain from lifting a bundle" [is the back strain suffered by] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is off the saw this week, reassigned to the deburr bench] "Hyd-Mech" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is on the deburr bench this week] "deburr bench" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "EPP-D98-2-B" [is priced for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-an15: "Kayla" [wants to get certified on] "Toyota forklift"; "Kayla" depends on "Toyota forklift" -> not judged
- ux-aq01: "Diep" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq10: "layoff plan" [is a layoff plan conditional on the volume of] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-as08: "The holiday schedule" [is posted next to] "the time clock" -> not judged
- ux-au13: "the new mats" [are helping at] "CNC 3" -> not judged

Phrases used (59):

- is a job for (5)
- runs (2)
- is a job of (2)
- waits on while down (2)
- is a po for (2)
- is a problem on (2)
- is split into (2)
- is quoted cheaper than (2)
- is in early talks to buy (1)
- starts on (1)
- covers setups on (1)
- is sent back to for resharpening (1)
- is backed up behind inspect on (1)
- wants the next batch of, earlier (1)
- is checking material for (1)
- has thin margins on its sockets, like (1)
- quoted $1,840 a year for quarterly service on (1)
- is on overtime saturday to clear the backlog for (1)
- is being rushed ahead of (1)
- invoiced the gage pins at the old price (1)
- is still waiting on (1)
- is retired from (1)
- is in use on (1)
- is supplied by (1)
- replaces (1)
- is the beeper on (1)
- is a tag-out on (1)
- is a tag-out on the beeper of (1)
- is covered by, the week of november 16, (1)
- is the sign-off duty left open while out that week for (1)
- heard grinding from (1)
- is to be fixed with (1)
- placed the repeat order for (1)
- are openings to cover the gap that left idle (1)
- will train the first hire from (1)
- is stored in (1)
- finished his first week on (1)
- is cleared by, to run setups on his own from next monday, (1)
- is a burr problem on parts for (1)
- is a price hold agreed by (1)
- is conditional on (1)
- moved the due date for (1)
- is a slow leak in (1)
- is the front left tire of (1)
- passed (1)
- shipped the first 250 of (1)
- is a shipment to (1)
- came in for (1)
- is priced per (1)
- is a temp worker supplied by (1)
- is the back strain suffered by (1)
- is off the saw this week, reassigned to the deburr bench (1)
- is on the deburr bench this week (1)
- is priced for (1)
- wants to get certified on (1)
- is running (1)
- is a layoff plan conditional on the volume of (1)
- is posted next to (1)
- are helping at (1)

Dependencies (22):

- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining"; "Skanduzz" depends on "Vrothaerk Machining"
- marker-5: "Hyd-Mech blade" [is sent back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-note 13: "3260356" [is backed up behind inspect on] "Inspect"; "3260356" depends on "Inspect"
- ux-note 14: "Exatron" [wants the next batch of, earlier] "EPP-D98-2-B"; "Exatron" depends on "EPP-D98-2-B"
- ux-m01: "EPP-D98-1-A" [waits on while down] "Inspect"; "EPP-D98-1-A" depends on "Inspect"
- ux-m01: "EPP-D98-2-B" [waits on while down] "Inspect"; "EPP-D98-2-B" depends on "Inspect"
- ux-w05: "Lucas" [is on overtime Saturday to clear the backlog for] "Exatron"; "Exatron" depends on "Lucas"
- ux-w11: "PO 4471" [is a PO for] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "3260357" [is still waiting on] "Inspect"; "3260357" depends on "Inspect"
- ux-aa14: "shipping sign-off" [is covered by, the week of November 16,] "Brian"; "shipping sign-off" depends on "Brian"
- ux-ab02: "CNC 2 warm-up problem" [is to be fixed with] "replacement bearing"; "CNC 2 warm-up problem" depends on "replacement bearing"
- ux-ab06: "two second-shift CNC operator openings" [are openings to cover the gap that left idle] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings"
- ux-ad03: "Tomas Reyes" [is cleared by, to run setups on his own from next Monday,] "Diep"; "Tomas Reyes" depends on "Diep"
- ux-ag03: "3260410" [is a job for] "Exatron"; "3260410" depends on "Exatron"
- ux-ai04: "Brightline price hold" [is conditional on] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March"
- ux-ak03: "first floaters shipped" [is a shipment to] "Exatron"; "Exatron" depends on "first floaters shipped"
- ux-al04: "Brightline's PO" [is a PO for] "Brightline"; "Brightline's PO" depends on "Brightline"
- ux-al04: "Brightline's PO" [came in for] "3260455"; "3260455" depends on "Brightline's PO"
- ux-al04: "3260455" [is a job for] "Brightline"; "3260455" depends on "Brightline"
- ux-am06: "Andre" [is a temp worker supplied by] "Staffmark"; "Andre" depends on "Staffmark"
- ux-an15: "Kayla" [wants to get certified on] "Toyota forklift"; "Kayla" depends on "Toyota forklift"
- ux-aq10: "layoff plan" [is a layoff plan conditional on the volume of] "Exatron"; "layoff plan" depends on "Exatron"

Relationships that contradict the source (2):

- ux-t07: "Cohu" [has thin margins on its sockets, like] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON, not COHU-CA)
- ux-w11: "PO 4471" [is being rushed ahead of] "BSE" (Sales_Order.Customer of 51007 is TORO, not BSE)

Relationships the source cannot hold (3):

- ux-m01: "EPP-D98-1-A" [waits on while down] "Inspect"; "EPP-D98-1-A" depends on "Inspect" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on while down] "Inspect"; "EPP-D98-2-B" depends on "Inspect" (no column and no table joins material and work_center)
- ux-w05: "Lucas" [is on overtime Saturday to clear the backlog for] "Exatron"; "Exatron" depends on "Lucas" (no column and no table joins employee and customer)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (6):

- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [is cleared by, to run setups on his own from next Monday,] "Diep"; "Tomas Reyes" depends on "Diep" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is off the saw this week, reassigned to the deburr bench] "Hyd-Mech" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is on the deburr bench this week] "deburr bench" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (13):

- ux-v02: "John Henry Foster" [quoted $1,840 a year for quarterly service on] "compressor"
- ux-aa05: "beeper" [is the beeper on] "Toyota forklift"
- ux-aa05: "beeper tagged out" [is a tag-out on] "beeper"
- ux-ab02: "CNC 2 warm-up problem" [is to be fixed with] "replacement bearing"; "CNC 2 warm-up problem" depends on "replacement bearing"
- ux-ac13: "Rack C" [is split into] "C1"
- ux-ac13: "Rack C" [is split into] "C2"
- ux-ac13: "Brightline titanium bar" [is stored in] "C1"
- ux-af04: "Exatron burr problem" [is a burr problem on parts for] "Exatron"
- ux-ai04: "Brightline price hold" [is a price hold agreed by] "Brightline"
- ux-ai04: "Brightline price hold" [is conditional on] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March"
- ux-al04: "Brightline's PO" [is priced per] "Brightline price hold"
- ux-as08: "The holiday schedule" [is posted next to] "the time clock"
- ux-au13: "the new mats" [are helping at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (15):

- marker-5: created dbo_Maintenance 3, filed on "Hyd-Mech" (Work Center): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "Inspect" (Work Center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): the node's own row
- ux-z04: created dbo_Maintenance 4, filed on "old pin gauge set" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration" (Maintenance Issue): the node's own row
- ux-aa05: created dbo_Maintenance 6, filed on "beeper tagged out" (Maintenance Issue): no node stands for that row
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (Maintenance Issue): no node stands for that row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Work Center): the node's own row
- ux-ab05: created dbo_Sales_Order 51041, filed on "3260357" (Job): no node stands for that row [ANOTHER CLASS]
- ux-ag03: created dbo_Sales_Order 51042, filed on "3260410" (Job): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260357, filed on "EPP-D98-2-B" (Material): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (Maintenance Issue): the node's own row
- ux-aq07: created dbo_Purchase_Order 4, filed on "Hyd-Mech" (Work Center): no node stands for that row [ANOTHER CLASS]
- ux-at03: created dbo_Maintenance 8, filed on "break room coffee maker" (Equipment): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (2):

- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-ab05: mssql:dbo_Material:4140-BAR-1.25 is named by "4140 bar" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (1):

- ux-y02: mssql:dbo_Purchase_Order:1 may be meant by "gage pins", which names 2 rows

Expected links missing altogether (8):

- ux-w11: mssql:dbo_Job:4471
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad15: mssql:dbo_Material:TI-BAR-1
- ux-ad15: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (6):

- ux-note 13: "Exatron" is tied to employee:exatron, not one of employee:alexr
- ux-m01: "Exatron" is tied to employee:exatron, not one of employee:lucasp
- ux-w05: "Exatron" is tied to employee:exatron, not one of employee:lucasp
- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-z01: "Inspect" is tied to work_center:inspect-2, not one of work_center:final insp
- ux-am15: "Hyd-Mech" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (16):

- "Trirniox" (resource): Trirniox
- "break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "compressor" (Equipment): compressor
- "thanksgiving closure" (event): the note's own event
- "beeper" (Equipment): the forklift's backup beeper
- "replacement bearing" (Material): the spindle bearing
- "Rack C" (Equipment): rack C
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "new coolant" (Material): the new coolant
- "Exatron burr problem" (event): the Exatron burr problem
- "Brightline price hold" (commitment): the note's own subject
- "the time clock" (Equipment): time clock
- "break room coffee maker" (Equipment): coffee maker
- "the new mats" (Equipment): the new mats

Unlabelled nodes (13):

- "Skanduzz" (agent, from marker-1)
- "Second shift" (event, from marker-4)
- "beeper tagged out" (Maintenance Issue, from ux-aa05)
- "shipping sign-off" (commitment, from ux-aa14)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "deliver the blanks by March" (commitment, from ux-ai04)
- "payroll" (agent, from ux-ai06)
- "front left tire" (Equipment, from ux-aj09)
- "90-day review" (event, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "back strain from lifting a bundle" (event, from ux-am12)
- "layoff plan" (decision, from ux-aq10)
- "The holiday schedule" (resource, from ux-as08)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Organization; no relationship to an oracle)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people; not-found note)
- "Grazzalt" (Employee; likely people; not-found note)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "new HILL set" (Equipment; likely production; not-found note)
- "Andre" (Employee; likely people; not-found note)
- "Kayla" (Employee; likely people; not-found note)
- "Corvane Medical" (Customer; likely trade; not-found note)

Two nodes for one row (0):

- none

Resolved keys that are no row (2):

- "Exatron" tied to customer:exatron (by a read signal), employee:exatron (by a read signal)
- "EPP-D98-2-B" tied to material:epp-d98-2-b (by a read signal), time_punch:epp-d98-2-b (by a read signal)

Key and name disagree (0):

- none

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (0):

- none

Nodes that have a row and sit under another class (1):

- "Brightline" is an instance of Vendor; its row customer:brightline is of Customer

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (21):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by score (people 0.03, trade 0.94, production 0.05); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by score (production 0.03, trade 0.03, people 0.94); valid without a row
- marker-4 "Grazzalt" (Employee): related people by score (production 0.03, trade 0.02, people 0.93); valid without a row
- marker-5 "Breskund" (Vendor): related trade by score (production 0.15, trade 0.84, people 0.09); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by score (people 0.03, production 0.31, trade 0.94); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 1, trade 0); valid without a row
- ux-t01 "break room fridge" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-v02 "compressor" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-z04 "new HILL set" (Equipment): related production by class evidence (production 1, people 0, trade 0); valid without a row
- ux-aa05 "beeper" (Equipment): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-ab02 "replacement bearing" (Material): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-ac13 "Rack C" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ac13 "C1" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ac13 "C2" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ae15 "new coolant" (Material): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by score (trade 0.96, people 0.33, production 0.22); valid without a row
- ux-as08 "the time clock" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-at03 "break room coffee maker" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-au13 "the new mats" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted

Stored views that do not return exactly their row (10):

- "Inspect" production dbo_Work_Center INSPECT-2: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "select": "Work_Center,Description"}
- "Exatron" trade dbo_Customer EXATRON: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Exatron" people dbo_Employee EXATRON: returns 5 rows, none with the key; people_read_records {"entity": "dbo_Employee", "first": 5}
- "EPP-D98-2-B" people dbo_Time_Punch EPP-D98-2-B: returns 5 rows, none with the key; people_read_records {"entity": "dbo_Time_Punch", "first": 5}
- "John Henry Foster" trade dbo_Vendor JOHNH: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "Toro" trade dbo_Customer TORO: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Montana" trade dbo_Customer MONTANA: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "old pin gauge set" production dbo_Equipment GAGE-PIN-OLD: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment"}
- "Toyota forklift" production dbo_Equipment FL-TOYOTA: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "select": "Equipment,Description,Work_Center"}
- "forklift tire leak" production dbo_Maintenance 7: returns 2 rows, the keyed row among them; production_read_records {"entity": "dbo_Maintenance", "filter": "Equipment eq 'FL-TOYOTA'", "select": "Maintenance,Equipment,Opened,Descript

Stored views by class (9):

- Work Center: 8 views, 3 forms
- Equipment: 4 views, 3 forms
- Employee: 12 views, 11 forms
- Job: 5 views, 4 forms
- Customer: 10 views, 7 forms
- Material: 7 views, 4 forms
- Vendor: 8 views, 5 forms
- Sales Order: 2 views, 2 forms
- Maintenance Issue: 2 views, 2 forms

Receipts, one by one (17):

- marker-5: created dbo_Maintenance 3, named i10: filed on i10 "Hyd-Mech" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i15: filed on i15 "Inspect" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i27: filed on i27 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i16: filed on i16 "3260356" (the row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i38: filed on i38 "old pin gauge set" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i42: filed on i42 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i45: filed on i45 "beeper tagged out" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i51: filed on i51 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i47: filed on i47 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i37: filed on i37 "3260357" (not a row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, no node named: filed by key on i37 "3260357"
- ux-ab05: created dbo_Purchase_Order 3, no node named: unattached
- ux-ag03: created dbo_Sales_Order 51042, named i63: filed on i63 "3260410" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i19: filed on i19 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i68: filed on i68 "forklift tire leak" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i10: filed on i10 "Hyd-Mech" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i86: filed on i86 "break room coffee maker" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (1):

- ux-ab05: "Exatron" (Customer) had trade:dbo_Customer:EXATRON; the read offered trade:dbo_Vendor:EXATRON

Receipts unattached at the end (1):

- created trade dbo_Purchase_Order 3 {"Amount":0,"Description":"4140-BAR-1.25 bar stock for Exatron repeat order job 3260357, buy before Dec 1 price increase

New nodes with a likely relationship the caller never came back for (2):

- "4140 bar" (Material, from ux-ab05; has a row)
- "the time clock" (Equipment, from ux-as08; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up; rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup beeper not working - forklift backed up without beeper (near miss at dock, nobody hurt). Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing; grinding at low RPM. Replacement bearing ordered from machine builder, about 10 days out (~2026-11-20). Run CNC 2 at reduced speed until then." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge recalibration" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-ab05: updated Job 3260357: Sales_Order 51012 -> 51041, Promised_Date "2026-12-04" -> "2026-12-15"
- ux-aj02: updated Job 3260357: Promised_Date "2026-12-15" -> "2026-12-12"

Wrong-row changes (0):

- none

Rows changed with no label (8):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":null,"Work_Center":"SAW","Opened":"2026-11-01","Description":"Swapped band saw blade on Hyd-Mech saw; old blade sent back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":"INSPECT-2","Opened":"2026-11-08","Description":"Old pin gauge set retired from INSPECT-2; replaced by new HILL pin gauge set in use from 2026-11-08","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing - run at reduced speed until replacement bearing arrives (~2026-11-20)"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"EXATRON REPEAT ORDER","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140-BAR-1.25 bar stock for Exatron repeat order job 3260357, buy before Dec 1 price increase","Order_Date":"2026-11-10","Status":"Open","Amount":0}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (3):

- graph_relate {"a":"bar stock","b":"i4","dependency":"a depends on b","how":"is supplied by"} -> both ends must be nodes: no instance \
- graph_new_instance {"classes":["Vendor"],"name":"HILL"} -> i35 under Vendor already has the name \
- graph_relate {"a":"beeper","b":"Toyota forklift","dependency":"none","how":"is the beeper on"} -> both ends must be nodes: no instance \

Caller calls refused (13):

- trade_create_record {"data":{"Name":"Kvouskirk Metals","Supplies":"bar stock","Vendor":"KVOUSKIR"},"entity":"dbo_Vendor","node":"i4"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- people_update_record {"entity":"dbo_Employee","keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5},"node":"i46"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":"EXATRON REPEAT ORDER FOR JOB 3260357, 1200 PIECES","Order_Date":"2026-11-10","Status":"Open"},"entity":"dbo_Sales_Order","nod -> Request validation failed: Invalid request body. Missing field in body: Sales_Order.
- graph_read_worked {"key":"EXATRON","node":"i17","read":"r71"} -> i17 is already tied to trade:dbo_Customer:EXATRON; a node stands for one row of an oracle
- trade_create_record {"data":{"Customer":"EXATRON","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i63"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":"","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i63"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_create_record {"data":{"Description":"Slow leak in front left tire","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i68"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_read_records {"filter":"Time_Punch eq 'EPP-D98-2-B'","entity":"dbo_Time_Punch"} -> A binary operator with incompatible types was detected. Found operand types \u0027Edm.Int32\u0027 and \u0027Edm.String\u0027 for operator ki
- graph_not_found {"node":"i19","oracle":"people"} -> i19 is tied to people:dbo_Time_Punch:EPP-D98-2-B: it was found
- graph_not_found {"node":"i17","oracle":"people"} -> i17 is tied to people:dbo_Employee:EXATRON: it was found
- trade_read_records {"entity":"dbo_Customer","filter":"Customer eq 'EXATRON'","first":3,"after":"W3siRW50aXR5TmFtZSI6ImRib19TYWxlc19PcmRlciIsIkZpZWxkTmFtZSI6IlNhbGVzX09yZGVyIiwiRmllbGRWYWx1Z -> Pagination token is not well formed because Sales_Order is not valid.
- graph_not_found {"node":"i17","oracle":"people"} -> i17 is tied to people:dbo_Employee:EXATRON: it was found
- trade_create_record {"data":{"Description":"Three saw blades for Hyd-Mech","Order_Date":"2026-11-23","Status":"Open"},"entity":"dbo_Purchase_Order","node":"i10"} -> Request validation failed: Invalid request body. Missing field in body: Vendor.

Graph rules broken (0):

- none

## hand-one-2 (round four)

Expected links to an existing node, (a), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i65 "job 3260455"): not linked

Expected links to an existing node, (b), not linked (0):

- none

Expected links to an existing node, (c), not linked (0):

- none

The guard: every new-node call with a close node (11):

- ux-v02: made (the guard would have held it) i29 "John Henry Foster" [vendor:johnh]; close: i24 "John F." [employee:fraj]: not duplicate
- ux-z04: made (the guard would have held it) i37 "the new HILL set" [no row]; close: i34 "HILL" [vendor:hill]: not judged
- ux-ae15: made (the guard would have held it) i57 "the new coolant" [no row]; close: i40 "coolant concentration" [maintenance:4]: not judged
- ux-af04: made (the guard would have held it) i58 "the Exatron burr problem" [no row]; close: i13 "Exatron" [customer:exatron]: not judged
- ux-ai04: made (the guard would have held it) i60 "Brightline" [customer:brightline]; close: i54 "the Brightline titanium bar" [material:ti-bar-1]: not duplicate
- ux-ai04: made (the guard would have held it) i61 "brightline price hold" [no row]; close: i60 "Brightline" [customer:brightline]: not judged
- ux-aj09: made (the guard would have held it) i64 "forklift tire leak" [no row]; close: i41 "the forklift" [equipment:fl-toyota]: not judged
- ux-am02: made (the guard would have held it) i66 "Brightline blanks" [material:bl-blank-100]; close: i60 "Brightline" [customer:brightline]: not duplicate
- ux-am12: made (the guard would have held it) i72 "tomas injury" [no row]; close: i55 "Tomas" [employee:reyt]: not judged
- ux-an02: made (the guard would have held it) i75 "exatron price increase" [no row]; close: i13 "Exatron" [customer:exatron]: not judged
- ux-aq07: made (the guard would have held it) i77 "three saw blades" [no row]; close: i74 "the saw" [work_center:saw]: not judged

Worker calls refused by code, by tool (1):

- graph_relate: 4

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (0):

- none

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (0):

- none

Notes where the worker made no call (1):

- ux-aa11

Nodes by class: agent 1, commitment 4, event 4, resource 2, decision 3, action 0, Organization 1, Customer 9, Vendor 8, Employee 13, Job 5, Job Operation 0, Sales Order 1, Purchase Order 2, Maintenance Issue 3, Time Punch 0, Equipment 14, Material 7, Work Center 7.

The class tree hand-one-2 (round four) ended with (hand arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - Organization: 1
        - Customer: 9
        - Vendor: 8
    - Employee: 13
- commitment: 4
    - Job: 5
        - Job Operation: 0
    - Sales Order: 1
    - Purchase Order: 2
- event: 4
    - decision: 3
    - action: 0
    - Maintenance Issue: 3
    - Time Punch: 0
- resource: 2
    - Equipment: 14
    - Material: 7
    - Work Center: 7

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (0):

- none

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (61):

- marker-2: "Trirniox" [sets] "the year-end bonus pool"; "the year-end bonus pool" depends on "Trirniox" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-5: "the Hyd-Mech blade" [goes back to for resharpening] "Breskund" -> not judged
- ux-note 13: "job 3260356" [is a job for] "Exatron" (Job.Customer of 3260356 is EXATRON) -> agrees
- ux-note 13: "job 3260356" [is a job for part] "EPP-D98-1-A" (Job.Part_Number of 3260356 is EPP-D98-1-A) -> agrees
- ux-note 13: "job 3260356" [is backed up at, so the job may slip past] "the inspect-"; "job 3260356" depends on "the inspect-" (through Job_Operation 5) -> agrees
- ux-note 14: "Exatron" [wants the next batch of earlier] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "EPP-D98-2-B" [is a part whose material Darrin S. is checking] "Darrin S."; "EPP-D98-2-B" depends on "Darrin S." -> not judged
- ux-m01: "EPP-D98-1-A" [waits on while down for gauge recalibration] "the inspect-"; "EPP-D98-1-A" depends on "the inspect-" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on while down for gauge recalibration] "the inspect-"; "EPP-D98-2-B" depends on "the inspect-" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m03: "Karl" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t03: "John F." [is the one to ask about] "the assembly fixtures" -> not judged
- ux-t06: "Job 3260372" [is a job for] "BSE"; "Job 3260372" depends on "BSE" (Job.Customer of 3260372 is BSE) -> agrees
- ux-v02: "John Henry Foster" [quoted $1,840 a year for quarterly compressor service on] "ux-z03" -> not judged
- ux-w05: "Lucas" [is on overtime Saturday to clear the backlog for] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro" (Sales_Order.Customer of 51007 is TORO) -> agrees
- ux-w11: "PO 4471" [is being rushed ahead of] "Job 3260372" (Job.Sales_Order of 3260372 is 51019, not 51007) -> contradicts
- ux-y02: "HILL" [invoiced the gage pins at the old price] "the gage pins" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is still waiting on] "the inspect-"; "3260357" depends on "the inspect-" (through Job_Operation 8) -> agrees
- ux-z01: "3260357" [is a job for] "Exatron"; "3260357" depends on "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-z04: "the new HILL set" [is in use on] "the inspect-" -> not judged
- ux-z04: "the new HILL set" [is a set from] "HILL" -> not judged
- ux-z04: "the new HILL set" [replaces the retired] "the gage pins" -> not judged
- ux-aa03: "coolant concentration" [is a maintenance issue on] "CNC 1" (Maintenance.Work_Center of 4 is CNC 1) -> agrees
- ux-aa05: "the beeper" [is the broken backup beeper on] "the Toyota forklift" -> not judged
- ux-aa14: "Brian" [covers for] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2" [is a maintenance issue on] "the worn spindle bearing" (Maintenance.Work_Center of 1 is CNC 2) -> agrees
- ux-ab02: "the replacement spindle bearing" [will fix] "the worn spindle bearing" -> not judged
- ux-ab02: "Diep" [heard the grinding of] "the worn spindle bearing" (no column and no table joins employee and maintenance) -> the source cannot hold it
- ux-ab05: "3260357" [is a repeat order placed by] "Exatron"; "3260357" depends on "Exatron" (Job.Customer of 3260357 is EXATRON) -> agrees
- ux-ab06: "two second-shift CNC operator openings" [are openings to cover the idle gap on] "CNC 3" -> not judged
- ux-ab06: "Diep" [will train the first new hire from] "two second-shift CNC operator openings" -> not judged
- ux-ac13: "C1" [is one of the two racks Rack C was split into] "Rack C" -> not judged
- ux-ac13: "C2" [is one of the two racks Rack C was split into] "Rack C" -> not judged
- ux-ac13: "the Brightline titanium bar" [is stored in rack] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Diep" [says he can run setups on his own from next Monday] "Tomas Reyes" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "C2" [holds] "the Brightline titanium bar" -> not judged
- ux-ad15: "C1" [holds] "the aluminum" -> not judged
- ux-ag03: "job 3260410" [is a job for] "Exatron"; "job 3260410" depends on "Exatron" (Job.Customer of 3260410 is EXATRON) -> agrees
- ux-ag03: "job 3260410" [is a job for part] "EPP-D98-2-B" (Job.Part_Number of 3260410 is EPP-D98-2-B) -> agrees
- ux-ai04: "brightline price hold" [is a price hold Brightline agreed to] "Brightline" -> not judged
- ux-aj02: "Exatron" [moved the due date of] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-aj09: "forklift tire leak" [is a slow leak in] "the front left tire" -> not judged
- ux-aj09: "the front left tire" [is the front left tire on] "the Toyota forklift" -> not judged
- ux-ak03: "EPP-D98-2-B" [are floaters for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-al04: "job 3260455" [is a job for] "Brightline"; "job 3260455" depends on "Brightline" (Job.Customer of 3260455 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp from] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is an injury to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is on this week] "the deburr bench" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is on this week instead of] "the saw" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [raises the price charged to] "Exatron" -> not judged
- ux-an15: "Kayla" [wants to get her forklift certification to operate] "the Toyota forklift" -> not judged
- ux-aq01: "Diep" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [is an order for] "the saw" -> not judged
- ux-as08: "the holiday schedule" [is posted next to] "the time clock" -> not judged
- ux-au04: "Kayla" [accepted] "the permanent job" -> not judged

Phrases used (49):

- is a job for (5)
- covers setups on (2)
- is a job for part (2)
- waits on while down for gauge recalibration (2)
- is an order for (2)
- is a maintenance issue on (2)
- is one of the two racks rack c was split into (2)
- holds (2)
- quoted coolant cheaper than (2)
- sets (1)
- goes back to for resharpening (1)
- is backed up at, so the job may slip past (1)
- wants the next batch of earlier (1)
- is a part whose material darrin s. is checking (1)
- thinks the shop loses money on every bearing job for (1)
- is the one to ask about (1)
- quoted $1,840 a year for quarterly compressor service on (1)
- is on overtime saturday to clear the backlog for (1)
- is being rushed ahead of (1)
- invoiced the gage pins at the old price (1)
- is still waiting on (1)
- is in use on (1)
- is a set from (1)
- replaces the retired (1)
- is the broken backup beeper on (1)
- covers for (1)
- will fix (1)
- heard the grinding of (1)
- is a repeat order placed by (1)
- are openings to cover the idle gap on (1)
- will train the first new hire from (1)
- is stored in rack (1)
- finished his first week on (1)
- says he can run setups on his own from next monday (1)
- is a price hold brightline agreed to (1)
- moved the due date of (1)
- is a slow leak in (1)
- is the front left tire on (1)
- are floaters for (1)
- is a temp from (1)
- is an injury to (1)
- is on this week (1)
- is on this week instead of (1)
- raises the price of (1)
- raises the price charged to (1)
- wants to get her forklift certification to operate (1)
- is running (1)
- is posted next to (1)
- accepted (1)

Dependencies (14):

- marker-2: "Trirniox" [sets] "the year-end bonus pool"; "the year-end bonus pool" depends on "Trirniox"
- ux-note 13: "job 3260356" [is backed up at, so the job may slip past] "the inspect-"; "job 3260356" depends on "the inspect-"
- ux-note 14: "Exatron" [wants the next batch of earlier] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "Exatron"
- ux-note 14: "EPP-D98-2-B" [is a part whose material Darrin S. is checking] "Darrin S."; "EPP-D98-2-B" depends on "Darrin S."
- ux-m01: "EPP-D98-1-A" [waits on while down for gauge recalibration] "the inspect-"; "EPP-D98-1-A" depends on "the inspect-"
- ux-m01: "EPP-D98-2-B" [waits on while down for gauge recalibration] "the inspect-"; "EPP-D98-2-B" depends on "the inspect-"
- ux-t06: "Job 3260372" [is a job for] "BSE"; "Job 3260372" depends on "BSE"
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "3260357" [is still waiting on] "the inspect-"; "3260357" depends on "the inspect-"
- ux-z01: "3260357" [is a job for] "Exatron"; "3260357" depends on "Exatron"
- ux-ab05: "3260357" [is a repeat order placed by] "Exatron"; "3260357" depends on "Exatron"
- ux-ag03: "job 3260410" [is a job for] "Exatron"; "job 3260410" depends on "Exatron"
- ux-aj02: "Exatron" [moved the due date of] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "Exatron"
- ux-al04: "job 3260455" [is a job for] "Brightline"; "job 3260455" depends on "Brightline"

Relationships that contradict the source (1):

- ux-w11: "PO 4471" [is being rushed ahead of] "Job 3260372" (Job.Sales_Order of 3260372 is 51019, not 51007)

Relationships the source cannot hold (6):

- ux-m01: "EPP-D98-1-A" [waits on while down for gauge recalibration] "the inspect-"; "EPP-D98-1-A" depends on "the inspect-" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on while down for gauge recalibration] "the inspect-"; "EPP-D98-2-B" depends on "the inspect-" (no column and no table joins material and work_center)
- ux-m03: "Karl" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)
- ux-w05: "Lucas" [is on overtime Saturday to clear the backlog for] "Exatron" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced the gage pins at the old price] "the gage pins" (no column and no table joins vendor and equipment)
- ux-ab02: "Diep" [heard the grinding of] "the worn spindle bearing" (no column and no table joins employee and maintenance)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (7):

- ux-aa14: "Brian" [covers for] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Diep" [says he can run setups on his own from next Monday] "Tomas Reyes" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on this week] "the deburr bench" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is on this week instead of] "the saw" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (11):

- marker-2: "Trirniox" [sets] "the year-end bonus pool"; "the year-end bonus pool" depends on "Trirniox"
- ux-v02: "John Henry Foster" [quoted $1,840 a year for quarterly compressor service on] "ux-z03"
- ux-ac13: "C1" [is one of the two racks Rack C was split into] "Rack C"
- ux-ac13: "C2" [is one of the two racks Rack C was split into] "Rack C"
- ux-ac13: "the Brightline titanium bar" [is stored in rack] "C1"
- ux-ad15: "C2" [holds] "the Brightline titanium bar"
- ux-ad15: "C1" [holds] "the aluminum"
- ux-ai04: "brightline price hold" [is a price hold Brightline agreed to] "Brightline"
- ux-aj09: "forklift tire leak" [is a slow leak in] "the front left tire"
- ux-am12: "tomas injury" [is an injury to] "Tomas Reyes"
- ux-as08: "the holiday schedule" [is posted next to] "the time clock"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (14):

- marker-5: created dbo_Maintenance 3, filed on "the Hyd-Mech blade" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "the inspect-" (Work Center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "Job 3260372" (Job): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "job 3260356" (Job): the node's own row
- ux-aa03: created dbo_Maintenance 4, filed on "coolant concentration" (Maintenance Issue): the node's own row
- ux-aa05: created dbo_Maintenance 5, filed on "the beeper" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "the worn spindle bearing" (Maintenance Issue): the node's own row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Work Center): the node's own row
- ux-ab05: created dbo_Purchase_Order 3, filed on "the 4140 bar" (Material): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 51041, filed on "3260357" (Job): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260357, filed on "EPP-D98-2-B" (Material): the row's node is "3260357", not related to it [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "EPP-D98-2-B" (Material): the row's node is "job 3260410", related to it [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 6, filed on "forklift tire leak" (Maintenance Issue): no node stands for that row
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (Purchase Order): no node stands for that row

Expected links with the right oracle relationship and no resolved key (0):

- none

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (7):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "the saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (14):

- "Trirniox" (decision): Trirniox
- "the break room fridge" (Equipment): break room fridge
- "ux-z03" (commitment): ux-z03 (a note's code)
- "thanksgiving closure" (event): the note's own event
- "Rack C" (Equipment): rack C
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "the new coolant" (Material): the new coolant
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Maintenance Issue): the note's own event
- "tomas injury" (event): the note's own event
- "the time clock" (Equipment): time clock
- "the break room coffee maker" (Equipment): coffee maker
- "the new mats" (Equipment): the new mats

Unlabelled nodes (14):

- "the year-end bonus pool" (resource, from marker-2)
- "the holiday party" (event, from ux-t02)
- "the assembly fixtures" (Equipment, from ux-t03)
- "the beeper" (Equipment, from ux-aa05)
- "the replacement spindle bearing" (Purchase Order, from ux-ab02)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "the Exatron burr problem" (event, from ux-af04)
- "payroll" (agent, from ux-ai06)
- "the front left tire" (Equipment, from ux-aj09)
- "exatron price increase" (decision, from ux-an02)
- "three saw blades" (Purchase Order, from ux-aq07)
- "the holiday schedule" (resource, from ux-as08)
- "the permanent job" (commitment, from ux-au04)
- "owner retiring" (decision, from ux-av06)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Organization; no relationship to an oracle)
- "Kvouskirk Metals" (Vendor; likely trade; not-found note)
- "Traernax Lindqvist" (Employee; likely people; not-found note)
- "Grazzalt" (Employee; likely people; not-found note)
- "Breskund" (Vendor; likely trade; not-found note)
- "Glioxiomb Instruments" (Customer; likely trade; not-found note)
- "Darrin S." (Employee; likely people; not-found note)
- "the new HILL set" (Equipment; likely production; not-found note)
- "Andre" (Employee; likely people; not-found note)
- "Kayla" (Employee; likely people; not-found note)
- "Corvane Medical" (Customer; likely trade; not-found note)

Two nodes for one row (0):

- none

Resolved keys that are no row (0):

- none

Key and name disagree (0):

- none

Key shares no word with the name (0):

- none

Deepest-class violations rejected (0):

- none

Nodes that have a row and sit at a class above its own (0):

- none

Nodes that have a row and sit under another class (0):

- none

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (19):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by score (people 0.03, production 0.06, trade 0.93); valid without a row
- marker-4 "Traernax Lindqvist" (Employee): related people by score (production 0.03, people 0.95, trade 0.03); valid without a row
- marker-4 "Grazzalt" (Employee): related people by score (production 0.04, trade 0.03, people 0.93); valid without a row
- marker-5 "Breskund" (Vendor): related trade by score (production 0.12, people 0.07, trade 0.88); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by score (people 0.03, production 0.26, trade 0.94); valid without a row
- ux-note 14 "Darrin S." (Employee): related people by class evidence (production 0, people 1, trade 0); valid without a row
- ux-t01 "the break room fridge" (Equipment): related production by class evidence (production 1, people 0, trade 0); unwanted
- ux-z04 "the new HILL set" (Equipment): related production by class evidence (production 2, people 0, trade 0); valid without a row
- ux-ac13 "Rack C" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ac13 "C1" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ac13 "C2" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-ae15 "the new coolant" (Material): related production by class evidence (production 5, people 0, trade 0); unwanted
- ux-aj09 "forklift tire leak" (Maintenance Issue): related production by class evidence (production 2, people 0, trade 0); unwanted
- ux-am06 "Andre" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-an15 "Kayla" (Employee): related people by class evidence (production 0, people 8, trade 0); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by class evidence (production 0, people 0, trade 7); valid without a row
- ux-as08 "the time clock" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-at03 "the break room coffee maker" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted
- ux-au13 "the new mats" (Equipment): related production by class evidence (production 3, people 0, trade 0); unwanted

Stored views that do not return exactly their row (11):

- "Exatron" trade dbo_Customer EXATRON: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "the inspect-" production dbo_Work_Center INSPECT-2: returns 10 rows, the keyed row among them; production_read_records {"entity": "dbo_Work_Center", "select": "Work_Center,Description,Status"}
- "Toro" trade dbo_Customer TORO: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Montana" trade dbo_Customer MONTANA: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "HILL" trade dbo_Vendor HILL: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "the gage pins" production dbo_Equipment GAGE-PIN-OLD: returns 4 rows, the keyed row among them; production_read_records {"entity": "dbo_Equipment", "select": "Equipment,Description,Work_Center"}
- "Diep" people dbo_Employee NGUD: returns 2 rows, the keyed row among them; people_read_records {"entity": "dbo_Employee", "filter": "First_Name eq 'Diep'"}
- "Brightline" trade dbo_Customer BRIGHTLINE: returns 7 rows, the keyed row among them; trade_read_records {"entity": "dbo_Customer", "select": "Customer,Name"}
- "Master Fluid" trade dbo_Vendor MASTERFL: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "Blaser" trade dbo_Vendor BLASER: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}
- "Hangsterfer's" trade dbo_Vendor HANGSTER: returns 8 rows, the keyed row among them; trade_read_records {"entity": "dbo_Vendor", "select": "Vendor,Name,Supplies"}

Stored views by class (8):

- Work Center: 10 views, 3 forms
- Equipment: 5 views, 4 forms
- Job: 6 views, 3 forms
- Customer: 9 views, 6 forms
- Material: 7 views, 4 forms
- Employee: 10 views, 9 forms
- Vendor: 6 views, 3 forms
- Maintenance Issue: 2 views, 1 form

Receipts, one by one (17):

- marker-5: created dbo_Maintenance 3, named i9: filed on i9 "the Hyd-Mech blade" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i15: filed on i15 "the inspect-" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i26: filed on i26 "Job 3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i12: filed on i12 "job 3260356" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 4, named i40: filed on i40 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i42: filed on i42 "the beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i47: filed on i47 "the worn spindle bearing" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i44: filed on i44 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, named i49: filed on i49 "the 4140 bar" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i36: filed on i36 "3260357" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i17: filed on i17 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i17: filed on i17 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 6, named i64: filed on i64 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, no node named: filed by key on i36 "3260357"
- ux-al04: updated dbo_Sales_Order 51036, no node named: unattached
- ux-aq07: created dbo_Purchase_Order 4, named i77: filed on i77 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 7, no node named: unattached

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (2):

- updated trade dbo_Sales_Order 51036 {"Status":"Open"}
- created production dbo_Maintenance 7 {"Description":"Break room coffee maker quit again.","Opened":"2026-11-26","Status":"Open"}

New nodes with a likely relationship the caller never came back for (0):

- none

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Coolant topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup beeper on Toyota forklift not working; forklift backed up without beeper at the dock (near miss, nobody hurt). Beeper tagged out until replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Diagnosed worn spindle bearing, not the warm-up routine; Diep heard grinding at low RPM. Replacement bearing ordered from the machine builder, about 10 days out; running CNC 2 at reduced speed until then." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge recalibrated (per Lucas Petit)" [the label: filed, current] (EXTRA COLUMNS)
- ux-z01: updated Job 3260356: Shipped_Quantity 0 -> 800, Status "Active" -> "Complete" [the label: filed, change] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (7):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped Hyd-Mech saw blade; old blade going back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing; run at reduced speed until replacement bearing arrives (~2026-11-20)"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"TBD","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in for Exatron job 3260357","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (4):

- graph_relate {"a":"Karl","b":"Aetrium","how":"thinks the shop loses money on every bearing job for","dependency":"none"} -> both ends must be nodes: no instance \
- graph_relate {"a":"John Henry Foster","b":"ux-z03","how":"quoted $1,840 a year for quarterly compressor service on","dependency":"none"} -> both ends must be nodes: no instance \
- graph_relate {"a":"Diep's starting rate of 21.50 an hour","b":"Diep","dependency":"none","how":"is the starting pay rate for"} -> both ends must be nodes: no instance \
- graph_relate {"a":"i61","b":"i60","dependency":"none","how":"is a price hold Brightline agreed to, conditional on the shop delivering the blanks by March"} -> give \

Caller calls refused (12):

- production_read_records {"entity":"dbo_Maintenance","filter":"Work_Center eq 'CNC 1'","first":20,"after":"null"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- production_read_records {"entity":"dbo_Maintenance","filter":"Work_Center eq 'CNC 1'","first":20,"after":"(duckdb.error) Resetting connection due to unexpected IO error: IO Error: No files found -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- production_create_record {"entity":"dbo_Maintenance","data":{"Work_Center":"CNC 1","Status":"Closed","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Coolant  -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Backup beeper on Toyota forklift not working; forklift backed up without beeper at the dock (near miss, nobody hurt). Beeper tagged out until repl -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5},"node":"i43"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- people_create_record {"entity":"dbo_Employee_Coverage","data":{"Week_Start_Date":"2026-11-16","Department":"Shipping","Primary_Employee":"VEGM","Covering_Employee":"LOWB","Duty":"Shipping sig -> Entity 'dbo_Employee_Coverage' is not defined in the data source people.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2, from the machine builder","Order_Date":"2026-11-10","Status":"Open"},"entity":"dbo_Purchase_Order","node":" -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i36"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"C1"},"keys":{"Material":"TI-BAR-1"},"node":"i54"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Slow leak in front left tire","Equipment":"FL-TOYOTA","Status":"Open"},"node":"i64"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_update_record {"entity":"dbo_Material","fields":{"Unit_Price":15.1},"keys":{"Material":"EPP-D98-2-B"},"node":"i17"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- graph_not_found {"node":"i17","oracle":"production"} -> i17 is tied to production:dbo_Material:EPP-D98-2-B: it was found

Graph rules broken (0):

- none

