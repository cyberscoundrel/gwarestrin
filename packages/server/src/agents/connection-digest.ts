/**
 * A short map of what a database connection holds, so agents don't spend
 * calls (and context) discovering it: for MCP servers with a
 * describe_entities tool (Data API builder), every table's name on one line,
 * plus the columns of the key tables the organization's description of the
 * connection mentions ("customers, jobs" -> dbo_Customer, dbo_Job), read
 * from one row's column names (never its values: DAB declares no fields).
 * Fetched once and cached for an hour; failures leave it out.
 */
import type { AttachedServer } from "../mcp/attached.js";
import { clientFor } from "../mcp/attached.js";
import { scoped } from "../util/log.js";

const log = scoped("connection-digest");
const TTL_MS = 3_600_000;
const cache = new Map<string, { at: number; digest: string | null }>();


/** table names from a describe_entities answer */
export function entityNames(text: string): string[] {
  try {
    const j = JSON.parse(text) as { entities?: Array<{ name?: string }> };
    return (j.entities ?? []).map((e) => String(e.name ?? "")).filter(Boolean);
  } catch {
    return [];
  }
}

/** the tables a description names: "customers, jobs (work orders)" -> dbo_Customer, dbo_Job */
export function keyTables(description: string | undefined, names: string[], max = 6): string[] {
  if (!description) return [];
  const words = new Set(
    description
      .toLowerCase()
      .split(/[^a-z0-9_]+/)
      .filter((w) => w.length > 2)
      .flatMap((w) => [w, w.replace(/ies$/, "y"), w.replace(/s$/, "")]),
  );
  const bare = (n: string) => n.replace(/^[a-z]+_/i, "").toLowerCase();
  return names.filter((n) => words.has(bare(n)) || words.has(n.toLowerCase())).slice(0, max);
}

/** "dbo_Customer: Customer, Name, Status, …" lines from a describe_entities answer */
export function formatEntities(text: string, max = 40): string | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return null;
  }
  // find the list of entities wherever the server put it
  const lists: unknown[][] = [];
  const walk = (v: unknown, depth: number) => {
    if (depth > 4 || !v || typeof v !== "object") return;
    if (Array.isArray(v)) {
      if (v.some((x) => x && typeof x === "object" && ("name" in x || "entity" in x))) lists.push(v);
      return;
    }
    for (const x of Object.values(v)) walk(x, depth + 1);
  };
  walk(parsed, 0);
  const entities = lists.sort((a, b) => b.length - a.length)[0];
  if (!entities?.length) return null;
  const nameOf = (x: Record<string, unknown>) => String(x.name ?? x.entity ?? "");
  const fieldsOf = (x: Record<string, unknown>) => {
    const f = (x.fields ?? x.columns ?? x.properties) as unknown;
    if (Array.isArray(f)) return f.map((c) => (typeof c === "string" ? c : String((c as Record<string, unknown>)?.name ?? ""))).filter(Boolean);
    if (f && typeof f === "object") return Object.keys(f);
    return [];
  };
  const lines = (entities as Array<Record<string, unknown>>)
    .filter((e) => e && typeof e === "object" && nameOf(e))
    .slice(0, max)
    .map((e) => {
      const fields = fieldsOf(e);
      return `- ${nameOf(e)}${fields.length ? `: ${fields.slice(0, 10).join(", ")}${fields.length > 10 ? ", …" : ""}` : ""}`;
    });
  return lines.length ? lines.join("\n") + (entities.length > max ? `\n- … and ${entities.length - max} more` : "") : null;
}

export async function connectionDigest(server: AttachedServer, description?: string): Promise<string | null> {
  const { name } = server;
  if (!server.def.url) return null;
  const key = `${name}|${description ?? ""}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.digest;
  let digest: string | null = null;
  try {
    const client = clientFor(server, 8_000);
    const toolNames = (await client.listTools()).map((t) => t.name);
    if (toolNames.includes("describe_entities")) {
      const text = await client.callTool("describe_entities", { nameOnly: true });
      const names = entityNames(text);
      const lines: string[] = [];
      // a server that does describe its fields: use that
      const described = formatEntities(text);
      if (described && /: /.test(described)) lines.push(described);
      else if (names.length) {
        const prefix = names.every((n) => n.startsWith("dbo_")) ? "dbo_" : "";
        lines.push(`Tables (${names.length}${prefix ? `, all named ${prefix}…` : ""}): ${names.map((n) => n.slice(prefix.length)).join(", ")}`);
        if (toolNames.includes("read_records")) {
          for (const t of keyTables(description, names)) {
            const row = await client.callTool("read_records", { entity: t, first: 1 }).catch(() => "{}");
            const cols = Object.keys(((JSON.parse(row || "{}") as { result?: { value?: Array<Record<string, unknown>> } }).result?.value ?? [])[0] ?? {});
            if (cols.length) lines.push(`${t} columns: ${cols.slice(0, 25).join(", ")}${cols.length > 25 ? ", …" : ""}`);
          }
        }
      }
      digest = lines.length ? lines.join("\n") : null;
    }
  } catch (e) {
    log.warn(`no table summary for ${name}: ${e instanceof Error ? e.message : String(e)}`);
  }
  cache.set(key, { at: Date.now(), digest });
  return digest;
}
