# Part 4: was the agent shown the wider facts it missed?

| graph | way | wider missed | 1 shown, not used | 2 in reach (3 connections), not shown | 3 not connected | 4 systems only, hop not made | wider got |
|---|---|--:|--:|--:|--:|--:|--:|
| A-1 | default neighbourhood | 43 | 10 | 2 | 24 | 7 | 31 |
| A-1 | default neighbourhood + systems | 31 | 13 | 2 | 15 | 1 | 43 |
| A-1-note | default neighbourhood | 41 | 13 | 2 | 20 | 6 | 33 |
| A-1-note | default neighbourhood + systems | 38 | 10 | 7 | 16 | 5 | 36 |
| A-1-one | default neighbourhood | 41 | 13 | 3 | 20 | 5 | 33 |
| A-1-one | default neighbourhood + systems | 41 | 11 | 5 | 18 | 7 | 33 |
| B-1 | default neighbourhood | 38 | 14 | 7 | 12 | 5 | 36 |
| B-1 | default neighbourhood + systems | 34 | 19 | 4 | 9 | 2 | 40 |
| B-1-note | default neighbourhood | 33 | 11 | 5 | 12 | 5 | 41 |
| B-1-note | default neighbourhood + systems | 24 | 12 | 3 | 8 | 1 | 50 |
| B-1-one | default neighbourhood | 36 | 17 | 1 | 12 | 6 | 38 |
| B-1-one | default neighbourhood + systems | 29 | 12 | 1 | 12 | 4 | 45 |

| graph | wider facts with a holding note within 2 / 3 connections of the direct notes (of 74) | connections | neighbourhood within two connections of a note: nodes median / max; characters median / max |
|---|---|--:|---|
| A-1 | 24 / 32 | 339 | 9 / 38; 1121 / 6459 |
| A-1-note | 28 / 36 | 433 | 12 / 43; 2065 / 8739 |
| A-1-one | 25 / 32 | 348 | 9 / 38; 1121 / 6615 |
| B-1 | 34 / 43 | 450 | 11 / 45; 1570 / 8274 |
| B-1-note | 36 / 48 | 534 | 14 / 49; 2292 / 10291 |
| B-1-one | 34 / 44 | 454 | 11 / 45; 1572 / 8346 |

## The 8 facts nobody reached in retrieval-1: shortest path from the direct notes

- A-1 o04 buy the 4140 bar before the December 1 price increase: not within six connections
- A-1 o06 three saw blades ordered for the Hyd-Mech: not within six connections
- A-1 o07 inspection has been backed up: not within six connections
- A-1 o12 Lucas on Saturday overtime to clear the Exatron backlog: not within six connections
- A-1 o12 Exatron's floaters are due December 19: not within six connections
- A-1 o14 Tomas strained his back lifting a bundle: not within six connections
- A-1 o14 Diep's lifting limit was lifted: not within six connections
- A-1 o16 two second-shift operator openings posted: not within six connections
- A-1-note o04 buy the 4140 bar before the December 1 price increase: not within six connections
- A-1-note o06 three saw blades ordered for the Hyd-Mech: not within six connections
- A-1-note o07 inspection has been backed up: not within six connections
- A-1-note o12 Lucas on Saturday overtime to clear the Exatron backlog: not within six connections
- A-1-note o12 Exatron's floaters are due December 19: not within six connections
- A-1-note o14 Tomas strained his back lifting a bundle: not within six connections
- A-1-note o14 Diep's lifting limit was lifted: not within six connections
- A-1-note o16 two second-shift operator openings posted: not within six connections
- A-1-one o04 buy the 4140 bar before the December 1 price increase: not within six connections
- A-1-one o06 three saw blades ordered for the Hyd-Mech: not within six connections
- A-1-one o07 inspection has been backed up: not within six connections
- A-1-one o12 Lucas on Saturday overtime to clear the Exatron backlog: not within six connections
- A-1-one o12 Exatron's floaters are due December 19: not within six connections
- A-1-one o14 Tomas strained his back lifting a bundle: not within six connections
- A-1-one o14 Diep's lifting limit was lifted: not within six connections
- A-1-one o16 two second-shift operator openings posted: not within six connections
- B-1 o04 buy the 4140 bar before the December 1 price increase: not within six connections
- B-1 o06 three saw blades ordered for the Hyd-Mech: not within six connections
- B-1 o07 inspection has been backed up: 6 connections: n:ux-ab02 —is about [note-instance]— i:i32 | i:i32 —is about [note-instance]— n:ux-aa07 | n:ux-aa07 —is about (starting pay rate) [note-class]— c:employee | c:employee —is about (layoffs) [note-class]— n:ux-af04 | n:ux-af04 —is about [note-instance]— i:i23 | i:i23 —is about [note-instance]— n:ux-note 13
- B-1 o12 Lucas on Saturday overtime to clear the Exatron backlog: not within six connections
- B-1 o12 Exatron's floaters are due December 19: not within six connections
- B-1 o14 Tomas strained his back lifting a bundle: not within six connections
- B-1 o14 Diep's lifting limit was lifted: not within six connections
- B-1 o16 two second-shift operator openings posted: not within six connections
- B-1-note o04 buy the 4140 bar before the December 1 price increase: not within six connections
- B-1-note o06 three saw blades ordered for the Hyd-Mech: not within six connections
- B-1-note o07 inspection has been backed up: 6 connections: n:ux-ab02 —is about [note-instance]— i:i32 | i:i32 —is about [note-instance]— n:ux-aa07 | n:ux-aa07 —is about (starting pay rate) [note-class]— c:employee | c:employee —is about (layoffs) [note-class]— n:ux-af04 | n:ux-af04 —is about [note-instance]— i:i23 | i:i23 —is about [note-instance]— n:ux-note 13
- B-1-note o12 Lucas on Saturday overtime to clear the Exatron backlog: not within six connections
- B-1-note o12 Exatron's floaters are due December 19: not within six connections
- B-1-note o14 Tomas strained his back lifting a bundle: not within six connections
- B-1-note o14 Diep's lifting limit was lifted: not within six connections
- B-1-note o16 two second-shift operator openings posted: not within six connections
- B-1-one o04 buy the 4140 bar before the December 1 price increase: not within six connections
- B-1-one o06 three saw blades ordered for the Hyd-Mech: not within six connections
- B-1-one o07 inspection has been backed up: 6 connections: n:ux-ab02 —is about [note-instance]— i:i32 | i:i32 —is about [note-instance]— n:ux-aa07 | n:ux-aa07 —is about (starting pay rate) [note-class]— c:employee | c:employee —is about (layoffs) [note-class]— n:ux-af04 | n:ux-af04 —is about [note-instance]— i:i23 | i:i23 —is about [note-instance]— n:ux-note 13
- B-1-one o12 Lucas on Saturday overtime to clear the Exatron backlog: not within six connections
- B-1-one o12 Exatron's floaters are due December 19: not within six connections
- B-1-one o14 Tomas strained his back lifting a bundle: not within six connections
- B-1-one o14 Diep's lifting limit was lifted: not within six connections
- B-1-one o16 two second-shift operator openings posted: not within six connections
