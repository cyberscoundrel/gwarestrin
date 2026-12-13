import { describe, expect, it } from "vitest";
import { passSettings, visitMessage } from "../src/agents/graph-pool.js";
import { buildStandingInstructions } from "../src/agents/standing-instructions.js";

describe("the connecting pass (December)", () => {
  it("is on unless switched off, at most hourly by default", () => {
    expect(passSettings(undefined)).toEqual({ enabled: true, everyMs: 3_600_000 });
    expect(passSettings({ connectPass: { enabled: false } }).enabled).toBe(false);
    expect(passSettings({ connectPass: { enabled: true, everyMinutes: 15 } }).everyMs).toBe(900_000);
  });
  it("one visit is one note, with the pass's wording", () => {
    const m = visitMessage({ note: "#12:3", day: "2026-12-01", title: "CNC 2", text: "worn spindle bearing" });
    expect(m).toContain("THE NOTE #12:3 (2026-12-01)");
    expect(m).toContain("CNC 2: worn spindle bearing");
    expect(m).toMatch(/missing, if any/);
  });
  it("its instructions: only adds connections, graph only", () => {
    const c = buildStandingInstructions({ graph: true, connections: [], graphRole: "connector" });
    expect(c).toMatch(/You are the connecting pass/);
    expect(c).toContain("graph-rag_pass_connect");
    expect(c).toMatch(/You cannot change, file or remove anything/);
    expect(c).toMatch(/Do not connect things that have nothing to do with each other/);
  });
});
