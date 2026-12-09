// Round six: the two scorer rules that seeding needs, apart so the self-test can check them on a made-up graph.
//
//   duplicates   a node the worker made (merged away or not) whose row is already the row of an OLDER node, seeded or
//                not. Its row: the row of the node it was merged into, else its label's row (by key or by name).
//                This is "a new node made for a row a seeded node already stands for, however it shows up"; in an
//                unseeded run it is round four's "two nodes for one row" counted from the newer node.
//   seedLinks    the sections' links to a seeded node whose row the key does not expect for that note: all of them, and
//                those in a table the note does expect a row of (which the round-four count calls a wrong-row link).
const idNo = (id) => Number(String(id).slice(1));
/** instances: graph.json instances; rowOf(id): the row of a live node's label, or null; finalOf(id): live node */
export function duplicates({ instances, rowOf, finalOf }) {
  const rowNow = (i) => rowOf(finalOf(i.id)?.id);
  const out = [];
  for (const i of instances) {
    if (i.made_by === "seed" || i.made_by === "exploration") continue;
    const row = rowNow(i);
    if (!row) continue;
    const merged = Boolean(i.merged_into);
    const older = instances.find((j) => j.id !== i.id && idNo(j.id) < idNo(i.id) && (merged ? finalOf(j.id)?.id === finalOf(i.id)?.id || (!j.merged_into && rowOf(j.id) === row) : !j.merged_into && rowOf(j.id) === row));
    if (older) out.push({ id: i.id, name: i.names[0], row, older: older.id, older_seeded: ["seed", "exploration"].includes(finalOf(older.id)?.made_by) || ["seed", "exploration"].includes(older.made_by) || older.made_by === "seed", merged });
  }
  return out;
}
/** sections: [{ note, nodes: [live node] }]; expected(note): rows the key expects; rowOfNode(node): its resolved row */
export function seedLinks({ sections, expected, rowsOfNode, tableOf }) {
  const all = [];
  const inExpectedTable = [];
  for (const s of sections) {
    const want = expected(s.note);
    for (const n of s.nodes) {
      if (n.made_by !== "seed" && n.made_by !== "exploration") continue;
      for (const row of rowsOfNode(n)) {
        if (want.includes(row)) continue;
        const line = `${s.note}: ${JSON.stringify(n.names[0])} (${row})`;
        all.push(line);
        if (want.some((w) => tableOf(w) === tableOf(row))) inExpectedTable.push(line);
      }
    }
  }
  return { all, in_an_expected_table: inExpectedTable };
}
