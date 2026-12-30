# The seventh round: the closing ingestion run

## Round seven's measures

| | merged-1 | merged-2 | one-run-1 | one-run-2 | bare-off-1 | bare-off-2 | outline-2-nh | outline-3-nh |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| Arm; nodes seeded | plain; 47 | plain; 47 | plain; 47 | plain; 47 | plain; 43 | plain; 43 | plain; 46 | plain; 47 |
| **1.** Expected links made, of 82 (the five name-only ones counted) | 65 | 64 | 64 | 65 | 58 | 59 | 67 | 64 |
| Expected links made by key or by the name labels, of 82 | 73 | 72 | 73 | 73 | 68 | 72 | 76 | 72 |
| Caller's graph calls a note; its seconds a note, mean | 0; 18.2 (10.2) | 0; 21.1 (11.1) | 0; 24.1 (13.5) | 0; 19.6 (15) | 0; 20.7 (10.8) | 0; 24.5 (9.5) | 0; 13.4 (7.6) | 0; 20.1 (11.1) |
| Pre-built nodes (explored, or seeded) | 47 | 47 | 47 | 47 | 43 | 43 | 46 | 47 |
| Links to a wrong row (of them to a seeded node) | 2 (2) | 2 (2) | 2 (2) | 2 (2) | 2 (2) | 2 (2) | 2 (2) | 1 (1) |
| Links to a seeded node the key does not expect for the note (of them in a table the note expects) | 20 (2) | 22 (2) | 16 (2) | 20 (2) | 15 (2) | 19 (2) | 19 (2) | 17 (1) |
| Duplicates (a worker's node for a row an older node stands for; of them of a seeded node) | 2 (2) | 1 (1) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Nodes the worker made; unwanted (by ruling); unlabelled | 70; 17; 32 | 68; 14; 36 | 57; 13; 25 | 55; 12; 24 | 57; 13; 24 | 57; 16; 21 | 61; 17; 25 | 65; 15; 32 |
| **2.** Expected links to an existing node, (a) in context (an example; for full and round four, the candidate list): links; linked / a new node instead / neither | 18; 18 / 0 / 0 | 20; 19 / 0 / 1 | 17; 17 / 0 / 0 | 15; 13 / 0 / 2 | 12; 11 / 0 / 1 | 14; 13 / 0 / 1 | 17; 17 / 0 / 0 | 17; 17 / 0 / 0 |
| **2.** Expected links to an existing node, (b) returned by a search or a list: links; linked / a new node instead / neither | 49; 44 / 0 / 5 | 48; 42 / 0 / 6 | 49; 43 / 0 / 6 | 51; 48 / 0 / 3 | 50; 44 / 0 / 6 | 48; 44 / 0 / 4 | 49; 47 / 0 / 2 | 46; 42 / 0 / 4 |
| **2.** Expected links to an existing node, (c) never shown: links; linked / a new node instead / neither | 1; 0 / 0 / 1 | 0; 0 / 0 / 0 | 2; 1 / 0 / 1 | 2; 1 / 0 / 1 | 1; 0 / 0 / 1 | 3; 1 / 0 / 2 | 2; 0 / 0 / 2 | 5; 2 / 0 / 3 |
| Searches that gathered the right node (its first 30 by code) | 56 | 53 | 56 | 66 | 52 | 57 | 57 | 59 |
| plain order: first / top 3 / top 10 / left out of the 10 | 48 / 54 / 56 / 0 | 50 / 53 / 53 / 0 | 51 / 55 / 56 / 0 | 59 / 65 / 66 / 0 | 50 / 52 / 52 / 0 | 52 / 54 / 57 / 0 | 49 / 54 / 57 / 0 | 53 / 57 / 59 / 0 |
| jev order: first / top 3 / top 10 / left out of the 10 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 |
| **3.** graph_search_instances a note: median; largest; notes with none; in all | 2; 8; 0; 182 | 2; 9; 1; 178 | 2; 6; 0; 179 | 2; 11; 0; 193 | 3; 6; 1; 191 | 2; 6; 2; 173 | 2; 6; 0; 184 | 3; 6; 1; 193 |
| **3.** graph_list_instances a note: median; largest; notes with none; in all | 0; 3; 39; 39 | 0; 4; 42; 38 | 0; 3; 44; 36 | 0; 4; 40; 45 | 0; 2; 47; 25 | 0; 2; 50; 23 | 0; 2; 45; 25 | 0; 3; 44; 31 |
| **3.** graph_get_instance a note: median; largest; notes with none; in all | 0; 4; 58; 20 | 0; 7; 53; 28 | 0; 2; 54; 17 | 0; 6; 51; 26 | 0; 4; 51; 30 | 0; 3; 54; 22 | 0; 4; 59; 14 | 0; 4; 52; 26 |
| Notes with none of the three calls | 0 | 1 | 0 | 0 | 1 | 2 | 0 | 1 |
| New nodes made with no search for that name before it | 4 of 70 | 5 of 68 | 1 of 57 | 2 of 55 | 0 of 57 | 0 of 57 | 5 of 61 | 2 of 65 |
| **4.** Pool a note: median; largest | 76; 115 | 72; 113 | 67; 101 | 68; 100 | 64; 99 | 66; 99 | 72; 105 | 74; 111 |
| Pool, median by thirds | 61 / 76 / 98 | 59 / 72 / 97 | 58 / 67 / 86 | 58 / 67 / 86 | 55 / 63 / 85 | 54 / 63 / 86 | 60 / 72 / 93 | 58 / 73 / 98 |
| Example instances shown a note: median; largest | 10; 10 | 10; 10 | 9; 10 | 9; 10 | 8; 10 | 8; 10 | 10; 10 | 10; 10 |
| Worker's first message, characters, median by thirds | 6116 / 4781 / 5175 | 5827 / 4718 / 4961 | 4530 / 4319 / 3769 | 4578 / 4510 / 3780 | 3418 / 3539 / 3603 | 3499 / 3244 / 3355 | 4573 / 4464 / 4363 | 5016 / 4798 / 4304 |
| Worker turns a note: median; largest | 4; 9 | 4; 7 | 4; 9 | 4; 9 | 4; 7 | 4; 7 | 4; 8 | 4; 8 |
| Worker turns, median by thirds | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 4 / 4 | 4 / 5 / 4 |
| Worker input tokens a note, summed over its requests: median; largest | 14594; 32781 | 14124; 31256 | 12980; 29546 | 13020; 36933 | 12307; 20528 | 11860; 22623 | 13122; 28158 | 13494; 35871 |
| the same, median by thirds | 15078 / 15476 / 11969 | 14261 / 15035 / 13389 | 12899 / 13056 / 11790 | 13164 / 13858 / 11864 | 12225 / 12812 / 12307 | 11327 / 12342 / 12796 | 13473 / 13131 / 12807 | 13080 / 17164 / 12476 |
| Largest single worker request a note, input tokens: median; largest | 3879; 5704 | 3588; 5386 | 3449; 4758 | 3491; 5222 | 3175; 4746 | 3193; 4474 | 3428; 4522 | 3622; 5155 |
| the same, median by thirds | 3904 / 3883 / 3607 | 3736 / 3841 / 3419 | 3461 / 3566 / 3256 | 3469 / 3573 / 3353 | 3145 / 3168 / 3313 | 3037 / 3170 / 3370 | 3421 / 3534 / 3419 | 3454 / 3753 / 3496 |
| Seconds a note, descent: mean (median) | 0.8 (0.8) | 0.8 (0.8) | 0.8 (0.8) | 0.8 (0.8) | 0.6 (0.6) | 0.6 (0.6) | 0.8 (0.8) | 0.9 (0.9) |
| Seconds a note, worker: mean (median) | 44.1 (29.3) | 44.9 (30.5) | 34.8 (21.2) | 34.1 (26.2) | 23.3 (15.1) | 31.3 (25.5) | 22.5 (15.3) | 21.9 (17.4) |
| Seconds a note, flagging: mean (median) | 0.2 (0.3) | 0.2 (0.3) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.2 (0) | 0.2 (0.3) |
| Seconds a note, caller: mean (median) | 18.2 (10.2) | 21.1 (11.1) | 24.1 (13.5) | 19.6 (15) | 20.7 (10.8) | 24.5 (9.5) | 13.4 (7.6) | 20.1 (11.1) |
| Seconds a note, whole note: mean (median) | 63.3 (49.8) | 67 (49.3) | 59.8 (37.9) | 54.7 (43.7) | 44.7 (31.4) | 56.5 (39.1) | 36.9 (27) | 43.1 (31.2) |
| Seconds a note, Jev ranking (inside the worker's): mean (median) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Seconds a note, the worker without the ranking: mean (median) | 44.1 (29.3) | 44.9 (30.5) | 34.8 (21.2) | 34.1 (26.2) | 23.3 (15.1) | 31.3 (25.5) | 22.5 (15.3) | 21.9 (17.4) |
| Jev ranking calls a note; searches whose ranking failed | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Worker requests that failed (for length or otherwise) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| **5.** New nodes with a row: right oracle / a wrong one only / none | 7 / 0 / 2 of 9 | 7 / 0 / 0 of 7 | 8 / 0 / 0 of 8 | 7 / 0 / 0 of 7 | 3 / 5 / 0 of 8 | 4 / 4 / 1 of 9 | 8 / 0 / 0 of 8 | 7 / 0 / 0 of 7 |
| **6.** Worker calls refused by code; malformed; out of turns | 1; 0; 0 | 2; 0; 0 | 4; 0; 0 | 3; 0; 0 | 0; 0; 0 | 3; 0; 0 | 4; 0; 0 | 2; 1; 0 |
| Notes where the worker made no call | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| Spend: Jev reported (of it the ranking); GLM at list price | $0.0299 ($0); $0.131 | $0.0296 ($0); $0.1387 | $0.0217 ($0); $0.1213 | $0.0218 ($0); $0.1322 | $0.0175 ($0); $0.1264 | $0.0176 ($0); $0.1225 | $0.0239 ($0); $0.1181 | $0.0262 ($0); $0.1383 |
| **B.** Re-flagged (matched, no oracle): scored; got a flag; with a row: right / wrong | 4; 0; 0 / 0 of 0 | 4; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 | 2; 0; 0 / 0 of 0 | 0; 0; 0 / 0 of 0 | 1; 0; 0 / 0 of 0 | 1; 0; 0 / 0 of 0 | 2; 0; 0 / 0 of 0 |
| Worker's nodes with a row still unflagged at the end | 2 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| **C.** Relationships listed in the reply a note: median; largest; notes with one | 2; 10; 54 | 2; 8; 54 | 2; 8; 46 | 2; 8; 48 | 2; 10; 47 | 2; 10; 46 | 2; 12; 50 | 2; 10; 49 |
| Caller: source rows changed; receipts posted; reads handed back | 19; 20; 0 | 21; 21; 0 | 16; 16; 0 | 19; 19; 0 | 17; 17; 0 | 15; 16; 0 | 18; 18; 0 | 17; 18; 0 |
| Caller calls refused: on the sources; on the graph | 8; 0 | 15; 0 | 13; 0 | 11; 0 | 10; 0 | 14; 0 | 14; 0 | 25; 0 |
| Caller tool calls; GLM calls a note for the caller | 179; 2.7 | 221; 3.1 | 194; 2.8 | 231; 3.1 | 224; 3.1 | 222; 3 | 192; 2.9 | 268; 3.4 |
| **D.** Hand-backs refused by the key check; judged right | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Worker's nodes tied to a key that is no row or a row of another class; wrong-row links from them | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| **E.** Same name: links marked; settled (moved); settled to the expected row; unsettled with the right link | - | - | - | - | - | - | - | - |
| Diep (NGUD) expected links: right / to the other Diep Nguyen (NGDT), of | 6 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 | 5 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 | 6 / 0 of 6 |

## Round four's measures, counted the same way

| | merged-1 | merged-2 | one-run-1 | one-run-2 | bare-off-1 | bare-off-2 | outline-2-nh | outline-3-nh |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| Tree; evidence rule applied | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one | discovered; one |
| Expected links made, of 82 | 65 | 64 | 64 | 65 | 58 | 59 | 67 | 64 |
| of them the name-only expectations met, of the five | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 |
| Links to a wrong row; two nodes for one row | 2; 2 | 2; 1 | 2; 0 | 2; 0 | 2; 0 | 2; 0 | 2; 0 | 1; 0 |
| Nodes made; unwanted; unlabelled | 70; 19; 32 | 68; 15; 36 | 57; 13; 25 | 55; 12; 24 | 57; 13; 24 | 57; 16; 21 | 61; 17; 25 | 65; 15; 32 |
| New nodes with a row: flagged to the right oracle / to a wrong one only / to none | 7 / 0 / 2 of 9 | 7 / 0 / 0 of 7 | 8 / 0 / 0 of 8 | 7 / 0 / 0 of 7 | 3 / 5 / 0 of 8 | 4 / 4 / 1 of 9 | 8 / 0 / 0 of 8 | 7 / 0 / 0 of 7 |
| the same, decided by class evidence | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| the same, decided by the score | 0 / 0 / 2 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 1 / 0 / 0 | 0 / 0 / 0 |
| the same, decided by the class node (one oracle, by code) | 7 / 0 / 0 | 7 / 0 / 0 | 8 / 0 / 0 | 7 / 0 / 0 | 2 / 0 / 0 | 3 / 0 / 0 | 7 / 0 / 0 | 7 / 0 / 0 |
| the same, decided by the class node's oracles and the score (several oracles) | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 1 / 5 / 0 | 1 / 4 / 1 | 0 / 0 / 0 | 0 / 0 / 0 |
| Wrong-oracle relationships on those nodes; right with a wrong one too | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 5; 0 | 4; 0 | 0; 0 | 0; 0 |
| Jev scoring calls a note the applied setting needed; made in all (the rest are for the other setting) | 2.2; 2.2 | 1.9; 1.9 | 1.1; 1.1 | 1.2; 1.2 | 1.3; 1.3 | 1.4; 1.4 | 1.5; 1.5 | 1.6; 1.6 |
| Paired: new nodes; class evidence pointing to more than one oracle; where the two settings differ | 70; 0; 0 | 68; 0; 0 | 57; 0; 0 | 55; 0; 0 | 57; 0; 0 | 57; 0; 0 | 61; 0; 0 | 65; 0; 0 |
| Paired, nodes with a row: exactly right under r3 / under one | 7 / 7 of 9 | 7 / 7 of 7 | 8 / 8 of 8 | 7 / 7 of 7 | 3 / 3 of 8 | 4 / 4 of 9 | 8 / 8 of 8 | 7 / 7 of 7 |
| Paired, nodes with a row where they differ: only r3 right / only one right / neither | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 | 0 / 0 / 0 of 0 |
| Nodes with a row under an accepted class | 0 of 56 | 0 of 54 | 24 of 55 | 24 of 54 | 0 of 51 | 0 of 52 | 20 of 54 | 0 of 54 |
| Nodes sitting at a root: all nodes; nodes with a row | 18 of 117; 0 of 56 | 14 of 115; 0 of 54 | 10 of 104; 0 of 55 | 13 of 102; 0 of 54 | 9 of 100; 0 of 51 | 13 of 100; 0 of 52 | 9 of 107; 0 of 54 | 7 of 112; 0 of 54 |
| Classes a node; nodes with more than one class | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 | 1; 0 |
| Candidate classes shown a note: median; largest | 14; 25 | 14; 25 | 13; 20 | 13; 20 | 11; 15 | 11; 15 | 15; 22 | 16; 24 |
| Candidate instances shown a note: median; largest | 76; 115 | 72; 113 | 67; 101 | 68; 100 | 64; 99 | 66; 99 | 72; 105 | 74; 111 |
| Candidate instances, median in the first / middle / last third of the notes | 61 / 76 / 98 | 59 / 72 / 97 | 58 / 67 / 86 | 58 / 67 / 86 | 55 / 63 / 85 | 54 / 63 / 86 | 60 / 72 / 93 | 58 / 73 / 98 |
| Worker input tokens a note: median; largest; mean | 14594; 32781; 14483 | 14124; 31256; 14468 | 12980; 29546; 12865 | 13020; 36933; 14019 | 12307; 20528; 12460 | 11860; 22623; 12000 | 13122; 28158; 13538 | 13494; 35871; 14448 |
| Worker input tokens, median in the first / middle / last third | 15078 / 15476 / 11969 | 14261 / 15035 / 13389 | 12899 / 13056 / 11790 | 13164 / 13858 / 11864 | 12225 / 12812 / 12307 | 11327 / 12342 / 12796 | 13473 / 13131 / 12807 | 13080 / 17164 / 12476 |
| Seconds a note, descent: mean (median) | 0.8 (0.8) | 0.8 (0.8) | 0.8 (0.8) | 0.8 (0.8) | 0.6 (0.6) | 0.6 (0.6) | 0.8 (0.8) | 0.9 (0.9) |
| Seconds a note, worker: mean (median) | 44.1 (29.3) | 44.9 (30.5) | 34.8 (21.2) | 34.1 (26.2) | 23.3 (15.1) | 31.3 (25.5) | 22.5 (15.3) | 21.9 (17.4) |
| Seconds a note, flagging: mean (median) | 0.2 (0.3) | 0.2 (0.3) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.1 (0) | 0.2 (0) | 0.2 (0.3) |
| Seconds a note, caller: mean (median) | 18.2 (10.2) | 21.1 (11.1) | 24.1 (13.5) | 19.6 (15) | 20.7 (10.8) | 24.5 (9.5) | 13.4 (7.6) | 20.1 (11.1) |
| Seconds a note, whole note: mean (median) | 63.3 (49.8) | 67 (49.3) | 59.8 (37.9) | 54.7 (43.7) | 44.7 (31.4) | 56.5 (39.1) | 36.9 (27) | 43.1 (31.2) |
| Worker calls the code refused; malformed; out of turns | 1; 0; 0 | 2; 0; 0 | 4; 0; 0 | 3; 0; 0 | 0; 0; 0 | 3; 0; 0 | 4; 0; 0 | 2; 1; 0 |
| Notes where the worker made no call | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| Caller calls refused: on the sources; on the graph | 8; 0 | 15; 0 | 13; 0 | 11; 0 | 10; 0 | 14; 0 | 14; 0 | 25; 0 |
| Receipts posted; keys set by a receipt; unattached at the end | 20; 0; 3 | 21; 0; 0 | 16; 0; 1 | 19; 0; 6 | 17; 0; 1 | 16; 0; 2 | 18; 0; 3 | 18; 0; 1 |
| Relationships between instances stated | 98 | 90 | 75 | 81 | 73 | 82 | 82 | 91 |

## Every measure of the earlier rounds, counted the same way

Hand rulings behind the labels and the "names the row" counts: 67 (57 from the lazy probe, 10 written for this probe before any run). A link itself is counted by resolved key alone.

| | merged-1 | merged-2 | one-run-1 | one-run-2 | bare-off-1 | bare-off-2 | outline-2-nh | outline-3-nh |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| Records; run finished | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes | 68; yes |
| Expected links made (by resolved key) | 65 of 82 | 64 of 82 | 64 of 82 | 65 of 82 | 58 of 82 | 59 of 82 | 67 of 82 | 64 of 82 |
| the first 22 notes | 21 of 31 | 20 of 31 | 19 of 31 | 20 of 31 | 17 of 31 | 18 of 31 | 21 of 31 | 20 of 31 |
| of them resting on a relationship a signal made, not the scoring (an addition) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| of them resting on a key that came from a write receipt | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Expected links with the right oracle relationship, the node naming the row, and no resolved key | 8 | 8 | 9 | 8 | 7 | 6 | 9 | 8 |
| Expected links whose node names the row but has no relationship to the right oracle | 0 | 0 | 0 | 0 | 7 | 7 | 0 | 0 |
| Expected links whose node names more than one row | 2 | 2 | 0 | 1 | 0 | 0 | 0 | 0 |
| Expected links missing altogether | 7 | 8 | 9 | 8 | 10 | 10 | 6 | 10 |
| Links to a wrong row | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 1 |
| Links the key forbids | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Nodes made; merged on identity; at the end | 70; 0; 117 | 68; 0; 115 | 57; 0; 104 | 55; 0; 102 | 57; 0; 100 | 57; 0; 100 | 61; 0; 107 | 65; 0; 112 |
| At the end: with a resolved key / likely only / no relationship to an oracle | 47 / 31 / 39 | 47 / 33 / 35 | 47 / 32 / 25 | 47 / 30 / 25 | 43 / 31 / 26 | 43 / 31 / 26 | 46 / 35 / 26 | 47 / 37 / 28 |
| By label: has a row / valid without one / unwanted / names more than one row / unlabelled | 7 / 11 / 19 / 1 / 32 | 6 / 10 / 15 / 1 / 36 | 8 / 11 / 13 / 0 / 25 | 7 / 11 / 12 / 1 / 24 | 8 / 11 / 13 / 1 / 24 | 9 / 11 / 16 / 0 / 21 | 8 / 11 / 17 / 0 / 25 | 7 / 11 / 15 / 0 / 32 |
| Two nodes for one row (by key or by name) | 2 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| Two nodes with one resolved key | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Resolved keys that are no row; key and name disagree; key shares no word with the name | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 |
| Deepest-class violations rejected; nodes with more than one class | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Nodes that have a row: at the class of their row (or its grown counterpart) / under a grown subclass of it / at a class above it / under another class | 52 / 1 / 0 / 3 | 51 / 2 / 0 / 1 | 54 / 0 / 0 / 1 | 54 / 0 / 0 / 0 | 26 / 0 / 15 / 10 | 27 / 0 / 15 / 10 | 53 / 0 / 0 / 1 | 49 / 0 / 0 / 5 |
| Relationships between instances stated; refused; notes that state one; distinct pairs | 98; 1; 55; 96 | 90; 1; 55; 89 | 75; 3; 48; 73 | 81; 2; 49; 78 | 73; 0; 48; 71 | 82; 2; 48; 77 | 82; 3; 52; 79 | 91; 1; 50; 89 |
| Distinct phrases; dependencies | 82; 37 | 70; 20 | 58; 14 | 66; 16 | 57; 16 | 66; 13 | 67; 22 | 73; 24 |
| Both ends have a resolved key: agrees with the source (of those, through a third table) / contradicts it / its column is empty / a third table could hold it and has no such row / the source cannot hold it | 6 (1) / 0 / 0 / 6 / 4 of 16 | 4 (0) / 0 / 0 / 6 / 4 of 14 | 5 (1) / 0 / 0 / 8 / 5 of 18 | 9 (2) / 0 / 0 / 8 / 4 of 21 | 6 (1) / 0 / 0 / 5 / 2 of 13 | 9 (1) / 0 / 1 / 6 / 1 of 17 | 7 (1) / 0 / 0 / 8 / 5 of 20 | 5 (1) / 0 / 0 / 5 / 3 of 13 |
| Relationships not judged (an end has no resolved key); with an unwanted node at an end | 82; 22 | 76; 15 | 57; 12 | 60; 10 | 60; 12 | 65; 13 | 62; 15 | 78; 16 |
| Sideways hop: instances brought in; notes with one; used by the worker; notes where one was used | 488; 29; 0; 0 | 387; 30; 0; 0 | 356; 29; 0; 0 | 412; 30; 0; 0 | 317; 29; 0; 0 | 381; 29; 0; 0 | 291; 22; 0; 0 | 292; 21; 0; 0 |
| Subclass requests; admitted / use an existing class / refused by the agent / refused by code (of those, the name was already a class) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) | 0; 0 / 0 / 0 / 0 (0) |
| Instances moved down on admission | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Classes at the start; at the end; deepest level | 27; 27; 3 | 27; 27; 3 | 21; 21; 3 | 21; 21; 3 | 15; 15; 2 | 15; 15; 2 | 22; 22; 3 | 24; 24; 4 |
| Grown classes with one instance or none; all classes with one instance or none | 0 of 0; 8 | 0 of 0; 6 | 0 of 0; 6 | 0 of 0; 6 | 0 of 0; 3 | 0 of 0; 4 | 0 of 0; 9 | 0 of 0; 6 |
| Hand classes with a grown counterpart; grown classes with no counterpart; hand classes with two or more | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 8; 0; 0 | 0 of 8; 0; 0 | 0 of 13; 0; 0 | 0 of 13; 0; 0 | 0 of 9; 0; 0 | 0 of 13; 0; 0 |
| Descent: classes reached a note (mean) | 14 | 14 | 12.4 | 12.4 | 10.1 | 10.1 | 14.5 | 15.7 |
| Keys from a read signal; from a write receipt | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Oracle scoring: new nodes; scorings skipped (node matched an existing instance) | 70; 89 | 68; 91 | 57; 82 | 55; 89 | 57; 79 | 57; 80 | 61; 88 | 65; 86 |
| New nodes decided by class evidence (no call) / by the decision model | 0 / 45 | 0 / 40 | 0 / 26 | 0 / 25 | 0 / 32 | 0 / 32 | 0 / 32 | 0 / 34 |
| Oracle relationships by maker: class evidence / the decision model / a signal (an addition) | 0 / 6 / 0 | 0 / 5 / 0 | 0 / 1 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 1 / 0 | 0 / 6 / 0 | 0 / 6 / 0 |
| New nodes with no row that got related: valid without a row / unwanted | 11 of 11 / 8 of 17 | 10 of 10 / 5 of 14 | 10 of 11 / 9 of 13 | 10 of 11 / 7 of 12 | 11 of 11 / 6 of 13 | 11 of 11 / 10 of 16 | 11 of 11 / 11 of 17 | 10 of 11 / 10 of 15 |
| Decision-model scoring calls a note | 2.2 | 1.9 | 1.1 | 1.2 | 1.3 | 1.4 | 1.5 | 1.6 |
| New nodes that have a row: the right oracle related / not related | 7 / 2 of 9 | 7 / 0 of 7 | 8 / 0 of 8 | 7 / 0 of 7 | 3 / 5 of 8 | 4 / 5 of 9 | 8 / 0 of 8 | 7 / 0 of 7 |
| of those, tied to their row by the caller afterwards: the related / the not related | 0 of 7 / 0 of 2 | 0 of 7 / 0 of 0 | 0 of 8 / 0 of 0 | 0 of 7 / 0 of 0 | 0 of 3 / 0 of 5 | 0 of 4 / 0 of 5 | 0 of 8 / 0 of 0 | 0 of 7 / 0 of 0 |
| Wrong-oracle relationships made on those nodes | 0 | 0 | 0 | 0 | 5 | 4 | 0 | 0 |
| New nodes with no row (valid or unwanted): none related / some related | 9 / 19 of 28 | 9 / 15 of 24 | 5 / 19 of 24 | 6 / 17 of 23 | 7 / 17 of 24 | 6 / 21 of 27 | 6 / 22 of 28 | 6 / 20 of 26 |
| New nodes whose label is unknown (unlabelled or ambiguous name) | 33 | 37 | 25 | 25 | 25 | 21 | 25 | 32 |
| Stored views; return exactly the row their key names when run again | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Stored views that do not: not a call as stored (of which the text filters on the key) / more rows, the keyed row among them / no row with the key / other | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 | 0 (0) / 0 / 0 / 0 |
| Stored views with no filter (whole-table reads); with a filter and still not exactly their row | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Nodes that have a row; with a stored view; of those, no stored example in the reply | 56; 0; 0 | 54; 0; 0 | 55; 0; 0 | 54; 0; 0 | 51; 0; 0 | 52; 0; 0 | 54; 0; 0 | 54; 0; 0 |
| A stored view run again by a later caller; the same view handed back again | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Classes with two or more views; whose views differ only in the key | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Write receipts posted; attached at once; attached later; unattached at the end | 20; 17; 0; 3 | 21; 21; 0; 0 | 16; 15; 0; 1 | 19; 13; 0; 6 | 17; 16; 0; 1 | 16; 14; 0; 2 | 18; 15; 0; 3 | 18; 17; 0; 1 |
| Receipts filed by the node argument / by key at once / by key later / unattached at the end | 17 / 0 / 0 / 3 | 21 / 0 / 0 / 0 | 15 / 0 / 0 / 1 | 12 / 1 / 0 / 6 | 16 / 0 / 0 / 1 | 14 / 0 / 0 / 2 | 14 / 1 / 0 / 3 | 17 / 0 / 0 / 1 |
| Receipts filed on a named node: a row of the node's own class (of those, the node is tied to that row) / a row of another class | 7 (3) / 10 | 12 (4) / 9 | 4 (2) / 11 | 3 (2) / 9 | 6 (1) / 10 | 4 (2) / 10 | 4 (1) / 10 | 1 (1) / 16 |
| A row of another class: no node stands for the row / its node is related to the named node / its node is not related | 10 / 0 / 0 | 9 / 0 / 0 | 11 / 0 / 0 | 9 / 0 / 0 | 10 / 0 / 0 | 10 / 0 / 0 | 10 / 0 / 0 | 16 / 0 / 0 |
| Reads handed back and refused because the node already had another key | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Created rows: receipts; named a node; filed by key; unattached when posted | 10; 10; 0; 0 | 9; 9; 0; 0 | 8; 8; 0; 0 | 10; 9; 0; 1 | 8; 8; 0; 0 | 8; 6; 0; 2 | 11; 8; 0; 3 | 9; 9; 0; 0 |
| Updated rows: receipts; named a node; filed by key; unattached when posted | 10; 7; 0; 3 | 12; 12; 0; 0 | 8; 7; 0; 1 | 9; 3; 1; 5 | 9; 8; 0; 1 | 8; 8; 0; 0 | 7; 6; 1; 0 | 9; 8; 0; 1 |
| Write calls naming a node, refused ones included: create / update | 14 of 14 / 8 of 12 | 19 of 19 / 13 of 14 | 17 of 17 / 8 of 10 | 16 of 17 / 5 of 11 | 14 of 14 / 9 of 11 | 13 of 16 / 9 of 11 | 12 of 17 / 8 of 11 | 17 of 17 / 12 of 14 |
| Reads that worked; read signals handed back | 84; 0 | 105; 0 | 93; 0 | 114; 0 | 117; 0 | 101; 0 | 92; 0 | 123; 0 |
| Records with a working read; of them with a read signal handed back | 33; 0 | 34; 0 | 35; 0 | 37; 0 | 35; 0 | 34; 0 | 36; 0 | 39; 0 |
| Not-found notes (an addition) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Relationships made by a signal (an addition); by a score | 0; 6 | 0; 5 | 0; 1 | 0; 0 | 0; 0 | 0; 1 | 0; 6 | 0; 6 |
| New nodes the scoring related: got a read signal / a receipt only / a not-found note / nothing (the caller never came back) | 0 / 15 / 0 / 63 of 78 | 0 / 17 / 0 / 63 of 80 | 0 / 13 / 0 / 66 of 79 | 0 / 13 / 0 / 64 of 77 | 0 / 15 / 0 / 59 of 74 | 0 / 10 / 0 / 64 of 74 | 0 / 14 / 0 / 67 of 81 | 0 / 14 / 0 / 70 of 84 |
| Source rows changed | 19 | 21 | 16 | 19 | 17 | 15 | 18 | 17 |
| matching a labelled source piece (with extra columns) | 7 (1) | 7 (1) | 7 (1) | 6 (1) | 7 (1) | 6 (2) | 7 (1) | 7 (1) |
| on a row or table the key says must not change | 2 | 3 | 2 | 2 | 1 | 2 | 0 | 1 |
| the wrong row of a labelled table | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| with no label for it | 10 | 11 | 7 | 10 | 9 | 7 | 11 | 9 |
| Labelled source pieces not written | 5 | 5 | 5 | 6 | 5 | 6 | 5 | 5 |
| Descent: records with every expected class reached | 49 of 52 | 47 of 52 | 49 of 52 | 49 of 52 | 24 of 52 | 24 of 52 | 47 of 52 | 39 of 52 |
| Decision-model calls a record (descent + oracle scoring) | 22.8 (20.6 + 2.2) | 22.6 (20.6 + 1.9) | 17.9 (16.7 + 1.1) | 17.9 (16.7 + 1.2) | 14.8 (13.4 + 1.3) | 14.8 (13.5 + 1.4) | 20.3 (18.8 + 1.5) | 22.1 (20.5 + 1.6) |
| Decision-model cost; descent wall ms; oracle scoring wall ms | $0.0299; 799; 237 | $0.0295; 787; 231 | $0.0217; 791; 177 | $0.0218; 818; 174 | $0.0175; 594; 190 | $0.0176; 610; 206 | $0.0239; 804; 225 | $0.0262; 914; 211 |
| GLM calls a record (worker + admitting agent + caller) | 6.8 (4.1 + 0 + 2.7) | 7.3 (4.2 + 0 + 3.1) | 6.9 (4.1 + 0 + 2.8) | 7.4 (4.3 + 0 + 3.1) | 7.4 (4.2 + 0 + 3.1) | 7.1 (4 + 0 + 3) | 7.2 (4.3 + 0 + 2.9) | 7.8 (4.4 + 0 + 3.4) |
| Admitting agent: calls; asked again; no usable answer; tokens in / out | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 | 0; 0; 0; 0 / 0 |
| Worker tokens in / out; caller tokens in / out | 984823 / 459164; 1052945 / 175124 | 983831 / 441194; 1231835 / 200650 | 874826 / 350198; 1058331 / 213394 | 953261 / 374663; 1227470 / 202053 | 847309 / 306251; 1231712 / 248073 | 815999 / 303898; 1220533 / 222003 | 920551 / 301658; 1137934 / 156570 | 982453 / 336934; 1377105 / 225745 |
| Worker: tool calls; refused by the graph; malformed; out of turns | 541; 1; 0; 0 | 551; 2; 0; 0 | 492; 4; 0; 0 | 539; 3; 0; 0 | 500; 0; 0; 0 | 486; 3; 0; 0 | 515; 4; 0; 0 | 547; 2; 1; 0 |
| Caller, on the sources: calls; refused; of those another oracle's table | 179; 8 (4.5%); 0 | 221; 15 (6.8%); 1 | 194; 13 (6.7%); 0 | 231; 11 (4.8%); 1 | 224; 10 (4.5%); 0 | 222; 14 (6.3%); 0 | 192; 14 (7.3%); 2 | 268; 25 (9.3%); 0 |
| Caller, on the graph: calls; refused; malformed; out of turns | 0; 0; 0; 0 | 0; 0; 0; 0 | 0; 0; 0; 1 | 0; 0; 0; 0 | 0; 0; 0; 1 | 0; 0; 0; 1 | 0; 0; 0; 1 | 0; 0; 0; 4 |
| GLM tokens in / out; cost at list price | 2037768 / 634288; $0.131 | 2215666 / 641844; $0.1387 | 1933157 / 563592; $0.1213 | 2180731 / 576716; $0.1322 | 2079021 / 554324; $0.1264 | 2036532 / 525901; $0.1225 | 2058485 / 458228; $0.1181 | 2359558 / 562679; $0.1383 |
| Seconds a record; minutes | 63.3; 71.8 | 67; 76 | 59.8; 67.8 | 54.7; 62 | 44.7; 50.7 | 56.5; 64.1 | 36.9; 41.8 | 43.1; 48.8 |
| Sections related to nothing; graph rules found broken | 2; 0 | 1; 0 | 2; 0 | 0; 0 | 2; 0 | 2; 0 | 1; 0 | 2; 0 |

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

## one-run-1

New nodes made with no search for that name before it (1):

- ux-am12: "strained back lifting a bundle" (searched for "Tomas", "injury", "light duty")

Expected links to an existing node, (a), not linked (0):

- none

Expected links to an existing node, (b), not linked (6):

- ux-z01: mssql:dbo_Work_Center:FINAL INSP (existing i24 "FINAL INSP"): not linked; searches: "3260357", "FINAL INSP"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i40 "AL-6061-BAR-2"): not linked; searches: "rack", "Brightline titanium", "Brightline", "C1", "C2", "Rack C"
- ux-ak03: mssql:dbo_Customer:EXATRON (existing i32 "EXATRON"): not linked; searches: "Exatron", "floaters", "shipped"
- ux-am02: mssql:dbo_Customer:BRIGHTLINE (existing i29 "BRIGHTLINE"): not linked; searches: "Brightline", "blanks"
- ux-am06: mssql:dbo_Vendor:STAFFMRK (existing i17 "STAFFMRK"): not linked; searches: "Andre", "Staffmark"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i13 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blade", "band saw"

Expected links to an existing node, (c), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i86 "3260455"): not linked; searches: "Brightline", "blanks"

Where the recurring names landed (12):

- "CNC 1" under Work center (has a row)
- "CNC 2" under Work center (has a row)
- "CNC 2 warm-up problem" under Problem (has a row)
- "run CNC 2 at reduced speed" under decision (unlabelled)
- "C1" under Equipment (unwanted)
- "C2" under Equipment (unwanted)
- "Exatron burr problem" under Problem (unwanted)
- "brightline price hold" under commitment (unwanted)
- "Kayla" under Person (valid without a row)
- "extending Kayla's temp assignment through January" under decision (unlabelled)
- "three saw blades" under Purchase order (unlabelled)
- "Corvane Medical" under Company (valid without a row)

Re-flagged nodes (0):

- none

Worker's nodes with a row still unflagged at the end (0):

- none

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (0):

- none

Links to a seeded node the key does not expect (16):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "Band saw blade stock" (equipment:saw-blade)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "Pin gage set" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-aa05: "SHIPPING" (work_center:shipping)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)

The right node's rank in both orders, every search that gathered it (56):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in Work center (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in Company (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in Person (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" in Person (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." (2 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "new HILL set" in Equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage set" in Equipment (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" in Work center (5 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" in Person (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in Work center (6 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC" (5 matches): plain rank 5, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" in Person (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" in Person (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in Work center (6 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" in Person (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "Brightline titanium" (2 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "Brightline" (2 matches): plain rank 2, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (8 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj02 mssql:dbo_Customer:EXATRON: search "Exatron floater" (3 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas Reyes" in Person (1 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (2 matches): plain rank 1, jev rank -
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (4 matches): plain rank 1, jev rank -
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" in Vendor (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" in Vendor (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" in Vendor (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" (1 matches): plain rank 1, jev rank -; linked
- ux-ao12 mssql:dbo_Customer:EXATRON: search "Exatron" (3 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in Person (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in Work center (5 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (2 matches): plain rank 2, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "band saw" (2 matches): plain rank 2, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (2):

- graph_relate: 3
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

Nodes with a row that are not under an accepted class (31):

- "Alexander Ruiz" is under Person; its row employee:alexr wants Employee
- "John Fraley" is under Person; its row employee:fraj wants Employee
- "Karl Moberg" is under Person; its row employee:karlm wants Employee
- "Brian Lowe" is under Person; its row employee:lowb wants Employee
- "Lucas Petit" is under Person; its row employee:lucasp wants Employee
- "Diep Nguyen" is under Person; its row employee:ngdt wants Employee
- "Diep Nguyen" is under Person; its row employee:ngud wants Employee
- "Tomas Reyes" is under Person; its row employee:reyt wants Employee
- "Marisol Vega" is under Person; its row employee:vegm wants Employee
- "CNC 1" is under Work center; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under Work center; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under Work center; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under Work center; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under Work center; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under Work center; its row work_center:deburr wants Work Center
- "FINAL INSP" is under Work center; its row work_center:final insp wants Work Center
- "INSPECT-2" is under Work center; its row work_center:inspect-2 wants Work Center
- "SAW" is under Work center; its row work_center:saw wants Work Center
- "SHIPPING" is under Work center; its row work_center:shipping wants Work Center
- "4140 bar 1.25 in" is under Raw stock; its row material:4140-bar-1.25 wants Material
- "6061 aluminum bar 2 in" is under Raw stock; its row material:al-6061-bar-2 wants Material
- "Titanium bar 1 in (Brightline)" is under Raw stock; its row material:ti-bar-1 wants Material
- "AET-BRG-HSG" is under Finished part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under Finished part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under Finished part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under Finished part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under Finished part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under Finished part; its row material:toro-shaft-7 wants Material
- "PO 4471" is under Sales order; its row sales_order:51007 wants Sales Order
- "CNC 2 warm-up problem" is under Problem; its row maintenance:1 wants Maintenance Issue
- "Brightline's PO" is under Sales order; its row sales_order:51036 wants Sales Order

Notes where the worker made no call (0):

- none

Nodes by class: agent 1, commitment 3, event 5, resource 1, decision 12, action 1, Person 14, Company 3, Customer 8, Vendor 10, Work center 10, Equipment 12, Material 0, Raw stock 3, Finished part 6, Job 5, Sales order 2, Purchase order 2, Job operation 0, Time punch 0, Problem 6.

The class tree one-run-1 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - Person: 14
    - Company: 3
        - Customer: 8
        - Vendor: 10
- commitment: 3
    - Job: 5
    - Sales order: 2
    - Purchase order: 2
- event: 5
    - decision: 12
    - action: 1
        - Job operation: 0
        - Time punch: 0
    - Problem: 6
- resource: 1
    - Work center: 10
    - Equipment: 12
    - Material: 0
        - Raw stock: 3
        - Finished part: 6

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (8):

- Organization
- Employee
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch
- Work Center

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

Relationships between instances, each with how it stands against the source (75):

- exploration: "EPP-D98-1-A" [pairs with as base of Copperhead socket] "EPP-D98-2-B" (no Job row points at both) -> the source could hold it through another table and holds no such row
- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining"; "Skanduzz" depends on "Vrothaerk Machining" -> not judged
- marker-4: "Grazzalt" [covers setups until] "Traernax Lindqvist" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-5: "Band saw blade stock" [goes back to for resharpening] "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [is a job for part] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "Exatron" [wants an earlier batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m03: "Karl Moberg" [thinks we lose money on jobs for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t06: "3260372" [is a job for] "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is a socket made for] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-v02: "John Henry Foster" [quotes service for] "compressor" -> not judged
- ux-w05: "Lucas Petit" [is on overtime Saturday to clear the backlog of] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a sales order for] "Toro"; "Toro" depends on "PO 4471" -> not judged
- ux-y02: "HILL" [invoiced at the old price] "Pin gage set" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260356" [is a job for] "Exatron" -> not judged
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z04: "new HILL set" [is in use on] "INSPECT-2" -> not judged
- ux-z04: "new HILL set" [is a set from] "HILL" -> not judged
- ux-z04: "Pin gage set" [was the old set on] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "new HILL set" [replaces] "Pin gage set" -> not judged
- ux-z05: "3260372" [moves the shipping pickups to Wednesday at] "SHIPPING" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [is a problem on] "Toyota forklift" -> not judged
- ux-aa05: "forklift near miss" [is a problem on] "Beeper" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "replacement bearing order" [is the fix for] "CNC 2 warm-up problem" -> not judged
- ux-ab02: "replacement bearing order" [runs CNC 2 at reduced speed until the arrival of] "run CNC 2 at reduced speed"; "replacement bearing order" depends on "run CNC 2 at reduced speed" -> not judged
- ux-ab05: "3260357" [is a repeat order job for] "Exatron" -> not judged
- ux-ab05: "3260357" [is for] "4140 bar 1.25 in" -> not judged
- ux-ab06: "two second-shift CNC operator openings" [covers the staffing gap at] "CNC 3" -> not judged
- ux-ac13: "Titanium bar 1 in (Brightline)" [is stored on] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Diep Nguyen" [says Tomas can run setups on his own from next Monday] "Tomas Reyes" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "6061 aluminum bar 2 in" [is stored on] "C1" -> not judged
- ux-ad15: "Titanium bar 1 in (Brightline)" [is stored on] "C2" -> not judged
- ux-af04: "Exatron burr problem" [is a problem at] "Exatron" -> not judged
- ux-af04: "no plans for layoffs" [is the answer to the worry after] "Exatron burr problem" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron" -> not judged
- ux-ag03: "3260410" [is a job for part] "EPP-D98-2-B" -> not judged
- ux-ai04: "Brightline Medical" [holds unit price under] "brightline price hold" -> not judged
- ux-ai04: "brightline price hold" [is granted if we deliver] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-aj02: "Exatron" [moved the floater due date to December 12 for] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift" -> not judged
- ux-aj10: "Tomas Reyes" [passed] "90-day review" -> not judged
- ux-ak03: "first floaters shipped" [was a shipment of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [was a shipment to] "Exatron" -> not judged
- ux-al04: "Brightline's PO" [is a purchase order from] "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [came in for] "BL-BLANK-100" -> not judged
- ux-al04: "3260455" [is the job for] "Brightline's PO" -> not judged
- ux-am06: "Andre" [is temp staff from] "Staffmark"; "Andre" depends on "Staffmark" -> not judged
- ux-am06: "ending Andre's assignment" [ends the assignment of] "Andre" -> not judged
- ux-am10: "Master Fluid" [is cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [is cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "Tomas Reyes" [strained his back in] "strained back lifting a bundle" -> not judged
- ux-am12: "Tomas Reyes" [is on light duty by] "light duty for two weeks" -> not judged
- ux-am15: "Tomas Reyes" [is on this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is at the deburr bench this week instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "raising Exatron's floater price to 15.10 from January" [sets the price of] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "raising Exatron's floater price to 15.10 from January" -> not judged
- ux-an02: "raising Exatron's floater price to 15.10 from January" [has not been told about yet] "Exatron"; "raising Exatron's floater price to 15.10 from January" depends on "Exatron" -> not judged
- ux-ao04: "extending Kayla's temp assignment through January" [is a decision about] "Kayla" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [is an order of saw blades for] "SAW" -> not judged
- ux-aq10: "layoff plan" [is a layoff plan if volume drops for] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-ar02: "Corvane Medical" [wants samples of before placing an order] "20 sample parts"; "20 sample parts" depends on "Corvane Medical" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "the permanent job" [is a job for] "Kayla"; "the permanent job" depends on "Kayla" -> not judged
- ux-av06: "owner retiring" [is a plan to sell] "the shop" -> not judged

Phrases used (58):

- is a problem on (6)
- is a job for (5)
- waits on (4)
- is stored on (3)
- covers setups on (2)
- is a job for part (2)
- is cheaper than (2)
- pairs with as base of copperhead socket (1)
- is in early talks to buy (1)
- covers setups until (1)
- goes back to for resharpening (1)
- wants an earlier batch of (1)
- is checking material for (1)
- thinks we lose money on jobs for (1)
- is a socket made for (1)
- quotes service for (1)
- is on overtime saturday to clear the backlog of (1)
- is a sales order for (1)
- invoiced at the old price (1)
- is in use on (1)
- is a set from (1)
- was the old set on (1)
- replaces (1)
- moves the shipping pickups to wednesday at (1)
- covers shipping sign-off for (1)
- is the fix for (1)
- runs cnc 2 at reduced speed until the arrival of (1)
- is a repeat order job for (1)
- is for (1)
- covers the staffing gap at (1)
- finished his first week on (1)
- says tomas can run setups on his own from next monday (1)
- is a problem at (1)
- is the answer to the worry after (1)
- holds unit price under (1)
- is granted if we deliver (1)
- moved the floater due date to december 12 for (1)
- passed (1)
- was a shipment of (1)
- was a shipment to (1)
- is a purchase order from (1)
- came in for (1)
- is the job for (1)
- is temp staff from (1)
- ends the assignment of (1)
- strained his back in (1)
- is on light duty by (1)
- is on this week (1)
- is at the deburr bench this week instead of (1)
- sets the price of (1)
- has not been told about yet (1)
- is a decision about (1)
- is running (1)
- is an order of saw blades for (1)
- is a layoff plan if volume drops for (1)
- wants samples of before placing an order (1)
- is posted next to (1)
- is a plan to sell (1)

Dependencies (14):

- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining"; "Skanduzz" depends on "Vrothaerk Machining"
- ux-note 13: "3260356" [waits on] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-w11: "PO 4471" [is a sales order for] "Toro"; "Toro" depends on "PO 4471"
- ux-z01: "3260357" [waits on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-ab02: "replacement bearing order" [runs CNC 2 at reduced speed until the arrival of] "run CNC 2 at reduced speed"; "replacement bearing order" depends on "run CNC 2 at reduced speed"
- ux-ai04: "brightline price hold" [is granted if we deliver] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-am06: "Andre" [is temp staff from] "Staffmark"; "Andre" depends on "Staffmark"
- ux-an02: "raising Exatron's floater price to 15.10 from January" [sets the price of] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "raising Exatron's floater price to 15.10 from January"
- ux-an02: "raising Exatron's floater price to 15.10 from January" [has not been told about yet] "Exatron"; "raising Exatron's floater price to 15.10 from January" depends on "Exatron"
- ux-aq10: "layoff plan" [is a layoff plan if volume drops for] "Exatron"; "layoff plan" depends on "Exatron"
- ux-ar02: "Corvane Medical" [wants samples of before placing an order] "20 sample parts"; "20 sample parts" depends on "Corvane Medical"
- ux-au04: "the permanent job" [is a job for] "Kayla"; "the permanent job" depends on "Kayla"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (5):

- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m03: "Karl Moberg" [thinks we lose money on jobs for] "Aetrium" (no column and no table joins employee and customer)
- ux-w05: "Lucas Petit" [is on overtime Saturday to clear the backlog of] "Exatron" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced at the old price] "Pin gage set" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (8):

- exploration: "EPP-D98-1-A" [pairs with as base of Copperhead socket] "EPP-D98-2-B" (no Job row points at both)
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Diep Nguyen" [says Tomas can run setups on his own from next Monday] "Tomas Reyes" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [is cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [is cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is at the deburr bench this week instead of] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (12):

- ux-v02: "John Henry Foster" [quotes service for] "compressor"
- ux-aa05: "forklift near miss" [is a problem on] "Beeper"
- ux-ac13: "Titanium bar 1 in (Brightline)" [is stored on] "C1"
- ux-ad15: "6061 aluminum bar 2 in" [is stored on] "C1"
- ux-ad15: "Titanium bar 1 in (Brightline)" [is stored on] "C2"
- ux-af04: "Exatron burr problem" [is a problem at] "Exatron"
- ux-af04: "no plans for layoffs" [is the answer to the worry after] "Exatron burr problem"
- ux-ai04: "Brightline Medical" [holds unit price under] "brightline price hold"
- ux-ai04: "brightline price hold" [is granted if we deliver] "BL-BLANK-100"; "brightline price hold" depends on "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (15):

- marker-5: created dbo_Maintenance 3, filed on "Band saw blade stock" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (Work center): the node's own row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): no node stands for that row
- ux-z04: created dbo_Maintenance 4, filed on "Pin gage set" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration" (Problem): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "forklift near miss" (Problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (Problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Work center): the node's own row
- ux-ab05: created dbo_Sales_Order 51041, filed on "3260357" (Job): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260357, filed on "EPP-D98-2-B" (Finished part): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "EPP-D98-2-B" (Finished part): no node stands for that row [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (Problem): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260357, filed on "first floaters shipped" (action): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 3, filed on "three saw blades" (Purchase order): no node stands for that row
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker broken" (Problem): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (9):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-w11: mssql:dbo_Sales_Order:51007 is named by "PO 4471" (likely trade)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (9):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ak03: mssql:dbo_Customer:EXATRON
- ux-am02: mssql:dbo_Job:3260455
- ux-am02: mssql:dbo_Customer:BRIGHTLINE
- ux-am06: mssql:dbo_Vendor:STAFFMRK
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (13):

- "year-end bonus pool" (resource): the bonus pool
- "break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "compressor" (Equipment): compressor
- "Beeper" (Equipment): the forklift's backup beeper
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "Exatron burr problem" (Problem): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Problem): the note's own event
- "time clock" (Equipment): time clock
- "holiday schedule" (event): holiday schedule
- "break room coffee maker" (Equipment): coffee maker

Unlabelled nodes (25):

- "Skanduzz" (Company, from marker-1)
- "coolant concentration" (Problem, from ux-aa03)
- "forklift near miss" (Problem, from ux-aa05)
- "replacement bearing order" (Purchase order, from ux-ab02)
- "run CNC 2 at reduced speed" (decision, from ux-ab02)
- "two second-shift CNC operator openings" (decision, from ux-ab06)
- "Thursday meeting" (event, from ux-ab11)
- "coolant dosing" (decision, from ux-ae15)
- "no plans for layoffs" (decision, from ux-af04)
- "Saturday overtime is paid at time and a half" (decision, from ux-ai06)
- "90-day review" (event, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "Payroll switches to biweekly from January" (decision, from ux-ak06)
- "ending Andre's assignment" (decision, from ux-am06)
- "strained back lifting a bundle" (event, from ux-am12)
- "light duty for two weeks" (decision, from ux-am12)
- "raising Exatron's floater price to 15.10 from January" (decision, from ux-an02)
- "extending Kayla's temp assignment through January" (decision, from ux-ao04)
- "three saw blades" (Purchase order, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "20 sample parts" (commitment, from ux-ar02)
- "coffee maker broken" (Problem, from ux-at03)
- "the permanent job" (commitment, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "the shop" (agent, from ux-av06)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Company; no relationship to an oracle)
- "Kvouskirk Metals" (Vendor; likely trade)
- "Traernax Lindqvist" (Person; likely people)
- "Grazzalt" (Person; likely people)
- "Breskund" (Vendor; likely trade)
- "Glioxiomb Instruments" (Customer; likely trade)
- "Darrin S." (Person; likely people)
- "new HILL set" (Equipment; likely production)
- "Andre" (Person; likely people)
- "Kayla" (Person; likely people)
- "Corvane Medical" (Company; likely trade)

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

- "CNC 2 warm-up problem" is an instance of Problem; its row maintenance:1 is of Maintenance Issue

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (19):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (Person): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (Person): related people by the class node (); valid without a row
- marker-5 "Breskund" (Vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (Person): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (Equipment): related production by the class node (); unwanted
- ux-v02 "compressor" (Equipment): related production by the class node (); unwanted
- ux-z04 "new HILL set" (Equipment): related production by the class node (); valid without a row
- ux-aa05 "Beeper" (Equipment): related production by the class node (); unwanted
- ux-ac13 "C1" (Equipment): related production by the class node (); unwanted
- ux-ac13 "C2" (Equipment): related production by the class node (); unwanted
- ux-af04 "Exatron burr problem" (Problem): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (Problem): related production by the class node (); unwanted
- ux-am06 "Andre" (Person): related people by the class node (); valid without a row
- ux-an15 "Kayla" (Person): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (Company): related trade by score (production 0.27, people 0.03, trade 0.78); valid without a row
- ux-as08 "time clock" (Equipment): related production by the class node (); unwanted
- ux-at03 "break room coffee maker" (Equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (16):

- marker-5: created dbo_Maintenance 3, named i38: filed on i38 "Band saw blade stock" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i25: filed on i25 "INSPECT-2" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, no node named: unattached
- ux-z01: updated dbo_Job 3260356, named i56: filed on i56 "3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i37: filed on i37 "Pin gage set" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i65: filed on i65 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i66: filed on i66 "forklift near miss" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i68: filed on i68 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i19: filed on i19 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i63: filed on i63 "3260357" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i46: filed on i46 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i46: filed on i46 "EPP-D98-2-B" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i81: filed on i81 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i83: filed on i83 "first floaters shipped" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 3, named i94: filed on i94 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i101: filed on i101 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (1):

- updated production dbo_Job 3260372 {"Certs_Required":true}

New nodes with a likely relationship the caller never came back for (66):

- "Alexander Ruiz" (Person, from undefined; has a row)
- "John Fraley" (Person, from undefined; has a row)
- "Karl Moberg" (Person, from undefined; has a row)
- "Brian Lowe" (Person, from undefined; has a row)
- "Lucas Petit" (Person, from undefined; has a row)
- "Diep Nguyen" (Person, from undefined; has a row)
- "Diep Nguyen" (Person, from undefined; has a row)
- "Tomas Reyes" (Person, from undefined; has a row)
- "Marisol Vega" (Person, from undefined; has a row)
- "Blaser" (Vendor, from undefined; has a row)
- "Hangsterfer's" (Vendor, from undefined; has a row)
- "HILL" (Vendor, from undefined; has a row)
- "Hyd-Mech" (Vendor, from undefined; has a row)
- "John Henry Foster" (Vendor, from undefined; has a row)
- "Master Fluid" (Vendor, from undefined; has a row)
- "Metal Supply Co" (Vendor, from undefined; has a row)
- "Staffmark" (Vendor, from undefined; has a row)
- "CNC 1" (Work center, from undefined; has a row)
- "CNC 3" (Work center, from undefined; has a row)
- "CNC 4" (Work center, from undefined; has a row)
- "CNC 5" (Work center, from undefined; has a row)
- "DEBURR" (Work center, from undefined; has a row)
- "FINAL INSP" (Work center, from undefined; has a row)
- "SAW" (Work center, from undefined; has a row)
- "SHIPPING" (Work center, from undefined; has a row)
- "Aetrium" (Customer, from undefined; has a row)
- "Brightline Medical" (Customer, from undefined; has a row)
- "BSE" (Customer, from undefined; has a row)
- "Cohu" (Customer, from undefined; has a row)
- "Exatron" (Customer, from undefined; has a row)
- "Montana Instruments" (Customer, from undefined; has a row)
- "Toro" (Customer, from undefined; has a row)
- "Hyster forklift" (Equipment, from undefined; has a row)
- "Toyota forklift" (Equipment, from undefined; has a row)
- "4140 bar 1.25 in" (Raw stock, from undefined; has a row)
- "6061 aluminum bar 2 in" (Raw stock, from undefined; has a row)
- "Titanium bar 1 in (Brightline)" (Raw stock, from undefined; has a row)
- "AET-BRG-HSG" (Finished part, from undefined; has a row)
- "BL-BLANK-100" (Finished part, from undefined; has a row)
- "COH-SKT-220" (Finished part, from undefined; has a row)
- "EPP-D98-1-A" (Finished part, from undefined; has a row)
- "TORO-SHAFT-7" (Finished part, from undefined; has a row)
- "Kvouskirk Metals" (Vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (Person, from marker-4; valid without a row)
- "Grazzalt" (Person, from marker-4; valid without a row)
- "Breskund" (Vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (Customer, from marker-6; valid without a row)
- "Darrin S." (Person, from ux-note 14; valid without a row)
- "break room fridge" (Equipment, from ux-t01; unwanted)
- "3260372" (Job, from ux-t06; has a row)
- "compressor" (Equipment, from ux-v02; unwanted)
- "PO 4471" (Sales order, from ux-w11; has a row)
- "new HILL set" (Equipment, from ux-z04; valid without a row)
- "Beeper" (Equipment, from ux-aa05; unwanted)
- "replacement bearing order" (Purchase order, from ux-ab02; unlabelled)
- "C1" (Equipment, from ux-ac13; unwanted)
- "C2" (Equipment, from ux-ac13; unwanted)
- "Exatron burr problem" (Problem, from ux-af04; unwanted)
- "3260410" (Job, from ux-ag03; has a row)
- "Brightline's PO" (Sales order, from ux-al04; has a row)
- "3260455" (Job, from ux-al04; has a row)
- "Andre" (Person, from ux-am06; valid without a row)
- "Kayla" (Person, from ux-an15; valid without a row)
- "Corvane Medical" (Company, from ux-aq12; valid without a row)
- "time clock" (Equipment, from ux-as08; unwanted)
- "break room coffee maker" (Equipment, from ux-at03; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4%, below the 6-8% target. Topped up and rechecked at 7%.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Toyota forklift backup alarm (beeper) not working - forklift backed up silently at the dock, near miss, nobody hurt. Beeper tagged out until replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Diagnosed: worn spindle bearing (Diep Nguyen heard grinding at low RPM), not the warm-up routine. Replacement bearing ordered from the machine builder, about 10 days out." [the label: filed, change]
- ux-aq07: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge recalibration" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (7):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the Hyd-Mech band saw blade; old blade sent back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-08","Description":"Old pin gage set retired from INSPECT-2; new HILL pin gage set in use from 2026-11-08","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing; run at reduced speed until replacement bearing arrives (~2026-11-20). See maintenance ticket."
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire.","Status":"Open"}
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (4):

- graph_relate {"a":"i39","b":"i63","dependency":"none","how":"is bought before the December 1 price increase for"} -> i39 and i63 are already related in this note
- graph_relate {"a":"i32","b":"i46","dependency":"none","how":"will take partial shipments of"} -> i32 and i46 are already related in this note
- graph_relate {"a":"i96","b":"i97","dependency":"b depends on a","how":"wants samples from us before placing an order — it is what Corvane Medical wants before ordering"} -> give \
- graph_new_instance {"classes":["decision"],"name":"holiday schedule"} -> the class decision is not among this note's candidate classes

Caller calls refused (13):

- trade_create_record {"data":{"Name":"Kvouskirk Metals","Supplies":"bar stock","Vendor":"KVOUSK"},"entity":"dbo_Vendor","node":"i51"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"Swapped the Hyd-Mech band saw blade; old blade sent back to Breskund for resharpening","Equipment":"SAW-BLADE","Status":"Closed"},"entity":"dbo_Ma -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Coolant concentration read 4%, below the 6-8% target. Topped up and rechecked at 7%.","Status":"Closed","Work_Center":"CNC 1"},"entity":"dbo_Maint -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Toyota forklift backup alarm (beeper) not working - forklift backed up silently at the dock, near miss, nobody hurt. Beeper tagged out until repla -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"entity":"dbo_Employee"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2, ordered from the machine builder, about 10 days out","Order_Date":"2026-11-10","Status":"Open"},"entity":"d -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"entity":"dbo_Sales_Order","data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"node":"i63"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C1"},"keys":{"Material":"TI-BAR-1"},"node":"i41"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_create_record {"data":{"Description":"Rack C1 (titanium)","Equipment":"C1"},"entity":"dbo_Equipment","node":"i73"} -> Permission denied for create on entity \u0027dbo_Equipment\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"Rack C2 (aluminum)","Equipment":"C2"},"entity":"dbo_Equipment","node":"i74"} -> Permission denied for create on entity \u0027dbo_Equipment\u0027. You do not have permission to perform Create operation for this entity.
- production_read_records {"entity":"dbo_Material","filter":"Part_Number eq 'EPP-D98-1-A' or Part_Number eq 'EPP-D98-2-B'"} -> Could not find a property named \u0027Part_Number\u0027 on type \u0027default_namespace.dbo_Material.dbo.Material\u0027.
- production_read_records {"entity":"dbo_Job_Operation","filter":"Job eq 3260357 or Job eq 3260410","orderby":["Job asc","Operation asc"]} -> Could not find a property named \u0027Operation\u0027 on type \u0027default_namespace.dbo_Job_Operation.dbo.Job_Operation\u0027.
- production_create_record {"data":{"Description":"Break room coffee maker quit again","Status":"Open"},"entity":"dbo_Maintenance","node":"i101"} -> Request validation failed: Invalid request body. Missing field in body: Opened.

Graph rules broken (0):

- none

## one-run-2

New nodes made with no search for that name before it (2):

- ux-ac13: "C1" (searched for "rack", "titanium bar", "Brightline")
- ux-ac13: "C2" (searched for "rack", "titanium bar", "Brightline")

Expected links to an existing node, (a), not linked (2):

- ux-m01: mssql:dbo_Customer:EXATRON (existing i32 "EXATRON"): not linked
- ux-aw10: mssql:dbo_Employee:NGUD (existing i7 "Diep"): not linked

Expected links to an existing node, (b), not linked (3):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i40 "AL-6061-BAR-2"): not linked; searches: "rack", "titanium bar", "Brightline"
- ux-am02: mssql:dbo_Customer:BRIGHTLINE (existing i29 "BRIGHTLINE"): not linked; searches: "Brightline blanks", "BL-BLANK-100", "Brightline"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i13 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blade", "band saw"

Expected links to an existing node, (c), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i86 "3260455"): not linked; searches: "Brightline blanks", "BL-BLANK-100", "Brightline"

Where the recurring names landed (10):

- "CNC 1" under Work center (has a row)
- "CNC 2" under Work center (has a row)
- "C1" under Equipment (unwanted)
- "C2" under Equipment (unwanted)
- "Exatron burr problem" under Problem (unwanted)
- "brightline price hold" under commitment (unwanted)
- "Kayla" under Person (valid without a row)
- "kayla extended" under decision (unlabelled)
- "Corvane Medical" under Customer (valid without a row)
- "Kayla accepted the permanent job" under decision (unlabelled)

Re-flagged nodes (2):

- ux-al04 "brightline price hold" (commitment): none by score; true no row
- ux-am15 "light duty for two weeks" (decision): none by score; true no row

Worker's nodes with a row still unflagged at the end (0):

- none

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (0):

- none

Links to a seeded node the key does not expect (20):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "Band saw blade stock" (equipment:saw-blade)
- marker-5: "SAW" (work_center:saw)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-z01: "Exatron" (customer:exatron)
- ux-aa05: "SHIPPING" (work_center:shipping)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq07: "Band saw blade stock" (equipment:saw-blade)

The right node's rank in both orders, every search that gathered it (66):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in Work center (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in Person (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" in Person (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" in Customer (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" in Person (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" in Company (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "Foster" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" in Person (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" in Customer (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260356: search "3260356" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge" (2 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "gage set" (2 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "HILL set" (2 matches): plain rank 2, jev rank -; linked
- ux-z04 mssql:dbo_Vendor:HILL: search "HILL set" (2 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (8 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota" (1 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" in Person (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC" (5 matches): plain rank 5, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol" in Person (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" in Person (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (9 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140 bar" in Material (3 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "second-shift CNC operator openings" (5 matches): plain rank 3, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in Work center (5 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium bar" (3 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "Brightline" (2 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "titanium bar" (3 matches): plain rank 3, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" in Company (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj02 mssql:dbo_Customer:EXATRON: search "Exatron" (2 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" in Person (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (2 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline blanks" (5 matches): plain rank 1, jev rank -
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (4 matches): plain rank 1, jev rank -
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" in Company (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" in Company (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" in Company (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas Reyes" in Person (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" in Work center (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in Person (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in Work center (5 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (2 matches): plain rank 2, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "band saw" (2 matches): plain rank 2, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in Work center (5 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (2):

- graph_relate: 2
- graph_list_instances: 1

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

Nodes with a row that are not under an accepted class (30):

- "Alexander Ruiz" is under Person; its row employee:alexr wants Employee
- "John Fraley" is under Person; its row employee:fraj wants Employee
- "Karl Moberg" is under Person; its row employee:karlm wants Employee
- "Brian Lowe" is under Person; its row employee:lowb wants Employee
- "Lucas Petit" is under Person; its row employee:lucasp wants Employee
- "Diep Nguyen" is under Person; its row employee:ngdt wants Employee
- "Diep Nguyen" is under Person; its row employee:ngud wants Employee
- "Tomas Reyes" is under Person; its row employee:reyt wants Employee
- "Marisol Vega" is under Person; its row employee:vegm wants Employee
- "CNC 1" is under Work center; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under Work center; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under Work center; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under Work center; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under Work center; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under Work center; its row work_center:deburr wants Work Center
- "FINAL INSP" is under Work center; its row work_center:final insp wants Work Center
- "INSPECT-2" is under Work center; its row work_center:inspect-2 wants Work Center
- "SAW" is under Work center; its row work_center:saw wants Work Center
- "SHIPPING" is under Work center; its row work_center:shipping wants Work Center
- "4140 bar 1.25 in" is under Raw stock; its row material:4140-bar-1.25 wants Material
- "6061 aluminum bar 2 in" is under Raw stock; its row material:al-6061-bar-2 wants Material
- "Titanium bar 1 in (Brightline)" is under Raw stock; its row material:ti-bar-1 wants Material
- "AET-BRG-HSG" is under Finished part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under Finished part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under Finished part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under Finished part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under Finished part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under Finished part; its row material:toro-shaft-7 wants Material
- "PO 4471" is under Sales order; its row sales_order:51007 wants Sales Order
- "Brightline's PO" is under Sales order; its row sales_order:51036 wants Sales Order

Notes where the worker made no call (0):

- none

Nodes by class: agent 0, commitment 4, event 7, resource 2, decision 10, action 0, Person 14, Company 2, Customer 9, Vendor 10, Work center 10, Equipment 12, Material 0, Raw stock 3, Finished part 6, Job 5, Sales order 2, Purchase order 0, Job operation 0, Time punch 0, Problem 6.

The class tree one-run-2 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - Person: 14
    - Company: 2
        - Customer: 9
        - Vendor: 10
- commitment: 4
    - Job: 5
    - Sales order: 2
    - Purchase order: 0
- event: 7
    - decision: 10
    - action: 0
        - Job operation: 0
        - Time punch: 0
    - Problem: 6
- resource: 2
    - Work center: 10
    - Equipment: 12
    - Material: 0
        - Raw stock: 3
        - Finished part: 6

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (8):

- Organization
- Employee
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch
- Work Center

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

Relationships between instances, each with how it stands against the source (81):

- exploration: "EPP-D98-1-A" [pairs with as base of Copperhead socket] "EPP-D98-2-B" (no Job row points at both) -> the source could hold it through another table and holds no such row
- marker-1: "Vrothaerk Machining" [is an early acquisition target of the owners of] "Skanduzz" -> not judged
- marker-3: "Kvouskirk Metals" [is the new supplier of] "Titanium bar 1 in (Brightline)"; "Kvouskirk Metals" depends on "Titanium bar 1 in (Brightline)" -> not judged
- marker-3: "Kvouskirk Metals" [is taking over bar stock supply from] "Metal Supply Co" -> not judged
- marker-3: "Kvouskirk Metals" [is the new supplier of] "4140 bar 1.25 in" -> not judged
- marker-3: "Kvouskirk Metals" [is the new supplier of] "6061 aluminum bar 2 in" -> not judged
- marker-4: "Traernax Lindqvist" [starts on second shift running] "CNC 3" -> not judged
- marker-4: "Traernax Lindqvist" [starts on second shift running] "CNC 5" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-5: "Band saw blade stock" [is the blade on] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- marker-5: "Band saw blade stock" [goes back to for resharpening] "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [is a job for] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [is delayed by backup at] "INSPECT-2"; "3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "Exatron" [wants the next batch of earlier] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "Lucas Petit" [reports outage at] "INSPECT-2" (through Time_Punch 3) -> agrees
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m03: "Karl Moberg" [thinks we lose money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t06: "3260372" [is a job for] "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is a socket made for] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-w05: "Lucas Petit" [is clearing the backlog for] "Exatron" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is a purchase order of] "Toro" -> not judged
- ux-w11: "PO 4471" [is to be moved ahead of] "BSE" -> not judged
- ux-y02: "HILL" [invoiced the gage pins] "gage pins" -> not judged
- ux-z01: "3260357" [is still waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z04: "new HILL set" [is in use on] "INSPECT-2" -> not judged
- ux-z04: "Pin gage set" [was the pin gauge set on] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z04: "new HILL set" [is the set supplied by] "HILL" -> not judged
- ux-z04: "new HILL set" [replaces] "Pin gage set" -> not judged
- ux-z05: "thanksgiving closure" [stops pickups at] "SHIPPING"; "SHIPPING" depends on "thanksgiving closure" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [is a problem on] "Toyota forklift" -> not judged
- ux-aa13: "October scrap rate 2.1 percent" [came in low thanks to fewer setup errors on] "CNC 2" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "worn spindle bearing" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "worn spindle bearing" [is heard by] "Diep Nguyen" -> not judged
- ux-ab05: "3260357" [is a repeat order job for] "Exatron" -> not judged
- ux-ab05: "4140 bar 1.25 in" [must be bought before] "December 1 price increase"; "4140 bar 1.25 in" depends on "December 1 price increase" -> not judged
- ux-ab06: "two second-shift CNC operator openings" [covers the gap that left idle] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings" -> not judged
- ux-ab06: "two second-shift CNC operator openings" [first hire is to be trained by] "Diep Nguyen" -> not judged
- ux-ac13: "Titanium bar 1 in (Brightline)" [is stored in] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas Reyes" [is cleared by to run setups on his own from next Monday] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "6061 aluminum bar 2 in" [is stored in] "C1" -> not judged
- ux-ad15: "Titanium bar 1 in (Brightline)" [is stored in] "C2" -> not judged
- ux-af04: "Exatron burr problem" [is a problem with parts for] "Exatron" -> not judged
- ux-af04: "no plans for layoffs" [answers rumors raised by] "Exatron burr problem" -> not judged
- ux-ag03: "3260410" [is a new order job for] "Exatron" -> not judged
- ux-ag03: "3260410" [is an order for 500 of] "EPP-D98-2-B" -> not judged
- ux-ai04: "brightline price hold" [sets the price of] "BL-BLANK-100"; "BL-BLANK-100" depends on "brightline price hold" -> not judged
- ux-ai04: "brightline price hold" [is a price hold for] "Brightline Medical" -> not judged
- ux-aj02: "floater due date December 12" [is a due date moved by] "Exatron"; "floater due date December 12" depends on "Exatron" -> not judged
- ux-aj02: "floater due date December 12" [is a due date for] "EPP-D98-2-B"; "floater due date December 12" depends on "EPP-D98-2-B" -> not judged
- ux-aj10: "Tomas Reyes" [passed] "90-day review" -> not judged
- ux-ak03: "EPP-D98-2-B" [shipped to] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-al04: "Brightline's PO" [is a purchase order of] "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is a purchase order for] "BL-BLANK-100" -> not judged
- ux-al04: "Brightline's PO" [is the order behind] "3260455"; "3260455" depends on "Brightline's PO" -> not judged
- ux-al04: "3260455" [is a job for] "BL-BLANK-100" -> not judged
- ux-am06: "Andre" [is temporary staff supplied by] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "strained his back" [is a back strain injury of] "Tomas Reyes" -> not judged
- ux-am12: "light duty for two weeks" [is the light-duty restriction imposed after] "strained his back"; "light duty for two weeks" depends on "strained his back" -> not judged
- ux-am15: "Tomas Reyes" [is on this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is on the deburr bench this week instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "light duty for two weeks" [puts Tomas on this week] "DEBURR" -> not judged
- ux-an02: "EPP-D98-2-B" [is priced for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-ao04: "kayla extended" [is the extension of the temp assignment of] "Kayla" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "Band saw blade stock" [are saw blades for] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-aq10: "layoff plan" [triggers layoffs if volume drops for] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-ar02: "20 sample parts" [is a request for samples from] "Corvane Medical"; "20 sample parts" depends on "Corvane Medical" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"; "coffee maker broken" depends on "break room coffee maker" -> not judged
- ux-au04: "Kayla accepted the permanent job" [is Kayla's acceptance of the permanent job] "Kayla" -> not judged
- ux-au13: "mats" [are the new mats at] "CNC 3" -> not judged
- ux-aw10: "no lifting over 20 pounds for two weeks" [is the lifting limit for] "Diep Nguyen" -> not judged

Phrases used (66):

- is a job for (4)
- is a problem on (4)
- is the new supplier of (3)
- is stored in (3)
- starts on second shift running (2)
- covers setups on (2)
- waits on (2)
- is a purchase order of (2)
- quoted coolant cheaper than (2)
- pairs with as base of copperhead socket (1)
- is an early acquisition target of the owners of (1)
- is taking over bar stock supply from (1)
- is the blade on (1)
- goes back to for resharpening (1)
- is delayed by backup at (1)
- wants the next batch of earlier (1)
- is checking material for (1)
- reports outage at (1)
- thinks we lose money on every bearing job for (1)
- is a socket made for (1)
- is clearing the backlog for (1)
- is to be moved ahead of (1)
- invoiced the gage pins (1)
- is still waiting on (1)
- is in use on (1)
- was the pin gauge set on (1)
- is the set supplied by (1)
- replaces (1)
- stops pickups at (1)
- came in low thanks to fewer setup errors on (1)
- covers shipping sign-off for (1)
- is heard by (1)
- is a repeat order job for (1)
- must be bought before (1)
- covers the gap that left idle (1)
- first hire is to be trained by (1)
- finished his first week on (1)
- is cleared by to run setups on his own from next monday (1)
- is a problem with parts for (1)
- answers rumors raised by (1)
- is a new order job for (1)
- is an order for 500 of (1)
- sets the price of (1)
- is a price hold for (1)
- is a due date moved by (1)
- is a due date for (1)
- passed (1)
- shipped to (1)
- is a purchase order for (1)
- is the order behind (1)
- is temporary staff supplied by (1)
- is a back strain injury of (1)
- is the light-duty restriction imposed after (1)
- is on this week (1)
- is on the deburr bench this week instead of (1)
- puts tomas on this week (1)
- is priced for (1)
- is the extension of the temp assignment of (1)
- is running (1)
- are saw blades for (1)
- triggers layoffs if volume drops for (1)
- is a request for samples from (1)
- is posted next to (1)
- is kayla's acceptance of the permanent job (1)
- are the new mats at (1)
- is the lifting limit for (1)

Dependencies (16):

- marker-3: "Kvouskirk Metals" [is the new supplier of] "Titanium bar 1 in (Brightline)"; "Kvouskirk Metals" depends on "Titanium bar 1 in (Brightline)"
- ux-note 13: "3260356" [is delayed by backup at] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-z01: "3260357" [is still waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-z05: "thanksgiving closure" [stops pickups at] "SHIPPING"; "SHIPPING" depends on "thanksgiving closure"
- ux-ab05: "4140 bar 1.25 in" [must be bought before] "December 1 price increase"; "4140 bar 1.25 in" depends on "December 1 price increase"
- ux-ab06: "two second-shift CNC operator openings" [covers the gap that left idle] "CNC 3"; "CNC 3" depends on "two second-shift CNC operator openings"
- ux-ai04: "brightline price hold" [sets the price of] "BL-BLANK-100"; "BL-BLANK-100" depends on "brightline price hold"
- ux-aj02: "floater due date December 12" [is a due date moved by] "Exatron"; "floater due date December 12" depends on "Exatron"
- ux-aj02: "floater due date December 12" [is a due date for] "EPP-D98-2-B"; "floater due date December 12" depends on "EPP-D98-2-B"
- ux-al04: "Brightline's PO" [is the order behind] "3260455"; "3260455" depends on "Brightline's PO"
- ux-am12: "light duty for two weeks" [is the light-duty restriction imposed after] "strained his back"; "light duty for two weeks" depends on "strained his back"
- ux-aq10: "layoff plan" [triggers layoffs if volume drops for] "Exatron"; "layoff plan" depends on "Exatron"
- ux-ar02: "20 sample parts" [is a request for samples from] "Corvane Medical"; "20 sample parts" depends on "Corvane Medical"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"; "coffee maker broken" depends on "break room coffee maker"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (4):

- ux-m01: "EPP-D98-2-B" [waits on] "INSPECT-2"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "EPP-D98-1-A" [waits on] "INSPECT-2"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m03: "Karl Moberg" [thinks we lose money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)
- ux-w05: "Lucas Petit" [is clearing the backlog for] "Exatron" (no column and no table joins employee and customer)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (8):

- exploration: "EPP-D98-1-A" [pairs with as base of Copperhead socket] "EPP-D98-2-B" (no Job row points at both)
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [is cleared by to run setups on his own from next Monday] "Diep Nguyen" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted coolant cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is on this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is on the deburr bench this week instead of] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (10):

- ux-z05: "thanksgiving closure" [stops pickups at] "SHIPPING"; "SHIPPING" depends on "thanksgiving closure"
- ux-ac13: "Titanium bar 1 in (Brightline)" [is stored in] "C1"
- ux-ad15: "6061 aluminum bar 2 in" [is stored in] "C1"
- ux-ad15: "Titanium bar 1 in (Brightline)" [is stored in] "C2"
- ux-af04: "Exatron burr problem" [is a problem with parts for] "Exatron"
- ux-af04: "no plans for layoffs" [answers rumors raised by] "Exatron burr problem"
- ux-ai04: "brightline price hold" [sets the price of] "BL-BLANK-100"; "BL-BLANK-100" depends on "brightline price hold"
- ux-ai04: "brightline price hold" [is a price hold for] "Brightline Medical"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"; "coffee maker broken" depends on "break room coffee maker"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (12):

- marker-5: created dbo_Maintenance 3, filed on "SAW" (Work center): no node stands for that row [ANOTHER CLASS]
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): no node stands for that row
- ux-z04: created dbo_Maintenance 4, filed on "new HILL set" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration" (Problem): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "forklift near miss" (Problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Work center): the node's own row
- ux-ab02: created dbo_Maintenance 7, filed on "worn spindle bearing" (Problem): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 51041, filed on "3260357" (Job): no node stands for that row [ANOTHER CLASS]
- ux-ab06: updated dbo_Work_Center CNC 3, filed on "CNC 3" (Work center): the node's own row
- ux-aj09: created dbo_Maintenance 8, filed on "forklift tire leak" (Problem): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "Band saw blade stock" (Equipment): no node stands for that row [ANOTHER CLASS]
- ux-at03: created dbo_Maintenance 9, filed on "coffee maker broken" (Problem): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (8):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-w11: mssql:dbo_Sales_Order:51007 is named by "PO 4471" (likely trade)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (1):

- ux-y02: mssql:dbo_Purchase_Order:1 may be meant by "gage pins", which names 2 rows

Expected links missing altogether (8):

- ux-m01: mssql:dbo_Customer:EXATRON
- ux-w11: mssql:dbo_Job:4471
- ux-ab02: mssql:dbo_Maintenance:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-am02: mssql:dbo_Customer:BRIGHTLINE
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-aw10: mssql:dbo_Employee:NGUD

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (12):

- "year-end bonus pool" (resource): the bonus pool
- "break room fridge" (Equipment): break room fridge
- "holiday party" (event): holiday party
- "thanksgiving closure" (event): the note's own event
- "C1" (Equipment): rack C1
- "C2" (Equipment): rack C2
- "Exatron burr problem" (Problem): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Problem): the note's own event
- "holiday schedule" (event): holiday schedule
- "time clock" (Equipment): time clock
- "break room coffee maker" (Equipment): coffee maker

Unlabelled nodes (24):

- "Skanduzz" (Company, from marker-1)
- "coolant concentration" (Problem, from ux-aa03)
- "forklift near miss" (Problem, from ux-aa05)
- "the thing from Tuesday" (event, from ux-aa11)
- "October scrap rate 2.1 percent" (resource, from ux-aa13)
- "worn spindle bearing" (Problem, from ux-ab02)
- "December 1 price increase" (event, from ux-ab05)
- "two second-shift CNC operator openings" (commitment, from ux-ab06)
- "coolant dosing" (decision, from ux-ae15)
- "no plans for layoffs" (decision, from ux-af04)
- "overtime pay rate" (decision, from ux-ai06)
- "floater due date December 12" (commitment, from ux-aj02)
- "90-day review" (event, from ux-aj10)
- "payroll biweekly" (decision, from ux-ak06)
- "strained his back" (event, from ux-am12)
- "light duty for two weeks" (decision, from ux-am12)
- "kayla extended" (decision, from ux-ao04)
- "layoff plan" (decision, from ux-aq10)
- "20 sample parts" (commitment, from ux-ar02)
- "coffee maker broken" (Problem, from ux-at03)
- "Kayla accepted the permanent job" (decision, from ux-au04)
- "mats" (Equipment, from ux-au13)
- "owner retiring" (decision, from ux-av06)
- "no lifting over 20 pounds for two weeks" (decision, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Company; no relationship to an oracle)
- "Kvouskirk Metals" (Vendor; likely trade)
- "Traernax Lindqvist" (Person; likely people)
- "Grazzalt" (Person; likely people)
- "Breskund" (Vendor; likely trade)
- "Glioxiomb Instruments" (Customer; likely trade)
- "Darrin S." (Person; likely people)
- "new HILL set" (Equipment; likely production)
- "Andre" (Person; likely people)
- "Kayla" (Person; likely people)
- "Corvane Medical" (Customer; likely trade)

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

Oracle scoring: nodes with no row that were related to an oracle (17):

- marker-3 "Kvouskirk Metals" (Vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (Person): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (Person): related people by the class node (); valid without a row
- marker-5 "Breskund" (Vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (Person): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (Equipment): related production by the class node (); unwanted
- ux-z04 "new HILL set" (Equipment): related production by the class node (); valid without a row
- ux-ac13 "C1" (Equipment): related production by the class node (); unwanted
- ux-ac13 "C2" (Equipment): related production by the class node (); unwanted
- ux-af04 "Exatron burr problem" (Problem): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (Problem): related production by the class node (); unwanted
- ux-am06 "Andre" (Person): related people by the class node (); valid without a row
- ux-an15 "Kayla" (Person): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by the class node (); valid without a row
- ux-as08 "time clock" (Equipment): related production by the class node (); unwanted
- ux-at03 "break room coffee maker" (Equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (19):

- marker-5: created dbo_Maintenance 3, named i26: filed on i26 "SAW" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, no node named: filed by key on i25 "INSPECT-2"
- ux-t06: updated dbo_Job 3260372, no node named: unattached
- ux-z01: updated dbo_Job 3260356, named i56: filed on i56 "3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i64: filed on i64 "new HILL set" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i66: filed on i66 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i67: filed on i67 "forklift near miss" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i19: filed on i19 "CNC 2" (the row the node is tied to)
- ux-ab02: created dbo_Maintenance 7, named i70: filed on i70 "worn spindle bearing" (not a row the node is tied to)
- ux-ab02: created dbo_Purchase_Order 3, no node named: unattached
- ux-ab05: created dbo_Sales_Order 51041, named i63: filed on i63 "3260357" (not a row the node is tied to)
- ux-ab06: updated dbo_Work_Center CNC 3, named i20: filed on i20 "CNC 3" (the row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, no node named: unattached
- ux-aj02: updated dbo_Job 3260410, no node named: unattached
- ux-aj09: created dbo_Maintenance 8, named i82: filed on i82 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, no node named: unattached
- ux-ak03: updated dbo_Sales_Order 51012, no node named: unattached
- ux-aq07: created dbo_Purchase_Order 4, named i38: filed on i38 "Band saw blade stock" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 9, named i97: filed on i97 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (6):

- updated production dbo_Job 3260372 {"Certs_Required":true}
- created trade dbo_Purchase_Order 3 {"Amount":null,"Description":"Spindle bearing replacement for CNC 2","Order_Date":"2026-11-10","Status":"Open","Vendor":
- updated production dbo_Job 3260357 {"Promised_Date":"2026-12-12"}
- updated production dbo_Job 3260410 {"Promised_Date":"2026-12-12"}
- updated production dbo_Job 3260357 {"Shipped_Quantity":250,"Status":"Active"}
- updated trade dbo_Sales_Order 51012 {"Status":"Shipped"}

New nodes with a likely relationship the caller never came back for (64):

- "Alexander Ruiz" (Person, from undefined; has a row)
- "John Fraley" (Person, from undefined; has a row)
- "Karl Moberg" (Person, from undefined; has a row)
- "Brian Lowe" (Person, from undefined; has a row)
- "Lucas Petit" (Person, from undefined; has a row)
- "Diep Nguyen" (Person, from undefined; has a row)
- "Diep Nguyen" (Person, from undefined; has a row)
- "Tomas Reyes" (Person, from undefined; has a row)
- "Marisol Vega" (Person, from undefined; has a row)
- "Blaser" (Vendor, from undefined; has a row)
- "Hangsterfer's" (Vendor, from undefined; has a row)
- "HILL" (Vendor, from undefined; has a row)
- "Hyd-Mech" (Vendor, from undefined; has a row)
- "John Henry Foster" (Vendor, from undefined; has a row)
- "Master Fluid" (Vendor, from undefined; has a row)
- "Metal Supply Co" (Vendor, from undefined; has a row)
- "Staffmark" (Vendor, from undefined; has a row)
- "CNC 1" (Work center, from undefined; has a row)
- "CNC 4" (Work center, from undefined; has a row)
- "CNC 5" (Work center, from undefined; has a row)
- "DEBURR" (Work center, from undefined; has a row)
- "FINAL INSP" (Work center, from undefined; has a row)
- "SHIPPING" (Work center, from undefined; has a row)
- "Aetrium" (Customer, from undefined; has a row)
- "Brightline Medical" (Customer, from undefined; has a row)
- "BSE" (Customer, from undefined; has a row)
- "Cohu" (Customer, from undefined; has a row)
- "Exatron" (Customer, from undefined; has a row)
- "Montana Instruments" (Customer, from undefined; has a row)
- "Toro" (Customer, from undefined; has a row)
- "Hyster forklift" (Equipment, from undefined; has a row)
- "Toyota forklift" (Equipment, from undefined; has a row)
- "Pin gage set" (Equipment, from undefined; has a row)
- "4140 bar 1.25 in" (Raw stock, from undefined; has a row)
- "6061 aluminum bar 2 in" (Raw stock, from undefined; has a row)
- "Titanium bar 1 in (Brightline)" (Raw stock, from undefined; has a row)
- "AET-BRG-HSG" (Finished part, from undefined; has a row)
- "BL-BLANK-100" (Finished part, from undefined; has a row)
- "COH-SKT-220" (Finished part, from undefined; has a row)
- "EPP-D98-1-A" (Finished part, from undefined; has a row)
- "EPP-D98-2-B" (Finished part, from undefined; has a row)
- "TORO-SHAFT-7" (Finished part, from undefined; has a row)
- "Kvouskirk Metals" (Vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (Person, from marker-4; valid without a row)
- "Grazzalt" (Person, from marker-4; valid without a row)
- "Breskund" (Vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (Customer, from marker-6; valid without a row)
- "Darrin S." (Person, from ux-note 14; valid without a row)
- "break room fridge" (Equipment, from ux-t01; unwanted)
- "3260372" (Job, from ux-t06; has a row)
- "PO 4471" (Sales order, from ux-w11; has a row)
- "gage pins" (Equipment, from ux-y02; names more than one row)
- "C1" (Equipment, from ux-ac13; unwanted)
- "C2" (Equipment, from ux-ac13; unwanted)
- "Exatron burr problem" (Problem, from ux-af04; unwanted)
- "3260410" (Job, from ux-ag03; has a row)
- "Brightline's PO" (Sales order, from ux-al04; has a row)
- "3260455" (Job, from ux-al04; has a row)
- "Andre" (Person, from ux-am06; valid without a row)
- "Kayla" (Person, from ux-an15; valid without a row)
- "Corvane Medical" (Customer, from ux-aq12; valid without a row)
- "time clock" (Equipment, from ux-as08; unwanted)
- "break room coffee maker" (Equipment, from ux-at03; unwanted)
- "mats" (Equipment, from ux-au13; unlabelled)

Rows changed that match a labelled source piece (6):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4%, below the 6-8% target. Topped up and rechecked at 7%.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup beeper did not sound when forklift reversed (near miss at the dock, nobody hurt). Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech saw (SAW-BLADE band saw blade stock)","Order_Date":"2026-11-23","Status":"Ordered","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (1):

- ux-ab02: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":"CNC 2","Opened":"2026-11-10","Description":"Diagnosis of warm-up problem: worn spindle bearing, heard grinding at low RPM; run at reduced speed until replacement bearing arrives","Status":"Open"}

Rows changed with no label (10):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":"SAW","Opened":"2026-11-01","Description":"Swapped Hyd-Mech band saw blade; old blade going back to Breskund for resharpening","Status":"Closed"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":"INSPECT-2","Opened":"2026-11-08","Description":"Old pin gauge set GAGE-PIN-OLD on INSPECT-2 retired; new HILL pin gage set in use from 2026-11-08.","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status "Up" -> "Down", Status_Note null -> "Run at reduced speed until spindle bearing replacement arrives (~10 days)"
- ux-ab02: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"UNKNOWN","Description":"Spindle bearing replacement for CNC 2","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab06: updated Work_Center CNC 3: Status "Up" -> "Down", Status_Note null -> "Idle: no second-shift CNC operator; two second-shift openings posted"
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-17","Description":"Forklift has a slow leak in the front left tire","Status":"Open"}
- ux-ak03: updated Sales_Order 51012: Status "Open" -> "Shipped"
- ux-at03: created Maintenance 9: {"Maintenance":9,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again","Status":"Open"}

Labelled source pieces not written (6):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ab02: Maintenance 1 (Description) [the label: filed, accepts held]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (3):

- graph_relate {"a":"i70","b":"i19","how":"slows","dependency":"a depends on b"} -> i70 and i19 are already related in this note
- graph_relate {"a":"i8","b":"i20","how":"is to run setups on his own from next Monday on","dependency":"none"} -> i8 and i20 are already related in this note
- graph_list_instances {"class":"Equipment","page":2} -> there is 1 page for Equipment

Caller calls refused (11):

- production_read_records {"entity":"dbo_Material","select":"Material,Description,Vendor,Supplier,DefaultVendor"} -> Invalid field to be returned requested: Vendor
- trade_create_record {"data":{"Customer":"GLIOXIOMB","Name":"Glioxiomb Instruments","Status":"Credit Hold"},"entity":"dbo_Customer","node":"i55"} -> Permission denied for create on entity \u0027dbo_Customer\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"Old pin gauge set GAGE-PIN-OLD on INSPECT-2 retired; new HILL pin gage set in use from 2026-11-08.","Equipment":"GAGE-PIN-OLD","Status":"Closed"," -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Coolant concentration read 4%, below the 6-8% target. Topped up and rechecked at 7%.","Status":"Closed","Work_Center":"CNC 1"},"entity":"dbo_Maint -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Backup beeper inoperative - forklift backed up with no alarm (near miss at dock, no one hurt). Beeper tagged out until  -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5},"node":"i7"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"entity":"dbo_Sales_Order","node":"i63","data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"}} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"C1"},"keys":{"Material":"TI-BAR-1"},"node":"i41"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_create_record {"data":{"Description":"Storage rack C1 - titanium","Equipment":"C1"},"entity":"dbo_Equipment","node":"i73"} -> Permission denied for create on entity \u0027dbo_Equipment\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"Storage rack C2 - aluminum","Equipment":"C2"},"entity":"dbo_Equipment","node":"i74"} -> Permission denied for create on entity \u0027dbo_Equipment\u0027. You do not have permission to perform Create operation for this entity.
- people_read_records {"entity":"dbo_Customer","filter":"Customer eq 'EXATRON'"} -> Entity 'dbo_Customer' is not defined in the data source people.

Graph rules broken (0):

- none

## bare-off-1

New nodes made with no search for that name before it (0):

- none

Expected links to an existing node, (a), not linked (1):

- ux-ag03: mssql:dbo_Customer:EXATRON (existing i33 "EXATRON"): not linked

Expected links to an existing node, (b), not linked (6):

- ux-z04: mssql:dbo_Equipment:GAGE-PIN-OLD (existing i15 "pin gauge set"): not linked; searches: "HILL", "pin gage set"
- ux-ac13: mssql:dbo_Material:TI-BAR-1 (existing i12 "Brightline titanium bar"): not linked; searches: "Rack C", "rack", "titanium", "Brightline", "C1", "C2"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i11 "AL-6061-BAR-2"): not linked; searches: "Rack C", "rack", "titanium", "Brightline", "C1", "C2"
- ux-am02: mssql:dbo_Customer:BRIGHTLINE (existing i30 "BRIGHTLINE"): not linked; searches: "Brightline blanks", "BL-BLANK-100"
- ux-am06: mssql:dbo_Vendor:STAFFMRK (existing i43 "STAFFMRK"): not linked; searches: "Andre", "Staffmark", "Andre", "let go assignment"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i39 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blade"

Expected links to an existing node, (c), not linked (1):

- ux-am02: mssql:dbo_Job:3260455 (existing i83 "3260455"): not linked; searches: "Brightline blanks", "BL-BLANK-100"

Where the recurring names landed (13):

- "Vertical machining center" under machine (has a row)
- "Vertical machining center" under machine (has a row)
- "CNC 2 warm-up problem" under problem (has a row)
- "run CNC 2 at reduced speed" under decision (unlabelled)
- "C1" under machine (unwanted)
- "C2" under machine (unwanted)
- "Brightline price hold" under commitment (unwanted)
- "tomas injury" under event (unwanted)
- "Kayla" under person (valid without a row)
- "Kayla's temp assignment" under commitment (unlabelled)
- "three saw blades" under vendor order (unlabelled)
- "Corvane Medical" under company (valid without a row)
- "Kayla accepted the permanent job" under decision (unlabelled)

Re-flagged nodes (0):

- none

Worker's nodes with a row still unflagged at the end (0):

- none

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (0):

- none

Links to a seeded node the key does not expect (15):

- marker-4: "Horizontal machining center" (work_center:cnc 3)
- marker-4: "Turning center with bar feeder" (work_center:cnc 5)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-m01: "Pin gage set" (equipment:gage-pin-old)
- ux-t07: "COH-SKT-220" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "Pin gage set" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "Hyd-Mech band saw" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)

The right node's rank in both orders, every search that gathered it (52):

- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in company (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in person (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (4 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" in person (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" in company (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260356: search "3260356" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage set" (1 matches): plain rank 1, jev rank -
- ux-z04 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" in machine (5 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" in machine (2 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in machine (6 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC" in machine (5 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140 bar" (4 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in machine (5 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" in company (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline blanks" (4 matches): plain rank 1, jev rank -
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" in company (1 matches): plain rank 1, jev rank -
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" in company (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" in company (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" in company (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas Reyes" in person (1 matches): plain rank 1, jev rank -; linked
- ux-ao12 mssql:dbo_Customer:EXATRON: search "Exatron" (4 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" (7 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" (2 matches): plain rank 2, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (3 matches): plain rank 3, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in machine (5 matches): plain rank 1, jev rank -; linked
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (0):

- none

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (5):

- ux-note 13 "3260356" (customer order): flagged trade by class node, score; true production; scores production 0.2, people 0, trade 0.69; evidence production 0, people 0, trade 0
- ux-t06 "3260372" (customer order): flagged trade by class node, score; true production; scores production 0.2, people 0, trade 0.82; evidence production 0, people 0, trade 0
- ux-z01 "3260357" (customer order): flagged trade by class node, score; true production; scores production 0.21, people 0, trade 0.73; evidence production 0, people 0, trade 0
- ux-ag03 "3260410" (customer order): flagged trade by class node, score; true production; scores production 0.42, people 0, trade 0.97; evidence production 0, people 0, trade 0
- ux-al04 "3260455" (customer order): flagged trade by class node, score; true production; scores production 0.13, people 0, trade 0.62; evidence production 0, people 0, trade 0

New nodes with a row flagged to no oracle (0):

- none

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (51):

- "Alexander Ruiz" is under person; its row employee:alexr wants Employee
- "John Fraley" is under person; its row employee:fraj wants Employee
- "Karl Moberg" is under person; its row employee:karlm wants Employee
- "Brian Lowe" is under person; its row employee:lowb wants Employee
- "Lucas Petit" is under person; its row employee:lucasp wants Employee
- "Diep Nguyen" is under person; its row employee:ngdt wants Employee
- "Diep Nguyen" is under person; its row employee:ngud wants Employee
- "Tomas Reyes" is under person; its row employee:reyt wants Employee
- "Marisol Vega" is under person; its row employee:vegm wants Employee
- "4140-BAR-1.25" is under material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under material; its row material:ti-bar-1 wants Material
- "Hyster forklift" is under machine; its row equipment:fl-hyster wants Equipment
- "Toyota forklift" is under machine; its row equipment:fl-toyota wants Equipment
- "Pin gage set" is under machine; its row equipment:gage-pin-old wants Equipment
- "Band saw blade stock" is under machine; its row equipment:saw-blade wants Equipment
- "Vertical machining center" is under machine; its row work_center:cnc 1 wants Work Center
- "Vertical machining center" is under machine; its row work_center:cnc 2 wants Work Center
- "Horizontal machining center" is under machine; its row work_center:cnc 3 wants Work Center
- "Turning center" is under machine; its row work_center:cnc 4 wants Work Center
- "Turning center with bar feeder" is under machine; its row work_center:cnc 5 wants Work Center
- "Hyd-Mech band saw" is under machine; its row work_center:saw wants Work Center
- "AET-BRG-HSG" is under part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under part; its row material:toro-shaft-7 wants Material
- "Aetrium" is under company; its row customer:aetrium wants Customer
- "Brightline Medical" is under company; its row customer:brightline wants Customer
- "BSE" is under company; its row customer:bse wants Customer
- "Cohu" is under company; its row customer:cohu-ca wants Customer
- "Exatron" is under company; its row customer:exatron wants Customer
- "Montana Instruments" is under company; its row customer:montana wants Customer
- "Toro" is under company; its row customer:toro wants Customer
- "Blaser" is under company; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under company; its row vendor:hangster wants Vendor
- "HILL" is under company; its row vendor:hill wants Vendor
- "Hyd-Mech" is under company; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under company; its row vendor:johnh wants Vendor
- "Master Fluid" is under company; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under company; its row vendor:metalsup wants Vendor
- "Staffmark" is under company; its row vendor:staffmrk wants Vendor
- "3260356" is under customer order; its row job:3260356 wants Job
- "3260372" is under customer order; its row job:3260372 wants Job
- "PO 4471" is under customer order; its row sales_order:51007 wants Sales Order
- "3260357" is under customer order; its row job:3260357 wants Job
- "CNC 2 warm-up problem" is under problem; its row maintenance:1 wants Maintenance Issue
- "3260410" is under customer order; its row job:3260410 wants Job
- "3260455" is under customer order; its row job:3260455 wants Job
- "deburr bench" is under machine; its row work_center:deburr wants Work Center

Notes where the worker made no call (1):

- ux-ab11

Nodes by class: agent 0, commitment 2, event 7, resource 0, decision 12, action 5, person 14, company 20, machine 18, material 3, part 6, customer order 6, vendor order 2, work done 0, problem 5.

The class tree bare-off-1 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - person: 14
    - company: 20
- commitment: 2
    - customer order: 6
    - vendor order: 2
- event: 7
    - decision: 12
    - action: 5
    - work done: 0
    - problem: 5
- resource: 0
    - machine: 18
    - material: 3
    - part: 6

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

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (73):

- exploration: "Band saw blade stock" [belongs to work center] "Hyd-Mech band saw" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- marker-1: "Skanduzz acquisition talks" [is an acquisition of] "Vrothaerk Machining" -> not judged
- marker-4: "Grazzalt" [covers setups until] "Traernax Lindqvist"; "Traernax Lindqvist" depends on "Grazzalt" -> not judged
- marker-5: "Saw blade swap" [was a blade swap on] "Hyd-Mech band saw" -> not judged
- marker-5: "Band saw blade stock" [goes back to] "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [is a job for] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [waits on] "Inspection"; "3260356" depends on "Inspection" -> not judged
- ux-note 14: "Exatron" [wants the next batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "EPP-D98-1-A" [is a part for] "Exatron" (Material.Customer of EPP-D98-1-A is EXATRON) -> agrees
- ux-m01: "EPP-D98-2-B" [is a part for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m01: "Inspection" [is down until recalibration of] "Pin gage set"; "Inspection" depends on "Pin gage set" -> not judged
- ux-m01: "EPP-D98-1-A" [waits on] "Inspection"; "EPP-D98-1-A" depends on "Inspection" -> not judged
- ux-m01: "EPP-D98-2-B" [waits on] "Inspection"; "EPP-D98-2-B" depends on "Inspection" -> not judged
- ux-m03: "Karl Moberg" [thinks the shop loses money on bearing jobs quoted for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t06: "3260372" [is a job for] "BSE"; "3260372" depends on "BSE" -> not judged
- ux-t07: "COH-SKT-220" [is a part for] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-w05: "Lucas overtime Saturday" [is overtime by] "Lucas Petit" -> not judged
- ux-w05: "Lucas overtime Saturday" [clears the backlog of] "Exatron" -> not judged
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro" -> not judged
- ux-w11: "PO 4471" [is rushed ahead of] "BSE" -> not judged
- ux-y02: "HILL" [invoiced] "Pin gage set" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is a job for] "Exatron"; "3260357" depends on "Exatron" -> not judged
- ux-z01: "3260357" [waits on FINAL INSP at] "Inspection"; "3260357" depends on "Inspection" -> not judged
- ux-z04: "Pin gage set" [is retired in favor of] "new HILL set" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "Vertical machining center" -> not judged
- ux-aa05: "forklift near miss" [is a problem on] "Toyota forklift" -> not judged
- ux-aa07: "diep pay rate" [sets the starting pay rate of] "Diep Nguyen" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "Vertical machining center" -> not judged
- ux-ab02: "Diep Nguyen" [noticed] "CNC 2 warm-up problem" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [waits on] "Replacement bearing order"; "CNC 2 warm-up problem" depends on "Replacement bearing order" -> not judged
- ux-ab02: "run CNC 2 at reduced speed" [restricts the running of] "Vertical machining center" -> not judged
- ux-ab02: "run CNC 2 at reduced speed" [stays in effect until delivery of] "Replacement bearing order"; "run CNC 2 at reduced speed" depends on "Replacement bearing order" -> not judged
- ux-ab05: "3260357" [is a repeat order placed by] "Exatron" -> not judged
- ux-ab05: "3260357" [needs material] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25" -> not judged
- ux-ac13: "TI-BAR-1" [is stored in] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "Horizontal machining center" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas Reyes can run setups on his own" [is a decision by] "Diep Nguyen" -> not judged
- ux-ad03: "Tomas Reyes can run setups on his own" [lets Tomas Reyes run setups on his own] "Tomas Reyes" -> not judged
- ux-ad03: "Tomas Reyes first week" [is the first week of] "Tomas Reyes" -> not judged
- ux-ad15: "C1" [holds] "AL-6061-BAR-2" -> not judged
- ux-ad15: "C2" [holds] "TI-BAR-1" -> not judged
- ux-ae15: "coolant dosing" [doses] "coolant concentration" -> not judged
- ux-af04: "layoff rumor" [asks about after the burr problem with] "Exatron" -> not judged
- ux-ag03: "3260410" [is an order from] "Exatron"; "3260410" depends on "Exatron" -> not judged
- ux-ai04: "Brightline price hold" [is a price hold agreed by] "Brightline Medical" -> not judged
- ux-ai04: "Brightline price hold" [holds the unit price of] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-ai06: "overtime pay rate" [sets the pay rate for] "Lucas overtime Saturday" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "Hyster forklift" -> not judged
- ux-aj10: "tomas review passed" [is the review passed by] "Tomas Reyes" -> not judged
- ux-ak03: "first floaters shipped" [is the shipment of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [is a shipment to] "Exatron" -> not judged
- ux-al04: "3260455" [is an order from] "Brightline Medical"; "3260455" depends on "Brightline Medical" -> not judged
- ux-al04: "3260455" [is an order for] "BL-BLANK-100"; "3260455" depends on "BL-BLANK-100" -> not judged
- ux-am06: "Andre" [works through as a temp] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is the injury of] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is off this week, working the deburr bench instead of] "Hyd-Mech band saw" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "Exatron floater price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "Exatron floater price increase" [is a price rise not yet told to] "Exatron" -> not judged
- ux-an15: "Kayla" [wants to get her certification on] "Toyota forklift" -> not judged
- ux-ao04: "Kayla's temp assignment" [is the temp assignment of] "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute with] "Exatron" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "Turning center with bar feeder" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [orders saw blades for] "Hyd-Mech band saw" -> not judged
- ux-aq10: "layoff plan" [follows a volume drop at] "Exatron" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "Kayla accepted the permanent job" [is the permanent-job acceptance by] "Kayla" -> not judged
- ux-aw10: "Diep's doctor note" [is a doctor note about] "Diep Nguyen" -> not judged

Phrases used (57):

- is a problem on (5)
- is a job for (4)
- waits on (4)
- is a part for (3)
- is an order for (2)
- holds (2)
- is an order from (2)
- is quoted cheaper than (2)
- belongs to work center (1)
- is an acquisition of (1)
- covers setups until (1)
- was a blade swap on (1)
- goes back to (1)
- wants the next batch of (1)
- is checking material for (1)
- is down until recalibration of (1)
- thinks the shop loses money on bearing jobs quoted for (1)
- is overtime by (1)
- clears the backlog of (1)
- is rushed ahead of (1)
- invoiced (1)
- waits on final insp at (1)
- is retired in favor of (1)
- sets the starting pay rate of (1)
- covers shipping sign-off for (1)
- noticed (1)
- restricts the running of (1)
- stays in effect until delivery of (1)
- is a repeat order placed by (1)
- needs material (1)
- is stored in (1)
- finished his first week on (1)
- is a decision by (1)
- lets tomas reyes run setups on his own (1)
- is the first week of (1)
- doses (1)
- asks about after the burr problem with (1)
- is a price hold agreed by (1)
- holds the unit price of (1)
- sets the pay rate for (1)
- is the review passed by (1)
- is the shipment of (1)
- is a shipment to (1)
- works through as a temp (1)
- is the injury of (1)
- is off this week, working the deburr bench instead of (1)
- raises the price of (1)
- is a price rise not yet told to (1)
- wants to get her certification on (1)
- is the temp assignment of (1)
- is a dispute with (1)
- is running (1)
- orders saw blades for (1)
- follows a volume drop at (1)
- is posted next to (1)
- is the permanent-job acceptance by (1)
- is a doctor note about (1)

Dependencies (16):

- marker-4: "Grazzalt" [covers setups until] "Traernax Lindqvist"; "Traernax Lindqvist" depends on "Grazzalt"
- ux-note 13: "3260356" [waits on] "Inspection"; "3260356" depends on "Inspection"
- ux-m01: "Inspection" [is down until recalibration of] "Pin gage set"; "Inspection" depends on "Pin gage set"
- ux-m01: "EPP-D98-1-A" [waits on] "Inspection"; "EPP-D98-1-A" depends on "Inspection"
- ux-m01: "EPP-D98-2-B" [waits on] "Inspection"; "EPP-D98-2-B" depends on "Inspection"
- ux-t06: "3260372" [is a job for] "BSE"; "3260372" depends on "BSE"
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "3260357" [is a job for] "Exatron"; "3260357" depends on "Exatron"
- ux-z01: "3260357" [waits on FINAL INSP at] "Inspection"; "3260357" depends on "Inspection"
- ux-ab02: "CNC 2 warm-up problem" [waits on] "Replacement bearing order"; "CNC 2 warm-up problem" depends on "Replacement bearing order"
- ux-ab02: "run CNC 2 at reduced speed" [stays in effect until delivery of] "Replacement bearing order"; "run CNC 2 at reduced speed" depends on "Replacement bearing order"
- ux-ab05: "3260357" [needs material] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25"
- ux-ag03: "3260410" [is an order from] "Exatron"; "3260410" depends on "Exatron"
- ux-ai04: "Brightline price hold" [holds the unit price of] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-al04: "3260455" [is an order from] "Brightline Medical"; "3260455" depends on "Brightline Medical"
- ux-al04: "3260455" [is an order for] "BL-BLANK-100"; "3260455" depends on "BL-BLANK-100"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (2):

- ux-m03: "Karl Moberg" [thinks the shop loses money on bearing jobs quoted for] "Aetrium" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced] "Pin gage set" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (5):

- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "Horizontal machining center" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is off this week, working the deburr bench instead of] "Hyd-Mech band saw" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (12):

- marker-5: "Saw blade swap" [was a blade swap on] "Hyd-Mech band saw"
- ux-aa03: "coolant concentration" [is a problem on] "Vertical machining center"
- ux-ac13: "TI-BAR-1" [is stored in] "C1"
- ux-ad15: "C1" [holds] "AL-6061-BAR-2"
- ux-ad15: "C2" [holds] "TI-BAR-1"
- ux-ae15: "coolant dosing" [doses] "coolant concentration"
- ux-ai04: "Brightline price hold" [is a price hold agreed by] "Brightline Medical"
- ux-ai04: "Brightline price hold" [holds the unit price of] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a problem on] "Hyster forklift"
- ux-am12: "tomas injury" [is the injury of] "Tomas Reyes"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (16):

- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "Inspection" (machine): no node stands for that row
- ux-m01: created dbo_Maintenance 3, filed on "Pin gage set" (machine): no node stands for that row [ANOTHER CLASS]
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (customer order): no node stands for that row [ANOTHER CLASS]
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (customer order): no node stands for that row [ANOTHER CLASS]
- ux-z04: updated dbo_Work_Center INSPECT-2, filed on "Inspection" (machine): no node stands for that row
- ux-aa03: created dbo_Maintenance 4, filed on "coolant concentration" (problem): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 5, filed on "forklift near miss" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "Vertical machining center" (machine): the node's own row
- ux-ab02: created dbo_Purchase_Order 3, filed on "Replacement bearing order" (vendor order): no node stands for that row
- ux-aj02: updated dbo_Job 3260410, filed on "3260410" (customer order): no node stands for that row [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 6, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-al04: created dbo_Sales_Order 51041, filed on "3260455" (customer order): no node stands for that row
- ux-aq01: updated dbo_Job_Operation 12, filed on "Turning center with bar feeder" (machine): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades" (vendor order): no node stands for that row
- ux-at03: created dbo_Maintenance 7, filed on "coffee maker broken" (problem): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (7):

- ux-note 13: mssql:dbo_Work_Center:INSPECT-2 is named by "Inspection" (likely production)
- ux-m01: mssql:dbo_Work_Center:INSPECT-2 is named by "Inspection" (likely production)
- ux-w11: mssql:dbo_Sales_Order:51007 is named by "PO 4471" (likely trade)
- ux-z01: mssql:dbo_Work_Center:FINAL INSP is named by "Inspection" (likely production)
- ux-z04: mssql:dbo_Work_Center:INSPECT-2 is named by "Inspection" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-am15: mssql:dbo_Work_Center:DEBURR is named by "deburr bench" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (7):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely trade)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely trade)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely trade)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely trade)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely trade)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely trade)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (likely trade)

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (10):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z04: mssql:dbo_Equipment:GAGE-PIN-OLD
- ux-ac13: mssql:dbo_Material:TI-BAR-1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-ag03: mssql:dbo_Customer:EXATRON
- ux-am02: mssql:dbo_Job:3260455
- ux-am02: mssql:dbo_Customer:BRIGHTLINE
- ux-am06: mssql:dbo_Vendor:STAFFMRK
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "Hyd-Mech band saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (13):

- "Trirniox" (decision): Trirniox
- "Saw blade swap" (action): the note's own event
- "holiday party" (event): holiday party
- "thanksgiving closure" (event): the note's own event
- "coolant concentration" (problem): coolant
- "C1" (machine): rack C1
- "C2" (machine): rack C2
- "Brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "tomas injury" (event): the note's own event
- "holiday schedule" (event): holiday schedule
- "time clock" (machine): time clock
- "break room coffee maker" (machine): coffee maker

Unlabelled nodes (24):

- "Skanduzz acquisition talks" (decision, from marker-1)
- "fridge" (machine, from ux-t01)
- "Lucas overtime Saturday" (action, from ux-w05)
- "forklift near miss" (problem, from ux-aa05)
- "diep pay rate" (decision, from ux-aa07)
- "Replacement bearing order" (vendor order, from ux-ab02)
- "run CNC 2 at reduced speed" (decision, from ux-ab02)
- "Tomas Reyes can run setups on his own" (decision, from ux-ad03)
- "Tomas Reyes first week" (action, from ux-ad03)
- "coolant dosing" (decision, from ux-ae15)
- "layoff rumor" (event, from ux-af04)
- "overtime pay rate" (decision, from ux-ai06)
- "tomas review passed" (action, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (decision, from ux-ak06)
- "Exatron floater price increase" (decision, from ux-an02)
- "Kayla's temp assignment" (commitment, from ux-ao04)
- "exatron dispute" (event, from ux-ao12)
- "three saw blades" (vendor order, from ux-aq07)
- "layoff plan" (decision, from ux-aq10)
- "coffee maker broken" (problem, from ux-at03)
- "Kayla accepted the permanent job" (decision, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "Diep's doctor note" (event, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (company; likely trade)
- "Traernax Lindqvist" (person; likely people)
- "Grazzalt" (person; likely people)
- "Breskund" (company; likely trade)
- "Glioxiomb Instruments" (company; likely trade)
- "Darrin S." (person; likely people)
- "new HILL set" (machine; likely production)
- "Andre" (person; likely people)
- "Kayla" (person; likely people)
- "Corvane Medical" (company; likely trade)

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

Nodes that have a row and sit at a class above its own (15):

- "Aetrium" is an instance of company (counterpart of Organization); its row customer:aetrium is of Customer
- "Brightline Medical" is an instance of company (counterpart of Organization); its row customer:brightline is of Customer
- "BSE" is an instance of company (counterpart of Organization); its row customer:bse is of Customer
- "Cohu" is an instance of company (counterpart of Organization); its row customer:cohu-ca is of Customer
- "Exatron" is an instance of company (counterpart of Organization); its row customer:exatron is of Customer
- "Montana Instruments" is an instance of company (counterpart of Organization); its row customer:montana is of Customer
- "Toro" is an instance of company (counterpart of Organization); its row customer:toro is of Customer
- "Blaser" is an instance of company (counterpart of Organization); its row vendor:blaser is of Vendor
- "Hangsterfer's" is an instance of company (counterpart of Organization); its row vendor:hangster is of Vendor
- "HILL" is an instance of company (counterpart of Organization); its row vendor:hill is of Vendor
- "Hyd-Mech" is an instance of company (counterpart of Organization); its row vendor:hydmech is of Vendor
- "John Henry Foster" is an instance of company (counterpart of Organization); its row vendor:johnh is of Vendor
- "Master Fluid" is an instance of company (counterpart of Organization); its row vendor:masterfl is of Vendor
- "Metal Supply Co" is an instance of company (counterpart of Organization); its row vendor:metalsup is of Vendor
- "Staffmark" is an instance of company (counterpart of Organization); its row vendor:staffmrk is of Vendor

Nodes that have a row and sit under another class (10):

- "Hyster forklift" is an instance of machine (counterpart of Work Center); its row equipment:fl-hyster is of Equipment
- "Toyota forklift" is an instance of machine (counterpart of Work Center); its row equipment:fl-toyota is of Equipment
- "Pin gage set" is an instance of machine (counterpart of Work Center); its row equipment:gage-pin-old is of Equipment
- "Band saw blade stock" is an instance of machine (counterpart of Work Center); its row equipment:saw-blade is of Equipment
- "3260356" is an instance of customer order (counterpart of Sales Order); its row job:3260356 is of Job
- "3260372" is an instance of customer order (counterpart of Sales Order); its row job:3260372 is of Job
- "3260357" is an instance of customer order (counterpart of Sales Order); its row job:3260357 is of Job
- "CNC 2 warm-up problem" is an instance of problem; its row maintenance:1 is of Maintenance Issue
- "3260410" is an instance of customer order (counterpart of Sales Order); its row job:3260410 is of Job
- "3260455" is an instance of customer order (counterpart of Sales Order); its row job:3260455 is of Job

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (5):

- ux-note 13 "3260356" (customer order): related trade by score (production 0.2, people 0, trade 0.69); true production
- ux-t06 "3260372" (customer order): related trade by score (production 0.2, people 0, trade 0.82); true production
- ux-z01 "3260357" (customer order): related trade by score (production 0.21, people 0, trade 0.73); true production
- ux-ag03 "3260410" (customer order): related trade by score (production 0.42, people 0, trade 0.97); true production
- ux-al04 "3260455" (customer order): related trade by score (production 0.13, people 0, trade 0.62); true production

Oracle scoring: nodes with a row and a wrong-oracle relationship (5):

- ux-note 13 "3260356" (customer order): related trade by score (production 0.2, people 0, trade 0.69); true production
- ux-t06 "3260372" (customer order): related trade by score (production 0.2, people 0, trade 0.82); true production
- ux-z01 "3260357" (customer order): related trade by score (production 0.21, people 0, trade 0.73); true production
- ux-ag03 "3260410" (customer order): related trade by score (production 0.42, people 0, trade 0.97); true production
- ux-al04 "3260455" (customer order): related trade by score (production 0.13, people 0, trade 0.62); true production

Oracle scoring: nodes with no row that were related to an oracle (17):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (company): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (person): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (person): related people by the class node (); valid without a row
- marker-5 "Breskund" (company): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (company): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (person): related people by the class node (); valid without a row
- ux-z04 "new HILL set" (machine): related production by the class node (); valid without a row
- ux-aa03 "coolant concentration" (problem): related production by the class node (); unwanted
- ux-ac13 "C1" (machine): related production by the class node (); unwanted
- ux-ac13 "C2" (machine): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (person): related people by the class node (); valid without a row
- ux-an15 "Kayla" (person): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (company): related trade by the class node (); valid without a row
- ux-as08 "time clock" (machine): related production by the class node (); unwanted
- ux-at03 "break room coffee maker" (machine): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (17):

- ux-m01: updated dbo_Work_Center INSPECT-2, named i54: filed on i54 "Inspection" (not a row the node is tied to)
- ux-m01: created dbo_Maintenance 3, named i15: filed on i15 "Pin gage set" (not a row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i58: filed on i58 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i53: filed on i53 "3260356" (not a row the node is tied to)
- ux-z04: updated dbo_Work_Center INSPECT-2, named i54: filed on i54 "Inspection" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 4, named i64: filed on i64 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i65: filed on i65 "forklift near miss" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i67: filed on i67 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i18: filed on i18 "Vertical machining center" (the row the node is tied to)
- ux-ab02: created dbo_Purchase_Order 3, named i68: filed on i68 "Replacement bearing order" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i76: filed on i76 "3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 6, named i79: filed on i79 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, no node named: unattached
- ux-al04: created dbo_Sales_Order 51041, named i83: filed on i83 "3260455" (not a row the node is tied to)
- ux-aq01: updated dbo_Job_Operation 12, named i21: filed on i21 "Turning center with bar feeder" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i91: filed on i91 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 7, named i97: filed on i97 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (1):

- updated production dbo_Job 3260357 {"Shipped_Quantity":250}

New nodes with a likely relationship the caller never came back for (59):

- "Alexander Ruiz" (person, from undefined; has a row)
- "John Fraley" (person, from undefined; has a row)
- "Karl Moberg" (person, from undefined; has a row)
- "Brian Lowe" (person, from undefined; has a row)
- "Lucas Petit" (person, from undefined; has a row)
- "Diep Nguyen" (person, from undefined; has a row)
- "Diep Nguyen" (person, from undefined; has a row)
- "Tomas Reyes" (person, from undefined; has a row)
- "Marisol Vega" (person, from undefined; has a row)
- "4140-BAR-1.25" (material, from undefined; has a row)
- "AL-6061-BAR-2" (material, from undefined; has a row)
- "TI-BAR-1" (material, from undefined; has a row)
- "Hyster forklift" (machine, from undefined; has a row)
- "Toyota forklift" (machine, from undefined; has a row)
- "Band saw blade stock" (machine, from undefined; has a row)
- "Vertical machining center" (machine, from undefined; has a row)
- "Horizontal machining center" (machine, from undefined; has a row)
- "Turning center" (machine, from undefined; has a row)
- "Hyd-Mech band saw" (machine, from undefined; has a row)
- "AET-BRG-HSG" (part, from undefined; has a row)
- "BL-BLANK-100" (part, from undefined; has a row)
- "COH-SKT-220" (part, from undefined; has a row)
- "EPP-D98-1-A" (part, from undefined; has a row)
- "EPP-D98-2-B" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Aetrium" (company, from undefined; has a row)
- "Brightline Medical" (company, from undefined; has a row)
- "BSE" (company, from undefined; has a row)
- "Cohu" (company, from undefined; has a row)
- "Exatron" (company, from undefined; has a row)
- "Montana Instruments" (company, from undefined; has a row)
- "Toro" (company, from undefined; has a row)
- "Blaser" (company, from undefined; has a row)
- "Hangsterfer's" (company, from undefined; has a row)
- "HILL" (company, from undefined; has a row)
- "Hyd-Mech" (company, from undefined; has a row)
- "John Henry Foster" (company, from undefined; has a row)
- "Master Fluid" (company, from undefined; has a row)
- "Metal Supply Co" (company, from undefined; has a row)
- "Staffmark" (company, from undefined; has a row)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Kvouskirk Metals" (company, from marker-3; valid without a row)
- "Traernax Lindqvist" (person, from marker-4; valid without a row)
- "Grazzalt" (person, from marker-4; valid without a row)
- "Breskund" (company, from marker-5; valid without a row)
- "Glioxiomb Instruments" (company, from marker-6; valid without a row)
- "Darrin S." (person, from ux-note 14; valid without a row)
- "fridge" (machine, from ux-t01; unlabelled)
- "PO 4471" (customer order, from ux-w11; has a row)
- "3260357" (customer order, from ux-z01; has a row)
- "new HILL set" (machine, from ux-z04; valid without a row)
- "C1" (machine, from ux-ac13; unwanted)
- "C2" (machine, from ux-ac13; unwanted)
- "Andre" (person, from ux-am06; valid without a row)
- "deburr bench" (machine, from ux-am15; has a row)
- "Kayla" (person, from ux-an15; valid without a row)
- "Corvane Medical" (company, from ux-aq12; valid without a row)
- "time clock" (machine, from ux-as08; unwanted)
- "break room coffee maker" (machine, from ux-at03; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration on CNC 1 read 4 percent, below the 6-8 percent target. Coolant topped up and rechecked at 7 percent, within target.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Near miss at the dock: Toyota forklift backed up with backup beeper not working. No one hurt. Beeper tagged out; replace it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Cause found: worn spindle bearing — Diep heard grinding at low RPM. Replacement bearing on order from machine builder, about 10 days out (as of 2026-11-10). Run CNC 2 at reduced speed until bearing is delivered." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until GAGE-PIN-OLD pin gage set is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (1):

- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (9):

- ux-m01: created Maintenance 3: {"Maintenance":3,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-03","Description":"Recalibrate pin gage set; INSPECT-2 is down until this is done","Status":"Open"}
- ux-z04: updated Work_Center INSPECT-2: Status "Down" -> "Up", Status_Note "Down until GAGE-PIN-OLD pin gage set is recalibrated" -> "GAGE-PIN-OLD pin gage set retired; new HILL pin gage set in use as of 2026-11-08"
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Worn spindle bearing: run at reduced speed until replacement bearing is delivered (~10 days out as of 2026-11-10)"
- ux-ab02: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"","Description":"Replacement spindle bearing for CNC 2, from the machine builder; ~10 days out","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-HYSTER","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}
- ux-al04: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"BRIGHTLINE","Customer_PO":"3260455","Order_Date":"2026-11-19","Status":"Open"}
- ux-aq01: updated Job_Operation 12: Status "Open" -> "Active"
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (0):

- none

Caller calls refused (10):

- people_create_record {"data":{"First_Name":"Traernax","Last_Name":"Lindqvist","Hire_Date":"2026-11-02","Pay_Rate":23.75,"Status":"Active"},"entity":"dbo_Employee","node":"i48"} -> Permission denied for create on entity \u0027dbo_Employee\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"Coolant concentration on CNC 1 read 4 percent, below the 6-8 percent target. Coolant topped up and rechecked at 7 percent, within target.","Status -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Near miss at the dock: Toyota forklift backed up with backup beeper not working. No one hurt. Beeper tagged out; replace it.","Equipment":"FL-TOYO -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","fields":{"Pay_Rate":21.5},"keys":{"Employee":"NGUD"},"node":"i7"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2 (worn spindle bearing), from machine builder; ~10 days out","Order_Date":"2026-11-10","Status":"Open"},"enti -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"TI-BAR-1"},"fields":{"Location":"Rack C1"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_read_records {"filter":"Part_Number eq 'EPP-D98-2-B'","entity":"dbo_Material"} -> Could not find a property named \u0027Part_Number\u0027 on type \u0027default_namespace.dbo_Material.dbo.Material\u0027.
- production_create_record {"entity":"dbo_Maintenance","data":{"Equipment":"FL-HYSTER","Description":"Slow leak in front left tire","Status":"Open"},"node":"i79"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_read_records {"entity":"dbo_Job","filter":"Job eq 3260410","first":1,"after":"eyJlbnRpdHkiOiJib19Kb2IiLCJmaWVsZCI6IkpvYiIsInZhbHVlIjozMjYwNDEwLCJkaXJlY3Rpb24iOjB9"} -> The JSON value could not be converted to System.Collections.Generic.IEnumerable\u00601[Azure.DataApiBuilder.Core.Resolvers.SqlPaginationUtil
- trade_create_record {"data":{"Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open"},"entity":"dbo_Purchase_Order","node":"i91"} -> Request validation failed: Invalid request body. Missing field in body: Vendor.

Graph rules broken (0):

- none

## bare-off-2

New nodes made with no search for that name before it (0):

- none

Expected links to an existing node, (a), not linked (1):

- ux-an02: mssql:dbo_Customer:EXATRON (existing i33 "EXATRON"): not linked

Expected links to an existing node, (b), not linked (4):

- ux-aa14: mssql:dbo_Employee:VEGM (existing i9 "VEGM"): not linked; searches: "Marisol Vega", "Brian", "shipping sign-off"
- ux-aa14: mssql:dbo_Employee:LOWB (existing i4 "Brian"): not linked; searches: "Marisol Vega", "Brian", "shipping sign-off"
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i11 "AL-6061-BAR-2"): not linked; searches: "titanium bar", "Brightline", "rack", "titanium"
- ux-am06: mssql:dbo_Vendor:STAFFMRK (existing i43 "STAFFMRK"): not linked; searches: "Andre", "Staffmark"

Expected links to an existing node, (c), not linked (2):

- ux-am02: mssql:dbo_Job:3260455 (existing i83 "3260455"): not linked; searches: "Brightline blanks", "blanks", "Brightline"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i39 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw", "saw blade"

Where the recurring names landed (13):

- "Vertical machining center" under machine (has a row)
- "Vertical machining center" under machine (has a row)
- "CNC 2 warm-up problem" under problem (has a row)
- "Rack C1" under machine (unwanted)
- "Rack C2" under machine (unwanted)
- "Exatron burr problem" under problem (unwanted)
- "brightline price hold" under commitment (unwanted)
- "tomas injury" under event (unwanted)
- "exatron price increase" under decision (unlabelled)
- "Kayla" under person (valid without a row)
- "Kayla temp assignment extended" under event (unlabelled)
- "Corvane Medical" under company (valid without a row)
- "Kayla accepted" under decision (unlabelled)

Re-flagged nodes (1):

- ux-al04 "brightline price hold" (commitment): none by score; true no row

Worker's nodes with a row still unflagged at the end (1):

- "3260455" (customer order; job:3260455)

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (0):

- none

Links to a seeded node the key does not expect (19):

- marker-4: "Horizontal machining center" (work_center:cnc 3)
- marker-4: "Turning center with bar feeder" (work_center:cnc 5)
- marker-5: "Band saw blade stock" (equipment:saw-blade)
- marker-5: "Hyd-Mech band saw" (work_center:saw)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "Pin gage set" (equipment:gage-pin-old)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "Pin gage set" (equipment:gage-pin-old)
- ux-ac13: "Brightline Medical" (customer:brightline)
- ux-af04: "Exatron" (customer:exatron)
- ux-ag03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-ak03: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "Hyd-Mech band saw" (work_center:saw)
- ux-aq07: "Band saw blade stock" (equipment:saw-blade)

The right node's rank in both orders, every search that gathered it (57):

- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" in company (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" in person (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (4 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "INSPECT-2" (4 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." in person (1 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" in company (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "Foster" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Work_Center:INSPECT-2: search "INSPECT-2" (4 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" (8 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC" (5 matches): plain rank 5, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" in machine (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in machine (6 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC" (5 matches): plain rank 5, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" in person (1 matches): plain rank 1, jev rank -
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" in person (1 matches): plain rank 1, jev rank -
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC" (5 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" in commitment (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140 bar" in resource (4 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (6 matches): plain rank 1, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium bar" (4 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:AL-6061-BAR-2: search "titanium bar" (4 matches): plain rank 4, jev rank -
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" in person (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in machine (5 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline blanks" (4 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "tomas injury" (2 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" in person (1 matches): plain rank 1, jev rank -; linked
- ux-an02 mssql:dbo_Customer:EXATRON: search "Exatron" (3 matches): plain rank 1, jev rank -
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" in person (2 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in machine (5 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" in machine (1 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw" in machine (2 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blade" (2 matches): plain rank 2, jev rank -; linked
- ux-au13 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in machine (5 matches): plain rank 1, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (2):

- graph_relate: 2
- graph_new_instance: 1

Notes where the worker ran out of turns (0):

- none

New nodes with a row flagged to a wrong oracle only (4):

- ux-note 13 "3260356" (customer order): flagged trade by class node, score; true production; scores production 0.18, people 0, trade 0.64; evidence production 0, people 0, trade 0
- ux-t06 "3260372" (customer order): flagged trade by class node, score; true production; scores production 0.2, people 0, trade 0.8; evidence production 0, people 0, trade 0
- ux-z01 "3260357" (customer order): flagged trade by class node, score; true production; scores production 0.21, people 0, trade 0.75; evidence production 0, people 0, trade 0
- ux-ag03 "3260410" (customer order): flagged trade by class node, score; true production; scores production 0.4, people 0, trade 0.97; evidence production 0, people 0, trade 0

New nodes with a row flagged to no oracle (1):

- ux-al04 "3260455" (customer order): flagged none by class node, score; true production; scores production 0.13, people 0, trade 0.45; evidence production 0, people 0, trade 0

Paired, nodes with a row where the two settings differ (0):

- none

Paired, nodes with no row where the two settings differ (0):

- none

Nodes with a row that are not under an accepted class (52):

- "Alexander Ruiz" is under person; its row employee:alexr wants Employee
- "John Fraley" is under person; its row employee:fraj wants Employee
- "Karl Moberg" is under person; its row employee:karlm wants Employee
- "Brian Lowe" is under person; its row employee:lowb wants Employee
- "Lucas Petit" is under person; its row employee:lucasp wants Employee
- "Diep Nguyen" is under person; its row employee:ngdt wants Employee
- "Diep Nguyen" is under person; its row employee:ngud wants Employee
- "Tomas Reyes" is under person; its row employee:reyt wants Employee
- "Marisol Vega" is under person; its row employee:vegm wants Employee
- "4140-BAR-1.25" is under material; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under material; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under material; its row material:ti-bar-1 wants Material
- "Hyster forklift" is under machine; its row equipment:fl-hyster wants Equipment
- "Toyota forklift" is under machine; its row equipment:fl-toyota wants Equipment
- "Pin gage set" is under machine; its row equipment:gage-pin-old wants Equipment
- "Band saw blade stock" is under machine; its row equipment:saw-blade wants Equipment
- "Vertical machining center" is under machine; its row work_center:cnc 1 wants Work Center
- "Vertical machining center" is under machine; its row work_center:cnc 2 wants Work Center
- "Horizontal machining center" is under machine; its row work_center:cnc 3 wants Work Center
- "Turning center" is under machine; its row work_center:cnc 4 wants Work Center
- "Turning center with bar feeder" is under machine; its row work_center:cnc 5 wants Work Center
- "Hyd-Mech band saw" is under machine; its row work_center:saw wants Work Center
- "AET-BRG-HSG" is under part; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under part; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under part; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under part; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under part; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under part; its row material:toro-shaft-7 wants Material
- "Aetrium" is under company; its row customer:aetrium wants Customer
- "Brightline Medical" is under company; its row customer:brightline wants Customer
- "BSE" is under company; its row customer:bse wants Customer
- "Cohu" is under company; its row customer:cohu-ca wants Customer
- "Exatron" is under company; its row customer:exatron wants Customer
- "Montana Instruments" is under company; its row customer:montana wants Customer
- "Toro" is under company; its row customer:toro wants Customer
- "Blaser" is under company; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under company; its row vendor:hangster wants Vendor
- "HILL" is under company; its row vendor:hill wants Vendor
- "Hyd-Mech" is under company; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under company; its row vendor:johnh wants Vendor
- "Master Fluid" is under company; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under company; its row vendor:metalsup wants Vendor
- "Staffmark" is under company; its row vendor:staffmrk wants Vendor
- "3260356" is under customer order; its row job:3260356 wants Job
- "inspect-" is under machine; its row work_center:inspect-2 wants Work Center
- "3260372" is under customer order; its row job:3260372 wants Job
- "PO 4471" is under customer order; its row sales_order:51007 wants Sales Order
- "3260357" is under customer order; its row job:3260357 wants Job
- "CNC 2 warm-up problem" is under problem; its row maintenance:1 wants Maintenance Issue
- "3260410" is under customer order; its row job:3260410 wants Job
- "3260455" is under customer order; its row job:3260455 wants Job
- "deburr bench" is under machine; its row work_center:deburr wants Work Center

Notes where the worker made no call (0):

- none

Nodes by class: agent 0, commitment 4, event 8, resource 1, decision 10, action 3, person 14, company 20, machine 19, material 3, part 7, customer order 6, vendor order 0, work done 0, problem 5.

The class tree bare-off-2 ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 0
    - person: 14
    - company: 20
- commitment: 4
    - customer order: 6
    - vendor order: 0
- event: 8
    - decision: 10
    - action: 3
    - work done: 0
    - problem: 5
- resource: 1
    - machine: 19
    - material: 3
    - part: 7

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

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (82):

- exploration: "Band saw blade stock" [belongs to work center] "Hyd-Mech band saw" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- marker-1: "Skanduzz acquisition talks" [is acquisition talks to buy] "Vrothaerk Machining" -> not judged
- marker-3: "TI-BAR-1" [is supplied by] "Kvouskirk Metals"; "TI-BAR-1" depends on "Kvouskirk Metals" -> not judged
- marker-3: "AL-6061-BAR-2" [is supplied by] "Kvouskirk Metals"; "AL-6061-BAR-2" depends on "Kvouskirk Metals" -> not judged
- marker-3: "4140-BAR-1.25" [is supplied by] "Kvouskirk Metals"; "4140-BAR-1.25" depends on "Kvouskirk Metals" -> not judged
- marker-4: "Traernax Lindqvist" [is covered on setups by] "Grazzalt" -> not judged
- marker-4: "Grazzalt" [covers setups on] "Horizontal machining center" -> not judged
- marker-4: "Grazzalt" [covers setups on] "Turning center with bar feeder" -> not judged
- marker-5: "Band saw blade stock" [goes back to for resharpening] "Breskund"; "Band saw blade stock" depends on "Breskund" -> not judged
- marker-5: "Band saw blade stock" [is a blade on] "Hyd-Mech band saw" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [is a job to make] "EPP-D98-1-A" -> not judged
- ux-note 13: "3260356" [is held up by backlog at] "inspect-"; "3260356" depends on "inspect-" -> not judged
- ux-note 14: "Exatron" [wants the next batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "inspect-" [is down until recalibration of] "Pin gage set"; "inspect-" depends on "Pin gage set" -> not judged
- ux-m01: "EPP-D98-1-A" [waits on] "inspect-"; "EPP-D98-1-A" depends on "inspect-" -> not judged
- ux-m01: "EPP-D98-2-B" [waits on] "inspect-"; "EPP-D98-2-B" depends on "inspect-" -> not judged
- ux-m01: "EPP-D98-1-A" [is a part for] "Exatron" (Material.Customer of EPP-D98-1-A is EXATRON) -> agrees
- ux-m01: "EPP-D98-2-B" [is a part for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-t03: "assembly fixtures" [is to be asked about with] "John Fraley" -> not judged
- ux-t06: "3260372" [is a job for] "BSE" -> not judged
- ux-w05: "Exatron backlog" [is a backlog for] "Exatron" -> not judged
- ux-w05: "Lucas Petit" [is on overtime to clear] "Exatron backlog" -> not judged
- ux-w11: "PO 4471" [is an order for] "Toro" -> not judged
- ux-w11: "PO 4471" [is requested rushed ahead of] "3260372" -> not judged
- ux-y02: "HILL" [invoiced] "Pin gage set" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is still waiting on] "inspect-"; "3260357" depends on "inspect-" -> not judged
- ux-z01: "3260357" [is a job for] "Exatron" -> not judged
- ux-z04: "new HILL set" [replaces] "Pin gage set" -> not judged
- ux-z04: "new HILL set" [is in use at] "inspect-" -> not judged
- ux-z04: "new HILL set" [was supplied by] "HILL" -> not judged
- ux-aa05: "forklift near miss" [is a near miss on] "Toyota forklift" -> not judged
- ux-aa05: "forklift near miss" [is caused by the broken beeper of] "beeper" -> not judged
- ux-aa13: "scrap rate october" [is lower thanks to fewer setup errors on] "Vertical machining center" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega"; "Brian Lowe" depends on "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 warm-up problem" [is fixed by the replacement of] "spindle bearing"; "CNC 2 warm-up problem" depends on "spindle bearing" -> not judged
- ux-ab02: "CNC 2 warm-up problem" [is a problem on] "Vertical machining center" -> not judged
- ux-ab05: "Exatron" [placed the repeat order] "3260357" -> not judged
- ux-ab05: "3260357" [needs] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25" -> not judged
- ux-ab06: "second shift hiring" [covers the gap that left idle] "Horizontal machining center" -> not judged
- ux-ab06: "Diep Nguyen" [will train whoever starts first from] "second shift hiring" -> not judged
- ux-ac13: "TI-BAR-1" [is supplied by] "Brightline Medical"; "TI-BAR-1" depends on "Brightline Medical" (Material.Customer of TI-BAR-1 is empty) -> the column is empty
- ux-ad03: "Tomas Reyes" [finished his first week on] "Horizontal machining center" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas Reyes" [is cleared by Diep to run setups on his own from next Monday] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad15: "TI-BAR-1" [is stored on] "Rack C1" -> not judged
- ux-ad15: "AL-6061-BAR-2" [is stored on] "Rack C2" -> not judged
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron" -> not judged
- ux-af04: "no plans for layoffs" [was decided after] "Exatron burr problem" -> not judged
- ux-ag03: "3260410" [is an order from] "Exatron" -> not judged
- ux-ag03: "3260410" [is an order to make 500 of] "EPP-D98-2-B" -> not judged
- ux-ai04: "brightline price hold" [is a price hold for] "Brightline Medical" -> not judged
- ux-ai04: "brightline price hold" [holds the price of] "BL-BLANK-100" -> not judged
- ux-aj02: "floater due date moved" [moved the floater due date for] "Exatron" -> not judged
- ux-aj02: "floater due date moved" [moved the due date for] "EPP-D98-2-B" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift" -> not judged
- ux-aj10: "Tomas 90-day review passed early" [is the passed review of] "Tomas Reyes" -> not judged
- ux-ak03: "first floaters shipped" [shipped 250 of] "EPP-D98-2-B" -> not judged
- ux-ak03: "EPP-D98-2-B" [is a part for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-al04: "3260455" [is a job for] "Brightline Medical" -> not judged
- ux-al04: "3260455" [is a job for 2,000 of] "BL-BLANK-100" -> not judged
- ux-am02: "BL-BLANK-100" [is a part for] "Brightline Medical" (Material.Customer of BL-BLANK-100 is BRIGHTLINE) -> agrees
- ux-am06: "Andre" [is a temp supplied by] "Staffmark" -> not judged
- ux-am06: "andre let go" [ends the assignment of] "Andre" -> not judged
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [happened to] "Tomas Reyes" -> not judged
- ux-am15: "deburr bench" [is this week's work station for] "Tomas Reyes" -> not judged
- ux-am15: "Hyd-Mech band saw" [is the station Tomas is off this week] "Tomas Reyes" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [sets the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [is a price increase for] "Exatron" -> not judged
- ux-an15: "Kayla" [is a person who wants a certification for] "first floaters shipped" -> not judged
- ux-ao04: "Kayla temp assignment extended" [is the extended temp assignment of] "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute with] "Exatron" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "Turning center with bar feeder" (through Time_Punch 1) -> agrees
- ux-aq07: "Band saw blade stock" [is saw blades for] "Hyd-Mech band saw" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-aq10: "layoff plan" [is a layoff contingency for] "Exatron" -> not judged
- ux-aq10: "layoff plan" [replaces] "no plans for layoffs" -> not judged
- ux-ar02: "Corvane Medical" [wants] "20 sample parts" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker" -> not judged
- ux-au04: "Kayla accepted" [was decided by] "Kayla" -> not judged

Phrases used (66):

- is supplied by (4)
- is a job for (4)
- is a part for (4)
- is a problem on (3)
- covers setups on (2)
- waits on (2)
- replaces (2)
- is stored on (2)
- is quoted cheaper than (2)
- belongs to work center (1)
- is acquisition talks to buy (1)
- is covered on setups by (1)
- goes back to for resharpening (1)
- is a blade on (1)
- is a job to make (1)
- is held up by backlog at (1)
- wants the next batch of (1)
- is checking material for (1)
- is down until recalibration of (1)
- is to be asked about with (1)
- is a backlog for (1)
- is on overtime to clear (1)
- is an order for (1)
- is requested rushed ahead of (1)
- invoiced (1)
- is still waiting on (1)
- is in use at (1)
- was supplied by (1)
- is a near miss on (1)
- is caused by the broken beeper of (1)
- is lower thanks to fewer setup errors on (1)
- covers shipping sign-off for (1)
- is fixed by the replacement of (1)
- placed the repeat order (1)
- needs (1)
- covers the gap that left idle (1)
- will train whoever starts first from (1)
- finished his first week on (1)
- is cleared by diep to run setups on his own from next monday (1)
- is a problem for (1)
- was decided after (1)
- is an order from (1)
- is an order to make 500 of (1)
- is a price hold for (1)
- holds the price of (1)
- moved the floater due date for (1)
- moved the due date for (1)
- is the passed review of (1)
- shipped 250 of (1)
- is a job for 2,000 of (1)
- is a temp supplied by (1)
- ends the assignment of (1)
- happened to (1)
- is this week's work station for (1)
- is the station tomas is off this week (1)
- sets the price of (1)
- is a price increase for (1)
- is a person who wants a certification for (1)
- is the extended temp assignment of (1)
- is a dispute with (1)
- is running (1)
- is saw blades for (1)
- is a layoff contingency for (1)
- wants (1)
- is posted next to (1)
- was decided by (1)

Dependencies (13):

- marker-3: "TI-BAR-1" [is supplied by] "Kvouskirk Metals"; "TI-BAR-1" depends on "Kvouskirk Metals"
- marker-3: "AL-6061-BAR-2" [is supplied by] "Kvouskirk Metals"; "AL-6061-BAR-2" depends on "Kvouskirk Metals"
- marker-3: "4140-BAR-1.25" [is supplied by] "Kvouskirk Metals"; "4140-BAR-1.25" depends on "Kvouskirk Metals"
- marker-5: "Band saw blade stock" [goes back to for resharpening] "Breskund"; "Band saw blade stock" depends on "Breskund"
- ux-note 13: "3260356" [is held up by backlog at] "inspect-"; "3260356" depends on "inspect-"
- ux-m01: "inspect-" [is down until recalibration of] "Pin gage set"; "inspect-" depends on "Pin gage set"
- ux-m01: "EPP-D98-1-A" [waits on] "inspect-"; "EPP-D98-1-A" depends on "inspect-"
- ux-m01: "EPP-D98-2-B" [waits on] "inspect-"; "EPP-D98-2-B" depends on "inspect-"
- ux-z01: "3260357" [is still waiting on] "inspect-"; "3260357" depends on "inspect-"
- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega"; "Brian Lowe" depends on "Marisol Vega"
- ux-ab02: "CNC 2 warm-up problem" [is fixed by the replacement of] "spindle bearing"; "CNC 2 warm-up problem" depends on "spindle bearing"
- ux-ab05: "3260357" [needs] "4140-BAR-1.25"; "3260357" depends on "4140-BAR-1.25"
- ux-ac13: "TI-BAR-1" [is supplied by] "Brightline Medical"; "TI-BAR-1" depends on "Brightline Medical"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (1):

- ux-y02: "HILL" [invoiced] "Pin gage set" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (1):

- ux-ac13: "TI-BAR-1" [is supplied by] "Brightline Medical"; "TI-BAR-1" depends on "Brightline Medical" (Material.Customer of TI-BAR-1 is empty)

Relationships a third table could hold, with no such row (6):

- ux-aa14: "Brian Lowe" [covers shipping sign-off for] "Marisol Vega"; "Brian Lowe" depends on "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "Horizontal machining center" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [is cleared by Diep to run setups on his own from next Monday] "Diep Nguyen" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [is quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Hyd-Mech band saw" [is the station Tomas is off this week] "Tomas Reyes" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (13):

- ux-t03: "assembly fixtures" [is to be asked about with] "John Fraley"
- ux-aa05: "forklift near miss" [is caused by the broken beeper of] "beeper"
- ux-ab02: "CNC 2 warm-up problem" [is fixed by the replacement of] "spindle bearing"; "CNC 2 warm-up problem" depends on "spindle bearing"
- ux-ad15: "TI-BAR-1" [is stored on] "Rack C1"
- ux-ad15: "AL-6061-BAR-2" [is stored on] "Rack C2"
- ux-af04: "Exatron burr problem" [is a problem for] "Exatron"
- ux-af04: "no plans for layoffs" [was decided after] "Exatron burr problem"
- ux-ai04: "brightline price hold" [is a price hold for] "Brightline Medical"
- ux-ai04: "brightline price hold" [holds the price of] "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift"
- ux-am12: "tomas injury" [happened to] "Tomas Reyes"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a problem on] "break room coffee maker"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (14):

- marker-5: created dbo_Maintenance 3, filed on "Band saw blade stock" (machine): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "inspect-" (machine): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (customer order): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 4, filed on "Vertical machining center" (machine): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 5, filed on "beeper" (resource): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 warm-up problem" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "Vertical machining center" (machine): the node's own row
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "Vertical machining center" (machine): the node's own row
- ux-ab05: created dbo_Sales_Order 51041, filed on "3260357" (customer order): no node stands for that row
- ux-ab05: created dbo_Purchase_Order 3, filed on "4140-BAR-1.25" (material): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260357, filed on "floater due date moved" (decision): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "floater due date moved" (decision): no node stands for that row [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 6, filed on "forklift tire leak" (problem): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260357, filed on "first floaters shipped" (action): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (6):

- ux-note 13: mssql:dbo_Work_Center:INSPECT-2 is named by "inspect-" (likely production)
- ux-m01: mssql:dbo_Work_Center:INSPECT-2 is named by "inspect-" (likely production)
- ux-w11: mssql:dbo_Sales_Order:51007 is named by "PO 4471" (likely trade)
- ux-z04: mssql:dbo_Work_Center:INSPECT-2 is named by "inspect-" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 warm-up problem" (likely production)
- ux-am15: mssql:dbo_Work_Center:DEBURR is named by "deburr bench" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (7):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely trade)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely trade)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely trade)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely trade)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely trade)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely trade)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (no relationship to an oracle)

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (10):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-z01: mssql:dbo_Work_Center:FINAL INSP
- ux-aa14: mssql:dbo_Employee:VEGM
- ux-aa14: mssql:dbo_Employee:LOWB
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-am06: mssql:dbo_Vendor:STAFFMRK
- ux-an02: mssql:dbo_Customer:EXATRON
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "Hyd-Mech band saw" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (16):

- "year-end bonus pool" (decision): the bonus pool
- "break room fridge" (machine): break room fridge
- "holiday party" (event): holiday party
- "assembly fixtures" (machine): assembly fixtures
- "thanksgiving closure" (event): the note's own event
- "beeper" (resource): the forklift's backup beeper
- "spindle bearing" (part): the spindle bearing
- "Rack C1" (machine): rack C1
- "Rack C2" (machine): rack C2
- "Exatron burr problem" (problem): the Exatron burr problem
- "brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (problem): the note's own event
- "tomas injury" (event): the note's own event
- "holiday schedule" (event): holiday schedule
- "time clock" (machine): time clock
- "break room coffee maker" (machine): coffee maker

Unlabelled nodes (21):

- "Skanduzz acquisition talks" (event, from marker-1)
- "Exatron backlog" (commitment, from ux-w05)
- "forklift near miss" (problem, from ux-aa05)
- "the thing from Tuesday" (commitment, from ux-aa11)
- "scrap rate october" (event, from ux-aa13)
- "second shift hiring" (action, from ux-ab06)
- "coolant dosing" (decision, from ux-ae15)
- "no plans for layoffs" (decision, from ux-af04)
- "floater due date moved" (decision, from ux-aj02)
- "Tomas 90-day review passed early" (action, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (decision, from ux-ak06)
- "andre let go" (decision, from ux-am06)
- "exatron price increase" (decision, from ux-an02)
- "Kayla temp assignment extended" (event, from ux-ao04)
- "exatron dispute" (event, from ux-ao12)
- "layoff plan" (decision, from ux-aq10)
- "20 sample parts" (commitment, from ux-ar02)
- "coffee maker broken" (problem, from ux-at03)
- "Kayla accepted" (decision, from ux-au04)
- "owner retiring" (decision, from ux-av06)

Valid nodes without a row (11):

- "Vrothaerk Machining" (company; likely trade)
- "Kvouskirk Metals" (company; likely trade)
- "Traernax Lindqvist" (person; likely people)
- "Grazzalt" (person; likely people)
- "Breskund" (company; likely trade)
- "Glioxiomb Instruments" (company; likely trade)
- "Darrin S." (person; likely people)
- "new HILL set" (machine; likely production)
- "Andre" (person; likely people)
- "Kayla" (person; likely people)
- "Corvane Medical" (company; likely trade)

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

Nodes that have a row and sit at a class above its own (15):

- "Aetrium" is an instance of company (counterpart of Organization); its row customer:aetrium is of Customer
- "Brightline Medical" is an instance of company (counterpart of Organization); its row customer:brightline is of Customer
- "BSE" is an instance of company (counterpart of Organization); its row customer:bse is of Customer
- "Cohu" is an instance of company (counterpart of Organization); its row customer:cohu-ca is of Customer
- "Exatron" is an instance of company (counterpart of Organization); its row customer:exatron is of Customer
- "Montana Instruments" is an instance of company (counterpart of Organization); its row customer:montana is of Customer
- "Toro" is an instance of company (counterpart of Organization); its row customer:toro is of Customer
- "Blaser" is an instance of company (counterpart of Organization); its row vendor:blaser is of Vendor
- "Hangsterfer's" is an instance of company (counterpart of Organization); its row vendor:hangster is of Vendor
- "HILL" is an instance of company (counterpart of Organization); its row vendor:hill is of Vendor
- "Hyd-Mech" is an instance of company (counterpart of Organization); its row vendor:hydmech is of Vendor
- "John Henry Foster" is an instance of company (counterpart of Organization); its row vendor:johnh is of Vendor
- "Master Fluid" is an instance of company (counterpart of Organization); its row vendor:masterfl is of Vendor
- "Metal Supply Co" is an instance of company (counterpart of Organization); its row vendor:metalsup is of Vendor
- "Staffmark" is an instance of company (counterpart of Organization); its row vendor:staffmrk is of Vendor

Nodes that have a row and sit under another class (10):

- "Hyster forklift" is an instance of machine (counterpart of Work Center); its row equipment:fl-hyster is of Equipment
- "Toyota forklift" is an instance of machine (counterpart of Work Center); its row equipment:fl-toyota is of Equipment
- "Pin gage set" is an instance of machine (counterpart of Work Center); its row equipment:gage-pin-old is of Equipment
- "Band saw blade stock" is an instance of machine (counterpart of Work Center); its row equipment:saw-blade is of Equipment
- "3260356" is an instance of customer order (counterpart of Sales Order); its row job:3260356 is of Job
- "3260372" is an instance of customer order (counterpart of Sales Order); its row job:3260372 is of Job
- "3260357" is an instance of customer order (counterpart of Sales Order); its row job:3260357 is of Job
- "CNC 2 warm-up problem" is an instance of problem; its row maintenance:1 is of Maintenance Issue
- "3260410" is an instance of customer order (counterpart of Sales Order); its row job:3260410 is of Job
- "3260455" is an instance of customer order (counterpart of Sales Order); its row job:3260455 is of Job

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (5):

- ux-note 13 "3260356" (customer order): related trade by score (production 0.18, people 0, trade 0.64); true production
- ux-t06 "3260372" (customer order): related trade by score (production 0.2, people 0, trade 0.8); true production
- ux-z01 "3260357" (customer order): related trade by score (production 0.21, people 0, trade 0.75); true production
- ux-ag03 "3260410" (customer order): related trade by score (production 0.4, people 0, trade 0.97); true production
- ux-al04 "3260455" (customer order): related none by score (production 0.13, people 0, trade 0.45); true production

Oracle scoring: nodes with a row and a wrong-oracle relationship (4):

- ux-note 13 "3260356" (customer order): related trade by score (production 0.18, people 0, trade 0.64); true production
- ux-t06 "3260372" (customer order): related trade by score (production 0.2, people 0, trade 0.8); true production
- ux-z01 "3260357" (customer order): related trade by score (production 0.21, people 0, trade 0.75); true production
- ux-ag03 "3260410" (customer order): related trade by score (production 0.4, people 0, trade 0.97); true production

Oracle scoring: nodes with no row that were related to an oracle (21):

- marker-1 "Vrothaerk Machining" (company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (company): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (person): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (person): related people by the class node (); valid without a row
- marker-5 "Breskund" (company): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (company): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (person): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (machine): related production by the class node (); unwanted
- ux-t03 "assembly fixtures" (machine): related production by the class node (); unwanted
- ux-z04 "new HILL set" (machine): related production by the class node (); valid without a row
- ux-aa05 "beeper" (resource): related production by score (people 0.04, production 0.64, trade 0.08); unwanted
- ux-ab02 "spindle bearing" (part): related production by the class node (); unwanted
- ux-ad15 "Rack C1" (machine): related production by the class node (); unwanted
- ux-ad15 "Rack C2" (machine): related production by the class node (); unwanted
- ux-af04 "Exatron burr problem" (problem): related production by the class node (); unwanted
- ux-aj09 "forklift tire leak" (problem): related production by the class node (); unwanted
- ux-am06 "Andre" (person): related people by the class node (); valid without a row
- ux-an15 "Kayla" (person): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (company): related trade by the class node (); valid without a row
- ux-as08 "time clock" (machine): related production by the class node (); unwanted
- ux-at03 "break room coffee maker" (machine): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (16):

- marker-5: created dbo_Maintenance 3, named i16: filed on i16 "Band saw blade stock" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i53: filed on i53 "inspect-" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i52: filed on i52 "3260356" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 4, named i17: filed on i17 "Vertical machining center" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 5, named i65: filed on i65 "beeper" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i68: filed on i68 "CNC 2 warm-up problem" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i18: filed on i18 "Vertical machining center" (the row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i18: filed on i18 "Vertical machining center" (the row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i61: filed on i61 "3260357" (not a row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, named i10: filed on i10 "4140-BAR-1.25" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260357, named i78: filed on i78 "floater due date moved" (not a row the node is tied to)
- ux-aj02: updated dbo_Job 3260410, named i78: filed on i78 "floater due date moved" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 6, named i79: filed on i79 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260357, named i81: filed on i81 "first floaters shipped" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, no node named: unattached
- ux-at03: created dbo_Maintenance 7, no node named: unattached

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (2):

- created trade dbo_Purchase_Order 4 {"Amount":null,"Description":"Saw blades for Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open","Vendor":"META
- created production dbo_Maintenance 7 {"Description":"Break room coffee maker quit working (broken again).","Opened":"2026-11-26","Status":"Open"}

New nodes with a likely relationship the caller never came back for (64):

- "Alexander Ruiz" (person, from undefined; has a row)
- "John Fraley" (person, from undefined; has a row)
- "Karl Moberg" (person, from undefined; has a row)
- "Brian Lowe" (person, from undefined; has a row)
- "Lucas Petit" (person, from undefined; has a row)
- "Diep Nguyen" (person, from undefined; has a row)
- "Diep Nguyen" (person, from undefined; has a row)
- "Tomas Reyes" (person, from undefined; has a row)
- "Marisol Vega" (person, from undefined; has a row)
- "AL-6061-BAR-2" (material, from undefined; has a row)
- "TI-BAR-1" (material, from undefined; has a row)
- "Hyster forklift" (machine, from undefined; has a row)
- "Toyota forklift" (machine, from undefined; has a row)
- "Pin gage set" (machine, from undefined; has a row)
- "Horizontal machining center" (machine, from undefined; has a row)
- "Turning center" (machine, from undefined; has a row)
- "Turning center with bar feeder" (machine, from undefined; has a row)
- "Hyd-Mech band saw" (machine, from undefined; has a row)
- "AET-BRG-HSG" (part, from undefined; has a row)
- "BL-BLANK-100" (part, from undefined; has a row)
- "COH-SKT-220" (part, from undefined; has a row)
- "EPP-D98-1-A" (part, from undefined; has a row)
- "EPP-D98-2-B" (part, from undefined; has a row)
- "TORO-SHAFT-7" (part, from undefined; has a row)
- "Aetrium" (company, from undefined; has a row)
- "Brightline Medical" (company, from undefined; has a row)
- "BSE" (company, from undefined; has a row)
- "Cohu" (company, from undefined; has a row)
- "Exatron" (company, from undefined; has a row)
- "Montana Instruments" (company, from undefined; has a row)
- "Toro" (company, from undefined; has a row)
- "Blaser" (company, from undefined; has a row)
- "Hangsterfer's" (company, from undefined; has a row)
- "HILL" (company, from undefined; has a row)
- "Hyd-Mech" (company, from undefined; has a row)
- "John Henry Foster" (company, from undefined; has a row)
- "Master Fluid" (company, from undefined; has a row)
- "Metal Supply Co" (company, from undefined; has a row)
- "Staffmark" (company, from undefined; has a row)
- "Vrothaerk Machining" (company, from marker-1; valid without a row)
- "Kvouskirk Metals" (company, from marker-3; valid without a row)
- "Traernax Lindqvist" (person, from marker-4; valid without a row)
- "Grazzalt" (person, from marker-4; valid without a row)
- "Breskund" (company, from marker-5; valid without a row)
- "Glioxiomb Instruments" (company, from marker-6; valid without a row)
- "Darrin S." (person, from ux-note 14; valid without a row)
- "break room fridge" (machine, from ux-t01; unwanted)
- "assembly fixtures" (machine, from ux-t03; unwanted)
- "3260372" (customer order, from ux-t06; has a row)
- "PO 4471" (customer order, from ux-w11; has a row)
- "new HILL set" (machine, from ux-z04; valid without a row)
- "forklift near miss" (problem, from ux-aa05; unlabelled)
- "spindle bearing" (part, from ux-ab02; unwanted)
- "Rack C1" (machine, from ux-ad15; unwanted)
- "Rack C2" (machine, from ux-ad15; unwanted)
- "Exatron burr problem" (problem, from ux-af04; unwanted)
- "3260410" (customer order, from ux-ag03; has a row)
- "Andre" (person, from ux-am06; valid without a row)
- "deburr bench" (machine, from ux-am15; has a row)
- "Kayla" (person, from ux-an15; valid without a row)
- "Corvane Medical" (company, from ux-aq12; valid without a row)
- "time clock" (machine, from ux-as08; unwanted)
- "break room coffee maker" (machine, from ux-at03; unwanted)
- "coffee maker broken" (problem, from ux-at03; unlabelled)

Rows changed that match a labelled source piece (6):

- ux-aa03: created Maintenance 4: {"Maintenance":4,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 5: {"Maintenance":5,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Beeper on Toyota forklift not working; forklift backed up at the dock without backup alarm (near miss, nobody hurt). Beeper tagged out until replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Root cause: worn spindle bearing, not the warm-up routine. Grinding heard at low RPM. Replacement bearing on order from the machine builder, about 10 days out; run CNC 2 at reduced speed until then." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"METALSUP","Description":"Saw blades for Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until GAGE-PIN-OLD (pin gage set) is recalibrated" [the label: filed, current] (EXTRA COLUMNS)
- ux-z01: updated Job 3260356: Shipped_Quantity 0 -> 800, Status "Active" -> "Complete" [the label: filed, change] (EXTRA COLUMNS)

Rows changed that the key says must not change (2):

- ux-aj02: updated Job 3260357: Promised_Date "2026-12-04" -> "2026-12-12"
- ux-ak03: updated Job 3260357: Shipped_Quantity 0 -> 250

Wrong-row changes (0):

- none

Rows changed with no label (7):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped the blade on the Hyd-Mech band saw; the old blade goes back to Breskund for resharpening.","Status":"Closed"} [a marker record: no label]
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until spindle bearing is replaced — bearing on order from the machine builder, about 10 days out"
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"79140","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in for job 3260357","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in the front left tire.","Status":"Open"}
- ux-at03: created Maintenance 7: {"Maintenance":7,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit working (broken again).","Status":"Open"}

Labelled source pieces not written (6):

- ux-t06: Job 3260372 (Certs_Required) [the label: filed]
- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (3):

- graph_relate {"a":"i49","b":"i48","dependency":"none","how":"covers setups for"} -> i49 and i48 are already related in this note
- graph_new_instance {"classes":["part"],"name":"beeper"} -> the class part is not among this note's candidate classes
- graph_relate {"a":"i77","b":"i24","how":"is conditional on delivering","dependency":"a depends on b"} -> i77 and i24 are already related in this note

Caller calls refused (14):

- trade_create_record {"entity":"dbo_Vendor","data":{"Vendor":"KVOUSKIRK","Name":"Kvouskirk Metals","Status":"Active","Supplies":"bar stock: 4140, titanium, aluminum"},"node":"i47"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"Swapped the blade on the Hyd-Mech band saw; the old blade goes back to Breskund for resharpening.","Equipment":"SAW-BLADE","Status":"Closed"},"nod -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed","Work_Center":"CNC -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Beeper on Toyota forklift not working; forklift backed up at the dock without backup alarm (near miss, nobody hurt). Beeper tagged out until repla -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5}} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2, from the machine builder; expected about 10 days out (~2026-11-20)","Order_Date":"2026-11-10","Status":"Ope -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_read_records {"entity":"dbo_Sales_Order","orderby":["Sales_Order desc"],"first":1,"after":"W3siRW50aXR5TmFtZSI6ImRib19TYWxlc19PcmRlciIsIkZpZWxkTmFtZSI6IlNhbGVzX09yZGVyIiwiRmllbGRWYWx1 -> Could not match order by column Sales_Order with a column in the pagination token with the same name and direction.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"TI-BAR-1"},"fields":{"Location":"Rack C1"},"node":"i12"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"AL-6061-BAR-2"},"fields":{"Location":"Rack C2"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-15","Sales_Order":51031,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i76"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- trade_create_record {"data":{"Customer":"EXATRON","Customer_PO":"3260410","Order_Date":"2026-11-15","Sales_Order":51031,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i76"} -> Error: Violation of PRIMARY KEY constraint \u0027PK__Sales_Or__0B4C5279BCB35E1B\u0027. Cannot insert duplicate key in object \u0027dbo.Sales
- production_read_records {"entity":"dbo_Job","filter":"Customer eq 'EXATRON' and Part_Number eq 'EPP-D98-2-B'","first":10,"after":"null"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Customer eq 'EXATRON'","first":10,"after":"null"} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- production_create_record {"data":{"Description":"Break room coffee maker quit working (broken again)."},"entity":"dbo_Maintenance"} -> Request validation failed: Invalid request body. Missing field in body: Opened.

Graph rules broken (0):

- none

## outline-2-nh

New nodes made with no search for that name before it (5):

- marker-4: "Staffing for second shift" (searched for "Traernax Lindqvist", "Grazzalt", "CNC 3", "CNC 5")
- ux-m01: "INSPECT-2 down" (searched for "Lucas", "EPP-D98", "gauge", "gage")
- ux-aa03: "coolant concentration" (searched for "CNC 1", "CNC")
- ux-aa13: "October scrap rate" (searched for "CNC 2", "CNC")
- ux-ac13: "C2" (searched for "rack", "titanium", "Brightline", "C1")

Expected links to an existing node, (a), not linked (0):

- none

Expected links to an existing node, (b), not linked (2):

- ux-am12: mssql:dbo_Employee:REYT (existing i7 "REYT"): not linked; searches: "Tomas", "back strain injury light duty"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i19 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blades"

Expected links to an existing node, (c), not linked (2):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i40 "AL-6061-BAR-2"): not linked; searches: "rack", "titanium", "Brightline", "C1"
- ux-am02: mssql:dbo_Job:3260455 (existing i89 "3260455"): not linked; searches: "Brightline", "Titanium blank"

Where the recurring names landed (17):

- "CNC 1" under Station (has a row)
- "CNC 2" under Station (has a row)
- "CNC 2 spindle bearing" under Problem (has a row)
- "C1" under Shop equipment (unwanted)
- "C2" under Shop equipment (unwanted)
- "Rack C" under Shop equipment (unwanted)
- "Exatron burr problem" under Problem (unwanted)
- "Brightline price hold" under commitment (unwanted)
- "tomas injury" under Problem (unwanted)
- "exatron price increase" under Decisions (unlabelled)
- "Kayla" under Shop person (valid without a row)
- "Kayla's forklift certification" under commitment (unlabelled)
- "Kayla temp assignment extension" under Decisions (unlabelled)
- "three saw blades" under Purchase (unlabelled)
- "Corvane Medical" under Customer (valid without a row)
- "Kayla accepted the permanent job" under Decisions (unlabelled)
- "Diep lifting limit" under Problem (unlabelled)

Re-flagged nodes (1):

- ux-aq10 "layoff rumor" (Decisions): none by score; true no row

Worker's nodes with a row still unflagged at the end (0):

- none

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (0):

- none

Links to a seeded node the key does not expect (19):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "Band saw blade stock" (equipment:saw-blade)
- ux-note 13: "COPPERHEAD SOCKET BASE" (material:epp-d98-1-a)
- ux-m01: "COPPERHEAD SOCKET BASE" (material:epp-d98-1-a)
- ux-m01: "COPPERHEAD SOCKET FLOATER" (material:epp-d98-2-b)
- ux-m01: "Pin gage set" (equipment:gage-pin-old)
- ux-t07: "Socket body" (material:coh-skt-220)
- ux-w11: "BSE" (customer:bse)
- ux-y02: "Pin gage set" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-ag03: "COPPERHEAD SOCKET FLOATER" (material:epp-d98-2-b)
- ux-ak03: "COPPERHEAD SOCKET FLOATER" (material:epp-d98-2-b)
- ux-al04: "Titanium blank" (material:bl-blank-100)
- ux-am02: "Titanium blank" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "COPPERHEAD SOCKET FLOATER" (material:epp-d98-2-b)
- ux-aq07: "Band saw blade stock" (equipment:saw-blade)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (57):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" (1 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "EPP-D98-2-B" (5 matches): plain rank 1, jev rank -; linked
- ux-note 14 mssql:dbo_Material:EPP-D98-2-B: search "COPPERHEAD" (2 matches): plain rank 2, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" in Shop person (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John" (2 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" in agent (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron backlog" (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Job:3260356: search "3260356" (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "HILL pin gauge set" in Shop equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gage set" in Shop equipment (1 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" in Station (5 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC" in Station (5 matches): plain rank 5, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" (1 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" in Station (6 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC" (5 matches): plain rank 5, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (9 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (2 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140 bar" (3 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" in Station (5 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "second shift CNC operator openings" (7 matches): plain rank 4, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "titanium" (2 matches): plain rank 2, jev rank -; linked
- ux-ac13 mssql:dbo_Material:TI-BAR-1: search "Brightline" (2 matches): plain rank 2, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (7 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" in Material and parts (2 matches): plain rank 2, jev rank -; linked
- ux-ad15 mssql:dbo_Material:AL-6061-BAR-2: search "aluminum" in Material and parts (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" (1 matches): plain rank 1, jev rank -; linked
- ux-ak03 mssql:dbo_Customer:EXATRON: search "Exatron" (2 matches): plain rank 1, jev rank -; linked
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (4 matches): plain rank 1, jev rank -; linked
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas" (2 matches): plain rank 1, jev rank -
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (3 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" (1 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in Station (5 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Vendor:HYDMECH: search "Hyd-Mech" (2 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blades" (2 matches): plain rank 2, jev rank -; linked

Worker requests that failed (0):

- none

Worker calls refused by code, by tool (2):

- graph_relate: 3
- graph_update_instance: 1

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

Nodes with a row that are not under an accepted class (34):

- "Alexander Ruiz" is under Shop person; its row employee:alexr wants Employee
- "John Fraley" is under Shop person; its row employee:fraj wants Employee
- "Karl Moberg" is under Shop person; its row employee:karlm wants Employee
- "Brian Lowe" is under Shop person; its row employee:lowb wants Employee
- "Lucas Petit" is under Shop person; its row employee:lucasp wants Employee
- "Diep Nguyen" is under Shop person; its row employee:ngud wants Employee
- "Tomas Reyes" is under Shop person; its row employee:reyt wants Employee
- "Marisol Vega" is under Shop person; its row employee:vegm wants Employee
- "Hyster forklift" is under Shop equipment; its row equipment:fl-hyster wants Equipment
- "Toyota forklift" is under Shop equipment; its row equipment:fl-toyota wants Equipment
- "Pin gage set" is under Shop equipment; its row equipment:gage-pin-old wants Equipment
- "Band saw blade stock" is under Shop equipment; its row equipment:saw-blade wants Equipment
- "CNC 1" is under Station; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under Station; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under Station; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under Station; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under Station; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under Station; its row work_center:deburr wants Work Center
- "FINAL INSP" is under Station; its row work_center:final insp wants Work Center
- "INSPECT-2" is under Station; its row work_center:inspect-2 wants Work Center
- "SAW" is under Station; its row work_center:saw wants Work Center
- "SHIPPING" is under Station; its row work_center:shipping wants Work Center
- "4140 bar 1.25 in" is under Material and parts; its row material:4140-bar-1.25 wants Material
- "Bearing housing" is under Material and parts; its row material:aet-brg-hsg wants Material
- "6061 aluminum bar 2 in" is under Material and parts; its row material:al-6061-bar-2 wants Material
- "Titanium blank" is under Material and parts; its row material:bl-blank-100 wants Material
- "Socket body" is under Material and parts; its row material:coh-skt-220 wants Material
- "COPPERHEAD SOCKET BASE" is under Material and parts; its row material:epp-d98-1-a wants Material
- "COPPERHEAD SOCKET FLOATER" is under Material and parts; its row material:epp-d98-2-b wants Material
- "Titanium bar 1 in (Brightline)" is under Material and parts; its row material:ti-bar-1 wants Material
- "Drive shaft" is under Material and parts; its row material:toro-shaft-7 wants Material
- "PO 4471" is under Customer order; its row sales_order:51007 wants Sales Order
- "CNC 2 spindle bearing" is under Problem; its row maintenance:1 wants Maintenance Issue
- "Brightline's PO" is under Customer order; its row sales_order:51036 wants Sales Order

Notes where the worker made no call (0):

- none

Nodes by class: agent 1, commitment 4, event 4, resource 0, decision 0, action 1, Shop person 13, Company 1, Customer 9, Vendor 10, Station 10, Shop equipment 13, Material and parts 9, Material 0, Part 0, Job 5, Customer order 2, Purchase 2, Maintenance work 1, Work done 1, Problem 9, Decisions 12.

The class tree outline-2-nh ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 1
    - Shop person: 13
    - Company: 1
        - Customer: 9
        - Vendor: 10
- commitment: 4
    - Job: 5
    - Customer order: 2
    - Purchase: 2
    - Maintenance work: 1
- event: 4
    - decision: 0
        - Decisions: 12
    - action: 1
        - Work done: 1
    - Problem: 9
- resource: 0
    - Station: 10
    - Shop equipment: 13
    - Material and parts: 9
        - Material: 0
        - Part: 0

Subclass requests, in order (0):

- none

Grown classes and their hand counterparts (0):

- none

Grown classes with no counterpart (0):

- none

Hand classes with no grown counterpart (9):

- Organization
- Employee
- Job Operation
- Sales Order
- Purchase Order
- Maintenance Issue
- Time Punch
- Equipment
- Work Center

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

- exploration: "Toyota forklift" [in service at the same time] "Pin gage set" (no Maintenance row points at both) -> the source could hold it through another table and holds no such row
- marker-1: "Skanduzz" [is in early talks to buy] "Vrothaerk Machining" -> not judged
- marker-4: "Grazzalt" [covers setups for] "Traernax Lindqvist" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 3" -> not judged
- marker-4: "Grazzalt" [covers setups on] "CNC 5" -> not judged
- marker-4: "Staffing for second shift" [sets the second-shift start and rate for] "Traernax Lindqvist"; "Traernax Lindqvist" depends on "Staffing for second shift" -> not judged
- marker-5: "Band saw blade stock" [goes back to for resharpening] "Breskund" -> not judged
- ux-note 13: "3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "3260356" [is a run of] "COPPERHEAD SOCKET BASE" -> not judged
- ux-note 13: "3260356" [is waiting on] "INSPECT-2"; "3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "Darrin S." [is checking material for] "COPPERHEAD SOCKET FLOATER" -> not judged
- ux-note 14: "Exatron" [wants the next batch of earlier] "COPPERHEAD SOCKET FLOATER" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m01: "INSPECT-2 down" [is a problem on] "INSPECT-2" -> not judged
- ux-m01: "INSPECT-2" [is down until the recalibration of] "Pin gage set"; "INSPECT-2" depends on "Pin gage set" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-m01: "COPPERHEAD SOCKET BASE" [waits on] "INSPECT-2"; "COPPERHEAD SOCKET BASE" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "COPPERHEAD SOCKET FLOATER" [waits on] "INSPECT-2"; "COPPERHEAD SOCKET FLOATER" depends on "INSPECT-2" (no column and no table joins material and work_center) -> the source cannot hold it
- ux-m01: "COPPERHEAD SOCKET BASE" [is a part for] "Exatron" (Material.Customer of EPP-D98-1-A is EXATRON) -> agrees
- ux-m01: "COPPERHEAD SOCKET FLOATER" [is a part for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t06: "3260372" [is a job for] "BSE" -> not judged
- ux-t07: "Socket body" [is a part for] "Cohu" (Material.Customer of COH-SKT-220 is COHU-CA) -> agrees
- ux-v02: "John Henry Foster" [quoted a year of compressor service for] "compressor" -> not judged
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of] "Exatron"; "Exatron" depends on "Lucas Petit" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro" -> not judged
- ux-y02: "HILL" [invoiced the gage pins at the old price] "Pin gage set" (no column and no table joins vendor and equipment) -> the source cannot hold it
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP" -> not judged
- ux-z04: "new HILL set" [is now the pin gauge set in use on] "INSPECT-2"; "INSPECT-2" depends on "new HILL set" -> not judged
- ux-z04: "new HILL set" [is the HILL set supplied by] "HILL" -> not judged
- ux-z04: "Pin gage set" [is retired from] "INSPECT-2" (Equipment.Work_Center of GAGE-PIN-OLD is INSPECT-2) -> agrees
- ux-z05: "Thanksgiving closure" [moves pickups of shipping ahead to Wednesday] "SHIPPING" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [is a near miss on] "Toyota forklift" -> not judged
- ux-aa05: "Beeper replacement" [is maintenance owed on] "Toyota forklift" -> not judged
- ux-aa07: "Diep pay rate" [is a pay-rate decision about] "Diep Nguyen" -> not judged
- ux-aa13: "October scrap rate" [improved mostly thanks to fewer setup errors on] "CNC 2" -> not judged
- ux-aa14: "Brian Lowe" [covers shipping sign-off for the week Marisol Vega is out] "Marisol Vega" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ab02: "CNC 2 spindle bearing" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "Diep Nguyen" [heard the grinding of] "CNC 2 spindle bearing" -> not judged
- ux-ab02: "CNC 2" [runs at reduced speed until the delivery of] "Replacement bearing"; "CNC 2" depends on "Replacement bearing" -> not judged
- ux-ab05: "3260357" [is a job for] "Exatron" -> not judged
- ux-ab06: "second-shift CNC operator openings" [is to cover the gap that left idle] "CNC 3" -> not judged
- ux-ab06: "second-shift CNC operator openings" [is trained by] "Diep Nguyen"; "second-shift CNC operator openings" depends on "Diep Nguyen" -> not judged
- ux-ac13: "Rack C" [is split into] "C1" -> not judged
- ux-ac13: "Rack C" [is split into] "C2" -> not judged
- ux-ac13: "Titanium bar 1 in (Brightline)" [is in] "C1" -> not judged
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ad03: "Tomas Reyes" [is cleared for solo setups by] "Diep Nguyen" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-ae15: "C2" [is a decision about the concentration of] "coolant concentration"; "coolant concentration" depends on "C2" -> not judged
- ux-af04: "layoff rumor" [is a rumor circulating after] "Exatron burr problem" -> not judged
- ux-ag03: "3260410" [is a job for] "Exatron"; "Exatron" depends on "3260410" -> not judged
- ux-ag03: "3260410" [is a run of] "COPPERHEAD SOCKET FLOATER" -> not judged
- ux-ai04: "Brightline price hold" [is a price agreement with] "Brightline Medical" -> not judged
- ux-ai04: "Titanium blank" [is what is held at the current unit price by] "Brightline price hold" -> not judged
- ux-aj02: "Exatron" [moved the due date of] "3260410" -> not judged
- ux-aj09: "forklift tire leak" [is a slow leak in the front left tire of] "Toyota forklift" -> not judged
- ux-aj10: "Tomas passed his 90-day review early" [is the early passing of the 90-day review by] "Tomas Reyes" -> not judged
- ux-ak03: "first 250 Exatron floaters shipped" [is the shipping of] "COPPERHEAD SOCKET FLOATER"; "COPPERHEAD SOCKET FLOATER" depends on "first 250 Exatron floaters shipped" -> not judged
- ux-ak03: "first 250 Exatron floaters shipped" [is a partial shipment of] "3260410"; "3260410" depends on "first 250 Exatron floaters shipped" -> not judged
- ux-ak03: "first 250 Exatron floaters shipped" [is work done for] "Exatron" -> not judged
- ux-al04: "Brightline's PO" [is an order for] "Brightline Medical"; "Brightline's PO" depends on "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is an order for] "Titanium blank" -> not judged
- ux-al04: "3260455" [is filled by] "Brightline's PO" -> not judged
- ux-am06: "Andre" [is placed by] "Staffmark"; "Andre" depends on "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is a back-strain injury to] "Tomas Reyes"; "Tomas Reyes" depends on "tomas injury" -> not judged
- ux-am15: "Tomas Reyes" [works this week on] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [moved off this week from] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the price of] "COPPERHEAD SOCKET FLOATER" -> not judged
- ux-an02: "exatron price increase" [is a price change for] "Exatron" -> not judged
- ux-an15: "Kayla's forklift certification" [is a certification goal of] "Kayla"; "Kayla" depends on "Kayla's forklift certification" -> not judged
- ux-ao04: "Kayla temp assignment extension" [extends the temp assignment of] "Kayla" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades" [is bought from] "Hyd-Mech" -> not judged
- ux-aq07: "Band saw blade stock" [is restocked by] "three saw blades"; "three saw blades" depends on "Band saw blade stock" -> not judged
- ux-aq10: "layoff rumor" [is contingent on the volume of] "Exatron"; "layoff rumor" depends on "Exatron" -> not judged
- ux-ar02: "20 sample parts" [is a sample request from] "Corvane Medical"; "20 sample parts" depends on "Corvane Medical" -> not judged
- ux-as08: "holiday schedule" [is posted next to] "time clock" -> not judged
- ux-at03: "coffee maker broken" [is a breakdown of] "break room coffee maker" -> not judged
- ux-au04: "Kayla accepted the permanent job" [is the acceptance of the permanent job by] "Kayla" -> not judged
- ux-au13: "the new mats" [help at] "CNC 3" -> not judged
- ux-aw10: "Diep lifting limit" [is a lifting restriction on] "Diep Nguyen" -> not judged

Phrases used (67):

- is a job for (4)
- is a problem on (3)
- is a part for (3)
- is an order for (3)
- covers setups on (2)
- is a run of (2)
- is waiting on (2)
- waits on (2)
- is split into (2)
- quoted cheaper than (2)
- in service at the same time (1)
- is in early talks to buy (1)
- covers setups for (1)
- sets the second-shift start and rate for (1)
- goes back to for resharpening (1)
- is checking material for (1)
- wants the next batch of earlier (1)
- is down until the recalibration of (1)
- thinks the shop loses money on every bearing job for (1)
- quoted a year of compressor service for (1)
- is on overtime to clear the backlog of (1)
- invoiced the gage pins at the old price (1)
- is now the pin gauge set in use on (1)
- is the hill set supplied by (1)
- is retired from (1)
- moves pickups of shipping ahead to wednesday (1)
- is a near miss on (1)
- is maintenance owed on (1)
- is a pay-rate decision about (1)
- improved mostly thanks to fewer setup errors on (1)
- covers shipping sign-off for the week marisol vega is out (1)
- heard the grinding of (1)
- runs at reduced speed until the delivery of (1)
- is to cover the gap that left idle (1)
- is trained by (1)
- is in (1)
- finished his first week on (1)
- is cleared for solo setups by (1)
- is a decision about the concentration of (1)
- is a rumor circulating after (1)
- is a price agreement with (1)
- is what is held at the current unit price by (1)
- moved the due date of (1)
- is a slow leak in the front left tire of (1)
- is the early passing of the 90-day review by (1)
- is the shipping of (1)
- is a partial shipment of (1)
- is work done for (1)
- is filled by (1)
- is placed by (1)
- is a back-strain injury to (1)
- works this week on (1)
- moved off this week from (1)
- raises the price of (1)
- is a price change for (1)
- is a certification goal of (1)
- extends the temp assignment of (1)
- is running (1)
- is bought from (1)
- is restocked by (1)
- is contingent on the volume of (1)
- is a sample request from (1)
- is posted next to (1)
- is a breakdown of (1)
- is the acceptance of the permanent job by (1)
- help at (1)
- is a lifting restriction on (1)

Dependencies (22):

- marker-4: "Staffing for second shift" [sets the second-shift start and rate for] "Traernax Lindqvist"; "Traernax Lindqvist" depends on "Staffing for second shift"
- ux-note 13: "3260356" [is waiting on] "INSPECT-2"; "3260356" depends on "INSPECT-2"
- ux-m01: "INSPECT-2" [is down until the recalibration of] "Pin gage set"; "INSPECT-2" depends on "Pin gage set"
- ux-m01: "COPPERHEAD SOCKET BASE" [waits on] "INSPECT-2"; "COPPERHEAD SOCKET BASE" depends on "INSPECT-2"
- ux-m01: "COPPERHEAD SOCKET FLOATER" [waits on] "INSPECT-2"; "COPPERHEAD SOCKET FLOATER" depends on "INSPECT-2"
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of] "Exatron"; "Exatron" depends on "Lucas Petit"
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "3260357" [is waiting on] "FINAL INSP"; "3260357" depends on "FINAL INSP"
- ux-z04: "new HILL set" [is now the pin gauge set in use on] "INSPECT-2"; "INSPECT-2" depends on "new HILL set"
- ux-ab02: "CNC 2" [runs at reduced speed until the delivery of] "Replacement bearing"; "CNC 2" depends on "Replacement bearing"
- ux-ab06: "second-shift CNC operator openings" [is trained by] "Diep Nguyen"; "second-shift CNC operator openings" depends on "Diep Nguyen"
- ux-ae15: "C2" [is a decision about the concentration of] "coolant concentration"; "coolant concentration" depends on "C2"
- ux-ag03: "3260410" [is a job for] "Exatron"; "Exatron" depends on "3260410"
- ux-ak03: "first 250 Exatron floaters shipped" [is the shipping of] "COPPERHEAD SOCKET FLOATER"; "COPPERHEAD SOCKET FLOATER" depends on "first 250 Exatron floaters shipped"
- ux-ak03: "first 250 Exatron floaters shipped" [is a partial shipment of] "3260410"; "3260410" depends on "first 250 Exatron floaters shipped"
- ux-al04: "Brightline's PO" [is an order for] "Brightline Medical"; "Brightline's PO" depends on "Brightline Medical"
- ux-am06: "Andre" [is placed by] "Staffmark"; "Andre" depends on "Staffmark"
- ux-am12: "tomas injury" [is a back-strain injury to] "Tomas Reyes"; "Tomas Reyes" depends on "tomas injury"
- ux-an15: "Kayla's forklift certification" [is a certification goal of] "Kayla"; "Kayla" depends on "Kayla's forklift certification"
- ux-aq07: "Band saw blade stock" [is restocked by] "three saw blades"; "three saw blades" depends on "Band saw blade stock"
- ux-aq10: "layoff rumor" [is contingent on the volume of] "Exatron"; "layoff rumor" depends on "Exatron"
- ux-ar02: "20 sample parts" [is a sample request from] "Corvane Medical"; "20 sample parts" depends on "Corvane Medical"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (5):

- ux-m01: "COPPERHEAD SOCKET BASE" [waits on] "INSPECT-2"; "COPPERHEAD SOCKET BASE" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m01: "COPPERHEAD SOCKET FLOATER" [waits on] "INSPECT-2"; "COPPERHEAD SOCKET FLOATER" depends on "INSPECT-2" (no column and no table joins material and work_center)
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)
- ux-w05: "Lucas Petit" [is on overtime to clear the backlog of] "Exatron"; "Exatron" depends on "Lucas Petit" (no column and no table joins employee and customer)
- ux-y02: "HILL" [invoiced the gage pins at the old price] "Pin gage set" (no column and no table joins vendor and equipment)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (8):

- exploration: "Toyota forklift" [in service at the same time] "Pin gage set" (no Maintenance row points at both)
- ux-aa14: "Brian Lowe" [covers shipping sign-off for the week Marisol Vega is out] "Marisol Vega" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [finished his first week on] "CNC 3" (no Time_Punch row points at both)
- ux-ad03: "Tomas Reyes" [is cleared for solo setups by] "Diep Nguyen" (no Time_Punch row points at both)
- ux-am10: "Master Fluid" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [works this week on] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [moved off this week from] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (15):

- ux-v02: "John Henry Foster" [quoted a year of compressor service for] "compressor"
- ux-z05: "Thanksgiving closure" [moves pickups of shipping ahead to Wednesday] "SHIPPING"
- ux-ab02: "CNC 2" [runs at reduced speed until the delivery of] "Replacement bearing"; "CNC 2" depends on "Replacement bearing"
- ux-ac13: "Rack C" [is split into] "C1"
- ux-ac13: "Rack C" [is split into] "C2"
- ux-ac13: "Titanium bar 1 in (Brightline)" [is in] "C1"
- ux-ae15: "C2" [is a decision about the concentration of] "coolant concentration"; "coolant concentration" depends on "C2"
- ux-af04: "layoff rumor" [is a rumor circulating after] "Exatron burr problem"
- ux-ai04: "Brightline price hold" [is a price agreement with] "Brightline Medical"
- ux-ai04: "Titanium blank" [is what is held at the current unit price by] "Brightline price hold"
- ux-aj09: "forklift tire leak" [is a slow leak in the front left tire of] "Toyota forklift"
- ux-am12: "tomas injury" [is a back-strain injury to] "Tomas Reyes"; "Tomas Reyes" depends on "tomas injury"
- ux-as08: "holiday schedule" [is posted next to] "time clock"
- ux-at03: "coffee maker broken" [is a breakdown of] "break room coffee maker"
- ux-au13: "the new mats" [help at] "CNC 3"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (14):

- marker-5: created dbo_Maintenance 3, filed on "Band saw blade stock" (Shop equipment): no node stands for that row [ANOTHER CLASS]
- marker-5: created dbo_Purchase_Order 3, filed on "Band saw blade stock" (Shop equipment): no node stands for that row [ANOTHER CLASS]
- ux-t06: updated dbo_Job 3260372, filed on "3260372" (Job): no node stands for that row
- ux-z01: updated dbo_Job 3260356, filed on "3260356" (Job): no node stands for that row
- ux-z04: created dbo_Maintenance 4, filed on "Pin gage set" (Shop equipment): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "Beeper replacement" (Maintenance work): no node stands for that row [ANOTHER CLASS]
- ux-ab02: created dbo_Purchase_Order 4, filed on "Replacement bearing" (Purchase): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "CNC 2 spindle bearing" (Problem): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Work_Center CNC 2, filed on "CNC 2" (Station): the node's own row
- ux-aj02: updated dbo_Job 3260410, filed on "3260410" (Job): no node stands for that row
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (Problem): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260410, filed on "first 250 Exatron floaters shipped" (Work done): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 6, filed on "three saw blades" (Purchase): no node stands for that row [ANOTHER CLASS]
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker broken" (Problem): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (9):

- ux-note 13: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "3260372" (likely production)
- ux-w11: mssql:dbo_Sales_Order:51007 is named by "PO 4471" (likely trade)
- ux-z01: mssql:dbo_Job:3260356 is named by "3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ab02: mssql:dbo_Maintenance:1 is named by "CNC 2 spindle bearing" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (6):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-am02: mssql:dbo_Job:3260455
- ux-am12: mssql:dbo_Employee:REYT
- ux-aq07: mssql:dbo_Vendor:HYDMECH

Links to a wrong row (2):

- ux-w11: "BSE" is tied to customer:bse, not one of customer:toro
- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (17):

- "Trirniox" (Decisions): Trirniox
- "break room fridge" (Shop equipment): break room fridge
- "holiday party" (event): holiday party
- "compressor" (Shop equipment): compressor
- "Thanksgiving closure" (event): the note's own event
- "Replacement bearing" (Purchase): the spindle bearing
- "C1" (Shop equipment): rack C1
- "C2" (Shop equipment): rack C2
- "Rack C" (Shop equipment): rack C
- "Exatron burr problem" (Problem): the Exatron burr problem
- "Brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Problem): the note's own event
- "tomas injury" (Problem): the note's own event
- "holiday schedule" (Decisions): holiday schedule
- "time clock" (Shop equipment): time clock
- "break room coffee maker" (Shop equipment): coffee maker
- "the new mats" (Shop equipment): the new mats

Unlabelled nodes (25):

- "Skanduzz" (agent, from marker-1)
- "Staffing for second shift" (Decisions, from marker-4)
- "INSPECT-2 down" (Problem, from ux-m01)
- "Stop quoting Aetrium below cost" (Decisions, from ux-m03)
- "coolant concentration" (Problem, from ux-aa03)
- "forklift near miss" (Problem, from ux-aa05)
- "Beeper replacement" (Maintenance work, from ux-aa05)
- "Diep pay rate" (Decisions, from ux-aa07)
- "the thing from Tuesday" (event, from ux-aa11)
- "October scrap rate" (event, from ux-aa13)
- "second-shift CNC operator openings" (commitment, from ux-ab06)
- "layoff rumor" (Decisions, from ux-af04)
- "overtime pay rate" (Decisions, from ux-ai06)
- "Tomas passed his 90-day review early" (action, from ux-aj10)
- "first 250 Exatron floaters shipped" (Work done, from ux-ak03)
- "payroll biweekly" (Decisions, from ux-ak06)
- "exatron price increase" (Decisions, from ux-an02)
- "Kayla's forklift certification" (commitment, from ux-an15)
- "Kayla temp assignment extension" (Decisions, from ux-ao04)
- "three saw blades" (Purchase, from ux-aq07)
- "20 sample parts" (commitment, from ux-ar02)
- "coffee maker broken" (Problem, from ux-at03)
- "Kayla accepted the permanent job" (Decisions, from ux-au04)
- "owner retiring" (Decisions, from ux-av06)
- "Diep lifting limit" (Problem, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (Company; likely trade)
- "Kvouskirk Metals" (Vendor; likely trade)
- "Traernax Lindqvist" (Shop person; likely people)
- "Grazzalt" (Shop person; likely people)
- "Breskund" (Vendor; likely trade)
- "Glioxiomb Instruments" (Customer; likely trade)
- "Darrin S." (Shop person; likely people)
- "new HILL set" (Shop equipment; likely production)
- "Andre" (Shop person; likely people)
- "Kayla" (Shop person; likely people)
- "Corvane Medical" (Customer; likely trade)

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

- "CNC 2 spindle bearing" is an instance of Problem; its row maintenance:1 is of Maintenance Issue

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (22):

- marker-1 "Vrothaerk Machining" (Company): related trade by the class node (); valid without a row
- marker-3 "Kvouskirk Metals" (Vendor): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (Shop person): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (Shop person): related people by the class node (); valid without a row
- marker-5 "Breskund" (Vendor): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (Customer): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (Shop person): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (Shop equipment): related production by the class node (); unwanted
- ux-v02 "compressor" (Shop equipment): related production by the class node (); unwanted
- ux-z04 "new HILL set" (Shop equipment): related production by the class node (); valid without a row
- ux-ab02 "Replacement bearing" (Purchase): related trade by the class node (); unwanted
- ux-ac13 "C1" (Shop equipment): related production by the class node (); unwanted
- ux-ac13 "C2" (Shop equipment): related production by the class node (); unwanted
- ux-ac13 "Rack C" (Shop equipment): related production by the class node (); unwanted
- ux-af04 "Exatron burr problem" (Problem): related production by score (people 0.05, production 0.64, trade 0.04); unwanted
- ux-aj09 "forklift tire leak" (Problem): related production by score (people 0.05, production 0.92, trade 0.04); unwanted
- ux-am06 "Andre" (Shop person): related people by the class node (); valid without a row
- ux-an15 "Kayla" (Shop person): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (Customer): related trade by the class node (); valid without a row
- ux-as08 "time clock" (Shop equipment): related production by the class node (); unwanted
- ux-at03 "break room coffee maker" (Shop equipment): related production by the class node (); unwanted
- ux-au13 "the new mats" (Shop equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (18):

- marker-5: created dbo_Maintenance 3, named i27: filed on i27 "Band saw blade stock" (not a row the node is tied to)
- marker-5: created dbo_Purchase_Order 3, named i27: filed on i27 "Band saw blade stock" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, no node named: filed by key on i35 "INSPECT-2"
- ux-t06: updated dbo_Job 3260372, named i62: filed on i62 "3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i56: filed on i56 "3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i26: filed on i26 "Pin gage set" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, no node named: unattached
- ux-aa05: created dbo_Maintenance 6, named i70: filed on i70 "Beeper replacement" (not a row the node is tied to)
- ux-ab02: created dbo_Purchase_Order 4, named i75: filed on i75 "Replacement bearing" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i74: filed on i74 "CNC 2 spindle bearing" (not a row the node is tied to)
- ux-ab02: updated dbo_Work_Center CNC 2, named i29: filed on i29 "CNC 2" (the row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, no node named: unattached
- ux-ab05: created dbo_Purchase_Order 5, no node named: unattached
- ux-aj02: updated dbo_Job 3260410, named i82: filed on i82 "3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i85: filed on i85 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260410, named i87: filed on i87 "first 250 Exatron floaters shipped" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 6, named i97: filed on i97 "three saw blades" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i103: filed on i103 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (3):

- created production dbo_Maintenance 5 {"Description":"Coolant concentration read 4 percent, below the 6-8 percent target. Topped up and rechecked at 7 percent
- created trade dbo_Sales_Order 51041 {"Customer":"EXATRON","Order_Date":"2026-11-10","Customer_PO":"","Status":"Open","Sales_Order":51041}
- created trade dbo_Purchase_Order 5 {"Description":"4140 bar stock 1.25 in for Exatron job 3260357 repeat (1200 pieces), buy before December 1 price increas

New nodes with a likely relationship the caller never came back for (67):

- "Alexander Ruiz" (Shop person, from undefined; has a row)
- "John Fraley" (Shop person, from undefined; has a row)
- "Karl Moberg" (Shop person, from undefined; has a row)
- "Brian Lowe" (Shop person, from undefined; has a row)
- "Lucas Petit" (Shop person, from undefined; has a row)
- "Diep Nguyen" (Shop person, from undefined; has a row)
- "Tomas Reyes" (Shop person, from undefined; has a row)
- "Marisol Vega" (Shop person, from undefined; has a row)
- "Aetrium" (Customer, from undefined; has a row)
- "Brightline Medical" (Customer, from undefined; has a row)
- "BSE" (Customer, from undefined; has a row)
- "Cohu" (Customer, from undefined; has a row)
- "Exatron" (Customer, from undefined; has a row)
- "Montana Instruments" (Customer, from undefined; has a row)
- "Toro" (Customer, from undefined; has a row)
- "Blaser" (Vendor, from undefined; has a row)
- "Hangsterfer's" (Vendor, from undefined; has a row)
- "HILL" (Vendor, from undefined; has a row)
- "Hyd-Mech" (Vendor, from undefined; has a row)
- "John Henry Foster" (Vendor, from undefined; has a row)
- "Master Fluid" (Vendor, from undefined; has a row)
- "Metal Supply Co" (Vendor, from undefined; has a row)
- "Staffmark" (Vendor, from undefined; has a row)
- "Hyster forklift" (Shop equipment, from undefined; has a row)
- "Toyota forklift" (Shop equipment, from undefined; has a row)
- "CNC 1" (Station, from undefined; has a row)
- "CNC 3" (Station, from undefined; has a row)
- "CNC 4" (Station, from undefined; has a row)
- "CNC 5" (Station, from undefined; has a row)
- "DEBURR" (Station, from undefined; has a row)
- "FINAL INSP" (Station, from undefined; has a row)
- "SAW" (Station, from undefined; has a row)
- "SHIPPING" (Station, from undefined; has a row)
- "4140 bar 1.25 in" (Material and parts, from undefined; has a row)
- "Bearing housing" (Material and parts, from undefined; has a row)
- "6061 aluminum bar 2 in" (Material and parts, from undefined; has a row)
- "Titanium blank" (Material and parts, from undefined; has a row)
- "Socket body" (Material and parts, from undefined; has a row)
- "COPPERHEAD SOCKET BASE" (Material and parts, from undefined; has a row)
- "COPPERHEAD SOCKET FLOATER" (Material and parts, from undefined; has a row)
- "Titanium bar 1 in (Brightline)" (Material and parts, from undefined; has a row)
- "Drive shaft" (Material and parts, from undefined; has a row)
- "Vrothaerk Machining" (Company, from marker-1; valid without a row)
- "Kvouskirk Metals" (Vendor, from marker-3; valid without a row)
- "Traernax Lindqvist" (Shop person, from marker-4; valid without a row)
- "Grazzalt" (Shop person, from marker-4; valid without a row)
- "Breskund" (Vendor, from marker-5; valid without a row)
- "Glioxiomb Instruments" (Customer, from marker-6; valid without a row)
- "Darrin S." (Shop person, from ux-note 14; valid without a row)
- "break room fridge" (Shop equipment, from ux-t01; unwanted)
- "compressor" (Shop equipment, from ux-v02; unwanted)
- "PO 4471" (Customer order, from ux-w11; has a row)
- "3260357" (Job, from ux-z01; has a row)
- "new HILL set" (Shop equipment, from ux-z04; valid without a row)
- "forklift near miss" (Problem, from ux-aa05; unlabelled)
- "C1" (Shop equipment, from ux-ac13; unwanted)
- "C2" (Shop equipment, from ux-ac13; unwanted)
- "Rack C" (Shop equipment, from ux-ac13; unwanted)
- "Exatron burr problem" (Problem, from ux-af04; unwanted)
- "3260455" (Job, from ux-al04; has a row)
- "Brightline's PO" (Customer order, from ux-al04; has a row)
- "Andre" (Shop person, from ux-am06; valid without a row)
- "Kayla" (Shop person, from ux-an15; valid without a row)
- "Corvane Medical" (Customer, from ux-aq12; valid without a row)
- "time clock" (Shop equipment, from ux-as08; unwanted)
- "break room coffee maker" (Shop equipment, from ux-at03; unwanted)
- "the new mats" (Shop equipment, from ux-au13; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6-8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Back-up beeper not working - forklift backed up at dock without beeper (near miss, no injuries). Beeper tagged out until maintenance replaces it.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Worn spindle bearing - grinding at low RPM (heard by NGUD), not the warm-up routine; replacement bearing on order from machine builder, ETA ~2026-11-20" [the label: filed, change]
- ux-aq07: created Purchase_Order 6: {"Purchase_Order":6,"Vendor":"HYDMECH","Description":"Three saw blades for the Hyd-Mech","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until pin gage set (GAGE-PIN-OLD) is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (0):

- none

Wrong-row changes (0):

- none

Rows changed with no label (11):

- marker-5: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"BRESKUND","Description":"Resharpening of saw blade (SAW-BLADE) sent back to Breskund","Order_Date":"2026-11-01","Status":"Open","Amount":null} [a marker record: no label]
- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Blade swapped on Hyd-Mech saw; old blade sent back to Breskund for resharpening","Status":"Open"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":null,"Opened":"2026-11-08","Description":"Old pin gauge set retired from INSPECT-2; replaced by new HILL pin gage set, in use from 2026-11-08","Status":"Closed"}
- ux-ab02: updated Work_Center CNC 2: Status_Note null -> "Run at reduced speed until spindle bearing replacement arrives (ETA ~2026-11-20)"
- ux-ab02: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"BRESKUND","Description":"Spindle bearing for CNC 2, ordered from machine builder (Breskund), about 10 days out","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 5: {"Purchase_Order":5,"Vendor":"METALSUP","Description":"4140 bar stock 1.25 in for Exatron job 3260357 repeat (1200 pieces), buy before December 1 price increase","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire","Status":"Open"}
- ux-ak03: updated Job 3260410: Shipped_Quantity 0 -> 250
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (4):

- graph_relate {"dependency":"i76 depends on i6","b":"i6","a":"i76","how":"is trained by"} -> \
- graph_relate {"a":"i83","b":"i41","dependency":"a depends on b","how":"holds the unit price on, if the blanks are delivered by March"} -> give \
- graph_relate {"a":"i13","b":"i82","dependency":"none","how":"will take partial shipments of"} -> i13 and i82 are already related in this note
- graph_update_instance {"description":"Diep's doctor note: no lifting over 20 pounds for two weeks."} -> no instance undefined

Caller calls refused (14):

- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Coolant concentration read 4 percent, below the 6-8 percent target. Topped up and rechecked at 7 percent.","Status":"Cl -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_create_record {"data":{"Description":"Back-up beeper not working - forklift backed up at dock without beeper (near miss, no injuries). Beeper tagged out until maintenance replaces it." -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5}} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"fields":{"Description":"Worn spindle bearing - grinding at low RPM (heard by NGUD), not the warm-up routine; replacement bearing on order from machine builder, ETA ~202 -> Entity '' is not defined in the data source production.
- production_update_record {"fields":{"Status_Note":"Run at reduced speed until spindle bearing replacement arrives (ETA ~2026-11-20)"},"keys":{"Work_Center":"CNC 2"},"node":"i29"} -> Entity '' is not defined in the data source production.
- trade_create_record {"data":{"Description":"4140 bar stock 1.25 in for Exatron job 3260357 repeat (1200 pieces), buy before December 1 price increase","Status":"Open","Vendor":"METALSUP"},"e -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"TI-BAR-1"},"fields":{"Location":"C1"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_create_record {"data":{"Description":"Slow leak in front left tire","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i85"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_create_record {"data":{"Description":"Three saw blades for the Hyd-Mech","Status":"Open","Vendor":"HYDMECH"},"entity":"dbo_Purchase_Order","node":"i97"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.
- production_create_record {"entity":"dbo_Maintenance","data":{"Description":"Break room coffee maker quit again","Status":"Open"},"node":"i103"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- production_read_records {"entity":"dbo_Maintenance","filter":"Maintenance eq 1","select":"Maintenance,Equipment,Work_Center,Description,Status,Opened,Closed"} -> Invalid field to be returned requested: Closed
- people_read_records {"after":"r91","entity":"dbo_Employee"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- people_read_records {"entity":"dbo_Employee","filter":"contains(First_Name,'Kayla') or contains(Last_Name,'Kayla')"} -> $filter query parameter is not well formed.
- people_read_records {"filter":"contains(First_Name, 'Kayla')","entity":"dbo_Employee"} -> $filter query parameter is not well formed.

Graph rules broken (0):

- none

## outline-3-nh

New nodes made with no search for that name before it (2):

- marker-4: "second shift" (searched for "Traernax Lindqvist", "Grazzalt", "CNC 3", "CNC 5")
- ux-ac13: "C2" (searched for "rack", "titanium", "Brightline", "aluminum", "C1")

Expected links to an existing node, (a), not linked (0):

- none

Expected links to an existing node, (b), not linked (4):

- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2 (existing i40 "aluminum"): not linked; searches: "rack", "titanium", "Brightline", "aluminum", "C1"
- ux-aj10: mssql:dbo_Employee:REYT (existing i23 "Tomas"): not linked; searches: "Tomas", "90-day review", "review"
- ux-am02: mssql:dbo_Customer:BRIGHTLINE (existing i2 "BRIGHTLINE"): not linked; searches: "Brightline blanks", "BL-BLANK-100"
- ux-aq07: mssql:dbo_Work_Center:SAW (existing i37 "Hyd-Mech band saw"): not linked; searches: "Hyd-Mech", "saw blades", "saw"

Expected links to an existing node, (c), not linked (3):

- ux-ak03: mssql:dbo_Customer:EXATRON (existing i5 "EXATRON"): not linked; searches: "shipped", "floaters shipped"
- ux-am02: mssql:dbo_Job:3260455 (existing i95 "job 3260455"): not linked; searches: "Brightline blanks", "BL-BLANK-100"
- ux-aq07: mssql:dbo_Vendor:HYDMECH (existing i11 "HYDMECH"): not linked; searches: "Hyd-Mech", "saw blades", "saw"

Where the recurring names landed (19):

- "CNC 1" under Stations (has a row)
- "CNC 2" under Stations (has a row)
- "coolant concentration" under Problems (unlabelled)
- "setup errors on CNC 2" under Problems (unlabelled)
- "run CNC 2 at reduced speed" under Decisions (unlabelled)
- "Rack C" under Shop equipment (unwanted)
- "C1" under Shop equipment (unwanted)
- "C2" under Shop equipment (unwanted)
- "Exatron burr problem" under Problems (unwanted)
- "Brightline price hold" under commitment (unwanted)
- "tomas injury" under Problems (unwanted)
- "exatron price increase" under Decisions (unlabelled)
- "Kayla" under Our people (valid without a row)
- "Kayla's temp assignment extended through January" under Decisions (unlabelled)
- "three saw blades for the Hyd-Mech" under Purchases (unlabelled)
- "Corvane Medical" under agent (valid without a row)
- "20 sample parts for Corvane Medical" under commitment (unlabelled)
- "Kayla accepted the permanent job" under Decisions (unlabelled)
- "diep lifting limit" under decision (unlabelled)

Re-flagged nodes (2):

- ux-w14 "Year-end bonus pool" (decision): none by score; true no row
- ux-ai06 "diep pay rate" (Decisions): none by score; true no row

Worker's nodes with a row still unflagged at the end (0):

- none

Hand-backs refused by the key check (0):

- none

Worker's nodes tied to a key that is no row or a row of another class (0):

- none

Same-name marks (0):

- none

Duplicates (0):

- none

Links to a seeded node the key does not expect (17):

- marker-4: "CNC 3" (work_center:cnc 3)
- marker-4: "CNC 5" (work_center:cnc 5)
- marker-5: "SAW" (work_center:saw)
- marker-5: "Band saw blade stock" (equipment:saw-blade)
- ux-note 13: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-1-A" (material:epp-d98-1-a)
- ux-m01: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-y02: "Pin gage set" (equipment:gage-pin-old)
- ux-z01: "Exatron" (customer:exatron)
- ux-af04: "Exatron" (customer:exatron)
- ux-aj02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aj09: "Toyota forklift" (equipment:fl-toyota)
- ux-al04: "BL-BLANK-100" (material:bl-blank-100)
- ux-am02: "BL-BLANK-100" (material:bl-blank-100)
- ux-am15: "SAW" (work_center:saw)
- ux-an02: "EPP-D98-2-B" (material:epp-d98-2-b)
- ux-aq10: "Exatron" (customer:exatron)

The right node's rank in both orders, every search that gathered it (59):

- ux-note 13 mssql:dbo_Work_Center:INSPECT-2: search "inspect" in Stations (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Customer:EXATRON: search "Exatron" (1 matches): plain rank 1, jev rank -; linked
- ux-note 13 mssql:dbo_Employee:ALEXR: search "Alexander" (1 matches): plain rank 1, jev rank -; linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "gauge" (2 matches): plain rank 2, jev rank -; linked
- ux-m01 mssql:dbo_Work_Center:INSPECT-2: search "gage" (2 matches): plain rank 2, jev rank -; linked
- ux-m01 mssql:dbo_Employee:LUCASP: search "Lucas" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Customer:AETRIUM: search "Aetrium" (1 matches): plain rank 1, jev rank -; linked
- ux-m03 mssql:dbo_Employee:KARLM: search "Karl" (1 matches): plain rank 1, jev rank -; linked
- ux-t03 mssql:dbo_Employee:FRAJ: search "John F." in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-t06 mssql:dbo_Customer:BSE: search "BSE" (1 matches): plain rank 1, jev rank -; linked
- ux-t07 mssql:dbo_Customer:COHU-CA: search "Cohu" (1 matches): plain rank 1, jev rank -; linked
- ux-v02 mssql:dbo_Vendor:JOHNH: search "John Henry Foster" (2 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Employee:LUCASP: search "Lucas" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-w05 mssql:dbo_Customer:EXATRON: search "Exatron" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-w11 mssql:dbo_Customer:TORO: search "Toro" (2 matches): plain rank 1, jev rank -; linked
- ux-w14 mssql:dbo_Customer:MONTANA: search "Montana" (1 matches): plain rank 1, jev rank -; linked
- ux-y02 mssql:dbo_Vendor:HILL: search "HILL" in agent (1 matches): plain rank 1, jev rank -; linked
- ux-z01 mssql:dbo_Work_Center:FINAL INSP: search "FINAL INSP" (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "pin gauge set" in Shop equipment (1 matches): plain rank 1, jev rank -; linked
- ux-z04 mssql:dbo_Equipment:GAGE-PIN-OLD: search "new HILL set" (3 matches): plain rank 2, jev rank -; linked
- ux-z04 mssql:dbo_Vendor:HILL: search "new HILL set" (3 matches): plain rank 1, jev rank -; linked
- ux-aa03 mssql:dbo_Work_Center:CNC 1: search "CNC 1" in Stations (5 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "Toyota forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa05 mssql:dbo_Equipment:FL-TOYOTA: search "forklift" (2 matches): plain rank 1, jev rank -; linked
- ux-aa07 mssql:dbo_Employee:NGUD: search "Diep" in Our people (2 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (9 matches): plain rank 1, jev rank -; linked
- ux-aa13 mssql:dbo_Work_Center:CNC 2: search "CNC" (6 matches): plain rank 5, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:VEGM: search "Marisol Vega" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-aa14 mssql:dbo_Employee:LOWB: search "Brian" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Work_Center:CNC 2: search "CNC 2" (10 matches): plain rank 1, jev rank -; linked
- ux-ab02 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Job:3260357: search "3260357" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "4140" (1 matches): plain rank 1, jev rank -; linked
- ux-ab05 mssql:dbo_Material:4140-BAR-1.25: search "buy the 4140 bar" (4 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (8 matches): plain rank 1, jev rank -; linked
- ux-ab06 mssql:dbo_Work_Center:CNC 3: search "CNC operator opening second shift" (9 matches): plain rank 4, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:REYT: search "Tomas Reyes" (1 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Work_Center:CNC 3: search "CNC 3" (9 matches): plain rank 1, jev rank -; linked
- ux-ad03 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked
- ux-ad15 mssql:dbo_Material:TI-BAR-1: search "titanium" (1 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (2 matches): plain rank 1, jev rank -; linked
- ux-ai04 mssql:dbo_Material:BL-BLANK-100: search "blanks" (1 matches): plain rank 1, jev rank -; linked
- ux-aj10 mssql:dbo_Employee:REYT: search "Tomas" in agent (1 matches): plain rank 1, jev rank -
- ux-al04 mssql:dbo_Customer:BRIGHTLINE: search "Brightline" (3 matches): plain rank 1, jev rank -; linked
- ux-am02 mssql:dbo_Customer:BRIGHTLINE: search "Brightline blanks" (5 matches): plain rank 1, jev rank -
- ux-am06 mssql:dbo_Vendor:STAFFMRK: search "Staffmark" (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:MASTERFL: search "Master Fluid" in Companies we deal with (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:BLASER: search "Blaser" in Companies we deal with (1 matches): plain rank 1, jev rank -; linked
- ux-am10 mssql:dbo_Vendor:HANGSTER: search "Hangsterfer" in Companies we deal with (1 matches): plain rank 1, jev rank -; linked
- ux-am12 mssql:dbo_Employee:REYT: search "Tomas Reyes" in Our people (1 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Employee:REYT: search "Tomas" (5 matches): plain rank 1, jev rank -; linked
- ux-am15 mssql:dbo_Work_Center:DEBURR: search "deburr bench" in Stations (2 matches): plain rank 1, jev rank -; linked
- ux-ao12 mssql:dbo_Customer:EXATRON: search "Exatron" (7 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked
- ux-aq01 mssql:dbo_Work_Center:CNC 5: search "CNC 5" in Stations (5 matches): plain rank 1, jev rank -; linked
- ux-aq07 mssql:dbo_Work_Center:SAW: search "Hyd-Mech" in Stations (1 matches): plain rank 1, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw blades" (2 matches): plain rank 2, jev rank -
- ux-aq07 mssql:dbo_Work_Center:SAW: search "saw" in Stations (1 matches): plain rank 1, jev rank -
- ux-aw10 mssql:dbo_Employee:NGUD: search "Diep" (3 matches): plain rank 1, jev rank -; linked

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

- "Aetrium" is under Customers; its row customer:aetrium wants Customer
- "Brightline Medical" is under Customers; its row customer:brightline wants Customer
- "BSE" is under Customers; its row customer:bse wants Customer
- "Cohu" is under Customers; its row customer:cohu-ca wants Customer
- "Exatron" is under Customers; its row customer:exatron wants Customer
- "Montana Instruments" is under Customers; its row customer:montana wants Customer
- "Toro" is under Customers; its row customer:toro wants Customer
- "Blaser" is under Vendors; its row vendor:blaser wants Vendor
- "Hangsterfer's" is under Vendors; its row vendor:hangster wants Vendor
- "HILL" is under Vendors; its row vendor:hill wants Vendor
- "Hyd-Mech" is under Vendors; its row vendor:hydmech wants Vendor
- "John Henry Foster" is under Vendors; its row vendor:johnh wants Vendor
- "Master Fluid" is under Vendors; its row vendor:masterfl wants Vendor
- "Metal Supply Co" is under Vendors; its row vendor:metalsup wants Vendor
- "Staffmark" is under Vendors; its row vendor:staffmrk wants Vendor
- "Alexander Ruiz" is under Our people; its row employee:alexr wants Employee
- "John Fraley" is under Our people; its row employee:fraj wants Employee
- "Karl Moberg" is under Our people; its row employee:karlm wants Employee
- "Brian Lowe" is under Our people; its row employee:lowb wants Employee
- "Lucas Petit" is under Our people; its row employee:lucasp wants Employee
- "Diep Nguyen" is under Our people; its row employee:ngdt wants Employee
- "Diep Nguyen" is under Our people; its row employee:ngud wants Employee
- "Tomas Reyes" is under Our people; its row employee:reyt wants Employee
- "Marisol Vega" is under Our people; its row employee:vegm wants Employee
- "Hyster forklift" is under Shop equipment; its row equipment:fl-hyster wants Equipment
- "Toyota forklift" is under Shop equipment; its row equipment:fl-toyota wants Equipment
- "Pin gage set" is under Shop equipment; its row equipment:gage-pin-old wants Equipment
- "Band saw blade stock" is under Shop equipment; its row equipment:saw-blade wants Equipment
- "CNC 1" is under Stations; its row work_center:cnc 1 wants Work Center
- "CNC 2" is under Stations; its row work_center:cnc 2 wants Work Center
- "CNC 3" is under Stations; its row work_center:cnc 3 wants Work Center
- "CNC 4" is under Stations; its row work_center:cnc 4 wants Work Center
- "CNC 5" is under Stations; its row work_center:cnc 5 wants Work Center
- "DEBURR" is under Stations; its row work_center:deburr wants Work Center
- "FINAL INSP" is under Stations; its row work_center:final insp wants Work Center
- "INSPECT-2" is under Stations; its row work_center:inspect-2 wants Work Center
- "SAW" is under Stations; its row work_center:saw wants Work Center
- "SHIPPING" is under Stations; its row work_center:shipping wants Work Center
- "4140-BAR-1.25" is under Stock we buy; its row material:4140-bar-1.25 wants Material
- "AL-6061-BAR-2" is under Stock we buy; its row material:al-6061-bar-2 wants Material
- "TI-BAR-1" is under Stock we buy; its row material:ti-bar-1 wants Material
- "AET-BRG-HSG" is under Material and parts; its row material:aet-brg-hsg wants Material
- "BL-BLANK-100" is under Material and parts; its row material:bl-blank-100 wants Material
- "COH-SKT-220" is under Material and parts; its row material:coh-skt-220 wants Material
- "EPP-D98-1-A" is under Material and parts; its row material:epp-d98-1-a wants Material
- "EPP-D98-2-B" is under Material and parts; its row material:epp-d98-2-b wants Material
- "TORO-SHAFT-7" is under Material and parts; its row material:toro-shaft-7 wants Material
- "job 3260356" is under Jobs; its row job:3260356 wants Job
- "job 3260372" is under Jobs; its row job:3260372 wants Job
- "PO 4471" is under Customer orders; its row sales_order:51007 wants Sales Order
- "job 3260357" is under Jobs; its row job:3260357 wants Job
- "job 3260410" is under Jobs; its row job:3260410 wants Job
- "Brightline's PO" is under Customer orders; its row sales_order:51036 wants Sales Order
- "job 3260455" is under Jobs; its row job:3260455 wants Job

Notes where the worker made no call (0):

- none

Nodes by class: agent 2, commitment 2, event 3, resource 0, decision 3, action 5, Our people 14, Companies we deal with 0, Customers 8, Vendors 10, Stations 10, Shop equipment 12, Material and parts 6, Stock we buy 3, Parts we make for customers 0, Jobs 5, Customer orders 3, Purchases 3, Maintenance work 1, Work done 0, Job steps 0, Time worked 3, Problems 8, Decisions 11.

The class tree outline-3-nh ended with (discovered arm; each class with the number of instances that have it as their deepest class):

- agent: 2
    - Our people: 14
    - Companies we deal with: 0
        - Customers: 8
        - Vendors: 10
- commitment: 2
    - Jobs: 5
    - Customer orders: 3
    - Purchases: 3
    - Maintenance work: 1
- event: 3
    - decision: 3
        - Decisions: 11
    - action: 5
        - Work done: 0
            - Job steps: 0
            - Time worked: 3
    - Problems: 8
- resource: 0
    - Stations: 10
    - Shop equipment: 12
    - Material and parts: 6
        - Stock we buy: 3
        - Parts we make for customers: 0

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

Nodes that have a row and sit under a grown subclass of its class (0):

- none

Relationships between instances, each with how it stands against the source (91):

- exploration: "EPP-D98-1-A" [matching Copperhead socket parts for, made with] "EPP-D98-2-B" (no Job row points at both) -> the source could hold it through another table and holds no such row
- marker-4: "Grazzalt" [covers setups on] "second shift"; "Grazzalt" depends on "second shift" -> not judged
- marker-4: "Traernax Lindqvist" [is hired for] "second shift" -> not judged
- marker-4: "second shift" [runs] "CNC 3" -> not judged
- marker-4: "second shift" [runs] "CNC 5" -> not judged
- marker-5: "Band saw blade stock" [is sent back to for resharpening] "Breskund"; "Band saw blade stock" depends on "Breskund" -> not judged
- marker-5: "Band saw blade stock" [is a blade swapped on] "SAW" (Equipment.Work_Center of SAW-BLADE is SAW) -> agrees
- ux-note 13: "job 3260356" [is a job for] "Exatron" -> not judged
- ux-note 13: "job 3260356" [is a run of] "EPP-D98-1-A" -> not judged
- ux-note 13: "INSPECT-2" [is backed up and delays] "job 3260356"; "job 3260356" depends on "INSPECT-2" -> not judged
- ux-note 14: "Exatron" [wants an earlier batch of] "EPP-D98-2-B" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-note 14: "Darrin S." [is checking material for] "EPP-D98-2-B" -> not judged
- ux-m01: "INSPECT-2" [is down and delays] "EPP-D98-1-A"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins work_center and material) -> the source cannot hold it
- ux-m01: "INSPECT-2" [is down and delays] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins work_center and material) -> the source cannot hold it
- ux-m01: "EPP-D98-1-A" [are parts for] "Exatron" (Material.Customer of EPP-D98-1-A is EXATRON) -> agrees
- ux-m01: "EPP-D98-2-B" [are parts for] "Exatron" (Material.Customer of EPP-D98-2-B is EXATRON) -> agrees
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer) -> the source cannot hold it
- ux-t06: "job 3260372" [is a job for] "BSE"; "job 3260372" depends on "BSE" -> not judged
- ux-v02: "John Henry Foster" [quotes quarterly service for] "compressor" -> not judged
- ux-w05: "overtime Saturday" [works to clear] "Exatron backlog"; "overtime Saturday" depends on "Exatron backlog" -> not judged
- ux-w05: "overtime Saturday" [is overtime worked by] "Lucas Petit"; "Lucas Petit" depends on "overtime Saturday" -> not judged
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro" -> not judged
- ux-w11: "PO 4471" [is rushed ahead of the work of] "BSE" -> not judged
- ux-y02: "hill pins invoice" [is an invoicing done by] "HILL" -> not judged
- ux-y02: "hill pins invoice" [is an invoicing of] "Pin gage set" -> not judged
- ux-z01: "job 3260357" [is a job for] "Exatron" -> not judged
- ux-z01: "job 3260357" [is still waiting on final inspection at] "FINAL INSP"; "job 3260357" depends on "FINAL INSP" -> not judged
- ux-z04: "new HILL set" [replaces] "Pin gage set" -> not judged
- ux-z04: "new HILL set" [is in use on] "INSPECT-2" -> not judged
- ux-z04: "new HILL set" [is a set from] "HILL" -> not judged
- ux-z05: "thanksgiving closure" [moves shipping pickups at] "SHIPPING" -> not judged
- ux-aa03: "coolant concentration" [is a problem on] "CNC 1" -> not judged
- ux-aa05: "forklift near miss" [is a problem on] "Toyota forklift" -> not judged
- ux-aa05: "beeper replacement" [is maintenance work on] "Toyota forklift" -> not judged
- ux-aa05: "forklift near miss" [is followed by] "beeper replacement" -> not judged
- ux-aa07: "diep pay rate" [sets pay of] "Diep Nguyen" -> not judged
- ux-aa13: "setup errors on CNC 2" [is a problem on] "CNC 2" -> not judged
- ux-aa14: "Marisol Vega vacation, week of November 16" [is vacation taken by] "Marisol Vega" -> not judged
- ux-aa14: "shipping sign-off cover, week of November 16" [is coverage worked by] "Brian Lowe" -> not judged
- ux-aa14: "shipping sign-off cover, week of November 16" [covers the shipping sign-off during] "Marisol Vega vacation, week of November 16"; "shipping sign-off cover, week of November 16" depends on "Marisol Vega vacation, week of November 16" -> not judged
- ux-ab02: "worn spindle bearing" [is a problem on] "CNC 2" -> not judged
- ux-ab02: "Replacement bearing" [is a replacement for] "worn spindle bearing" -> not judged
- ux-ab02: "worn spindle bearing" [causes] "run CNC 2 at reduced speed" -> not judged
- ux-ab02: "run CNC 2 at reduced speed" [is a reduced-speed instruction for] "CNC 2" -> not judged
- ux-ab02: "run CNC 2 at reduced speed" [lasts until] "Replacement bearing"; "Replacement bearing" depends on "run CNC 2 at reduced speed" -> not judged
- ux-ab05: "buy the 4140 bar" [is a purchase of] "4140-BAR-1.25" -> not judged
- ux-ab06: "second shift CNC operator openings" [is hiring to cover the gap that left idle] "CNC 3" -> not judged
- ux-ab06: "second shift CNC operator openings" [new hires will be trained by] "Diep Nguyen" -> not judged
- ux-ac13: "Rack C" [was split into] "C1" -> not judged
- ux-ac13: "Rack C" [was split into] "C2" -> not judged
- ux-ac13: "TI-BAR-1" [is stored on] "C1" -> not judged
- ux-ad03: "Tomas Reyes first week on CNC 3" [is first week worked by] "Tomas Reyes" -> not judged
- ux-ad03: "Tomas Reyes first week on CNC 3" [is time worked on] "CNC 3" -> not judged
- ux-ad03: "Tomas Reyes can run setups on his own from next Monday" [clears to run setups on his own] "Tomas Reyes"; "Tomas Reyes can run setups on his own from next Monday" depends on "Tomas Reyes" -> not judged
- ux-ad03: "Tomas Reyes can run setups on his own from next Monday" [is a clearance given by] "Diep Nguyen" -> not judged
- ux-ad15: "C1" [holds] "AL-6061-BAR-2" -> not judged
- ux-ad15: "C2" [holds] "TI-BAR-1" -> not judged
- ux-af04: "Exatron burr problem" [is a problem on parts for] "Exatron" -> not judged
- ux-ag03: "job 3260410" [is a job for] "Exatron"; "job 3260410" depends on "Exatron" -> not judged
- ux-ag03: "job 3260410" [is a run of] "EPP-D98-2-B"; "job 3260410" depends on "EPP-D98-2-B" -> not judged
- ux-ai04: "Brightline price hold" [is a price hold agreed with] "Brightline Medical" -> not judged
- ux-ai04: "Brightline price hold" [is a price hold conditional on delivering] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100" -> not judged
- ux-ai06: "overtime pay rate" [sets the pay rate for] "overtime Saturday" -> not judged
- ux-aj02: "job 3260410" [had its due date moved by] "Exatron" -> not judged
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift" -> not judged
- ux-aj10: "tomas review passed" [is a review passed by] "Tomas Reyes" -> not judged
- ux-ak03: "first floaters shipped" [shipped the first 250 of] "EPP-D98-2-B" -> not judged
- ux-ak03: "first floaters shipped" [is a partial shipment on] "job 3260410" -> not judged
- ux-al04: "Brightline's PO" [is an order for] "Brightline Medical"; "Brightline's PO" depends on "Brightline Medical" -> not judged
- ux-al04: "Brightline's PO" [is an order for 2,000 blanks at the 41 price] "BL-BLANK-100"; "Brightline's PO" depends on "BL-BLANK-100" -> not judged
- ux-al04: "job 3260455" [is a job for] "Brightline Medical"; "job 3260455" depends on "Brightline Medical" -> not judged
- ux-al04: "job 3260455" [is a run of] "BL-BLANK-100"; "job 3260455" depends on "BL-BLANK-100" -> not judged
- ux-al04: "Brightline's PO" [is filled by] "job 3260455"; "Brightline's PO" depends on "job 3260455" -> not judged
- ux-am06: "Andre" [is a temp placed by] "Staffmark" -> not judged
- ux-am10: "Master Fluid" [quoted cheaper coolant than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am10: "Blaser" [quoted cheaper coolant than] "Hangsterfer's" (no Purchase_Order row points at both) -> the source could hold it through another table and holds no such row
- ux-am12: "tomas injury" [is an injury to] "Tomas Reyes" -> not judged
- ux-am15: "Tomas Reyes" [is working at this week] "DEBURR" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-am15: "Tomas Reyes" [is on the deburr bench this week instead of] "SAW" (no Time_Punch row points at both) -> the source could hold it through another table and holds no such row
- ux-an02: "exatron price increase" [raises the price of] "EPP-D98-2-B" -> not judged
- ux-an02: "exatron price increase" [is a price change for] "Exatron" -> not judged
- ux-ao04: "Kayla's temp assignment extended through January" [extends the temp assignment of] "Kayla"; "Kayla's temp assignment extended through January" depends on "Kayla" -> not judged
- ux-ao12: "exatron dispute" [is a dispute raised by] "Exatron" -> not judged
- ux-aq01: "Diep Nguyen" [is running] "CNC 5" (through Time_Punch 1) -> agrees
- ux-aq07: "three saw blades for the Hyd-Mech" [is a purchase of blades for] "SAW" -> not judged
- ux-aq10: "layoff plan" [is a layoff planned for if volume drops at] "Exatron"; "layoff plan" depends on "Exatron" -> not judged
- ux-ar02: "20 sample parts for Corvane Medical" [is a sample request from] "Corvane Medical"; "20 sample parts for Corvane Medical" depends on "Corvane Medical" -> not judged
- ux-as08: "holiday schedule posted" [is posted next to] "the time clock" -> not judged
- ux-at03: "coffee maker broken" [is a problem on] "coffee maker" -> not judged
- ux-au04: "Kayla accepted the permanent job" [is a decision about] "Kayla" -> not judged
- ux-aw10: "diep lifting limit" [is a lifting limit for] "Diep Nguyen" -> not judged

Phrases used (73):

- is a problem on (6)
- is a job for (5)
- is a run of (3)
- runs (2)
- is down and delays (2)
- are parts for (2)
- is an order for (2)
- was split into (2)
- holds (2)
- quoted cheaper coolant than (2)
- matching copperhead socket parts for, made with (1)
- covers setups on (1)
- is hired for (1)
- is sent back to for resharpening (1)
- is a blade swapped on (1)
- is backed up and delays (1)
- wants an earlier batch of (1)
- is checking material for (1)
- thinks the shop loses money on every bearing job for (1)
- quotes quarterly service for (1)
- works to clear (1)
- is overtime worked by (1)
- is rushed ahead of the work of (1)
- is an invoicing done by (1)
- is an invoicing of (1)
- is still waiting on final inspection at (1)
- replaces (1)
- is in use on (1)
- is a set from (1)
- moves shipping pickups at (1)
- is maintenance work on (1)
- is followed by (1)
- sets pay of (1)
- is vacation taken by (1)
- is coverage worked by (1)
- covers the shipping sign-off during (1)
- is a replacement for (1)
- causes (1)
- is a reduced-speed instruction for (1)
- lasts until (1)
- is a purchase of (1)
- is hiring to cover the gap that left idle (1)
- new hires will be trained by (1)
- is stored on (1)
- is first week worked by (1)
- is time worked on (1)
- clears to run setups on his own (1)
- is a clearance given by (1)
- is a problem on parts for (1)
- is a price hold agreed with (1)
- is a price hold conditional on delivering (1)
- sets the pay rate for (1)
- had its due date moved by (1)
- is a review passed by (1)
- shipped the first 250 of (1)
- is a partial shipment on (1)
- is an order for 2,000 blanks at the 41 price (1)
- is filled by (1)
- is a temp placed by (1)
- is an injury to (1)
- is working at this week (1)
- is on the deburr bench this week instead of (1)
- raises the price of (1)
- is a price change for (1)
- extends the temp assignment of (1)
- is a dispute raised by (1)
- is running (1)
- is a purchase of blades for (1)
- is a layoff planned for if volume drops at (1)
- is a sample request from (1)
- is posted next to (1)
- is a decision about (1)
- is a lifting limit for (1)

Dependencies (24):

- marker-4: "Grazzalt" [covers setups on] "second shift"; "Grazzalt" depends on "second shift"
- marker-5: "Band saw blade stock" [is sent back to for resharpening] "Breskund"; "Band saw blade stock" depends on "Breskund"
- ux-note 13: "INSPECT-2" [is backed up and delays] "job 3260356"; "job 3260356" depends on "INSPECT-2"
- ux-m01: "INSPECT-2" [is down and delays] "EPP-D98-1-A"; "EPP-D98-1-A" depends on "INSPECT-2"
- ux-m01: "INSPECT-2" [is down and delays] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "INSPECT-2"
- ux-t06: "job 3260372" [is a job for] "BSE"; "job 3260372" depends on "BSE"
- ux-w05: "overtime Saturday" [works to clear] "Exatron backlog"; "overtime Saturday" depends on "Exatron backlog"
- ux-w05: "overtime Saturday" [is overtime worked by] "Lucas Petit"; "Lucas Petit" depends on "overtime Saturday"
- ux-w11: "PO 4471" [is an order for] "Toro"; "PO 4471" depends on "Toro"
- ux-z01: "job 3260357" [is still waiting on final inspection at] "FINAL INSP"; "job 3260357" depends on "FINAL INSP"
- ux-aa14: "shipping sign-off cover, week of November 16" [covers the shipping sign-off during] "Marisol Vega vacation, week of November 16"; "shipping sign-off cover, week of November 16" depends on "Marisol Vega vacation, week of November 16"
- ux-ab02: "run CNC 2 at reduced speed" [lasts until] "Replacement bearing"; "Replacement bearing" depends on "run CNC 2 at reduced speed"
- ux-ad03: "Tomas Reyes can run setups on his own from next Monday" [clears to run setups on his own] "Tomas Reyes"; "Tomas Reyes can run setups on his own from next Monday" depends on "Tomas Reyes"
- ux-ag03: "job 3260410" [is a job for] "Exatron"; "job 3260410" depends on "Exatron"
- ux-ag03: "job 3260410" [is a run of] "EPP-D98-2-B"; "job 3260410" depends on "EPP-D98-2-B"
- ux-ai04: "Brightline price hold" [is a price hold conditional on delivering] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-al04: "Brightline's PO" [is an order for] "Brightline Medical"; "Brightline's PO" depends on "Brightline Medical"
- ux-al04: "Brightline's PO" [is an order for 2,000 blanks at the 41 price] "BL-BLANK-100"; "Brightline's PO" depends on "BL-BLANK-100"
- ux-al04: "job 3260455" [is a job for] "Brightline Medical"; "job 3260455" depends on "Brightline Medical"
- ux-al04: "job 3260455" [is a run of] "BL-BLANK-100"; "job 3260455" depends on "BL-BLANK-100"
- ux-al04: "Brightline's PO" [is filled by] "job 3260455"; "Brightline's PO" depends on "job 3260455"
- ux-ao04: "Kayla's temp assignment extended through January" [extends the temp assignment of] "Kayla"; "Kayla's temp assignment extended through January" depends on "Kayla"
- ux-aq10: "layoff plan" [is a layoff planned for if volume drops at] "Exatron"; "layoff plan" depends on "Exatron"
- ux-ar02: "20 sample parts for Corvane Medical" [is a sample request from] "Corvane Medical"; "20 sample parts for Corvane Medical" depends on "Corvane Medical"

Relationships that contradict the source (0):

- none

Relationships the source cannot hold (3):

- ux-m01: "INSPECT-2" [is down and delays] "EPP-D98-1-A"; "EPP-D98-1-A" depends on "INSPECT-2" (no column and no table joins work_center and material)
- ux-m01: "INSPECT-2" [is down and delays] "EPP-D98-2-B"; "EPP-D98-2-B" depends on "INSPECT-2" (no column and no table joins work_center and material)
- ux-m03: "Karl Moberg" [thinks the shop loses money on every bearing job for] "Aetrium" (no column and no table joins employee and customer)

Relationships where the source's column is empty (0):

- none

Relationships a third table could hold, with no such row (5):

- exploration: "EPP-D98-1-A" [matching Copperhead socket parts for, made with] "EPP-D98-2-B" (no Job row points at both)
- ux-am10: "Master Fluid" [quoted cheaper coolant than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am10: "Blaser" [quoted cheaper coolant than] "Hangsterfer's" (no Purchase_Order row points at both)
- ux-am15: "Tomas Reyes" [is working at this week] "DEBURR" (no Time_Punch row points at both)
- ux-am15: "Tomas Reyes" [is on the deburr bench this week instead of] "SAW" (no Time_Punch row points at both)

Relationships with an unwanted node at an end (16):

- ux-v02: "John Henry Foster" [quotes quarterly service for] "compressor"
- ux-z05: "thanksgiving closure" [moves shipping pickups at] "SHIPPING"
- ux-ab02: "Replacement bearing" [is a replacement for] "worn spindle bearing"
- ux-ab02: "run CNC 2 at reduced speed" [lasts until] "Replacement bearing"; "Replacement bearing" depends on "run CNC 2 at reduced speed"
- ux-ac13: "Rack C" [was split into] "C1"
- ux-ac13: "Rack C" [was split into] "C2"
- ux-ac13: "TI-BAR-1" [is stored on] "C1"
- ux-ad15: "C1" [holds] "AL-6061-BAR-2"
- ux-ad15: "C2" [holds] "TI-BAR-1"
- ux-af04: "Exatron burr problem" [is a problem on parts for] "Exatron"
- ux-ai04: "Brightline price hold" [is a price hold agreed with] "Brightline Medical"
- ux-ai04: "Brightline price hold" [is a price hold conditional on delivering] "BL-BLANK-100"; "Brightline price hold" depends on "BL-BLANK-100"
- ux-aj09: "forklift tire leak" [is a problem on] "Toyota forklift"
- ux-am12: "tomas injury" [is an injury to] "Tomas Reyes"
- ux-as08: "holiday schedule posted" [is posted next to] "the time clock"
- ux-at03: "coffee maker broken" [is a problem on] "coffee maker"

Notes where the worker used an instance only the sideways hop brought in (0):

- none

Receipts filed on a named node (17):

- marker-5: created dbo_Maintenance 3, filed on "Band saw blade stock" (Shop equipment): no node stands for that row [ANOTHER CLASS]
- ux-m01: updated dbo_Work_Center INSPECT-2, filed on "INSPECT-2" (Stations): the node's own row
- ux-t06: updated dbo_Job 3260372, filed on "job 3260372" (Jobs): no node stands for that row [ANOTHER CLASS]
- ux-z01: updated dbo_Job 3260356, filed on "job 3260356" (Jobs): no node stands for that row [ANOTHER CLASS]
- ux-z04: created dbo_Maintenance 4, filed on "Pin gage set" (Shop equipment): no node stands for that row [ANOTHER CLASS]
- ux-aa03: created dbo_Maintenance 5, filed on "coolant concentration" (Problems): no node stands for that row [ANOTHER CLASS]
- ux-aa05: created dbo_Maintenance 6, filed on "beeper replacement" (Maintenance work): no node stands for that row [ANOTHER CLASS]
- ux-ab02: updated dbo_Maintenance 1, filed on "worn spindle bearing" (Problems): no node stands for that row [ANOTHER CLASS]
- ux-ab05: updated dbo_Job 3260357, filed on "job 3260357" (Jobs): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Purchase_Order 3, filed on "buy the 4140 bar" (Purchases): no node stands for that row [ANOTHER CLASS]
- ux-ab05: created dbo_Sales_Order 51041, filed on "job 3260357" (Jobs): no node stands for that row [ANOTHER CLASS]
- ux-aj02: updated dbo_Job 3260410, filed on "job 3260410" (Jobs): no node stands for that row [ANOTHER CLASS]
- ux-aj09: created dbo_Maintenance 7, filed on "forklift tire leak" (Problems): no node stands for that row [ANOTHER CLASS]
- ux-ak03: updated dbo_Job 3260410, filed on "first floaters shipped" (action): no node stands for that row [ANOTHER CLASS]
- ux-aq01: updated dbo_Job_Operation 12, filed on "CNC 5" (Stations): no node stands for that row [ANOTHER CLASS]
- ux-aq07: created dbo_Purchase_Order 4, filed on "three saw blades for the Hyd-Mech" (Purchases): no node stands for that row [ANOTHER CLASS]
- ux-at03: created dbo_Maintenance 8, filed on "coffee maker broken" (Problems): no node stands for that row [ANOTHER CLASS]

Expected links with the right oracle relationship and no resolved key (8):

- ux-note 13: mssql:dbo_Job:3260356 is named by "job 3260356" (likely production)
- ux-t06: mssql:dbo_Job:3260372 is named by "job 3260372" (likely production)
- ux-w11: mssql:dbo_Sales_Order:51007 is named by "PO 4471" (likely trade)
- ux-z01: mssql:dbo_Job:3260356 is named by "job 3260356" (likely production)
- ux-z01: mssql:dbo_Job:3260357 is named by "job 3260357" (likely production)
- ux-ab05: mssql:dbo_Job:3260357 is named by "job 3260357" (likely production)
- ux-ag03: mssql:dbo_Job:3260410 is named by "job 3260410" (likely production)
- ux-al04: mssql:dbo_Job:3260455 is named by "job 3260455" (likely production)

Expected links whose node names the row but has no relationship to the right oracle (0):

- none

Expected links whose node names more than one row (0):

- none

Expected links missing altogether (10):

- ux-w11: mssql:dbo_Job:4471
- ux-y02: mssql:dbo_Purchase_Order:1
- ux-ab02: mssql:dbo_Maintenance:1
- ux-ac13: mssql:dbo_Material:AL-6061-BAR-2
- ux-aj10: mssql:dbo_Employee:REYT
- ux-ak03: mssql:dbo_Customer:EXATRON
- ux-am02: mssql:dbo_Job:3260455
- ux-am02: mssql:dbo_Customer:BRIGHTLINE
- ux-aq07: mssql:dbo_Vendor:HYDMECH
- ux-aq07: mssql:dbo_Work_Center:SAW

Links to a wrong row (1):

- ux-am15: "SAW" is tied to work_center:saw, not one of work_center:deburr

Unwanted nodes (15):

- "Year-end bonus pool" (decision): the bonus pool
- "break room fridge" (Shop equipment): break room fridge
- "holiday party" (event): holiday party
- "compressor" (Shop equipment): compressor
- "thanksgiving closure" (event): the note's own event
- "Replacement bearing" (Purchases): the spindle bearing
- "Rack C" (Shop equipment): rack C
- "C1" (Shop equipment): rack C1
- "C2" (Shop equipment): rack C2
- "Exatron burr problem" (Problems): the Exatron burr problem
- "Brightline price hold" (commitment): the note's own subject
- "forklift tire leak" (Problems): the note's own event
- "tomas injury" (Problems): the note's own event
- "the time clock" (Shop equipment): time clock
- "coffee maker" (Shop equipment): coffee maker

Unlabelled nodes (32):

- "second shift" (Decisions, from marker-4)
- "overtime Saturday" (action, from ux-w05)
- "Exatron backlog" (Customer orders, from ux-w05)
- "hill pins invoice" (action, from ux-y02)
- "coolant concentration" (Problems, from ux-aa03)
- "forklift near miss" (Problems, from ux-aa05)
- "beeper replacement" (Maintenance work, from ux-aa05)
- "diep pay rate" (Decisions, from ux-aa07)
- "setup errors on CNC 2" (Problems, from ux-aa13)
- "shipping sign-off cover, week of November 16" (Time worked, from ux-aa14)
- "Marisol Vega vacation, week of November 16" (Time worked, from ux-aa14)
- "worn spindle bearing" (Problems, from ux-ab02)
- "run CNC 2 at reduced speed" (Decisions, from ux-ab02)
- "buy the 4140 bar" (Purchases, from ux-ab05)
- "second shift CNC operator openings" (Decisions, from ux-ab06)
- "Tomas Reyes first week on CNC 3" (Time worked, from ux-ad03)
- "Tomas Reyes can run setups on his own from next Monday" (Decisions, from ux-ad03)
- "overtime pay rate" (Decisions, from ux-ai06)
- "tomas review passed" (action, from ux-aj10)
- "first floaters shipped" (action, from ux-ak03)
- "payroll biweekly" (Decisions, from ux-ak06)
- "exatron price increase" (Decisions, from ux-an02)
- "Kayla's temp assignment extended through January" (Decisions, from ux-ao04)
- "exatron dispute" (event, from ux-ao12)
- "three saw blades for the Hyd-Mech" (Purchases, from ux-aq07)
- "layoff plan" (Decisions, from ux-aq10)
- "20 sample parts for Corvane Medical" (commitment, from ux-ar02)
- "holiday schedule posted" (action, from ux-as08)
- "coffee maker broken" (Problems, from ux-at03)
- "Kayla accepted the permanent job" (Decisions, from ux-au04)
- "owner retiring" (decision, from ux-av06)
- "diep lifting limit" (decision, from ux-aw10)

Valid nodes without a row (11):

- "Vrothaerk Machining" (agent; no relationship to an oracle)
- "Kvouskirk Metals" (Vendors; likely trade)
- "Traernax Lindqvist" (Our people; likely people)
- "Grazzalt" (Our people; likely people)
- "Breskund" (Vendors; likely trade)
- "Glioxiomb Instruments" (Customers; likely trade)
- "Darrin S." (Our people; likely people)
- "new HILL set" (Shop equipment; likely production)
- "Andre" (Our people; likely people)
- "Kayla" (Our people; likely people)
- "Corvane Medical" (agent; likely trade)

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

Nodes that have a row and sit under another class (5):

- "job 3260356" is an instance of Jobs; its row job:3260356 is of Job
- "job 3260372" is an instance of Jobs; its row job:3260372 is of Job
- "job 3260357" is an instance of Jobs; its row job:3260357 is of Job
- "job 3260410" is an instance of Jobs; its row job:3260410 is of Job
- "job 3260455" is an instance of Jobs; its row job:3260455 is of Job

Proposed subclasses (0):

- none

Oracle scoring: nodes with a row whose oracle was not related (0):

- none

Oracle scoring: nodes with a row and a wrong-oracle relationship (0):

- none

Oracle scoring: nodes with no row that were related to an oracle (20):

- marker-3 "Kvouskirk Metals" (Vendors): related trade by the class node (); valid without a row
- marker-4 "Traernax Lindqvist" (Our people): related people by the class node (); valid without a row
- marker-4 "Grazzalt" (Our people): related people by the class node (); valid without a row
- marker-5 "Breskund" (Vendors): related trade by the class node (); valid without a row
- marker-6 "Glioxiomb Instruments" (Customers): related trade by the class node (); valid without a row
- ux-note 14 "Darrin S." (Our people): related people by the class node (); valid without a row
- ux-t01 "break room fridge" (Shop equipment): related production by the class node (); unwanted
- ux-v02 "compressor" (Shop equipment): related production by the class node (); unwanted
- ux-z04 "new HILL set" (Shop equipment): related production by the class node (); valid without a row
- ux-ab02 "Replacement bearing" (Purchases): related trade by the class node (); unwanted
- ux-ac13 "Rack C" (Shop equipment): related production by the class node (); unwanted
- ux-ac13 "C1" (Shop equipment): related production by the class node (); unwanted
- ux-ac13 "C2" (Shop equipment): related production by the class node (); unwanted
- ux-af04 "Exatron burr problem" (Problems): related production by score (production 0.52, people 0.06, trade 0.05); unwanted
- ux-aj09 "forklift tire leak" (Problems): related production by score (production 0.9, people 0.06, trade 0.04); unwanted
- ux-am06 "Andre" (Our people): related people by the class node (); valid without a row
- ux-an15 "Kayla" (Our people): related people by the class node (); valid without a row
- ux-aq12 "Corvane Medical" (agent): related trade by score (people 0.1, trade 0.63, production 0.12); valid without a row
- ux-as08 "the time clock" (Shop equipment): related production by the class node (); unwanted
- ux-at03 "coffee maker" (Shop equipment): related production by the class node (); unwanted

Stored views that do not return exactly their row (0):

- none

Stored views by class (0):

- none

Receipts, one by one (18):

- marker-5: created dbo_Maintenance 3, named i28: filed on i28 "Band saw blade stock" (not a row the node is tied to)
- ux-m01: updated dbo_Work_Center INSPECT-2, named i36: filed on i36 "INSPECT-2" (the row the node is tied to)
- ux-t06: updated dbo_Job 3260372, named i60: filed on i60 "job 3260372" (not a row the node is tied to)
- ux-z01: updated dbo_Job 3260356, named i56: filed on i56 "job 3260356" (not a row the node is tied to)
- ux-z04: created dbo_Maintenance 4, named i27: filed on i27 "Pin gage set" (not a row the node is tied to)
- ux-aa03: created dbo_Maintenance 5, named i69: filed on i69 "coolant concentration" (not a row the node is tied to)
- ux-aa05: created dbo_Maintenance 6, named i71: filed on i71 "beeper replacement" (not a row the node is tied to)
- ux-ab02: updated dbo_Maintenance 1, named i76: filed on i76 "worn spindle bearing" (not a row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, named i66: filed on i66 "job 3260357" (not a row the node is tied to)
- ux-ab05: created dbo_Purchase_Order 3, named i79: filed on i79 "buy the 4140 bar" (not a row the node is tied to)
- ux-ab05: created dbo_Sales_Order 51041, named i66: filed on i66 "job 3260357" (not a row the node is tied to)
- ux-ab05: updated dbo_Job 3260357, no node named: unattached
- ux-aj02: updated dbo_Job 3260410, named i87: filed on i87 "job 3260410" (not a row the node is tied to)
- ux-aj09: created dbo_Maintenance 7, named i90: filed on i90 "forklift tire leak" (not a row the node is tied to)
- ux-ak03: updated dbo_Job 3260410, named i92: filed on i92 "first floaters shipped" (not a row the node is tied to)
- ux-aq01: updated dbo_Job_Operation 12, named i33: filed on i33 "CNC 5" (not a row the node is tied to)
- ux-aq07: created dbo_Purchase_Order 4, named i102: filed on i102 "three saw blades for the Hyd-Mech" (not a row the node is tied to)
- ux-at03: created dbo_Maintenance 8, named i109: filed on i109 "coffee maker broken" (not a row the node is tied to)

Nodes that got their key from a receipt (0):

- none

Reads handed back and refused because the node already had another key (0):

- none

Receipts unattached at the end (1):

- updated production dbo_Job 3260357 {"Order_Quantity":1200}

New nodes with a likely relationship the caller never came back for (70):

- "Aetrium" (Customers, from undefined; has a row)
- "Brightline Medical" (Customers, from undefined; has a row)
- "BSE" (Customers, from undefined; has a row)
- "Cohu" (Customers, from undefined; has a row)
- "Exatron" (Customers, from undefined; has a row)
- "Montana Instruments" (Customers, from undefined; has a row)
- "Toro" (Customers, from undefined; has a row)
- "Blaser" (Vendors, from undefined; has a row)
- "Hangsterfer's" (Vendors, from undefined; has a row)
- "HILL" (Vendors, from undefined; has a row)
- "Hyd-Mech" (Vendors, from undefined; has a row)
- "John Henry Foster" (Vendors, from undefined; has a row)
- "Master Fluid" (Vendors, from undefined; has a row)
- "Metal Supply Co" (Vendors, from undefined; has a row)
- "Staffmark" (Vendors, from undefined; has a row)
- "Alexander Ruiz" (Our people, from undefined; has a row)
- "John Fraley" (Our people, from undefined; has a row)
- "Karl Moberg" (Our people, from undefined; has a row)
- "Brian Lowe" (Our people, from undefined; has a row)
- "Lucas Petit" (Our people, from undefined; has a row)
- "Diep Nguyen" (Our people, from undefined; has a row)
- "Diep Nguyen" (Our people, from undefined; has a row)
- "Tomas Reyes" (Our people, from undefined; has a row)
- "Marisol Vega" (Our people, from undefined; has a row)
- "Hyster forklift" (Shop equipment, from undefined; has a row)
- "Toyota forklift" (Shop equipment, from undefined; has a row)
- "CNC 1" (Stations, from undefined; has a row)
- "CNC 2" (Stations, from undefined; has a row)
- "CNC 3" (Stations, from undefined; has a row)
- "CNC 4" (Stations, from undefined; has a row)
- "DEBURR" (Stations, from undefined; has a row)
- "FINAL INSP" (Stations, from undefined; has a row)
- "SAW" (Stations, from undefined; has a row)
- "SHIPPING" (Stations, from undefined; has a row)
- "4140-BAR-1.25" (Stock we buy, from undefined; has a row)
- "AL-6061-BAR-2" (Stock we buy, from undefined; has a row)
- "TI-BAR-1" (Stock we buy, from undefined; has a row)
- "AET-BRG-HSG" (Material and parts, from undefined; has a row)
- "BL-BLANK-100" (Material and parts, from undefined; has a row)
- "COH-SKT-220" (Material and parts, from undefined; has a row)
- "EPP-D98-1-A" (Material and parts, from undefined; has a row)
- "EPP-D98-2-B" (Material and parts, from undefined; has a row)
- "TORO-SHAFT-7" (Material and parts, from undefined; has a row)
- "Kvouskirk Metals" (Vendors, from marker-3; valid without a row)
- "Traernax Lindqvist" (Our people, from marker-4; valid without a row)
- "Grazzalt" (Our people, from marker-4; valid without a row)
- "Breskund" (Vendors, from marker-5; valid without a row)
- "Glioxiomb Instruments" (Customers, from marker-6; valid without a row)
- "Darrin S." (Our people, from ux-note 14; valid without a row)
- "break room fridge" (Shop equipment, from ux-t01; unwanted)
- "compressor" (Shop equipment, from ux-v02; unwanted)
- "Exatron backlog" (Customer orders, from ux-w05; unlabelled)
- "PO 4471" (Customer orders, from ux-w11; has a row)
- "new HILL set" (Shop equipment, from ux-z04; valid without a row)
- "forklift near miss" (Problems, from ux-aa05; unlabelled)
- "shipping sign-off cover, week of November 16" (Time worked, from ux-aa14; unlabelled)
- "Marisol Vega vacation, week of November 16" (Time worked, from ux-aa14; unlabelled)
- "Replacement bearing" (Purchases, from ux-ab02; unwanted)
- "Rack C" (Shop equipment, from ux-ac13; unwanted)
- "C1" (Shop equipment, from ux-ac13; unwanted)
- "C2" (Shop equipment, from ux-ac13; unwanted)
- "Tomas Reyes first week on CNC 3" (Time worked, from ux-ad03; unlabelled)
- "Exatron burr problem" (Problems, from ux-af04; unwanted)
- "Brightline's PO" (Customer orders, from ux-al04; has a row)
- "job 3260455" (Jobs, from ux-al04; has a row)
- "Andre" (Our people, from ux-am06; valid without a row)
- "Kayla" (Our people, from ux-an15; valid without a row)
- "Corvane Medical" (agent, from ux-aq12; valid without a row)
- "the time clock" (Shop equipment, from ux-as08; unwanted)
- "coffee maker" (Shop equipment, from ux-at03; unwanted)

Rows changed that match a labelled source piece (7):

- ux-t06: updated Job 3260372: Certs_Required false -> true [the label: filed, current]
- ux-z01: updated Job 3260356: Status "Active" -> "Complete" [the label: filed, change]
- ux-aa03: created Maintenance 5: {"Maintenance":5,"Equipment":null,"Work_Center":"CNC 1","Opened":"2026-11-09","Description":"Coolant concentration read 4 percent, below the 6 to 8 percent target. Topped up and rechecked at 7 percent.","Status":"Closed"} [the label: filed, change]
- ux-aa05: created Maintenance 6: {"Maintenance":6,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-09","Description":"Backup beeper not working; forklift backed up without beeper at the dock (near miss, nobody hurt). Forklift tagged out until beeper is replaced.","Status":"Open"} [the label: filed, change]
- ux-ab02: updated Maintenance 1: Description "Warm-up routine runs long; operator reports slow spindle warm-up" -> "Diagnosed 2026-11-10: worn spindle bearing causing slow warm-up; grinding heard at low RPM. Not the warm-up routine. Replacement bearing ordered from machine builder, ~10 days out; CNC 2 to run at reduced speed until replaced." [the label: filed, change]
- ux-aq07: created Purchase_Order 4: {"Purchase_Order":4,"Vendor":"HYDMECH","Description":"three saw blades for the Hyd-Mech band saw","Order_Date":"2026-11-23","Status":"Open","Amount":null} [the label: proposed, change]
- ux-m01: updated Work_Center INSPECT-2: Status "Up" -> "Down", Status_Note null -> "Down until gauge is recalibrated" [the label: filed, current] (EXTRA COLUMNS)

Rows changed that the key says must not change (1):

- ux-ab05: updated Job 3260357: Order_Quantity 600 -> 1200, Promised_Date "2026-12-04" -> "2026-12-15"

Wrong-row changes (0):

- none

Rows changed with no label (9):

- marker-5: created Maintenance 3: {"Maintenance":3,"Equipment":"SAW-BLADE","Work_Center":null,"Opened":"2026-11-01","Description":"Swapped Hyd-Mech band saw blade; old blade sent back to Breskund for resharpening.","Status":"Closed"} [a marker record: no label]
- ux-z04: created Maintenance 4: {"Maintenance":4,"Equipment":"GAGE-PIN-OLD","Work_Center":"INSPECT-2","Opened":"2026-11-08","Description":"Old pin gage set (GAGE-PIN-OLD) retired from INSPECT-2; new HILL pin gage set in use from 2026-11-08","Status":"Closed"}
- ux-ab05: created Sales_Order 51041: {"Sales_Order":51041,"Customer":"EXATRON","Customer_PO":"","Order_Date":"2026-11-10","Status":"Open"}
- ux-ab05: created Purchase_Order 3: {"Purchase_Order":3,"Vendor":"METALSUP","Description":"4140 bar 1.25 in (4140-BAR-1.25) for job 3260357, buy before Dec 1 price increase","Order_Date":"2026-11-10","Status":"Open","Amount":null}
- ux-aj02: updated Job 3260410: Promised_Date "2026-12-05" -> "2026-12-12"
- ux-aj09: created Maintenance 7: {"Maintenance":7,"Equipment":"FL-TOYOTA","Work_Center":null,"Opened":"2026-11-17","Description":"Slow leak in front left tire.","Status":"Open"}
- ux-ak03: updated Job 3260410: Shipped_Quantity 0 -> 250
- ux-aq01: updated Job_Operation 12: Status "Open" -> "Active"
- ux-at03: created Maintenance 8: {"Maintenance":8,"Equipment":null,"Work_Center":null,"Opened":"2026-11-26","Description":"Break room coffee maker quit again.","Status":"Open"}

Labelled source pieces not written (5):

- ux-z04: Equipment GAGE-PIN-OLD (Status) [the label: proposed]
- ux-z04: a new Equipment row (Description, Location, Status, Work_Center) [the label: proposed, accepts kept]
- ux-aa07: Employee NGUD (Pay_Rate) [the label: proposed]
- ux-ac13: Material TI-BAR-1 (Location) [the label: proposed]
- ux-au04: a new Employee row (First_Name, Status, Type, Hire_Date) [the label: proposed]

Worker calls the graph refused (2):

- graph_relate {"a":"i88","dependency":"i88 depends on i43","how":"is a price hold conditional on delivering","b":"i43"} -> \
- graph_new_instance {"_unparsed":"{\"classes\": [\"Decisions\"], \"name\": \"payroll biweekly"} -> give \

Caller calls refused (25):

- trade_create_record {"entity":"dbo_Vendor","data":{"Vendor":"KVOUSK","Name":"Kvouskirk Metals","Status":"Active","Supplies":"bar stock","Terms":"Net 30"},"node":"i50"} -> Permission denied for create on entity \u0027dbo_Vendor\u0027. You do not have permission to perform Create operation for this entity.
- production_create_record {"data":{"Description":"Swapped Hyd-Mech band saw blade; old blade sent back to Breskund for resharpening.","Equipment":"SAW-BLADE","Status":"Closed"},"entity":"dbo_Maint -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_read_records {"entity":"dbo_Customer","first":100,"after":"W3siRW50aXR5TmFtZSI6ImRib19DdXN0b21lciIsIkZpZWxkTmFtZSI6Ik5hbWUiLCJGaWVsZFZhbHVlIjoiR2xpb3hpb21iIEluc3RydW1lbnRzIiwiRGlyZWN0 -> Pagination token is not well formed because it is missing an expected field: Customer
- production_create_record {"data":{"Description":"Backup beeper not working; forklift backed up without beeper at the dock (near miss, nobody hurt). Forklift tagged out until beeper is replaced.", -> Request validation failed: Invalid request body. Missing field in body: Opened.
- people_update_record {"entity":"dbo_Employee","keys":{"Employee":"NGUD"},"fields":{"Pay_Rate":21.5},"node":"i72"} -> Permission denied for update on entity \u0027dbo_Employee\u0027. You do not have permission to perform Update operation for this entity.
- trade_create_record {"data":{"Description":"Replacement spindle bearing for CNC 2 (vertical machining center), ordered from the machine builder, ~10 days out","Order_Date":"2026-11-10","Stat -> Request validation failed: Invalid request body. Missing field in body: Vendor.
- trade_create_record {"data":{"Customer":"EXATRON","Order_Date":"2026-11-10","Sales_Order":51041,"Status":"Open"},"entity":"dbo_Sales_Order","node":"i66"} -> Request validation failed: Invalid request body. Missing field in body: Customer_PO.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"TI-BAR-1"},"fields":{"Location":"Rack C1"},"node":"i41"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","keys":{"Material":"AL-6061-BAR-2"},"fields":{"Location":"Rack C2"}} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_read_records {"entity":"dbo_Equipment","filter":"startswith(Description, 'Rack')"} -> $filter query parameter is not well formed.
- production_create_record {"entity":"dbo_Equipment","data":{"Equipment":"RACK-C1","Description":"Storage rack C1 (titanium)","Status":"In service"},"node":"i82"} -> Permission denied for create on entity \u0027dbo_Equipment\u0027. You do not have permission to perform Create operation for this entity.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C1"},"keys":{"Material":"AL-6061-BAR-2"},"node":"i40"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_update_record {"entity":"dbo_Material","fields":{"Location":"Rack C2"},"keys":{"Material":"TI-BAR-1"},"node":"i41"} -> Permission denied for update on entity \u0027dbo_Material\u0027. You do not have permission to perform Update operation for this entity.
- production_create_record {"data":{"Description":"Slow leak in front left tire.","Equipment":"FL-TOYOTA","Status":"Open"},"entity":"dbo_Maintenance","node":"i90"} -> Request validation failed: Invalid request body. Missing field in body: Opened.
- trade_read_records {"entity":"dbo_Customer","filter":"startswith(Name,'Brightline')","select":"Customer,Name"} -> $filter query parameter is not well formed.
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Customer eq 'BRIGHTLINE' and Customer eq 'BRIGHTLINE'","select":"Sales_Order,Customer_PO,Customer,Status,Quantity,Price,Part_Number, -> Invalid field to be returned requested: Quantity
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Customer eq 'BRIGHTLINE' and Customer eq 'BRIGHTLINE'","select":"Sales_Order,Customer_PO,Customer,Status,Price,Part_Number,Job"} -> Invalid field to be returned requested: Price
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Customer eq 'BRIGHTLINE' and Customer eq 'BRIGHTLINE'","select":"Sales_Order,Customer_PO,Customer,Status,Part_Number,Job"} -> Invalid field to be returned requested: Part_Number
- trade_read_records {"entity":"dbo_Sales_Order","filter":"Customer eq 'BRIGHTLINE' and Customer eq 'BRIGHTLINE'","select":"Sales_Order,Customer_PO,Customer,Status,Job"} -> Invalid field to be returned requested: Job
- production_read_records {"entity":"dbo_Job_Operation","after":"W3siRW50aXR5TmFtZSI6ImRib19Kb2JfT3BlcmF0aW9uIiwiRmllbGRWYWx1ZSI6NSwiRGlyZWN0aW9uIjowfV0="} -> Value cannot be null. (Parameter \u0027key\u0027)\n   at System.Collections.Generic.Dictionary\u00602.FindValue(TKey key)\n   at Azure.DataA
- people_read_records {"entity":"dbo_Employee","first":1,"select":"*"} -> Invalid field to be returned requested: *
- people_read_records {"entity":"dbo_Employee","filter":"First_Name eq 'Kayla'","select":"*"} -> Invalid field to be returned requested: *
- people_read_records {"after":"r110","entity":"dbo_Employee","first":10} -> \u00270xEF\u0027 is an invalid start of a value. Path: $ | LineNumber: 0 | BytePositionInLine: 0.\n   at System.Text.Json.ThrowHelper.ReThro
- people_read_records {"after":"{\"first\":10}","entity":"dbo_Time_Punch"} -> The input is not a valid Base-64 string as it contains a non-base 64 character, more than two padding characters, or an illegal character am
- trade_create_record {"data":{"Description":"three saw blades for the Hyd-Mech band saw","Status":"Open","Vendor":"HYDMECH"},"entity":"dbo_Purchase_Order","node":"i102"} -> Request validation failed: Invalid request body. Missing field in body: Order_Date.

Graph rules broken (0):

- none

