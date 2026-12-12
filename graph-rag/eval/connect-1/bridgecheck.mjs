#!/usr/bin/env node
// retrieval-1 part 3: every record out/bridges.json cites, read from the synthetic DB through this lane's DAB (reads
// only). No model.   stack.sh run bc a bridgecheck.mjs   -> out/bridges-check.json
import { readFileSync, writeFileSync } from "node:fs";
import { mcpSession } from "../driver/agent.mjs";
import { keyColumn } from "../../../test-sql/data.mjs";
const B = JSON.parse(readFileSync(new URL("./out/bridges.json", import.meta.url), "utf8")).facts;
const s = mcpSession(process.env.ORACLE_DAB_URL);
const rows = {};
const out = [];
for (const f of B) for (const rec of f.records) {
  const [table, ...k] = rec.split(":");
  const key = k.join(":");
  rows[table] ??= JSON.parse((await s.call("read_records", { entity: table, first: 1000 })).text).result?.value ?? [];
  const kc = keyColumn(table.replace(/^dbo_/, ""));
  const row = rows[table].find((r) => String(r[kc]) === key);
  out.push({ q: f.q, fact: f.fact, record: rec, found: Boolean(row), row: row ?? null });
}
writeFileSync(new URL("./out/bridges-check.json", import.meta.url), JSON.stringify(out, null, 1));
console.log(`${out.length} cited records, ${out.filter((x) => x.found).length} found in the DB, ${out.filter((x) => !x.found).length} not found`);
