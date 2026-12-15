import Fastify from "fastify";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import type { AgentManager } from "../src/agents/manager.js";
import { buildChatInstructions } from "../src/agents/instructions/chat.js";

// the workspace's own graph token (the person, not an agent), as the instance metadata gives it
vi.mock("../src/instance/metadata.js", () => ({ getInstanceMetadata: () => ({ values: { graph: { token: "person-token" } } }) }));
const { registerKnowledgeRoutes } = await import("../src/http/knowledge.js");

// December: the questions filing workers hold for a writer (graph-rag filing.js), seen and answered in the app and by
// the writer's own chat agent (docs/build/december-held-questions.md)
describe("held questions in the app", () => {
  const seen: Array<{ method: string; url: string; auth: string | undefined; body: unknown }> = [];
  const graph = Fastify();
  let base = "";
  beforeAll(async () => {
    graph.get("/api/filing/held", async (req) => {
      seen.push({ method: "GET", url: req.url, auth: req.headers.authorization, body: null });
      return { questions: [{ id: "q1", question: "Which bandsaw?", entry: "e1", record: "Framm warning", piece: "the bandsaw", asked_at: "2026-12-15T03:00:00Z" }] };
    });
    graph.post("/api/filing/held/:id/answer", async (req, reply) => {
      seen.push({ method: "POST", url: req.url, auth: req.headers.authorization, body: req.body });
      if ((req.params as { id: string }).id === "other") return reply.code(400).send({ error: "no open question other for you" });
      return { answered: "q1", worker: "resumed" };
    });
    base = await graph.listen({ port: 0, host: "127.0.0.1" });
  });
  afterAll(async () => void (await graph.close()));
  const app = async () => {
    const a = Fastify();
    await registerKnowledgeRoutes(a, { mcpServerUrl: () => base } as unknown as AgentManager);
    return a;
  };

  it("lists the person's own questions with the instance's own token", async () => {
    const r = await (await app()).inject({ method: "GET", url: "/api/filing/held" });
    expect(r.statusCode).toBe(200);
    expect(r.json().questions[0].question).toBe("Which bandsaw?");
    expect(seen.at(-1)).toMatchObject({ url: "/api/filing/held", auth: "Bearer person-token" });
  });

  it("passes the person's answer on and gives graph-rag's refusal back; refuses an empty or overlong answer before asking", async () => {
    const a = await app();
    const r = await a.inject({ method: "POST", url: "/api/filing/held/q1/answer", payload: { answer: "the one in bay 2" } });
    expect(r.statusCode).toBe(200);
    expect(r.json()).toEqual({ answered: "q1", worker: "resumed" });
    expect(seen.at(-1)).toMatchObject({ method: "POST", url: "/api/filing/held/q1/answer", auth: "Bearer person-token", body: { answer: "the one in bay 2" } });
    expect((await a.inject({ method: "POST", url: "/api/filing/held/other/answer", payload: { answer: "x" } })).statusCode).toBe(400);
    const before = seen.length;
    expect((await a.inject({ method: "POST", url: "/api/filing/held/q1/answer", payload: { answer: "  " } })).statusCode).toBe(400);
    expect((await a.inject({ method: "POST", url: "/api/filing/held/q1/answer", payload: { answer: "x".repeat(2001) } })).statusCode).toBe(400);
    expect((await a.inject({ method: "POST", url: "/api/filing/held/q1/answer", payload: {} })).statusCode).toBe(400);
    expect(seen.length).toBe(before);
  });
});

describe("held questions in the chat agent's standing instructions", () => {
  const text = buildChatInstructions({ graph: true, connections: [] });
  it("bring open questions up at the start of a conversation and pass the person's answer on in their words", () => {
    expect(text).toContain("graph-rag_held_questions");
    expect(text).toContain("graph-rag_answer_held_question");
    expect(text).toMatch(/Call it once at the start\s+of each conversation/);
    expect(text).toMatch(/the answer in their own words/);
    expect(text).toMatch(/Never answer for them or guess/);
  });
  it("aren't given without a knowledge graph", () => {
    expect(buildChatInstructions({ graph: false, connections: [] })).not.toContain("held_questions");
  });
});
