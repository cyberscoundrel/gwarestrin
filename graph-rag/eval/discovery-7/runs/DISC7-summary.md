# The seventh round: the closing ingestion run

## Round seven's measures

| | merged-1 | merged-2 | wide-1 | wide-2 | fix-1 | fix-2 | nocap-1 | nocap-2 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| Arm; nodes seeded | plain; 47 | plain; 47 | plain; 47 | plain; 47 | plain; 47 | plain; 47 | plain; 47 | plain; 47 |
| **1.** Expected links made, of 82 (the five name-only ones counted) | 65 | 64 | 59 | 62 | 64 | 65 | 68 | 68 |
| Expected links made by key or by the name labels, of 82 | 73 | 72 | 66 | 69 | 71 | 72 | 76 | 76 |
| Caller's graph calls a note; its seconds a note, mean | 0; 18.2 (10.2) | 0; 21.1 (11.1) | 0; 22.8 (13.1) | 0; 20.1 (13.2) | 0; 16.2 (9.6) | 0; 16.5 (9.9) | 0; 19.9 (11.7) | 0; 21.5 (8.6) |
| Pre-built nodes (explored, or seeded) | 47 | 47 | 47 | 47 | 47 | 47 | 47 | 47 |
| Links to a wrong row (of them to a seeded node) | 2 (2) | 2 (2) | 2 (2) | 2 (2) | 2 (2) | 2 (2) | 2 (2) | 2 (2) |
| Links to a seeded node the key does not expect for the note (of them in a table the note expects) | 20 (2) | 22 (2) | 17 (2) | 21 (2) | 18 (2) | 15 (2) | 23 (2) | 19 (2) |
| Duplicates (a worker's node for a row an older node stands for; of them of a seeded node) | 2 (2) | 1 (1) | 1 (1) | 0 (0) | 1 (1) | 3 (3) | 1 (1) | 1 (1) |
| Nodes the worker made; unwanted (by ruling); unlabelled | 70; 17; 32 | 68; 14; 36 | 63; 12; 31 | 59; 16; 25 | 50; 16; 16 | 60; 18; 22 | 58; 18; 20 | 59; 14; 25 |
| **2.** Expected links to an existing node, (a) in context (an example; for full and round four, the candidate list): links; linked / a new node instead / neither | 18; 18 / 0 / 0 | 20; 19 / 0 / 1 | 18; 15 / 0 / 3 | 14; 14 / 0 / 0 | 17; 17 / 0 / 0 | 18; 17 / 0 / 1 | 18; 17 / 0 / 1 | 18; 17 / 0 / 1 |
| **2.** Expected links to an existing node, (b) returned by a search or a list: links; linked / a new node instead / neither | 49; 44 / 0 / 5 | 48; 42 / 0 / 6 | 43; 40 / 0 / 3 | 47; 44 / 0 / 3 | 48; 44 / 0 / 4 | 47; 44 / 0 / 3 | 50; 48 / 0 / 2 | 50; 48 / 0 / 2 |
| **2.** Expected links to an existing node, (c) never shown: links; linked / a new node instead / neither | 1; 0 / 0 / 1 | 0; 0 / 0 / 0 | 7; 0 / 0 / 7 | 7; 1 / 0 / 6 | 2; 0 / 0 / 2 | 2; 1 / 0 / 1 | 0; 0 / 0 / 0 | 0; 0 / 0 / 0 |
| Searches that gathered the right node (its first 30 by code) | 56 | 53 | 50 | 54 | 53 | 57 | 58 | 58 |
| plain order: first / top 3 / top 10 / left out of the 10 | 48 / 54 / 56 / 0 | 50 / 53 / 53 / 0 | 46 / 50 / 50 / 0 | 51 / 54 / 54 / 0 | 50 / 53 / 53 / 0 | 53 / 57 / 57 / 0 | 53 / 57 / 58 / 0 | 54 / 57 / 58 / 0 |
| jev order: first / top 3 / top 10 / left out of the 10 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 |
| **3.** graph_search_instances a note: median; largest; notes with none; in all | 2; 8; 0; 182 | 2; 9; 1; 178 | 3; 8; 7; 173 | 2; 7; 6; 171 | 2; 10; 5; 167 | 2; 6; 4; 169 | 2; 6; 1; 162 | 2; 6; 3; 158 |
| **3.** graph_list_instances a note: median; largest; notes with none; in all | 0; 3; 39; 39 | 0; 4; 42; 38 | 0; 5; 40; 46 | 0; 3; 41; 39 | 0; 4; 37; 45 | 1; 7; 33; 57 | 0; 3; 42; 39 | 0; 3; 40; 38 |
| **3.** graph_get_instance a note: median; largest; notes with none; in all | 0; 4; 58; 20 | 0; 7; 53; 28 | 0; 6; 59; 18 | 0; 3; 57; 19 | 0; 3; 55; 20 | 0; 4; 50; 32 | 0; 6; 60; 19 | 0; 4; 53; 26 |
| Notes with none of the three calls | 0 | 1 | 7 | 6 | 5 | 4 | 1 | 3 |
| New nodes made with no search for that name before it | 4 of 70 | 5 of 68 | 3 of 63 | 7 of 59 | 5 of 50 | 5 of 60 | 5 of 58 | 4 of 59 |
| **4.** Pool a note: median; largest | 76; 115 | 72; 113 | 73; 109 | 69; 105 | 65; 96 | 73; 106 | 69; 104 | 69; 104 |
| Pool, median by thirds | 61 / 76 / 98 | 59 / 72 / 97 | 59 / 73 / 96 | 57 / 69 / 87 | 59 / 67 / 84 | 59 / 73 / 90 | 59 / 69 / 91 | 58 / 69 / 92 |
| Example instances shown a note: median; largest | 10; 10 | 10; 10 | 10; 10 | 10; 10 | 10; 10 | 10; 10 | 10; 10 | 9; 10 |
| Worker's first message, characters, median by thirds | 6116 / 4781 / 5175 | 5827 / 4718 / 4961 | 5935 / 4816 / 4969 | 5875 / 4526 / 4871 | 5888 / 4504 / 4689 | 6105 / 4817 / 5160 | 5872 / 4513 / 5337 | 5884 / 5071 / 5538 |
| Worker turns a note: median; largest | 4; 9 | 4; 7 | 4; 9 | 4; 8 | 4; 9 | 4; 12 | 4; 6 | 4; 6 |
| Worker turns, median by thirds | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 5 / 4 / 4 | 5 / 4 / 4 | 4 / 4 / 4 | 4 / 4 / 4 |
| Worker input tokens a note, summed over its requests: median; largest | 14594; 32781 | 14124; 31256 | 14421; 40652 | 14944; 37719 | 15792; 37112 | 16188; 53242 | 25809; 121517 | 26071; 84082 |
| the same, median by thirds | 15078 / 15476 / 11969 | 14261 / 15035 / 13389 | 14988 / 14382 / 13957 | 14944 / 14717 / 15943 | 17307 / 14606 / 15103 | 17447 / 16370 / 13830 | 23119 / 32967 / 20843 | 23214 / 33319 / 19443 |
| Largest single worker request a note, input tokens: median; largest | 3879; 5704 | 3588; 5386 | 3896; 5893 | 3889; 5235 | 3917; 5238 | 3958; 6447 | 9035; 25106 | 8210; 25128 |
| the same, median by thirds | 3904 / 3883 / 3607 | 3736 / 3841 / 3419 | 4019 / 3788 / 3742 | 4013 / 3871 / 3878 | 4157 / 3943 / 3688 | 4261 / 4015 / 3858 | 7467 / 12137 / 7156 | 7867 / 11175 / 7023 |
| Seconds a note, descent: mean (median) | 0.8 (0.8) | 0.8 (0.8) | 0.8 (0.8) | 0.8 (0.8) | 0.7 (0.8) | 0.8 (0.8) | 0.8 (0.8) | 0.7 (0.7) |
| Seconds a note, worker: mean (median) | 44.1 (29.3) | 44.9 (30.5) | 53.2 (41.2) | 63.4 (53.9) | 48.1 (32.4) | 53.5 (40.1) | 39.1 (35) | 30.9 (25.7) |
| Seconds a note, flagging: mean (median) | 0.2 (0.3) | 0.2 (0.3) | 0.2 (0) | 0.2 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) |
| Seconds a note, caller: mean (median) | 18.2 (10.2) | 21.1 (11.1) | 22.8 (13.1) | 20.1 (13.2) | 16.2 (9.6) | 16.5 (9.9) | 19.9 (11.7) | 21.5 (8.6) |
| Seconds a note, whole note: mean (median) | 63.3 (49.8) | 67 (49.3) | 76.9 (59.5) | 84.5 (71.4) | 65.1 (47.2) | 71 (59.2) | 59.9 (44.2) | 53.4 (42.8) |
| Seconds a note, Jev ranking (inside the worker's): mean (median) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Seconds a note, the worker without the ranking: mean (median) | 44.1 (29.3) | 44.9 (30.5) | 53.2 (41.2) | 63.4 (53.9) | 48.1 (32.4) | 53.5 (40.1) | 39.1 (35) | 30.9 (25.7) |
| Jev ranking calls a note; searches whose ranking failed | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Worker requests that failed (for length or otherwise) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| **5.** New nodes with a row: right oracle / a wrong one only / none | 7 / 0 / 2 of 9 | 7 / 0 / 0 of 7 | 7 / 0 / 1 of 8 | 5 / 0 / 1 of 6 | 6 / 0 / 0 of 6 | 7 / 0 / 1 of 8 | 6 / 0 / 2 of 8 | 7 / 0 / 1 of 8 |
| **6.** Worker calls refused by code; malformed; out of turns | 1; 0; 0 | 2; 0; 0 | 14; 0; 0 | 11; 0; 0 | 24; 0; 0 | 27; 0; 1 | 14; 0; 0 | 12; 0; 0 |
| Notes where the worker made no call | 0 | 0 | 5 | 5 | 2 | 4 | 0 | 0 |
| Spend: Jev reported (of it the ranking); GLM at list price | $0.0299 ($0); $0.131 | $0.0296 ($0); $0.1387 | $0.0297 ($0); $0.1584 | $0.0295 ($0); $0.1589 | $0.0287 ($0); $0.148 | $0.029 ($0); $0.152 | $0.0294 ($0); $0.1766 | $0.0294 ($0); $0.1583 |
| **B.** Re-flagged (matched, no oracle): scored; got a flag; with a row: right / wrong | 4; 0; 0 / 0 of 0 | 4; 0; 0 / 0 of 0 | 3; 0; 0 / 0 of 0 | 4; 0; 0 / 0 of 0 | 3; 0; 0 / 0 of 0 | 3; 0; 0 / 0 of 0 | 5; 0; 0 / 0 of 0 | 3; 0; 0 / 0 of 0 |
| Worker's nodes with a row still unflagged at the end | 2 | 0 | 1 | 1 | 0 | 1 | 2 | 1 |
| **C.** Relationships listed in the reply a note: median; largest; notes with one | 2; 10; 54 | 2; 8; 54 | 2; 8; 47 | 2; 10; 44 | 2; 9; 42 | 2; 10; 45 | 2; 10; 42 | 2; 10; 47 |
| Caller: source rows changed; receipts posted; reads handed back | 19; 20; 0 | 21; 21; 0 | 18; 18; 0 | 19; 19; 0 | 21; 21; 0 | 18; 18; 0 | 21; 22; 0 | 16; 16; 0 |
| Caller calls refused: on the sources; on the graph | 8; 0 | 15; 0 | 28; 0 | 11; 0 | 16; 0 | 13; 0 | 8; 0 | 12; 0 |
| Caller tool calls; GLM calls a note for the caller | 179; 2.7 | 221; 3.1 | 250; 3.6 | 234; 3.3 | 224; 3.1 | 197; 3 | 196; 2.9 | 163; 2.5 |
| **D.** Hand-backs refused by the key check; judged right | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Worker's nodes tied to a key that is no row or a row of another class; wrong-row links from them | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| **E.** Same name: links marked; settled (moved); settled to the expected row; unsettled with the right link | - | - | - | - | - | - | - | - |
| Diep (NGUD) expected links: right / to the other Diep Nguyen (NGDT), of | 6 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 | 4 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 |

## Round four's measures, counted the same way

| | merged-1 | merged-2 | wide-1 | wide-2 | fix-1 | fix-2 | nocap-1 | nocap-2 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| Tree; evidence rule applied | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one |
| Expected links made, of 82 | 65 | 64 | 59 | 62 | 64 | 65 | 68 | 68 |
| of them the name-only expectations met, of the five | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 |
| Links to a wrong row; two nodes for one row | 2; 2 | 2; 1 | 2; 1 | 2; 0 | 2; 1 | 2; 3 | 2; 1 | 2; 1 |
| Nodes made; unwanted; unlabelled | 70; 19; 32 | 68; 15; 36 | 63; 13; 31 | 59; 16; 25 | 50; 17; 16 | 60; 21; 22 | 58; 19; 20 | 59; 15; 25 |
| New nodes with a row: flagged to the right oracle / to a wrong one only / to none | 7 / 0 / 2 of 9 | 7 / 0 / 0 of 7 | 7 / 0 / 1 of 8 | 5 / 0 / 1 of 6 | 6 / 0 / 0 of 6 | 7 / 0 / 1 of 8 | 6 / 0 / 2 of 8 | 7 / 0 / 1 of 8 |
| the same, decided by class evidence | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| the same, decided by the score | 0 / 0 / 2 | 0 / 0 / 0 | 0 / 0 / 1 | 0 / 0 / 1 | 0 / 0 / 0 | 0 / 0 / 1 | 0 / 0 / 2 | 0 / 0 / 1 |
| the same, decided by the class node (one oracle, by code) | 7 / 0 / 0 | 7 / 0 / 0 | 7 / 0 / 0 | 5 / 0 / 0 | 6 / 0 / 0 | 7 / 0 / 0 | 6 / 0 / 0 | 7 / 0 / 0 |
| the same, decided by the class node's oracles and the score (several oracles) | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| Wrong-oracle relationships on those nodes; right with a wrong one too | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Jev scoring calls a note the applied setting needed; made in all (the rest are for the other setting) | 2.2; 2.2 | 1.9; 1.9 | 1.9; 1.9 | 1.9; 1.9 | 1.3; 1.3 | 1.5; 1.5 | 1.9; 1.9 | 1.7; 1.7 |
| Paired: new nodes; class evidence pointing to more than one oracle; where the two settings differ | 70; 0; 0 | 68; 0; 0 | 63; 0; 0 | 59; 0; 0 | 50; 0; 0 | 60; 0; 0 | 58; 0; 0 | 59; 0; 0 |
| Paired, nodes with a row: exactly right under r3 / under one | 7 / 7 of 9 | 7 / 7 of 7 | 7 / 7 of 8 | 5 / 5 of 6 | 6 / 6 of 6 | 7 / 7 of 8 | 6 / 6 of 8 | 7 / 7 of 8 |
| Paired, nodes with a row where they differ: only r3 right / only one right / neither | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 |
| Nodes with a row under an accepted class | 0 of 56 | 0 of 54 | 0 of 55 | 0 of 53 | 0 of 53 | 0 of 55 | 0 of 55 | 0 of 55 |
| Nodes sitting at a root: all nodes; nodes with a row | 18 of 117; 0 of 56 | 14 of 115; 0 of 54 | 16 of 110; 0 of 55 | 12 of 106; 0 of 53 | 8 of 97; 0 of 53 | 13 of 107; 0 of 55 | 14 of 105; 0 of 55 | 14 of 106; 0 of 55 |
| Classes a node; nodes with more than one class | 1; 0 | 1; 0 | 1; 0 | 1.01; 1 | 1.01; 1 | 1.01; 1 | 1.01; 1 | 1.01; 1 |
| Candidate classes shown a note: median; largest | 14; 25 | 14; 25 | 14; 25 | 14; 25 | 14; 25 | 14; 25 | 14; 25 | 14; 25 |
| Candidate instances shown a note: median; largest | 76; 115 | 72; 113 | 73; 109 | 69; 105 | 65; 96 | 73; 106 | 69; 104 | 69; 104 |
| Candidate instances, median in the first / middle / last third of the notes | 61 / 76 / 98 | 59 / 72 / 97 | 59 / 73 / 96 | 57 / 69 / 87 | 59 / 67 / 84 | 59 / 73 / 90 | 59 / 69 / 91 | 58 / 69 / 92 |
| Worker input tokens a note: median; largest; mean | 14594; 32781; 14483 | 14124; 31256; 14468 | 14421; 40652; 14824 | 14944; 37719; 14991 | 15792; 37112; 16194 | 16188; 53242; 17193 | 25809; 121517; 30392 | 26071; 84082; 28303 |
| Worker input tokens, median in the first / middle / last third | 15078 / 15476 / 11969 | 14261 / 15035 / 13389 | 14988 / 14382 / 13957 | 14944 / 14717 / 15943 | 17307 / 14606 / 15103 | 17447 / 16370 / 13830 | 23119 / 32967 / 20843 | 23214 / 33319 / 19443 |
| Seconds a note, descent: mean (median) | 0.8 (0.8) | 0.8 (0.8) | 0.8 (0.8) | 0.8 (0.8) | 0.7 (0.8) | 0.8 (0.8) | 0.8 (0.8) | 0.7 (0.7) |
| Seconds a note, worker: mean (median) | 44.1 (29.3) | 44.9 (30.5) | 53.2 (41.2) | 63.4 (53.9) | 48.1 (32.4) | 53.5 (40.1) | 39.1 (35) | 30.9 (25.7) |
| Seconds a note, flagging: mean (median) | 0.2 (0.3) | 0.2 (0.3) | 0.2 (0) | 0.2 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) |
| Seconds a note, caller: mean (median) | 18.2 (10.2) | 21.1 (11.1) | 22.8 (13.1) | 20.1 (13.2) | 16.2 (9.6) | 16.5 (9.9) | 19.9 (11.7) | 21.5 (8.6) |
| Seconds a note, whole note: mean (median) | 63.3 (49.8) | 67 (49.3) | 76.9 (59.5) | 84.5 (71.4) | 65.1 (47.2) | 71 (59.2) | 59.9 (44.2) | 53.4 (42.8) |
| Worker calls the code refused; malformed; out of turns | 1; 0; 0 | 2; 0; 0 | 14; 0; 0 | 11; 0; 0 | 24; 0; 0 | 27; 0; 1 | 14; 0; 0 | 12; 0; 0 |
| Notes where the worker made no call | 0 | 0 | 5 | 5 | 2 | 4 | 0 | 0 |
| Caller calls refused: on the sources; on the graph | 8; 0 | 15; 0 | 28; 0 | 11; 0 | 16; 0 | 13; 0 | 8; 0 | 12; 0 |
| Receipts posted; keys set by a receipt; unattached at the end | 20; 0; 3 | 21; 0; 0 | 18; 0; 4 | 19; 0; 1 | 21; 0; 2 | 18; 0; 4 | 22; 0; 3 | 16; 0; 0 |
| Relationships between instances stated | 98 | 90 | 78 | 82 | 76 | 86 | 88 | 87 |

## Every measure of the earlier rounds, counted the same way

Hand rulings behind the labels and the "names the row" counts: 67 (57 from the lazy probe, 10 written for this probe before any run). A link itself is counted by resolved key alone.

| | merged-1 | merged-2 | wide-1 | wide-2 | fix-1 | fix-2 | nocap-1 | nocap-2 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| Records; run finished | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes |
| Expected links made (by resolved key) | 65 of 82 | 64 of 82 | 59 of 82 | 62 of 82 | 64 of 82 | 65 of 82 | 68 of 82 | 68 of 82 |
| the first 22 notes | 21 of 31 | 20 of 31 | 16 of 31 | 19 of 31 | 20 of 31 | 17 of 31 | 21 of 31 | 21 of 31 |
| of them resting on a relationship a signal made, not the scoring (an addition) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| of them resting on a key that came from a write receipt | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Expected links with the right oracle relationship, the node naming the row, and no resolved key | 8 | 8 | 7 | 7 | 7 | 7 | 8 | 8 |
| Expected links whose node names the row but has no relationship to the right oracle | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Expected links whose node names more than one row | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 |
| Expected links missing altogether | 7 | 8 | 14 | 11 | 9 | 8 | 4 | 4 |
| Links to a wrong row | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 |
| Links the key forbids | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Nodes made; merged on identity; at the end | 70; 0; 117 | 68; 0; 115 | 63; 0; 110 | 59; 0; 106 | 50; 0; 97 | 60; 0; 107 | 58; 0; 105 | 59; 0; 106 |
| At the end: with a resolved key / likely only / no relationship to an oracle | 47 / 31 / 39 | 47 / 33 / 35 | 47 / 29 / 34 | 47 / 26 / 33 | 47 / 29 / 21 | 47 / 33 / 27 | 47 / 28 / 30 | 47 / 30 / 29 |
| By label: has a row / valid without one / unwanted / names more than one row / unlabelled | 7 / 11 / 19 / 1 / 32 | 6 / 10 / 15 / 1 / 36 | 7 / 11 / 13 / 1 / 31 | 6 / 11 / 16 / 1 / 25 | 5 / 11 / 17 / 1 / 16 | 5 / 11 / 21 / 1 / 22 | 7 / 11 / 19 / 1 / 20 | 7 / 11 / 15 / 1 / 25 |
| Two nodes for one row (by key or by name) | 2 | 1 | 1 | 0 | 1 | 3 | 1 | 1 |
| Two nodes with one resolved key | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Resolved keys that are no row; key and name disagree; key shares no word with the name | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 |
| Deepest-class violations rejected; nodes with more than one class | 0; 0 | 0; 0 | 0; 0 | 0; 1 | 0; 1 | 0; 1 | 0; 1 | 0; 1 |
| Nodes that have a row: at the class of their row (or its grown counterpart) / under a grown subclass of it / at a class above it / under another class | 52 / 1 / 0 / 3 | 51 / 2 / 0 / 1 | 52 / 1 / 0 / 2 | 51 / 1 / 0 / 1 | 51 / 1 / 0 / 1 | 52 / 1 / 0 / 2 | 50 / 2 / 0 / 3 | 51 / 2 / 0 / 2 |
| Relationships between instances stated; refused; notes that state one; distinct pairs | 98; 1; 55; 96 | 90; 1; 55; 89 | 78; 12; 48; 77 | 82; 9; 45; 80 | 76; 22; 43; 72 | 86; 26; 46; 85 | 88; 14; 43; 84 | 87; 12; 48; 85 |
| Distinct phrases; dependencies | 82; 37 | 70; 20 | 59; 8 | 69; 16 | 59; 15 | 73; 20 | 68; 11 | 70; 17 |
| Both ends have a resolved key: agrees with the source (of those, through a third table) / contradicts it / its column is empty / a third table could hold it and has no such row / the source cannot hold it | 6 (1) / 0 / 0 / 6 / 4 of 16 | 4 (0) / 0 / 0 / 6 / 4 of 14 | 4 (1) / 0 / 0 / 6 / 1 of 11 | 6 (1) / 0 / 0 / 7 / 2 of 15 | 8 (1) / 0 / 0 / 9 / 5 of 22 | 5 (2) / 0 / 1 / 6 / 4 of 16 | 6 (1) / 0 / 1 / 7 / 5 of 19 | 6 (2) / 0 / 1 / 10 / 4 of 21 |
| Relationships not judged (an end has no resolved key); with an unwanted node at an end | 82; 22 | 76; 15 | 67; 16 | 67; 15 | 54; 19 | 70; 21 | 69; 20 | 66; 20 |
| Sideways hop: instances brought in; notes with one; used by the worker; notes where one was used | 488; 29; 0; 0 | 387; 30; 0; 0 | 393; 27; 0; 0 | 325; 28; 0; 0 | 346; 29; 0; 0 | 384; 29; 0; 0 | 404; 30; 0; 0 | 371; 29; 0; 0 |
| Subclass requests; admitted / use an existing class / refused by the agent / refused by code (of those, the name was already a class) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) |
| Instances moved down on admission | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Classes at the start; at the end; deepest level | 27; 27; 3 | 27; 27; 3 | 27; 27; 3 | 27; 27; 3 | 27; 27; 3 | 27; 27; 3 | 27; 27; 3 | 27; 27; 3 |
| Grown classes with one instance or none; all classes with one instance or none | 0 of 0; 8 | 0 of 0; 6 | 0 of 0; 8 | 0 of 0; 9 | 0 of 0; 9 | 0 of 0; 11 | 0 of 0; 6 | 0 of 0; 8 |
| Hand classes with a grown counterpart; grown classes with no counterpart; hand classes with two or more | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 |
| Descent: classes reached a note (mean) | 14 | 14 | 14.2 | 14.1 | 14.1 | 14.1 | 14 | 14.2 |
| Keys from a read signal; from a write receipt | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Oracle scoring: new nodes; scorings skipped (node matched an existing instance) | 70; 89 | 68; 91 | 63; 80 | 59; 87 | 50; 85 | 60; 85 | 58; 98 | 59; 93 |
| New nodes decided by class evidence (no call) / by the decision model | 0 / 45 | 0 / 40 | 0 / 40 | 0 / 38 | 0 / 27 | 0 / 31 | 0 / 37 | 0 / 36 |
| Oracle relationships by maker: class evidence / the decision model / a signal (an addition) | 0 / 6 / 0 | 0 / 5 / 0 | 0 / 6 / 0 | 0 / 5 / 0 | 0 / 6 / 0 | 0 / 4 / 0 | 0 / 7 / 0 | 0 / 7 / 0 |
| New nodes with no row that got related: valid without a row / unwanted | 11 of 11 / 8 of 17 | 10 of 10 / 5 of 14 | 11 of 11 / 5 of 12 | 11 of 11 / 8 of 16 | 11 of 11 / 8 of 16 | 11 of 11 / 7 of 18 | 10 of 11 / 8 of 18 | 11 of 11 / 7 of 14 |
| Decision-model scoring calls a note | 2.2 | 1.9 | 1.9 | 1.9 | 1.3 | 1.5 | 1.9 | 1.7 |
| New nodes that have a row: the right oracle related / not related | 7 / 2 of 9 | 7 / 0 of 7 | 7 / 1 of 8 | 5 / 1 of 6 | 6 / 0 of 6 | 7 / 1 of 8 | 6 / 2 of 8 | 7 / 1 of 8 |
| of those, tied to their row by the caller afterwards: the related / the not related | 0 of 7 / 0 of 2 | 0 of 7 / 0 of 0 | 0 of 7 / 0 of 1 | 0 of 5 / 0 of 1 | 0 of 6 / 0 of 0 | 0 of 7 / 0 of 1 | 0 of 6 / 0 of 2 | 0 of 7 / 0 of 1 |
| Wrong-oracle relationships made on those nodes | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| New nodes with no row (valid or unwanted): none related / some related | 9 / 19 of 28 | 9 / 15 of 24 | 7 / 16 of 23 | 8 / 19 of 27 | 8 / 19 of 27 | 11 / 18 of 29 | 11 / 18 of 29 | 7 / 18 of 25 |
| New nodes whose label is unknown (unlabelled or ambiguous name) | 33 | 37 | 32 | 26 | 17 | 23 | 21 | 26 |
| Stored views; return exactly the row their key names when run again | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Stored views that do not: not a call as stored (of which the text filters on the key) / more rows, the keyed row among them / no row with the key / other | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 |
| Stored views with no filter (whole-table reads); with a filter and still not exactly their row | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Nodes that have a row; with a stored view; of those, no stored example in the reply | 56; 0; 0 | 54; 0; 0 | 55; 0; 0 | 53; 0; 0 | 53; 0; 0 | 55; 0; 0 | 55; 0; 0 | 55; 0; 0 |
| A stored view run again by a later caller; the same view handed back again | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Classes with two or more views; whose views differ only in the key | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Write receipts posted; attached at once; attached later; unattached at the end | 20; 17; 0; 3 | 21; 21; 0; 0 | 18; 14; 0; 4 | 19; 18; 0; 1 | 21; 19; 0; 2 | 18; 14; 0; 4 | 22; 19; 0; 3 | 16; 16; 0; 0 |
| Receipts filed by the node argument / by key at once / by key later / unattached at the end | 17 / 0 / 0 / 3 | 21 / 0 / 0 / 0 | 13 / 1 / 0 / 4 | 17 / 1 / 0 / 1 | 19 / 0 / 0 / 2 | 12 / 2 / 0 / 4 | 19 / 0 / 0 / 3 | 16 / 0 / 0 / 0 |
| Receipts filed on a named node: a row of the node's own class (of those, the node is tied to that row) / a row of another class | 7 (3) / 10 | 12 (4) / 9 | 4 (2) / 9 | 3 (1) / 14 | 7 (2) / 12 | 5 (1) / 7 | 9 (2) / 10 | 8 (4) / 8 |
| A row of another class: no node stands for the row / its node is related to the named node / its node is not related | 10 / 0 / 0 | 9 / 0 / 0 | 9 / 0 / 0 | 14 / 0 / 0 | 12 / 0 / 0 | 7 / 0 / 0 | 9 / 1 / 0 | 8 / 0 / 0 |
| Reads handed back and refused because the node already had another key | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Created rows: receipts; named a node; filed by key; unattached when posted | 10; 10; 0; 0 | 9; 9; 0; 0 | 9; 6; 0; 3 | 9; 9; 0; 0 | 10; 9; 0; 1 | 9; 9; 0; 0 | 10; 10; 0; 0 | 8; 8; 0; 0 |
| Updated rows: receipts; named a node; filed by key; unattached when posted | 10; 7; 0; 3 | 12; 12; 0; 0 | 9; 7; 1; 1 | 10; 8; 1; 1 | 11; 10; 0; 1 | 9; 3; 2; 4 | 12; 9; 0; 3 | 8; 8; 0; 0 |
| Write calls naming a node, refused ones included: create / update | 14 of 14 / 8 of 12 | 19 of 19 / 13 of 14 | 12 of 21 / 9 of 11 | 15 of 15 / 8 of 10 | 18 of 20 / 11 of 14 | 16 of 16 / 4 of 11 | 13 of 13 / 9 of 15 | 13 of 14 / 9 of 10 |
| Reads that worked; read signals handed back | 84; 0 | 105; 0 | 108; 0 | 110; 0 | 108; 0 | 90; 0 | 92; 0 | 75; 0 |
| Records with a working read; of them with a read signal handed back | 33; 0 | 34; 0 | 36; 0 | 36; 0 | 38; 0 | 37; 0 | 34; 0 | 30; 0 |
| Not-found notes (an addition) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Relationships made by a signal (an addition); by a score | 0; 6 | 0; 5 | 0; 6 | 0; 5 | 0; 6 | 0; 4 | 0; 7 | 0; 7 |
| New nodes the scoring related: got a read signal / a receipt only / a not-found note / nothing (the caller never came back) | 0 / 15 / 0 / 63 of 78 | 0 / 17 / 0 / 63 of 80 | 0 / 12 / 0 / 64 of 76 | 0 / 14 / 0 / 59 of 73 | 0 / 16 / 0 / 60 of 76 | 0 / 14 / 0 / 66 of 80 | 0 / 16 / 0 / 59 of 75 | 0 / 15 / 0 / 62 of 77 |
| Source rows changed | 19 | 21 | 18 | 19 | 21 | 18 | 21 | 16 |
| matching a labelled source piece (with extra columns) | 7 (1) | 7 (1) | 6 (1) | 7 (1) | 7 (1) | 7 (2) | 7 (1) | 7 (1) |
| on a row or table the key says must not change | 2 | 3 | 1 | 2 | 3 | 1 | 3 | 0 |
| the wrong row of a labelled table | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| with no label for it | 10 | 11 | 11 | 10 | 11 | 10 | 11 | 9 |
| Labelled source pieces not written | 5 | 5 | 6 | 5 | 5 | 5 | 5 | 5 |
| Descent: records with every expected class reached | 49 of 52 | 47 of 52 | 48 of 52 | 48 of 52 | 47 of 52 | 48 of 52 | 48 of 52 | 48 of 52 |
| Decision-model calls a record (descent + oracle scoring) | 22.8 (20.6 + 2.2) | 22.6 (20.6 + 1.9) | 22.7 (20.8 + 1.9) | 22.6 (20.7 + 1.9) | 22.1 (20.8 + 1.3) | 22.3 (20.8 + 1.5) | 22.5 (20.6 + 1.9) | 22.5 (20.8 + 1.7) |
| Decision-model cost; descent wall ms; oracle scoring wall ms | $0.0299; 799; 237 | $0.0295; 787; 231 | $0.0297; 754; 237 | $0.0295; 805; 224 | $0.0287; 746; 186 | $0.029; 767; 191 | $0.0294; 802; 222 | $0.0294; 748; 207 |
| GLM calls a record (worker + admitting agent + caller) | 6.8 (4.1 + 0 + 2.7) | 7.3 (4.2 + 0 + 3.1) | 7.6 (4.1 + 0 + 3.6) | 7.4 (4.1 + 0 + 3.3) | 7.5 (4.4 + 0 + 3.1) | 7.5 (4.5 + 0 + 3) | 6.6 (3.7 + 0 + 2.9) | 6.3 (3.8 + 0 + 2.5) |
| Admitting agent: calls; asked again; no usable answer; tokens in / out | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 |
| Worker tokens in / out; caller tokens in / out | 984823 / 459164; 1052945 / 175124 | 983831 / 441194; 1231835 / 200650 | 1008025 / 603553; 1359173 / 211637 | 1019418 / 653038; 1323197 / 181429 | 1101159 / 548489; 1210893 / 162184 | 1169144 / 575253; 1173696 / 171749 | 2066651 / 431741; 1135141 / 191356 | 1924616 / 379376; 962071 / 171093 |
| Worker: tool calls; refused by the graph; malformed; out of turns | 541; 1; 0; 0 | 551; 2; 0; 0 | 565; 14; 0; 0 | 562; 11; 0; 0 | 563; 24; 0; 0 | 617; 27; 0; 1 | 598; 14; 0; 0 | 565; 12; 0; 0 |
| Caller, on the sources: calls; refused; of those another oracle's table | 179; 8 (4.5%); 0 | 221; 15 (6.8%); 1 | 250; 28 (11.2%); 0 | 234; 11 (4.7%); 0 | 224; 16 (7.1%); 0 | 197; 13 (6.6%); 2 | 196; 8 (4.1%); 0 | 163; 12 (7.4%); 0 |
| Caller, on the graph: calls; refused; malformed; out of turns | 0; 0; 0; 0 | 0; 0; 0; 0 | 0; 0; 0; 3 | 0; 0; 0; 2 | 0; 0; 0; 1 | 0; 0; 0; 1 | 0; 0; 0; 0 | 0; 0; 0; 1 |
| GLM tokens in / out; cost at list price | 2037768 / 634288; $0.131 | 2215666 / 641844; $0.1387 | 2367198 / 815190; $0.1584 | 2342615 / 834467; $0.1589 | 2312052 / 710673; $0.148 | 2342840 / 747002; $0.152 | 3201792 / 623097; $0.1766 | 2886687 / 550469; $0.1583 |
| Seconds a record; minutes | 63.3; 71.8 | 67; 76 | 76.9; 87.2 | 84.5; 95.8 | 65.1; 73.8 | 71; 80.4 | 59.9; 67.9 | 53.4; 60.5 |
| Sections related to nothing; graph rules found broken | 2; 0 | 1; 0 | 6; 0 | 5; 0 | 5; 0 | 5; 0 | 2; 0 | 3; 0 |

## merged-1

New nodes made with no search for that name before it (4):

- ux-y02: "accounting" (searched for "HILL", "gage pins")
- ux-ac13: "C1" (searched for "Rack C", "Brightline", "titanium", "bar")
- ux-ac13: "C2" (searched for "Rack C", "Brightline", "titanium", "bar")
- ux-aq12: "new customer meeting" (searched for "Corvane", "Corvane Medical")

Expected links to an existing node, (a), not linked (0):

- none

Expected links to an existing node, (b), not linked (5):

- ux-t03: mssql:dbo_Employee:FRAJ (existing i27 "John F."): not linked; searches: "John F.", "John", "assembly fixtures", "fixture"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i36 "AL-6061-BAR-2"): not linked; searches: "Rack C", "Brightline", "titanium", "bar"
- ux-ai04: mssql:dbo_Customer:BRIGHTLINE (existing i20 "BRIGHTLINE"): not linked; searches: "Brightline", "blanks"
- ux-ai04: mssql:dbo_Material:BL-BLANK-100 (existing i43 "Brightline blanks"): not linked; searches: "Brightline", "blanks"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i14 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blade", "band saw", "saw blades ordered"

Expected links to an existing node, (c), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i97 "3260455"): not linked; searches: "Brightline", "blank"

Where the recurring names landed (18):

- "CNC 1" under work center (has a row)
- "CNC 2" under work center (has a row)
- "CNC 2 warm-up problem" under problem (has a row)
- "run CNC 2 at reduced speed" under decision (unlabelled)
- "Rack C" under storage place (unwanted)
- "C1" under storage place (unwanted)
- "C2" under storage place (unwanted)
- "Exatron burr problem" under problem (unwanted)
- "Brightline price hold" under commitment (unwanted)
- "tomas injury" under event (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under person (valid without a row)
- "Kayla's temp assignment" under commitment (unlabelled)
- "Corvane Medical" under customer (valid without a row)
- "Kayla's permanent job" under commitment (unlabelled)
- "kayla accepted" under decision (unlabelled)
- "Kayla starts as permanent December 1" under event (unlabelled)
- "diep lifting limit" under event (unlabelled)

Re-flagged nodes (4):

- ux-ad15 "C1" (storage place): none by score; true no row
- ux-ad15 "C2" (storage place): none by score; true no row
- ux-ad15 "Rack C" (storage place): none by score; true no row
- ux-al04 "Brightline price hold" (commitment): none by score; true no row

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

- "Hyd-Mech blade" i56 (equipment:saw-blade) after i41 (seeded)
- "the dock" i73 (work_center:shipping) after i10 (seeded)

Links to a seeded node the key does not expect (20):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "Hyd-Mech" (vendor:hydmech)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-m01: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z05: "SHIPPING" (work_center:shipping)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (56):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" in company (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" in person (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." (2 matches): plain rank 1, jev rank -
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage" in equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "GAGE" in equipment (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC" in work center (5 matches): plain rank 5, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC" (5 matches): plain rank 5, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC" (5 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "second shift CNC operator openings" (7 matches): plain rank 3, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "bar" (3 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "bar" (3 matches): plain rank 3, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (8 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (1 matches): plain rank 1, jev rank -
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (2 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "tomas injury" (3 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (3 matches): plain rank 2, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "band saw" (2 matches): plain rank 2, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blades ordered" (3 matches): plain rank 2, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (1):

- graph_relate: 1

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (2):

- ux-aa05 "the dock" (storage place): flagged none by score; true production; scores production 0.29, trade 0.07, people 0.05; evidence production 0, people 0, trade 0
- ux-al04 "Brightline's PO" (customer purchase order): flagged none by score; true trade; scores people 0.03, production 0.09, trade 0.25; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (56):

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
- "3260356" is under production job; its row job:3260356 wants Job
- "3260372" is under certified job; its row job:3260372 wants Job
- "3260357" is under production job; its row job:3260357 wants Job
- "the dock" is under storage place; its row work_center:shipping wants Work Center
- "CNC 2 warm-up problem" is under problem; its row maintenance:1 wants Maintenance Issue
- "3260410" is under production job; its row job:3260410 wants Job
- "3260455" is under production job; its row job:3260455 wants Job
- "Brightline's PO" is under customer purchase order; its row sales_order:51036 wants Sales Order

Notes where the worker made no call (0):

- none

Nodes by class: agent 0, commitment 7, event 7, resource 4, decision 14, action 2, person 2, employee 11, temporary worker 1, company 2, customer 9, vendor 10, department 2, work center 10, equipment 10, material 3, part 6, storage place 4, order 0, sales order 0, purchase order 1, customer purchase order 2, production job 4, certified job 1, job step 0, work done 0, problem 5.

The class tree merged-1 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - person: 2
        - employee: 11
        - temporary worker: 1
    - company: 2
        - customer: 9
        - vendor: 10
    - department: 2
- commitment: 7
    - order: 0
        - sales order: 0
        - purchase order: 1
        - customer purchase order: 2
    - production job: 4
        - certified job: 1
    - job step: 0
- event: 7
    - decision: 14
    - action: 2
        - work done: 0
    - problem: 5
- resource: 4
    - work center: 10
    - equipment: 10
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

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (1):

- "3260372" is an instance of certified job; its row job:3260372 is of Job

Relationships between instances, each with how it stands against the source (98):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-2: "Trirniox" [sets] "year-end bonus pool" -> not judged
- marker-3: "4140-BAR-1.25" [is supplied by] "Kvouskirk Metals"; "Kvouskirk Metals" depends on "4140-BAR-1.25" -> not judged
- marker-3: "AL-6061-BAR-2" [is supplied by] "Kvouskirk Metals"; "Kvouskirk Metals" depends on "AL-6061-BAR-2" -> not judged
- marker-3: "TI-BAR-1" [is supplied by] "Kvouskirk Metals"; "Kvouskirk Metals" depends on "TI-BAR-1" -> not judged
- marker-4: "Traernax Lindqvist" [is covered on setups by] "Grazzalt"; "Traernax Lindqvist" depends on "Grazzalt" -> not judged
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron"; "Exatron" depends on "3260356" -> not judged
- ux-note 13: "3260356" [makes] "EPP-D98-1-A"; "EPP-D98-1-A" depends on "3260356" -> not judged
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "Exatron" [wants the next batch of] "EPP-D98-2-B"; "Exatron" depends on "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking the material for] "EPP-D98-2-B"; "Darrin S." depends on "EPP-D98-2-B" -> not judged
- ux-m01: "INSPECT-2" [is down until recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-m01: "EPP-D98-1-A" [wait on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [wait on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m03: "stop quoting Aetrium below cost" [is a decision about pricing for] "Aetrium" -> not judged
- ux-m03: "Karl Moberg" [thinks it loses money on every bearing job, backing] "stop quoting Aetrium below cost" -> not judged
- ux-t03: "John Fraley" [is to be asked about] "assembly fixtures" -> not judged
- ux-t06: "3260372" [is a job for] "BSE"; "BSE" depends on "3260372" -> not judged
- ux-t07: "COH-SKT-220" [is a socket part sold to] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-v02: "compressor quote" [is a quote from] "John Henry Foster" -> not judged
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a PO from] "Toro"; "Toro" depends on "PO 4471" -> not judged
- ux-y02: "HILL" [invoiced] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-y02: "accounting" [is asking about the invoice from] "HILL" -> not judged
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z01: "3260357" [is a job for] "Exatron"; "Exatron" depends on "3260357" -> not judged
- ux-z04: "GAGE-PIN-OLD" [is retired on] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "new HILL set" [is made by] "HILL" -> not judged
- ux-z04: "new HILL set" [is now in use on] "INSPECT-2" -> not judged
- ux-z05: "the plant" [is closed for] "thanksgiving closure" -> not judged
- ux-z05: "SHIPPING" [moves pickups for] "thanksgiving closure" -> not judged
- ux-aa05: "forklift near miss" [happened at] "the dock" -> not judged
- ux-aa05: "forklift near miss" [is a near miss on] "FL-TOYOTA" -> not judged
- ux-aa05: "beeper tagged out" [is a problem on] "FL-TOYOTA"; "beeper tagged out" depends on "FL-TOYOTA" -> not judged
- ux-aa07: "diep pay rate" [sets the starting rate of] "Diep Nguyen" -> not judged
- ux-aa07: "diep pay rate" [is kept between supervisors and] "HR" -> not judged
- ux-aa14: "shipping sign-off" [is covered by] "Brian Lowe"; "shipping sign-off" depends on "Brian Lowe" -> not judged
- ux-aa14: "shipping sign-off" [is the sign-off duty of] "Marisol Vega" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [was diagnosed by] "Diep Nguyen" -> not judged
- ux-ab02: "Replacement bearing" [is a replacement bearing for] "CNC 2 warm-up problem"; "Replacement bearing" depends on "CNC 2 warm-up problem" -> not judged
- ux-ab02: "run CNC 2 at reduced speed" [lasts until the arrival of] "Replacement bearing"; "run CNC 2 at reduced speed" depends on "Replacement bearing" -> not judged
- ux-ab02: "run CNC 2 at reduced speed" [reduces the running speed of] "CNC 2" -> not judged
- ux-ab05: "3260357" [is a job for] "Exatron" -> not judged
- ux-ab05: "3260357" [makes from] "4140-BAR-1.25" -> not judged
- ux-ab06: "second-shift CNC operator openings" [are openings posted to cover the idle time at] "CNC 3"; "second-shift CNC operator openings" depends on "CNC 3" -> not judged
- ux-ab06: "Diep Nguyen" [will train whoever starts first from] "second-shift CNC operator openings"; "second-shift CNC operator openings" depends on "Diep Nguyen" -> not judged
- ux-ac13: "C1" [is a split of] "Rack C" -> not judged
- ux-ac13: "C2" [is a split of] "Rack C" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ad03: "Diep says Tomas can run setups on his own" [made by] "Diep Nguyen" -> not judged
- ux-ad03: "Diep says Tomas can run setups on his own" [authorizes] "Tomas Reyes" -> not judged
- ux-ad03: "Tomas Reyes" [finished first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1" -> not judged
- ux-ad15: "TI-BAR-1" [is stored in] "C2" -> not judged
- ux-ae15: "coolant dosing" [sets the dosing for] "the new coolant" -> not judged
- ux-af04: "Exatron burr problem" [is the burr problem concerning] "Exatron" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron"; "Exatron" depends on "3260410" -> not judged
- ux-ag03: "3260410" [makes 500 of] "EPP-D98-2-B" -> not judged
- ux-ai04: "Brightline price hold" [is a price-hold promise from] "Brightline Medical"; "Brightline price hold" depends on "Brightline Medical" -> not judged
- ux-ai04: "Brightline price hold" [is promised only if we deliver the blanks] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-ai06: "overtime pay rate" [requires the hours from] "HR" -> not judged
- ux-aj02: "floater due date" [is a due date moved by] "Exatron"; "floater due date" depends on "Exatron" -> not judged
- ux-aj02: "floater due date" [is a due date for] "EPP-D98-2-B" -> not judged
- ux-aj09: "forklift tire leak" [is a slow-leak problem on] "FL-TOYOTA" -> not judged
- ux-aj10: "tomas review passed" [is the review passed by] "Tomas Reyes"; "Tomas Reyes" depends on "tomas review passed" -> not judged
- ux-ak03: "first floaters shipped" [shipped the first batch of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [shipped floaters to] "Exatron" -> not judged
- ux-al04: "Brightline's PO" [is a PO from] "Brightline Medical"; "Brightline Medical" depends on "Brightline's PO" -> not judged
- ux-al04: "Brightline's PO" [is a PO for] "BL-BLANK-100"; "Brightline's PO" depends on "BL-BLANK-100" -> not judged
- ux-al04: "3260455" [is a job for] "Brightline Medical"; "Brightline Medical" depends on "3260455" -> not judged
- ux-al04: "3260455" [fills] "Brightline's PO"; "3260455" depends on "Brightline's PO" -> not judged
- ux-al04: "Brightline's PO" [came in at the price held by] "Brightline price hold" -> not judged
- ux-am02: "BL-BLANK-100" [are the blanks sold to] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp supplied by] "Staffmark"; "Andre" depends on "Staffmark" -> not judged
- ux-am06: "andre let go" [ends the assignment of] "Andre" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper coolant than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper coolant than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is an injury to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is on this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is on the deburr bench instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [raises the price paid by] "Exatron" -> not judged
- ux-an15: "forklift certification" [is a certification to be gotten by] "Kayla"; "Kayla" depends on "forklift certification" -> not judged
- ux-ao04: "Kayla" [has a temp assignment] "Kayla's temp assignment" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "saw blades ordered" [is supplies for] "SAW" -> not judged
- ux-aq07: "saw blades ordered" [is placed with] "Hyd-Mech"; "saw blades ordered" depends on "Hyd-Mech" -> not judged
- ux-aq10: "layoff plan" [is a layoff plan triggered by volume at] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-aq12: "new customer meeting" [is a meeting with] "Corvane Medical" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"; "coffee maker broken" depends on "break room coffee maker" -> not judged
- ux-au04: "kayla accepted" [is Kayla accepting] "Kayla's permanent job" -> not judged
- ux-au04: "Kayla's permanent job" [is a permanent job for] "Kayla" -> not judged
- ux-au04: "Kayla starts as permanent December 1" [is the start of permanency for] "Kayla" -> not judged
- ux-au13: "the new mats" [is a help at] "CNC 3" -> not judged
- ux-aw10: "diep lifting limit" [is a lifting limit on] "Diep Nguyen" -> not judged

Phrases used (82):

- is a job for (6)
- is supplied by (3)
- is a problem on (3)
- is stored in (3)
- waits on (2)
- wait on (2)
- is a po from (2)
- is a split of (2)
- quoted cheaper coolant than (2)
- is the rehire's new record for the same person as (1)
- is in early talks to buy (1)
- sets (1)
- is covered on setups by (1)
- goes back to for resharpening (1)
- makes (1)
- wants the next batch of (1)
- is checking the material for (1)
- is down until recalibration of (1)
- is a decision about pricing for (1)
- thinks it loses money on every bearing job, backing (1)
- is to be asked about (1)
- is a socket part sold to (1)
- is a quote from (1)
- is on overtime to clear the backlog of (1)
- invoiced (1)
- is asking about the invoice from (1)
- is retired on (1)
- is made by (1)
- is now in use on (1)
- is closed for (1)
- moves pickups for (1)
- happened at (1)
- is a near miss on (1)
- sets the starting rate of (1)
- is kept between supervisors and (1)
- is covered by (1)
- is the sign-off duty of (1)
- was diagnosed by (1)
- is a replacement bearing for (1)
- lasts until the arrival of (1)
- reduces the running speed of (1)
- makes from (1)
- are openings posted to cover the idle time at (1)
- will train whoever starts first from (1)
- made by (1)
- authorizes (1)
- finished first week on (1)
- sets the dosing for (1)
- is the burr problem concerning (1)
- makes 500 of (1)
- is a price-hold promise from (1)
- is promised only if we deliver the blanks (1)
- requires the hours from (1)
- is a due date moved by (1)
- is a due date for (1)
- is a slow-leak problem on (1)
- is the review passed by (1)
- shipped the first batch of (1)
- shipped floaters to (1)
- is a po for (1)
- fills (1)
- came in at the price held by (1)
- are the blanks sold to (1)
- is a temp supplied by (1)
- ends the assignment of (1)
- is an injury to (1)
- is on this week (1)
- is on the deburr bench instead of (1)
- raises the price of (1)
- raises the price paid by (1)
- is a certification to be gotten by (1)
- has a temp assignment (1)
- is running (1)
- is supplies for (1)
- is placed with (1)
- is a layoff plan triggered by volume at (1)
- is a meeting with (1)
- is kayla accepting (1)
- is a permanent job for (1)
- is the start of permanency for (1)
- is a help at (1)
- is a lifting limit on (1)

Dependencies (37):

- marker-3: "4140-BAR-1.25" [is supplied by] "Kvouskirk Metals"; "Kvouskirk Metals" depends on "4140-BAR-1.25"
- marker-3: "AL-6061-BAR-2" [is supplied by] "Kvouskirk Metals"; "Kvouskirk Metals" depends on "AL-6061-BAR-2"
- marker-3: "TI-BAR-1" [is supplied by] "Kvouskirk Metals"; "Kvouskirk Metals" depends on "TI-BAR-1"
- marker-4: "Traernax Lindqvist" [is covered on setups by] "Grazzalt"; "Traernax Lindqvist" depends on "Grazzalt"
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-note 13: "3260356" [is a job for] "Exatron"; "Exatron" depends on "3260356"
- ux-note 13: "3260356" [makes] "EPP-D98-1-A"; "EPP-D98-1-A" depends on "3260356"
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-note 14: "Exatron" [wants the next batch of] "EPP-D98-2-B"; "Exatron" depends on "EPP-D98-2-B"
- ux-note 14: "Darrin S." [is checking the material for] "EPP-D98-2-B"; "Darrin S." depends on "EPP-D98-2-B"
- ux-m01: "INSPECT-2" [is down until recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD"
- ux-m01: "EPP-D98-1-A" [wait on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [wait on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-t06: "3260372" [is a job for] "BSE"; "BSE" depends on "3260372"
- ux-w11: "PO 4471" [is a PO from] "Toro"; "Toro" depends on "PO 4471"
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-z01: "3260357" [is a job for] "Exatron"; "Exatron" depends on "3260357"
- ux-aa05: "beeper tagged out" [is a problem on] "FL-TOYOTA"; "beeper tagged out" depends on "FL-TOYOTA"
- ux-aa14: "shipping sign-off" [is covered by] "Brian Lowe"; "shipping sign-off" depends on "Brian Lowe"
- ux-ab02: "Replacement bearing" [is a replacement bearing for] "CNC 2 warm-up problem"; "Replacement bearing" depends on "CNC 2 warm-up problem"
- ux-ab02: "run CNC 2 at reduced speed" [lasts until the arrival of] "Replacement bearing"; "run CNC 2 at reduced speed" depends on "Replacement bearing"
- ux-ab06: "second-shift CNC operator openings" [are openings posted to cover the idle time at] "CNC 3"; "second-shift CNC operator openings" depends on "CNC 3"
- ux-ab06: "Diep Nguyen" [will train whoever starts first from] "second-shift CNC operator openings"; "second-shift CNC operator openings" depends on "Diep Nguyen"
- ux-ag03: "3260410" [is a job for] "Exatron"; "Exatron" depends on "3260410"
- ux-ai04: "Brightline price hold" [is a price-hold promise from] "Brightline Medical"; "Brightline price hold" depends on "Brightline Medical"
- ux-ai04: "Brightline price hold" [is promised only if we deliver the blanks] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-aj02: "floater due date" [is a due date moved by] "Exatron"; "floater due date" depends on "Exatron"
- ux-aj10: "tomas review passed" [is the review passed by] "Tomas Reyes"; "Tomas Reyes" depends on "tomas review passed"
- ux-al04: "Brightline's PO" [is a PO from] "Brightline Medical"; "Brightline Medical" depends on "Brightline's PO"
- ux-al04: "Brightline's PO" [is a PO for] "BL-BLANK-100"; "Brightline's PO" depends on "BL-BLANK-100"
- ux-al04: "3260455" [is a job for] "Brightline Medical"; "Brightline Medical" depends on "3260455"
- ux-al04: "3260455" [fills] "Brightline's PO"; "3260455" depends on "Brightline's PO"
- ux-am06: "Andre" [is a temp supplied by] "Staffmark"; "Andre" depends on "Staffmark"
- ux-an15: "forklift certification" [is a certification to be gotten by] "Kayla"; "Kayla" depends on "forklift certification"
- ux-aq07: "saw blades ordered" [is placed with] "Hyd-Mech"; "saw blades ordered" depends on "Hyd-Mech"
- ux-aq10: "layoff plan" [is a layoff plan triggered by volume at] "Exatron"; "layoff plan" depends on "Exatron"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"; "coffee maker broken" depends on "break room coffee maker"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (4):

- ux-m01: "EPP-D98-1-A" [wait on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [wait on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of] "Exatron" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (6):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished first week on] "CNC 3" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper coolant than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper coolant than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is on the deburr bench instead of] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (22):

- marker-2: "Trirniox" [sets] "year-end bonus pool"
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-t03: "John Fraley" [is to be asked about] "assembly fixtures"
- ux-z05: "the plant" [is closed for] "thanksgiving closure"
- ux-z05: "SHIPPING" [moves pickups for] "thanksgiving closure"
- ux-aa05: "forklift near miss" [happened at] "the dock"
- ux-ab02: "Replacement bearing" [is a replacement bearing for] "CNC 2 warm-up problem"; "Replacement bearing" depends on "CNC 2 warm-up problem"
- ux-ab02: "run CNC 2 at reduced speed" [lasts until the arrival of] "Replacement bearing"; "run CNC 2 at reduced speed" depends on "Replacement bearing"
- ux-ac13: "C1" [is a split of] "Rack C"
- ux-ac13: "C2" [is a split of] "Rack C"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1"
- ux-ad15: "TI-BAR-1" [is stored in] "C2"
- ux-ae15: "coolant dosing" [sets the dosing for] "the new coolant"
- ux-af04: "Exatron burr problem" [is the burr problem concerning] "Exatron"
- ux-ai04: "Brightline price hold" [is a price-hold promise from] "Brightline Medical"; "Brightline price hold" depends on "Brightline Medical"
- ux-ai04: "Brightline price hold" [is promised only if we deliver the blanks] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a slow-leak problem on] "FL-TOYOTA"
- ux-al04: "Brightline's PO" [came in at the price held by] "Brightline price hold"
- ux-am12: "tomas injury" [is an injury to] "Tomas Reyes"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"; "coffee maker broken" depends on "break room coffee maker"
- ux-au13: "the new mats" [is a help at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (17):

- marker-5: created dbo_Maintenance 3, filed on "Hyd-Mech blade" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (production job): no node stands for that row
- ux-z04: created dbo_Maintenance 4, filed on "GAGE-PIN-OLD" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-z04: created dbo_Maintenance 5, filed on "new HILL set" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-z05: updated dbo_Work_Center SHIPPING, filed on "SHIPPING" (work center): the node's own row
- ux-aa03: created dbo_Maintenance 6, filed on "CNC 1" (work center): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 7, filed on "beeper tagged out" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: created dbo_Purchase_Order 3, filed on "Replacement bearing" (resource): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (work center): the node's own row
- ux-ab05: created dbo_Sales_Order 51041, filed on "Exatron" (customer): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260357, filed on "floater due date" (commitment): no node stands for that row
- ux-aj02: updated dbo_Job 3260410, filed on "floater due date" (commitment): no node stands for that row
- ux-aj09: created dbo_Maintenance 8, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "saw blades ordered" (purchase order): no node stands for that row
- ux-at03: created dbo_Maintenance 9, filed on "coffee maker broken" (problem): no node stands for that row [ANOTHER CLASS]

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

Expected links missing altogether (7):

- ux-t03: mssql:dbo_Employee:FRAJ
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Customer:BRIGHTLINE
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (19):

- "Trirniox" (decision): Trirniox
- "year-end bonus pool" (resource): the bonus pool
- "Hyd-Mech blade" (equipment): a second node for equipment:saw-blade, which i41 already stands for
- "break room fridge" (equipment): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (equipment): assembly fixtures
- "thanksgiving closure" (event): the note's own event
- "the dock" (storage place): a second node for work_center:shipping, which i10 already stands for
- "Replacement bearing" (resource): the spindle bearing
- "Rack C" (storage place): rack C
- "C1" (storage place): rack C1
- "C2" (storage place): rack C2
- "the new coolant" (resource): the new coolant
- "Exatron burr problem" (problem): the Exatron burr problem
- "Brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "tomas injury" (event): the note's own event
- "break room coffee maker" (equipment): coffee maker
- "the new mats" (equipment): the new mats

Unlabelled nodes (32):

- "Skanduzz" (company, from marker-1)
- "stop quoting Aetrium below cost" (decision, from ux-m03)
- "compressor quote" (decision, from ux-v02)
- "accounting" (department, from ux-y02)
- "the plant" (resource, from ux-z05)
- "forklift near miss" (event, from ux-aa05)
- "beeper tagged out" (problem, from ux-aa05)
- "diep pay rate" (decision, from ux-aa07)
- "HR" (department, from ux-aa07)
- "shipping sign-off" (commitment, from ux-aa14)
- "run CNC 2 at reduced speed" (decision, from ux-ab02)
- "second-shift CNC operator openings" (commitment, from ux-ab06)
- "Diep says Tomas can run setups on his own" (decision, from ux-ad03)
- "coolant dosing" (decision, from ux-ae15)
- "overtime pay rate" (decision, from ux-ai06)
- "floater due date" (commitment, from ux-aj02)
- "tomas review passed" (action, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (decision, from ux-ak06)
- "andre let go" (decision, from ux-am06)
- "exatron price increase" (decision, from ux-an02)
- "forklift certification" (commitment, from ux-an15)
- "Kayla's temp assignment" (commitment, from ux-ao04)
- "saw blades ordered" (purchase order, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "new customer meeting" (event, from ux-aq12)
- "coffee maker broken" (problem, from ux-at03)
- "Kayla's permanent job" (commitment, from ux-au04)
- "kayla accepted" (decision, from ux-au04)
- "Kayla starts as permanent December 1" (event, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "diep lifting limit" (event, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (vendor; likely trade)
- "Traernax Lindqvist" (employee; likely people)
- "Grazzalt" (employee; likely people)
- "Breskund" (vendor; likely trade)
- "Glioxiomb Instruments" (customer; likely trade)
- "Darrin S." (person; likely people)
- "new HILL set" (equipment; likely production)
- "Andre" (temporary worker; likely people)
- "Kayla" (person; likely people)
- "Corvane Medical" (customer; likely trade)

Two nodes for one row (2):

- work_center:shipping: "SHIPPING" i10 (resolved) and "the dock" i73
- equipment:saw-blade: "SAW-BLADE" i41 (resolved) and "Hyd-Mech blade" i56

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

- "the dock" is an instance of storage place; its row work_center:shipping is of Work Center
- "CNC 2 warm-up problem" is an instance of problem; its row maintenance:1 is of Maintenance Issue
- "Brightline's PO" is an instance of customer purchase order; its row sales_order:51036 is of Sales Order

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (2):

- ux-aa05 "the dock" (storage place): related none by score (production 0.29, trade 0.07, people 0.05); true production
- ux-al04 "Brightline's PO" (customer purchase order): related none by score (people 0.03, production 0.09, trade 0.25); true trade

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (19):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (employee): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (employee): related people by the class node (); valid without a row
- marker-5 "Breskund" (vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (person): related people by score (people 0.89, trade 0.09, production 0.05); valid without a row
- ux-t01 "break room fridge" (equipment): related production by the class node (); unwanted
- ux-t03 "assembly fixtures" (equipment): related production by the class node (); unwanted
- ux-z04 "new HILL set" (equipment): related production by the class node (); valid without a row
- ux-ab02 "Replacement bearing" (resource): related production by score (people 0.06, production 0.67, trade 0.4); unwanted
- ux-ae15 "the new coolant" (resource): related production by score (production 0.61, trade 0.15, people 0.04); unwanted
- ux-af04 "Exatron burr problem" (problem): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (temporary worker): related people by score (production 0.04, trade 0.05, people 0.55); valid without a row
- ux-an15 "Kayla" (person): related people by score (production 0.05, trade 0.04, people 0.83); valid without a row
- ux-aq12 "Corvane Medical" (customer): related trade by the class node (); valid without a row
- ux-at03 "break room coffee maker" (equipment): related production by the class node (); unwanted
- ux-au13 "the new mats" (equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (20):

- marker-5: created dbo_Maintenance 3, named i56: filed on i56 "Hyd-Mech blade" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, no node named: unattached
- ux-z01: updated dbo_Job 3260356, named i58: filed on i58 "3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i40: filed on i40 "GAGE-PIN-OLD" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 5, named i69: filed on i69 "new HILL set" (not a row the node is tied to)
- ux-z04: updated dbo_Maintenance 5, no node named: unattached
- ux-z05: updated dbo_Work_Center SHIPPING, named i10: filed on i10 "SHIPPING" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 6, named i1: filed on i1 "CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 7, named i74: filed on i74 "beeper tagged out" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i78: filed on i78 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: created dbo_Purchase_Order 3, named i79: filed on i79 "Replacement bearing" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i2: filed on i2 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i23: filed on i23 "Exatron" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i92: filed on i92 "floater due date" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i92: filed on i92 "floater due date" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 8, named i93: filed on i93 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, no node named: unattached
- ux-aq07: created dbo_Purchase_Order 4, named i106: filed on i106 "saw blades ordered" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 9, named i110: filed on i110 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (3):

- updated production dbo_Job 3260372 {"Certs_Required":true}
- updated production dbo_Maintenance 5 {"Work_Center":"INSPECT-2"}
- updated production dbo_Job 3260357 {"Shipped_Quantity":250}

New nodes with a likely relationship the caller never came back for (63):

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
- "Skanduzz" (company, from marker-1; unlabelled)
- "Kvouskirk Metals" (vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (employee, from marker-4; valid without a row)
- "Grazzalt" (employee, from marker-4; valid without a row)
- "Breskund" (vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (customer, from marker-6; valid without a row)
- "Darrin S." (person, from ux-note 14; valid without a row)
- "break room fridge" (equipment, from ux-t01; unwanted)
- "assembly fixtures" (equipment, from ux-t03; unwanted)
- "3260372" (certified job, from ux-t06; has a row)
- "PO 4471" (customer purchase order, from ux-w11; names more than one row)
- "3260357" (production job, from ux-z01; has a row)
- "the new coolant" (resource, from ux-ae15; unwanted)
- "Exatron burr problem" (problem, from ux-af04; unwanted)
- "3260410" (production job, from ux-ag03; has a row)
- "3260455" (production job, from ux-al04; has a row)
- "Andre" (temporary worker, from ux-am06; valid without a row)
- "Kayla" (person, from ux-an15; valid without a row)
- "Corvane Medical" (customer, from ux-aq12; valid without a row)
- "break room coffee maker" (equipment, from ux-at03; unwanted)
- "the new mats" (equipment, from ux-au13; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 6: {"Maintenance":6,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup alarm (beeper) not working; forklift backed up without it - near miss at the dock, nobody hurt. Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Warm-up routine runs long; operator reports slow spindle warm-up. Diagnosed by Diep Nguyen: worn spindle bearing, not the warm-up routine; grinding at low RPM. Replacement bearing ordered from machine builder, about 10 days out (ETA ~2026-11-20)." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (10):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech saw blade; old blade goes back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-08","Description":"Retired the old pin gauge set on INSPECT-2; new HILL pin gauge set is in use from 2026-11-08","Status":"Closed"}
- ux-z04: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"INSPECT-2","Opened":"2026-11-08","Description":"New HILL pin gauge set now in use on INSPECT-2 as of 2026-11-08","Status":"Closed"}
- ux-z05: updated Work_Center SHIPPING: Status_Note null -> "Plant closed Thu-Fri for Thanksgiving; shipping pickups moved to Wednesday."
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until spindle bearing replacement arrives (~2026-11-20); worn spindle bearing diagnosed, grinding at low RPM."
- ux-ab02: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"MAZAK","Description":"Spindle bearing for CNC 2 - replacement for worn spindle bearing, from the machine builder, about 10 days out (ETA ~2026-11-20)","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 8: {"Maintenance":8,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire","Status":"Open"}
- ux-at03: created Maintenance 9: {"Maintenance":9,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (1):

- graph_relate {"a":"i79","b":"i78","dependency":"b depends on a","how":"is a replacement bearing for"} -> i79 and i78 are already related in this note

Caller calls refused (8):

- production_read_records {"entity":"dbo_Material","filter":"Part_Number eq '4140-BAR-1.25'","first":1} -> Could not find a property named \u0027Part_Number\u0027 on type \u0027default_namespace.dbo_Material.dbo.Material\u0027.
- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Swapped the Hyd-Mech saw blade; old blade goes back to Breskund for resharpening","Equipment":"SAW-BLADE","Status":"Clo -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"entity":"dbo_Customer","data":{"Name":"Glioxiomb Instruments","Status":"Credit Hold"},"node":"i57"} -> Permission denied for create on entity \u0027dbo_Customer\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7.","Status":"Closed","Work_Center":"CNC 1"},"en -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"node":"i23","data":{"Sales_Order":51041,"Customer":"EXATRON","Status":"Open","Order_Date":"2026-11-10"},"entity":"dbo_Sales_Order"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"TI-BAR-1"},"fields":{"Location":"C1"},"node":"i83"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- people_read_records {"entity":"dbo_Employee","filter":"Employee eq 'REYT'","select":"*"} -> Invalid field to be returned requested: *
- production_update_record {"entity":"dbo_Material","keys":{"Material":"EPP-D98-2-B"},"fields":{"Unit_Price":15.1}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.

Graph rules broken (0):

- none

## merged-2

New nodes made with no search for that name before it (5):

- ux-aa03: "coolant concentration" (searched for "CNC 1")
- ux-ac13: "C1" (searched for "Brightline", "rack")
- ux-ac13: "C2" (searched for "Brightline", "rack")
- ux-ad03: "first week on CNC 3" (searched for "Tomas Reyes")
- ux-an02: "raising Exatron's floater price to 15.10" (no search in the note)

Expected links to an existing node, (a), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i95 "3260455"): not linked

Expected links to an existing node, (b), not linked (6):

- ux-z01: mssql:dbo_Work_Center:FINAL INSP (existing i7 "FINAL INSP"): not linked; searches: "3260357", "FINAL INSP"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i36 "AL-6061-BAR-2"): not linked; searches: "Brightline", "rack"
- ux-ad03: mssql:dbo_Employee:REYT (existing i33 "Tomas"): not linked; searches: "Tomas Reyes"
- ux-ad03: mssql:dbo_Work_Center:CNC 3 (existing i3 "CNC 3"): not linked; searches: "Tomas Reyes"
- ux-aq01: mssql:dbo_Work_Center:CNC 5 (existing i5 "CNC 5"): not linked; searches: "CNC 5"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i14 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blade", "band saw"

Expected links to an existing node, (c), not linked (0):

- none

Where the recurring names landed (13):

- "CNC 1" under work center (has a row)
- "CNC 2" under work center (has a row)
- "CNC 2 warm-up problem" under problem (has a row)
- "Rack C" under storage place (unwanted)
- "C1" under storage place (unwanted)
- "C2" under storage place (unwanted)
- "Exatron burr problem" under problem (unwanted)
- "brightline price hold" under commitment (unwanted)
- "Kayla" under person (valid without a row)
- "Kayla getting her forklift certification" under decision (unlabelled)
- "Kayla's temp assignment is extended through January" under decision (unlabelled)
- "three saw blades" under purchase order (unlabelled)
- "Corvane Medical" under company (valid without a row)

Re-flagged nodes (4):

- ux-ad15 "Rack C" (storage place): none by score; true no row
- ux-ad15 "C1" (storage place): none by score; true no row
- ux-ad15 "C2" (storage place): none by score; true no row
- ux-ak06 "payroll" (department): none by score; true no row

Worker's nodes with a row still unflagged at the end (0):

- none

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (1):

- "Hyd-Mech blade" i54 (equipment:saw-blade) after i41 (seeded)

Links to a seeded node the key does not expect (22):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "Hyd-Mech" (vendor:hydmech)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-z05: "SHIPPING" (work_center:shipping)
- ux-aa05: "SHIPPING" (work_center:shipping)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj09: "FL-HYSTER" (equipment:fl-hyster)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (53):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in person (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" in company (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron backlog" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage set" in equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "new HILL set" in equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge" in equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "GAGE-PIN" in equipment (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (9 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota" in equipment (1 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" in equipment (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (6 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC operator" (6 matches): plain rank 3, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blank" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (2 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" in vendor (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" in vendor (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" in vendor (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in work center (5 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (3 matches): plain rank 2, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "band saw" (2 matches): plain rank 2, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (9 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (2):

- graph_relate: 1
- graph_new_instance: 1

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
- "Hyd-Mech blade" is under equipment; its row equipment:saw-blade wants Equipment
- "3260356" is under production job; its row job:3260356 wants Job
- "3260372" is under certified job; its row job:3260372 wants Job
- "3260357" is under production job; its row job:3260357 wants Job
- "CNC 2 warm-up problem" is under problem; its row maintenance:1 wants Maintenance Issue
- "3260410" is under production job; its row job:3260410 wants Job
- "3260455" is under certified job; its row job:3260455 wants Job

Notes where the worker made no call (0):

- none

Nodes by class: agent 0, commitment 4, event 8, resource 2, decision 16, action 2, person 2, employee 11, temporary worker 1, company 2, customer 8, vendor 10, department 1, work center 10, equipment 7, material 3, part 6, storage place 3, order 0, sales order 2, purchase order 2, customer purchase order 1, production job 3, certified job 2, job step 0, work done 2, problem 7.

The class tree merged-2 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - person: 2
        - employee: 11
        - temporary worker: 1
    - company: 2
        - customer: 8
        - vendor: 10
    - department: 1
- commitment: 4
    - order: 0
        - sales order: 2
        - purchase order: 2
        - customer purchase order: 1
    - production job: 3
        - certified job: 2
    - job step: 0
- event: 8
    - decision: 16
    - action: 2
        - work done: 2
    - problem: 7
- resource: 2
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

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (2):

- "3260372" is an instance of certified job; its row job:3260372 is of Job
- "3260455" is an instance of certified job; its row job:3260455 is of Job

Relationships between instances, each with how it stands against the source (90):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- marker-3: "Kvouskirk Metals" [is replacing as bar stock supplier] "Metal Supply Co" -> not judged
- marker-4: "Traernax Lindqvist" [is covered on setups by] "Grazzalt" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [is a job to make] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "EPP-D98-2-B" [is sold to] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "INSPECT-2" [is down until the recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m03: "aetrium pricing" [is a pricing decision about] "Aetrium" -> not judged
- ux-m03: "aetrium pricing" [was raised over the view of] "Karl Moberg" -> not judged
- ux-t06: "3260372" [is a job for] "BSE" -> not judged
- ux-t07: "cohu pricing" [is a pricing decision about] "Cohu" -> not judged
- ux-t22: "late cryo-optic parts" [blames the scheduling of] "INSPECT-2" -> not judged
- ux-v02: "$1,840 a year for quarterly compressor service" [is a price quoted by] "John Henry Foster" -> not judged
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a PO of] "Toro" -> not judged
- ux-y02: "HILL" [invoiced the gage pins] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z04: "HILL pin gage set" [is the new pin gage set on] "INSPECT-2" -> not judged
- ux-z04: "GAGE-PIN-OLD" [is the old pin gage set on] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z05: "Thanksgiving closure" [is the closure that moves the shipping pickups at] "SHIPPING" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [is a near miss at] "SHIPPING" -> not judged
- ux-aa05: "forklift near miss" [is a near miss on] "FL-TOYOTA" -> not judged
- ux-aa05: "the beeper" [is a problem on] "FL-TOYOTA" -> not judged
- ux-aa05: "forklift near miss" [happened without] "the beeper" -> not judged
- ux-aa07: "21.50 an hour starting rate" [is a starting pay rate set for] "Diep Nguyen" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off while] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2"; "CNC 2" depends on "CNC 2 warm-up problem" -> not judged
- ux-ab02: "Replacement bearing" [is a replacement part for] "CNC 2" -> not judged
- ux-ab05: "repeat order" [is an order from] "Exatron" -> not judged
- ux-ab05: "3260357" [is a job under] "repeat order"; "3260357" depends on "repeat order" -> not judged
- ux-ab05: "3260357" [is a job to make from] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25" -> not judged
- ux-ab06: "second-shift CNC operator opening" [is an opening to cover the gap that left] "CNC 3"; "CNC 3" depends on "second-shift CNC operator opening" -> not judged
- ux-ab06: "second-shift CNC operator opening" [is a hire that Diep will train] "Diep Nguyen" -> not judged
- ux-ac13: "Rack C" [was split into] "C1" -> not judged
- ux-ac13: "Rack C" [was split into] "C2" -> not judged
- ux-ac13: "C1" [holds] "TI-BAR-1" -> not judged
- ux-ad03: "first week on CNC 3" [was a first week of work at] "CNC 3" -> not judged
- ux-ad03: "first week on CNC 3" [was the first week of work done by] "Tomas Reyes" -> not judged
- ux-ad03: "Tomas can run setups on his own from next Monday" [says he can run setups on his own] "Tomas Reyes" -> not judged
- ux-ad03: "Tomas can run setups on his own from next Monday" [will have him run setups at] "CNC 3" -> not judged
- ux-ad03: "Tomas can run setups on his own from next Monday" [was made by] "Diep Nguyen" -> not judged
- ux-ad15: "C1" [holds] "AL-6061-BAR-2" -> not judged
- ux-ad15: "C2" [holds] "TI-BAR-1" -> not judged
- ux-af04: "Exatron burr problem" [is a problem on the job for] "Exatron" -> not judged
- ux-af04: "no plans for layoffs" [was decided after] "Exatron burr problem" -> not judged
- ux-ag03: "new order" [is an order from] "Exatron" -> not judged
- ux-ag03: "3260410" [is a job under] "new order"; "3260410" depends on "new order" -> not judged
- ux-ag03: "3260410" [is a job to make] "EPP-D98-2-B" -> not judged
- ux-ai04: "Brightline Medical" [agreed to the price hold] "brightline price hold" -> not judged
- ux-ai04: "brightline price hold" [is a price hold on the blanks] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-ai06: "overtime pay rate" [needs the hours in by Monday noon for] "payroll" -> not judged
- ux-aj02: "Exatron" [moved the due date of] "3260410" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "FL-HYSTER" -> not judged
- ux-aj10: "90-day review passed" [is a review passed by] "Tomas Reyes" -> not judged
- ux-ak03: "first floaters shipped" [shipped 250 of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [shipped the floaters of] "Exatron" -> not judged
- ux-ak06: "payroll switches to biweekly" [is a decision about how it pays] "payroll" -> not judged
- ux-al04: "3260455" [is a job for] "Brightline Medical"; "3260455" depends on "Brightline Medical" -> not judged
- ux-al04: "3260455" [is a job to make] "BL-BLANK-100"; "3260455" depends on "BL-BLANK-100" -> not judged
- ux-am02: "BL-BLANK-100" [is sold to] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temporary worker supplied by] "Staffmark" -> not judged
- ux-am06: "ending Andre's assignment Friday" [ends the assignment of] "Andre" -> not judged
- ux-am10: "Master Fluid" [is cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [is cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "strained his back lifting a bundle" [is a back-strain injury suffered by] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is on this week at] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is off this week instead of working at] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "raising Exatron's floater price to 15.10" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "raising Exatron's floater price to 15.10" [is a price change for] "Exatron" -> not judged
- ux-an15: "Kayla getting her forklift certification" [is a decision by] "Kayla" -> not judged
- ux-ao04: "Kayla's temp assignment is extended through January" [extends the temp assignment of] "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute over the last invoice sent to] "Exatron" -> not judged
- ux-aq01: "Diep is running CNC 5 this afternoon" [is work done by] "Diep Nguyen"; "Diep is running CNC 5 this afternoon" depends on "Diep Nguyen" -> not judged
- ux-aq01: "Diep is running CNC 5 this afternoon" [is work done at] "CNC 5"; "Diep is running CNC 5 this afternoon" depends on "CNC 5" -> not judged
- ux-aq07: "three saw blades" [is an order with] "Hyd-Mech"; "three saw blades" depends on "Hyd-Mech" -> not judged
- ux-aq07: "three saw blades" [is three saw blades for] "SAW" -> not judged
- ux-aq10: "layoff plan" [is a layoff plan triggered by falling volume for] "Exatron" -> not judged
- ux-ar02: "20 sample parts" [is a sample request from] "Corvane Medical"; "20 sample parts" depends on "Corvane Medical" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "the time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "the permanent job" [is accepted by] "Kayla"; "the permanent job" depends on "Kayla" -> not judged
- ux-aw10: "no lifting over 20 pounds for two weeks" [is a lifting limit for] "Diep Nguyen"; "no lifting over 20 pounds for two weeks" depends on "Diep Nguyen" -> not judged

Phrases used (70):

- is a problem on (5)
- waits on (4)
- is a job for (3)
- is a job to make (3)
- holds (3)
- covers setups on (2)
- is sold to (2)
- is a pricing decision about (2)
- is an order from (2)
- is a job under (2)
- was split into (2)
- is cheaper than (2)
- is the rehire's new record for the same person as (1)
- is replacing as bar stock supplier (1)
- is covered on setups by (1)
- goes back to for resharpening (1)
- is checking material for (1)
- is down until the recalibration of (1)
- was raised over the view of (1)
- blames the scheduling of (1)
- is a price quoted by (1)
- is on overtime to clear the backlog of (1)
- is a po of (1)
- invoiced the gage pins (1)
- is the new pin gage set on (1)
- is the old pin gage set on (1)
- is the closure that moves the shipping pickups at (1)
- is a near miss at (1)
- is a near miss on (1)
- happened without (1)
- is a starting pay rate set for (1)
- covers shipping sign-off while (1)
- is a replacement part for (1)
- is a job to make from (1)
- is an opening to cover the gap that left (1)
- is a hire that diep will train (1)
- was a first week of work at (1)
- was the first week of work done by (1)
- says he can run setups on his own (1)
- will have him run setups at (1)
- was made by (1)
- is a problem on the job for (1)
- was decided after (1)
- agreed to the price hold (1)
- is a price hold on the blanks (1)
- needs the hours in by monday noon for (1)
- moved the due date of (1)
- is a review passed by (1)
- shipped 250 of (1)
- shipped the floaters of (1)
- is a decision about how it pays (1)
- is a temporary worker supplied by (1)
- ends the assignment of (1)
- is a back-strain injury suffered by (1)
- is on this week at (1)
- is off this week instead of working at (1)
- raises the price of (1)
- is a price change for (1)
- is a decision by (1)
- extends the temp assignment of (1)
- is a dispute over the last invoice sent to (1)
- is work done by (1)
- is work done at (1)
- is an order with (1)
- is three saw blades for (1)
- is a layoff plan triggered by falling volume for (1)
- is a sample request from (1)
- is posted next to (1)
- is accepted by (1)
- is a lifting limit for (1)

Dependencies (20):

- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "INSPECT-2" [is down until the recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD"
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2"; "CNC 2" depends on "CNC 2 warm-up problem"
- ux-ab05: "3260357" [is a job under] "repeat order"; "3260357" depends on "repeat order"
- ux-ab05: "3260357" [is a job to make from] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25"
- ux-ab06: "second-shift CNC operator opening" [is an opening to cover the gap that left] "CNC 3"; "CNC 3" depends on "second-shift CNC operator opening"
- ux-ag03: "3260410" [is a job under] "new order"; "3260410" depends on "new order"
- ux-ai04: "brightline price hold" [is a price hold on the blanks] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-al04: "3260455" [is a job for] "Brightline Medical"; "3260455" depends on "Brightline Medical"
- ux-al04: "3260455" [is a job to make] "BL-BLANK-100"; "3260455" depends on "BL-BLANK-100"
- ux-aq01: "Diep is running CNC 5 this afternoon" [is work done by] "Diep Nguyen"; "Diep is running CNC 5 this afternoon" depends on "Diep Nguyen"
- ux-aq01: "Diep is running CNC 5 this afternoon" [is work done at] "CNC 5"; "Diep is running CNC 5 this afternoon" depends on "CNC 5"
- ux-aq07: "three saw blades" [is an order with] "Hyd-Mech"; "three saw blades" depends on "Hyd-Mech"
- ux-ar02: "20 sample parts" [is a sample request from] "Corvane Medical"; "20 sample parts" depends on "Corvane Medical"
- ux-au04: "the permanent job" [is accepted by] "Kayla"; "the permanent job" depends on "Kayla"
- ux-aw10: "no lifting over 20 pounds for two weeks" [is a lifting limit for] "Diep Nguyen"; "no lifting over 20 pounds for two weeks" depends on "Diep Nguyen"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (4):

- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of] "Exatron" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced the gage pins] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (6):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both)
- ux-aa14: "Brian Lowe" [covers shipping sign-off while] "Marisol Vega" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [is cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [is cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on this week at] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off this week instead of working at] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (15):

- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-z05: "Thanksgiving closure" [is the closure that moves the shipping pickups at] "SHIPPING"
- ux-ab02: "Replacement bearing" [is a replacement part for] "CNC 2"
- ux-ac13: "Rack C" [was split into] "C1"
- ux-ac13: "Rack C" [was split into] "C2"
- ux-ac13: "C1" [holds] "TI-BAR-1"
- ux-ad15: "C1" [holds] "AL-6061-BAR-2"
- ux-ad15: "C2" [holds] "TI-BAR-1"
- ux-af04: "Exatron burr problem" [is a problem on the job for] "Exatron"
- ux-af04: "no plans for layoffs" [was decided after] "Exatron burr problem"
- ux-ai04: "Brightline Medical" [agreed to the price hold] "brightline price hold"
- ux-ai04: "brightline price hold" [is a price hold on the blanks] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a problem on] "FL-HYSTER"
- ux-as08: "holiday schedule" [is posted next to] "the time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (21):

- marker-5: created dbo_Maintenance 3, filed on "Hyd-Mech blade" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (certified job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (production job): no node stands for that row
- ux-z04: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-z05: updated dbo_Work_Center SHIPPING, filed on "SHIPPING" (work center): the node's own row
- ux-aa03: created dbo_Maintenance 4, filed on "coolant concentration" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 5, filed on "the beeper" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (work center): the node's own row
- ux-ab05: created dbo_Sales_Order 51041, filed on "repeat order" (sales order): no node stands for that row
- ux-ab05: created dbo_Purchase_Order 3, filed on "4140-BAR-1.25" (material): no node stands for that row [ANOTHER CLASS]
- ux-ab05: updated dbo_Job 3260357, filed on "3260357" (production job): no node stands for that row
- ux-ag03: created dbo_Sales_Order 51042, filed on "new order" (sales order): no node stands for that row
- ux-ag03: updated dbo_Job 3260410, filed on "3260410" (production job): no node stands for that row
- ux-aj02: updated dbo_Job 3260410, filed on "3260410" (production job): no node stands for that row
- ux-aj09: created dbo_Maintenance 6, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260357, filed on "first floaters shipped" (action): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Sales_Order 51041, filed on "first floaters shipped" (action): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (purchase order): no node stands for that row
- ux-at03: created dbo_Maintenance 7, filed on "coffee maker broken" (problem): no node stands for that row [ANOTHER CLASS]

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

Expected links missing altogether (8):

- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ad03: mssql:dbo_Employee:REYT
- ux-ad03: mssql:dbo_Work_Center:CNC 3
- ux-am02: mssql:dbo_Job:3260455
- ux-aq01: mssql:dbo_Work_Center:CNC 5
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (15):

- "Trirniox" (decision): Trirniox
- "Hyd-Mech blade" (equipment): a second node for equipment:saw-blade, which i41 already stands for
- "break room fridge" (resource): break room fridge
- "holiday party" (event): holiday party
- "Thanksgiving closure" (event): the note's own event
- "Replacement bearing" (purchase order): the spindle bearing
- "Rack C" (storage place): rack C
- "C1" (storage place): rack C1
- "C2" (storage place): rack C2
- "Exatron burr problem" (problem): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "holiday schedule" (decision): holiday schedule
- "the time clock" (resource): time clock
- "break room coffee maker" (equipment): coffee maker

Unlabelled nodes (36):

- "aetrium pricing" (decision, from ux-m03)
- "cohu pricing" (decision, from ux-t07)
- "late cryo-optic parts" (problem, from ux-t22)
- "$1,840 a year for quarterly compressor service" (decision, from ux-v02)
- "HILL pin gage set" (equipment, from ux-z04)
- "coolant concentration" (problem, from ux-aa03)
- "forklift near miss" (event, from ux-aa05)
- "the beeper" (problem, from ux-aa05)
- "21.50 an hour starting rate" (decision, from ux-aa07)
- "repeat order" (sales order, from ux-ab05)
- "second-shift CNC operator opening" (commitment, from ux-ab06)
- "Thursday meeting" (event, from ux-ab11)
- "first week on CNC 3" (work done, from ux-ad03)
- "Tomas can run setups on his own from next Monday" (decision, from ux-ad03)
- "With the new coolant the dosing changes to 6 percent instead of 5" (decision, from ux-ae15)
- "no plans for layoffs" (decision, from ux-af04)
- "new order" (sales order, from ux-ag03)
- "overtime pay rate" (decision, from ux-ai06)
- "payroll" (department, from ux-ai06)
- "90-day review passed" (event, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "payroll switches to biweekly" (decision, from ux-ak06)
- "ending Andre's assignment Friday" (decision, from ux-am06)
- "strained his back lifting a bundle" (event, from ux-am12)
- "raising Exatron's floater price to 15.10" (decision, from ux-an02)
- "Kayla getting her forklift certification" (decision, from ux-an15)
- "Kayla's temp assignment is extended through January" (decision, from ux-ao04)
- "exatron dispute" (action, from ux-ao12)
- "Diep is running CNC 5 this afternoon" (work done, from ux-aq01)
- "three saw blades" (purchase order, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "20 sample parts" (commitment, from ux-ar02)
- "coffee maker broken" (problem, from ux-at03)
- "the permanent job" (commitment, from ux-au04)
- "owner retiring in two years and selling the shop" (event, from ux-av06)
- "no lifting over 20 pounds for two weeks" (event, from ux-aw10)

Valid nodes without a row (10):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (vendor; likely trade)
- "Traernax Lindqvist" (employee; likely people)
- "Grazzalt" (employee; likely people)
- "Breskund" (vendor; likely trade)
- "Glioxiomb Instruments" (customer; likely trade)
- "Darrin S." (person; likely people)
- "Andre" (temporary worker; likely people)
- "Kayla" (person; likely people)
- "Corvane Medical" (company; likely trade)

Two nodes for one row (1):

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

Nodes that have a row and sit under another class (1):

- "CNC 2 warm-up problem" is an instance of problem; its row maintenance:1 is of Maintenance Issue

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (15):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (employee): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (employee): related people by the class node (); valid without a row
- marker-5 "Breskund" (vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (person): related people by score (production 0.06, people 0.87, trade 0.09); valid without a row
- ux-t01 "break room fridge" (resource): related production by score (production 0.55, trade 0.04, people 0.03); unwanted
- ux-ab02 "Replacement bearing" (purchase order): related trade by the class node (); unwanted
- ux-af04 "Exatron burr problem" (problem): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (temporary worker): related people by score (people 0.53, trade 0.05, production 0.05); valid without a row
- ux-an15 "Kayla" (person): related people by score (production 0.05, people 0.82, trade 0.05); valid without a row
- ux-aq12 "Corvane Medical" (company): related trade by the class node (); valid without a row
- ux-at03 "break room coffee maker" (equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (21):

- marker-5: created dbo_Maintenance 3, named i54: filed on i54 "Hyd-Mech blade" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i61: filed on i61 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i56: filed on i56 "3260356" (not a row the node is tied to)
- ux-z04: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-z05: updated dbo_Work_Center SHIPPING, named i10: filed on i10 "SHIPPING" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 4, named i69: filed on i69 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i71: filed on i71 "the beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i73: filed on i73 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i2: filed on i2 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i75: filed on i75 "repeat order" (not a row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, named i35: filed on i35 "4140-BAR-1.25" (not a row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, named i66: filed on i66 "3260357" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 51042, named i86: filed on i86 "new order" (not a row the node is tied to)
- ux-ag03: updated dbo_Job 3260410, named i87: filed on i87 "3260410" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i87: filed on i87 "3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 6, named i91: filed on i91 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i93: filed on i93 "first floaters shipped" (not a row the node is tied to)
- ux-ak03: updated dbo_Sales_Order 51041, named i93: filed on i93 "first floaters shipped" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i105: filed on i105 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 7, named i112: filed on i112 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (0):

- none

New nodes with a likely relationship the caller never came back for (63):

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
- "EPP-D98-2-B" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Kvouskirk Metals" (vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (employee, from marker-4; valid without a row)
- "Grazzalt" (employee, from marker-4; valid without a row)
- "Breskund" (vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (customer, from marker-6; valid without a row)
- "Darrin S." (person, from ux-note 14; valid without a row)
- "break room fridge" (resource, from ux-t01; unwanted)
- "late cryo-optic parts" (problem, from ux-t22; unlabelled)
- "PO 4471" (customer purchase order, from ux-w11; names more than one row)
- "HILL pin gage set" (equipment, from ux-z04; unlabelled)
- "Replacement bearing" (purchase order, from ux-ab02; unwanted)
- "first week on CNC 3" (work done, from ux-ad03; unlabelled)
- "Exatron burr problem" (problem, from ux-af04; unwanted)
- "3260455" (certified job, from ux-al04; has a row)
- "Andre" (temporary worker, from ux-am06; valid without a row)
- "Kayla" (person, from ux-an15; valid without a row)
- "Diep is running CNC 5 this afternoon" (work done, from ux-aq01; unlabelled)
- "Corvane Medical" (company, from ux-aq12; valid without a row)
- "break room coffee maker" (equipment, from ux-at03; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6-8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Back-up beeper not working on Toyota forklift; tagged out until replaced","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Warm-up routine runs long; operator reports slow spindle warm-up. Diagnosed 2026-11-10 by Diep Nguyen: worn spindle bearing (grinding heard at low RPM), not the warm-up routine. Replacement bearing ordered from the machine builder, ETA about 10 days. Run CNC 2 at reduced speed until replacement is in." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until GAGE-PIN-OLD pin gage set is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (3):

- ux-ab05: updated Job 3260357: Sales_Order 51012 -> 51041, Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-15"
- ux-ag03: updated Job 3260410: Sales_Order 51031 -> 51042
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (11):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":null,"Work_Center":"SAW","Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; old blade sent back to Breskund for resharpening.","Status":"Closed"} [a marker record: no label]
- ux-z04: updated Work_Center INSPECT-2: Status "Down" -> "Up", Status_Note "Down until GAGE-PIN-OLD pin gage set is recalibrated" -> "GAGE-PIN-OLD retired; new HILL pin gage set in use from 2026-11-08"
- ux-z05: updated Work_Center SHIPPING: Status_Note null -> "Plant closed Thu-Fri Nov 26-27, 2026 for Thanksgiving; shipping pickups moved to Wed Nov 25, 2026."
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until spindle bearing replacement is in; bearing ordered from machine builder 2026-11-10, ETA ~10 days (per D. Nguyen diagnosis: worn spindle bearing)."
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140-BAR-1.25 (4140 bar 1.25 in) for job 3260357","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-HYSTER","Work_Center":null,"Opened":"2026-11-17","Description":"Forklift has a slow leak in the front left tire.","Status":"Open"}
- ux-ak03: updated Sales_Order 51041: Status "Open" -> "Shipped"
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (2):

- graph_relate {"a":"i23","b":"i87","how":"will take partial shipments on","dependency":"none"} -> i23 and i87 are already related in this note
- graph_new_instance {"name":"the time clock","classes":["equipment"]} -> the class equipment is not among this note's candidate classes

Caller calls refused (15):

- people_create_record {"data":{"Employee":"TRALI","First_Name":"Traernax","Last_Name":"Lindqvist","Status":"Inactive","Type":"Regular","Department":"Machining","Hire_Date":"2026-11-02","Pay_Ra -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"Swapped the Hyd-Mech blade; old blade sent back to Breskund for resharpening.","Status":"Closed","Work_Center":"SAW"},"entity":"dbo_Maintenance"," -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Coolant concentration read 4 percent, below the 6-8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed","Work_Center":"CNC 1" -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Back-up beeper not working on Toyota forklift; tagged out until replaced","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","nod -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i72"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- production_read_records {"entity":"dbo_Employee","first":1} -> Entity 'dbo_Employee' is not defined in the data source production.
- people_update_record {"entity":"dbo_Employee","fields":{"Status":"Out"},"keys":{"Employee":"VEGM"}} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"entity":"dbo_Purchase_Order","data":{"Vendor":null,"Description":"Spindle bearing replacement for CNC 2, ordered from the machine builder; ETA about 10 days","Order_Dat -> Request validation failed: Invalid value for field Vendor in request body.
- trade_create_record {"entity":"dbo_Purchase_Order","data":{"Description":"Spindle bearing replacement for CNC 2, ordered from the machine builder; ETA about 10 days","Order_Date":"2026-11-10 -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i75"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Description":"4140-BAR-1.25 (4140 bar 1.25 in) for job 3260357","Status":"Open","Vendor":"METALSUP"},"entity":"dbo_Purchase_Order","node":"i35"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i86"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- people_read_records {"entity":"dbo_Employee","filter":"Employee eq 'REYT'","select":"Employee,First_Name,Last_Name,Status,Hire_Date,Review_Date"} -> Invalid field to be returned requested: Review_Date
- production_read_records {"after":"W3siRW50aXR5TmFtZSI6ImRib19Kb2JfT3BlcmF0aW9uIiwiRmllbGROYW1lIjoiSm9iX09wZXJhdGlvbiIsIkZpZWxkVmFsdWUiOjEsIkRpcmVjdGlvbiI6MH1d","entity":"dbo_Job_Operation","firs -> Could not match order by column Job with a column in the pagination token with the same name and direction.
- trade_create_record {"data":{"Description":"Three saw blades for Hyd-Mech","Status":"Open","Vendor":"HYDMECH"},"entity":"dbo_Purchase_Order","node":"i105"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.

Graph rules broken (0):

- none

## wide-1

New nodes made with no search for that name before it (3):

- ux-aa07: "starting rate 21.50" (searched for "Diep", "HR")
- ux-ac13: "C1" (searched for "Brightline", "rack", "titanium bar")
- ux-ac13: "C2" (searched for "Brightline", "rack", "titanium bar")

Expected links to an existing node, (a), not linked (3):

- ux-m01: mssql:dbo_Work_Center:INSPECT-2 (existing i8 "inspect-"): not linked
- ux-m01: mssql:dbo_Customer:EXATRON (existing i23 "EXATRON"): not linked
- ux-ab05: mssql:dbo_Customer:EXATRON (existing i23 "EXATRON"): not linked

Expected links to an existing node, (b), not linked (3):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i36 "AL-6061-BAR-2"): not linked; searches: "Brightline", "rack", "titanium bar"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i14 "HYDMECH"): not linked; searches: "Hyd-Mech", "band saw", "saw blade", "saw"
- ux-aq07: mssql:dbo_Work_Center:SAW (existing i9 "SAW"): not linked; searches: "Hyd-Mech", "band saw", "saw blade", "saw"

Expected links to an existing node, (c), not linked (7):

- ux-m01: mssql:dbo_Employee:LUCASP (existing i30 "Lucas"): not linked; searches: none
- ux-aa05: mssql:dbo_Equipment:FL-TOYOTA (existing i39 "Toyota forklift"): not linked; searches: none
- ux-ab05: mssql:dbo_Job:3260357 (existing i67 "3260357"): not linked; searches: none
- ux-ab05: mssql:dbo_Material:4140-BAR-1.25 (existing i35 "4140-BAR-1.25"): not linked; searches: none
- ux-ai04: mssql:dbo_Customer:BRIGHTLINE (existing i20 "BRIGHTLINE"): not linked; searches: none
- ux-ai04: mssql:dbo_Material:BL-BLANK-100 (existing i43 "Brightline blanks"): not linked; searches: none
- ux-am02: mssql:dbo_Job:3260455 (existing i94 "3260455"): not linked; searches: "Brightline", "blank"

Where the recurring names landed (11):

- "CNC 1" under work center (has a row)
- "CNC 2" under work center (has a row)
- "cnc 2 spindle bearing" under problem (has a row)
- "run CNC 2 at reduced speed until then" under decision (unlabelled)
- "Rack C" under storage place (unwanted)
- "C1" under storage place (unwanted)
- "C2" under storage place (unwanted)
- "Exatron burr problem" under problem (unwanted)
- "Kayla" under person (valid without a row)
- "Kayla's temp assignment extended through January" under decision (unlabelled)
- "Corvane Medical" under company (valid without a row)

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

- "Hyd-Mech blade" i54 (equipment:saw-blade) after i41 (seeded)

Links to a seeded node the key does not expect (17):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "Hyd-Mech" (vendor:hydmech)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-z05: "SHIPPING" (work_center:shipping)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (50):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage" in equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Work_Center:INSPECT-2: search "INSPECT-2" in work center (2 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Vendor:HILL: search "HILL" (2 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (8 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "second-shift CNC operator openings" (7 matches): plain rank 3, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium bar" in material (3 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "titanium bar" in material (3 matches): plain rank 2, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (3 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "STAFFMRK" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer's" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr" (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" (8 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "band saw" (2 matches): plain rank 2, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (3 matches): plain rank 2, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw" (2 matches): plain rank 1, jev rank -
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (8 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (2):

- graph_relate: 12
- graph_add_class: 2

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (1):

- ux-al04 "Brightline's PO" (customer purchase order): flagged none by score; true trade; scores production 0.08, trade 0.25, people 0.03; evidence production 0, people 0, trade 0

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
- "3260356" is under production job; its row job:3260356 wants Job
- "3260372" is under certified job; its row job:3260372 wants Job
- "3260357" is under production job; its row job:3260357 wants Job
- "cnc 2 spindle bearing" is under problem; its row maintenance:1 wants Maintenance Issue
- "3260410" is under production job; its row job:3260410 wants Job
- "Brightline's PO" is under customer purchase order; its row sales_order:51036 wants Sales Order
- "3260455" is under production job; its row job:3260455 wants Job

Notes where the worker made no call (5):

- marker-2
- ux-m01
- ux-aa05
- ux-ab05
- ux-ai04

Nodes by class: agent 1, commitment 5, event 6, resource 4, decision 11, action 3, person 2, employee 11, temporary worker 1, company 2, customer 8, vendor 10, department 2, work center 10, equipment 8, material 3, part 6, storage place 3, order 0, sales order 0, purchase order 0, customer purchase order 2, production job 4, certified job 1, job step 0, work done 1, problem 6.

The class tree wide-1 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - person: 2
        - employee: 11
        - temporary worker: 1
    - company: 2
        - customer: 8
        - vendor: 10
    - department: 2
- commitment: 5
    - order: 0
        - sales order: 0
        - purchase order: 0
        - customer purchase order: 2
    - production job: 4
        - certified job: 1
    - job step: 0
- event: 6
    - decision: 11
    - action: 3
        - work done: 1
    - problem: 6
- resource: 4
    - work center: 10
    - equipment: 8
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

Nodes with more than one class (0):

- none

Nodes that have a row and sit under a grown subclass of its class (1):

- "3260372" is an instance of certified job; its row job:3260372 is of Job

Relationships between instances, each with how it stands against the source (78):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-3: "Kvouskirk Metals" [will supply bar stock to] "TI-BAR-1" -> not judged
- marker-3: "Kvouskirk Metals" [will supply bar stock to] "AL-6061-BAR-2" -> not judged
- marker-3: "Kvouskirk Metals" [will supply bar stock to] "4140-BAR-1.25" -> not judged
- marker-4: "Grazzalt" [covers setups until trained] "Traernax Lindqvist" -> not judged
- marker-5: "Hyd-Mech blade" [goes back to] "Breskund" -> not judged
- marker-5: "Hyd-Mech blade" [was supplied by] "Hyd-Mech" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [makes] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "Exatron" [wants an earlier batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t01: "cleaned out every Friday at 3pm" [is an upkeep need for] "break room fridge" -> not judged
- ux-t06: "3260372" [is a job for] "BSE" -> not judged
- ux-t07: "Cohu" [is a job for] "COH-SKT-220" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-v02: "compressor quote" [was quoted by] "John Henry Foster" -> not judged
- ux-w05: "overtime Saturday" [is overtime by] "Lucas Petit" -> not judged
- ux-w05: "overtime Saturday" [is to clear the backlog of] "Exatron" -> not judged
- ux-w11: "PO 4471" [is placed by] "Toro" -> not judged
- ux-w11: "PO 4471" [is to be moved ahead of the work of] "BSE" -> not judged
- ux-y02: "hill pins invoice" [invoiced the gage pins by] "HILL" -> not judged
- ux-y02: "hill pins invoice" [invoiced] "GAGE-PIN-OLD" -> not judged
- ux-y02: "hill pins invoice" [is being asked about by] "accounting" -> not judged
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z04: "new HILL set" [is sited at] "INSPECT-2" -> not judged
- ux-z04: "new HILL set" [was supplied by] "HILL" -> not judged
- ux-z04: "new HILL set" [replaces] "GAGE-PIN-OLD" -> not judged
- ux-z05: "thanksgiving closure" [is a closure of] "the plant" -> not judged
- ux-z05: "thanksgiving closure" [moves pickups to] "SHIPPING" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" -> not judged
- ux-aa07: "starting rate 21.50" [sets the pay rate of] "Diep Nguyen" -> not judged
- ux-aa14: "Brian Lowe" [covers] "shipping sign-off" -> not judged
- ux-ab02: "cnc 2 spindle bearing" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "replacement spindle bearing" [is the replacement for] "cnc 2 spindle bearing"; "cnc 2 spindle bearing" depends on "replacement spindle bearing" -> not judged
- ux-ab06: "second-shift CNC operator openings" [covers the gap at] "CNC 3" -> not judged
- ux-ab06: "Diep Nguyen" [will train the first hire from] "second-shift CNC operator openings" -> not judged
- ux-ac13: "C1" [is one half of the split of] "Rack C" -> not judged
- ux-ac13: "C2" [is one half of the split of] "Rack C" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Diep Nguyen" [decided that] "Tomas can run setups on his own from next Monday" -> not judged
- ux-ad03: "Tomas can run setups on his own from next Monday" [authorizes setups by] "Tomas Reyes" -> not judged
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1" -> not judged
- ux-ad15: "TI-BAR-1" [is stored in] "C2" -> not judged
- ux-af04: "layoff rumor" [was prompted by] "Exatron burr problem" -> not judged
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron" -> not judged
- ux-ag03: "3260410" [makes] "EPP-D98-2-B" -> not judged
- ux-ai06: "overtime Saturday" [needs the hours of] "payroll"; "payroll" depends on "overtime Saturday" -> not judged
- ux-aj02: "Exatron" [moved the floater due date of] "3260410" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "FL-HYSTER" -> not judged
- ux-aj10: "90-day review" [is a review of] "Tomas Reyes" -> not judged
- ux-ak03: "first floaters shipped" [shipped 250 of] "EPP-D98-2-B"; "first floaters shipped" depends on "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [is a shipment to] "Exatron" -> not judged
- ux-ak06: "payroll biweekly" [is a change to the schedule of] "payroll" -> not judged
- ux-al04: "3260455" [is a job for] "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is placed by] "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is filled by] "3260455"; "Brightline's PO" depends on "3260455" -> not judged
- ux-al04: "3260455" [makes] "BL-BLANK-100" -> not judged
- ux-am02: "BL-BLANK-100" [is a part for] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "ending Andre's assignment" [ends the assignment of] "Andre" -> not judged
- ux-am06: "Andre" [works through] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [works this week at] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is moved off this week from] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "light duty tomas" [puts on light duty at the deburr bench] "Tomas Reyes" -> not judged
- ux-an02: "Exatron floater price increase to 15.10" [raises the floater price for] "Exatron" -> not judged
- ux-an02: "Exatron floater price increase to 15.10" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an15: "forklift certification" [is a certification wanted by] "Kayla"; "forklift certification" depends on "Kayla" -> not judged
- ux-ao04: "Kayla's temp assignment extended through January" [extends the temp assignment of] "Kayla" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-ar02: "Corvane Medical" [wants] "20 sample parts"; "20 sample parts" depends on "Corvane Medical" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "coffee maker" -> not judged
- ux-au04: "Kayla" [accepted] "permanent job" -> not judged
- ux-au13: "new mats" [is sited at] "CNC 3" -> not judged

Phrases used (59):

- is a job for (5)
- is a problem on (4)
- will supply bar stock to (3)
- makes (3)
- is stored in (3)
- was supplied by (2)
- waits on (2)
- is placed by (2)
- is sited at (2)
- is one half of the split of (2)
- quoted cheaper than (2)
- is the rehire's new record for the same person as (1)
- is in early talks to buy (1)
- covers setups until trained (1)
- goes back to (1)
- wants an earlier batch of (1)
- thinks the shop loses money on every bearing job for (1)
- is an upkeep need for (1)
- was quoted by (1)
- is overtime by (1)
- is to clear the backlog of (1)
- is to be moved ahead of the work of (1)
- invoiced the gage pins by (1)
- invoiced (1)
- is being asked about by (1)
- replaces (1)
- is a closure of (1)
- moves pickups to (1)
- sets the pay rate of (1)
- covers (1)
- is the replacement for (1)
- covers the gap at (1)
- will train the first hire from (1)
- finished his first week on (1)
- decided that (1)
- authorizes setups by (1)
- was prompted by (1)
- is a problem for (1)
- needs the hours of (1)
- moved the floater due date of (1)
- is a review of (1)
- shipped 250 of (1)
- is a shipment to (1)
- is a change to the schedule of (1)
- is filled by (1)
- is a part for (1)
- ends the assignment of (1)
- works through (1)
- works this week at (1)
- is moved off this week from (1)
- puts on light duty at the deburr bench (1)
- raises the floater price for (1)
- raises the price of (1)
- is a certification wanted by (1)
- extends the temp assignment of (1)
- is running (1)
- wants (1)
- is posted next to (1)
- accepted (1)

Dependencies (8):

- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ab02: "replacement spindle bearing" [is the replacement for] "cnc 2 spindle bearing"; "cnc 2 spindle bearing" depends on "replacement spindle bearing"
- ux-ai06: "overtime Saturday" [needs the hours of] "payroll"; "payroll" depends on "overtime Saturday"
- ux-ak03: "first floaters shipped" [shipped 250 of] "EPP-D98-2-B"; "first floaters shipped" depends on "EPP-D98-2-B"
- ux-al04: "Brightline's PO" [is filled by] "3260455"; "Brightline's PO" depends on "3260455"
- ux-an15: "forklift certification" [is a certification wanted by] "Kayla"; "forklift certification" depends on "Kayla"
- ux-ar02: "Corvane Medical" [wants] "20 sample parts"; "20 sample parts" depends on "Corvane Medical"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (1):

- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (6):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [works this week at] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is moved off this week from] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (16):

- marker-5: "Hyd-Mech blade" [goes back to] "Breskund"
- marker-5: "Hyd-Mech blade" [was supplied by] "Hyd-Mech"
- ux-t01: "cleaned out every Friday at 3pm" [is an upkeep need for] "break room fridge"
- ux-z05: "thanksgiving closure" [is a closure of] "the plant"
- ux-z05: "thanksgiving closure" [moves pickups to] "SHIPPING"
- ux-ac13: "C1" [is one half of the split of] "Rack C"
- ux-ac13: "C2" [is one half of the split of] "Rack C"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C1"
- ux-ad15: "TI-BAR-1" [is stored in] "C2"
- ux-af04: "layoff rumor" [was prompted by] "Exatron burr problem"
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron"
- ux-aj09: "forklift tire leak" [is a problem on] "FL-HYSTER"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a problem on] "coffee maker"
- ux-au13: "new mats" [is sited at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (13):

- marker-4: updated dbo_Work_Center CNC 3, filed on "CNC 3" (work center): the node's own row
- marker-4: updated dbo_Work_Center CNC 5, filed on "CNC 5" (work center): the node's own row
- marker-5: created dbo_Maintenance 3, filed on "Hyd-Mech blade" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-t01: created dbo_Maintenance 5, filed on "cleaned out every Friday at 3pm" (problem): no node stands for that row [ANOTHER CLASS]
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (production job): no node stands for that row
- ux-z04: created dbo_Maintenance 6, filed on "GAGE-PIN-OLD" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 7, filed on "coolant concentration" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "cnc 2 spindle bearing" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "3260410" (production job): no node stands for that row
- ux-aj09: created dbo_Maintenance 9, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260357, filed on "first floaters shipped" (action): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Sales_Order 51012, filed on "first floaters shipped" (action): no node stands for that row [ANOTHER CLASS]
- ux-at03: created dbo_Maintenance 10, filed on "coffee maker broken" (problem): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (7):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "cnc 2 spindle bearing" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (2):

- ux-w11: mssql:dbo_Job:4471 may be meant by "PO 4471", which names 2 rows
- ux-w11: mssql:dbo_Sales_Order:51007 may be meant by "PO 4471", which names 2 rows

Expected links missing altogether (14):

- ux-m01: mssql:dbo_Work_Center:INSPECT-2
- ux-m01: mssql:dbo_Customer:EXATRON
- ux-m01: mssql:dbo_Employee:LUCASP
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-aa05: mssql:dbo_Equipment:FL-TOYOTA
- ux-ab05: mssql:dbo_Customer:EXATRON
- ux-ab05: mssql:dbo_Job:3260357
- ux-ab05: mssql:dbo_Material:4140-BAR-1.25
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ai04: mssql:dbo_Customer:BRIGHTLINE
- ux-ai04: mssql:dbo_Material:BL-BLANK-100
- ux-am02: mssql:dbo_Job:3260455
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-aq07: mssql:dbo_Work_Center:SAW

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (13):

- "Hyd-Mech blade" (equipment): a second node for equipment:saw-blade, which i41 already stands for
- "break room fridge" (resource): break room fridge
- "holiday party" (event): holiday party
- "thanksgiving closure" (event): the note's own event
- "Rack C" (storage place): rack C
- "C1" (storage place): rack C1
- "C2" (storage place): rack C2
- "Exatron burr problem" (problem): the Exatron burr problem
- "forklift tire leak" (problem): the note's own event
- "holiday schedule" (decision): holiday schedule
- "time clock" (resource): time clock
- "coffee maker" (equipment): coffee maker
- "new mats" (equipment): the new mats

Unlabelled nodes (31):

- "Skanduzz" (agent, from marker-1)
- "cleaned out every Friday at 3pm" (problem, from ux-t01)
- "compressor quote" (action, from ux-v02)
- "overtime Saturday" (work done, from ux-w05)
- "hill pins invoice" (action, from ux-y02)
- "accounting" (department, from ux-y02)
- "the plant" (resource, from ux-z05)
- "coolant concentration" (problem, from ux-aa03)
- "starting rate 21.50" (decision, from ux-aa07)
- "the thing from Tuesday" (event, from ux-aa11)
- "shipping sign-off" (commitment, from ux-aa14)
- "run CNC 2 at reduced speed until then" (decision, from ux-ab02)
- "replacement spindle bearing" (resource, from ux-ab02)
- "second-shift CNC operator openings" (commitment, from ux-ab06)
- "Thursday meeting" (event, from ux-ab11)
- "Tomas can run setups on his own from next Monday" (decision, from ux-ad03)
- "coolant dosing" (decision, from ux-ae15)
- "layoff rumor" (event, from ux-af04)
- "payroll" (department, from ux-ai06)
- "90-day review" (event, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (decision, from ux-ak06)
- "ending Andre's assignment" (decision, from ux-am06)
- "light duty tomas" (decision, from ux-am15)
- "Exatron floater price increase to 15.10" (decision, from ux-an02)
- "forklift certification" (commitment, from ux-an15)
- "Kayla's temp assignment extended through January" (decision, from ux-ao04)
- "20 sample parts" (commitment, from ux-ar02)
- "coffee maker broken" (problem, from ux-at03)
- "permanent job" (commitment, from ux-au04)
- "owner retiring" (decision, from ux-av06)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (vendor; likely trade)
- "Traernax Lindqvist" (employee; likely people)
- "Grazzalt" (employee; likely people)
- "Breskund" (vendor; likely trade)
- "Glioxiomb Instruments" (customer; likely trade)
- "Darrin S." (person; likely people)
- "new HILL set" (equipment; likely production)
- "Andre" (temporary worker; likely people)
- "Kayla" (person; likely people)
- "Corvane Medical" (company; likely trade)

Two nodes for one row (1):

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

- "cnc 2 spindle bearing" is an instance of problem; its row maintenance:1 is of Maintenance Issue
- "Brightline's PO" is an instance of customer purchase order; its row sales_order:51036 is of Sales Order

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-al04 "Brightline's PO" (customer purchase order): related none by score (production 0.08, trade 0.25, people 0.03); true trade

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (16):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (employee): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (employee): related people by the class node (); valid without a row
- marker-5 "Breskund" (vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (person): related people by score (people 0.8, production 0.06, trade 0.09); valid without a row
- ux-t01 "break room fridge" (resource): related production by score (production 0.58, people 0.03, trade 0.05); unwanted
- ux-z04 "new HILL set" (equipment): related production by the class node (); valid without a row
- ux-af04 "Exatron burr problem" (problem): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (temporary worker): related people by score (production 0.05, people 0.53, trade 0.05); valid without a row
- ux-an15 "Kayla" (person): related people by score (people 0.84, production 0.04, trade 0.05); valid without a row
- ux-aq12 "Corvane Medical" (company): related trade by the class node (); valid without a row
- ux-at03 "coffee maker" (equipment): related production by the class node (); unwanted
- ux-au13 "new mats" (equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (18):

- marker-4: updated dbo_Work_Center CNC 3, named i3: filed on i3 "CNC 3" (the row the node is tied to)
- marker-4: updated dbo_Work_Center CNC 5, named i5: filed on i5 "CNC 5" (the row the node is tied to)
- marker-5: created dbo_Maintenance 3, named i54: filed on i54 "Hyd-Mech blade" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, no node named: filed by key on i8 "INSPECT-2"
- ux-m01: created dbo_Maintenance 4, no node named: unattached
- ux-t01: created dbo_Maintenance 5, named i59: filed on i59 "cleaned out every Friday at 3pm" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, no node named: unattached
- ux-z01: updated dbo_Job 3260356, named i56: filed on i56 "3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 6, named i40: filed on i40 "GAGE-PIN-OLD" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 7, named i71: filed on i71 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 8, no node named: unattached
- ux-ab02: updated dbo_Maintenance 1, named i75: filed on i75 "cnc 2 spindle bearing" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, no node named: unattached
- ux-aj02: updated dbo_Job 3260410, named i87: filed on i87 "3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 9, named i89: filed on i89 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i91: filed on i91 "first floaters shipped" (not a row the node is tied to)
- ux-ak03: updated dbo_Sales_Order 51012, named i91: filed on i91 "first floaters shipped" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 10, named i107: filed on i107 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (4):

- created production dbo_Maintenance 4 {"Description":"Recalibrate gauge at INSPECT-2; work center is down until recalibration is complete","Opened":"2026-11-0
- updated production dbo_Job 3260372 {"Certs_Required":true}
- created production dbo_Maintenance 8 {"Description":"Near miss at the dock: forklift backed up with backup beeper not working; nobody hurt. Beeper tagged out
- created trade dbo_Sales_Order 51041 {"Customer":"EXATRON","Customer_PO":"PENDING","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"}

New nodes with a likely relationship the caller never came back for (64):

- "CNC 1" (work center, from undefined; has a row)
- "CNC 2" (work center, from undefined; has a row)
- "CNC 4" (work center, from undefined; has a row)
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
- "Darrin S." (person, from ux-note 14; valid without a row)
- "break room fridge" (resource, from ux-t01; unwanted)
- "3260372" (certified job, from ux-t06; has a row)
- "overtime Saturday" (work done, from ux-w05; unlabelled)
- "PO 4471" (customer purchase order, from ux-w11; names more than one row)
- "3260357" (production job, from ux-z01; has a row)
- "new HILL set" (equipment, from ux-z04; valid without a row)
- "replacement spindle bearing" (resource, from ux-ab02; unlabelled)
- "Exatron burr problem" (problem, from ux-af04; unwanted)
- "3260455" (production job, from ux-al04; has a row)
- "Andre" (temporary worker, from ux-am06; valid without a row)
- "Kayla" (person, from ux-an15; valid without a row)
- "Corvane Medical" (company, from ux-aq12; valid without a row)
- "coffee maker" (equipment, from ux-at03; unwanted)
- "new mats" (equipment, from ux-au13; unwanted)

Rows changed that match a labelled source piece (6):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 8: {"Maintenance":8,"Equipment":"FL-TOYOTA","Work_Center":"SHIPPING","Opened":"2026-11-09","Description":"Near miss at the dock: forklift backed up with backup beeper not working; nobody hurt. Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing is the cause of the CNC 2 warm-up problem (grinding at low RPM heard by Diep Nguyen); not the warm-up routine. Replacement bearing ordered from the machine builder, about 10 days out. Run CNC 2 at reduced speed until bearing is installed." [the label: filed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge recalibrated; Exatron's EPP-D98 parts wait." [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (1):

- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (11):

- marker-4: updated Work_Center CNC 3: Status_Note null -> "Runs second shift from 2026-11-02; Grazzalt covers setups until new hire Traernax Lindqvist is trained." [a marker record: no label]
- marker-4: updated Work_Center CNC 5: Status_Note null -> "Runs second shift from 2026-11-02; Grazzalt covers setups until new hire Traernax Lindqvist is trained." [a marker record: no label]
- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":"SAW","Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; old blade returned to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-m01: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"INSPECT-2","Opened":"2026-11-03","Description":"Recalibrate gauge at INSPECT-2; work center is down until recalibration is complete","Status":"Open"}
- ux-t01: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":null,"Opened":"2026-11-04","Description":"Break room fridge is cleaned out every Friday at 3pm","Status":"Open"}
- ux-z04: created Maintenance 6: {"Maintenance":6,"Equipment":"GAGE-PIN-OLD","Work_Center":"INSPECT-2","Opened":"2026-11-08","Description":"Old pin gage set retired from INSPECT-2; new HILL pin gage set in use from 2026-11-08","Status":"Closed"}
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"PENDING","Order_Date":"2026-11-10","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 9: {"Maintenance":9,"Equipment":"FL-HYSTER","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire","Status":"Open"}
- ux-ak03: updated Sales_Order 51012: Status "Open" -> "Shipped"
- ux-at03: created Maintenance 10: {"Maintenance":10,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"The break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (6):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-aq07: a new Purchase_Order row (Vendor, Description, Order_Date, Status) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (14):

- graph_relate {"a":"this note","b":"i27","how":"is a question for","dependency":"none"} -> \
- graph_relate {"a":"customer","b":"part","dependency":"none","how":"complained about late"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_relate {"a":"this note","b":"BSE","dependency":"none","how":"ranks work ahead of"} -> both ends must be nodes: no instance \
- graph_relate {"a":"this note","b":"i56","how":"corrects the shipment of","dependency":"none"} -> \
- graph_relate {"a":"this note","b":"i2","dependency":"none","how":"credits fewer setup errors on for the scrap rate drop"} -> \
- graph_relate {"a":"i2","b":"i75","dependency":"none","how":"runs at reduced speed until fixed"} -> i2 and i75 are already related in this note
- graph_relate {"dependency":"none","a":"i87","how":"will ship to in partial shipments","b":"i23"} -> i87 and i23 are already related in this note
- graph_relate {"a":"i23","b":"i98","how":"has not yet been told of","dependency":"none"} -> i23 and i98 are already related in this note
- graph_relate {"a":"this note","b":"i23","dependency":"a depends on b","how":"is a layoff plan contingent on the volume dropping at"} -> \
- graph_relate {"a":"this note","b":"i102","dependency":"none","how":"is a possible order meeting with"} -> \
- graph_add_class {"instance":"i102","class":"customer"} -> never a class together with a class above it: customer and company are on one line
- graph_relate {"a":"i103","b":"i102","how":"is wanted before an order from","dependency":"none"} -> i103 and i102 are already related in this note
- graph_add_class {"class":"employee","instance":"i99"} -> never a class together with a class above it: employee and person are on one line
- graph_relate {"how":"is the retirement of the shop's owner, whose sale plans the shop depends on","a":"i110","dependency":"b depends on a","b":"agent"} -> give \

Caller calls refused (28):

- people_create_record {"data":{"Plan_Name":"Trirniox","Bonus_Percent":4},"entity":"dbo_Employee"} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- trade_create_record {"data":{"Name":"Kvouskirk Metals","Status":"Active","Supplies":"bar stock: aluminum, 4140, titanium","Vendor":"KVOUSKIRK"},"entity":"dbo_Vendor","node":"i50"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- people_read_records {"entity":"dbo_Employee","filter":"or(First_Name eq 'Traernax', Last_Name eq 'Lindqvist')"} -> An unknown function with name \u0027or\u0027 was found. This may also be a function import or a key lookup on a navigation property, which i
- people_read_records {"entity":"dbo_Employee","filter":"or(First_Name eq 'Grazzalt', Last_Name eq 'Grazzalt')"} -> An unknown function with name \u0027or\u0027 was found. This may also be a function import or a key lookup on a navigation property, which i
- people_create_record {"data":{"First_Name":"Traernax","Hire_Date":"2026-11-02","Last_Name":"Lindqvist","Pay_Rate":23.75},"entity":"dbo_Employee","node":"i51"} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- people_create_record {"data":{"Last_Name":"Grazzalt"},"entity":"dbo_Employee","node":"i52"} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- trade_create_record {"entity":"dbo_Customer","data":{"Customer":"GLIOXIOMB","Name":"Glioxiomb Instruments","Status":"On Credit Hold"}} -> Permission denied for create on entity \u0027dbo_Customer\u0027. You do not have permission to perform Create operation for this entity.
- trade_read_records {"entity":"dbo_Sales_Order","filter":"contains(Customer, 'Exatron')"} -> $filter query parameter is not well formed.
- production_create_record {"data":{"Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed","Work_Center":"CNC -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5},"node":"i72"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder; about 10 days out (ETA ~2026-11-20)","Order_Date":"2026-11-10","Status":" -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Name":"Machine builder (maker of CNC 2)","Status":"Active","Vendor":"MACHBUILDER"},"entity":"dbo_Vendor"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Order_Quantity gt 0"} -> Could not find a property named \u0027Order_Quantity\u0027 on type \u0027default_namespace.dbo_Sales_Order.dbo.Sales_Order\u0027.
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Due_Date ne null"} -> Could not find a property named \u0027Due_Date\u0027 on type \u0027default_namespace.dbo_Sales_Order.dbo.Sales_Order\u0027.
- trade_create_record {"entity":"dbo_Sales_Order","data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Status":"Open"}} -> Request validation failed: Invalid request body. Missing field in body: Sales_Order.
- trade_create_record {"entity":"dbo_Sales_Order","data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"}} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"C1"},"keys":{"Material":"TI-BAR-1"},"node":"i81"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- trade_read_records {"entity":"dbo_Customer","filter":"Name eq 'Exatron'","first":5,"after":"not-used-yet"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- trade_read_records {"entity":"dbo_Sales_Order","first":1,"after":"not-used-yet"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- production_read_records {"entity":"dbo_Job","filter":"Job eq 3260410","first":5,"after":"not-used-yet"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- production_create_record {"node":"i89","data":{"Equipment":"FL-HYSTER","Description":"Slow leak in the front left tire","Status":"Open"},"entity":"dbo_Maintenance"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_read_records {"entity":"dbo_Work_Center","filter":"Work_Center eq 'CNC 5'","first":5,"after":"unused_cursor_placeholder"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- production_read_records {"entity":"dbo_Job_Operation","filter":"Work_Center eq 'CNC 5'","first":20,"after":"unused_cursor_placeholder2"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- people_read_records {"entity":"dbo_Employee","filter":"First_Name eq 'Diep'","first":5,"after":"unused_cursor_placeholder3"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- trade_create_record {"data":{"Description":"Three saw blades for the Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open"},"entity":"dbo_Purchase_Order"} -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- production_read_records {"entity":"dbo_Equipment","filter":"contains(Description, 'Hyd-Mech')"} -> $filter query parameter is not well formed.
- production_read_records {"entity":"dbo_Equipment","filter":"contains(Description,'Hyd')"} -> $filter query parameter is not well formed.
- people_read_records {"entity":"dbo_Employee","filter":"Hire_Date ge '2026-01-01'","first":50} -> A binary operator with incompatible types was detected. Found operand types \u0027Edm.DateTimeOffset\u0027 and \u0027Edm.String\u0027 for op

Graph rules broken (0):

- none

## wide-2

New nodes made with no search for that name before it (7):

- marker-4: "HR" (searched for "Traernax Lindqvist", "Grazzalt")
- ux-ab05: "December 1 price increase" (searched for "3260357", "4140 bar")
- ux-ac13: "C1" (searched for "titanium", "Brightline", "rack")
- ux-ac13: "C2" (searched for "titanium", "Brightline", "rack")
- ux-aq10: "layoff plan" (no search in the note)
- ux-ar02: "20 sample parts" (searched for "Corvane Medical", "Corvane")
- ux-av06: "owner retiring" (searched for "retire", "shop")

Expected links to an existing node, (a), not linked (0):

- none

Expected links to an existing node, (b), not linked (3):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i36 "AL-6061-BAR-2"): not linked; searches: "titanium", "Brightline", "rack"
- ux-am02: mssql:dbo_Customer:BRIGHTLINE (existing i20 "BRIGHTLINE"): not linked; searches: "Brightline", "blanks"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i14 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blade", "band saw", "saw blades"

Expected links to an existing node, (c), not linked (6):

- ux-y02: mssql:dbo_Vendor:HILL (existing i13 "HILL"): not linked; searches: none
- ux-ab02: mssql:dbo_Work_Center:CNC 2 (existing i2 "CNC 2"): not linked; searches: none
- ux-ab02: mssql:dbo_Employee:NGUD (existing i32 "Diep"): not linked; searches: none
- ux-ab06: mssql:dbo_Employee:NGUD (existing i32 "Diep"): not linked; searches: none
- ux-ab06: mssql:dbo_Work_Center:CNC 3 (existing i3 "CNC 3"): not linked; searches: none
- ux-am02: mssql:dbo_Job:3260455 (existing i86 "job 3260455"): not linked; searches: "Brightline", "blanks"

Where the recurring names landed (12):

- "CNC 1" under work center (has a row)
- "CNC 2" under work center (has a row)
- "Rack C" under storage place (unwanted)
- "C1" under storage place (unwanted)
- "C2" under storage place (unwanted)
- "Exatron burr problem" under problem (unwanted)
- "Brightline price hold" under commitment (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under person (valid without a row)
- "kayla extended" under decision (unlabelled)
- "Corvane Medical" under customer (valid without a row)
- "kayla accepted" under decision, action (unlabelled)

Re-flagged nodes (4):

- ux-aa07 "HR" (department): none by score; true no row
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

Duplicates (0):

- none

Links to a seeded node the key does not expect (21):

- marker-5: "SAW-BLADE" (equipment:saw-blade)
- marker-5: "SAW" (work_center:saw)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-z01: "Exatron" (customer:exatron)
- ux-z05: "SHIPPING" (work_center:shipping)
- ux-aa05: "SHIPPING" (work_center:shipping)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq07: "SAW-BLADE" (equipment:saw-blade)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (54):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." in person (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" in company (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge set" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage set" in equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "new HILL set" (2 matches): plain rank 2, jev rank -; linked
- ux-z04 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Vendor:HILL: search "new HILL set" (2 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota" (1 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140 bar" in material (3 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:NGUD: search "Diep decision" (2 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (4 matches): plain rank 1, jev rank -
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "STAFFMRK" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" (1 matches): plain rank 1, jev rank -; linked
- ux-an02 mssql:dbo_Customer:EXATRON: search "Exatron" (4 matches): plain rank 1, jev rank -; linked
- ux-ao12 mssql:dbo_Customer:EXATRON: search "Exatron" (5 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (2 matches): plain rank 2, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "band saw" (2 matches): plain rank 2, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (2):

- graph_relate: 9
- graph_add_class: 2

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (1):

- ux-al04 "Brightline's PO" (customer purchase order): flagged none by score; true trade; scores production 0.09, people 0.03, trade 0.35; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (53):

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
- "3260410" is under production job; its row job:3260410 wants Job
- "3260455" is under production job; its row job:3260455 wants Job
- "Brightline's PO" is under customer purchase order; its row sales_order:51036 wants Sales Order

Notes where the worker made no call (5):

- marker-2
- ux-y02
- ux-aa11
- ux-ab02
- ux-ab06

Nodes by class: agent 0, commitment 4, event 5, resource 3, decision 12, action 4, person 2, employee 11, temporary worker 1, company 1, customer 9, vendor 10, department 3, work center 10, equipment 9, material 3, part 6, storage place 3, order 0, sales order 0, purchase order 0, customer purchase order 2, production job 4, certified job 1, job step 0, work done 0, problem 4.

The class tree wide-2 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - person: 2
        - employee: 11
        - temporary worker: 1
    - company: 1
        - customer: 9
        - vendor: 10
    - department: 3
- commitment: 4
    - order: 0
        - sales order: 0
        - purchase order: 0
        - customer purchase order: 2
    - production job: 4
        - certified job: 1
    - job step: 0
- event: 5
    - decision: 12
    - action: 4
        - work done: 0
    - problem: 4
- resource: 3
    - work center: 10
    - equipment: 9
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

- "kayla accepted": decision + action

Nodes that have a row and sit under a grown subclass of its class (1):

- "3260372" is an instance of certified job; its row job:3260372 is of Job

Relationships between instances, each with how it stands against the source (82):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- marker-5: "SAW-BLADE" [is sent back to for resharpening] "Breskund"; "SAW-BLADE" depends on "Breskund" -> not judged
- marker-5: "SAW-BLADE" [is the blade on] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-note 13: "3260356" [is for] "Exatron" -> not judged
- ux-note 13: "3260356" [is for] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "Exatron" [wants the next batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m01: "INSPECT-2" [is down until the recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-t03: "John Fraley" [is asked about the assembly fixtures] "assembly fixtures" -> not judged
- ux-t06: "3260372" [is for] "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is sold to] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-v02: "ux-z03" [quoted compressor service from] "John Henry Foster" -> not judged
- ux-w05: "Exatron backlog" [is owed to] "Exatron" -> not judged
- ux-w05: "Lucas Petit" [is on overtime Saturday to clear] "Exatron backlog" -> not judged
- ux-w11: "PO 4471" [is the purchase order of] "Toro" -> not judged
- ux-w11: "PO 4471" [is to be rushed ahead of the work of] "BSE" -> not judged
- ux-z01: "3260357" [is a job for] "Exatron"; "3260357" depends on "Exatron" -> not judged
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z01: "3260357" [is the sibling job of (corrected against)] "3260356" -> not judged
- ux-z04: "GAGE-PIN-OLD" [is replaced by] "new HILL set" -> not judged
- ux-z04: "new HILL set" [is supplied by] "HILL" -> not judged
- ux-z04: "new HILL set" [is in use at] "INSPECT-2" -> not judged
- ux-z05: "thanksgiving closure" [closes] "The plant" -> not judged
- ux-z05: "thanksgiving closure" [moves the pickups at] "SHIPPING" -> not judged
- ux-aa05: "forklift near miss" [is a near miss on] "FL-TOYOTA" -> not judged
- ux-aa05: "forklift near miss" [is a near miss at] "SHIPPING" -> not judged
- ux-aa05: "forklift near miss" [needs beeper replacement by] "maintenance" -> not judged
- ux-aa07: "Diep Nguyen" [starting pay rate kept between supervisors and] "HR" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off while] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab05: "Exatron" [placed the repeat order for] "3260357" -> not judged
- ux-ab05: "Buy the 4140 bar before the December 1 price increase" [is a decision to buy] "4140-BAR-1.25" -> not judged
- ux-ab05: "December 1 price increase" [is a price increase on] "4140-BAR-1.25" -> not judged
- ux-ab05: "Buy the 4140 bar before the December 1 price increase" [must be carried out before] "December 1 price increase" -> not judged
- ux-ac13: "Rack C" [is now split into] "C1" -> not judged
- ux-ac13: "Rack C" [is now split into] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ad03: "Diep Nguyen" [made the decision that] "Tomas Reyes can run setups on his own from next Monday" -> not judged
- ux-ad03: "Tomas Reyes can run setups on his own from next Monday" [is a decision about] "Tomas Reyes" -> not judged
- ux-ad03: "Tomas Reyes can run setups on his own from next Monday" [is a decision about] "CNC 3" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C2" -> not judged
- ux-af04: "Exatron burr problem" [is a burr problem on the parts for] "Exatron" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron"; "3260410" depends on "Exatron" -> not judged
- ux-ag03: "3260410" [is the job for the order of] "EPP-D98-2-B" -> not judged
- ux-ai04: "Brightline price hold" [was agreed by] "Brightline Medical" -> not judged
- ux-ai04: "Brightline price hold" [waits on the delivery of the] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-aj02: "floater due date moved" [moved the due date of the floater part] "EPP-D98-2-B" -> not judged
- ux-aj02: "floater due date moved" [was made by] "Exatron" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "FL-HYSTER" -> not judged
- ux-aj10: "Tomas passed his 90-day review early" [is the passing of the 90-day review of] "Tomas Reyes" -> not judged
- ux-ak03: "first floaters shipped" [shipped the first 250 of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [shipped the first 250 floaters for] "Exatron" -> not judged
- ux-ak06: "payroll switches to biweekly from January" [changes the pay cycle of] "payroll" -> not judged
- ux-al04: "3260455" [is a job for] "Brightline Medical"; "3260455" depends on "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is the purchase order of] "Brightline Medical"; "Brightline Medical" depends on "Brightline's PO" -> not judged
- ux-al04: "Brightline's PO" [is for 2,000 of] "BL-BLANK-100" -> not judged
- ux-al04: "3260455" [fills] "Brightline's PO"; "Brightline's PO" depends on "3260455" -> not judged
- ux-al04: "3260455" [is a job for] "BL-BLANK-100" -> not judged
- ux-am06: "Andre" [is a temporary worker from] "Staffmark" -> not judged
- ux-am06: "ending Andre's assignment Friday" [ends the assignment of] "Andre" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper coolant than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper coolant than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "strained his back" [is an injury of] "Tomas Reyes" -> not judged
- ux-am12: "light duty for two weeks" [puts on light duty] "Tomas Reyes" -> not judged
- ux-am12: "light duty for two weeks" [follows from] "strained his back"; "light duty for two weeks" depends on "strained his back" -> not judged
- ux-am15: "Tomas Reyes" [is on this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "DEBURR" [has Tomas this week instead of] "SAW" (no Equipment row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [is a price raise for] "Exatron" -> not judged
- ux-an02: "exatron price increase" [raises the unit price of] "EPP-D98-2-B" -> not judged
- ux-an15: "Kayla" [wants to get] "forklift certification"; "Kayla" depends on "forklift certification" -> not judged
- ux-ao04: "kayla extended" [extends the assignment of] "Kayla" -> not judged
- ux-ao12: "Exatron invoice dispute" [is a dispute over the invoice of] "Exatron" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "saw blades ordered" [is an order of blades for] "SAW" -> not judged
- ux-aq07: "SAW-BLADE" [supplies blades to] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-aq10: "layoff plan" [would follow a volume drop at] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-ar02: "Corvane Medical" [wants samples of before placing an order] "20 sample parts"; "Corvane Medical" depends on "20 sample parts" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-au04: "kayla accepted" [is the acceptance by of] "Kayla" -> not judged
- ux-au13: "new mats at CNC 3" [are a big help at] "CNC 3" -> not judged

Phrases used (69):

- waits on (4)
- is a job for (4)
- is for (3)
- is the purchase order of (2)
- is now split into (2)
- is stored in (2)
- is a decision about (2)
- quoted cheaper coolant than (2)
- is the rehire's new record for the same person as (1)
- is sent back to for resharpening (1)
- is the blade on (1)
- wants the next batch of (1)
- is down until the recalibration of (1)
- is asked about the assembly fixtures (1)
- is sold to (1)
- quoted compressor service from (1)
- is owed to (1)
- is on overtime saturday to clear (1)
- is to be rushed ahead of the work of (1)
- is the sibling job of (corrected against) (1)
- is replaced by (1)
- is supplied by (1)
- is in use at (1)
- closes (1)
- moves the pickups at (1)
- is a near miss on (1)
- is a near miss at (1)
- needs beeper replacement by (1)
- starting pay rate kept between supervisors and (1)
- covers shipping sign-off while (1)
- placed the repeat order for (1)
- is a decision to buy (1)
- is a price increase on (1)
- must be carried out before (1)
- made the decision that (1)
- finished his first week on (1)
- is a burr problem on the parts for (1)
- is the job for the order of (1)
- was agreed by (1)
- waits on the delivery of the (1)
- moved the due date of the floater part (1)
- was made by (1)
- is a problem on (1)
- is the passing of the 90-day review of (1)
- shipped the first 250 of (1)
- shipped the first 250 floaters for (1)
- changes the pay cycle of (1)
- is for 2,000 of (1)
- fills (1)
- is a temporary worker from (1)
- ends the assignment of (1)
- is an injury of (1)
- puts on light duty (1)
- follows from (1)
- is on this week (1)
- has tomas this week instead of (1)
- is a price raise for (1)
- raises the unit price of (1)
- wants to get (1)
- extends the assignment of (1)
- is a dispute over the invoice of (1)
- is running (1)
- is an order of blades for (1)
- supplies blades to (1)
- would follow a volume drop at (1)
- wants samples of before placing an order (1)
- is posted next to (1)
- is the acceptance by of (1)
- are a big help at (1)

Dependencies (16):

- marker-5: "SAW-BLADE" [is sent back to for resharpening] "Breskund"; "SAW-BLADE" depends on "Breskund"
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "INSPECT-2" [is down until the recalibration of] "GAGE-PIN-OLD"; "INSPECT-2" depends on "GAGE-PIN-OLD"
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-z01: "3260357" [is a job for] "Exatron"; "3260357" depends on "Exatron"
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ag03: "3260410" [is a job for] "Exatron"; "3260410" depends on "Exatron"
- ux-ai04: "Brightline price hold" [waits on the delivery of the] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-al04: "3260455" [is a job for] "Brightline Medical"; "3260455" depends on "Brightline Medical"
- ux-al04: "Brightline's PO" [is the purchase order of] "Brightline Medical"; "Brightline Medical" depends on "Brightline's PO"
- ux-al04: "3260455" [fills] "Brightline's PO"; "Brightline's PO" depends on "3260455"
- ux-am12: "light duty for two weeks" [follows from] "strained his back"; "light duty for two weeks" depends on "strained his back"
- ux-an15: "Kayla" [wants to get] "forklift certification"; "Kayla" depends on "forklift certification"
- ux-aq10: "layoff plan" [would follow a volume drop at] "Exatron"; "layoff plan" depends on "Exatron"
- ux-ar02: "Corvane Medical" [wants samples of before placing an order] "20 sample parts"; "Corvane Medical" depends on "20 sample parts"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (2):

- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (7):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both)
- ux-aa14: "Brian Lowe" [covers shipping sign-off while] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper coolant than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper coolant than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "DEBURR" [has Tomas this week instead of] "SAW" (no Equipment row points at both)

Relationships with an unwanted node at an end (15):

- ux-t03: "John Fraley" [is asked about the assembly fixtures] "assembly fixtures"
- ux-v02: "ux-z03" [quoted compressor service from] "John Henry Foster"
- ux-z05: "thanksgiving closure" [closes] "The plant"
- ux-z05: "thanksgiving closure" [moves the pickups at] "SHIPPING"
- ux-aa05: "forklift near miss" [needs beeper replacement by] "maintenance"
- ux-ac13: "Rack C" [is now split into] "C1"
- ux-ac13: "Rack C" [is now split into] "C2"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ad15: "AL-6061-BAR-2" [is stored in] "C2"
- ux-af04: "Exatron burr problem" [is a burr problem on the parts for] "Exatron"
- ux-ai04: "Brightline price hold" [was agreed by] "Brightline Medical"
- ux-ai04: "Brightline price hold" [waits on the delivery of the] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a problem on] "FL-HYSTER"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-au13: "new mats at CNC 3" [are a big help at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (17):

- marker-5: created dbo_Maintenance 3, filed on "SAW-BLADE" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-m01: updated dbo_Job_Operation 5, filed on "EPP-D98-1-A" (part): no node stands for that row [ANOTHER CLASS]
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (certified job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (production job): no node stands for that row
- ux-z04: created dbo_Maintenance 4, filed on "GAGE-PIN-OLD" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-z04: updated dbo_Purchase_Order 1, filed on "new HILL set" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 5, filed on "CNC 1" (work center): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "forklift near miss" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Purchase_Order 3, filed on "Buy the 4140 bar before the December 1 price increase" (decision): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 51041, filed on "Exatron" (customer): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260357, filed on "floater due date moved" (decision): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "floater due date moved" (decision): no node stands for that row [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260357, filed on "first floaters shipped" (action): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "saw blades ordered" (action): no node stands for that row [ANOTHER CLASS]
- ux-at03: created dbo_Maintenance 8, filed on "break room coffee maker" (equipment): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (7):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (2):

- ux-w11: mssql:dbo_Job:4471 may be meant by "PO 4471", which names 2 rows
- ux-w11: mssql:dbo_Sales_Order:51007 may be meant by "PO 4471", which names 2 rows

Expected links missing altogether (11):

- ux-y02: mssql:dbo_Vendor:HILL
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ab02: mssql:dbo_Work_Center:CNC 2
- ux-ab02: mssql:dbo_Maintenance:1
- ux-ab02: mssql:dbo_Employee:NGUD
- ux-ab06: mssql:dbo_Employee:NGUD
- ux-ab06: mssql:dbo_Work_Center:CNC 3
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-am02: mssql:dbo_Customer:BRIGHTLINE
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (16):

- "break room fridge" (resource): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (equipment): assembly fixtures
- "ux-z03" (problem): ux-z03 (a note's code)
- "thanksgiving closure" (event): the note's own event
- "maintenance" (department): maintenance (the crew)
- "Rack C" (storage place): rack C
- "C1" (storage place): rack C1
- "C2" (storage place): rack C2
- "Exatron burr problem" (problem): the Exatron burr problem
- "Brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "holiday schedule" (resource): holiday schedule
- "time clock" (equipment): time clock
- "break room coffee maker" (equipment): coffee maker
- "new mats at CNC 3" (equipment): the new mats

Unlabelled nodes (25):

- "HR" (department, from marker-4)
- "Exatron backlog" (commitment, from ux-w05)
- "The plant" (resource, from ux-z05)
- "forklift near miss" (problem, from ux-aa05)
- "Buy the 4140 bar before the December 1 price increase" (decision, from ux-ab05)
- "December 1 price increase" (event, from ux-ab05)
- "Tomas Reyes can run setups on his own from next Monday" (decision, from ux-ad03)
- "coolant dosing" (decision, from ux-ae15)
- "payroll" (department, from ux-ai06)
- "floater due date moved" (decision, from ux-aj02)
- "Tomas passed his 90-day review early" (action, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "payroll switches to biweekly from January" (decision, from ux-ak06)
- "ending Andre's assignment Friday" (decision, from ux-am06)
- "strained his back" (event, from ux-am12)
- "light duty for two weeks" (decision, from ux-am12)
- "exatron price increase" (decision, from ux-an02)
- "forklift certification" (commitment, from ux-an15)
- "kayla extended" (decision, from ux-ao04)
- "Exatron invoice dispute" (event, from ux-ao12)
- "saw blades ordered" (action, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "20 sample parts" (commitment, from ux-ar02)
- "kayla accepted" (decision, action, from ux-au04)
- "owner retiring" (decision, from ux-av06)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (vendor; likely trade)
- "Traernax Lindqvist" (employee; likely people)
- "Grazzalt" (employee; likely people)
- "Breskund" (vendor; likely trade)
- "Glioxiomb Instruments" (customer; likely trade)
- "Darrin S." (person; likely people)
- "new HILL set" (equipment; likely production)
- "Andre" (temporary worker; likely people)
- "Kayla" (person; likely people)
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

Nodes that have a row and sit under another class (1):

- "Brightline's PO" is an instance of customer purchase order; its row sales_order:51036 is of Sales Order

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-al04 "Brightline's PO" (customer purchase order): related none by score (production 0.09, people 0.03, trade 0.35); true trade

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (19):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (employee): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (employee): related people by the class node (); valid without a row
- marker-5 "Breskund" (vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (person): related people by score (people 0.87, production 0.05, trade 0.11); valid without a row
- ux-t01 "break room fridge" (resource): related production by score (people 0.03, production 0.54, trade 0.05); unwanted
- ux-t03 "assembly fixtures" (equipment): related production by the class node (); unwanted
- ux-v02 "ux-z03" (problem): related production by the class node (); unwanted
- ux-z04 "new HILL set" (equipment): related production by the class node (); valid without a row
- ux-af04 "Exatron burr problem" (problem): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (temporary worker): related people by score (production 0.04, people 0.58, trade 0.05); valid without a row
- ux-an15 "Kayla" (person): related people by score (production 0.05, people 0.84, trade 0.06); valid without a row
- ux-aq12 "Corvane Medical" (customer): related trade by the class node (); valid without a row
- ux-as08 "time clock" (equipment): related production by the class node (); unwanted
- ux-at03 "break room coffee maker" (equipment): related production by the class node (); unwanted
- ux-au13 "new mats at CNC 3" (equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (19):

- marker-5: created dbo_Maintenance 3, named i41: filed on i41 "SAW-BLADE" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-m01: updated dbo_Job_Operation 5, named i45: filed on i45 "EPP-D98-1-A" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i60: filed on i60 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i55: filed on i55 "3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i40: filed on i40 "GAGE-PIN-OLD" (not a row the node is tied to)
- ux-z04: updated dbo_Purchase_Order 1, named i65: filed on i65 "new HILL set" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i1: filed on i1 "CNC 1" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i68: filed on i68 "forklift near miss" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, no node named: unattached
- ux-ab02: updated dbo_Work_Center CNC 2, no node named: filed by key on i2 "CNC 2"
- ux-ab05: created dbo_Purchase_Order 3, named i70: filed on i70 "Buy the 4140 bar before the December 1 price increase" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i23: filed on i23 "Exatron" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i81: filed on i81 "floater due date moved" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i81: filed on i81 "floater due date moved" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i82: filed on i82 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i84: filed on i84 "first floaters shipped" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i97: filed on i97 "saw blades ordered" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i103: filed on i103 "break room coffee maker" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (1):

- updated production dbo_Maintenance 1 {"Description":"Diagnosed: worn spindle bearing, not the warm-up routine. Diep heard grinding at low RPM. Replacement be

New nodes with a likely relationship the caller never came back for (59):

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
- "EPP-D98-2-B" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Kvouskirk Metals" (vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (employee, from marker-4; valid without a row)
- "Grazzalt" (employee, from marker-4; valid without a row)
- "Breskund" (vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (customer, from marker-6; valid without a row)
- "Darrin S." (person, from ux-note 14; valid without a row)
- "break room fridge" (resource, from ux-t01; unwanted)
- "assembly fixtures" (equipment, from ux-t03; unwanted)
- "ux-z03" (problem, from ux-v02; unwanted)
- "3260357" (production job, from ux-z01; has a row)
- "Exatron burr problem" (problem, from ux-af04; unwanted)
- "3260410" (production job, from ux-ag03; has a row)
- "3260455" (production job, from ux-al04; has a row)
- "Andre" (temporary worker, from ux-am06; valid without a row)
- "Kayla" (person, from ux-an15; valid without a row)
- "Corvane Medical" (customer, from ux-aq12; valid without a row)
- "time clock" (equipment, from ux-as08; unwanted)
- "new mats at CNC 3" (equipment, from ux-au13; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target; topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Near miss at dock: forklift backed up without the backup beeper working; nobody hurt. Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Diagnosed: worn spindle bearing, not the warm-up routine. Diep heard grinding at low RPM. Replacement bearing ordered from the machine builder, about 10 days out (ETA ~2026-11-20); run CNC 2 at reduced speed until it is replaced." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until pin gage set (GAGE-PIN-OLD) is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (10):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech band saw blade; old blade goes back to Breskund for resharpening.","Status":"Closed"} [a marker record: no label]
- ux-m01: updated Job_Operation 5: Status "Active" -> "Open"
- ux-z04: updated Purchase_Order 1: Status "Received" -> "Closed"
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-08","Description":"Old pin gage set (GAGE-PIN-OLD) taken out of service at INSPECT-2; replaced by a new pin gage set supplied by HILL.","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until spindle bearing is replaced (bearing ordered, ETA ~2026-11-20)"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in for Exatron repeat order","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-HYSTER","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (11):

- graph_relate {"a":"this note","dependency":"none","how":"is early talks to buy","b":"i48"} -> \
- graph_relate {"a":"i54","b":"this note","dependency":"none","how":"is the customer placed on credit hold by"} -> \
- graph_relate {"a":"customer","b":"part","how":"complained this quarter about late","dependency":"none"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_relate {"a":"part","b":"job step","how":"may run late from the scheduling of","dependency":"a depends on b"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_relate {"a":"this note","b":"i2","dependency":"none","how":"reports a lower scrap rate thanks to fewer setup errors on"} -> \
- graph_add_class {"instance":"i93","class":"temporary worker"} -> never a class together with a class above it: temporary worker and person are on one line
- graph_relate {"a":"this note","b":"i99","dependency":"none","how":"is a meeting with"} -> \
- graph_relate {"a":"Corvane Medical","b":"20 sample parts","dependency":"a depends on b","how":"wants samples of before placing an order"} -> both ends must be nodes: no instance \
- graph_relate {"a":"i103","b":"this note","dependency":"none","how":"is the broken thing written up in"} -> \
- graph_add_class {"instance":"i93","class":"employee"} -> never a class together with a class above it: employee and person are on one line
- graph_relate {"a":"this note","b":"i32","how":"is a lifting limit for","dependency":"none"} -> \

Caller calls refused (11):

- trade_create_record {"data":{"Name":"Kvouskirk Metals","Supplies":"bar stock"},"entity":"dbo_Vendor","node":"i49"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- people_read_records {"entity":"dbo_Employee","filter":"Last_Name eq 'Lindqvist' or contains(Last_Name,'Grazz')"} -> $filter query parameter is not well formed.
- production_create_record {"entity":"dbo_Maintenance","data":{"Equipment":"SAW-BLADE","Description":"Swapped the Hyd-Mech band saw blade; old blade goes back to Breskund for resharpening.","Status -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_read_records {"entity":"dbo_Customer","filter":"contains(Customer, 'HILL')"} -> $filter query parameter is not well formed.
- trade_read_records {"entity":"dbo_Customer","filter":"substringof('HILL', Customer)"} -> An unknown function with name \u0027substringof\u0027 was found. This may also be a function import or a key lookup on a navigation property
- production_create_record {"data":{"Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target; topped up and rechecked at 7 percent.","Status":"Closed","Work_Center":"CNC -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"node":"i68","entity":"dbo_Maintenance","data":{"Description":"Near miss at dock: forklift backed up without the backup beeper working; nobody hurt. Beeper tagged out un -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"data":{"Sales_Order":51041,"Customer":"EXATRON","Order_Date":"2026-11-10","Status":"Open"},"entity":"dbo_Sales_Order","node":"i23"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_create_record {"data":{"Description":"Slow leak in front left tire","Equipment":"FL-HYSTER","Status":"Open"},"entity":"dbo_Maintenance","node":"i82"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_read_records {"entity":"dbo_Material","first":1,"after":"0"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- production_read_records {"entity":"dbo_Material","first":1,"after":"0"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am

Graph rules broken (0):

- none

## fix-1

New nodes made with no search for that name before it (5):

- ux-z04: "new HILL set" (searched for "pin")
- ux-aa07: "HR" (searched for "Diep")
- ux-ac13: "C1" (searched for "Brightline", "rack")
- ux-ac13: "C2" (searched for "Brightline", "rack")
- ux-an02: "exatron price increase" (no search in the note)

Expected links to an existing node, (a), not linked (0):

- none

Expected links to an existing node, (b), not linked (4):

- ux-ac13: mssql:dbo_Material:TI-BAR-1 (existing i37 "Brightline titanium bar"): not linked; searches: "Brightline", "rack"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i36 "AL-6061-BAR-2"): not linked; searches: "Brightline", "rack"
- ux-am06: mssql:dbo_Vendor:STAFFMRK (existing i18 "STAFFMRK"): not linked; searches: "Andre", "Staffmark"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i14 "HYDMECH"): not linked; searches: "Hyd-Mech", "band saw", "saw blade"

Expected links to an existing node, (c), not linked (2):

- ux-aa05: mssql:dbo_Equipment:FL-TOYOTA (existing i39 "Toyota forklift"): not linked; searches: none
- ux-al04: mssql:dbo_Customer:BRIGHTLINE (existing i20 "BRIGHTLINE"): not linked; searches: none

Where the recurring names landed (14):

- "CNC 1" under work center (has a row)
- "CNC 2" under work center (has a row)
- "CNC 2 warm-up problem" under problem (has a row)
- "C1" under storage place (unwanted)
- "C2" under storage place (unwanted)
- "Rack C split" under decision (unlabelled)
- "Rack C" under storage place (unwanted)
- "Exatron burr problem" under problem (unwanted)
- "Brightline price hold" under commitment (unwanted)
- "tomas back strain" under event (unlabelled)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under temporary worker, employee (valid without a row)
- "three saw blades" under purchase order (unlabelled)
- "Corvane Medical" under customer (valid without a row)

Re-flagged nodes (3):

- ux-ad15 "C2" (storage place): none by score; true no row
- ux-ad15 "C1" (storage place): none by score; true no row
- ux-ak06 "payroll" (department): none by score; true no row

Worker's nodes with a row still unflagged at the end (0):

- none

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (1):

- "Hyd-Mech blade" i54 (equipment:saw-blade) after i41 (seeded)

Links to a seeded node the key does not expect (18):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW" (work_center:saw)
- marker-5: "Hyd-Mech" (vendor:hydmech)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (53):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." (2 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" in company (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin" in equipment (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in work center (6 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (6 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC operator opening" (6 matches): plain rank 3, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" in material (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" (7 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "band saw" (2 matches): plain rank 2, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (3 matches): plain rank 2, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (2):

- graph_relate: 22
- graph_new_instance: 2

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

Nodes with a row that are not under an accepted class (53):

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
- "3260356" is under production job; its row job:3260356 wants Job
- "3260372" is under certified job; its row job:3260372 wants Job
- "3260357" is under production job; its row job:3260357 wants Job
- "CNC 2 warm-up problem" is under problem; its row maintenance:1 wants Maintenance Issue
- "3260410" is under production job; its row job:3260410 wants Job

Notes where the worker made no call (2):

- ux-aa05
- ux-al04

Nodes by class: agent 1, commitment 2, event 2, resource 3, decision 7, action 1, person 2, employee 11, temporary worker 2, company 1, customer 9, vendor 11, department 2, work center 10, equipment 9, material 3, part 6, storage place 4, order 0, sales order 0, purchase order 2, customer purchase order 1, production job 3, certified job 1, job step 0, work done 0, problem 5.

The class tree fix-1 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - person: 2
        - employee: 11
        - temporary worker: 2
    - company: 1
        - customer: 9
        - vendor: 11
    - department: 2
- commitment: 2
    - order: 0
        - sales order: 0
        - purchase order: 2
        - customer purchase order: 1
    - production job: 3
        - certified job: 1
    - job step: 0
- event: 2
    - decision: 7
    - action: 1
        - work done: 0
    - problem: 5
- resource: 3
    - work center: 10
    - equipment: 9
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

Nodes that have a row and sit under a grown subclass of its class (1):

- "3260372" is an instance of certified job; its row job:3260372 is of Job

Relationships between instances, each with how it stands against the source (76):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-4: "CNC 3" [runs with] "CNC 5" (no Equipment row points at both) -> the source could hold it through another table and holds no such row
- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-5: "Hyd-Mech blade" [is the blade on] "SAW" -> not judged
- marker-5: "Hyd-Mech blade" [is sent back to] "Breskund" -> not judged
- ux-note 13: "3260356" [is a production job for] "Exatron" -> not judged
- ux-note 13: "3260356" [is a production job to make] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [waits on inspection at] "INSPECT-2"; "3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "EPP-D98-2-B" [is wanted earlier by] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98-1-A" [waits on inspection at] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on inspection at] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-1-A" [is a part made for] "Exatron" (Material.Customer of EPP-D98-1-A is EXATRON) -> agrees
- ux-m01: "EPP-D98-2-B" [is a part made for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t03: "John Fraley" [is the one to ask about] "assembly fixtures" -> not judged
- ux-t06: "3260372" [is a production job for] "BSE" -> not judged
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of] "Exatron"; "Lucas Petit" depends on "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "4471" [is a purchase order from] "Toro"; "4471" depends on "Toro" -> not judged
- ux-w11: "4471" [is being moved ahead of the work for] "BSE" -> not judged
- ux-y02: "HILL" [invoiced at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [waits on final inspection at] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z01: "3260357" [is a production job for] "Exatron"; "Exatron" depends on "3260357" -> not judged
- ux-z01: "3260357" [ships later than] "3260356" -> not judged
- ux-z04: "GAGE-PIN-OLD" [is sited at] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "new HILL set" [is in use at] "INSPECT-2" -> not judged
- ux-z04: "new HILL set" [is from] "HILL" -> not judged
- ux-z04: "GAGE-PIN-OLD" [is retired in favor of] "new HILL set" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" -> not judged
- ux-aa07: "Diep Nguyen" [keeps pay rates between] "HR" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for while] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "Replacement bearing" [is a purchase order from] "the machine builder"; "Replacement bearing" depends on "the machine builder" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [is a problem waiting on parts from] "Replacement bearing"; "CNC 2 warm-up problem" depends on "Replacement bearing" -> not judged
- ux-ab02: "Diep Nguyen" [heard the grinding on] "CNC 2 warm-up problem" -> not judged
- ux-ab05: "Exatron" [placed the repeat order for] "3260357" -> not judged
- ux-ab06: "second-shift CNC operator openings" [will cover the gap that left] "CNC 3" -> not judged
- ux-ab06: "second-shift CNC operator openings" [will be trained by] "Diep Nguyen" -> not judged
- ux-ac13: "TI-BAR-1" [is stored on] "C1" -> not judged
- ux-ac13: "C1" [was split off from] "Rack C" -> not judged
- ux-ac13: "C2" [was split off from] "Rack C" -> not judged
- ux-ac13: "Rack C split" [makes] "C1" -> not judged
- ux-ac13: "Rack C split" [makes] "C2" -> not judged
- ux-ad03: "Diep Nguyen" [authorizes] "Tomas Reyes"; "Tomas Reyes" depends on "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "AL-6061-BAR-2" [is stored on] "C1" -> not judged
- ux-ad15: "TI-BAR-1" [is stored on] "C2" -> not judged
- ux-ae15: "coolant dosing" [sets the dose for] "the new coolant" -> not judged
- ux-af04: "Exatron burr problem" [is a problem on a part for] "Exatron" -> not judged
- ux-ag03: "3260410" [is a production job for] "Exatron"; "Exatron" depends on "3260410" -> not judged
- ux-ag03: "3260410" [is a production job to make 500 of] "EPP-D98-2-B" -> not judged
- ux-ai04: "Brightline price hold" [is a promise by] "Brightline Medical" -> not judged
- ux-ai04: "Brightline price hold" [holds the price on the delivery of] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-aj02: "Exatron" [moved the due date of (to December 12)] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-ak03: "first floaters shipped" [shipped the first 250 of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [shipped to] "Exatron" -> not judged
- ux-ak06: "payroll biweekly" [changes the schedule of] "payroll" -> not judged
- ux-am02: "BL-BLANK-100" [are blanks sold to] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp supplied by] "Staffmark"; "Andre" depends on "Staffmark" -> not judged
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas back strain" [is an injury to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is working at this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is off this week] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "EPP-D98-2-B" [is priced for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [has not been told to] "Exatron" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [is a purchase order from] "Hyd-Mech"; "three saw blades" depends on "Hyd-Mech" -> not judged
- ux-aq07: "three saw blades" [is a purchase order for blades for] "SAW" -> not judged
- ux-aq10: "layoff plan" [is triggered by a volume drop at] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au13: "new mats" [is sited at] "CNC 3" -> not judged

Phrases used (59):

- is a production job for (4)
- waits on inspection at (3)
- is a purchase order from (3)
- is a problem on (3)
- is stored on (3)
- covers setups on (2)
- is a part made for (2)
- is sited at (2)
- was split off from (2)
- makes (2)
- is quoted cheaper than (2)
- is the rehire's new record for the same person as (1)
- is in early talks to buy (1)
- runs with (1)
- is the blade on (1)
- is sent back to (1)
- is a production job to make (1)
- is wanted earlier by (1)
- is checking material for (1)
- thinks the shop loses money on every bearing job for (1)
- is the one to ask about (1)
- is on overtime to clear the backlog of (1)
- is being moved ahead of the work for (1)
- invoiced at the old price (1)
- waits on final inspection at (1)
- ships later than (1)
- is in use at (1)
- is from (1)
- is retired in favor of (1)
- keeps pay rates between (1)
- covers shipping sign-off for while (1)
- is a problem waiting on parts from (1)
- heard the grinding on (1)
- placed the repeat order for (1)
- will cover the gap that left (1)
- will be trained by (1)
- authorizes (1)
- finished his first week on (1)
- sets the dose for (1)
- is a problem on a part for (1)
- is a production job to make 500 of (1)
- is a promise by (1)
- holds the price on the delivery of (1)
- moved the due date of (to december 12) (1)
- shipped the first 250 of (1)
- shipped to (1)
- changes the schedule of (1)
- are blanks sold to (1)
- is a temp supplied by (1)
- is an injury to (1)
- is working at this week (1)
- is off this week (1)
- is priced for (1)
- raises the price of (1)
- has not been told to (1)
- is running (1)
- is a purchase order for blades for (1)
- is triggered by a volume drop at (1)
- is posted next to (1)

Dependencies (15):

- ux-note 13: "3260356" [waits on inspection at] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "EPP-D98-1-A" [waits on inspection at] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on inspection at] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of] "Exatron"; "Lucas Petit" depends on "Exatron"
- ux-w11: "4471" [is a purchase order from] "Toro"; "4471" depends on "Toro"
- ux-z01: "3260357" [waits on final inspection at] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-z01: "3260357" [is a production job for] "Exatron"; "Exatron" depends on "3260357"
- ux-ab02: "Replacement bearing" [is a purchase order from] "the machine builder"; "Replacement bearing" depends on "the machine builder"
- ux-ab02: "CNC 2 warm-up problem" [is a problem waiting on parts from] "Replacement bearing"; "CNC 2 warm-up problem" depends on "Replacement bearing"
- ux-ad03: "Diep Nguyen" [authorizes] "Tomas Reyes"; "Tomas Reyes" depends on "Diep Nguyen"
- ux-ag03: "3260410" [is a production job for] "Exatron"; "Exatron" depends on "3260410"
- ux-ai04: "Brightline price hold" [holds the price on the delivery of] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-am06: "Andre" [is a temp supplied by] "Staffmark"; "Andre" depends on "Staffmark"
- ux-aq07: "three saw blades" [is a purchase order from] "Hyd-Mech"; "three saw blades" depends on "Hyd-Mech"
- ux-aq10: "layoff plan" [is triggered by a volume drop at] "Exatron"; "layoff plan" depends on "Exatron"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (5):

- ux-m01: "EPP-D98-1-A" [waits on inspection at] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on inspection at] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of] "Exatron"; "Lucas Petit" depends on "Exatron" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced at the old price] "GAGE-PIN-OLD" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (9):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both)
- marker-4: "CNC 3" [runs with] "CNC 5" (no Equipment row points at both)
- ux-aa14: "Brian Lowe" [covers shipping sign-off for while] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Diep Nguyen" [authorizes] "Tomas Reyes"; "Tomas Reyes" depends on "Diep Nguyen" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is working at this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off this week] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (19):

- marker-5: "Hyd-Mech blade" [is the blade on] "SAW"
- marker-5: "Hyd-Mech blade" [is sent back to] "Breskund"
- ux-t03: "John Fraley" [is the one to ask about] "assembly fixtures"
- ux-ab02: "Replacement bearing" [is a purchase order from] "the machine builder"; "Replacement bearing" depends on "the machine builder"
- ux-ab02: "CNC 2 warm-up problem" [is a problem waiting on parts from] "Replacement bearing"; "CNC 2 warm-up problem" depends on "Replacement bearing"
- ux-ac13: "TI-BAR-1" [is stored on] "C1"
- ux-ac13: "C1" [was split off from] "Rack C"
- ux-ac13: "C2" [was split off from] "Rack C"
- ux-ac13: "Rack C split" [makes] "C1"
- ux-ac13: "Rack C split" [makes] "C2"
- ux-ad15: "AL-6061-BAR-2" [is stored on] "C1"
- ux-ad15: "TI-BAR-1" [is stored on] "C2"
- ux-ae15: "coolant dosing" [sets the dose for] "the new coolant"
- ux-af04: "Exatron burr problem" [is a problem on a part for] "Exatron"
- ux-ai04: "Brightline price hold" [is a promise by] "Brightline Medical"
- ux-ai04: "Brightline price hold" [holds the price on the delivery of] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"
- ux-au13: "new mats" [is sited at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (19):

- marker-5: created dbo_Maintenance 3, filed on "Hyd-Mech blade" (equipment): no node stands for that row [ANOTHER CLASS]
- marker-5: created dbo_Purchase_Order 3, filed on "Breskund" (vendor): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (work center): the node's own row
- ux-m01: updated dbo_Job_Operation 13, filed on "EPP-D98-2-B" (part): no node stands for that row [ANOTHER CLASS]
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (certified job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (production job): no node stands for that row
- ux-aa03: created dbo_Maintenance 4, filed on "coolant concentration" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (work center): the node's own row
- ux-ab02: created dbo_Purchase_Order 4, filed on "Replacement bearing" (purchase order): no node stands for that row
- ux-ab05: created dbo_Purchase_Order 5, filed on "4140-BAR-1.25" (material): no node stands for that row [ANOTHER CLASS]
- ux-ab05: updated dbo_Job 3260357, filed on "3260357" (production job): no node stands for that row
- ux-ab05: created dbo_Sales_Order 51041, filed on "Exatron" (customer): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260357, filed on "EPP-D98-2-B" (part): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "EPP-D98-2-B" (part): no node stands for that row [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 6, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260357, filed on "first floaters shipped" (action): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 6, filed on "three saw blades" (purchase order): no node stands for that row
- ux-at03: created dbo_Maintenance 7, filed on "coffee maker broken" (problem): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (7):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (2):

- ux-w11: mssql:dbo_Job:4471 may be meant by "4471", which names 2 rows
- ux-w11: mssql:dbo_Sales_Order:51007 may be meant by "4471", which names 2 rows

Expected links missing altogether (9):

- ux-y02: mssql:dbo_Purchase_Order:1
- ux-aa05: mssql:dbo_Equipment:FL-TOYOTA
- ux-ac13: mssql:dbo_Material:TI-BAR-1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-al04: mssql:dbo_Job:3260455
- ux-al04: mssql:dbo_Customer:BRIGHTLINE
- ux-am02: mssql:dbo_Job:3260455
- ux-am06: mssql:dbo_Vendor:STAFFMRK
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (17):

- "year-end bonus pool" (resource): the bonus pool
- "Hyd-Mech blade" (equipment): a second node for equipment:saw-blade, which i41 already stands for
- "holiday party" (event): holiday party
- "assembly fixtures" (equipment): assembly fixtures
- "Replacement bearing" (purchase order): the spindle bearing
- "the machine builder" (vendor): the machine builder
- "C1" (storage place): rack C1
- "C2" (storage place): rack C2
- "Rack C" (storage place): rack C
- "the new coolant" (resource): the new coolant
- "Exatron burr problem" (problem): the Exatron burr problem
- "Brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "holiday schedule" (decision): holiday schedule
- "time clock" (resource): time clock
- "break room coffee maker" (equipment): coffee maker
- "new mats" (equipment): the new mats

Unlabelled nodes (16):

- "Skanduzz" (agent, from marker-1)
- "fridge" (storage place, from ux-t01)
- "coolant concentration" (problem, from ux-aa03)
- "HR" (department, from ux-aa07)
- "second-shift CNC operator openings" (commitment, from ux-ab06)
- "Rack C split" (decision, from ux-ac13)
- "coolant dosing" (decision, from ux-ae15)
- "payroll" (department, from ux-ai06)
- "first floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (decision, from ux-ak06)
- "tomas back strain" (event, from ux-am12)
- "exatron price increase" (decision, from ux-an02)
- "three saw blades" (purchase order, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "coffee maker broken" (problem, from ux-at03)
- "owner retiring" (decision, from ux-av06)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (vendor; likely trade)
- "Traernax Lindqvist" (employee; likely people)
- "Grazzalt" (person; likely people)
- "Breskund" (vendor; likely trade)
- "Glioxiomb Instruments" (customer; likely trade)
- "Darrin S." (person; likely people)
- "new HILL set" (equipment; likely production)
- "Andre" (temporary worker; likely people)
- "Kayla" (temporary worker, employee; likely people)
- "Corvane Medical" (customer; likely trade)

Two nodes for one row (1):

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

Nodes that have a row and sit under another class (1):

- "CNC 2 warm-up problem" is an instance of problem; its row maintenance:1 is of Maintenance Issue

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (19):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (employee): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (person): related people by score (people 0.88, production 0.05, trade 0.03); valid without a row
- marker-5 "Breskund" (vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (person): related people by score (production 0.05, people 0.83, trade 0.1); valid without a row
- ux-t03 "assembly fixtures" (equipment): related production by the class node (); unwanted
- ux-z04 "new HILL set" (equipment): related production by the class node (); valid without a row
- ux-ab02 "Replacement bearing" (purchase order): related trade by the class node (); unwanted
- ux-ab02 "the machine builder" (vendor): related trade by the class node (); unwanted
- ux-ae15 "the new coolant" (resource): related production by score (production 0.65, people 0.03, trade 0.18); unwanted
- ux-af04 "Exatron burr problem" (problem): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (temporary worker): related people by score (production 0.05, people 0.52, trade 0.07); valid without a row
- ux-an15 "Kayla" (person): related people by score (production 0.05, people 0.85, trade 0.05); valid without a row
- ux-aq12 "Corvane Medical" (customer): related trade by the class node (); valid without a row
- ux-at03 "break room coffee maker" (equipment): related production by the class node (); unwanted
- ux-au13 "new mats" (equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (21):

- marker-5: created dbo_Maintenance 3, named i54: filed on i54 "Hyd-Mech blade" (not a row the node is tied to)
- marker-5: created dbo_Purchase_Order 3, named i55: filed on i55 "Breskund" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i8: filed on i8 "INSPECT-2" (the row the node is tied to)
- ux-m01: updated dbo_Job_Operation 13, named i46: filed on i46 "EPP-D98-2-B" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i62: filed on i62 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i57: filed on i57 "3260356" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 4, named i66: filed on i66 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, no node named: unattached
- ux-ab02: updated dbo_Maintenance 1, named i68: filed on i68 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i2: filed on i2 "CNC 2" (the row the node is tied to)
- ux-ab02: created dbo_Purchase_Order 4, named i69: filed on i69 "Replacement bearing" (not a row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 5, named i35: filed on i35 "4140-BAR-1.25" (not a row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, named i64: filed on i64 "3260357" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i23: filed on i23 "Exatron" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i46: filed on i46 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i46: filed on i46 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 6, named i82: filed on i82 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i83: filed on i83 "first floaters shipped" (not a row the node is tied to)
- ux-aq01: updated dbo_Job_Operation 12, no node named: unattached
- ux-aq07: created dbo_Purchase_Order 6, named i89: filed on i89 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 7, named i95: filed on i95 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (2):

- created production dbo_Maintenance 5 {"Description":"Near miss at the dock: forklift backed up with the backup beeper not working; nobody hurt. Backup beeper
- updated production dbo_Job_Operation 12 {"Status":"Active"}

New nodes with a likely relationship the caller never came back for (60):

- "CNC 1" (work center, from undefined; has a row)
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
- "Glioxiomb Instruments" (customer, from marker-6; valid without a row)
- "Darrin S." (person, from ux-note 14; valid without a row)
- "assembly fixtures" (equipment, from ux-t03; unwanted)
- "4471" (customer purchase order, from ux-w11; names more than one row)
- "new HILL set" (equipment, from ux-z04; valid without a row)
- "the machine builder" (vendor, from ux-ab02; unwanted)
- "the new coolant" (resource, from ux-ae15; unwanted)
- "Exatron burr problem" (problem, from ux-af04; unwanted)
- "3260410" (production job, from ux-ag03; has a row)
- "Andre" (temporary worker, from ux-am06; valid without a row)
- "Kayla" (temporary worker, employee, from ux-an15; valid without a row)
- "Corvane Medical" (customer, from ux-aq12; valid without a row)
- "break room coffee maker" (equipment, from ux-at03; unwanted)
- "new mats" (equipment, from ux-au13; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Near miss at the dock: forklift backed up with the backup beeper not working; nobody hurt. Backup beeper tagged out until it is replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Diagnosed 2026-11-10: worn spindle bearing, not the warm-up routine. Grinding heard at low RPM by operator Diep Nguyen. Replacement bearing ordered from machine builder, est. arrival 2026-11-20; run CNC 2 at reduced speed until replaced." [the label: filed, change]
- ux-aq07: created Purchase_Order 6: {"Purchase_Order":6,"Vendor":"HYDMECH","Description":"Three saw blades for Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gage recalibrated; Exatron parts EPP-D98-1-A and EPP-D98-2-B waiting on inspection" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (3):

- ux-ab05: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-15"
- ux-aj02: updated Job 3260357: Promised_Date "2026-12-15" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (11):

- marker-5: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"Breskund","Description":"Old Hyd-Mech saw blade sent for resharpening","Order_Date":"2026-11-01","Status":"Open","Amount":null} [a marker record: no label]
- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":null,"Work_Center":"SAW","Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-m01: updated Job_Operation 13: Status "Open" -> "Hold"
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Reduced speed only until spindle bearing replaced (worn bearing; replacement ordered, est. 2026-11-20)"
- ux-ab02: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"MACHINE BUILDER","Description":"Replacement spindle bearing for CNC 2 from machine builder; est. arrival ~2026-11-20 (10 days out)","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"TBD","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 5: {"Purchase_Order":5,"Vendor":"METALSUP","Description":"4140 bar for Exatron repeat order, job 3260357 (1200 pieces)","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}
- ux-aq01: updated Job_Operation 12: Status "Open" -> "Active"
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again - does not run; needs repair or replacement","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (24):

- graph_relate {"a":"i50","b":"Trirniox","how":"is filed under the name","dependency":"none"} -> both ends must be nodes: no instance \
- graph_relate {"a":"this note","b":"employee","how":"files a plan for a bonus pool set at 4 percent of the payroll of","dependency":"none"} -> give \
- graph_relate {"a":"this note","b":"i19","dependency":"none","how":"is about stopping below-cost quotes for"} -> \
- graph_relate {"a":"i22","b":"socket","dependency":"none","how":"is being considered for a price raise for"} -> both ends must be nodes: no instance \
- graph_relate {"a":"customer","b":"part","dependency":"none","how":"complained about late"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_relate {"a":"part","b":"job step","dependency":"a depends on b","how":"is held up by scheduling of"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_relate {"a":"this note","how":"reports a scrap rate drop thanks to fewer setup errors on","dependency":"none","b":"i2"} -> \
- graph_new_instance {"classes":["job opening"],"name":"second-shift CNC operator openings"} -> no class \
- graph_relate {"a":"C1","b":"Rack C","dependency":"none","how":"was split off from"} -> both ends must be nodes: no instance \
- graph_relate {"a":"C2","b":"Rack C","dependency":"none","how":"was split off from"} -> both ends must be nodes: no instance \
- graph_relate {"a":"Rack C split","b":"storage place","dependency":"none","how":"splits Rack C into"} -> both ends must be nodes: no instance \
- graph_relate {"a":"i72","b":"Rack C","dependency":"none","how":"was split off from"} -> both ends must be nodes: no instance \
- graph_relate {"a":"i73","b":"Rack C","dependency":"none","how":"was split off from"} -> both ends must be nodes: no instance \
- graph_relate {"a":"this note","b":"i78","dependency":"none","how":"answers questions about"} -> \
- graph_relate {"a":"i23","b":"i46","dependency":"none","how":"will take partial shipments of"} -> i23 and i46 are already related in this note
- graph_relate {"a":"i88","b":"this note","dependency":"none","how":"is a temp whose assignment is extended by"} -> \
- graph_relate {"a":"this note","b":"i23","dependency":"a depends on b","how":"waits on a volume drop at"} -> \
- graph_relate {"a":"order","b":"part","dependency":"a depends on b","how":"is placed only after delivery of sample"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_relate {"a":"i91","b":"order","dependency":"none","how":"will place an order with the shop only after receiving sample parts from"} -> give \
- graph_new_instance {"classes":["equipment"],"name":"time clock"} -> the class equipment is not among this note's candidate classes
- graph_relate {"a":"this note","b":"new mats","how":"is praise for","dependency":"none"} -> both ends must be nodes: no instance \
- graph_relate {"b":"i3","a":"i96","dependency":"none","how":"are a big help at"} -> i96 and i3 are already related in this note
- graph_relate {"a":"i97","b":"owner","dependency":"a depends on b","how":"is the retirement plan of"} -> both ends must be nodes: no instance \
- graph_relate {"a":"this note","b":"i32","how":"is a doctor-ordered lifting limit for","dependency":"none"} -> \

Caller calls refused (16):

- trade_create_record {"data":{"Name":"Kvouskirk Metals","Status":"Active","Supplies":"bar stock"},"entity":"dbo_Vendor","node":"i51"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"Swapped the Hyd-Mech blade; the old one goes back to Breskund for resharpening","Status":"Closed","Work_Center":"SAW"},"entity":"dbo_Maintenance", -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"data":{"Description":"Old Hyd-Mech saw blade sent for resharpening","Status":"Open","Vendor":"Breskund"},"entity":"dbo_Purchase_Order","node":"i55"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_read_records {"entity":"dbo_Job_Operation","filter":"Job eq 3260357 or Job eq 3260356","select":"Job_Operation,Job,Sequence,Work_Center,Status","orderby":"['Job asc', 'Sequence asc']" -> Unexpected error occurred in ReadRecordsTool.
- people_update_record {"entity":"dbo_Employee","keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5}} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- people_create_record {"entity":"dbo_Employee","data":{"Employee":"NGUD","Pay_Rate":21.5}} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i23"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"fields":{"Location":"C1"},"keys":{"Material":"TI-BAR-1"},"entity":"dbo_Material","node":"i72"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"C1"},"keys":{"Material":"TI-BAR-1"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_create_record {"data":{"Description":"Slow leak in front left tire","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i82"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_read_records {"entity":"dbo_Employee","filter":"Employee eq 'REYT'","select":"Employee,First_Name,Last_Name,Status,Hire_Date,Review_Date"} -> Invalid field to be returned requested: Review_Date
- people_read_records {"first":20,"after":"r95","entity":"dbo_Employee"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- trade_create_record {"data":{"Description":"Three saw blades for Hyd-Mech","Status":"Open","Vendor":"HYDMECH"},"entity":"dbo_Purchase_Order","node":"i89"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_create_record {"data":{"Description":"Break room coffee maker quit again - does not run; needs repair or replacement","Status":"Open"},"entity":"dbo_Maintenance","node":"i95"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_create_record {"entity":"dbo_Employee","data":{"Employee":"KAYLA","First_Name":"Kayla","Last_Name":"","Hire_Date":"2026-12-01","Status":"Active","Type":"Regular"},"node":"i88"} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- people_create_record {"entity":"dbo_Time_Punch","data":{"Employee":"KAYLA","Punch_In":"2026-12-01T08:00:00Z"},"node":"i88"} -> Permission denied for create on entity \u0027dbo_Time_Punch\u0027. You do not have permission to perform Create operation for this entity.

Graph rules broken (0):

- none

## fix-2

New nodes made with no search for that name before it (5):

- ux-aa05: "maintenance" (searched for "Toyota forklift", "forklift", "dock", "near miss", "beeper", "shipping")
- ux-ac13: "C1" (searched for "Rack C", "titanium bar", "Brightline")
- ux-ac13: "C2" (searched for "Rack C", "titanium bar", "Brightline")
- ux-ag03: "Exatron reorder" (searched for "floaters", "3260410", "floater")
- ux-an02: "exatron price increase" (searched for "floater")

Expected links to an existing node, (a), not linked (1):

- ux-aj02: mssql:dbo_Customer:EXATRON (existing i23 "EXATRON"): not linked

Expected links to an existing node, (b), not linked (3):

- ux-t06: mssql:dbo_Customer:BSE (existing i21 "BSE"): not linked; searches: "3260372", "BSE"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i36 "AL-6061-BAR-2"): not linked; searches: "Rack C", "titanium bar", "Brightline"
- ux-ak03: mssql:dbo_Customer:EXATRON (existing i23 "EXATRON"): not linked; searches: "floater", "Exatron"

Expected links to an existing node, (c), not linked (1):

- ux-al04: mssql:dbo_Customer:BRIGHTLINE (existing i20 "BRIGHTLINE"): not linked; searches: none

Where the recurring names landed (16):

- "CNC 1" under work center (has a row)
- "CNC 2" under work center (has a row)
- "CNC 2 warm-up problem" under problem (has a row)
- "run CNC 2 at reduced speed" under decision (unlabelled)
- "Rack C" under storage place (unwanted)
- "C1" under storage place (unwanted)
- "C2" under storage place (unwanted)
- "Exatron burr problem" under problem (unwanted)
- "brightline price hold" under commitment (unwanted)
- "tomas injury" under event (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under temporary worker, employee (valid without a row)
- "Kayla's forklift certification" under commitment (unlabelled)
- "Kayla's temp assignment is extended through January" under decision (unlabelled)
- "three saw blades" under purchase order (unlabelled)
- "Corvane Medical" under customer (valid without a row)

Re-flagged nodes (3):

- ux-ad15 "C1" (storage place): none by score; true no row
- ux-ad15 "C2" (storage place): none by score; true no row
- ux-af04 "HR" (department): none by score; true no row

Worker's nodes with a row still unflagged at the end (1):

- "dock" (storage place; work_center:shipping)

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (3):

- "Hyd-Mech blade" i55 (equipment:saw-blade) after i41 (seeded)
- "dock" i71 (work_center:shipping) after i10 (seeded)
- "Exatron floaters" i89 (material:epp-d98-2-b) after i46 (seeded)

Links to a seeded node the key does not expect (15):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "Hyd-Mech" (vendor:hydmech)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "GAGE-PIN-OLD" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-z05: "SHIPPING" (work_center:shipping)
- ux-af04: "Exatron" (customer:exatron)
- ux-ak03: "TORO-SHAFT-7" (material:toro-shaft-7)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (57):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F" in person (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" in employee (1 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" in customer (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage set" in equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "new pin gage set" in resource (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Vendor:HILL: search "HILL" in vendor (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" in equipment (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" in employee (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (8 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "second-shift CNC operator openings" (7 matches): plain rank 3, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium bar" (3 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "titanium bar" (3 matches): plain rank 3, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (8 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blank" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (3 matches): plain rank 1, jev rank -
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr" in work center (1 matches): plain rank 1, jev rank -; linked
- ux-ao12 mssql:dbo_Customer:EXATRON: search "Exatron dispute" (5 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in work center (5 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "band saw" (2 matches): plain rank 2, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (2):

- graph_relate: 26
- graph_new_instance: 1

Notes where the worker ran out of turns (1):

- ux-aa07: no answer within 12 turns

New nodes with a row flagged to a wrong oracle only (0):

- none

New nodes with a row flagged to no oracle (1):

- ux-aa05 "dock" (storage place): flagged none by score; true production; scores production 0.22, people 0.07, trade 0.05; evidence production 0, people 0, trade 0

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
- "job 3260372" is under certified job; its row job:3260372 wants Job
- "job 3260357" is under production job; its row job:3260357 wants Job
- "dock" is under storage place; its row work_center:shipping wants Work Center
- "CNC 2 warm-up problem" is under problem; its row maintenance:1 wants Maintenance Issue
- "job 3260410" is under production job; its row job:3260410 wants Job
- "Exatron floaters" is under part; its row material:epp-d98-2-b wants Material

Notes where the worker made no call (4):

- ux-ab11
- ux-ai06
- ux-aj02
- ux-al04

Nodes by class: agent 1, commitment 4, event 5, resource 3, decision 9, action 0, person 0, employee 13, temporary worker 2, company 1, customer 9, vendor 10, department 2, work center 10, equipment 10, material 3, part 7, storage place 4, order 0, sales order 1, purchase order 1, customer purchase order 1, production job 3, certified job 1, job step 0, work done 1, problem 7.

The class tree fix-2 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - person: 0
        - employee: 13
        - temporary worker: 2
    - company: 1
        - customer: 9
        - vendor: 10
    - department: 2
- commitment: 4
    - order: 0
        - sales order: 1
        - purchase order: 1
        - customer purchase order: 1
    - production job: 3
        - certified job: 1
    - job step: 0
- event: 5
    - decision: 9
    - action: 0
        - work done: 1
    - problem: 7
- resource: 3
    - work center: 10
    - equipment: 10
    - material: 3
    - part: 7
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

Nodes that have a row and sit under a grown subclass of its class (1):

- "job 3260372" is an instance of certified job; its row job:3260372 is of Job

Relationships between instances, each with how it stands against the source (86):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- marker-1: "Skanduzz" [is in talks to buy] "Vrothaerk Machining" -> not judged
- marker-4: "Traernax Lindqvist" [starts on second shift running] "CNC 3" -> not judged
- marker-4: "Traernax Lindqvist" [starts on second shift running] "CNC 5" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-4: "Grazzalt" [covers setups until] "Traernax Lindqvist" -> not judged
- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund" -> not judged
- marker-5: "Hyd-Mech blade" [is a blade supplied by] "Hyd-Mech" -> not judged
- ux-note 13: "job 3260356" [is for] "Exatron"; "job 3260356" depends on "Exatron" -> not judged
- ux-note 13: "job 3260356" [is for] "EPP-D98-1-A" -> not judged
- ux-note 13: "job 3260356" [is backed up at] "INSPECT-2" -> not judged
- ux-note 14: "Exatron" [wants the next batch of] "EPP-D98-2-B"; "Exatron" depends on "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m01: "INSPECT-2" [is reported down by] "Lucas Petit" (through Time_Punch 3) -> agrees
- ux-m01: "EPP-D98-1-A" [waits because] "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits because] "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-t06: "job 3260372" [is for] "BSE"; "job 3260372" depends on "BSE" -> not judged
- ux-v02: "John Henry Foster" [quotes a year price for] "quarterly compressor service" -> not judged
- ux-w05: "Lucas Petit" [is working overtime to clear the backlog of] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w05: "Lucas Petit" [is working Saturday overtime to clear the backlog on] "job 3260356" -> not judged
- ux-w11: "PO 4471" [is a purchase order of] "Toro" -> not judged
- ux-w11: "PO 4471" [is requested ahead of] "BSE" -> not judged
- ux-y02: "HILL" [invoiced] "GAGE-PIN-OLD"; "GAGE-PIN-OLD" depends on "HILL" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "job 3260357" [is for] "Exatron"; "job 3260357" depends on "Exatron" -> not judged
- ux-z01: "job 3260357" [is waiting on] "FINAL INSP"; "job 3260357" depends on "FINAL INSP" -> not judged
- ux-z04: "new HILL set" [is in use on] "INSPECT-2" -> not judged
- ux-z04: "new HILL set" [is a set supplied by] "HILL" -> not judged
- ux-z04: "GAGE-PIN-OLD" [was retired in favor of] "new HILL set" -> not judged
- ux-z04: "GAGE-PIN-OLD" [was in use on] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z05: "Thanksgiving closure" [moves the pickups of] "SHIPPING" -> not judged
- ux-aa03: "coolant concentration" [is a reading of low coolant concentration on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [is a near miss on] "FL-TOYOTA" -> not judged
- ux-aa05: "forklift near miss" [happened at] "dock" -> not judged
- ux-aa05: "beeper" [is not working on] "FL-TOYOTA" -> not judged
- ux-aa05: "beeper" [is tagged out until replaced by] "maintenance"; "beeper" depends on "maintenance" -> not judged
- ux-aa05: "forklift near miss" [was caused by the failed] "beeper" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega"; "Marisol Vega" depends on "Brian Lowe" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "Diep Nguyen" [heard the grinding on] "CNC 2 warm-up problem" -> not judged
- ux-ab02: "run CNC 2 at reduced speed" [limits the speed of] "CNC 2" -> not judged
- ux-ab02: "run CNC 2 at reduced speed" [is a stopgap for] "CNC 2 warm-up problem" -> not judged
- ux-ab05: "job 3260357" [is a repeat order placed by] "Exatron"; "Exatron" depends on "job 3260357" -> not judged
- ux-ab05: "job 3260357" [runs against the stock of] "4140-BAR-1.25"; "job 3260357" depends on "4140-BAR-1.25" -> not judged
- ux-ab05: "4140-BAR-1.25" [is the 4140 repeat order placed by] "Exatron" (Material.Customer of 4140-BAR-1.25 is empty) -> the column is empty
- ux-ab06: "two second-shift CNC operator openings" [is meant to cover the idle gap on] "CNC 3" -> not judged
- ux-ab06: "Diep Nguyen" [will train the new hires from] "two second-shift CNC operator openings" -> not judged
- ux-ac13: "Rack C" [was split into] "C1" -> not judged
- ux-ac13: "Rack C" [was split into] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ad03: "Tomas can run setups on his own from next Monday" [was made by] "Diep Nguyen" -> not judged
- ux-ad03: "Tomas can run setups on his own from next Monday" [is a decision about] "Tomas Reyes" -> not judged
- ux-ad03: "Tomas Reyes's first week on CNC 3" [is work by] "Tomas Reyes" -> not judged
- ux-ad03: "Tomas Reyes's first week on CNC 3" [is work at] "CNC 3" -> not judged
- ux-ad15: "C1" [holds] "AL-6061-BAR-2" -> not judged
- ux-ad15: "C2" [holds] "TI-BAR-1" -> not judged
- ux-ae15: "coolant dosing" [is a decision about] "coolant concentration" -> not judged
- ux-af04: "Exatron burr problem" [is a problem at] "Exatron" -> not judged
- ux-ag03: "Exatron reorder" [is for] "Exatron"; "Exatron" depends on "Exatron reorder" -> not judged
- ux-ag03: "job 3260410" [is for] "Exatron"; "Exatron" depends on "job 3260410" -> not judged
- ux-ag03: "job 3260410" [fills] "Exatron reorder"; "job 3260410" depends on "Exatron reorder" -> not judged
- ux-ai04: "brightline price hold" [is the price hold Brightline agreed to] "Brightline Medical" -> not judged
- ux-ai04: "brightline price hold" [is held if the shop delivers] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-aj10: "Tomas Reyes" [passed] "his 90-day review" -> not judged
- ux-ak03: "Exatron floaters" [is shipped to] "Exatron" -> not judged
- ux-ak06: "payroll biweekly" [is a decision by] "HR" -> not judged
- ux-am02: "BL-BLANK-100" [are the blanks sold to] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is supplied by] "Staffmark"; "Andre" depends on "Staffmark" -> not judged
- ux-am06: "ending Andre's assignment" [is the end of the assignment of] "Andre" -> not judged
- ux-am06: "ending Andre's assignment" [is about a temp supplied by] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is an injury of] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is on this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is off this week, swapped to the deburr bench instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [is a price increase on] "Exatron floaters" -> not judged
- ux-an02: "exatron price increase" [has not yet been told to] "Exatron" -> not judged
- ux-an15: "Kayla's forklift certification" [is a certification goal of] "Kayla"; "Kayla's forklift certification" depends on "Kayla" -> not judged
- ux-ao04: "Kayla's temp assignment is extended through January" [is an extension of the temp assignment of] "Kayla"; "Kayla" depends on "Kayla's temp assignment is extended through January" -> not judged
- ux-ao12: "exatron dispute" [is a dispute with] "Exatron" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [is a purchase order placed with] "Hyd-Mech"; "three saw blades" depends on "Hyd-Mech" -> not judged
- ux-aq07: "three saw blades" [is for blades for] "SAW" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "the time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "Kayla" [accepted] "the permanent job"; "Kayla" depends on "the permanent job" -> not judged
- ux-au13: "new mats at CNC 3" [sits at] "CNC 3" -> not judged

Phrases used (73):

- is for (6)
- starts on second shift running (2)
- covers setups on (2)
- waits because (2)
- is a problem on (2)
- was split into (2)
- is a decision about (2)
- holds (2)
- quoted cheaper than (2)
- is the rehire's new record for the same person as (1)
- is in talks to buy (1)
- covers setups until (1)
- goes back to for resharpening (1)
- is a blade supplied by (1)
- is backed up at (1)
- wants the next batch of (1)
- is reported down by (1)
- quotes a year price for (1)
- is working overtime to clear the backlog of (1)
- is working saturday overtime to clear the backlog on (1)
- is a purchase order of (1)
- is requested ahead of (1)
- invoiced (1)
- is waiting on (1)
- is in use on (1)
- is a set supplied by (1)
- was retired in favor of (1)
- was in use on (1)
- moves the pickups of (1)
- is a reading of low coolant concentration on (1)
- is a near miss on (1)
- happened at (1)
- is not working on (1)
- is tagged out until replaced by (1)
- was caused by the failed (1)
- covers shipping sign-off for (1)
- heard the grinding on (1)
- limits the speed of (1)
- is a stopgap for (1)
- is a repeat order placed by (1)
- runs against the stock of (1)
- is the 4140 repeat order placed by (1)
- is meant to cover the idle gap on (1)
- will train the new hires from (1)
- is stored in (1)
- was made by (1)
- is work by (1)
- is work at (1)
- is a problem at (1)
- fills (1)
- is the price hold brightline agreed to (1)
- is held if the shop delivers (1)
- passed (1)
- is shipped to (1)
- is a decision by (1)
- are the blanks sold to (1)
- is supplied by (1)
- is the end of the assignment of (1)
- is about a temp supplied by (1)
- is an injury of (1)
- is on this week (1)
- is off this week, swapped to the deburr bench instead of (1)
- is a price increase on (1)
- has not yet been told to (1)
- is a certification goal of (1)
- is an extension of the temp assignment of (1)
- is a dispute with (1)
- is running (1)
- is a purchase order placed with (1)
- is for blades for (1)
- is posted next to (1)
- accepted (1)
- sits at (1)

Dependencies (20):

- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- ux-note 13: "job 3260356" [is for] "Exatron"; "job 3260356" depends on "Exatron"
- ux-note 14: "Exatron" [wants the next batch of] "EPP-D98-2-B"; "Exatron" depends on "EPP-D98-2-B"
- ux-t06: "job 3260372" [is for] "BSE"; "job 3260372" depends on "BSE"
- ux-y02: "HILL" [invoiced] "GAGE-PIN-OLD"; "GAGE-PIN-OLD" depends on "HILL"
- ux-z01: "job 3260357" [is for] "Exatron"; "job 3260357" depends on "Exatron"
- ux-z01: "job 3260357" [is waiting on] "FINAL INSP"; "job 3260357" depends on "FINAL INSP"
- ux-aa05: "beeper" [is tagged out until replaced by] "maintenance"; "beeper" depends on "maintenance"
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega"; "Marisol Vega" depends on "Brian Lowe"
- ux-ab05: "job 3260357" [is a repeat order placed by] "Exatron"; "Exatron" depends on "job 3260357"
- ux-ab05: "job 3260357" [runs against the stock of] "4140-BAR-1.25"; "job 3260357" depends on "4140-BAR-1.25"
- ux-ag03: "Exatron reorder" [is for] "Exatron"; "Exatron" depends on "Exatron reorder"
- ux-ag03: "job 3260410" [is for] "Exatron"; "Exatron" depends on "job 3260410"
- ux-ag03: "job 3260410" [fills] "Exatron reorder"; "job 3260410" depends on "Exatron reorder"
- ux-ai04: "brightline price hold" [is held if the shop delivers] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-am06: "Andre" [is supplied by] "Staffmark"; "Andre" depends on "Staffmark"
- ux-an15: "Kayla's forklift certification" [is a certification goal of] "Kayla"; "Kayla's forklift certification" depends on "Kayla"
- ux-ao04: "Kayla's temp assignment is extended through January" [is an extension of the temp assignment of] "Kayla"; "Kayla" depends on "Kayla's temp assignment is extended through January"
- ux-aq07: "three saw blades" [is a purchase order placed with] "Hyd-Mech"; "three saw blades" depends on "Hyd-Mech"
- ux-au04: "Kayla" [accepted] "the permanent job"; "Kayla" depends on "the permanent job"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (4):

- ux-m01: "EPP-D98-1-A" [waits because] "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits because] "INSPECT-2" (no column and no table joins material and work_center)
- ux-w05: "Lucas Petit" [is working overtime to clear the backlog of] "Exatron" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced] "GAGE-PIN-OLD"; "GAGE-PIN-OLD" depends on "HILL" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (1):

- ux-ab05: "4140-BAR-1.25" [is the 4140 repeat order placed by] "Exatron" (Material.Customer of 4140-BAR-1.25 is empty)

Relationships a third table could hold, with no such row (6):

- exploration: "Diep Nguyen" [is the rehire's new record for the same person as] "Diep Nguyen" (no Time_Punch row points at both)
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega"; "Marisol Vega" depends on "Brian Lowe" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is off this week, swapped to the deburr bench instead of] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (21):

- marker-5: "Hyd-Mech blade" [goes back to for resharpening] "Breskund"; "Hyd-Mech blade" depends on "Breskund"
- marker-5: "Hyd-Mech blade" [is a blade supplied by] "Hyd-Mech"
- ux-z05: "Thanksgiving closure" [moves the pickups of] "SHIPPING"
- ux-aa05: "forklift near miss" [happened at] "dock"
- ux-aa05: "beeper" [is not working on] "FL-TOYOTA"
- ux-aa05: "beeper" [is tagged out until replaced by] "maintenance"; "beeper" depends on "maintenance"
- ux-aa05: "forklift near miss" [was caused by the failed] "beeper"
- ux-ac13: "Rack C" [was split into] "C1"
- ux-ac13: "Rack C" [was split into] "C2"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ad15: "C1" [holds] "AL-6061-BAR-2"
- ux-ad15: "C2" [holds] "TI-BAR-1"
- ux-af04: "Exatron burr problem" [is a problem at] "Exatron"
- ux-ai04: "brightline price hold" [is the price hold Brightline agreed to] "Brightline Medical"
- ux-ai04: "brightline price hold" [is held if the shop delivers] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-ak03: "Exatron floaters" [is shipped to] "Exatron"
- ux-am12: "tomas injury" [is an injury of] "Tomas Reyes"
- ux-an02: "exatron price increase" [is a price increase on] "Exatron floaters"
- ux-as08: "holiday schedule" [is posted next to] "the time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"
- ux-au13: "new mats at CNC 3" [sits at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (12):

- marker-5: created dbo_Maintenance 3, filed on "Hyd-Mech blade" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-t06: updated dbo_Job 3260372, filed on "job 3260372" (certified job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "job 3260356" (production job): no node stands for that row
- ux-z05: updated dbo_Work_Center SHIPPING, filed on "SHIPPING" (work center): the node's own row
- ux-aa03: created dbo_Maintenance 4, filed on "coolant concentration" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 5, filed on "beeper" (equipment): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Purchase_Order 3, filed on "4140-BAR-1.25" (material): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 51041, filed on "job 3260357" (production job): no node stands for that row [ANOTHER CLASS]
- ux-ag03: created dbo_Sales_Order 51042, filed on "Exatron reorder" (sales order): no node stands for that row
- ux-aj09: created dbo_Maintenance 6, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (purchase order): no node stands for that row
- ux-at03: created dbo_Maintenance 7, filed on "coffee maker broken" (problem): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (7):

- ux-note 13: mssql:dbo_Job:3260356 is named by "job 3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "job 3260372" (likely production)
- ux-z01: mssql:dbo_Job:3260356 is named by "job 3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "job 3260357" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "job 3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "job 3260410" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (2):

- ux-w11: mssql:dbo_Job:4471 may be meant by "PO 4471", which names 2 rows
- ux-w11: mssql:dbo_Sales_Order:51007 may be meant by "PO 4471", which names 2 rows

Expected links missing altogether (8):

- ux-t06: mssql:dbo_Customer:BSE
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-aj02: mssql:dbo_Customer:EXATRON
- ux-ak03: mssql:dbo_Customer:EXATRON
- ux-al04: mssql:dbo_Job:3260455
- ux-al04: mssql:dbo_Customer:BRIGHTLINE
- ux-am02: mssql:dbo_Job:3260455

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (21):

- "year-end bonus pool" (decision): the bonus pool
- "Hyd-Mech blade" (equipment): a second node for equipment:saw-blade, which i41 already stands for
- "break room fridge" (resource): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (equipment): assembly fixtures
- "Thanksgiving closure" (event): the note's own event
- "beeper" (equipment): the forklift's backup beeper
- "dock" (storage place): a second node for work_center:shipping, which i10 already stands for
- "maintenance" (department): maintenance (the crew)
- "Rack C" (storage place): rack C
- "C1" (storage place): rack C1
- "C2" (storage place): rack C2
- "Exatron burr problem" (problem): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "Exatron floaters" (part): a second node for material:epp-d98-2-b, which i46 already stands for
- "tomas injury" (event): the note's own event
- "holiday schedule" (resource): holiday schedule
- "the time clock" (resource): time clock
- "break room coffee maker" (equipment): coffee maker
- "new mats at CNC 3" (equipment): the new mats

Unlabelled nodes (22):

- "Skanduzz" (agent, from marker-1)
- "quarterly compressor service" (problem, from ux-v02)
- "coolant concentration" (problem, from ux-aa03)
- "forklift near miss" (problem, from ux-aa05)
- "HR" (department, from ux-aa07)
- "run CNC 2 at reduced speed" (decision, from ux-ab02)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "Tomas can run setups on his own from next Monday" (decision, from ux-ad03)
- "Tomas Reyes's first week on CNC 3" (work done, from ux-ad03)
- "coolant dosing" (decision, from ux-ae15)
- "Exatron reorder" (sales order, from ux-ag03)
- "his 90-day review" (event, from ux-aj10)
- "payroll biweekly" (decision, from ux-ak06)
- "ending Andre's assignment" (decision, from ux-am06)
- "exatron price increase" (decision, from ux-an02)
- "Kayla's forklift certification" (commitment, from ux-an15)
- "Kayla's temp assignment is extended through January" (decision, from ux-ao04)
- "exatron dispute" (event, from ux-ao12)
- "three saw blades" (purchase order, from ux-aq07)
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
- "Darrin S." (employee; likely people)
- "new HILL set" (equipment; likely production)
- "Andre" (temporary worker; likely people)
- "Kayla" (temporary worker, employee; likely people)
- "Corvane Medical" (customer; likely trade)

Two nodes for one row (3):

- work_center:shipping: "SHIPPING" i10 (resolved) and "dock" i71
- equipment:saw-blade: "SAW-BLADE" i41 (resolved) and "Hyd-Mech blade" i55
- material:epp-d98-2-b: "EPP-D98-2-B" i46 (resolved) and "Exatron floaters" i89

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

- "dock" is an instance of storage place; its row work_center:shipping is of Work Center
- "CNC 2 warm-up problem" is an instance of problem; its row maintenance:1 is of Maintenance Issue

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (1):

- ux-aa05 "dock" (storage place): related none by score (production 0.22, people 0.07, trade 0.05); true production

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
- ux-t01 "break room fridge" (resource): related production by score (production 0.55, people 0.02, trade 0.05); unwanted
- ux-t03 "assembly fixtures" (equipment): related production by the class node (); unwanted
- ux-z04 "new HILL set" (equipment): related production by the class node (); valid without a row
- ux-aa05 "beeper" (equipment): related production by the class node (); unwanted
- ux-af04 "Exatron burr problem" (problem): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (temporary worker): related people by score (production 0.05, people 0.5, trade 0.06); valid without a row
- ux-an15 "Kayla" (person): related people by score (production 0.04, trade 0.05, people 0.85); valid without a row
- ux-aq12 "Corvane Medical" (company): related trade by the class node (); valid without a row
- ux-at03 "break room coffee maker" (equipment): related production by the class node (); unwanted
- ux-au13 "new mats at CNC 3" (equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (18):

- marker-5: created dbo_Maintenance 3, named i55: filed on i55 "Hyd-Mech blade" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, no node named: filed by key on i8 "INSPECT-2"
- ux-t06: updated dbo_Job 3260372, named i62: filed on i62 "job 3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i57: filed on i57 "job 3260356" (not a row the node is tied to)
- ux-z05: updated dbo_Work_Center SHIPPING, named i10: filed on i10 "SHIPPING" (the row the node is tied to)
- ux-aa03: created dbo_Maintenance 4, named i68: filed on i68 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i70: filed on i70 "beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, no node named: unattached
- ux-ab02: updated dbo_Work_Center CNC 2, no node named: filed by key on i2 "CNC 2"
- ux-ab05: created dbo_Purchase_Order 3, named i35: filed on i35 "4140-BAR-1.25" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i65: filed on i65 "job 3260357" (not a row the node is tied to)
- ux-ag03: created dbo_Sales_Order 51042, named i84: filed on i84 "Exatron reorder" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, no node named: unattached
- ux-aj02: updated dbo_Job 3260410, no node named: unattached
- ux-aj09: created dbo_Maintenance 6, named i87: filed on i87 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 4471, no node named: unattached
- ux-aq07: created dbo_Purchase_Order 4, named i99: filed on i99 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 7, named i104: filed on i104 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (4):

- updated production dbo_Maintenance 1 {"Description":"Warm-up routine runs long; operator reports slow spindle warm-up. Diagnosed 2026-11-10 by Diep Nguyen: w
- updated production dbo_Job 3260357 {"Promised_Date":"2026-12-12"}
- updated production dbo_Job 3260410 {"Promised_Date":"2026-12-12"}
- updated production dbo_Job 4471 {"Shipped_Quantity":250}

New nodes with a likely relationship the caller never came back for (66):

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
- "assembly fixtures" (equipment, from ux-t03; unwanted)
- "quarterly compressor service" (problem, from ux-v02; unlabelled)
- "PO 4471" (customer purchase order, from ux-w11; names more than one row)
- "new HILL set" (equipment, from ux-z04; valid without a row)
- "forklift near miss" (problem, from ux-aa05; unlabelled)
- "CNC 2 warm-up problem" (problem, from ux-ab02; has a row)
- "Tomas Reyes's first week on CNC 3" (work done, from ux-ad03; unlabelled)
- "Exatron burr problem" (problem, from ux-af04; unwanted)
- "job 3260410" (production job, from ux-ag03; has a row)
- "Exatron floaters" (part, from ux-ak03; unwanted)
- "Andre" (temporary worker, from ux-am06; valid without a row)
- "Kayla" (temporary worker, employee, from ux-an15; valid without a row)
- "Corvane Medical" (customer, from ux-aq12; valid without a row)
- "break room coffee maker" (equipment, from ux-at03; unwanted)
- "new mats at CNC 3" (equipment, from ux-au13; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Back-up beeper not working on Toyota forklift; backed up without warning in near miss at the dock (no injuries). Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Warm-up routine runs long; operator reports slow spindle warm-up. Diagnosed 2026-11-10 by Diep Nguyen: worn spindle bearing (grinding heard at low RPM); warm-up routine not the cause. Replacement bearing ordered from the machine builder, ETA about 2026-11-20." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge recalibrated" [the label: filed, current] (EXTRA COLUMNS)
- ux-z01: updated Job 3260356: Shipped_Quantity 0 -> 800, Status "Active" -> "Complete" [the label: filed, change] (EXTRA COLUMNS)

Rows changed that the key says must not change (1):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"

Wrong-row changes (0):

- none

Rows changed with no label (10):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech blade; old blade to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-z05: updated Work_Center SHIPPING: Status_Note null -> "Closed for Thanksgiving Thu Nov 26 and Fri Nov 27, 2026; shipping pickups move to Wed Nov 25"
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing (maintenance ticket 1); run at reduced speed only until replacement bearing arrives (~2026-11-20)."
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in for Exatron repeat order - order before Dec 1 price increase","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ag03: created Sales_Order 51042: {"Sales_Order":51042,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-15","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":null,"Work_Center":null,"Opened":"2026-11-17","Description":"Forklift has a slow leak in the front left tire","Status":"Open"}
- ux-ak03: updated Job 4471: Shipped_Quantity 0 -> 250
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (27):

- graph_relate {"a":"this note","b":"i49","how":"is about the owners of","dependency":"none"} -> \
- graph_relate {"a":"this note","b":"i51","how":"is moving bar stock supply to","dependency":"none"} -> \
- graph_relate {"a":"this note","b":"i3","dependency":"none","how":"schedules second shift on"} -> \
- graph_relate {"a":"this note","b":"i5","dependency":"none","how":"schedules second shift on"} -> \
- graph_relate {"a":"i8","dependency":"none","b":"i57","how":"holds up"} -> i8 and i57 are already related in this note
- graph_relate {"a":"i8","dependency":"b depends on a","how":"is down until","b":"recalibration of the gauge"} -> both ends must be nodes: no instance \
- graph_relate {"a":"this note","b":"i19","how":"ends below-cost quoting for","dependency":"none"} -> \
- graph_relate {"a":"this note","b":"i27","dependency":"none","how":"asks"} -> \
- graph_relate {"a":"customer","b":"part","dependency":"none","how":"complained about late"} -> one end must be an instance or this note; the class tree is not changed while notes are filed
- graph_relate {"a":"this note","how":"is about","dependency":"none","b":"quote"} -> both ends must be nodes: no instance \
- graph_relate {"a":"this note","b":"i24","dependency":"none","how":"asks if quotes stall beyond"} -> \
- graph_new_instance {"name":"Thanksgiving closure","classes":["event"]} -> i67 under event already has the name \
- graph_relate {"a":"this note","b":"HR","dependency":"none","how":"is kept between supervisors and"} -> both ends must be nodes: no instance \
- graph_relate {"a":"HR","b":"i32","dependency":"none","how":"handles pay records for"} -> both ends must be nodes: no instance \
- graph_relate {"a":"HR","b":"i32","dependency":"none","how":"handles pay records for"} -> both ends must be nodes: no instance \
- graph_relate {"a":"HR","b":"i32","dependency":"none","how":"handles pay records for"} -> both ends must be nodes: no instance \
- graph_relate {"a":"HR","b":"i32","dependency":"none","how":"handles pay records for"} -> both ends must be nodes: no instance \
- graph_relate {"a":"HR","b":"i32","dependency":"none","how":"handles pay records for"} -> both ends must be nodes: no instance \
- graph_relate {"a":"this note","b":"i2","dependency":"none","how":"reports a lower October scrap rate thanks to fewer setup errors on"} -> \
- graph_relate {"a":"this note","b":"i35","dependency":"none","how":"says to buy the bar from"} -> \
- graph_relate {"a":"this note","b":"i73","dependency":"none","how":"is a question for"} -> \
- graph_relate {"a":"i23","b":"i84","dependency":"a depends on b","how":"placed"} -> i23 and i84 are already related in this note
- graph_relate {"a":"payroll biweekly","b":"HR","dependency":"none","how":"is a decision by"} -> both ends must be nodes: no instance \
- graph_relate {"b":"i95","dependency":"i95 depends on i97","how":"is an extension of the temp assignment of","a":"i97"} -> \
- graph_relate {"a":"this note","b":"i23","dependency":"a depends on b","how":"is a layoff plan to make if the volume of drops"} -> \
- graph_relate {"a":"this note","b":"i100","dependency":"none","how":"is a meeting with"} -> \
- graph_relate {"a":"this note","b":"i32","dependency":"none","how":"records a doctor's lifting limit for"} -> \

Caller calls refused (13):

- production_create_record {"data":{"Date":"2026-11-01","Description":"Swapped the Hyd-Mech blade; old blade to Breskund for resharpening","Equipment":"SAW-BLADE","Status":"Closed"},"entity":"dbo_M -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_read_records {"entity":"dbo_Job","filter":"Job eq 3260356 or Job eq 3260357","first":5,"after":"null"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- production_read_records {"entity":"dbo_Job","filter":"Job eq 3260356 or Job eq 3260357","first":5,"after":"null"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- production_create_record {"data":{"Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed","Work_Center":"CNC -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Back-up beeper not working on Toyota forklift; backed up without warning in near miss at the dock (no injuries). Beeper tagged out until maintenan -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5},"node":"i32"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i65"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- people_read_records {"entity":"dbo_Job_Opening","first":5} -> Entity 'dbo_Job_Opening' is not defined in the data source people.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"C1"},"keys":{"Material":"TI-BAR-1"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- trade_read_records {"entity":"dbo_Material","select":"Material,Description"} -> Entity 'dbo_Material' is not defined in the data source trade.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Sales_Order":51042,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i84"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_create_record {"entity":"dbo_Maintenance","node":"i87","data":{"Description":"Forklift has a slow leak in the front left tire","Status":"Open"}} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"data":{"Description":"Three saw blades for the Hyd-Mech saw","Status":"Open","Vendor":"HYDMECH"},"entity":"dbo_Purchase_Order","node":"i99"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.

Graph rules broken (0):

- none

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

