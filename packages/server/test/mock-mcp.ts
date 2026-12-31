import { createServer } from "node:http";

interface MockTool {
  name: string;
  annotations?: { readOnlyHint?: boolean };
}

/** a streamable-HTTP MCP server for tests: keeps the calls it got and who made them */
export function mockMcp(opts: { instructions?: string; tools?: MockTool[]; answer?: string } = {}) {
  const calls: Array<{ name: string; args: Record<string, unknown> }> = [];
  const auth: Array<string | undefined> = [];
  const server = createServer((req, res) => {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      auth.push(req.headers.authorization);
      const msg = JSON.parse(body);
      const send = (result: unknown) => res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify({ jsonrpc: "2.0", id: msg.id, result }));
      if (msg.method === "initialize") return send({ protocolVersion: "2025-06-18", capabilities: {}, serverInfo: { name: "mock", version: "0" }, ...(opts.instructions ? { instructions: opts.instructions } : {}) });
      if (msg.method === "notifications/initialized") return res.writeHead(202).end();
      if (msg.method === "tools/list") return send({ tools: (opts.tools ?? []).map((t) => ({ description: t.name, inputSchema: { type: "object", properties: {} }, ...t })) });
      if (msg.method === "tools/call") {
        calls.push({ name: msg.params.name, args: msg.params.arguments });
        return send({ content: [{ type: "text", text: opts.answer ?? "{}" }] });
      }
      return res.writeHead(400).end();
    });
  });
  return { server, calls, auth };
}
