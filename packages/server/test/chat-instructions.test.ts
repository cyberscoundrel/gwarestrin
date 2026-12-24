import Fastify from "fastify";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { AgentManager } from "../src/agents/manager.js";
import { buildStandingInstructions, NOTE_INSTRUCTIONS, SHARING_INSTRUCTIONS } from "../src/agents/standing-instructions.js";
import { registerKnowledgeRoutes } from "../src/http/knowledge.js";
import * as metadata from "../src/instance/metadata.js";

describe("the chat agent's standing instructions", () => {
  const text = buildStandingInstructions({ graph: true, connections: [] });
  it("name the one way to put a note on the graph and the way to see what came of it", () => {
    expect(text).toContain("graph-rag_file_note");
    expect(text).toContain("graph-rag_note_result");
    expect(NOTE_INSTRUCTIONS).toMatch(/only what the person asks you to keep[\s\S]*or agrees to when you ask/);
  });
  it("ask the person before asking others, and put the question on the graph as an ordinary note", () => {
    expect(NOTE_INSTRUCTIONS).toMatch(/ask the person whether you should ask\s+others/);
    expect(NOTE_INSTRUCTIONS).toMatch(/Only if they say yes, file the question with graph-rag_file_note as an ordinary note/);
    expect(text.indexOf('see "Asking others" below')).toBeGreaterThan(0);
  });
  it("describe nothing that was removed", () => {
    for (const gone of ["request_access", "about what the person put on record", "record_document", "record_file", "upsert_entities", "ingest_document", "off record", "On record", "switch it on", "card"]) {
      expect(text, gone).not.toContain(gone);
    }
    expect(SHARING_INSTRUCTIONS).toContain("under Shared access");
  });
  it("aren't given without a knowledge graph", () => {
    expect(buildStandingInstructions({ graph: false, connections: [] })).toBe("");
  });
});

describe("shares an agent proposed", () => {
  afterEach(() => vi.restoreAllMocks());
  it("are listed and decided with the person's own token", async () => {
    const seen: Array<{ url: string; auth: string | undefined; body: unknown }> = [];
    const graph = Fastify();
    graph.get("/api/grants/proposals", async (req) => (seen.push({ url: req.url, auth: req.headers.authorization, body: null }), { proposals: [{ id: "p1" }] }));
    graph.post("/api/grants/proposals/:id/confirm", async (req) => (seen.push({ url: req.url, auth: req.headers.authorization, body: req.body }), { id: "p1", status: "approved" }));
    const base = await graph.listen({ port: 0, host: "127.0.0.1" });
    vi.spyOn(metadata, "getInstanceMetadata").mockReturnValue({ values: { graph: { token: "person-token" } } } as never);
    const app = Fastify();
    await registerKnowledgeRoutes(app, { mcpServerUrl: () => `${base}/mcp` } as unknown as AgentManager);
    expect((await app.inject({ method: "GET", url: "/api/grants/proposals" })).json()).toEqual({ proposals: [{ id: "p1" }] });
    expect((await app.inject({ method: "POST", url: "/api/grants/proposals/p1/confirm", payload: { until: "2027-01-01T00:00:00.000Z" } })).json().status).toBe("approved");
    expect(seen.map((s) => [s.url, s.auth])).toEqual([["/api/grants/proposals", "Bearer person-token"], ["/api/grants/proposals/p1/confirm", "Bearer person-token"]]);
    expect(seen[1]!.body).toEqual({ until: "2027-01-01T00:00:00.000Z" });
    await app.close();
    await graph.close();
  });
});
