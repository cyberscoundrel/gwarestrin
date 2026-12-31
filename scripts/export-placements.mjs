#!/usr/bin/env node
// One time, before the first start of an app without profile positions: that app drops a profile's `positions` when it
// loads profiles.json, so take them out for graph-rag, which keeps them from now on (graph-rag/src/placements.js).
//   node scripts/export-placements.mjs admin=/path/to/profiles.json alice=... > graph-rag-config/profile-placements.import.json
// graph-rag reads that file at start (PLACEMENTS_IMPORT) and takes each profile it doesn't know a placement for.
import { readFileSync } from "node:fs";

const out = [];
for (const arg of process.argv.slice(2)) {
  const at = arg.indexOf("=");
  if (at < 1) throw new Error(`give person=/path/to/profiles.json, not ${arg}`);
  const doc = JSON.parse(readFileSync(arg.slice(at + 1), "utf8"));
  const profiles = Array.isArray(doc) ? doc : Array.isArray(doc.profiles) ? doc.profiles : Object.values(doc.profiles ?? {});
  let n = 0;
  for (const p of profiles) {
    if (!Array.isArray(p?.positions) || !p.positions.length) continue;
    out.push({ person: arg.slice(0, at), profile: p.id, label: p.name ?? null, positions: p.positions });
    n++;
  }
  console.error(`${arg.slice(0, at)}: ${profiles.length} profiles, ${n} placed`);
}
console.log(JSON.stringify(out, null, 1));
