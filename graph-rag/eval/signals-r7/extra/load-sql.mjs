#!/usr/bin/env node
// Round six: SQL that adds the invented rows to one of round six's own database copies, after test-sql/seed.mjs has
// made it. Written to stdout for sqlcmd inside round six's own SQL container (stack.sh seed). The literal and name
// handling is seed.mjs's. For a table with an identity key, the identity is set back to the largest standard key
// afterwards, so a row the caller adds gets the same key as in earlier rounds.
//   node extra/load-sql.mjs <database>
import { TABLES } from "../../../../test-sql/data.mjs";
import { EXTRA } from "../rows.mjs";

const NAME_RE = /^[A-Za-z][A-Za-z0-9_]{0,63}$/;
const ident = (n) => { if (!NAME_RE.test(n)) throw new Error(`not a plain SQL name: ${n}`); return `[${n}]`; };
const literal = (v, type) => (v === null || v === undefined ? "NULL" : type === "bit" ? (v ? "1" : "0") : typeof v === "number" ? String(v) : `N'${String(v).replace(/'/g, "''")}'`);
const db = process.argv[2];
if (!db || !/^GwSynth[A-D]$/.test(db)) { console.error("usage: load-sql.mjs GwSynthA|B|C|D (round six's own copies only)"); process.exit(2); }
const out = ["SET NOCOUNT ON;", `USE ${ident(db)};`, "GO"];
for (const [name, t] of Object.entries(TABLES)) {
  const rows = EXTRA[name] ?? [];
  if (!rows.length) continue;
  const idCol = t.columns.find((c) => c.identity);
  if (idCol) out.push(`SET IDENTITY_INSERT dbo.${ident(name)} ON;`);
  for (const row of rows) out.push(`INSERT INTO dbo.${ident(name)} (${t.columns.map((c) => ident(c.name)).join(", ")}) VALUES (${t.columns.map((c) => literal(row[c.name], c.type)).join(", ")});`);
  if (idCol) {
    out.push(`SET IDENTITY_INSERT dbo.${ident(name)} OFF;`);
    out.push(`DBCC CHECKIDENT ('dbo.${name}', RESEED, ${Math.max(...t.rows.map((r) => r[idCol.name]))}) WITH NO_INFOMSGS;`);
  }
}
out.push("GO");
process.stdout.write(`${out.join("\n")}\n`);
