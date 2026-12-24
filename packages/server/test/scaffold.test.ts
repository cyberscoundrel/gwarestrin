import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { beforeEach, describe, expect, it } from "vitest";
import type { AgentRecord } from "@gwarestrin/shared";
import { ProviderRegistry } from "../src/providers/registry.js";
import { agentConfigPath, dirsFor, piEnvFor, scaffoldAgent, STANDING_INSTRUCTIONS_FILE } from "../src/agents/scaffold.js";
import { buildStandingInstructions } from "../src/agents/standing-instructions.js";
import { McpRegistryStore } from "../src/mcp/registry-store.js";
import { formatEntities, keyTables } from "../src/agents/connection-digest.js";

let stateDir: string;
let registry: ProviderRegistry;

beforeEach(async () => {
  stateDir = await mkdtemp(path.join(tmpdir(), "gw-scaffold-"));
  registry = new ProviderRegistry();
  await registry.load(undefined);
});

function agent(overrides: Partial<AgentRecord> = {}): AgentRecord {
  return {
    id: "test-agent",
    name: "test",
    createdAt: new Date().toISOString(),
    status: "stopped",
    model: null,
    mcpServers: [],
    gondolin: {
      allowedHosts: ["api.example.com"],
      secrets: { TOKEN: { hosts: ["api.example.com"], valueEnv: "GWARESTRIN_SECRET_TEST_TOKEN" } },
    },
    ...overrides,
  };
}

describe("scaffoldAgent", () => {
  it("writes gondolin agent-config.json without secret values", async () => {
    const record = agent();
    const dirs = await scaffoldAgent(stateDir, record, registry, path.join(stateDir, "ext"));
    const raw = await readFile(agentConfigPath(dirs.home), "utf8");
    const cfg = JSON.parse(raw) as {
      workspaceDir: string;
      gondolin: { allowedHosts: string[]; secrets: Record<string, { hosts: string[]; valueEnv: string }> };
    };
    expect(cfg.workspaceDir).toBe(dirs.workspace);
    expect(cfg.gondolin.allowedHosts).toEqual(["api.example.com"]);
    // valueEnv only — never the value
    expect(cfg.gondolin.secrets.TOKEN!.valueEnv).toBe("GWARESTRIN_SECRET_TEST_TOKEN");
    expect(raw).not.toContain("GWARESTRIN_AGENT_CONFIG");
  });

  it("disabled gondolin serializes enabled:false (extension becomes a no-op)", async () => {
    const record = agent({ gondolin: { enabled: false, allowedHosts: [], secrets: {} } });
    const dirs = await scaffoldAgent(stateDir, record, registry, path.join(stateDir, "ext"));
    const cfg = JSON.parse(await readFile(agentConfigPath(dirs.home), "utf8")) as { gondolin: { enabled?: boolean } };
    expect(cfg.gondolin.enabled).toBe(false);
  });
});

describe("standing instructions", () => {
  it("an agent learns its sources first, then its profile; a server that can't be asked is no failure", async () => {
    const mcp = new McpRegistryStore(stateDir);
    await mcp.load();
    await mcp.put("mssql", { url: "http://127.0.0.1:9/mcp" }); // unreachable: no table summary, no instructions
    const dirs = await scaffoldAgent(stateDir, agent({ id: "a-sql", mcpServers: ["mssql"] }), registry, stateDir, mcp, { profileInstructions: "You help the shop floor plan maintenance." });
    const text = await readFile(path.join(dirs.home, STANDING_INSTRUCTIONS_FILE), "utf8");
    expect(text).toMatch(/^Your sources[\s\S]*1\. mssql[\s\S]*You help the shop floor plan maintenance\.$/m);
    expect(text).toContain("Never read a whole table to search it");
  });

  it("servers that say how to use them come first, and their words are added once each", () => {
    const text = buildStandingInstructions({ connections: [{ name: "erp", description: "orders" }, { name: "notes", instructions: "Search first." }] });
    expect(text).toMatch(/1\. notes: see what it says about itself below\n2\. erp: orders/);
    expect(text.split("Search first.")).toHaveLength(2);
    expect(text).toContain('"notes_some_tool"');
    expect(buildStandingInstructions({ connections: [] })).toBe("");
  });

  it("a database's tables become a short map", () => {
    const text = JSON.stringify({ entities: [{ name: "dbo_Customer", fields: [{ name: "Customer" }, { name: "Name" }] }, { name: "dbo_Job", fields: ["Job", "Customer", "Status"] }] });
    expect(formatEntities(text)).toBe("- dbo_Customer: Customer, Name\n- dbo_Job: Job, Customer, Status");
    expect(formatEntities("not json")).toBeNull();
  });

  it("the description names the key tables", () => {
    const names = ["dbo_Account", "dbo_Customer", "dbo_Job", "dbo_Job_Operation", "dbo_Material", "dbo_Calendar_OLD"];
    expect(keyTables("The shop's ERP: customers, jobs (work orders) with operations, materials.", names)).toEqual(["dbo_Customer", "dbo_Job", "dbo_Material"]);
    expect(keyTables(undefined, names)).toEqual([]);
  });
});

describe("piEnvFor", () => {
  it("injects gondolin secret env values and config path", () => {
    process.env.GWARESTRIN_SECRET_TEST_TOKEN = "sk-secret-value";
    try {
      const record = agent();
      const dirs = dirsFor(stateDir, record);
      const env = piEnvFor(dirs, registry, record);
      expect(env.GWARESTRIN_AGENT_CONFIG).toBe(agentConfigPath(dirs.home));
      expect(env.GWARESTRIN_SECRET_TEST_TOKEN).toBe("sk-secret-value");
    } finally {
      delete process.env.GWARESTRIN_SECRET_TEST_TOKEN;
    }
  });

  it("missing secret env does not throw; value simply absent", () => {
    const record = agent();
    const env = piEnvFor(dirsFor(stateDir, record), registry, record);
    expect(env.GWARESTRIN_SECRET_TEST_TOKEN).toBeUndefined();
  });
});
