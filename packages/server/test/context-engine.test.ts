import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { readOnlyTools, runContextEngine } from "../src/analyze/engines.js";
import type { AttachedServer } from "../src/mcp/attached.js";
import { mockMcp } from "./mock-mcp.js";

/** mock OpenAI endpoint: round 1 -> the given tool call, round 2 -> final block; keeps what it was sent */
function mockLlm(call: { name: string; args: Record<string, unknown> }, fail = false) {
  const requests: Array<{ messages: Array<{ role: string; content: string }>; tools: Array<{ function: { name: string } }> }> = [];
  const server = createServer((req, res) => {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      if (fail) return void res.writeHead(500).end("boom");
      const parsed = JSON.parse(body);
      requests.push(parsed);
      const message =
        parsed.messages.at(-1)?.role === "tool"
          ? { role: "assistant", content: "press 4 runs job 12" }
          : { role: "assistant", content: null, tool_calls: [{ id: "c1", type: "function", function: { name: call.name, arguments: JSON.stringify(call.args) } }] };
      res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify({ choices: [{ message }] }));
    });
  });
  return { server, requests };
}

let servers: Server[] = [];
beforeEach(() => (servers = []));
afterEach(async () => {
  await Promise.all(servers.map((s) => new Promise((r) => s.close(() => r(undefined)))));
});
async function listen(s: Server): Promise<string> {
  servers.push(s);
  await new Promise((r) => s.listen(0, "127.0.0.1", () => r(undefined)));
  return `http://127.0.0.1:${(s.address() as AddressInfo).port}`;
}
const attached = async (name: string, mcp: ReturnType<typeof mockMcp>, extra: Partial<AttachedServer> = {}): Promise<AttachedServer> => ({ name, def: { url: await listen(mcp.server) }, ...extra });

const read = { annotations: { readOnlyHint: true } };

describe("the briefing (runContextEngine)", () => {
  it("looks things up with the agent's own servers, offering only tools that read", async () => {
    const notes = mockMcp({ instructions: "Search with search first.", tools: [{ name: "search", ...read }, { name: "save" }, { name: "remove", annotations: { readOnlyHint: false } }] });
    const erp = mockMcp({ tools: [{ name: "read_records" }, { name: "delete_record" }] });
    const llm = mockLlm({ name: "notes_search", args: { query: "press 4" } });
    const result = await runContextEngine({}, { firstPrompt: "what runs on press 4?" }, {
      llm: { llmUrl: await listen(llm.server), llmKey: "x", model: "m" },
      servers: [await attached("notes", notes, { bearer: "agent-bearer" }), await attached("erp", erp, { readTools: ["read_records"] })],
    });
    expect(result).toEqual({ status: "ok", block: "press 4 runs job 12" });
    expect(llm.requests[0]!.tools.map((t) => t.function.name)).toEqual(["notes_search", "erp_read_records"]);
    // the server's own words go with its tools; the call reached it as the agent
    expect(llm.requests[0]!.messages[0]!.content).toContain("Search with search first.");
    expect(notes.calls).toEqual([{ name: "search", args: { query: "press 4" } }]);
    expect(notes.auth.every((a) => a === "Bearer agent-bearer")).toBe(true);
    expect(erp.auth.every((a) => a === undefined)).toBe(true);
  });

  it("never calls a tool it wasn't offered", async () => {
    const notes = mockMcp({ tools: [{ name: "search", ...read }, { name: "save" }] });
    const llm = mockLlm({ name: "notes_save", args: { text: "x" } });
    const result = await runContextEngine({}, { firstPrompt: "keep this" }, { llm: { llmUrl: await listen(llm.server), llmKey: "x", model: "m" }, servers: [await attached("notes", notes)] });
    expect(result.status).toBe("ok");
    expect(notes.calls).toEqual([]);
  });

  it("says why there is no briefing: nothing to look into, nothing that reads, or no model", async () => {
    const llm = { llmUrl: "http://127.0.0.1:1", llmKey: "x", model: "m" };
    expect((await runContextEngine({}, {}, { llm, servers: [] })).detail).toContain("no analysis input");
    expect((await runContextEngine({}, { firstPrompt: "hi" }, { llm, servers: [await attached("w", mockMcp({ tools: [{ name: "save" }] }))] })).detail).toContain("only reads");
    const down = mockLlm({ name: "x", args: {} }, true);
    const r = await runContextEngine({}, { firstPrompt: "hi" }, { llm: { ...llm, llmUrl: await listen(down.server) }, servers: [await attached("n", mockMcp({ tools: [{ name: "search", ...read }] }))] });
    expect(r.status).toBe("failed");
  });

  it("an entry's own list decides over the hint", () => {
    expect(readOnlyTools([{ name: "a", ...read }, { name: "b" }], ["b"]).map((t) => t.name)).toEqual(["b"]);
  });
});
