import { describe, expect, it } from "vitest";
import { WORKER_INSTRUCTIONS } from "../src/agents/instructions/worker.js";

// December: a filing worker reads as its brief says (graph-rag worker-audience.js: the top by default, the user's
// ruling "Linking workers should run admin for full link"); its questions to the writer carry only what the writer sees
// (the coordinator's default, not the user's).
describe("worker instructions (December, worker audience)", () => {
  it("defer to the brief for what the worker reads as, instead of fixing it at the note's position", () => {
    expect(WORKER_INSTRUCTIONS).toContain("Your brief says what you read as");
    expect(WORKER_INSTRUCTIONS).not.toContain("You see what people at that position see, and nothing above it.");
  });
  it("word a held question from what the writer sees", () => {
    expect(WORKER_INSTRUCTIONS).toMatch(/word the question from the note and from what they see, never with a figure, a name or a row you found only above them/);
  });
});
