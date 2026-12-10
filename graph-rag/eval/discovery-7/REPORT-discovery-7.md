# Discovery-7: the note worker may link to classes (arm "wide")

**Takeaway.** With the wording and tools opened, the worker makes about ten times as many class links (31 and 34 per run, against 3 and 0), but about half of them only label the note itself (decision, action, problem, event). Instance linking dropped a little (66 and 69 of 82, against 73 and 72). Several memberships almost never happened: one, and it was wrong.

| old columns | merged-1 / merged-2 | wide-1 / wide-2 |
|---|---|---|
| links by key or name, of 82 | 73 / 72 | 66 / 69 |
| oracle flags right / wrong | 7/0 / 7/0 | 7/0 / 5/0 |
| lacked kinds placed right | 6 / 6 | 6 / 5 |
| wrong-row links | 2 / 2 | 2 / 2 |
| doubled rows | 2 / 1 | 1 / 0 |
| Diep right, of 6 | 6 / 6 | 6 / 4 |

| new counts | merged-1 / merged-2 | wide-1 / wide-2 |
|---|---|---|
| note-to-class links (notes with any) | 3 (2) / 0 | 31 (23) / 34 (24) |
| instances with more than one class, new / existing | 0 / 0 | 0/0 / 1/0 |
| relationships with a class at an end (dependencies) | 0 / 0 | 10 (1) / 13 (1) |
| note-to-class dependencies | 0 / 0 | 0 / 0 |
| Jev on all new statements: right / wrong / debatable | – | 8/31/2 / 8/38/2 |
| my key (17 entries, mine): hits | – | 3 / 6 |
| an expected instance link missing, and a class link in that note | 0 / 0 | 2 (ux-y02, ux-ac13) / 1 (ux-ac13) |

Jev's verdicts on the new statements:
- It judged 63 of 64 class links wrong. By my reading, about 15 of the 31 in wide-1 are the note typed as decision, action, problem or event, which I would call wrong. About 8 are a real kind: ux-t22's customer, part and job step; ux-aq10's employee; ux-ac13's storage place and material.
- Class relationships fared better: 15 of 23 judged right.

**Changed lines (before → after):**
- "A node is an instance of its deepest class only, never also of a class above it." → "A node can be an instance of several classes, but never of a class together with a class above it."
- "…make the node with graph_new_instance; do not link the section to a class instead." → "…make the node with graph_new_instance."
- "…and that class, the deepest that fits (more than one only when it truly belongs to classes on different branches)." → "…and every candidate class it is a member of (two subclasses of one parent too; never a class together with a class above it)."
- Step 1 gained: "If the note shows it is also a member of another candidate class, add that class with graph_add_class."
- "3. If the note is about a class as a whole and no single member of it, link the section to the class." → "3. In addition, link the section to every candidate class the note says something about as a kind, with graph_link and the class name. When the note states a relationship or dependency to a kind and not to one member, state it with graph_relate with the class name at that end; use "this note" as the other end when the note itself, not one of its members, stands in that relationship."
- Tool texts: graph_new_instance and graph_relate descriptions were changed, and a new tool graph_add_class was added. Every change is in out/prompt-changes.json.

**The note end:** "this note" is accepted as an end of graph_relate, but only paired with a class. Note to instance stays graph_link; class to class is refused.

**Examples:**
- ux-t22 "Several customers complained…": class link to customer. Good (Jev 0.18, I disagree).
- ux-ac13 "C1 for titanium": "C1 is the rack for titanium the class material". Good (0.91).
- ux-aq12 "meeting Corvane Medical about a possible order": this note → sales order. Good (0.60).
- ux-au04 "Kayla accepted the permanent job": a new node "kayla accepted" placed in decision and action. Bad (0.20).
- ux-ae15 "With the new coolant the dosing changes": "this note records the class decision". Bad (0.09).

**Spend:** $1.08 (127.804 → 128.881); $6.12 left.

**Commits:** 5203994 (freeze), plus the results commit.

---

# Part 2: runs fix-1 and fix-2 (move down instead of refusing; no class links that only label the note)

**Takeaway.**
- Both fixes did what they were for:
  - every add-class call now succeeds and is right: Kayla becomes temporary worker, then also employee;
  - note-label class links fell from 15 and 11 to 3 and 9.
- Instance linking recovered to 71 and 72 of 82 (wide: 66 and 69; merged: 73 and 72), and Diep is back to 6 of 6.
- The turn cap stayed at 12.

**Step 0: why wide lost links.**
- Not the turn cap: no note reached it in merged-1/2 or wide-1/2.
- The cause is the old client's 16,384-token output cap. In 6 notes of wide-1 and 5 of wide-2 (none in merged), the worker's first reply ran out with finish "length", blank, so the worker made no call and the note got no link at all.
- Those notes hold every expected link that merged made and wide missed:
  - wide-1: ux-m01 (3), ux-aa05, ux-ab05 (3), ux-ai04 (2);
  - wide-2: ux-y02, ux-ab02 (3), ux-ab06 (2).
- The two lost Diep links are in ux-ab02 and ux-ab06.
- The remaining miss is wide-1's ux-aq07: the worker searched and listed, but never linked SAW.
- In fix-1/2 the same cut happened in 3 notes each. The cap was not mine to change; it is the main remaining cause of lost links.

| turns per note | merged-1 | merged-2 | wide-1 | wide-2 | fix-1 | fix-2 |
|---|--:|--:|--:|--:|--:|--:|
| median / max / at the cap of 12 | 4/9/0 | 4/7/0 | 4/9/0 | 4/8/0 | 4/9/0 | 4/12/1 |
| first reply cut at 16,384 tokens | 0 | 0 | 6 | 5 | 3 | 3 |

| old columns | merged-1/2 | wide-1/2 | fix-1/2 |
|---|---|---|---|
| links by key or name, of 82 | 73 / 72 | 66 / 69 | 71 / 72 |
| oracle flags right / wrong | 7/0, 7/0 | 7/0, 5/0 | 6/0, 7/0 |
| lacked kinds placed right | 6 / 6 | 6 / 5 | 5 / 6 |
| wrong-row links | 2 / 2 | 2 / 2 | 2 / 2 |
| doubled rows | 2 / 1 | 1 / 0 | 1 / 3 |
| Diep right, of 6 | 6 / 6 | 6 / 4 | 6 / 6 |

| new counts | merged-1/2 | wide-1/2 | fix-1/2 |
|---|---|---|---|
| note-to-class links (notes) | 3 (2) / 0 | 31 (23) / 34 (24) | 21 (18) / 30 (24) |
| of them, my reading: names a kind / only labels the note / wrong | – | 8/15/8, 11/11/12 | 10/3/8, 8/9/13 |
| instances with more than one class | 0 / 0 | 0 / 1 (wrong: "kayla accepted" as decision + action) | 1 / 1 (Kayla, temporary worker + employee: right) |
| relationships with a class at an end (dependencies) | 0 / 0 | 10 (1) / 13 (1) | 20 (4) / 16 (1) |
| an expected instance link missing, with a class link in that note | 0 / 0 | 2 / 1 | 0 / 0 |

**Every add-class call:**

| run | calls | outcome |
|---|---|---|
| wide-1 | 2: Corvane → customer, Kayla → employee | both refused |
| wide-2 | 2: Kayla → temporary worker, Kayla → employee | both refused |
| fix-1 | 2: Kayla → temporary worker (moved down from person), Kayla → employee (added) | both right |
| fix-2 | 3: the same two for Kayla, plus Corvane Medical → customer (moved down from company) | Kayla's right; Corvane debatable, since it wants samples before its first order |

Classes given together with a class above them on new instances were kept lower, with no error. Examples:
- job 3260372 → certified job (dropped production job);
- Andre → temporary worker (dropped person);
- Glioxiomb → customer;
- Darrin S. → employee.

**Changed lines (before → after; out/prompt-changes-fix.json):**
- "A node can be an instance of several classes, but never of a class together with a class above it." → "A node can be an instance of several classes; a class below one it has moves it down."
- "(two subclasses of one parent too; never a class together with a class above it)" → "(two subclasses of one parent too)". The same cut was made in the graph_new_instance tool text.
- graph_add_class tool: "Never a class together with a class above it." → "A class below one it has moves it down."
- Step 3 gained: "Do not link the section to a class only to say what type of note this is (a decision, an action, a problem, an event)."

**Spend:** $0.86 for this part (128.882 → 129.741); $5.26 left.

**Commits:** 88ee6d1 (fixes frozen), plus the results commit.

---

# Part 3: runs nocap-1 and nocap-2 (fixes 1 and 2, the note worker with no limits)

**Takeaway.** With its limits removed, the note worker made the most correct instance links of any arm: 76 and 76 of 82 (merged 73/72, fix 71/72).
- No reply was cut, none was blank, every note got a worker call, and there were no idle aborts.
- It was cheaper per note than fix-1/2: a lower median of output tokens, and turns never above 6.
- Class links fell to 14 and 11. By my reading 12 and 9 of them name a kind, none only labels the note, and 2 and 2 put a class where the note names one member.

**The change** (frozen in a0edd24): `flow-run.mjs --nocap on` runs the note worker on recovery-2's stream client, with no worker turn cap. The thin adapter (worker-client.mjs) works like this:
- runAgent drops reasoning when it keeps an assistant message, so the adapter keeps the route's reasoning fields by the turn's first tool-call id and sends them back unchanged;
- it makes the same argument repairs as the old client;
- the caller keeps the old client.

| old columns | merged-1/2 | wide-1/2 | fix-1/2 | nocap-1/2 |
|---|---|---|---|---|
| links by key or name, of 82 | 73 / 72 | 66 / 69 | 71 / 72 | 76 / 76 |
| oracle flags right / wrong | 7/0, 7/0 | 7/0, 5/0 | 6/0, 7/0 | 6/0, 7/0 |
| lacked kinds placed right | 6 / 6 | 6 / 5 | 5 / 6 | 5 / 6 |
| wrong-row links | 2 / 2 | 2 / 2 | 2 / 2 | 2 / 2 |
| doubled rows | 2 / 1 | 1 / 0 | 1 / 3 | 1 / 1 |
| Diep right, of 6 | 6 / 6 | 6 / 4 | 6 / 6 | 6 / 6 |

| per note | fix-1 | fix-2 | nocap-1 | nocap-2 |
|---|---|---|---|---|
| output tokens, median / max | 6,538 / 33,897 | 6,849 / 32,412 | 5,425 / 21,833 | 4,425 / 20,746 |
| turns, median / max | 4 / 9 | 4 / 12 | 4 / 6 | 4 / 6 |
| seconds, median / max | 32 / 166 | 40 / 232 | 35 / 108 | 26 / 134 |
| replies cut / blank | 3 / 4 | 3 / 3 | 0 / 0 | 0 / 0 |
| notes with no worker call | 2 | 4 | 0 | 0 |
| idle aborts | 0 | 0 | 0 | 0 |

| new counts | fix-1/2 | nocap-1/2 |
|---|---|---|
| note-to-class links (notes) | 21 (18) / 30 (24) | 14 (10) / 11 (7) |
| my sort: names a kind / only labels the note / a class where the note names one member / other wrong | 10/3/8/0, 8/9/13/0 | 12/0/2/0, 9/0/2/0 |
| relationships with a class at an end (dependencies) | 20 (4) / 16 (1) | 12 (1) / 8 (1) |
| my reading of them: right / debatable / wrong | – | 10/2/0, 7/1/0 |
| instances with two classes | Kayla / Kayla | Kayla / Kayla (temporary worker + employee; right) |

**Class relationships:**
- Right, for example: "C1 is for titanium →material", "[this note] suspects scheduling is off for →job step", "Corvane Medical may place a first →order".
- Debatable: nocap-1's two ux-t03 statements about the fixtures, and nocap-2's bonus pool "depends on" →employee.
- Dependencies: nocap-1 "→material depends on Kvouskirk Metals" (marker-3); nocap-2 "year-end bonus pool depends on →employee" (marker-2).
- The member-for-class links were Kvouskirk and Glioxiomb (nocap-1), and Kvouskirk and the pin gauge set (nocap-2).

**Add-class calls**, both runs:
- Kayla → temporary worker (moved down from person), then → employee (added). Right.

**New instances moved down on creation:**
- Kvouskirk → vendor, Andre → temporary worker, job 3260372 → certified job: right.
- nocap-1's job 3260455 → certified job is wrong: ux-al04 says nothing about certs.

**Spend:** $0.83 (129.742 → 130.574; nocap-1 alone $0.46). The account now shows $24.43 left (total credits were raised to 155 during the run).

**Commits:** a0edd24 (frozen), plus the results commit.
