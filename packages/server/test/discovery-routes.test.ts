import Fastify from "fastify";
import { describe, expect, it } from "vitest";
import { registerKnowledgeRoutes } from "../src/http/knowledge.js";
import type { AgentManager } from "../src/agents/manager.js";

// December: the admin's discovery and exploration routes hand the work to the workspace's graph pool
describe("discovery and exploration routes", () => {
  const setup = async () => {
    const seen: Array<[string, unknown]> = [];
    const pool = {
      startDiscovery: async (outline: string) => (seen.push(["discovery", outline]), { status: 200, body: { run: "run-1" } }),
      startExploration: async (run?: string, classes?: string[]) => (seen.push(["exploration", run, ...(classes ? [classes] : [])]), { status: 200, body: { run: run ?? "run-1", classes: 4 } }),
      discoveryState: () => ({ discovering: null, exploring: null, analyzing: null }),
      startAnalysis: async () => (seen.push(["analysis"]), { status: 200, body: { run: "an-1", filed: 21 } }),
      analysisBlocker: async () => null,
    };
    const app = Fastify();
    await registerKnowledgeRoutes(app, { mcpServerUrl: () => undefined } as unknown as AgentManager, pool);
    return { app, seen };
  };

  it("starts discovery with the outline (empty is fine) and exploration alone, for the latest run or a named one", async () => {
    const { app, seen } = await setup();
    const a = await app.inject({ method: "POST", url: "/api/graph-worker/discovery", payload: { outline: "What we work with (resources): the machines." } });
    expect(a.statusCode).toBe(200);
    expect(a.json()).toEqual({ run: "run-1" });
    expect((await app.inject({ method: "POST", url: "/api/graph-worker/discovery", payload: {} })).statusCode).toBe(200);
    expect((await app.inject({ method: "POST", url: "/api/graph-worker/exploration", payload: {} })).json()).toEqual({ run: "run-1", classes: 4 });
    await app.inject({ method: "POST", url: "/api/graph-worker/exploration", payload: { run: "run-9" } });
    await app.inject({ method: "POST", url: "/api/graph-worker/exploration", payload: { run: "run-9", classes: ["person", 3] } });
    expect(seen).toEqual([
      ["discovery", "What we work with (resources): the machines."],
      ["discovery", ""],
      ["exploration", undefined],
      ["exploration", "run-9"],
      ["exploration", "run-9", ["person"]],
    ]);
  });

  it("refuses an outline that isn't text or is too long, and answers 409 without a knowledge graph", async () => {
    const { app } = await setup();
    expect((await app.inject({ method: "POST", url: "/api/graph-worker/discovery", payload: { outline: 3 } })).statusCode).toBe(400);
    expect((await app.inject({ method: "POST", url: "/api/graph-worker/discovery", payload: { outline: "x".repeat(8001) } })).statusCode).toBe(400);
    expect((await app.inject({ method: "GET", url: "/api/graph-worker/discovery" })).statusCode).toBe(409);
    expect((await app.inject({ method: "GET", url: "/api/graph-worker/classes" })).statusCode).toBe(409);
    expect((await app.inject({ method: "GET", url: "/api/graph-worker/analysis" })).statusCode).toBe(409);
  });

  it("December: Analyze classes hands the run to the pool, and a refusal comes back as the pool gave it", async () => {
    const { app, seen } = await setup();
    const r = await app.inject({ method: "POST", url: "/api/graph-worker/analysis", payload: {} });
    expect(r.statusCode).toBe(200);
    expect(r.json()).toEqual({ run: "an-1", filed: 21 });
    expect(seen).toEqual([["analysis"]]);
    const busy = Fastify();
    await registerKnowledgeRoutes(busy, { mcpServerUrl: () => undefined } as unknown as AgentManager, {
      startDiscovery: async () => ({ status: 200, body: {} }),
      startExploration: async () => ({ status: 200, body: {} }),
      discoveryState: () => ({ discovering: null, exploring: "run-1", analyzing: null }),
      startAnalysis: async () => ({ status: 409, body: { error: "run run-1 is still being explored" } }),
      analysisBlocker: async () => "run run-1 is still being explored",
    });
    const b = await busy.inject({ method: "POST", url: "/api/graph-worker/analysis", payload: {} });
    expect(b.statusCode).toBe(409);
    expect(b.json().error).toMatch(/being explored/);
    const none = Fastify();
    await registerKnowledgeRoutes(none, { mcpServerUrl: () => undefined } as unknown as AgentManager);
    expect((await none.inject({ method: "POST", url: "/api/graph-worker/analysis", payload: {} })).statusCode).toBe(409);
  });
});
