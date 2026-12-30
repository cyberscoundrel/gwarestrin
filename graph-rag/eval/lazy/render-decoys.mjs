// Renders decoys.mjs into decoy-nodes.txt, in the layout of source-nodes.txt (the 12 real nodes, written by hand).
//   node graph-rag/eval/lazy/render-decoys.mjs
import { writeFileSync } from "node:fs";
import { DECOYS } from "./decoys.mjs";

const j = (o) => JSON.stringify(o).replace(/":/g, '": ').replace(/,"/g, ', "');
function render(d) {
  const [key, keyType, keyDesc] = d.k;
  const e = `dbo_${d.n}`;
  const where =
    d.w === "none"
      ? "This table takes no changes through this MCP."
      : d.w === "update"
        ? "Change a row with mssql_update_record. New rows are not accepted."
        : "Change a row with mssql_update_record. Add a row with mssql_create_record.";
  const L = [];
  L.push(`=== ${d.n} ===`);
  L.push(`Holds: ${d.h}`);
  L.push(`Where: MCP "mssql" (Data API builder), entity ${e}. Read with mssql_read_records. ${where}`);
  L.push(`Row key: ${key} (${keyType === "int" ? "whole number" : "text"}; ${keyDesc}).`);
  L.push("Columns:");
  L.push(`- ${key}: ${keyType}, the key.${keyType === "int" && /numbered by the database/.test(keyDesc) && d.w === "create" ? " Numbered for you: never give it in a new row." : ""}`);
  for (const c of d.c) {
    const [name, type, meaning] = c.split("|");
    L.push(`- ${name}: ${type}${meaning ? `. ${meaning}` : "."}`);
  }
  L.push("Query hints:");
  L.push(`- Entity names carry the dbo_ prefix: ${e}, never ${d.n}.`);
  L.push("- Filters take eq, ne, gt, ge, lt, le, and, or, not. contains(), startswith() and endswith() are refused; match a whole value with eq (letter case does not matter).");
  L.push("- Numbers and true/false are unquoted; text is in single quotes.");
  L.push('- A date in a filter is written 2026-01-31T00:00:00Z, unquoted; in a new or changed row it is "2026-01-31".');
  L.push("- Use only the column names above; any other name is refused.");
  L.push(`- ${d.x}`);
  L.push(`Lookup example: mssql_read_records ${j({ entity: e, filter: d.lf })}`);
  if (d.w === "none") L.push("Changes: not accepted here.");
  else {
    const keyValue = keyType === "int" ? Number(/(\d+)/.exec(d.lf.includes(`${key} eq`) ? d.lf.split(`${key} eq`)[1] : "")?.[1] ?? 901) : (/'([^']+)'/.exec(d.lf.includes(`${key} eq`) ? d.lf.split(`${key} eq`)[1] : "")?.[1] ?? "X-1");
    L.push(`Update example: mssql_update_record ${j({ entity: e, keys: { [key]: keyValue }, fields: d.u })}`);
    if (d.w === "create") L.push(`New row example: mssql_create_record ${j({ entity: e, data: d.nr })}`);
  }
  return L.join("\n");
}
const names = new Set();
for (const d of DECOYS) {
  if (names.has(d.n)) throw new Error(`twice: ${d.n}`);
  names.add(d.n);
  if (d.w !== "none" && !d.u) throw new Error(`${d.n}: no update example`);
  if (d.w === "create" && !d.nr) throw new Error(`${d.n}: no new row example`);
}
const out = new URL("./decoy-nodes.txt", import.meta.url);
writeFileSync(out, DECOYS.map(render).join("\n\n") + "\n");
console.log(`${DECOYS.length} decoy nodes written`);
