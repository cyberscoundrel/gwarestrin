import { afterEach, describe, expect, it, vi } from "vitest";
import { api } from "./api.js";

// December: the questions filing workers hold for this person (Shared access › Questions about your records)
describe("held questions api", () => {
  afterEach(() => vi.unstubAllGlobals());
  const reply = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

  it("lists the person's open questions", async () => {
    const calls: string[] = [];
    vi.stubGlobal("fetch", vi.fn(async (url: string) => (calls.push(url), reply(200, { questions: [{ id: "q1", question: "Which bandsaw?", record: "Framm warning", asked_at: "x" }] }))));
    const r = await api.heldQuestions();
    expect(calls).toEqual(["/api/filing/held"]);
    expect(r.questions[0]?.record).toBe("Framm warning");
  });

  it("sends the answer as written and surfaces a refusal", async () => {
    const sent: Array<{ url: string; body: unknown }> = [];
    vi.stubGlobal("fetch", vi.fn(async (url: string, init: RequestInit) => {
      sent.push({ url, body: JSON.parse(String(init.body)) });
      return url.includes("gone") ? reply(400, { error: "no open question gone for you" }) : reply(200, { answered: "q 1", worker: "resumed" });
    }));
    expect(await api.answerHeld("q 1", "the one in bay 2")).toEqual({ answered: "q 1", worker: "resumed" });
    expect(sent[0]).toEqual({ url: "/api/filing/held/q%201/answer", body: { answer: "the one in bay 2" } });
    await expect(api.answerHeld("gone", "x")).rejects.toThrow(/no open question/);
  });
});
