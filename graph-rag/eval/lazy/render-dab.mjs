// The lazy probes' one DAB config and the grants that go with it, written into <run>/dab/dab-config.json and
// <run>/writable.json. No credentials: the container gets its connection string from its own environment.
//
//   node graph-rag/eval/lazy/render-dab.mjs <run dir>
//
// One endpoint, as a caller agent would hold one source MCP: every one of the 12 tables is readable; create and update
// are enabled exactly where test-sql/data.mjs WRITABLE allows them. Delete is never enabled (the probe offers no
// delete tool and no task deletes).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TABLES, WRITABLE, entityOf } from "../../../test-sql/data.mjs";

const out = process.argv[2];
if (!out) {
  console.error("usage: render-dab.mjs <run dir>");
  process.exit(2);
}
const writable = Object.fromEntries(Object.keys(TABLES).map((t) => [t, (WRITABLE[t] ?? []).filter((a) => a !== "delete")]));
const off = { rest: { enabled: false }, graphql: { enabled: false } };
const entities = {};
for (const [table, actions] of Object.entries(writable)) {
  entities[entityOf(table)] = {
    source: { object: `dbo.${table}`, type: "table" },
    permissions: [{ role: "anonymous", actions: [{ action: "read" }, ...actions.map((action) => ({ action }))] }],
    mcp: { "dml-tools": true },
    ...off,
  };
}
const config = {
  $schema: "https://github.com/Azure/data-api-builder/releases/latest/download/dab.draft.schema.json",
  "data-source": { "database-type": "mssql", "connection-string": "@env('GWSYNTH_DAB_CONNECTION')" },
  entities,
  runtime: {
    rest: { enabled: false },
    graphql: { enabled: false },
    host: { mode: "development", authentication: { provider: "Simulator" } },
    mcp: { description: "The shop's ERP database. Use describe_entities, then read_records; create_record and update_record where a table allows it." },
  },
};
mkdirSync(join(out, "dab"), { recursive: true });
writeFileSync(join(out, "dab", "dab-config.json"), JSON.stringify(config, null, 2) + "\n");
writeFileSync(join(out, "writable.json"), JSON.stringify(writable, null, 2) + "\n");
