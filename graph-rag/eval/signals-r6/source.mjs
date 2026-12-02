// The source side of the test: three separately addressable interfaces, one per oracle, over the lane's one DAB.
//
// Chosen as the simpler of the two ways the brief allows: one DAB endpoint, its tools offered three times under the
// oracle's name (production_read_records, people_read_records, trade_read_records, and so on), each copy restricted to
// its oracle's tables. A call that names another oracle's table is refused here, as a separate endpoint would refuse it.
//
// This wrapper also stands in for a source service in two ways the graph and the agents do not:
//   - for every write that SUCCEEDS it posts a receipt to the graph (the table, the key, the data as written, who,
//     when, which interface), so write signals do not depend on an agent reporting. Second round: the write tools
//     take an optional argument "node", the graph node the write is for; it is taken off before the call goes to the
//     data source and travels with the receipt, so the graph can file the receipt on that node;
//   - for every read that WORKED (returned at least one row) it hands the runner the call as it ran (`onRead`), and
//     the runner gives back a short reference that is returned to the caller as "read_ref" at the head of the result.
//     Second round: a view is that call, by its reference, not text the caller types again. Still nothing becomes a
//     read signal unless the caller hands the reference back.
import { keyColumn } from "../../../test-sql/data.mjs";

const BASE = ["describe_entities", "read_records", "create_record", "update_record"];
// what the caller is told about the two second-round changes: in the tools' own descriptions and nowhere else
export const NODE_ARGUMENT = {
  tool: 'Takes one more, optional argument, "node": the id of the node in the graph\'s reply that this write is for. The receipt of the write is then filed on that node in the graph.',
  argument: "Optional. The id of the node in the graph's reply that this write is for, for example i12. It is not sent to the data source; the receipt of the write is filed on that node in the graph.",
};
export const READ_REF = 'A read that returns at least one row also returns "read_ref", a short reference to this exact call.';
const errorText = (toolName, type, message) => JSON.stringify({ toolName, status: "error", error: { type, message } }, null, 2);
const parse = (text) => {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};
/** the call text of a tool call, in the interface's own form: the tool's name, then its arguments as JSON */
export const callText = (tool, args) => `${tool} ${JSON.stringify(args ?? {}).replace(/":/g, '": ').replace(/,"/g, ', "')}`;
/** a call text taken apart again: { tool, args } or null */
export function parseCall(text) {
  const m = /^\s*([A-Za-z_]+)\s*(\{[\s\S]*\})\s*$/.exec(String(text ?? ""));
  const args = m ? parse(m[2]) : null;
  return m && args ? { tool: m[1], args } : null;
}
/** a call text in one canonical spelling, to tell whether two are the same call */
export function canonical(text) {
  const c = parseCall(text);
  if (!c) return String(text ?? "").trim();
  const sort = (v) => (Array.isArray(v) ? v.map(sort) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sort(v[k])])) : v);
  return `${c.tool} ${JSON.stringify(sort(c.args))}`;
}

/**
 * `session`: the lane's DAB (eval/driver/agent.mjs mcpSession). `oracles`: the oracle nodes; `owner`: table -> oracle.
 * Returns the caller's source tools: [{ name, description, schema, call, oracle, base }].
 */
export async function oracleTools({ session, oracles, owner, onReceipt = () => {}, onRead = () => {}, by = "caller" }) {
  const listed = (await session.list()).filter((t) => BASE.includes(t.name));
  const out = [];
  for (const o of oracles) {
    const mine = new Set(Object.entries(owner).filter(([, x]) => x === o.oracle).map(([e]) => e));
    for (const t of listed) {
      const name = `${o.oracle}_${t.name}`;
      const write = t.name === "create_record" || t.name === "update_record";
      const base = t.inputSchema ?? { type: "object", properties: {} };
      out.push({
        name,
        oracle: o.oracle,
        base: t.name,
        description: `Data source "${o.oracle}". ${t.description ?? ""}${write ? ` ${NODE_ARGUMENT.tool}` : t.name === "read_records" ? ` ${READ_REF}` : ""}`,
        schema: write ? { ...base, properties: { ...(base.properties ?? {}), node: { type: "string", description: NODE_ARGUMENT.argument } } } : base,
        call: async (argsIn = {}) => {
          // the node argument is the graph's, not the data source's: it is taken off here and goes with the receipt
          const { node = null, ...args } = write ? (argsIn ?? {}) : { ...(argsIn ?? {}), node: null };
          if (t.name === "describe_entities") {
            const r = await session.call(t.name, {});
            const j = parse(r.text);
            if (r.error || !j?.entities) return r;
            const entities = j.entities.filter((e) => mine.has(e.name));
            return { text: JSON.stringify({ ...j, entities, count: entities.length }, null, 2), error: false };
          }
          const entity = String(args.entity ?? "");
          if (!mine.has(entity)) return { text: errorText(t.name, "EntityNotFound", `Entity '${entity}' is not defined in the data source ${o.oracle}.`), error: true };
          const r = await session.call(t.name, args);
          if (r.error) return r;
          const j = parse(r.text);
          const table = entity.replace(/^dbo_/, "");
          if (t.name === "read_records") {
            const rows = j?.result?.value ?? [];
            if (!rows.length || !j) return r;
            const ref = onRead({ oracle: o.oracle, table: entity, tool: name, args, rows: rows.length, keys: rows.map((row) => row[keyColumn(table)]) });
            // the reference goes first, so it is seen even when a long result is cut
            return ref ? { text: JSON.stringify({ read_ref: ref, ...j }, null, 2), error: false } : r;
          } else {
            const row = t.name === "create_record" ? (j?.result?.value?.[0] ?? j?.result ?? {}) : (j?.result ?? {});
            const key = t.name === "update_record" ? (args.keys?.[keyColumn(table)] ?? row[keyColumn(table)]) : row[keyColumn(table)];
            onReceipt({ oracle: o.oracle, table: entity, key, kind: t.name === "create_record" ? "created" : "updated", data: t.name === "create_record" ? (args.data ?? {}) : (args.fields ?? {}), by, interface: name, node: typeof node === "string" && node.trim() ? node.trim() : null });
          }
          return r;
        },
      });
    }
  }
  return out;
}

/**
 * Run a stored view again, by code, and say whether it returns exactly the row its key names.
 * Returns { ok, rows, why }.
 */
export async function rerunView({ session, owner, view, table, key }) {
  const c = parseCall(view);
  if (!c) return { ok: false, rows: null, why: "the stored text is not a call" };
  const m = /^(.+)_(read_records)$/.exec(c.tool);
  if (!m) return { ok: false, rows: null, why: `not a read call: ${c.tool}` };
  const entity = String(c.args.entity ?? "");
  if (owner[entity] !== m[1]) return { ok: false, rows: null, why: `${entity || "no table"} is not a table of ${m[1]}` };
  const r = await session.call("read_records", c.args);
  if (r.error) return { ok: false, rows: null, why: `refused: ${(/"message":\s*"([^"]*)/.exec(r.text)?.[1] ?? r.text).slice(0, 120)}` };
  const rows = parse(r.text)?.result?.value ?? [];
  const col = keyColumn(entity.replace(/^dbo_/, ""));
  const named = rows.filter((row) => String(row[col]).trim().toLowerCase() === String(key).trim().toLowerCase());
  if (entity.toLowerCase() !== String(table).toLowerCase()) return { ok: false, rows: rows.length, why: `the view reads ${entity}, the key is of ${table}` };
  if (rows.length === 1 && named.length === 1) return { ok: true, rows: 1, why: null };
  return { ok: false, rows: rows.length, why: named.length ? `returns ${rows.length} rows, the keyed row among them` : `returns ${rows.length} rows, none with the key` };
}
