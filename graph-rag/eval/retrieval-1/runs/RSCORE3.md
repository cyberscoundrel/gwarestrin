# Part 3: default neighbourhood, and with the shop's systems

Bridgeable wider facts (out/bridges.json): 31 of 74.

| graph | way | facts got / 127 | direct / 53 | wider / 74 | bridgeable wider got / 31 | stale | read calls med / max | source reads med / max (all) | input tokens med / max | output tokens med / max | seconds med / max | a search returned: nodes med / max; characters med / max (searches) | empty answers |
|---|---|--:|--:|--:|--:|--:|---|---|---|---|---|---|--:|
| A-1 | walk | 78 | 49 | 29 | 19 | 0 | 13 / 41 | - | 9573 / 50507 | 1241 / 3929 | 7 / 37 | - | 0 |
| A-2 | walk | 78 | 49 | 29 | 19 | 0 | 16 / 32 | - | 12731 / 35773 | 1646 / 4582 | 10 / 22 | - | 0 |
| B-1 | walk | 76 | 48 | 28 | 17 | 1 | 17 / 31 | - | 10377 / 30652 | 1484 / 6348 | 10 / 22 | - | 0 |
| B-2 | walk | 87 | 49 | 38 | 24 | 0 | 17 / 32 | - | 12355 / 23533 | 1677 / 3351 | 11 / 18 | - | 0 |
| C-1 | walk | 89 | 52 | 37 | 19 | 1 | 16 / 38 | - | 10508 / 35357 | 1662 / 4621 | 10 / 20 | - | 0 |
| C-2 | walk | 89 | 51 | 38 | 20 | 1 | 14 / 47 | - | 10918 / 41668 | 1592 / 3653 | 10 / 27 | - | 0 |
| A-1 | neighbourhood on call | 80 | 48 | 32 | 18 | 1 | 20 / 42 | - | 13352 / 47964 | 2141 / 4895 | 12 / 25 | 13 / 50; 3050 / 13349 (8) | 0 |
| A-2 | neighbourhood on call | 81 | 48 | 33 | 19 | 0 | 14 / 77 | - | 11130 / 104158 | 1410 / 4800 | 10 / 26 | 8 / 38; 1455 / 10216 (11) | 0 |
| B-1 | neighbourhood on call | 95 | 53 | 42 | 20 | 1 | 14 / 46 | - | 11136 / 68495 | 1512 / 6850 | 8 / 28 | 22 / 52; 5436 / 12962 (6) | 0 |
| B-2 | neighbourhood on call | 82 | 47 | 35 | 22 | 1 | 15 / 37 | - | 12997 / 70427 | 2071 / 4786 | 10 / 24 | 55 / 61; 13726 / 14975 (5) | 0 |
| C-1 | neighbourhood on call | 90 | 52 | 38 | 20 | 0 | 16 / 43 | - | 11809 / 53688 | 1355 / 4748 | 8 / 22 | 49 / 66; 11540 / 17205 (7) | 0 |
| C-2 | neighbourhood on call | 88 | 49 | 39 | 20 | 1 | 15 / 51 | - | 10982 / 71639 | 1509 / 4275 | 9 / 22 | 24 / 48; 5899 / 11232 (5) | 1 |
| A-1 | default neighbourhood | 82 | 51 | 31 | 19 | 1 | 7 / 24 | 0 / 0 (0) | 13181 / 46463 | 1564 / 2677 | 8 / 16 | 13 / 58; 3097 / 16018 (57) | 0 |
| A-2 | default neighbourhood | 76 | 46 | 30 | 17 | 1 | 6 / 21 | 0 / 0 (0) | 11381 / 49283 | 1378 / 3218 | 7 / 15 | 14 / 62; 3365 / 16176 (68) | 0 |
| B-1 | default neighbourhood | 84 | 48 | 36 | 17 | 0 | 5 / 14 | 0 / 0 (0) | 13884 / 76056 | 1261 / 3835 | 6 / 51 | 24 / 70; 6198 / 20489 (54) | 0 |
| B-2 | default neighbourhood | 85 | 52 | 33 | 19 | 1 | 6 / 22 | 0 / 0 (0) | 16671 / 50844 | 1404 / 4269 | 8 / 19 | 26 / 66; 6496 / 19425 (60) | 0 |
| C-1 | default neighbourhood | 95 | 53 | 42 | 23 | 1 | 7 / 20 | 0 / 0 (0) | 14063 / 137404 | 1219 / 4029 | 6 / 21 | 20 / 58; 4909 / 15402 (64) | 0 |
| C-2 | default neighbourhood | 97 | 53 | 44 | 23 | 0 | 6 / 13 | 0 / 0 (0) | 15333 / 52288 | 1216 / 2906 | 6 / 15 | 22 / 71; 6226 / 19527 (60) | 0 |
| A-1 | default neighbourhood + sources | 92 | 49 | 43 | 25 | 1 | 16 / 28 | 8 / 14 (145) | 56070 / 146147 | 2164 / 6776 | 14 / 47 | 16 / 63; 3899 / 17326 (69) | 0 |
| A-2 | default neighbourhood + sources | 92 | 50 | 42 | 24 | 0 | 12 / 28 | 6 / 15 (112) | 45871 / 136418 | 2340 / 6281 | 12 / 25 | 9 / 56; 2189 / 16919 (81) | 0 |
| B-1 | default neighbourhood + sources | 93 | 53 | 40 | 21 | 1 | 12 / 37 | 7 / 16 (132) | 66459 / 169310 | 2458 / 10314 | 15 / 55 | 17 / 70; 4752 / 21382 (83) | 0 |
| B-2 | default neighbourhood + sources | 90 | 51 | 39 | 22 | 1 | 14 / 26 | 8 / 14 (137) | 78265 / 212435 | 3391 / 13078 | 19 / 92 | 28 / 83; 7648 / 23440 (69) | 0 |
| C-1 | default neighbourhood + sources | 92 | 51 | 41 | 25 | 1 | 11 / 30 | 7 / 14 (119) | 60137 / 210575 | 2082 / 6563 | 13 / 27 | 20 / 98; 5493 / 26782 (65) | 0 |
| C-2 | default neighbourhood + sources | 93 | 53 | 40 | 21 | 1 | 13 / 26 | 6 / 13 (106) | 58042 / 143869 | 2276 / 6125 | 13 / 26 | 26 / 61; 7181 / 17850 (58) | 0 |

Means over the six graphs: walk: got 82.8, wider 33.2, bridgeable wider 19.7; neighbourhood on call: got 86.0, wider 36.5, bridgeable wider 19.8; default neighbourhood: got 86.5, wider 36.0, bridgeable wider 19.7; default neighbourhood + sources: got 92.0, wider 40.8, bridgeable wider 23.0

## The facts no way got in part 2 (15), got in part 3 by

- o04: buy the 4140 bar before the December 1 price increase [bridgeable]: nobody
- o06: three saw blades ordered for the Hyd-Mech [no bridge]: nobody
- o07: Diep is running CNC 5 [no bridge]: default neighbourhood, default neighbourhood + sources
- o07: inspection has been backed up [no bridge]: nobody
- o11: Exatron takes partial shipments [no bridge]: default neighbourhood + sources
- o12: CNC 2 runs at reduced speed (worn spindle bearing) [no bridge]: default neighbourhood + sources
- o12: inspection has been backed up [bridgeable]: default neighbourhood + sources
- o12: Lucas on Saturday overtime to clear the Exatron backlog [no bridge]: nobody
- o12: Exatron's floaters are due December 19 [no bridge]: nobody
- o14: Tomas strained his back lifting a bundle [no bridge]: nobody
- o14: Diep's lifting limit was lifted [no bridge]: nobody
- o15: Exatron's floater price rises to 15.10 [no bridge]: default neighbourhood + sources
- o16: two second-shift operator openings posted [no bridge]: nobody
- o17: Toro wants PO 4471 rushed [bridgeable]: default neighbourhood + sources
- o18: the owner plans to retire in two years and sell [no bridge]: default neighbourhood, default neighbourhood + sources

## Facts no way got in any part (8)

- o04: buy the 4140 bar before the December 1 price increase [bridgeable]
- o06: three saw blades ordered for the Hyd-Mech
- o07: inspection has been backed up
- o12: Lucas on Saturday overtime to clear the Exatron backlog
- o12: Exatron's floaters are due December 19
- o14: Tomas strained his back lifting a bundle
- o14: Diep's lifting limit was lifted
- o16: two second-shift operator openings posted

Answering cost (USD), part 3: 0.616
