import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import type { AgentRecord } from "@gwarestrin/shared";
import { describe, expect, it } from "vitest";
import { readToolsFrom } from "../src/agents/connection-digest.js";
import { scaffoldAgent, STANDING_INSTRUCTIONS_FILE } from "../src/agents/scaffold.js";
import { buildStandingInstructions } from "../src/agents/standing-instructions.js";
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
  graphRole: { kind: "worker", job: "0f8fad5b-d9cb-469f-a165-70867728950e", entry: "#1:2", title: "x" },
  ...over,
});

describe("graph worker tools", () => {
  it("read tools: the organization's list, then the server's hints, then known ones; none = none", () => {
    const dab = ["aggregate_records", "create_record", "delete_record", "describe_entities", "execute_entity", "read_records", "update_record"].map((name) => ({ name }));
    expect(readToolsFrom(dab)).toEqual(["aggregate_records", "describe_entities", "read_records"]);
    expect(readToolsFrom(dab, ["read_records", "not_there"])).toEqual(["read_records"]);
    expect(readToolsFrom([{ name: "q", annotations: { readOnlyHint: true } }, { name: "w" }])).toEqual(["q"]);
    expect(readToolsFrom([{ name: "run_sql" }])).toEqual([]);
  });

  it("a worker's MCP config: the graph in full, unknown connections left out, no scripting, no internet", async () => {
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
    const instructions = await readFile(path.join(dirs.home, STANDING_INSTRUCTIONS_FILE), "utf8");
    expect(instructions).toMatch(/You are a graph worker/);
  });

  it("I-59: a filing worker and the orchestrator get no source connection beside graph-rag, even one whose read tools are known", async () => {
    for (const kind of ["worker", "master"] as const) {
      const stateDir = await mkdtemp(path.join(tmpdir(), "gw-worker-"));
      const mcp = new McpRegistryStore(stateDir);
      await mcp.load();
      await mcp.put("graph-rag", { url: "http://graph-rag:8000/mcp" });
      await mcp.put("mssql", { url: "http://127.0.0.1:9/mcp", readTools: ["read_records"] } as never);
      const dirs = await scaffoldAgent(stateDir, agent({ graphRole: { ...agent().graphRole!, kind } as never }), new ProviderRegistry(), stateDir, mcp, { graphWorker: true });
      const cfg = JSON.parse(await readFile(path.join(dirs.workspace, ".mcp.json"), "utf8"));
      expect(Object.keys(cfg.mcpServers), kind).toEqual(["graph-rag"]);
      const instructions = await readFile(path.join(dirs.home, STANDING_INSTRUCTIONS_FILE), "utf8");
      expect(instructions).not.toMatch(/mssql \(read-only\)/);
      expect(instructions).toMatch(/graph-rag_describe_source/);
    }
  });

  it("the liaison's and worker's instructions: their own preamble, sources read-only, the profile's guidance", () => {
    const w = buildStandingInstructions({ graph: true, connections: [{ name: "mssql", description: "the ERP" }], profileInstructions: "Customers go by ERP code.", graphRole: "worker" });
    expect(w).toMatch(/mssql \(read-only\): the ERP/);
    expect(w).toMatch(/You file what people put on record/);
    // the filing tools (graph-rag worker-tools.js), the four outcomes, low and high stakes, the account (R2, R10, R11)
    // December: the filing tools without any source write, the linking, relationship, earlier-note and updating calls
    for (const t of ["resolve_name", "hold_piece", "keep_piece", "create_instance", "relate_section", "add_class", "relate", "replace_relationship", "search_notes", "read_note", "list_notes", "link_note", "update_note", "open_node", "section_key", "request", "give_account"]) expect(w).toContain(`graph-rag_${t}`);
    expect(w, "the user: the workers should not write to data sources").not.toMatch(/file_to_source|Filed:|Proposed:/);
    expect(w).toMatch(/You write to no data source/);
    expect(w).toMatch(/A missing connection costs more than an extra one/);
    expect(w).toMatch(/you make no class and change none/);
    expect(w).toMatch(/keep requests few/);
    expect(w).not.toMatch(/beyond|query_graph/, "a worker sees only its audience (R11): no beyond, no raw queries");
    expect(w).not.toMatch(/link_things|upsert_entities|merge_things|confirm_claim|resolve_subject|record_conflict|enter_data|mark_need_met|raise_question/);
    expect(w).toMatch(/Customers go by ERP code/);
    expect(w).not.toMatch(/Sharing knowledge/);
    const l = buildStandingInstructions({ graph: true, connections: [], graphRole: "liaison" });
    expect(l).toMatch(/liaison/);
    expect(l).toMatch(/Only ever on the admin's word/);
    expect(l).toMatch(/never yours to decide, even on the admin's word/, "R11: a person with authority approves, themselves");
    const m = buildStandingInstructions({ graph: true, connections: [], graphRole: "master" });
    expect(m).toMatch(/You are the graph orchestrator/);
    for (const t of ["start_worker", "answer_request", "check_account", "record_verdict", "kept_pieces", "refile", "filing_log"]) expect(m).toContain(`graph-rag_${t}`);
    expect(m).toMatch(/You never approve or reject a Proposed piece/);
    expect(m).not.toMatch(/graph-rag_decide_proposal|graph-rag_answer_worker/);
    expect(buildStandingInstructions({ graph: true, connections: [], graphRole: "handler" })).toMatch(/never yours to apply or reject, even on the operator's word/);
  });
});
