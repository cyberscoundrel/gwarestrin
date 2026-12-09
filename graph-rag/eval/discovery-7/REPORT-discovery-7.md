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
