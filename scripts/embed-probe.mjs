/**
 * graph-rag's embeddings and search, checked from outside; reads only.
 *
 *   MCP_URL=http://host:8000/mcp MCP_TOKEN_FILE=path LITELLM_URL=http://host:4000/v1 LITELLM_KEY_FILE=path \
 *     node scripts/embed-probe.mjs ["words to search for"]
 *
 * Nothing has a default: name the stack it runs against. The files hold a person's graph token and a gateway key.
 */
import { readFileSync } from "node:fs";

const need = (name) => {
  const value = process.env[name];
  if (!value) {
    console.error(`${name} is not set`);
    process.exit(2);
  }
  return value;
};
const MCP = need("MCP_URL");
const TOKEN = readFileSync(need("MCP_TOKEN_FILE"), "utf8").trim();
const LITELLM = need("LITELLM_URL");
const KEY = readFileSync(need("LITELLM_KEY_FILE"), "utf8").trim();
const words = process.argv[2] ?? "supplier";

let fails = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? `: ${detail}` : ""}`);
  if (!ok) fails++;
};

const emb = await fetch(`${LITELLM}/embeddings`, {
  method: "POST",
  headers: { "content-type": "application/json", authorization: `Bearer ${KEY}` },
  body: JSON.stringify({ model: "embed-minilm", input: ["sanity check"] }),
});
const dim = (await emb.json()).data?.[0]?.embedding?.length;
check("embeddings", emb.ok && dim === 384, `dim=${dim}`);

let id = 0;
async function rpc(method, params) {
  const r = await fetch(MCP, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream", authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify({ jsonrpc: "2.0", id: ++id, method, params }),
  });
  const text = await r.text();
  const line = text.split("\n").find((l) => l.startsWith("data:")) ?? text;
  return JSON.parse(line.replace(/^data:\s*/, ""));
}

const init = await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "probe", version: "0" } });
check("instructions served", Boolean(init.result?.instructions));
const names = (await rpc("tools/list", {})).result?.tools?.map((t) => t.name) ?? [];
check("tools", ["search_graph", "open_node", "file_note"].every((t) => names.includes(t)), names.join(","));
const found = JSON.parse((await rpc("tools/call", { name: "search_graph", arguments: { query: words, k: 3 } })).result?.content?.[0]?.text ?? "{}");
check("search", Array.isArray(found.results), `${found.results?.length ?? 0} result(s)`);

console.log(fails === 0 ? "ALL PASS" : `${fails} FAILURES`);
process.exit(fails === 0 ? 0 : 1);
