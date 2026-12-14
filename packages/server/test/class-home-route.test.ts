import Fastify from "fastify";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import type { AgentManager } from "../src/agents/manager.js";

// the workspace's own graph token, as the instance metadata gives it
vi.mock("../src/instance/metadata.js", () => ({ getInstanceMetadata: () => ({ values: { graph: { token: "person-token" } } }) }));
const { registerKnowledgeRoutes } = await import("../src/http/knowledge.js");

// December: an admin moves one class's home; the app passes it to graph-rag as a person's home correction
describe("a class's home from the admin's class tree", () => {
  const seen: Array<{ url: string; auth: string | undefined; body: unknown }> = [];
  const graph = Fastify();
  let base = "";
  beforeAll(async () => {
    graph.post("/api/classes/:name/corrections", async (req, reply) => {
      seen.push({ url: req.url, auth: req.headers.authorization, body: req.body });
      const value = (req.body as { value?: string }).value;
      if (value === "Production floor") return reply.code(400).send({ error: "Production floor would show this class to people who can't see its parent Person", field: "value" });
      return { class: { name: "Customer", home: "Operations" }, homes_moved: [{ class: "customer", from: "everyone", to: "ops" }], following: "c-1" };
    });
    base = await graph.listen({ port: 0, host: "127.0.0.1" });
  });
  afterAll(async () => void (await graph.close()));
  const app = async () => {
    const a = Fastify();
    await registerKnowledgeRoutes(a, { mcpServerUrl: () => base } as unknown as AgentManager);
    return a;
  };

  it("passes the home as the person's home correction, with the person's own token, and gives graph-rag's answer back", async () => {
    const a = await app();
    const r = await a.inject({ method: "POST", url: "/api/graph-worker/classes/Customer%20Part/home", payload: { home: " Operations ", reason: "Operations' business" } });
    expect(r.statusCode).toBe(200);
    expect(r.json().following).toBe("c-1");
    expect(seen[0]).toEqual({ url: "/api/classes/Customer%20Part/corrections", auth: "Bearer person-token", body: { kind: "home", value: "Operations", reason: "Operations' business" } });
    const refused = await a.inject({ method: "POST", url: "/api/graph-worker/classes/Employee/home", payload: { home: "Production floor" } });
    expect(refused.statusCode).toBe(400);
    expect(refused.json().error).toMatch(/can't see its parent Person/);
  });

  it("refuses a missing or overlong home and a reason that isn't text, before asking graph-rag", async () => {
    const a = await app();
    const before = seen.length;
    expect((await a.inject({ method: "POST", url: "/api/graph-worker/classes/Customer/home", payload: {} })).statusCode).toBe(400);
    expect((await a.inject({ method: "POST", url: "/api/graph-worker/classes/Customer/home", payload: { home: "x".repeat(121) } })).statusCode).toBe(400);
    expect((await a.inject({ method: "POST", url: "/api/graph-worker/classes/Customer/home", payload: { home: "ops", reason: 3 } })).statusCode).toBe(400);
    expect(seen.length).toBe(before);
  });
});
