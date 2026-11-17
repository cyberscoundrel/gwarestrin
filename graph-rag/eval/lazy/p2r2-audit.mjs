// Prints every entity node of a probe 2 run beside what the scorer says it stands for, to check the matching by eye.
//   node p2-audit.mjs runs/p2r2-all68-1
import { readFileSync } from 'node:fs';
import { resolve } from './p2r2-score.mjs';
const g = JSON.parse(readFileSync(process.argv[2] + '/graph.json', 'utf8'));
for (const e of g.entities) {
  const r = resolve(e.name, e.kind);
  console.log(e.id + ' "' + e.name + '" (' + e.kind + ') x' + e.notes.length + ' -> ' + (r.row ? r.row.replace('mssql:dbo_', '') + (r.kind_differs ? ' [kind differs]' : '') + (r.by === 'hand' ? ' [hand]' : '') : r.ambiguous ? 'AMBIGUOUS ' + r.ambiguous.map((k) => k.replace('mssql:dbo_', '')).join('|') : r.thing ? 'not in db: ' + r.thing + (r.accepted ? ' [key accepts]' : '') : 'UNJUDGED'));
}
