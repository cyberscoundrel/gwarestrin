# The seventh round: the closing ingestion run

## Round seven's measures

| | nocap-1 | nocap-2 | combo-1 | combo-2 |
|---|--:|--:|--:|--:|
| Arm; nodes seeded | plain; 47 | plain; 47 | plain; 47 | plain; 47 |
| **1.** Expected links made, of 82 (the five name-only ones counted) | 68 | 68 | 68 | 67 |
| Expected links made by key or by the name labels, of 82 | 76 | 76 | 76 | 74 |
| Caller's graph calls a note; its seconds a note, mean | 0; 19.9 (11.7) | 0; 21.5 (8.6) | 0; 20.8 (11.7) | 0; 14.7 (7.6) |
| Pre-built nodes (explored, or seeded) | 47 | 47 | 47 | 47 |
| Links to a wrong row (of them to a seeded node) | 2 (2) | 2 (2) | 2 (2) | 2 (2) |
| Links to a seeded node the key does not expect for the note (of them in a table the note expects) | 23 (2) | 19 (2) | 21 (2) | 19 (2) |
| Duplicates (a worker's node for a row an older node stands for; of them of a seeded node) | 1 (1) | 1 (1) | 0 (0) | 2 (2) |
| Nodes the worker made; unwanted (by ruling); unlabelled | 58; 18; 20 | 59; 14; 25 | 51; 11; 21 | 62; 15; 27 |
| **2.** Expected links to an existing node, (a) in context (an example; for full and round four, the candidate list): links; linked / a new node instead / neither | 18; 17 / 0 / 1 | 18; 17 / 0 / 1 | 19; 18 / 0 / 1 | 19; 19 / 0 / 0 |
| **2.** Expected links to an existing node, (b) returned by a search or a list: links; linked / a new node instead / neither | 50; 48 / 0 / 2 | 50; 48 / 0 / 2 | 49; 47 / 0 / 2 | 47; 44 / 0 / 3 |
| **2.** Expected links to an existing node, (c) never shown: links; linked / a new node instead / neither | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 | 2; 1 / 0 / 1 |
| Searches that gathered the right node (its first 30 by code) | 58 | 58 | 52 | 48 |
| plain order: first / top 3 / top 10 / left out of the 10 | 53 / 57 / 58 / 0 | 54 / 57 / 58 / 0 | 50 / 52 / 52 / 0 | 47 / 48 / 48 / 0 |
| jev order: first / top 3 / top 10 / left out of the 10 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 |
| **3.** graph_search_instances a note: median; largest; notes with none; in all | 2; 6; 1; 162 | 2; 6; 3; 158 | 2; 5; 1; 157 | 2; 4; 1; 140 |
| **3.** graph_list_instances a note: median; largest; notes with none; in all | 0; 3; 42; 39 | 0; 3; 40; 38 | 0; 3; 49; 25 | 0; 3; 49; 26 |
| **3.** graph_get_instance a note: median; largest; notes with none; in all | 0; 6; 60; 19 | 0; 4; 53; 26 | 0; 3; 53; 22 | 0; 5; 50; 31 |
| Notes with none of the three calls | 1 | 3 | 1 | 1 |
| New nodes made with no search for that name before it | 5 of 58 | 4 of 59 | 3 of 51 | 7 of 62 |
| **4.** Pool a note: median; largest | 69; 104 | 69; 104 | 64; 97 | 68; 107 |
| Pool, median by thirds | 59 / 69 / 91 | 58 / 69 / 92 | 58 / 66 / 82 | 59 / 71 / 89 |
| Example instances shown a note: median; largest | 10; 10 | 9; 10 | 9; 10 | 10; 10 |
| Worker's first message, characters, median by thirds | 5872 / 4513 / 5337 | 5884 / 5071 / 5538 | 6107 / 4668 / 5364 | 6195 / 4803 / 5638 |
| Worker turns a note: median; largest | 4; 6 | 4; 6 | 4; 8 | 4; 7 |
| Worker turns, median by thirds | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 4 / 4 |
| Worker input tokens a note, summed over its requests: median; largest | 25809; 121517 | 26071; 84082 | 30694; 76253 | 28261; 90977 |
| the same, median by thirds | 23119 / 32967 / 20843 | 23214 / 33319 / 19443 | 28440 / 33117 / 34017 | 25475 / 39171 / 29904 |
| Largest single worker request a note, input tokens: median; largest | 9035; 25106 | 8210; 25128 | 8654; 25765 | 8413; 23811 |
| the same, median by thirds | 7467 / 12137 / 7156 | 7867 / 11175 / 7023 | 7708 / 8853 / 10310 | 7617 / 11366 / 7913 |
| Seconds a note, descent: mean (median) | 0.8 (0.8) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) |
| Seconds a note, worker: mean (median) | 39.1 (35) | 30.9 (25.7) | 31.4 (26.4) | 36.7 (29.5) |
| Seconds a note, flagging: mean (median) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) |
| Seconds a note, caller: mean (median) | 19.9 (11.7) | 21.5 (8.6) | 20.8 (11.7) | 14.7 (7.6) |
| Seconds a note, whole note: mean (median) | 59.9 (44.2) | 53.4 (42.8) | 53 (39.6) | 52.3 (40.7) |
| Seconds a note, Jev ranking (inside the worker's): mean (median) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Seconds a note, the worker without the ranking: mean (median) | 39.1 (35) | 30.9 (25.7) | 31.4 (26.4) | 36.7 (29.5) |
| Jev ranking calls a note; searches whose ranking failed | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Worker requests that failed (for length or otherwise) | 0 | 0 | 0 | 0 |
| **5.** New nodes with a row: right oracle / a wrong one only / none | 6 / 0 / 2 of 8 | 7 / 0 / 1 of 8 | 6 / 0 / 1 of 7 | 6 / 0 / 2 of 8 |
| **6.** Worker calls refused by code; malformed; out of turns | 14; 0; 0 | 12; 0; 0 | 19; 0; 0 | 20; 0; 0 |
| Notes where the worker made no call | 0 | 0 | 0 | 0 |
| Spend: Jev reported (of it the ranking); GLM at list price | $0.0294 ($0); $0.1766 | $0.0294 ($0); $0.1583 | $0.0288 ($0); $0.1767 | $0.0295 ($0); $0.1779 |
| **B.** Re-flagged (matched, no oracle): scored; got a flag; with a row: right / wrong | 5; 0; 0 / 0 of 0 | 3; 0; 0 / 0 of 0 | 3; 0; 0 / 0 of 0 | 5; 0; 0 / 0 of 0 |
| Worker's nodes with a row still unflagged at the end | 2 | 1 | 1 | 2 |
| **C.** Relationships listed in the reply a note: median; largest; notes with one | 2; 10; 42 | 2; 10; 47 | 2; 10; 44 | 2; 11; 44 |
| Caller: source rows changed; receipts posted; reads handed back | 21; 22; 0 | 16; 16; 0 | 18; 18; 0 | 18; 18; 0 |
| Caller calls refused: on the sources; on the graph | 8; 0 | 12; 0 | 13; 0 | 9; 0 |
| Caller tool calls; GLM calls a note for the caller | 196; 2.9 | 163; 2.5 | 220; 3 | 164; 2.6 |
| **D.** Hand-backs refused by the key check; judged right | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Worker's nodes tied to a key that is no row or a row of another class; wrong-row links from them | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| **E.** Same name: links marked; settled (moved); settled to the expected row; unsettled with the right link | - | - | - | - |
| Diep (NGUD) expected links: right / to the other Diep Nguyen (NGDT), of | 6 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 |

## Round four's measures, counted the same way

| | nocap-1 | nocap-2 | combo-1 | combo-2 |
|---|--:|--:|--:|--:|
| Tree; evidence rule applied | discovered; one | discovered; one | discovered; one | discovered; one |
| Expected links made, of 82 | 68 | 68 | 68 | 67 |
| of them the name-only expectations met, of the five | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 |
| Links to a wrong row; two nodes for one row | 2; 1 | 2; 1 | 2; 0 | 2; 2 |
| Nodes made; unwanted; unlabelled | 58; 19; 20 | 59; 15; 25 | 51; 11; 21 | 62; 17; 27 |
| New nodes with a row: flagged to the right oracle / to a wrong one only / to none | 6 / 0 / 2 of 8 | 7 / 0 / 1 of 8 | 6 / 0 / 1 of 7 | 6 / 0 / 2 of 8 |
| the same, decided by class evidence | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| the same, decided by the score | 0 / 0 / 2 | 0 / 0 / 1 | 0 / 0 / 1 | 0 / 0 / 2 |
| the same, decided by the class node (one oracle, by code) | 6 / 0 / 0 | 7 / 0 / 0 | 6 / 0 / 0 | 6 / 0 / 0 |
| the same, decided by the class node's oracles and the score (several oracles) | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| Wrong-oracle relationships on those nodes; right with a wrong one too | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Jev scoring calls a note the applied setting needed; made in all (the rest are for the other setting) | 1.9; 1.9 | 1.7; 1.7 | 1.3; 1.3 | 1.9; 1.9 |
| Paired: new nodes; class evidence pointing to more than one oracle; where the two settings differ | 58; 0; 0 | 59; 0; 0 | 51; 0; 0 | 62; 0; 0 |
| Paired, nodes with a row: exactly right under r3 / under one | 6 / 6 of 8 | 7 / 7 of 8 | 6 / 6 of 7 | 6 / 6 of 8 |
| Paired, nodes with a row where they differ: only r3 right / only one right / neither | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 |
| Nodes with a row under an accepted class | 0 of 55 | 0 of 55 | 0 of 54 | 0 of 55 |
| Nodes sitting at a root: all nodes; nodes with a row | 14 of 105; 0 of 55 | 14 of 106; 0 of 55 | 13 of 98; 0 of 54 | 19 of 109; 0 of 55 |
| Classes a node; nodes with more than one class | 1.01; 1 | 1.01; 1 | 1.01; 1 | 1.02; 2 |
| Candidate classes shown a note: median; largest | 14; 25 | 14; 25 | 14; 25 | 14; 25 |
| Candidate instances shown a note: median; largest | 69; 104 | 69; 104 | 64; 97 | 68; 107 |
| Candidate instances, median in the first / middle / last third of the notes | 59 / 69 / 91 | 58 / 69 / 92 | 58 / 66 / 82 | 59 / 71 / 89 |
| Worker input tokens a note: median; largest; mean | 25809; 121517; 30392 | 26071; 84082; 28303 | 30694; 76253; 32435 | 28261; 90977; 33867 |
| Worker input tokens, median in the first / middle / last third | 23119 / 32967 / 20843 | 23214 / 33319 / 19443 | 28440 / 33117 / 34017 | 25475 / 39171 / 29904 |
| Seconds a note, descent: mean (median) | 0.8 (0.8) | 0.7 (0.7) | 0.7 (0.7) | 0.7 (0.7) |
| Seconds a note, worker: mean (median) | 39.1 (35) | 30.9 (25.7) | 31.4 (26.4) | 36.7 (29.5) |
| Seconds a note, flagging: mean (median) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) |
| Seconds a note, caller: mean (median) | 19.9 (11.7) | 21.5 (8.6) | 20.8 (11.7) | 14.7 (7.6) |
| Seconds a note, whole note: mean (median) | 59.9 (44.2) | 53.4 (42.8) | 53 (39.6) | 52.3 (40.7) |
| Worker calls the code refused; malformed; out of turns | 14; 0; 0 | 12; 0; 0 | 19; 0; 0 | 20; 0; 0 |
| Notes where the worker made no call | 0 | 0 | 0 | 0 |
| Caller calls refused: on the sources; on the graph | 8; 0 | 12; 0 | 13; 0 | 9; 0 |
| Receipts posted; keys set by a receipt; unattached at the end | 22; 0; 3 | 16; 0; 0 | 18; 0; 0 | 18; 0; 0 |
| Relationships between instances stated | 88 | 87 | 83 | 90 |

## Every measure of the earlier rounds, counted the same way

Hand rulings behind the labels and the "names the row" counts: 67 (57 from the lazy probe, 10 written for this probe before any run). A link itself is counted by resolved key alone.

| | nocap-1 | nocap-2 | combo-1 | combo-2 |
|---|--:|--:|--:|--:|
| Records; run finished | 68; yes | 68; yes | 68; yes | 68; yes |
| Expected links made (by resolved key) | 68 of 82 | 68 of 82 | 68 of 82 | 67 of 82 |
| the first 22 notes | 21 of 31 | 21 of 31 | 21 of 31 | 21 of 31 |
| of them resting on a relationship a signal made, not the scoring (an addition) | 0 | 0 | 0 | 0 |
| of them resting on a key that came from a write receipt | 0 | 0 | 0 | 0 |
| Expected links with the right oracle relationship, the node naming the row, and no resolved key | 8 | 8 | 8 | 7 |
| Expected links whose node names the row but has no relationship to the right oracle | 0 | 0 | 0 | 0 |
| Expected links whose node names more than one row | 2 | 2 | 2 | 2 |
| Expected links missing altogether | 4 | 4 | 4 | 6 |
| Links to a wrong row | 2 | 2 | 2 | 2 |
| Links the key forbids | 0 | 0 | 0 | 0 |
| Nodes made; merged on identity; at the end | 58; 0; 105 | 59; 0; 106 | 51; 0; 98 | 62; 0; 109 |
| At the end: with a resolved key / likely only / no relationship to an oracle | 47 / 28 / 30 | 47 / 30 / 29 | 47 / 28 / 23 | 47 / 32 / 30 |
| By label: has a row / valid without one / unwanted / names more than one row / unlabelled | 7 / 11 / 19 / 1 / 20 | 7 / 11 / 15 / 1 / 25 | 7 / 11 / 11 / 1 / 21 | 6 / 11 / 17 / 1 / 27 |
| Two nodes for one row (by key or by name) | 1 | 1 | 0 | 2 |
| Two nodes with one resolved key | 0 | 0 | 0 | 0 |
| Resolved keys that are no row; key and name disagree; key shares no word with the name | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 |
| Deepest-class violations rejected; nodes with more than one class | 0; 1 | 0; 1 | 0; 1 | 0; 2 |
| Nodes that have a row: at the class of their row (or its grown counterpart) / under a grown subclass of it / at a class above it / under another class | 50 / 2 / 0 / 3 | 51 / 2 / 0 / 2 | 50 / 2 / 0 / 2 | 52 / 1 / 0 / 2 |
| Relationships between instances stated; refused; notes that state one; distinct pairs | 88; 14; 43; 84 | 87; 12; 48; 85 | 83; 7; 45; 79 | 90; 10; 45; 86 |
| Distinct phrases; dependencies | 68; 11 | 70; 17 | 67; 11 | 73; 13 |
| Both ends have a resolved key: agrees with the source (of those, through a third table) / contradicts it / its column is empty / a third table could hold it and has no such row / the source cannot hold it | 6 (1) / 0 / 1 / 7 / 5 of 19 | 6 (2) / 0 / 1 / 10 / 4 of 21 | 7 (1) / 0 / 0 / 8 / 5 of 20 | 6 (0) / 0 / 0 / 9 / 4 of 19 |
| Relationships not judged (an end has no resolved key); with an unwanted node at an end | 69; 20 | 66; 20 | 63; 14 | 71; 20 |
| Sideways hop: instances brought in; notes with one; used by the worker; notes where one was used | 404; 30; 0; 0 | 371; 29; 0; 0 | 351; 28; 0; 0 | 354; 29; 0; 0 |
| Subclass requests; admitted / use an existing class / refused by the agent / refused by code (of those, the name was already a class) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) |
| Instances moved down on admission | 0 | 0 | 0 | 0 |
| Classes at the start; at the end; deepest level | 27; 27; 3 | 27; 27; 3 | 27; 27; 3 | 27; 27; 3 |
| Grown classes with one instance or none; all classes with one instance or none | 0 of 0; 6 | 0 of 0; 8 | 0 of 0; 9 | 0 of 0; 7 |
| Hand classes with a grown counterpart; grown classes with no counterpart; hand classes with two or more | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 |
| Descent: classes reached a note (mean) | 14 | 14.2 | 14.1 | 14.1 |
| Keys from a read signal; from a write receipt | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Oracle scoring: new nodes; scorings skipped (node matched an existing instance) | 58; 98 | 59; 93 | 51; 93 | 62; 93 |
| New nodes decided by class evidence (no call) / by the decision model | 0 / 37 | 0 / 36 | 0 / 27 | 0 / 38 |
| Oracle relationships by maker: class evidence / the decision model / a signal (an addition) | 0 / 7 / 0 | 0 / 7 / 0 | 0 / 4 / 0 | 0 / 8 / 0 |
| New nodes with no row that got related: valid without a row / unwanted | 10 of 11 / 8 of 18 | 11 of 11 / 7 of 14 | 11 of 11 / 3 of 11 | 11 of 11 / 5 of 15 |
| Decision-model scoring calls a note | 1.9 | 1.7 | 1.3 | 1.9 |
| New nodes that have a row: the right oracle related / not related | 6 / 2 of 8 | 7 / 1 of 8 | 6 / 1 of 7 | 6 / 2 of 8 |
| of those, tied to their row by the caller afterwards: the related / the not related | 0 of 6 / 0 of 2 | 0 of 7 / 0 of 1 | 0 of 6 / 0 of 1 | 0 of 6 / 0 of 2 |
| Wrong-oracle relationships made on those nodes | 0 | 0 | 0 | 0 |
| New nodes with no row (valid or unwanted): none related / some related | 11 / 18 of 29 | 7 / 18 of 25 | 8 / 14 of 22 | 10 / 16 of 26 |
| New nodes whose label is unknown (unlabelled or ambiguous name) | 21 | 26 | 22 | 28 |
| Stored views; return exactly the row their key names when run again | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Stored views that do not: not a call as stored (of which the text filters on the key) / more rows, the keyed row among them / no row with the key / other | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 |
| Stored views with no filter (whole-table reads); with a filter and still not exactly their row | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Nodes that have a row; with a stored view; of those, no stored example in the reply | 55; 0; 0 | 55; 0; 0 | 54; 0; 0 | 55; 0; 0 |
| A stored view run again by a later caller; the same view handed back again | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Classes with two or more views; whose views differ only in the key | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Write receipts posted; attached at once; attached later; unattached at the end | 22; 19; 0; 3 | 16; 16; 0; 0 | 18; 18; 0; 0 | 18; 18; 0; 0 |
| Receipts filed by the node argument / by key at once / by key later / unattached at the end | 19 / 0 / 0 / 3 | 16 / 0 / 0 / 0 | 17 / 1 / 0 / 0 | 18 / 0 / 0 / 0 |
| Receipts filed on a named node: a row of the node's own class (of those, the node is tied to that row) / a row of another class | 9 (2) / 10 | 8 (4) / 8 | 9 (2) / 8 | 12 (3) / 6 |
| A row of another class: no node stands for the row / its node is related to the named node / its node is not related | 9 / 1 / 0 | 8 / 0 / 0 | 8 / 0 / 0 | 6 / 0 / 0 |
| Reads handed back and refused because the node already had another key | 0 | 0 | 0 | 0 |
| Created rows: receipts; named a node; filed by key; unattached when posted | 10; 10; 0; 0 | 8; 8; 0; 0 | 9; 9; 0; 0 | 8; 8; 0; 0 |
| Updated rows: receipts; named a node; filed by key; unattached when posted | 12; 9; 0; 3 | 8; 8; 0; 0 | 9; 8; 1; 0 | 10; 10; 0; 0 |
| Write calls naming a node, refused ones included: create / update | 13 of 13 / 9 of 15 | 13 of 14 / 9 of 10 | 19 of 19 / 8 of 10 | 14 of 14 / 11 of 13 |
| Reads that worked; read signals handed back | 92; 0 | 75; 0 | 108; 0 | 83; 0 |
| Records with a working read; of them with a read signal handed back | 34; 0 | 30; 0 | 38; 0 | 34; 0 |
| Not-found notes (an addition) | 0 | 0 | 0 | 0 |
| Relationships made by a signal (an addition); by a score | 0; 7 | 0; 7 | 0; 4 | 0; 8 |
| New nodes the scoring related: got a read signal / a receipt only / a not-found note / nothing (the caller never came back) | 0 / 16 / 0 / 59 of 75 | 0 / 15 / 0 / 62 of 77 | 0 / 17 / 0 / 58 of 75 | 0 / 16 / 0 / 63 of 79 |
| Source rows changed | 21 | 16 | 18 | 18 |
| matching a labelled source piece (with extra columns) | 7 (1) | 7 (1) | 7 (1) | 7 (2) |
| on a row or table the key says must not change | 3 | 0 | 2 | 3 |
| the wrong row of a labelled table | 0 | 0 | 0 | 0 |
| with no label for it | 11 | 9 | 9 | 8 |
| Labelled source pieces not written | 5 | 5 | 5 | 5 |
| Descent: records with every expected class reached | 48 of 52 | 48 of 52 | 47 of 52 | 47 of 52 |
| Decision-model calls a record (descent + oracle scoring) | 22.5 (20.6 + 1.9) | 22.5 (20.8 + 1.7) | 22.1 (20.8 + 1.3) | 22.5 (20.6 + 1.9) |
| Decision-model cost; descent wall ms; oracle scoring wall ms | $0.0294; 802; 222 | $0.0294; 748; 207 | $0.0288; 721; 181 | $0.0295; 712; 208 |
| GLM calls a record (worker + admitting agent + caller) | 6.6 (3.7 + 0 + 2.9) | 6.3 (3.8 + 0 + 2.5) | 7.4 (4.4 + 0 + 3) | 7 (4.4 + 0 + 2.6) |
| Admitting agent: calls; asked again; no usable answer; tokens in / out | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 |
| Worker tokens in / out; caller tokens in / out | 2066651 / 431741; 1135141 / 191356 | 1924616 / 379376; 962071 / 171093 | 2205569 / 346745; 1191645 / 178095 | 2302944 / 376047; 1059403 / 181487 |
| Worker: tool calls; refused by the graph; malformed; out of turns | 598; 14; 0; 0 | 565; 12; 0; 0 | 739; 19; 0; 0 | 788; 20; 0; 0 |
| Caller, on the sources: calls; refused; of those another oracle's table | 196; 8 (4.1%); 0 | 163; 12 (7.4%); 0 | 220; 13 (5.9%); 0 | 164; 9 (5.5%); 0 |
| Caller, on the graph: calls; refused; malformed; out of turns | 0; 0; 0; 0 | 0; 0; 0; 1 | 0; 0; 0; 0 | 0; 0; 0; 1 |
| GLM tokens in / out; cost at list price | 3201792 / 623097; $0.1766 | 2886687 / 550469; $0.1583 | 3397214 / 524840; $0.1767 | 3362347 / 557534; $0.1779 |
| Seconds a record; minutes | 59.9; 67.9 | 53.4; 60.5 | 53; 60.1 | 52.3; 59.2 |
| Sections related to nothing; graph rules found broken | 2; 0 | 3; 0 | 4; 0 | 2; 0 |

## nocap-1

New nodes made with no search for that name before it (5):

- ux-note 13: "3260356" (searched for "Alexander", "inspect", "Exatron", "EPP-D98-1-A")
- ux-aa05: "beeper" (searched for "forklift", "Toyota", "dock")
- ux-ac13: "C2" (searched for "Brightline", "titanium bar", "Rack", "C1")
- ux-ag03: "new order" (searched for "Exatron", "3260410", "floater")
- ux-ai06: "the hours by Monday noon" (searched for "overtime", "payroll")

Expected links to an existing node, (a), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i93 "3260455"): not linked

Expected links to an existing node, (b), not linked (2):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i36 "the aluminum"): not linked; searches: "Brightline", "titanium bar", "Rack", "C1"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i14 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blade", "band saw", "pin gage", "titanium"

Expected links to an existing node, (c), not linked (0):

- none

Where the recurring names landed (15):

- "CNC 1" under work center (has a row)
- "CNC 2" under work center (has a row)
- "coolant concentration" under problem (unlabelled)
- "CNC 2 warm-up problem" under problem (has a row)
- "run CNC 2 at reduced speed until then" under decision (unlabelled)
- "Rack C" under storage place (unwanted)
- "C1" under storage place (unwanted)
- "C2" under storage place (unwanted)
- "Exatron burr problem" under problem (unwanted)
- "brightline price hold" under commitment (unwanted)
- "Tomas strained his back lifting a bundle" under event (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under temporary worker, employee (valid without a row)
- "Kayla's temp assignment is extended through January" under decision (unlabelled)
- "Corvane Medical" under company (valid without a row)

Re-flagged nodes (5):

- ux-aa07 "HR" (department): none by score; true no row
- ux-ad15 "Rack C" (storage place): none by score; true no row
- ux-ad15 "C1" (storage place): none by score; true no row
- ux-ad15 "C2" (storage place): none by score; true no row
- ux-ak06 "payroll" (department): none by score; true no row

Worker's nodes with a row still unflagged at the end (2):

- "Dock" (storage place; work_center:shipping)
- "Brightline's PO" (customer purchase order; sales_order:51036)

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (1):

- "Dock" i68 (work_center:shipping) after i10 (seeded)

Links to a seeded node the key does not expect (23):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW-BLADE" (equipment:saw-blade)
- marker-5: "SAW" (work_center:saw)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-z05: "SHIPPING" (work_center:shipping)
- ux-ac13: "Brightline Medical" (customer:brightline)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj09: "FL-TOYOTA" (equipment:fl-toyota)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq07: "SAW-BLADE" (equipment:saw-blade)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (58):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in person (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" in employee (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron backlog" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage" in equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (8 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota" (1 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (9 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC" (6 matches): plain rank 5, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (9 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (8 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium bar" (4 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "titanium bar" (4 matches): plain rank 3, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (8 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ag03 mssql:dbo_Customer:EXATRON: search "Exatron" (3 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (3 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (4 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "STAFFMRK" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" (1 matches): plain rank 1, jev rank -; linked
- ux-ao12 mssql:dbo_Customer:EXATRON: search "Exatron" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (2 matches): plain rank 2, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "band saw" (2 matches): plain rank 2, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (8 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_relate: 14

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (2):

- ux-aa05 "Dock" (storage place): flagged none by score; true production; scores production 0.28, people 0.05, trade 0.05; evidence production 0, people 0, trade 0
- ux-al04 "Brightline's PO" (customer purchase order): flagged none by score; true trade; scores people 0.03, production 0.09, trade 0.31; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (55):

- "CNC 1" is under work center; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under work center; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under work center; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under work center; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under work center; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under work center; its row work_center:deburr wants Work Center
- "FINAL INSP" is under work center; its row work_center:final insp wants Work Center
- "INSPECT-2" is under work center; its row work_center:inspect-2 wants Work Center
- "SAW" is under work center; its row work_center:saw wants Work Center
- "SHIPPING" is under work center; its row work_center:shipping wants Work Center
- "Blaser" is under vendor; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under vendor; its row vendor:hangster wants Vendor
- "HILL" is under vendor; its row vendor:hill wants Vendor
- "Hyd-Mech" is under vendor; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under vendor; its row vendor:johnh wants Vendor
- "Master Fluid" is under vendor; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under vendor; its row vendor:metalsup wants Vendor
- "Staffmark" is under vendor; its row vendor:staffmrk wants Vendor
- "Aetrium" is under customer; its row customer:aetrium wants Customer
- "Brightline Medical" is under customer; its row customer:brightline wants Customer
- "BSE" is under customer; its row customer:bse wants Customer
- "Cohu" is under customer; its row customer:cohu-ca wants Customer
- "Exatron" is under customer; its row customer:exatron wants Customer
- "Montana Instruments" is under customer; its row customer:montana wants Customer
- "Toro" is under customer; its row customer:toro wants Customer
- "Alexander Ruiz" is under employee; its row employee:alexr wants Employee
- "John Fraley" is under employee; its row employee:fraj wants Employee
- "Karl Moberg" is under employee; its row employee:karlm wants Employee
- "Brian Lowe" is under employee; its row employee:lowb wants Employee
- "Lucas Petit" is under employee; its row employee:lucasp wants Employee
- "Diep Nguyen" is under employee; its row employee:ngdt wants Employee
- "Diep Nguyen" is under employee; its row employee:ngud wants Employee
- "Tomas Reyes" is under employee; its row employee:reyt wants Employee
- "Marisol Vega" is under employee; its row employee:vegm wants Employee
- "4140-BAR-1.25" is under material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under material; its row material:ti-bar-1 wants Material
- "FL-HYSTER" is under equipment; its row equipment:fl-hyster wants Equipment
- "FL-TOYOTA" is under equipment; its row equipment:fl-toyota wants Equipment
- "GAGE-PIN-OLD" is under equipment; its row equipment:gage-pin-old wants Equipment
- "SAW-BLADE" is under equipment; its row equipment:saw-blade wants Equipment
- "AET-BRG-HSG" is under part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under part; its row material:toro-shaft-7 wants Material
- "3260356" is under production job; its row job:3260356 wants Job
- "3260372" is under certified job; its row job:3260372 wants Job
- "3260357" is under production job; its row job:3260357 wants Job
- "Dock" is under storage place; its row work_center:shipping wants Work Center
- "CNC 2 warm-up problem" is under problem; its row maintenance:1 wants Maintenance Issue
- "3260410" is under production job; its row job:3260410 wants Job
- "Brightline's PO" is under customer purchase order; its row sales_order:51036 wants Sales Order
- "job 3260455" is under certified job; its row job:3260455 wants Job

Notes where the worker made no call (0):

- none

Nodes by class: agent 1, commitment 2, event 6, resource 5, decision 11, action 0, person 2, employee 11, temporary worker 2, company 2, customer 8, vendor 10, department 2, work center 10, equipment 7, material 3, part 6, storage place 4, order 0, sales order 2, purchase order 0, customer purchase order 2, production job 3, certified job 2, job step 0, work done 0, problem 5.

The class tree nocap-1 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - person: 2
        - employee: 11
        - temporary worker: 2
    - company: 2
        - customer: 8
        - vendor: 10
    - department: 2
- commitment: 2
    - order: 0
        - sales order: 2
        - purchase order: 0
        - customer purchase order: 2
    - production job: 3
        - certified job: 2
    - job step: 0
- event: 6
    - decision: 11
    - action: 0
        - work done: 0
    - problem: 5
- resource: 5
    - work center: 10
    - equipment: 7
    - material: 3
    - part: 6
    - storage place: 4

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (13):

- Organization
- Customer
- Vendor
- Employee
- Job
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch
- Equipment
- Material
- Work Center

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (1):

- "Kayla": temporary worker + employee

Nodes that have a row and sit under a grown subclass of its class (2):

- "3260372" is an instance of certified job; its row job:3260372 is of Job
- "job 3260455" is an instance of certified job; its row job:3260455 is of Job

Relationships between instances, each with how it stands against the source (88):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- marker-4: "Traernax Lindqvist" [starts on] "second shift" -> not judged
- marker-4: "second shift" [runs] "CNC 3" -> not judged
- marker-4: "second shift" [runs] "CNC 5" -> not judged
- marker-4: "Grazzalt" [covers setups until trained] "Traernax Lindqvist" -> not judged
- marker-4: "second shift" [has setups covered by] "Grazzalt" -> not judged
- marker-5: "SAW-BLADE" [is the blade on] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- marker-5: "SAW-BLADE" [goes back to for resharpening] "Breskund"; "SAW-BLADE" depends on "Breskund" -> not judged
- ux-note 13: "3260356" [is for] "Exatron" -> not judged
- ux-note 13: "3260356" [makes] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "Exatron" [wants an earlier batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t06: "3260372" [is for] "BSE" -> not judged
- ux-w05: "Lucas Petit" [is on overtime Saturday to clear the backlog for] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a customer purchase order from] "Toro" -> not judged
- ux-w11: "PO 4471" [is to be moved ahead of] "BSE" -> not judged
- ux-y02: "HILL" [invoiced the gage pins of] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is a job for] "Exatron" -> not judged
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z04: "GAGE-PIN-OLD" [is on] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "new HILL set" [is in use on] "INSPECT-2" -> not judged
- ux-z04: "new HILL set" [is supplied by] "HILL" -> not judged
- ux-z04: "GAGE-PIN-OLD" [is replaced by] "new HILL set" -> not judged
- ux-z05: "thanksgiving closure" [moves the shipping pickups at] "SHIPPING" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [was a near miss with] "FL-TOYOTA" -> not judged
- ux-aa05: "forklift near miss" [happened at] "Dock" -> not judged
- ux-aa05: "forklift near miss" [happened without the beeper] "beeper" -> not judged
- ux-aa05: "beeper" [is a problem on] "FL-TOYOTA" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "Diep Nguyen" [heard] "CNC 2 warm-up problem" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [is to be fixed by] "Replacement bearing"; "CNC 2 warm-up problem" depends on "Replacement bearing" -> not judged
- ux-ab02: "run CNC 2 at reduced speed until then" [is a decision on] "CNC 2" -> not judged
- ux-ab02: "run CNC 2 at reduced speed until then" [holds until the arrival of] "Replacement bearing"; "run CNC 2 at reduced speed until then" depends on "Replacement bearing" -> not judged
- ux-ab05: "Exatron" [placed] "repeat order" -> not judged
- ux-ab05: "repeat order" [is for] "3260357" -> not judged
- ux-ab05: "3260357" [is for] "Exatron" -> not judged
- ux-ab05: "buy the 4140 bar before the December 1 price increase" [is a decision to buy] "4140-BAR-1.25" -> not judged
- ux-ab05: "buy the 4140 bar before the December 1 price increase" [is to be done before] "December 1 price increase" -> not judged
- ux-ac13: "TI-BAR-1" [is in] "C1" -> not judged
- ux-ac13: "Rack C" [is now split into] "C1" -> not judged
- ux-ac13: "Rack C" [is now split into] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [is the titanium bar of] "Brightline Medical" (Material.Customer of TI-BAR-1 is empty) -> the column is empty
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Diep Nguyen" [says] "Tomas Reyes can run setups on his own from next Monday" -> not judged
- ux-ad03: "Tomas Reyes can run setups on his own from next Monday" [lets run setups on his own from next Monday] "Tomas Reyes" -> not judged
- ux-ad15: "C1" [holds] "AL-6061-BAR-2" -> not judged
- ux-ad15: "C2" [holds] "TI-BAR-1" -> not judged
- ux-ae15: "With the new coolant the dosing changes to 6 percent instead of 5" [is the dosing change for] "the new coolant"; "With the new coolant the dosing changes to 6 percent instead of 5" depends on "the new coolant" -> not judged
- ux-af04: "There are no plans for layoffs" [is the response to layoff concerns after] "Exatron burr problem" -> not judged
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron" -> not judged
- ux-ag03: "Exatron" [placed] "new order" -> not judged
- ux-ag03: "new order" [is for] "3260410" -> not judged
- ux-ag03: "new order" [is for 500] "EPP-D98-2-B" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron" -> not judged
- ux-ag03: "3260410" [is for 500] "EPP-D98-2-B" -> not judged
- ux-ai04: "brightline price hold" [is a price hold promised by] "Brightline Medical" -> not judged
- ux-ai04: "brightline price hold" [holds only if the shop delivers] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-ai06: "payroll" [needs] "the hours by Monday noon"; "payroll" depends on "the hours by Monday noon" -> not judged
- ux-aj02: "Exatron" [moved the due date of] "3260410" -> not judged
- ux-aj02: "Exatron" [will take partial shipments of] "new order" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "FL-TOYOTA" -> not judged
- ux-ak03: "EPP-D98-2-B" [are shipped to] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-ak06: "Payroll switches to biweekly from January" [switches the pay schedule of] "payroll" -> not judged
- ux-al04: "Brightline Medical" [placed] "Brightline's PO" -> not judged
- ux-al04: "Brightline's PO" [is filled by] "job 3260455" -> not judged
- ux-al04: "Brightline's PO" [is for 2,000] "BL-BLANK-100" -> not judged
- ux-al04: "job 3260455" [is a job for] "Brightline Medical" -> not judged
- ux-al04: "job 3260455" [is for 2,000] "BL-BLANK-100" -> not judged
- ux-am02: "BL-BLANK-100" [run at about a 22 percent margin at 41 a piece for] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp from] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "Tomas strained his back lifting a bundle" [is a back injury to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is on this week, instead of the saw, at] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is off this week, working the deburr bench instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [raises the price charged to] "Exatron" -> not judged
- ux-ao04: "Kayla's temp assignment is extended through January" [extends the temp assignment of] "Kayla" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq10: "layoff plan" [waits on a drop in the volume from] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-as08: "the holiday schedule" [is posted next to] "the time clock" -> not judged
- ux-au13: "the new mats" [are a big help at] "CNC 3" -> not judged

Phrases used (68):

- is for (5)
- waits on (4)
- is a problem on (4)
- is a job for (3)
- placed (3)
- runs (2)
- is now split into (2)
- holds (2)
- is for 500 (2)
- is for 2,000 (2)
- is quoted cheaper than (2)
- is the rehire's new record for the same person as (1)
- starts on (1)
- covers setups until trained (1)
- has setups covered by (1)
- is the blade on (1)
- goes back to for resharpening (1)
- makes (1)
- wants an earlier batch of (1)
- is checking material for (1)
- thinks the shop loses money on every bearing job for (1)
- is on overtime saturday to clear the backlog for (1)
- is a customer purchase order from (1)
- is to be moved ahead of (1)
- invoiced the gage pins of (1)
- is on (1)
- is in use on (1)
- is supplied by (1)
- is replaced by (1)
- moves the shipping pickups at (1)
- was a near miss with (1)
- happened at (1)
- happened without the beeper (1)
- covers shipping sign-off for (1)
- heard (1)
- is to be fixed by (1)
- is a decision on (1)
- holds until the arrival of (1)
- is a decision to buy (1)
- is to be done before (1)
- is in (1)
- is the titanium bar of (1)
- finished his first week on (1)
- says (1)
- lets run setups on his own from next monday (1)
- is the dosing change for (1)
- is the response to layoff concerns after (1)
- is a problem for (1)
- is a price hold promised by (1)
- holds only if the shop delivers (1)
- needs (1)
- moved the due date of (1)
- will take partial shipments of (1)
- are shipped to (1)
- switches the pay schedule of (1)
- is filled by (1)
- run at about a 22 percent margin at 41 a piece for (1)
- is a temp from (1)
- is a back injury to (1)
- is on this week, instead of the saw, at (1)
- is off this week, working the deburr bench instead of (1)
- raises the price of (1)
- raises the price charged to (1)
- extends the temp assignment of (1)
- is running (1)
- waits on a drop in the volume from (1)
- is posted next to (1)
- are a big help at (1)

Dependencies (11):

- marker-5: "SAW-BLADE" [goes back to for resharpening] "Breskund"; "SAW-BLADE" depends on "Breskund"
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ab02: "CNC 2 warm-up problem" [is to be fixed by] "Replacement bearing"; "CNC 2 warm-up problem" depends on "Replacement bearing"
- ux-ab02: "run CNC 2 at reduced speed until then" [holds until the arrival of] "Replacement bearing"; "run CNC 2 at reduced speed until then" depends on "Replacement bearing"
- ux-ae15: "With the new coolant the dosing changes to 6 percent instead of 5" [is the dosing change for] "the new coolant"; "With the new coolant the dosing changes to 6 percent instead of 5" depends on "the new coolant"
- ux-ai04: "brightline price hold" [holds only if the shop delivers] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-ai06: "payroll" [needs] "the hours by Monday noon"; "payroll" depends on "the hours by Monday noon"
- ux-aq10: "layoff plan" [waits on a drop in the volume from] "Exatron"; "layoff plan" depends on "Exatron"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (5):

- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)
- ux-w05: "Lucas Petit" [is on overtime Saturday to clear the backlog for] "Exatron" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced the gage pins of] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (1):

- ux-ac13: "TI-BAR-1" [is the titanium bar of] "Brightline Medical" (Material.Customer of TI-BAR-1 is empty)

Relationships a third table could hold, with no such row (7):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both)
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on this week, instead of the saw, at] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off this week, working the deburr bench instead of] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (20):

- ux-z05: "thanksgiving closure" [moves the shipping pickups at] "SHIPPING"
- ux-aa05: "forklift near miss" [happened at] "Dock"
- ux-aa05: "forklift near miss" [happened without the beeper] "beeper"
- ux-aa05: "beeper" [is a problem on] "FL-TOYOTA"
- ux-ab02: "CNC 2 warm-up problem" [is to be fixed by] "Replacement bearing"; "CNC 2 warm-up problem" depends on "Replacement bearing"
- ux-ab02: "run CNC 2 at reduced speed until then" [holds until the arrival of] "Replacement bearing"; "run CNC 2 at reduced speed until then" depends on "Replacement bearing"
- ux-ac13: "TI-BAR-1" [is in] "C1"
- ux-ac13: "Rack C" [is now split into] "C1"
- ux-ac13: "Rack C" [is now split into] "C2"
- ux-ad15: "C1" [holds] "AL-6061-BAR-2"
- ux-ad15: "C2" [holds] "TI-BAR-1"
- ux-ae15: "With the new coolant the dosing changes to 6 percent instead of 5" [is the dosing change for] "the new coolant"; "With the new coolant the dosing changes to 6 percent instead of 5" depends on "the new coolant"
- ux-af04: "There are no plans for layoffs" [is the response to layoff concerns after] "Exatron burr problem"
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron"
- ux-ai04: "brightline price hold" [is a price hold promised by] "Brightline Medical"
- ux-ai04: "brightline price hold" [holds only if the shop delivers] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a problem on] "FL-TOYOTA"
- ux-am12: "Tomas strained his back lifting a bundle" [is a back injury to] "Tomas Reyes"
- ux-as08: "the holiday schedule" [is posted next to] "the time clock"
- ux-au13: "the new mats" [are a big help at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (19):

- marker-5: created dbo_Maintenance 3, filed on "SAW-BLADE" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (certified job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (production job): no node stands for that row
- ux-z04: created dbo_Maintenance 4, filed on "new HILL set" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-z05: updated dbo_Work_Center SHIPPING, filed on "SHIPPING" (work center): the node's own row
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "beeper" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: created dbo_Purchase_Order 3, filed on "Replacement bearing" (resource): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "run CNC 2 at reduced speed until then" (decision): the row's node is "CNC 2", related to it [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 51041, filed on "repeat order" (sales order): no node stands for that row
- ux-ab05: updated dbo_Job 3260357, filed on "3260357" (production job): no node stands for that row
- ux-ag03: created dbo_Sales_Order 51042, filed on "new order" (sales order): no node stands for that row
- ux-ag03: updated dbo_Job 3260410, filed on "3260410" (production job): no node stands for that row
- ux-aj02: updated dbo_Job 3260410, filed on "3260410" (production job): no node stands for that row
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "SAW-BLADE" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-at03: created dbo_Maintenance 8, filed on "break room coffee maker" (equipment): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (8):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "job 3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (2):

- ux-w11: mssql:dbo_Job:4471 may be meant by "PO 4471", which names 2 rows
- ux-w11: mssql:dbo_Sales_Order:51007 may be meant by "PO 4471", which names 2 rows

Expected links missing altogether (4):

- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (19):

- "year-end bonus pool" (resource): the bonus pool
- "break room fridge" (resource): break room fridge
- "holiday party" (event): holiday party
- "thanksgiving closure" (event): the note's own event
- "Dock" (storage place): a second node for work_center:shipping, which i10 already stands for
- "beeper" (problem): the forklift's backup beeper
- "Replacement bearing" (resource): the spindle bearing
- "Rack C" (storage place): rack C
- "C1" (storage place): rack C1
- "C2" (storage place): rack C2
- "the new coolant" (resource): the new coolant
- "Exatron burr problem" (problem): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "Tomas strained his back lifting a bundle" (event): the note's own event
- "the holiday schedule" (decision): holiday schedule
- "the time clock" (resource): time clock
- "break room coffee maker" (equipment): coffee maker
- "the new mats" (equipment): the new mats

Unlabelled nodes (20):

- "second shift" (event, from marker-4)
- "HR" (department, from marker-4)
- "coolant concentration" (problem, from ux-aa03)
- "forklift near miss" (event, from ux-aa05)
- "run CNC 2 at reduced speed until then" (decision, from ux-ab02)
- "repeat order" (sales order, from ux-ab05)
- "buy the 4140 bar before the December 1 price increase" (decision, from ux-ab05)
- "December 1 price increase" (event, from ux-ab05)
- "Tomas Reyes can run setups on his own from next Monday" (decision, from ux-ad03)
- "With the new coolant the dosing changes to 6 percent instead of 5" (decision, from ux-ae15)
- "There are no plans for layoffs" (decision, from ux-af04)
- "new order" (sales order, from ux-ag03)
- "Saturday overtime is paid at time and a half" (decision, from ux-ai06)
- "the hours by Monday noon" (commitment, from ux-ai06)
- "payroll" (department, from ux-ai06)
- "Payroll switches to biweekly from January" (decision, from ux-ak06)
- "exatron price increase" (decision, from ux-an02)
- "Kayla's temp assignment is extended through January" (decision, from ux-ao04)
- "layoff plan" (decision, from ux-aq10)
- "the shop" (agent, from ux-av06)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (vendor; likely trade)
- "Traernax Lindqvist" (employee; likely people)
- "Grazzalt" (person; likely people)
- "Breskund" (vendor; likely trade)
- "Glioxiomb Instruments" (customer; likely trade)
- "Darrin S." (person; likely people)
- "new HILL set" (equipment; likely production)
- "Andre" (temporary worker; no relationship to an oracle)
- "Kayla" (temporary worker, employee; likely people)
- "Corvane Medical" (company; likely trade)

Two nodes for one row (1):

- work_center:shipping: "SHIPPING" i10 (resolved) and "Dock" i68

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

Nodes that have a row and sit under another class (3):

- "Dock" is an instance of storage place; its row work_center:shipping is of Work Center
- "CNC 2 warm-up problem" is an instance of problem; its row maintenance:1 is of Maintenance Issue
- "Brightline's PO" is an instance of customer purchase order; its row sales_order:51036 is of Sales Order

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (2):

- ux-aa05 "Dock" (storage place): related none by score (production 0.28, people 0.05, trade 0.05); true production
- ux-al04 "Brightline's PO" (customer purchase order): related none by score (people 0.03, production 0.09, trade 0.31); true trade

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (18):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (employee): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (person): related people by score (people 0.9, production 0.04, trade 0.03); valid without a row
- marker-5 "Breskund" (vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (person): related people by score (production 0.05, people 0.89, trade 0.1); valid without a row
- ux-t01 "break room fridge" (resource): related production by score (production 0.52, people 0.03, trade 0.06); unwanted
- ux-z04 "new HILL set" (equipment): related production by the class node (); valid without a row
- ux-aa05 "beeper" (problem): related production by the class node (); unwanted
- ux-ab02 "Replacement bearing" (resource): related production by score (production 0.64, people 0.04, trade 0.37); unwanted
- ux-ae15 "the new coolant" (resource): related production by score (people 0.04, production 0.63, trade 0.16); unwanted
- ux-af04 "Exatron burr problem" (problem): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-an15 "Kayla" (person): related people by score (production 0.04, people 0.86, trade 0.04); valid without a row
- ux-aq12 "Corvane Medical" (company): related trade by the class node (); valid without a row
- ux-at03 "break room coffee maker" (equipment): related production by the class node (); unwanted
- ux-au13 "the new mats" (equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (22):

- marker-5: created dbo_Maintenance 3, named i41: filed on i41 "SAW-BLADE" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i61: filed on i61 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i57: filed on i57 "3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i64: filed on i64 "new HILL set" (not a row the node is tied to)
- ux-z05: updated dbo_Work_Center SHIPPING, named i10: filed on i10 "SHIPPING" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i66: filed on i66 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i69: filed on i69 "beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i70: filed on i70 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: created dbo_Purchase_Order 3, named i71: filed on i71 "Replacement bearing" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i72: filed on i72 "run CNC 2 at reduced speed until then" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i73: filed on i73 "repeat order" (not a row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, named i63: filed on i63 "3260357" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 51042, named i84: filed on i84 "new order" (not a row the node is tied to)
- ux-ag03: updated dbo_Job 3260410, named i85: filed on i85 "3260410" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i85: filed on i85 "3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i90: filed on i90 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, no node named: unattached
- ux-ak03: updated dbo_Sales_Order 51041, no node named: unattached
- ux-ak03: updated dbo_Job 3260357, no node named: unattached
- ux-aq07: created dbo_Purchase_Order 4, named i41: filed on i41 "SAW-BLADE" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i103: filed on i103 "break room coffee maker" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (3):

- updated production dbo_Job 3260357 {"Status":"Complete"}
- updated trade dbo_Sales_Order 51041 {"Status":"Shipped"}
- updated production dbo_Job 3260357 {"Shipped_Quantity":250,"Status":"Active"}

New nodes with a likely relationship the caller never came back for (59):

- "CNC 1" (work center, from undefined; has a row)
- "CNC 2" (work center, from undefined; has a row)
- "CNC 3" (work center, from undefined; has a row)
- "CNC 4" (work center, from undefined; has a row)
- "CNC 5" (work center, from undefined; has a row)
- "DEBURR" (work center, from undefined; has a row)
- "FINAL INSP" (work center, from undefined; has a row)
- "SAW" (work center, from undefined; has a row)
- "Blaser" (vendor, from undefined; has a row)
- "Hangsterfer's" (vendor, from undefined; has a row)
- "HILL" (vendor, from undefined; has a row)
- "Hyd-Mech" (vendor, from undefined; has a row)
- "John Henry Foster" (vendor, from undefined; has a row)
- "Master Fluid" (vendor, from undefined; has a row)
- "Metal Supply Co" (vendor, from undefined; has a row)
- "Staffmark" (vendor, from undefined; has a row)
- "Aetrium" (customer, from undefined; has a row)
- "Brightline Medical" (customer, from undefined; has a row)
- "BSE" (customer, from undefined; has a row)
- "Cohu" (customer, from undefined; has a row)
- "Exatron" (customer, from undefined; has a row)
- "Montana Instruments" (customer, from undefined; has a row)
- "Toro" (customer, from undefined; has a row)
- "Alexander Ruiz" (employee, from undefined; has a row)
- "John Fraley" (employee, from undefined; has a row)
- "Karl Moberg" (employee, from undefined; has a row)
- "Brian Lowe" (employee, from undefined; has a row)
- "Lucas Petit" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Tomas Reyes" (employee, from undefined; has a row)
- "Marisol Vega" (employee, from undefined; has a row)
- "4140-BAR-1.25" (material, from undefined; has a row)
- "AL-6061-BAR-2" (material, from undefined; has a row)
- "TI-BAR-1" (material, from undefined; has a row)
- "FL-HYSTER" (equipment, from undefined; has a row)
- "FL-TOYOTA" (equipment, from undefined; has a row)
- "GAGE-PIN-OLD" (equipment, from undefined; has a row)
- "AET-BRG-HSG" (part, from undefined; has a row)
- "BL-BLANK-100" (part, from undefined; has a row)
- "COH-SKT-220" (part, from undefined; has a row)
- "EPP-D98-1-A" (part, from undefined; has a row)
- "EPP-D98-2-B" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Kvouskirk Metals" (vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (employee, from marker-4; valid without a row)
- "Grazzalt" (person, from marker-4; valid without a row)
- "Breskund" (vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (customer, from marker-6; valid without a row)
- "Darrin S." (person, from ux-note 14; valid without a row)
- "break room fridge" (resource, from ux-t01; unwanted)
- "PO 4471" (customer purchase order, from ux-w11; names more than one row)
- "the new coolant" (resource, from ux-ae15; unwanted)
- "Exatron burr problem" (problem, from ux-af04; unwanted)
- "job 3260455" (certified job, from ux-al04; has a row)
- "Kayla" (temporary worker, employee, from ux-an15; valid without a row)
- "Corvane Medical" (company, from ux-aq12; valid without a row)
- "the new mats" (equipment, from ux-au13; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6-8 percent target. Topped up and rechecked at 7 percent.","Status":"Open"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Back-up beeper failed; forklift backed up without beeper at dock (near miss, nobody hurt). Beeper tagged out until replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing confirmed - grinding heard at low RPM (Diep Nguyen); not the warm-up routine. Replacement bearing ordered from the machine builder, about 10 days out (ETA ~2026-11-20). Run CNC 2 at reduced speed until the bearing arrives." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech band saw (SAW)","Order_Date":"2026-11-23","Status":"Ordered","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (3):

- ux-ab05: updated Job 3260357: Sales_Order 51012 -> 51041, Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-15"
- ux-ag03: updated Job 3260410: Sales_Order 51031 -> 51042
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (11):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; old blade returned to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":"INSPECT-2","Opened":"2026-11-08","Description":"Old pin gage set retired; new HILL pin gage set in use on INSPECT-2 as of 2026-11-08","Status":"Closed"}
- ux-z05: updated Work_Center SHIPPING: Status_Note null -> "Plant closed Thu-Fri Nov 26-27 for Thanksgiving; shipping pickups move to Wed Nov 25"
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced spindle speed until worn spindle bearing is replaced; bearing on order from the machine builder, about 10 days out (ETA ~2026-11-20)."
- ux-ab02: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"UNKNOWN","Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder (vendor not named in note; no matching vendor code on file); ETA about 10 days out (~2026-11-20)","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire of the Toyota forklift.","Status":"Open"}
- ux-ak03: updated Sales_Order 51041: Status "Open" -> "Shipped"
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (14):

- graph_relate {"a":"this note","b":"i48","dependency":"none","how":"is in early talks to buy"} -> \
- graph_relate {"a":"this note","b":"i56","how":"puts on credit hold","dependency":"none"} -> \
- graph_relate {"a":"this note","b":"i26","how":"quotes","dependency":"none"} -> \
- graph_relate {"a":"this note","b":"i8","dependency":"none","how":"is a problem on"} -> \
- graph_relate {"a":"this note","b":"i27","dependency":"none","how":"asks a question of"} -> \
- graph_relate {"a":"customer","b":"part","how":"complained about late","dependency":"none"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_relate {"a":"this note","b":"i15","dependency":"none","how":"records a $1,840/year quote from"} -> \
- graph_relate {"a":"this note","b":"i24","dependency":"none","how":"reports quote stalls at, among other places"} -> \
- graph_relate {"b":"i54","how":"is kept between supervisors and","a":"this note","dependency":"none"} -> \
- graph_relate {"a":"this note","b":"i2","how":"reports a lower scrap rate from fewer setup errors on","dependency":"none"} -> \
- graph_relate {"dependency":"none","how":"is on light duty for two weeks because of","b":"i95","a":"i33"} -> i33 and i95 are already related in this note
- graph_relate {"a":"this note","b":"i23","dependency":"none","how":"is a dispute with"} -> \
- graph_relate {"how":"is a problem on","a":"this note","dependency":"none","b":"i103"} -> \
- graph_relate {"b":"i32","dependency":"none","how":"is a doctor note for","a":"this note"} -> \

Caller calls refused (8):

- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"}} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder; ETA about 10 days out (~2026-11-20)","Order_Date":"2026-11-10","Status":" -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i73"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"keys":{"Material":"AL-6061-BAR-2"},"fields":{"Location":"Rack C1"},"entity":"dbo_Material"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"keys":{"Material":"TI-BAR-1"},"entity":"dbo_Material","fields":{"Location":"Rack C2"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"entity":"dbo_Sales_Order","node":"i84","data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"}} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- people_read_records {"entity":"dbo_Employee","first":1,"select":"*"} -> Invalid field to be returned requested: *
- production_read_records {"entity":"dbo_Work_Center","first":1,"select":"*"} -> Invalid field to be returned requested: *

Graph rules broken (0):

- none

## nocap-2

New nodes made with no search for that name before it (4):

- ux-ac13: "C2" (searched for "Rack C", "rack", "titanium", "Brightline", "C1", "bar")
- ux-ai06: "the hours by Monday noon" (searched for "payroll", "overtime")
- ux-ak06: "payroll biweekly" (no search in the note)
- ux-aq10: "layoff plan" (no search in the note)

Expected links to an existing node, (a), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i90 "job 3260455"): not linked

Expected links to an existing node, (b), not linked (2):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i36 "AL-6061-BAR-2"): not linked; searches: "Rack C", "rack", "titanium", "Brightline", "C1", "bar"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i14 "HYDMECH"): not linked; searches: "Hyd-Mech", "band saw"

Expected links to an existing node, (c), not linked (0):

- none

Where the recurring names landed (14):

- "CNC 1" under work center (has a row)
- "CNC 2" under work center (has a row)
- "coolant concentration on CNC 1" under problem (unlabelled)
- "CNC 2 warm-up problem" under problem (has a row)
- "Rack C" under storage place (unwanted)
- "C1" under storage place (unwanted)
- "C2" under storage place (unwanted)
- "Exatron burr problem" under problem (unwanted)
- "brightline price hold" under commitment (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under temporary worker, employee (valid without a row)
- "extending Kayla's temp assignment" under decision (unlabelled)
- "three saw blades" under purchase order (unlabelled)
- "Corvane Medical" under customer (valid without a row)

Re-flagged nodes (3):

- ux-ad15 "C1" (storage place): none by score; true no row
- ux-ad15 "C2" (storage place): none by score; true no row
- ux-ak06 "payroll" (department): none by score; true no row

Worker's nodes with a row still unflagged at the end (1):

- "Brightline's PO" (customer purchase order; sales_order:51036)

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (1):

- "the Hyd-Mech blade" i53 (equipment:saw-blade) after i41 (seeded)

Links to a seeded node the key does not expect (19):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW" (work_center:saw)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-m01: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-aa05: "SHIPPING" (work_center:shipping)
- ux-ac13: "Brightline Medical" (customer:brightline)
- ux-af04: "Exatron" (customer:exatron)
- ux-aj09: "FL-TOYOTA" (equipment:fl-toyota)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (58):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in person (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" in person (1 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "Foster" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "new HILL pin gage set" in equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage set" in equipment (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (8 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota" (1 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (9 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC" (6 matches): plain rank 5, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" in person (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" in person (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in work center (6 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "bar" (3 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "bar" (3 matches): plain rank 3, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj02 mssql:dbo_Customer:EXATRON: search "Exatron" (2 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (2 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (4 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" in company (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-an02 mssql:dbo_Customer:EXATRON: search "price increase Exatron" (4 matches): plain rank 1, jev rank -; linked
- ux-ao12 mssql:dbo_Customer:EXATRON: search "Exatron" (4 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" (7 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "band saw" (2 matches): plain rank 2, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_relate: 12

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (1):

- ux-al04 "Brightline's PO" (customer purchase order): flagged none by score; true trade; scores production 0.09, people 0.03, trade 0.32; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (55):

- "CNC 1" is under work center; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under work center; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under work center; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under work center; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under work center; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under work center; its row work_center:deburr wants Work Center
- "FINAL INSP" is under work center; its row work_center:final insp wants Work Center
- "INSPECT-2" is under work center; its row work_center:inspect-2 wants Work Center
- "SAW" is under work center; its row work_center:saw wants Work Center
- "SHIPPING" is under work center; its row work_center:shipping wants Work Center
- "Blaser" is under vendor; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under vendor; its row vendor:hangster wants Vendor
- "HILL" is under vendor; its row vendor:hill wants Vendor
- "Hyd-Mech" is under vendor; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under vendor; its row vendor:johnh wants Vendor
- "Master Fluid" is under vendor; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under vendor; its row vendor:metalsup wants Vendor
- "Staffmark" is under vendor; its row vendor:staffmrk wants Vendor
- "Aetrium" is under customer; its row customer:aetrium wants Customer
- "Brightline Medical" is under customer; its row customer:brightline wants Customer
- "BSE" is under customer; its row customer:bse wants Customer
- "Cohu" is under customer; its row customer:cohu-ca wants Customer
- "Exatron" is under customer; its row customer:exatron wants Customer
- "Montana Instruments" is under customer; its row customer:montana wants Customer
- "Toro" is under customer; its row customer:toro wants Customer
- "Alexander Ruiz" is under employee; its row employee:alexr wants Employee
- "John Fraley" is under employee; its row employee:fraj wants Employee
- "Karl Moberg" is under employee; its row employee:karlm wants Employee
- "Brian Lowe" is under employee; its row employee:lowb wants Employee
- "Lucas Petit" is under employee; its row employee:lucasp wants Employee
- "Diep Nguyen" is under employee; its row employee:ngdt wants Employee
- "Diep Nguyen" is under employee; its row employee:ngud wants Employee
- "Tomas Reyes" is under employee; its row employee:reyt wants Employee
- "Marisol Vega" is under employee; its row employee:vegm wants Employee
- "4140-BAR-1.25" is under material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under material; its row material:ti-bar-1 wants Material
- "FL-HYSTER" is under equipment; its row equipment:fl-hyster wants Equipment
- "FL-TOYOTA" is under equipment; its row equipment:fl-toyota wants Equipment
- "GAGE-PIN-OLD" is under equipment; its row equipment:gage-pin-old wants Equipment
- "SAW-BLADE" is under equipment; its row equipment:saw-blade wants Equipment
- "AET-BRG-HSG" is under part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under part; its row material:toro-shaft-7 wants Material
- "the Hyd-Mech blade" is under equipment; its row equipment:saw-blade wants Equipment
- "job 3260356" is under production job; its row job:3260356 wants Job
- "job 3260372" is under certified job; its row job:3260372 wants Job
- "3260357" is under production job; its row job:3260357 wants Job
- "CNC 2 warm-up problem" is under problem; its row maintenance:1 wants Maintenance Issue
- "job 3260410" is under production job; its row job:3260410 wants Job
- "Brightline's PO" is under customer purchase order; its row sales_order:51036 wants Sales Order
- "job 3260455" is under certified job; its row job:3260455 wants Job

Notes where the worker made no call (0):

- none

Nodes by class: agent 1, commitment 5, event 4, resource 4, decision 10, action 2, person 0, employee 13, temporary worker 2, company 1, customer 9, vendor 10, department 3, work center 10, equipment 7, material 3, part 6, storage place 3, order 0, sales order 0, purchase order 1, customer purchase order 2, production job 3, certified job 2, job step 0, work done 0, problem 6.

The class tree nocap-2 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - person: 0
        - employee: 13
        - temporary worker: 2
    - company: 1
        - customer: 9
        - vendor: 10
    - department: 3
- commitment: 5
    - order: 0
        - sales order: 0
        - purchase order: 1
        - customer purchase order: 2
    - production job: 3
        - certified job: 2
    - job step: 0
- event: 4
    - decision: 10
    - action: 2
        - work done: 0
    - problem: 6
- resource: 4
    - work center: 10
    - equipment: 7
    - material: 3
    - part: 6
    - storage place: 3

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (13):

- Organization
- Customer
- Vendor
- Employee
- Job
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch
- Equipment
- Material
- Work Center

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (1):

- "Kayla": temporary worker + employee

Nodes that have a row and sit under a grown subclass of its class (2):

- "job 3260372" is an instance of certified job; its row job:3260372 is of Job
- "job 3260455" is an instance of certified job; its row job:3260455 is of Job

Relationships between instances, each with how it stands against the source (87):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- marker-4: "Grazzalt" [covers setups until is trained] "Traernax Lindqvist"; "Grazzalt" depends on "Traernax Lindqvist" -> not judged
- marker-5: "the Hyd-Mech blade" [is the blade on] "SAW" -> not judged
- marker-5: "the Hyd-Mech blade" [goes back to for resharpening] "Breskund" -> not judged
- ux-note 13: "job 3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "job 3260356" [makes] "EPP-D98-1-A" -> not judged
- ux-note 13: "job 3260356" [waits on] "INSPECT-2"; "job 3260356" depends on "INSPECT-2" -> not judged
- ux-note 13: "Alexander Ruiz" [reported a backup on] "INSPECT-2" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-note 14: "Exatron" [wants the next batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "INSPECT-2" [is down until the recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "Lucas Petit" [reported the downtime of] "INSPECT-2" (through Time_Punch 3) -> agrees
- ux-t06: "job 3260372" [is a job for] "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is sold to] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog for] "Exatron"; "Exatron" depends on "Lucas Petit" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is the purchase order placed by] "Toro" -> not judged
- ux-w11: "PO 4471" [is to be rushed ahead of the work for] "BSE" -> not judged
- ux-y02: "HILL" [invoiced at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-y02: "accounting" [is asking about the invoice from] "HILL" -> not judged
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z01: "3260357" [is a job for] "Exatron" -> not judged
- ux-z04: "new HILL set" [is in use at] "INSPECT-2" -> not judged
- ux-z04: "new HILL set" [is supplied by] "HILL" -> not judged
- ux-z04: "new HILL set" [takes over at INSPECT-2 from] "GAGE-PIN-OLD" -> not judged
- ux-z05: "thanksgiving closure" [moves pickups to Wednesday at] "SHIPPING" -> not judged
- ux-aa03: "coolant concentration on CNC 1" [is a problem on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [happened at] "SHIPPING" -> not judged
- ux-aa05: "forklift near miss" [involved] "FL-TOYOTA" -> not judged
- ux-aa05: "the beeper" [is a problem on] "FL-TOYOTA" -> not judged
- ux-aa05: "the beeper" [was not working at] "forklift near miss" -> not judged
- ux-aa14: "Marisol Vega" [is out the week of November 16, covered by] "Brian Lowe"; "Marisol Vega" depends on "Brian Lowe" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "Diep Nguyen" [heard the grinding on] "CNC 2" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "CNC 2" [waits on] "replacement bearing"; "CNC 2" depends on "replacement bearing" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [is to be fixed by] "replacement bearing"; "CNC 2 warm-up problem" depends on "replacement bearing" -> not judged
- ux-ab05: "Exatron" [placed the repeat order for] "3260357" -> not judged
- ux-ab05: "3260357" [needs] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25" -> not judged
- ux-ac13: "Rack C" [is now split into] "C1" -> not judged
- ux-ac13: "Rack C" [is now split into] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ac13: "TI-BAR-1" [is for] "Brightline Medical" (Material.Customer of TI-BAR-1 is empty) -> the column is empty
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Diep Nguyen" [says Tomas can run setups on his own from next Monday] "Tomas Reyes"; "Tomas Reyes" depends on "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1" -> not judged
- ux-ad15: "TI-BAR-1" [is stored in] "C2" -> not judged
- ux-ae15: "coolant dosing" [is the dosing for] "the new coolant"; "coolant dosing" depends on "the new coolant" -> not judged
- ux-af04: "Exatron burr problem" [is a burr problem on the work for] "Exatron" -> not judged
- ux-af04: "no layoffs" [answers the layoff question raised after] "Exatron burr problem" -> not judged
- ux-ag03: "job 3260410" [is a job for] "Exatron" -> not judged
- ux-ai04: "brightline price hold" [is a price hold promised by] "Brightline Medical" -> not judged
- ux-ai04: "brightline price hold" [is conditional on] "deliver the blanks by March"; "brightline price hold" depends on "deliver the blanks by March" -> not judged
- ux-ai04: "deliver the blanks by March" [is a delivery to] "Brightline Medical" -> not judged
- ux-ai04: "deliver the blanks by March" [is a delivery of] "BL-BLANK-100" -> not judged
- ux-ai04: "brightline price hold" [holds the unit price of] "BL-BLANK-100" -> not judged
- ux-ai06: "payroll" [needs] "the hours by Monday noon"; "payroll" depends on "the hours by Monday noon" -> not judged
- ux-aj02: "Exatron" [moved the due date of] "job 3260410" -> not judged
- ux-aj09: "forklift tire leak" [is a slow-leak problem on] "FL-TOYOTA" -> not judged
- ux-aj10: "Tomas Reyes" [passed] "his 90-day review" -> not judged
- ux-ak03: "first floaters shipped" [is a shipment to] "Exatron" -> not judged
- ux-ak03: "first floaters shipped" [is a partial shipment on] "job 3260410" -> not judged
- ux-ak06: "payroll biweekly" [is a switch of] "payroll" -> not judged
- ux-al04: "Brightline's PO" [is the purchase order placed by] "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is the purchase order behind] "job 3260455"; "job 3260455" depends on "Brightline's PO" -> not judged
- ux-al04: "job 3260455" [is a job for] "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is for 2,000 of] "BL-BLANK-100" -> not judged
- ux-al04: "Brightline's PO" [came in at the price held by] "brightline price hold" -> not judged
- ux-am02: "BL-BLANK-100" [are the blanks for] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp supplied by] "Staffmark" -> not judged
- ux-am06: "ending Andre's assignment" [ends the assignment of] "Andre" -> not judged
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is on this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is on the deburr bench this week instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the floater price for] "Exatron" -> not judged
- ux-an02: "exatron price increase" [raises the price of] "job 3260410" -> not judged
- ux-an15: "Kayla" [wants to get] "her forklift certification" -> not judged
- ux-ao04: "extending Kayla's temp assignment" [extends the temp assignment of] "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute by] "Exatron" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [is for] "SAW" -> not judged
- ux-aq10: "layoff plan" [is a layoff contingent on the volume of] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-ar02: "Corvane Medical" [wants 20 of] "20 sample parts" -> not judged
- ux-at03: "coffee maker broken" [is a breakdown problem on] "break room coffee maker" -> not judged
- ux-au13: "new mats" [are at] "CNC 3" -> not judged
- ux-av06: "owner retiring" [is a plan to sell] "the shop" -> not judged

Phrases used (70):

- is a job for (5)
- waits on (5)
- is a problem on (3)
- is stored in (3)
- is the purchase order placed by (2)
- needs (2)
- is now split into (2)
- is for (2)
- is quoted cheaper than (2)
- is the rehire's new record for the same person as (1)
- covers setups until is trained (1)
- is the blade on (1)
- goes back to for resharpening (1)
- makes (1)
- reported a backup on (1)
- wants the next batch of (1)
- is checking material for (1)
- is down until the recalibration of (1)
- reported the downtime of (1)
- is sold to (1)
- is on overtime to clear the backlog for (1)
- is to be rushed ahead of the work for (1)
- invoiced at the old price (1)
- is asking about the invoice from (1)
- is in use at (1)
- is supplied by (1)
- takes over at inspect-2 from (1)
- moves pickups to wednesday at (1)
- happened at (1)
- involved (1)
- was not working at (1)
- is out the week of november 16, covered by (1)
- heard the grinding on (1)
- is to be fixed by (1)
- placed the repeat order for (1)
- finished his first week on (1)
- says tomas can run setups on his own from next monday (1)
- is the dosing for (1)
- is a burr problem on the work for (1)
- answers the layoff question raised after (1)
- is a price hold promised by (1)
- is conditional on (1)
- is a delivery to (1)
- is a delivery of (1)
- holds the unit price of (1)
- moved the due date of (1)
- is a slow-leak problem on (1)
- passed (1)
- is a shipment to (1)
- is a partial shipment on (1)
- is a switch of (1)
- is the purchase order behind (1)
- is for 2,000 of (1)
- came in at the price held by (1)
- are the blanks for (1)
- is a temp supplied by (1)
- ends the assignment of (1)
- is on this week (1)
- is on the deburr bench this week instead of (1)
- raises the floater price for (1)
- raises the price of (1)
- wants to get (1)
- extends the temp assignment of (1)
- is a dispute by (1)
- is running (1)
- is a layoff contingent on the volume of (1)
- wants 20 of (1)
- is a breakdown problem on (1)
- are at (1)
- is a plan to sell (1)

Dependencies (17):

- marker-4: "Grazzalt" [covers setups until is trained] "Traernax Lindqvist"; "Grazzalt" depends on "Traernax Lindqvist"
- ux-note 13: "job 3260356" [waits on] "INSPECT-2"; "job 3260356" depends on "INSPECT-2"
- ux-m01: "INSPECT-2" [is down until the recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD"
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog for] "Exatron"; "Exatron" depends on "Lucas Petit"
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-aa14: "Marisol Vega" [is out the week of November 16, covered by] "Brian Lowe"; "Marisol Vega" depends on "Brian Lowe"
- ux-ab02: "CNC 2" [waits on] "replacement bearing"; "CNC 2" depends on "replacement bearing"
- ux-ab02: "CNC 2 warm-up problem" [is to be fixed by] "replacement bearing"; "CNC 2 warm-up problem" depends on "replacement bearing"
- ux-ab05: "3260357" [needs] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25"
- ux-ad03: "Diep Nguyen" [says Tomas can run setups on his own from next Monday] "Tomas Reyes"; "Tomas Reyes" depends on "Diep Nguyen"
- ux-ae15: "coolant dosing" [is the dosing for] "the new coolant"; "coolant dosing" depends on "the new coolant"
- ux-ai04: "brightline price hold" [is conditional on] "deliver the blanks by March"; "brightline price hold" depends on "deliver the blanks by March"
- ux-ai06: "payroll" [needs] "the hours by Monday noon"; "payroll" depends on "the hours by Monday noon"
- ux-al04: "Brightline's PO" [is the purchase order behind] "job 3260455"; "job 3260455" depends on "Brightline's PO"
- ux-aq10: "layoff plan" [is a layoff contingent on the volume of] "Exatron"; "layoff plan" depends on "Exatron"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (4):

- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog for] "Exatron"; "Exatron" depends on "Lucas Petit" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (1):

- ux-ac13: "TI-BAR-1" [is for] "Brightline Medical" (Material.Customer of TI-BAR-1 is empty)

Relationships a third table could hold, with no such row (10):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both)
- ux-note 13: "Alexander Ruiz" [reported a backup on] "INSPECT-2" (no Time_Punch row points at both)
- ux-aa14: "Marisol Vega" [is out the week of November 16, covered by] "Brian Lowe"; "Marisol Vega" depends on "Brian Lowe" (no Time_Punch row points at both)
- ux-ab02: "Diep Nguyen" [heard the grinding on] "CNC 2" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Diep Nguyen" [says Tomas can run setups on his own from next Monday] "Tomas Reyes"; "Tomas Reyes" depends on "Diep Nguyen" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is on the deburr bench this week instead of] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (20):

- marker-5: "the Hyd-Mech blade" [is the blade on] "SAW"
- marker-5: "the Hyd-Mech blade" [goes back to for resharpening] "Breskund"
- ux-z05: "thanksgiving closure" [moves pickups to Wednesday at] "SHIPPING"
- ux-ab02: "CNC 2" [waits on] "replacement bearing"; "CNC 2" depends on "replacement bearing"
- ux-ab02: "CNC 2 warm-up problem" [is to be fixed by] "replacement bearing"; "CNC 2 warm-up problem" depends on "replacement bearing"
- ux-ac13: "Rack C" [is now split into] "C1"
- ux-ac13: "Rack C" [is now split into] "C2"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1"
- ux-ad15: "TI-BAR-1" [is stored in] "C2"
- ux-ae15: "coolant dosing" [is the dosing for] "the new coolant"; "coolant dosing" depends on "the new coolant"
- ux-af04: "Exatron burr problem" [is a burr problem on the work for] "Exatron"
- ux-af04: "no layoffs" [answers the layoff question raised after] "Exatron burr problem"
- ux-ai04: "brightline price hold" [is a price hold promised by] "Brightline Medical"
- ux-ai04: "brightline price hold" [is conditional on] "deliver the blanks by March"; "brightline price hold" depends on "deliver the blanks by March"
- ux-ai04: "brightline price hold" [holds the unit price of] "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a slow-leak problem on] "FL-TOYOTA"
- ux-al04: "Brightline's PO" [came in at the price held by] "brightline price hold"
- ux-at03: "coffee maker broken" [is a breakdown problem on] "break room coffee maker"
- ux-au13: "new mats" [are at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (16):

- marker-5: created dbo_Maintenance 3, filed on "the Hyd-Mech blade" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "job 3260372" (certified job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "job 3260356" (production job): no node stands for that row
- ux-z04: created dbo_Maintenance 4, filed on "GAGE-PIN-OLD" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-z04: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-z05: updated dbo_Work_Center SHIPPING, filed on "SHIPPING" (work center): the node's own row
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration on CNC 1" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "the beeper" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (work center): the node's own row
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: created dbo_Purchase_Order 3, filed on "replacement bearing" (resource): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "job 3260410" (production job): no node stands for that row
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (purchase order): no node stands for that row
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker broken" (problem): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (8):

- ux-note 13: mssql:dbo_Job:3260356 is named by "job 3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "job 3260372" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "job 3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "job 3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "job 3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (2):

- ux-w11: mssql:dbo_Job:4471 may be meant by "PO 4471", which names 2 rows
- ux-w11: mssql:dbo_Sales_Order:51007 may be meant by "PO 4471", which names 2 rows

Expected links missing altogether (4):

- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (15):

- "year-end bonus pool" (decision): the bonus pool
- "the Hyd-Mech blade" (equipment): a second node for equipment:saw-blade, which i41 already stands for
- "break room fridge" (resource): break room fridge
- "holiday party" (event): holiday party
- "thanksgiving closure" (event): the note's own event
- "replacement bearing" (resource): the spindle bearing
- "Rack C" (storage place): rack C
- "C1" (storage place): rack C1
- "C2" (storage place): rack C2
- "the new coolant" (resource): the new coolant
- "Exatron burr problem" (problem): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "break room coffee maker" (resource): coffee maker
- "new mats" (equipment): the new mats

Unlabelled nodes (25):

- "accounting" (department, from ux-y02)
- "coolant concentration on CNC 1" (problem, from ux-aa03)
- "forklift near miss" (event, from ux-aa05)
- "the beeper" (problem, from ux-aa05)
- "HR" (department, from ux-aa07)
- "coolant dosing" (decision, from ux-ae15)
- "no layoffs" (decision, from ux-af04)
- "deliver the blanks by March" (commitment, from ux-ai04)
- "Saturday overtime at time and a half" (decision, from ux-ai06)
- "payroll" (department, from ux-ai06)
- "the hours by Monday noon" (commitment, from ux-ai06)
- "his 90-day review" (action, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (decision, from ux-ak06)
- "ending Andre's assignment" (decision, from ux-am06)
- "exatron price increase" (decision, from ux-an02)
- "her forklift certification" (commitment, from ux-an15)
- "extending Kayla's temp assignment" (decision, from ux-ao04)
- "exatron dispute" (event, from ux-ao12)
- "three saw blades" (purchase order, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "20 sample parts" (commitment, from ux-ar02)
- "coffee maker broken" (problem, from ux-at03)
- "owner retiring" (decision, from ux-av06)
- "the shop" (agent, from ux-av06)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (vendor; likely trade)
- "Traernax Lindqvist" (employee; likely people)
- "Grazzalt" (employee; likely people)
- "Breskund" (vendor; likely trade)
- "Glioxiomb Instruments" (customer; likely trade)
- "Darrin S." (employee; likely people)
- "new HILL set" (equipment; likely production)
- "Andre" (temporary worker; likely people)
- "Kayla" (temporary worker, employee; likely people)
- "Corvane Medical" (customer; likely trade)

Two nodes for one row (1):

- equipment:saw-blade: "SAW-BLADE" i41 (resolved) and "the Hyd-Mech blade" i53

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

- "CNC 2 warm-up problem" is an instance of problem; its row maintenance:1 is of Maintenance Issue
- "Brightline's PO" is an instance of customer purchase order; its row sales_order:51036 is of Sales Order

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-al04 "Brightline's PO" (customer purchase order): related none by score (production 0.09, people 0.03, trade 0.32); true trade

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (18):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (employee): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (employee): related people by the class node (); valid without a row
- marker-5 "Breskund" (vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (employee): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (resource): related production by score (production 0.56, people 0.04, trade 0.05); unwanted
- ux-z04 "new HILL set" (equipment): related production by the class node (); valid without a row
- ux-ab02 "replacement bearing" (resource): related production by score (people 0.05, production 0.63, trade 0.37); unwanted
- ux-ae15 "the new coolant" (resource): related production by score (people 0.03, production 0.61, trade 0.18); unwanted
- ux-af04 "Exatron burr problem" (problem): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (temporary worker): related people by score (production 0.04, people 0.51, trade 0.05); valid without a row
- ux-an15 "Kayla" (person): related people by score (people 0.8, production 0.05, trade 0.06); valid without a row
- ux-aq12 "Corvane Medical" (customer): related trade by the class node (); valid without a row
- ux-at03 "break room coffee maker" (resource): related production by score (people 0.04, production 0.71, trade 0.09); unwanted
- ux-au13 "new mats" (equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (16):

- marker-5: created dbo_Maintenance 3, named i53: filed on i53 "the Hyd-Mech blade" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i60: filed on i60 "job 3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i56: filed on i56 "job 3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i40: filed on i40 "GAGE-PIN-OLD" (not a row the node is tied to)
- ux-z04: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-z05: updated dbo_Work_Center SHIPPING, named i10: filed on i10 "SHIPPING" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i66: filed on i66 "coolant concentration on CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i68: filed on i68 "the beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i2: filed on i2 "CNC 2" (the row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i70: filed on i70 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: created dbo_Purchase_Order 3, named i71: filed on i71 "replacement bearing" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i79: filed on i79 "job 3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i85: filed on i85 "forklift tire leak" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i98: filed on i98 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i103: filed on i103 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (0):

- none

New nodes with a likely relationship the caller never came back for (62):

- "CNC 1" (work center, from undefined; has a row)
- "CNC 3" (work center, from undefined; has a row)
- "CNC 4" (work center, from undefined; has a row)
- "CNC 5" (work center, from undefined; has a row)
- "DEBURR" (work center, from undefined; has a row)
- "FINAL INSP" (work center, from undefined; has a row)
- "SAW" (work center, from undefined; has a row)
- "Blaser" (vendor, from undefined; has a row)
- "Hangsterfer's" (vendor, from undefined; has a row)
- "HILL" (vendor, from undefined; has a row)
- "Hyd-Mech" (vendor, from undefined; has a row)
- "John Henry Foster" (vendor, from undefined; has a row)
- "Master Fluid" (vendor, from undefined; has a row)
- "Metal Supply Co" (vendor, from undefined; has a row)
- "Staffmark" (vendor, from undefined; has a row)
- "Aetrium" (customer, from undefined; has a row)
- "Brightline Medical" (customer, from undefined; has a row)
- "BSE" (customer, from undefined; has a row)
- "Cohu" (customer, from undefined; has a row)
- "Exatron" (customer, from undefined; has a row)
- "Montana Instruments" (customer, from undefined; has a row)
- "Toro" (customer, from undefined; has a row)
- "Alexander Ruiz" (employee, from undefined; has a row)
- "John Fraley" (employee, from undefined; has a row)
- "Karl Moberg" (employee, from undefined; has a row)
- "Brian Lowe" (employee, from undefined; has a row)
- "Lucas Petit" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Tomas Reyes" (employee, from undefined; has a row)
- "Marisol Vega" (employee, from undefined; has a row)
- "4140-BAR-1.25" (material, from undefined; has a row)
- "AL-6061-BAR-2" (material, from undefined; has a row)
- "TI-BAR-1" (material, from undefined; has a row)
- "FL-HYSTER" (equipment, from undefined; has a row)
- "FL-TOYOTA" (equipment, from undefined; has a row)
- "SAW-BLADE" (equipment, from undefined; has a row)
- "AET-BRG-HSG" (part, from undefined; has a row)
- "BL-BLANK-100" (part, from undefined; has a row)
- "COH-SKT-220" (part, from undefined; has a row)
- "EPP-D98-1-A" (part, from undefined; has a row)
- "EPP-D98-2-B" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Kvouskirk Metals" (vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (employee, from marker-4; valid without a row)
- "Grazzalt" (employee, from marker-4; valid without a row)
- "Breskund" (vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (customer, from marker-6; valid without a row)
- "Darrin S." (employee, from ux-note 14; valid without a row)
- "break room fridge" (resource, from ux-t01; unwanted)
- "PO 4471" (customer purchase order, from ux-w11; names more than one row)
- "3260357" (production job, from ux-z01; has a row)
- "new HILL set" (equipment, from ux-z04; valid without a row)
- "the new coolant" (resource, from ux-ae15; unwanted)
- "Exatron burr problem" (problem, from ux-af04; unwanted)
- "job 3260455" (certified job, from ux-al04; has a row)
- "Andre" (temporary worker, from ux-am06; valid without a row)
- "Kayla" (temporary worker, employee, from ux-an15; valid without a row)
- "Corvane Medical" (customer, from ux-aq12; valid without a row)
- "break room coffee maker" (resource, from ux-at03; unwanted)
- "new mats" (equipment, from ux-au13; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target; topped up and rechecked at 7","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup alarm (beeper) not working; forklift backed up without beeper during a near miss at the dock. Nobody hurt. Beeper tagged out. Maintenance to replace the beeper.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Diagnosed worn spindle bearing (Diep heard grinding at low RPM), not the warm-up routine. Replacement bearing ordered from the machine builder ~2026-11-10, about 10 days out; CNC 2 running at reduced speed until installed." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until the pin gage set (GAGE-PIN-OLD) is recalibrated; Exatron EPP-D98 parts waiting on this station." [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (0):

- none

Wrong-row changes (0):

- none

Rows changed with no label (9):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; old blade sent back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-z04: updated Work_Center INSPECT-2: Status "Down" -> "Up", Status_Note "Down until the pin gage set (GAGE-PIN-OLD) is recalibrated; Exatron EPP-D98 parts waiting on this station." -> ""
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-08","Description":"Old pin gauge set retired from INSPECT-2; replaced by new HILL pin gage set, in use from 2026-11-08","Status":"Closed"}
- ux-z05: updated Work_Center SHIPPING: Status_Note null -> "Closed Thanksgiving Thu 11/26 and Fri 11/27/2026; shipping pickups moved to Wed 11/25/2026."
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing - grinding at low RPM. Run at reduced speed until replacement bearing arrives (~2026-11-20)."
- ux-ab02: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"MACHBLDR","Description":"Replacement spindle bearing for CNC 2, from the machine builder; ~10 days out (~2026-11-20)","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire","Status":"Open"}
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (12):

- graph_relate {"a":"this note","b":"i19","dependency":"none","how":"is a pricing concern about the jobs for"} -> \
- graph_relate {"a":"i28","b":"this note","dependency":"none","how":"raised the losing-money-on-bearing-jobs concern in"} -> \
- graph_relate {"a":"customer","b":"part","dependency":"none","how":"complained about late"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_relate {"a":"part","b":"job step","dependency":"a depends on b","how":"are delivered late behind the scheduling of the inspection"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_relate {"a":"this note","b":"i15","how":"records the $1,840-a-year quarterly compressor-service quote from","dependency":"none"} -> \
- graph_relate {"a":"this note","b":"i32","dependency":"none","how":"sets the starting pay of"} -> \
- graph_relate {"a":"this note","b":"i69","dependency":"none","how":"is kept between supervisors and"} -> \
- graph_relate {"a":"this note","b":"i2","dependency":"none","how":"reports fewer setup errors on"} -> \
- graph_relate {"a":"i34","b":"i29","dependency":"a depends on b","how":"is out the week of November 16, Brian covers her shipping sign-off"} -> give \
- graph_relate {"a":"i23","b":"i79","dependency":"none","how":"sent the new order for"} -> i23 and i79 are already related in this note
- graph_relate {"a":"i23","b":"i79","dependency":"none","how":"will take partial shipments of"} -> i23 and i79 are already related in this note
- graph_relate {"a":"this note","b":"i100","how":"is a meeting with"} -> \

Caller calls refused (12):

- production_create_record {"data":{"Description":"Swapped the Hyd-Mech blade; old blade sent back to Breskund for resharpening","Equipment":"SAW-BLADE","Status":"Closed"},"entity":"dbo_Maintenance -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_read_records {"select":"Customer,Name","after":"r10","entity":"dbo_Customer"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- trade_read_records {"entity":"dbo_Customer","select":"Customer,Name","filter":"startswith(Name,'Gli')"} -> $filter query parameter is not well formed.
- production_create_record {"data":{"Description":"Backup alarm (beeper) not working; forklift backed up without beeper during a near miss at the dock. Nobody hurt. Beeper tagged out. Maintenance t -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i32"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- people_create_record {"data":{"Pay_Rate":21.5},"entity":"dbo_Employee","node":"i32"} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- trade_create_record {"entity":"dbo_Vendor","data":{"Vendor":"MACHBLDR","Name":"Machine builder","Status":"Active","Supplies":"CNC machine parts (spindle bearings)"}} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"TI-BAR-1"},"fields":{"Location":"Rack C1"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- trade_read_records {"entity":"dbo_Sales_Order","first":1,"after":"W3siRW50aXR5TmFtZSI6IlNhbGVzX09yZGVyIiwiRmllbGRWYWx1ZSI6NTEwMDcsIkRpcmVjdGlvbiI6MH1d"} -> Value cannot be null. (Parameter \u0027key\u0027)\n   at System.Collections.Generic.Dictionary\u00602.FindValue(TKey key)\n   at Azure.DataA
- production_read_records {"entity":"dbo_Job","filter":"Customer eq 'EXATRON'","first":1,"after":"W3siRW50aXR5TmFtZSI6IlNhbGVzX09yZGVyIiwiRmllbGRWYWx1ZSI6NTEwMDcsIkRpcmVjdGlvbiI6MH1d"} -> Value cannot be null. (Parameter \u0027key\u0027)\n   at System.Collections.Generic.Dictionary\u00602.FindValue(TKey key)\n   at Azure.DataA
- production_create_record {"data":{"Description":"Slow leak in the front left tire","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i85"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Break room coffee maker quit again.","Status":"Open"},"node":"i103","entity":"dbo_Maintenance"} -> Request validation failed: Invalid request body. Missing field in body: Opened.

Graph rules broken (0):

- none

## combo-1

New nodes made with no search for that name before it (3):

- ux-z04: "the new HILL set" (searched for "pin gage")
- ux-ab05: "the December 1 price increase" (searched for "3260357", "4140", "repeat order")
- ux-ag03: "the new order" (searched for "floater", "3260410")

Expected links to an existing node, (a), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i81 "3260455"): not linked

Expected links to an existing node, (b), not linked (2):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i36 "AL-6061-BAR-2"): not linked; searches: "Rack C", "C1", "C2", "titanium", "Brightline"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i14 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blade"

Expected links to an existing node, (c), not linked (0):

- none

Where the recurring names landed (14):

- "CNC 1" under work center (has a row)
- "CNC 2" under work center (has a row)
- "CNC 2 warm-up problem" under problem (has a row)
- "Rack C" under storage place (unwanted)
- "C1" under storage place (unwanted)
- "C2" under storage place (unwanted)
- "the Exatron burr problem" under problem (unlabelled)
- "Brightline price hold" under commitment (unwanted)
- "tomas injury" under event (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under employee, temporary worker (valid without a row)
- "Kayla extended" under decision (unlabelled)
- "saw blades ordered" under purchase order (unlabelled)
- "Corvane Medical" under customer (valid without a row)

Re-flagged nodes (3):

- ux-z05 "Skanduzz" (agent): none by score; true no row
- ux-ad15 "C1" (storage place): none by score; true no row
- ux-ad15 "C2" (storage place): none by score; true no row

Worker's nodes with a row still unflagged at the end (1):

- "Brightline's PO" (customer purchase order; sales_order:51036)

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (0):

- none

Links to a seeded node the key does not expect (21):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW" (work_center:saw)
- marker-5: "SAW-BLADE" (equipment:saw-blade)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-aa05: "SHIPPING" (work_center:shipping)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (52):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." (2 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage" (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (8 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" in equipment (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (6 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "BL-BLANK" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (4 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "STAFFMRK" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr" (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" (7 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (3 matches): plain rank 2, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" (3 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (2 matches): plain rank 2, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (3):

- graph_relate: 7
- graph_link_note: 9
- graph_link: 3

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (1):

- ux-al04 "Brightline's PO" (customer purchase order): flagged none by score; true trade; scores people 0.03, production 0.08, trade 0.4; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (54):

- "CNC 1" is under work center; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under work center; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under work center; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under work center; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under work center; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under work center; its row work_center:deburr wants Work Center
- "FINAL INSP" is under work center; its row work_center:final insp wants Work Center
- "INSPECT-2" is under work center; its row work_center:inspect-2 wants Work Center
- "SAW" is under work center; its row work_center:saw wants Work Center
- "SHIPPING" is under work center; its row work_center:shipping wants Work Center
- "Blaser" is under vendor; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under vendor; its row vendor:hangster wants Vendor
- "HILL" is under vendor; its row vendor:hill wants Vendor
- "Hyd-Mech" is under vendor; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under vendor; its row vendor:johnh wants Vendor
- "Master Fluid" is under vendor; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under vendor; its row vendor:metalsup wants Vendor
- "Staffmark" is under vendor; its row vendor:staffmrk wants Vendor
- "Aetrium" is under customer; its row customer:aetrium wants Customer
- "Brightline Medical" is under customer; its row customer:brightline wants Customer
- "BSE" is under customer; its row customer:bse wants Customer
- "Cohu" is under customer; its row customer:cohu-ca wants Customer
- "Exatron" is under customer; its row customer:exatron wants Customer
- "Montana Instruments" is under customer; its row customer:montana wants Customer
- "Toro" is under customer; its row customer:toro wants Customer
- "Alexander Ruiz" is under employee; its row employee:alexr wants Employee
- "John Fraley" is under employee; its row employee:fraj wants Employee
- "Karl Moberg" is under employee; its row employee:karlm wants Employee
- "Brian Lowe" is under employee; its row employee:lowb wants Employee
- "Lucas Petit" is under employee; its row employee:lucasp wants Employee
- "Diep Nguyen" is under employee; its row employee:ngdt wants Employee
- "Diep Nguyen" is under employee; its row employee:ngud wants Employee
- "Tomas Reyes" is under employee; its row employee:reyt wants Employee
- "Marisol Vega" is under employee; its row employee:vegm wants Employee
- "4140-BAR-1.25" is under material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under material; its row material:ti-bar-1 wants Material
- "FL-HYSTER" is under equipment; its row equipment:fl-hyster wants Equipment
- "FL-TOYOTA" is under equipment; its row equipment:fl-toyota wants Equipment
- "GAGE-PIN-OLD" is under equipment; its row equipment:gage-pin-old wants Equipment
- "SAW-BLADE" is under equipment; its row equipment:saw-blade wants Equipment
- "AET-BRG-HSG" is under part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under part; its row material:toro-shaft-7 wants Material
- "3260356" is under production job; its row job:3260356 wants Job
- "3260372" is under certified job; its row job:3260372 wants Job
- "3260357" is under production job; its row job:3260357 wants Job
- "CNC 2 warm-up problem" is under problem; its row maintenance:1 wants Maintenance Issue
- "3260410" is under production job; its row job:3260410 wants Job
- "3260455" is under certified job; its row job:3260455 wants Job
- "Brightline's PO" is under customer purchase order; its row sales_order:51036 wants Sales Order

Notes where the worker made no call (0):

- none

Nodes by class: agent 1, commitment 6, event 4, resource 2, decision 7, action 0, person 1, employee 12, temporary worker 2, company 1, customer 9, vendor 10, department 0, work center 10, equipment 6, material 3, part 6, storage place 3, order 0, sales order 2, purchase order 1, customer purchase order 2, production job 3, certified job 2, job step 0, work done 0, problem 6.

The class tree combo-1 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - person: 1
        - employee: 12
        - temporary worker: 2
    - company: 1
        - customer: 9
        - vendor: 10
    - department: 0
- commitment: 6
    - order: 0
        - sales order: 2
        - purchase order: 1
        - customer purchase order: 2
    - production job: 3
        - certified job: 2
    - job step: 0
- event: 4
    - decision: 7
    - action: 0
        - work done: 0
    - problem: 6
- resource: 2
    - work center: 10
    - equipment: 6
    - material: 3
    - part: 6
    - storage place: 3

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (13):

- Organization
- Customer
- Vendor
- Employee
- Job
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch
- Equipment
- Material
- Work Center

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (1):

- "Kayla": employee + temporary worker

Nodes that have a row and sit under a grown subclass of its class (2):

- "3260372" is an instance of certified job; its row job:3260372 is of Job
- "3260455" is an instance of certified job; its row job:3260455 is of Job

Relationships between instances, each with how it stands against the source (83):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-4: "Grazzalt" [covers setups until trained] "Traernax Lindqvist"; "Grazzalt" depends on "Traernax Lindqvist" -> not judged
- marker-5: "SAW-BLADE" [is the blade on] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- marker-5: "SAW-BLADE" [is resharpened by] "Breskund"; "SAW-BLADE" depends on "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [is for] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [is backed up behind] "INSPECT-2"; "3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "Exatron" [wants an earlier batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "INSPECT-2" [is down until the recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m03: "Karl Moberg" [thinks we lose money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t06: "3260372" [is a job for] "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is a socket sold to] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-w05: "Lucas Petit" [is working overtime to clear the backlog for] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a purchase order from] "Toro" -> not judged
- ux-w11: "PO 4471" [is asked to be moved ahead of] "BSE" -> not judged
- ux-y02: "HILL" [invoiced at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z04: "the new HILL set" [is in use on] "INSPECT-2" -> not judged
- ux-z04: "the new HILL set" [is supplied by] "HILL" -> not judged
- ux-z04: "GAGE-PIN-OLD" [was the pin gage set on] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "GAGE-PIN-OLD" [was replaced by] "the new HILL set" -> not judged
- ux-z05: "Thanksgiving closure" [closes] "Skanduzz" -> not judged
- ux-z05: "Thanksgiving closure" [moves the shipping pickups at] "SHIPPING" -> not judged
- ux-aa03: "Coolant concentration" [is a problem on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [is a problem on] "FL-TOYOTA" -> not judged
- ux-aa05: "forklift near miss" [happened at] "SHIPPING" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for (week of November 16)] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" -> not judged
- ux-ab05: "Exatron" [placed] "the repeat order" -> not judged
- ux-ab05: "the repeat order" [is for] "3260357" -> not judged
- ux-ab05: "3260357" [is a job for] "Exatron" -> not judged
- ux-ab05: "4140-BAR-1.25" [is to be bought before] "the December 1 price increase" -> not judged
- ux-ab06: "two second-shift CNC operator openings" [are posted to cover the gap on] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings" -> not judged
- ux-ab06: "Diep Nguyen" [will train the first hire from] "two second-shift CNC operator openings" -> not judged
- ux-ac13: "Rack C" [is now split into] "C1" -> not judged
- ux-ac13: "Rack C" [is now split into] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas Reyes" [is cleared by to run setups on his own from next Monday] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1" -> not judged
- ux-ad15: "TI-BAR-1" [is stored in] "C2" -> not judged
- ux-af04: "the Exatron burr problem" [is a burr problem for] "Exatron" -> not judged
- ux-ag03: "the new order" [was placed by] "Exatron" -> not judged
- ux-ag03: "the new order" [stands behind] "3260410" -> not judged
- ux-ag03: "the new order" [is for 500 of] "EPP-D98-2-B" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron" -> not judged
- ux-ai04: "Brightline price hold" [is conditional on] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March" -> not judged
- ux-ai04: "Brightline Medical" [agreed to] "Brightline price hold" -> not judged
- ux-ai04: "Brightline price hold" [holds the unit price of] "BL-BLANK-100" -> not judged
- ux-ai04: "deliver the blanks by March" [is owed to] "Brightline Medical" -> not judged
- ux-ai04: "deliver the blanks by March" [is a delivery of] "BL-BLANK-100" -> not judged
- ux-aj02: "Exatron" [moved the due date of] "3260410" -> not judged
- ux-aj02: "Exatron" [will take partial shipments of] "the new order" -> not judged
- ux-ak03: "EPP-D98-2-B" [first 250 shipped to] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-al04: "3260455" [is a job for] "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is a purchase order from] "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [stands behind] "3260455" -> not judged
- ux-al04: "Brightline's PO" [is for 2,000 of] "BL-BLANK-100" -> not judged
- ux-al04: "Brightline's PO" [is at the price held by] "Brightline price hold" -> not judged
- ux-am06: "Andre" [is supplied by] "Staffmark" -> not judged
- ux-am06: "Andre let go" [ends the assignment of] "Andre" -> not judged
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is a back injury to] "Tomas Reyes" -> not judged
- ux-am12: "Tomas on light duty for two weeks" [is a light-duty restriction on] "Tomas Reyes" -> not judged
- ux-am12: "tomas injury" [leads to] "Tomas on light duty for two weeks"; "Tomas on light duty for two weeks" depends on "tomas injury" -> not judged
- ux-am15: "Tomas Reyes" [is working at this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is off this week instead of the saw] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the price for] "Exatron" -> not judged
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an15: "Kayla" [wants to get] "her forklift certification" -> not judged
- ux-ao04: "Kayla extended" [extends the assignment of] "Kayla" -> not judged
- ux-ao12: "Exatron" [is disputing] "the last invoice" -> not judged
- ux-aq01: "Diep Nguyen" [is running this afternoon] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "saw blades ordered" [is an order of blades for] "SAW" -> not judged
- ux-aq10: "layoff plan" [is contingent on a volume drop at] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "Kayla" [accepted] "the permanent job" -> not judged
- ux-av06: "owner retiring" [is a plan to sell] "Skanduzz" -> not judged

Phrases used (67):

- is a job for (5)
- is a problem on (4)
- is stored in (3)
- is for (2)
- waits on (2)
- is a purchase order from (2)
- is supplied by (2)
- is now split into (2)
- stands behind (2)
- quoted coolant cheaper than (2)
- is the rehire's new record for the same person as (1)
- is in early talks to buy (1)
- covers setups until trained (1)
- is the blade on (1)
- is resharpened by (1)
- is backed up behind (1)
- wants an earlier batch of (1)
- is checking material for (1)
- is down until the recalibration of (1)
- thinks we lose money on every bearing job for (1)
- is a socket sold to (1)
- is working overtime to clear the backlog for (1)
- is asked to be moved ahead of (1)
- invoiced at the old price (1)
- is waiting on (1)
- is in use on (1)
- was the pin gage set on (1)
- was replaced by (1)
- closes (1)
- moves the shipping pickups at (1)
- happened at (1)
- covers shipping sign-off for (week of november 16) (1)
- placed (1)
- is to be bought before (1)
- are posted to cover the gap on (1)
- will train the first hire from (1)
- finished his first week on (1)
- is cleared by to run setups on his own from next monday (1)
- is a burr problem for (1)
- was placed by (1)
- is for 500 of (1)
- is conditional on (1)
- agreed to (1)
- holds the unit price of (1)
- is owed to (1)
- is a delivery of (1)
- moved the due date of (1)
- will take partial shipments of (1)
- first 250 shipped to (1)
- is for 2,000 of (1)
- is at the price held by (1)
- ends the assignment of (1)
- is a back injury to (1)
- is a light-duty restriction on (1)
- leads to (1)
- is working at this week (1)
- is off this week instead of the saw (1)
- raises the price for (1)
- raises the price of (1)
- wants to get (1)
- extends the assignment of (1)
- is disputing (1)
- is running this afternoon (1)
- is an order of blades for (1)
- is contingent on a volume drop at (1)
- accepted (1)
- is a plan to sell (1)

Dependencies (11):

- marker-4: "Grazzalt" [covers setups until trained] "Traernax Lindqvist"; "Grazzalt" depends on "Traernax Lindqvist"
- marker-5: "SAW-BLADE" [is resharpened by] "Breskund"; "SAW-BLADE" depends on "Breskund"
- ux-note 13: "3260356" [is backed up behind] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "INSPECT-2" [is down until the recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD"
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ab06: "two second-shift CNC operator openings" [are posted to cover the gap on] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings"
- ux-ai04: "Brightline price hold" [is conditional on] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March"
- ux-am12: "tomas injury" [leads to] "Tomas on light duty for two weeks"; "Tomas on light duty for two weeks" depends on "tomas injury"
- ux-aq10: "layoff plan" [is contingent on a volume drop at] "Exatron"; "layoff plan" depends on "Exatron"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (5):

- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m03: "Karl Moberg" [thinks we lose money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)
- ux-w05: "Lucas Petit" [is working overtime to clear the backlog for] "Exatron" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (8):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both)
- ux-aa14: "Brian Lowe" [covers shipping sign-off for (week of November 16)] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [is cleared by to run setups on his own from next Monday] "Diep Nguyen" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is working at this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off this week instead of the saw] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (14):

- ux-z05: "Thanksgiving closure" [closes] "Skanduzz"
- ux-z05: "Thanksgiving closure" [moves the shipping pickups at] "SHIPPING"
- ux-ac13: "Rack C" [is now split into] "C1"
- ux-ac13: "Rack C" [is now split into] "C2"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1"
- ux-ad15: "TI-BAR-1" [is stored in] "C2"
- ux-ai04: "Brightline price hold" [is conditional on] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March"
- ux-ai04: "Brightline Medical" [agreed to] "Brightline price hold"
- ux-ai04: "Brightline price hold" [holds the unit price of] "BL-BLANK-100"
- ux-al04: "Brightline's PO" [is at the price held by] "Brightline price hold"
- ux-am12: "tomas injury" [is a back injury to] "Tomas Reyes"
- ux-am12: "tomas injury" [leads to] "Tomas on light duty for two weeks"; "Tomas on light duty for two weeks" depends on "tomas injury"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (17):

- marker-5: created dbo_Maintenance 3, filed on "SAW-BLADE" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (certified job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (production job): no node stands for that row
- ux-z04: created dbo_Maintenance 4, filed on "GAGE-PIN-OLD" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-z05: updated dbo_Work_Center SHIPPING, filed on "SHIPPING" (work center): the node's own row
- ux-aa03: created dbo_Maintenance 5, filed on "Coolant concentration" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "forklift near miss" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (work center): the node's own row
- ux-ab05: created dbo_Sales_Order 51041, filed on "the repeat order" (sales order): no node stands for that row
- ux-ag03: created dbo_Sales_Order 51042, filed on "the new order" (sales order): no node stands for that row
- ux-ag03: updated dbo_Job 3260410, filed on "3260410" (production job): no node stands for that row
- ux-aj02: updated dbo_Job 3260410, filed on "3260410" (production job): no node stands for that row
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260357, filed on "EPP-D98-2-B" (part): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 3, filed on "saw blades ordered" (purchase order): no node stands for that row
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker broken" (problem): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (8):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (2):

- ux-w11: mssql:dbo_Job:4471 may be meant by "PO 4471", which names 2 rows
- ux-w11: mssql:dbo_Sales_Order:51007 may be meant by "PO 4471", which names 2 rows

Expected links missing altogether (4):

- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (11):

- "Trirniox" (resource): Trirniox
- "break room fridge" (resource): break room fridge
- "holiday party" (event): holiday party
- "Thanksgiving closure" (event): the note's own event
- "Rack C" (storage place): rack C
- "C1" (storage place): rack C1
- "C2" (storage place): rack C2
- "Brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "tomas injury" (event): the note's own event
- "break room coffee maker" (equipment): coffee maker

Unlabelled nodes (21):

- "Skanduzz" (agent, from marker-1)
- "Coolant concentration" (problem, from ux-aa03)
- "forklift near miss" (problem, from ux-aa05)
- "the repeat order" (sales order, from ux-ab05)
- "the December 1 price increase" (event, from ux-ab05)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "the Exatron burr problem" (problem, from ux-af04)
- "the new order" (sales order, from ux-ag03)
- "deliver the blanks by March" (commitment, from ux-ai04)
- "payroll biweekly" (decision, from ux-ak06)
- "Andre let go" (decision, from ux-am06)
- "Tomas on light duty for two weeks" (decision, from ux-am12)
- "exatron price increase" (decision, from ux-an02)
- "her forklift certification" (commitment, from ux-an15)
- "Kayla extended" (decision, from ux-ao04)
- "the last invoice" (commitment, from ux-ao12)
- "saw blades ordered" (purchase order, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "coffee maker broken" (problem, from ux-at03)
- "the permanent job" (commitment, from ux-au04)
- "owner retiring" (decision, from ux-av06)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (vendor; likely trade)
- "Traernax Lindqvist" (employee; likely people)
- "Grazzalt" (employee; likely people)
- "Breskund" (vendor; likely trade)
- "Glioxiomb Instruments" (customer; likely trade)
- "Darrin S." (person; likely people)
- "the new HILL set" (equipment; likely production)
- "Andre" (temporary worker; likely people)
- "Kayla" (employee, temporary worker; likely people)
- "Corvane Medical" (customer; likely trade)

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

- "CNC 2 warm-up problem" is an instance of problem; its row maintenance:1 is of Maintenance Issue
- "Brightline's PO" is an instance of customer purchase order; its row sales_order:51036 is of Sales Order

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-al04 "Brightline's PO" (customer purchase order): related none by score (people 0.03, production 0.08, trade 0.4); true trade

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (14):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (employee): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (employee): related people by the class node (); valid without a row
- marker-5 "Breskund" (vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (person): related people by score (production 0.05, trade 0.08, people 0.85); valid without a row
- ux-t01 "break room fridge" (resource): related production by score (production 0.53, people 0.03, trade 0.05); unwanted
- ux-z04 "the new HILL set" (equipment): related production by the class node (); valid without a row
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (temporary worker): related people by score (production 0.05, people 0.53, trade 0.04); valid without a row
- ux-an15 "Kayla" (employee): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (company): related trade by the class node (); valid without a row
- ux-at03 "break room coffee maker" (equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (18):

- marker-5: created dbo_Maintenance 3, named i41: filed on i41 "SAW-BLADE" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, no node named: filed by key on i8 "INSPECT-2"
- ux-t06: updated dbo_Job 3260372, named i60: filed on i60 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i56: filed on i56 "3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i40: filed on i40 "GAGE-PIN-OLD" (not a row the node is tied to)
- ux-z05: updated dbo_Work_Center SHIPPING, named i10: filed on i10 "SHIPPING" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i65: filed on i65 "Coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i66: filed on i66 "forklift near miss" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i67: filed on i67 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i2: filed on i2 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i68: filed on i68 "the repeat order" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 51042, named i76: filed on i76 "the new order" (not a row the node is tied to)
- ux-ag03: updated dbo_Job 3260410, named i75: filed on i75 "3260410" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i75: filed on i75 "3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i79: filed on i79 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i46: filed on i46 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 3, named i92: filed on i92 "saw blades ordered" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i96: filed on i96 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (0):

- none

New nodes with a likely relationship the caller never came back for (58):

- "CNC 1" (work center, from undefined; has a row)
- "CNC 3" (work center, from undefined; has a row)
- "CNC 4" (work center, from undefined; has a row)
- "CNC 5" (work center, from undefined; has a row)
- "DEBURR" (work center, from undefined; has a row)
- "FINAL INSP" (work center, from undefined; has a row)
- "SAW" (work center, from undefined; has a row)
- "Blaser" (vendor, from undefined; has a row)
- "Hangsterfer's" (vendor, from undefined; has a row)
- "HILL" (vendor, from undefined; has a row)
- "Hyd-Mech" (vendor, from undefined; has a row)
- "John Henry Foster" (vendor, from undefined; has a row)
- "Master Fluid" (vendor, from undefined; has a row)
- "Metal Supply Co" (vendor, from undefined; has a row)
- "Staffmark" (vendor, from undefined; has a row)
- "Aetrium" (customer, from undefined; has a row)
- "Brightline Medical" (customer, from undefined; has a row)
- "BSE" (customer, from undefined; has a row)
- "Cohu" (customer, from undefined; has a row)
- "Exatron" (customer, from undefined; has a row)
- "Montana Instruments" (customer, from undefined; has a row)
- "Toro" (customer, from undefined; has a row)
- "Alexander Ruiz" (employee, from undefined; has a row)
- "John Fraley" (employee, from undefined; has a row)
- "Karl Moberg" (employee, from undefined; has a row)
- "Brian Lowe" (employee, from undefined; has a row)
- "Lucas Petit" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Tomas Reyes" (employee, from undefined; has a row)
- "Marisol Vega" (employee, from undefined; has a row)
- "4140-BAR-1.25" (material, from undefined; has a row)
- "AL-6061-BAR-2" (material, from undefined; has a row)
- "TI-BAR-1" (material, from undefined; has a row)
- "FL-HYSTER" (equipment, from undefined; has a row)
- "FL-TOYOTA" (equipment, from undefined; has a row)
- "AET-BRG-HSG" (part, from undefined; has a row)
- "BL-BLANK-100" (part, from undefined; has a row)
- "COH-SKT-220" (part, from undefined; has a row)
- "EPP-D98-1-A" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Kvouskirk Metals" (vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (employee, from marker-4; valid without a row)
- "Grazzalt" (employee, from marker-4; valid without a row)
- "Breskund" (vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (customer, from marker-6; valid without a row)
- "Darrin S." (person, from ux-note 14; valid without a row)
- "break room fridge" (resource, from ux-t01; unwanted)
- "PO 4471" (customer purchase order, from ux-w11; names more than one row)
- "3260357" (production job, from ux-z01; has a row)
- "the new HILL set" (equipment, from ux-z04; valid without a row)
- "the Exatron burr problem" (problem, from ux-af04; unlabelled)
- "3260455" (certified job, from ux-al04; has a row)
- "Andre" (temporary worker, from ux-am06; valid without a row)
- "Kayla" (employee, temporary worker, from ux-an15; valid without a row)
- "Corvane Medical" (customer, from ux-aq12; valid without a row)
- "break room coffee maker" (equipment, from ux-at03; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. Coolant topped up and rechecked at 7.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Near miss at the dock: Toyota forklift backed up without the backup beeper working. Nobody hurt. Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing; operator Diep Nguyen heard grinding at low RPM. Replacement bearing ordered from machine builder, about 10 days out." [the label: filed, change]
- ux-aq07: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge GAGE-PIN-OLD is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-ag03: updated Job 3260410: Sales_Order 51031 -> 51042
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (9):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped band saw blade on Hyd-Mech saw; old blade returned to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-08","Description":"Old pin gauge set retired from INSPECT-2 and replaced by new HILL pin gauge set, in use from 2026-11-08","Status":"Closed"}
- ux-z05: updated Work_Center SHIPPING: Status_Note null -> "Thanksgiving: plant closed Thu-Fri; shipping pickups move to Wednesday"
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until spindle bearing replaced; bearing on order, about 10 days out"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-HYSTER","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire","Status":"Open"}
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (19):

- graph_relate {"a":"part","b":"job step","dependency":"none","how":"came in late, apparently from how the shop schedules the"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_link_note {"how":"same matter: this suspect across-the-board scheduling issue would explain the INSPECT-2 delays behind Exatron's EPP-D98 parts","note":"ux-m01"} -> give \
- graph_link_note {"how":"same matter: another inspection backup, pointing to scheduling of the step rather than a one-off","note":"ux-note 13"} -> give \
- graph_relate {"a":"this note","b":"job step","dependency":"none","how":"blames the late cryo-optic parts on how the shop schedules the"} -> give \
- graph_link_note {"how":"same matter: another starting rate set between supervisors and HR","note":"marker-4"} -> give \
- graph_relate {"a":"this note","b":"i2","how":"reports fewer setup errors on","dependency":"none"} -> \
- graph_link {"node":"material","words":"titanium and aluminum bar"} -> this note is already linked to i37 \
- graph_relate {"a":"i33","b":"i3","how":"can run setups on his own from next Monday","dependency":"none"} -> i33 and i3 are already related in this note
- graph_link_note {"note":"ux-aa03","how":"same matter — sets the new dosing the concentration checks work to"} -> give \
- graph_link {"node":"event","words":"layoffs"} -> this note is already linked to i74 \
- graph_relate {"a":"i23","b":"i75","dependency":"none","how":"will take partial shipments of"} -> i23 and i75 are already related in this note
- graph_link_note {"how":"reports the first partial shipment after Exatron agreed to take partial shipments","note":"ux-aj02"} -> give \
- graph_link_note {"how":"reports first shipment of 250 of the 500 floaters on that order","note":"ux-ag03"} -> give \
- graph_link_note {"how":"follows up: puts the light-duty restriction to work at the deburr bench","note":"ux-am12"} -> give \
- graph_link {"node":"commitment","words":"forklift certification"} -> this note is already linked to i89 \
- graph_link_note {"note":"ux-aq12","how":"follows up: after the meeting about a possible order, Corvane wants 20 sample parts before placing it"} -> give \
- graph_relate {"b":"i88","how":"is a job for","a":"i97","dependency":"none"} -> i97 and i88 are already related in this note
- graph_link_note {"note":"marker-1","how":"bears on — both are the owners' confidential plans for the shop's future"} -> give \
- graph_relate {"b":"i32","dependency":"none","how":"records a lifting limit for","a":"this note"} -> \

Caller calls refused (13):

- people_create_record {"entity":"dbo_Employee","data":{"First_Name":"Traernax","Last_Name":"Lindqvist","Status":"Active","Hire_Date":"2026-11-02","Pay_Rate":23.75},"node":"i52"} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"entity":"dbo_Maintenance","data":{"Work_Center":"CNC 1","Status":"Closed","Description":"Coolant concentration on CNC 1 read 4 percent, below the 6 to 8 percent target. -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Near miss at the dock: Toyota forklift backed up without the backup beeper working. Nobody hurt. Beeper tagged out unti -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"}} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"entity":"dbo_Purchase_Order","node":"i67","data":{"Order_Date":"2026-11-10","Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder; abou -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Vendor":null,"Order_Date":"2026-11-10","Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder; about 10 days out","Status":"Open -> Request validation failed: Invalid value for field Vendor in request body.
- trade_create_record {"data":{"Sales_Order":51041,"Customer":"EXATRON","Order_Date":"2026-11-10","Status":"Open"},"entity":"dbo_Sales_Order","node":"i68"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_read_records {"after":"W3siRW50aXR5TmFtZSI6ImRib19NYXRlcmlhbCIsIkZpZWxkTmFtZSI6IkFMLTYwNjEtQkFSLTIiLCJEaXJlY3Rpb24iOjB9XQ==","entity":"dbo_Material","first":1} -> Pagination token is not well formed because AL-6061-BAR-2 is not valid.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i76"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_create_record {"entity":"dbo_Maintenance","data":{"Equipment":"FL-HYSTER","Description":"Slow leak in the front left tire","Status":"Open"},"node":"i79"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_read_records {"entity":"dbo_Employee","first":1,"select":"*"} -> Invalid field to be returned requested: *
- production_create_record {"data":{"Description":"Break room coffee maker quit again","Status":"Open"},"entity":"dbo_Maintenance","node":"i96"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_create_record {"node":"i88","data":{"First_Name":"Kayla","Status":"Active","Type":"Permanent","Hire_Date":"2026-12-01"},"entity":"dbo_Employee"} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.

Graph rules broken (0):

- none

## combo-2

New nodes made with no search for that name before it (7):

- ux-note 13: "job 3260356" (searched for "Alexander", "inspect", "Exatron", "EPP-D98-1-A")
- ux-y02: "accounting" (searched for "HILL", "gage pin")
- ux-z04: "the new HILL set" (searched for "pin gage", "pin gauge")
- ux-aa05: "the beeper" (searched for "forklift", "dock")
- ux-ac13: "C1" (searched for "Rack C", "titanium", "Brightline")
- ux-ac13: "C2" (searched for "Rack C", "titanium", "Brightline")
- ux-ar02: "20 sample parts" (searched for "Corvane")

Expected links to an existing node, (a), not linked (0):

- none

Expected links to an existing node, (b), not linked (3):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i36 "the aluminum"): not linked; searches: "Rack C", "titanium", "Brightline"
- ux-am06: mssql:dbo_Vendor:STAFFMRK (existing i18 "STAFFMRK"): not linked; searches: "Andre", "Staffmark", "assignment"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i14 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blade"

Expected links to an existing node, (c), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i91 "job 3260455"): not linked; searches: "Brightline", "blank"

Where the recurring names landed (14):

- "CNC 1" under work center (has a row)
- "CNC 2" under work center (has a row)
- "the CNC 2 warm-up problem" under problem (unlabelled)
- "Rack C" under storage place (unwanted)
- "C1" under storage place (unwanted)
- "C2" under storage place (unwanted)
- "the Exatron burr problem" under problem (unlabelled)
- "Brightline price hold" under commitment (unwanted)
- "strained his back" under event (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under temporary worker (valid without a row)
- "three saw blades" under purchase order, resource (unlabelled)
- "Corvane Medical" under customer (valid without a row)
- "Kayla accepted the permanent job" under decision (unlabelled)

Re-flagged nodes (5):

- ux-ad15 "Rack C" (storage place): none by score; true no row
- ux-ad15 "C1" (storage place): none by score; true no row
- ux-ad15 "C2" (storage place): none by score; true no row
- ux-ak06 "payroll" (department): none by score; true no row
- ux-am15 "light duty for two weeks" (decision): none by score; true no row

Worker's nodes with a row still unflagged at the end (2):

- "the dock" (storage place; work_center:shipping)
- "Brightline's PO" (customer purchase order; sales_order:51036)

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (2):

- "Hyd-Mech blade" i54 (equipment:saw-blade) after i41 (seeded)
- "the dock" i70 (work_center:shipping) after i10 (seeded)

Links to a seeded node the key does not expect (19):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "Hyd-Mech" (vendor:hydmech)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj09: "FL-TOYOTA" (equipment:fl-toyota)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (48):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in person (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" in part (2 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." (2 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage" in equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge" in equipment (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (6 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (4 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (3 matches): plain rank 2, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (3):

- graph_relate: 10
- graph_link: 3
- graph_link_note: 7

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (2):

- ux-aa05 "the dock" (storage place): flagged none by score; true production; scores people 0.05, production 0.27, trade 0.06; evidence production 0, people 0, trade 0
- ux-al04 "Brightline's PO" (customer purchase order): flagged none by score; true trade; scores production 0.08, people 0.03, trade 0.26; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (55):

- "CNC 1" is under work center; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under work center; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under work center; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under work center; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under work center; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under work center; its row work_center:deburr wants Work Center
- "FINAL INSP" is under work center; its row work_center:final insp wants Work Center
- "INSPECT-2" is under work center; its row work_center:inspect-2 wants Work Center
- "SAW" is under work center; its row work_center:saw wants Work Center
- "SHIPPING" is under work center; its row work_center:shipping wants Work Center
- "Blaser" is under vendor; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under vendor; its row vendor:hangster wants Vendor
- "HILL" is under vendor; its row vendor:hill wants Vendor
- "Hyd-Mech" is under vendor; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under vendor; its row vendor:johnh wants Vendor
- "Master Fluid" is under vendor; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under vendor; its row vendor:metalsup wants Vendor
- "Staffmark" is under vendor; its row vendor:staffmrk wants Vendor
- "Aetrium" is under customer; its row customer:aetrium wants Customer
- "Brightline Medical" is under customer; its row customer:brightline wants Customer
- "BSE" is under customer; its row customer:bse wants Customer
- "Cohu" is under customer; its row customer:cohu-ca wants Customer
- "Exatron" is under customer; its row customer:exatron wants Customer
- "Montana Instruments" is under customer; its row customer:montana wants Customer
- "Toro" is under customer; its row customer:toro wants Customer
- "Alexander Ruiz" is under employee; its row employee:alexr wants Employee
- "John Fraley" is under employee; its row employee:fraj wants Employee
- "Karl Moberg" is under employee; its row employee:karlm wants Employee
- "Brian Lowe" is under employee; its row employee:lowb wants Employee
- "Lucas Petit" is under employee; its row employee:lucasp wants Employee
- "Diep Nguyen" is under employee; its row employee:ngdt wants Employee
- "Diep Nguyen" is under employee; its row employee:ngud wants Employee
- "Tomas Reyes" is under employee; its row employee:reyt wants Employee
- "Marisol Vega" is under employee; its row employee:vegm wants Employee
- "4140-BAR-1.25" is under material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under material; its row material:ti-bar-1 wants Material
- "FL-HYSTER" is under equipment; its row equipment:fl-hyster wants Equipment
- "FL-TOYOTA" is under equipment; its row equipment:fl-toyota wants Equipment
- "GAGE-PIN-OLD" is under equipment; its row equipment:gage-pin-old wants Equipment
- "SAW-BLADE" is under equipment; its row equipment:saw-blade wants Equipment
- "AET-BRG-HSG" is under part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under part; its row material:toro-shaft-7 wants Material
- "Hyd-Mech blade" is under equipment; its row equipment:saw-blade wants Equipment
- "job 3260356" is under production job; its row job:3260356 wants Job
- "Job 3260372" is under certified job; its row job:3260372 wants Job
- "job 3260357" is under production job; its row job:3260357 wants Job
- "the dock" is under storage place; its row work_center:shipping wants Work Center
- "job 3260410" is under production job; its row job:3260410 wants Job
- "Brightline's PO" is under customer purchase order; its row sales_order:51036 wants Sales Order
- "job 3260455" is under production job; its row job:3260455 wants Job

Notes where the worker made no call (0):

- none

Nodes by class: agent 1, commitment 5, event 4, resource 9, decision 8, action 0, person 2, employee 10, temporary worker 2, company 1, customer 9, vendor 10, department 3, work center 10, equipment 6, material 3, part 6, storage place 4, order 0, sales order 2, purchase order 2, customer purchase order 2, production job 4, certified job 1, job step 0, work done 1, problem 6.

The class tree combo-2 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - person: 2
        - employee: 10
        - temporary worker: 2
    - company: 1
        - customer: 9
        - vendor: 10
    - department: 3
- commitment: 5
    - order: 0
        - sales order: 2
        - purchase order: 2
        - customer purchase order: 2
    - production job: 4
        - certified job: 1
    - job step: 0
- event: 4
    - decision: 8
    - action: 0
        - work done: 1
    - problem: 6
- resource: 9
    - work center: 10
    - equipment: 6
    - material: 3
    - part: 6
    - storage place: 4

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (13):

- Organization
- Customer
- Vendor
- Employee
- Job
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch
- Equipment
- Material
- Work Center

Hand classes with two or more grown counterparts (0):

- none

Grown classes with one instance or none (0):

- none

Classes with more than one parent (0):

- none

Nodes with more than one class (2):

- "replacement bearing": purchase order + resource
- "three saw blades": purchase order + resource

Nodes that have a row and sit under a grown subclass of its class (1):

- "Job 3260372" is an instance of certified job; its row job:3260372 is of Job

Relationships between instances, each with how it stands against the source (90):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-4: "Grazzalt" [covers setups until is trained] "Traernax Lindqvist" -> not judged
- marker-5: "Hyd-Mech blade" [is sent back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund" -> not judged
- ux-note 13: "job 3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "job 3260356" [makes part] "EPP-D98-1-A" -> not judged
- ux-note 13: "job 3260356" [waits on inspection at] "INSPECT-2"; "job 3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "Exatron" [wants an earlier batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "INSPECT-2" [is down until gauge is recalibrated] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-m01: "EPP-D98-1-A" [waits on inspection at] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on inspection at] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-t06: "Job 3260372" [is a job for] "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is sold to] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of work for] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a PO from] "Toro" -> not judged
- ux-w11: "PO 4471" [is to be rushed ahead of the work for] "BSE" -> not judged
- ux-y02: "HILL" [invoiced the shop for] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-y02: "accounting" [is asking about the invoice for] "GAGE-PIN-OLD" -> not judged
- ux-z01: "job 3260357" [is a job for] "Exatron" -> not judged
- ux-z01: "job 3260357" [waits on inspection at] "FINAL INSP"; "job 3260357" depends on "FINAL INSP" -> not judged
- ux-z04: "the new HILL set" [is the new pin gauge set in use on] "INSPECT-2" -> not judged
- ux-z04: "the new HILL set" [is a pin gauge set supplied by] "HILL" -> not judged
- ux-z04: "GAGE-PIN-OLD" [is retired and replaced by] "the new HILL set" -> not judged
- ux-z04: "GAGE-PIN-OLD" [was the pin gauge set on] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z05: "Thanksgiving closure" [closes] "the plant" -> not judged
- ux-z05: "shipping pickups" [move to Wednesday because of] "Thanksgiving closure" -> not judged
- ux-aa05: "the beeper" [is a problem on] "FL-TOYOTA" -> not judged
- ux-aa05: "FL-TOYOTA" [backs up at] "the dock" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "the CNC 2 warm-up problem" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "the CNC 2 warm-up problem" [is to be fixed with] "replacement bearing"; "the CNC 2 warm-up problem" depends on "replacement bearing" -> not judged
- ux-ab02: "CNC 2" [to run at reduced speed until the arrival of] "replacement bearing"; "CNC 2" depends on "replacement bearing" -> not judged
- ux-ab02: "Diep Nguyen" [heard the spindle grinding at low RPM on] "CNC 2" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab05: "Exatron" [placed] "the repeat order" -> not judged
- ux-ab05: "the repeat order" [is for] "job 3260357" -> not judged
- ux-ab05: "job 3260357" [needs] "4140-BAR-1.25"; "job 3260357" depends on "4140-BAR-1.25" -> not judged
- ux-ab06: "the gap" [left idle] "CNC 3" -> not judged
- ux-ab06: "the gap" [is to be covered by] "two second-shift CNC operator openings"; "the gap" depends on "two second-shift CNC operator openings" -> not judged
- ux-ab06: "Diep Nguyen" [will train the hire from] "two second-shift CNC operator openings" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ac13: "C1" [was split from] "Rack C" -> not judged
- ux-ac13: "C2" [was split from] "Rack C" -> not judged
- ux-ad03: "Tomas Reyes" [spent his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas Reyes" [is cleared by to run setups on his own from next Monday] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1" -> not judged
- ux-ad15: "TI-BAR-1" [is stored in] "C2" -> not judged
- ux-af04: "no plans for layoffs" [answers the layoff worry raised by] "the Exatron burr problem" -> not judged
- ux-af04: "the Exatron burr problem" [is a burr problem on parts for] "Exatron" -> not judged
- ux-ag03: "Exatron" [placed] "a new order for 500 floaters" -> not judged
- ux-ag03: "a new order for 500 floaters" [is for] "job 3260410" -> not judged
- ux-ag03: "job 3260410" [is a job for] "Exatron" -> not judged
- ux-ag03: "a new order for 500 floaters" [is an order for 500] "EPP-D98-2-B" -> not judged
- ux-ai04: "Brightline Medical" [agreed to] "Brightline price hold" -> not judged
- ux-ai04: "Brightline price hold" [is contingent on] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March" -> not judged
- ux-ai04: "Brightline price hold" [holds the unit price of] "BL-BLANK-100" -> not judged
- ux-ai04: "deliver the blanks by March" [is to deliver] "BL-BLANK-100" -> not judged
- ux-aj02: "Exatron" [moved the due date of (to December 12)] "a new order for 500 floaters" -> not judged
- ux-aj02: "Exatron" [will take partial shipments of] "job 3260410" -> not judged
- ux-aj09: "forklift tire leak" [is a slow tire leak on] "FL-TOYOTA" -> not judged
- ux-ak03: "EPP-D98-2-B" [first 250 shipped to] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-ak06: "payroll biweekly" [is a decision about] "payroll" -> not judged
- ux-al04: "Brightline's PO" [is a PO from] "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is an order for 2,000] "BL-BLANK-100" -> not judged
- ux-al04: "Brightline's PO" [is for] "job 3260455" -> not judged
- ux-al04: "job 3260455" [is a job for] "Brightline Medical" -> not judged
- ux-al04: "job 3260455" [is a job for 2,000] "BL-BLANK-100" -> not judged
- ux-al04: "Brightline's PO" [is priced under] "Brightline price hold" -> not judged
- ux-am02: "BL-BLANK-100" [is sold to] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is supplied by] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "strained his back" [is a strained back of] "Tomas Reyes" -> not judged
- ux-am12: "light duty for two weeks" [is light duty for] "Tomas Reyes" -> not judged
- ux-am12: "light duty for two weeks" [follows from] "strained his back"; "light duty for two weeks" depends on "strained his back" -> not judged
- ux-am15: "Tomas Reyes" [is on light duty at this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is off this week instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the floater price for] "Exatron" -> not judged
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-aq01: "running CNC 5 this afternoon" [is run by] "Diep Nguyen" -> not judged
- ux-aq01: "running CNC 5 this afternoon" [runs at] "CNC 5" -> not judged
- ux-aq07: "three saw blades" [is an order of saw blades for] "SAW" -> not judged
- ux-aq10: "layoff plan" [hinges on a drop in volume from] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-ar02: "Corvane Medical" [wants] "20 sample parts" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "the time clock" -> not judged
- ux-at03: "coffee maker quit again" [is a breakdown on] "break room coffee maker" -> not judged
- ux-au04: "Kayla" [accepted] "the permanent job" -> not judged
- ux-au04: "Kayla accepted the permanent job" [is the acceptance by] "Kayla" -> not judged
- ux-au04: "Kayla accepted the permanent job" [is the acceptance of] "the permanent job" -> not judged
- ux-aw10: "no lifting over 20 pounds for two weeks" [is a lifting limit for] "Diep Nguyen" -> not judged

Phrases used (73):

- is a job for (5)
- waits on inspection at (4)
- is for (3)
- is stored in (3)
- is sold to (2)
- is a po from (2)
- is a problem on (2)
- placed (2)
- was split from (2)
- quoted coolant cheaper than (2)
- is the rehire's new record for the same person as (1)
- is in early talks to buy (1)
- covers setups until is trained (1)
- is sent back to for resharpening (1)
- makes part (1)
- wants an earlier batch of (1)
- is checking material for (1)
- is down until gauge is recalibrated (1)
- is on overtime to clear the backlog of work for (1)
- is to be rushed ahead of the work for (1)
- invoiced the shop for (1)
- is asking about the invoice for (1)
- is the new pin gauge set in use on (1)
- is a pin gauge set supplied by (1)
- is retired and replaced by (1)
- was the pin gauge set on (1)
- closes (1)
- move to wednesday because of (1)
- backs up at (1)
- covers shipping sign-off for (1)
- is to be fixed with (1)
- to run at reduced speed until the arrival of (1)
- heard the spindle grinding at low rpm on (1)
- needs (1)
- left idle (1)
- is to be covered by (1)
- will train the hire from (1)
- spent his first week on (1)
- is cleared by to run setups on his own from next monday (1)
- answers the layoff worry raised by (1)
- is a burr problem on parts for (1)
- is an order for 500 (1)
- agreed to (1)
- is contingent on (1)
- holds the unit price of (1)
- is to deliver (1)
- moved the due date of (to december 12) (1)
- will take partial shipments of (1)
- is a slow tire leak on (1)
- first 250 shipped to (1)
- is a decision about (1)
- is an order for 2,000 (1)
- is a job for 2,000 (1)
- is priced under (1)
- is supplied by (1)
- is a strained back of (1)
- is light duty for (1)
- follows from (1)
- is on light duty at this week (1)
- is off this week instead of (1)
- raises the floater price for (1)
- raises the price of (1)
- is run by (1)
- runs at (1)
- is an order of saw blades for (1)
- hinges on a drop in volume from (1)
- wants (1)
- is posted next to (1)
- is a breakdown on (1)
- accepted (1)
- is the acceptance by (1)
- is the acceptance of (1)
- is a lifting limit for (1)

Dependencies (13):

- marker-5: "Hyd-Mech blade" [is sent back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-note 13: "job 3260356" [waits on inspection at] "INSPECT-2"; "job 3260356" depends on "INSPECT-2"
- ux-m01: "INSPECT-2" [is down until gauge is recalibrated] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD"
- ux-m01: "EPP-D98-1-A" [waits on inspection at] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on inspection at] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-z01: "job 3260357" [waits on inspection at] "FINAL INSP"; "job 3260357" depends on "FINAL INSP"
- ux-ab02: "the CNC 2 warm-up problem" [is to be fixed with] "replacement bearing"; "the CNC 2 warm-up problem" depends on "replacement bearing"
- ux-ab02: "CNC 2" [to run at reduced speed until the arrival of] "replacement bearing"; "CNC 2" depends on "replacement bearing"
- ux-ab05: "job 3260357" [needs] "4140-BAR-1.25"; "job 3260357" depends on "4140-BAR-1.25"
- ux-ab06: "the gap" [is to be covered by] "two second-shift CNC operator openings"; "the gap" depends on "two second-shift CNC operator openings"
- ux-ai04: "Brightline price hold" [is contingent on] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March"
- ux-am12: "light duty for two weeks" [follows from] "strained his back"; "light duty for two weeks" depends on "strained his back"
- ux-aq10: "layoff plan" [hinges on a drop in volume from] "Exatron"; "layoff plan" depends on "Exatron"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (4):

- ux-m01: "EPP-D98-1-A" [waits on inspection at] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on inspection at] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of work for] "Exatron" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced the shop for] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (9):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both)
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both)
- ux-ab02: "Diep Nguyen" [heard the spindle grinding at low RPM on] "CNC 2" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [spent his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [is cleared by to run setups on his own from next Monday] "Diep Nguyen" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on light duty at this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off this week instead of] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (20):

- marker-5: "Hyd-Mech blade" [is sent back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-z05: "Thanksgiving closure" [closes] "the plant"
- ux-z05: "shipping pickups" [move to Wednesday because of] "Thanksgiving closure"
- ux-aa05: "FL-TOYOTA" [backs up at] "the dock"
- ux-ab02: "the CNC 2 warm-up problem" [is to be fixed with] "replacement bearing"; "the CNC 2 warm-up problem" depends on "replacement bearing"
- ux-ab02: "CNC 2" [to run at reduced speed until the arrival of] "replacement bearing"; "CNC 2" depends on "replacement bearing"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ac13: "C1" [was split from] "Rack C"
- ux-ac13: "C2" [was split from] "Rack C"
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1"
- ux-ad15: "TI-BAR-1" [is stored in] "C2"
- ux-ai04: "Brightline Medical" [agreed to] "Brightline price hold"
- ux-ai04: "Brightline price hold" [is contingent on] "deliver the blanks by March"; "Brightline price hold" depends on "deliver the blanks by March"
- ux-ai04: "Brightline price hold" [holds the unit price of] "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a slow tire leak on] "FL-TOYOTA"
- ux-al04: "Brightline's PO" [is priced under] "Brightline price hold"
- ux-am12: "strained his back" [is a strained back of] "Tomas Reyes"
- ux-am12: "light duty for two weeks" [follows from] "strained his back"; "light duty for two weeks" depends on "strained his back"
- ux-as08: "holiday schedule" [is posted next to] "the time clock"
- ux-at03: "coffee maker quit again" [is a breakdown on] "break room coffee maker"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (18):

- marker-5: created dbo_Maintenance 3, filed on "Hyd-Mech blade" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "Job 3260372" (certified job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "job 3260356" (production job): no node stands for that row
- ux-z04: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-aa03: created dbo_Maintenance 4, filed on "CNC 1" (work center): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 5, filed on "the beeper" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "the CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: created dbo_Purchase_Order 3, filed on "replacement bearing" (purchase order, resource): no node stands for that row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (work center): the node's own row
- ux-ab05: created dbo_Sales_Order 51041, filed on "the repeat order" (sales order): no node stands for that row
- ux-ab05: updated dbo_Job 3260357, filed on "job 3260357" (production job): no node stands for that row
- ux-ag03: created dbo_Sales_Order 51042, filed on "a new order for 500 floaters" (sales order): no node stands for that row
- ux-ag03: updated dbo_Job 3260410, filed on "job 3260410" (production job): no node stands for that row
- ux-aj02: updated dbo_Job 3260410, filed on "job 3260410" (production job): no node stands for that row
- ux-aj09: created dbo_Maintenance 6, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260357, filed on "EPP-D98-2-B" (part): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (purchase order, resource): no node stands for that row

Expected links with the right oracle relationship and no resolved key (7):

- ux-note 13: mssql:dbo_Job:3260356 is named by "job 3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "Job 3260372" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "job 3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "job 3260357" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "job 3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "job 3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "job 3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (2):

- ux-w11: mssql:dbo_Job:4471 may be meant by "PO 4471", which names 2 rows
- ux-w11: mssql:dbo_Sales_Order:51007 may be meant by "PO 4471", which names 2 rows

Expected links missing altogether (6):

- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ab02: mssql:dbo_Maintenance:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-am06: mssql:dbo_Vendor:STAFFMRK
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (17):

- "Trirniox" (resource): Trirniox
- "Hyd-Mech blade" (equipment): a second node for equipment:saw-blade, which i41 already stands for
- "break room fridge" (resource): break room fridge
- "holiday party" (event): holiday party
- "Thanksgiving closure" (event): the note's own event
- "the dock" (storage place): a second node for work_center:shipping, which i10 already stands for
- "replacement bearing" (purchase order, resource): the spindle bearing
- "Rack C" (storage place): rack C
- "C1" (storage place): rack C1
- "C2" (storage place): rack C2
- "the new coolant" (resource): the new coolant
- "Brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "strained his back" (event): the note's own event
- "holiday schedule" (resource): holiday schedule
- "the time clock" (resource): time clock
- "break room coffee maker" (resource): coffee maker

Unlabelled nodes (27):

- "Skanduzz" (agent, from marker-1)
- "accounting" (department, from ux-y02)
- "the plant" (resource, from ux-z05)
- "shipping pickups" (event, from ux-z05)
- "the beeper" (problem, from ux-aa05)
- "HR" (department, from ux-aa07)
- "the CNC 2 warm-up problem" (problem, from ux-ab02)
- "the repeat order" (sales order, from ux-ab05)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "the gap" (problem, from ux-ab06)
- "the Exatron burr problem" (problem, from ux-af04)
- "no plans for layoffs" (decision, from ux-af04)
- "a new order for 500 floaters" (sales order, from ux-ag03)
- "deliver the blanks by March" (commitment, from ux-ai04)
- "payroll" (department, from ux-ai06)
- "payroll biweekly" (decision, from ux-ak06)
- "light duty for two weeks" (decision, from ux-am12)
- "exatron price increase" (decision, from ux-an02)
- "running CNC 5 this afternoon" (work done, from ux-aq01)
- "three saw blades" (purchase order, resource, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "20 sample parts" (commitment, from ux-ar02)
- "coffee maker quit again" (problem, from ux-at03)
- "the permanent job" (commitment, from ux-au04)
- "Kayla accepted the permanent job" (decision, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "no lifting over 20 pounds for two weeks" (decision, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (vendor; likely trade)
- "Traernax Lindqvist" (employee; likely people)
- "Grazzalt" (person; likely people)
- "Breskund" (vendor; likely trade)
- "Glioxiomb Instruments" (customer; likely trade)
- "Darrin S." (person; likely people)
- "the new HILL set" (equipment; likely production)
- "Andre" (temporary worker; likely people)
- "Kayla" (temporary worker; likely people)
- "Corvane Medical" (customer; likely trade)

Two nodes for one row (2):

- work_center:shipping: "SHIPPING" i10 (resolved) and "the dock" i70
- equipment:saw-blade: "SAW-BLADE" i41 (resolved) and "Hyd-Mech blade" i54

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

- "the dock" is an instance of storage place; its row work_center:shipping is of Work Center
- "Brightline's PO" is an instance of customer purchase order; its row sales_order:51036 is of Sales Order

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (2):

- ux-aa05 "the dock" (storage place): related none by score (people 0.05, production 0.27, trade 0.06); true production
- ux-al04 "Brightline's PO" (customer purchase order): related none by score (production 0.08, people 0.03, trade 0.26); true trade

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (16):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (employee): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (person): related people by score (people 0.9, trade 0.03, production 0.03); valid without a row
- marker-5 "Breskund" (vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (person): related people by score (people 0.87, production 0.05, trade 0.1); valid without a row
- ux-t01 "break room fridge" (resource): related production by score (people 0.03, production 0.51, trade 0.04); unwanted
- ux-z04 "the new HILL set" (equipment): related production by the class node (); valid without a row
- ux-ab02 "replacement bearing" (purchase order, resource): related trade by the class node (); unwanted
- ux-ae15 "the new coolant" (resource): related production by score (production 0.62, people 0.03, trade 0.15); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (temporary worker): related people by score (production 0.07, people 0.54, trade 0.04); valid without a row
- ux-an15 "Kayla" (person): related people by score (trade 0.05, people 0.84, production 0.04); valid without a row
- ux-aq12 "Corvane Medical" (customer): related trade by the class node (); valid without a row
- ux-at03 "break room coffee maker" (resource): related production by score (production 0.7, people 0.06, trade 0.07); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (18):

- marker-5: created dbo_Maintenance 3, named i54: filed on i54 "Hyd-Mech blade" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i61: filed on i61 "Job 3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i57: filed on i57 "job 3260356" (not a row the node is tied to)
- ux-z04: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 4, named i1: filed on i1 "CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i69: filed on i69 "the beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i72: filed on i72 "the CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: created dbo_Purchase_Order 3, named i73: filed on i73 "replacement bearing" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i2: filed on i2 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i74: filed on i74 "the repeat order" (not a row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, named i64: filed on i64 "job 3260357" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 51042, named i84: filed on i84 "a new order for 500 floaters" (not a row the node is tied to)
- ux-ag03: updated dbo_Job 3260410, named i83: filed on i83 "job 3260410" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i83: filed on i83 "job 3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 6, named i88: filed on i88 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i46: filed on i46 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i98: filed on i98 "three saw blades" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (0):

- none

New nodes with a likely relationship the caller never came back for (63):

- "CNC 3" (work center, from undefined; has a row)
- "CNC 4" (work center, from undefined; has a row)
- "CNC 5" (work center, from undefined; has a row)
- "DEBURR" (work center, from undefined; has a row)
- "FINAL INSP" (work center, from undefined; has a row)
- "SAW" (work center, from undefined; has a row)
- "SHIPPING" (work center, from undefined; has a row)
- "Blaser" (vendor, from undefined; has a row)
- "Hangsterfer's" (vendor, from undefined; has a row)
- "HILL" (vendor, from undefined; has a row)
- "Hyd-Mech" (vendor, from undefined; has a row)
- "John Henry Foster" (vendor, from undefined; has a row)
- "Master Fluid" (vendor, from undefined; has a row)
- "Metal Supply Co" (vendor, from undefined; has a row)
- "Staffmark" (vendor, from undefined; has a row)
- "Aetrium" (customer, from undefined; has a row)
- "Brightline Medical" (customer, from undefined; has a row)
- "BSE" (customer, from undefined; has a row)
- "Cohu" (customer, from undefined; has a row)
- "Exatron" (customer, from undefined; has a row)
- "Montana Instruments" (customer, from undefined; has a row)
- "Toro" (customer, from undefined; has a row)
- "Alexander Ruiz" (employee, from undefined; has a row)
- "John Fraley" (employee, from undefined; has a row)
- "Karl Moberg" (employee, from undefined; has a row)
- "Brian Lowe" (employee, from undefined; has a row)
- "Lucas Petit" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Diep Nguyen" (employee, from undefined; has a row)
- "Tomas Reyes" (employee, from undefined; has a row)
- "Marisol Vega" (employee, from undefined; has a row)
- "4140-BAR-1.25" (material, from undefined; has a row)
- "AL-6061-BAR-2" (material, from undefined; has a row)
- "TI-BAR-1" (material, from undefined; has a row)
- "FL-HYSTER" (equipment, from undefined; has a row)
- "FL-TOYOTA" (equipment, from undefined; has a row)
- "GAGE-PIN-OLD" (equipment, from undefined; has a row)
- "SAW-BLADE" (equipment, from undefined; has a row)
- "AET-BRG-HSG" (part, from undefined; has a row)
- "BL-BLANK-100" (part, from undefined; has a row)
- "COH-SKT-220" (part, from undefined; has a row)
- "EPP-D98-1-A" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Kvouskirk Metals" (vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (employee, from marker-4; valid without a row)
- "Grazzalt" (person, from marker-4; valid without a row)
- "Breskund" (vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (customer, from marker-6; valid without a row)
- "Darrin S." (person, from ux-note 14; valid without a row)
- "break room fridge" (resource, from ux-t01; unwanted)
- "PO 4471" (customer purchase order, from ux-w11; names more than one row)
- "the new HILL set" (equipment, from ux-z04; valid without a row)
- "the gap" (problem, from ux-ab06; unlabelled)
- "the new coolant" (resource, from ux-ae15; unwanted)
- "the Exatron burr problem" (problem, from ux-af04; unlabelled)
- "job 3260455" (production job, from ux-al04; has a row)
- "Andre" (temporary worker, from ux-am06; valid without a row)
- "Kayla" (temporary worker, from ux-an15; valid without a row)
- "running CNC 5 this afternoon" (work done, from ux-aq01; unlabelled)
- "Corvane Medical" (customer, from ux-aq12; valid without a row)
- "break room coffee maker" (resource, from ux-at03; unwanted)
- "coffee maker quit again" (problem, from ux-at03; unlabelled)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target; topped up and rechecked at 7 percent","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Near miss at dock: forklift backed up without backup beeper working (nobody hurt). Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing — Diep Nguyen heard grinding at low RPM; not the warm-up routine. Run CNC 2 at reduced speed until replacement bearing arrives (~2026-11-20)." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gage is recalibrated (GAGE-PIN-OLD)" [the label: filed, current] (EXTRA COLUMNS)
- ux-z01: updated Job 3260356: Shipped_Quantity 0 -> 800, Status "Active" -> "Complete" [the label: filed, change] (EXTRA COLUMNS)

Rows changed that the key says must not change (3):

- ux-ab05: updated Job 3260357: Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-15"
- ux-ag03: updated Job 3260410: Sales_Order 51031 -> 51042
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (8):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":null,"Work_Center":"SAW","Opened":"2026-11-01","Description":"Hyd-Mech band saw blade swapped; old blade sent back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-z04: updated Work_Center INSPECT-2: Status "Down" -> "Up", Status_Note "Down until gage is recalibrated (GAGE-PIN-OLD)" -> "New HILL pin gage set in use from 2026-11-08 (replaces retired GAGE-PIN-OLD)"
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until replacement spindle bearing arrives (~2026-11-20)"
- ux-ab02: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"","Description":"Replacement spindle bearing for CNC 2","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (20):

- graph_relate {"a":"this note","b":"i3","dependency":"none","how":"reports second shift runs"} -> \
- graph_relate {"a":"this note","b":"i5","dependency":"none","how":"reports second shift runs"} -> \
- graph_relate {"a":"this note","b":"i27","dependency":"none","how":"directs a question to"} -> \
- graph_link {"node":"part","words":"socket"} -> this note is already linked to i44 \
- graph_relate {"a":"part","b":"job step","dependency":"a depends on b","how":"are late when scheduling of the inspection step is off"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_relate {"a":"this note","b":"part","dependency":"none","how":"reports customers complaining of late deliveries of cryo-optic parts"} -> give \
- graph_relate {"a":"this note","b":"job step","dependency":"none","how":"puts those late cryo-optic parts down to scheduling of the inspection step"} -> give \
- graph_link_note {"note":"ux-y02","how":"same matter: the new HILL pin set is now in use, the invoiced old one retired"} -> give \
- graph_link_note {"note":"ux-m01","how":"follows up: the gauge trouble at INSPECT-2 ends with the old set retired and a new one in use"} -> give \
- graph_relate {"dependency":"none","how":"is to be kept between supervisors and","b":"i71","a":"this note"} -> \
- graph_relate {"a":"i73","b":"i2","how":"is a replacement spindle bearing for","dependency":"none"} -> i73 and i2 are already related in this note
- graph_link {"node":"material","words":"titanium"} -> this note is already linked to i37 \
- graph_link {"words":"aluminum","node":"material"} -> this note is already linked to i37 \
- graph_link_note {"how":"corrects — this note gives the racks the opposite contents (C1 aluminum, C2 titanium)","note":"ux-ac13"} -> give \
- graph_link_note {"how":"follows up: Exatron sent the new order for 500 floaters after wanting the next batch earlier","note":"ux-note 14"} -> give \
- graph_relate {"a":"i23","b":"i84","dependency":"none","how":"will take partial shipments of"} -> i23 and i84 are already related in this note
- graph_link_note {"how":"answers (Exatron settles for December 12 and partial shipments)","note":"ux-note 14"} -> give \
- graph_link_note {"note":"ux-af04","how":"follows up: updates the no-layoffs answer — the owners now hold a contingency layoff plan"} -> give \
- graph_relate {"a":"this note","b":"i100","dependency":"none","how":"is a meeting about a possible order with"} -> \
- graph_link_note {"note":"ux-ao04","how":"follows up — she goes permanent December 1, so the temp extension through January is superseded"} -> give \

Caller calls refused (9):

- production_create_record {"data":{"Description":"Near miss at dock: forklift backed up without backup beeper working (nobody hurt). Beeper tagged out until maintenance replaces it.","Equipment":" -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i32"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"entity":"dbo_Purchase_Order","data":{"Description":"Replacement spindle bearing for CNC 2","Order_Date":"2026-11-10","Status":"Open"},"node":"i73"} -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2","Order_Date":"2026-11-10","Status":"Open","Vendor":null},"node":"i73","entity":"dbo_Purchase_Order"} -> Request validation failed: Invalid value for field Vendor in request body.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i74"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"keys":{"Material":"AL-6061-BAR-2"},"entity":"dbo_Material","fields":{"Location":"Rack C1"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"TI-BAR-1"},"fields":{"Location":"Rack C2"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i84"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Slow leak in the front left tire.","Equipment":"FL-TOYOTA","Status":"Open"},"node":"i88"} -> Request validation failed: Invalid request body. Missing field in body: Opened.

Graph rules broken (0):

- none

