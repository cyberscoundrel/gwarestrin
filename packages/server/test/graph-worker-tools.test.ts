import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import type { AgentRecord } from "@gwarestrin/shared";
import { describe, expect, it } from "vitest";
import { scaffoldAgent } from "../src/agents/scaffold.js";
import { McpRegistryStore } from "../src/mcp/registry-store.js";
import { ProviderRegistry } from "../src/providers/registry.js";

const agent = (over: Partial<AgentRecord> = {}): AgentRecord => ({
  id: "w1",
  name: "graph · x",
  createdAt: "",
  status: "stopped",
  model: null,
  mcpServers: ["graph-rag", "mssql"],
  gondolin: { allowedHosts: ["example.com"], secrets: {} },
  ...over,
});

describe("graph worker tools", () => {
  it("an agent under the Graph worker profile: the graph in full, unknown connections left out, no scripting, no internet", async () => {
    const stateDir = await mkdtemp(path.join(tmpdir(), "gw-worker-"));
    const mcp = new McpRegistryStore(stateDir);
    await mcp.load();
    await mcp.put("graph-rag", { url: "http://graph-rag:8000/mcp" });
    await mcp.put("mssql", { url: "http://127.0.0.1:9/mcp" }); // unreachable: its read tools are unknown
    const dirs = await scaffoldAgent(stateDir, agent(), new ProviderRegistry(), stateDir, mcp, { graphWorker: true });
    const cfg = JSON.parse(await readFile(path.join(dirs.workspace, ".mcp.json"), "utf8"));
    expect(Object.keys(cfg.mcpServers)).toEqual(["graph-rag"]);
    expect(cfg.mcpServers["graph-rag"].includeTools).toBeUndefined();
    expect(cfg.settings).toEqual({ scriptMode: false });
    const agentCfg = JSON.parse(await readFile(path.join(dirs.home, "agent-config.json"), "utf8"));
    expect(agentCfg.gondolin?.allowedHosts ?? agentCfg.vm?.allowedHosts ?? JSON.stringify(agentCfg)).not.toContain("example.com");
  });

  it("I-59: it gets no source connection beside graph-rag, even one whose read tools are known", async () => {
    const stateDir = await mkdtemp(path.join(tmpdir(), "gw-worker-"));
    const mcp = new McpRegistryStore(stateDir);
    await mcp.load();
    await mcp.put("graph-rag", { url: "http://graph-rag:8000/mcp" });
    await mcp.put("mssql", { url: "http://127.0.0.1:9/mcp", readTools: ["read_records"] } as never);
    const dirs = await scaffoldAgent(stateDir, agent(), new ProviderRegistry(), stateDir, mcp, { graphWorker: true });
    const cfg = JSON.parse(await readFile(path.join(dirs.workspace, ".mcp.json"), "utf8"));
    expect(Object.keys(cfg.mcpServers)).toEqual(["graph-rag"]);
  });
});
