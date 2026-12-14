import { createHmac } from "node:crypto";
import type { InstanceMetadata } from "@gwarestrin/shared";
import { describe, expect, it } from "vitest";
import { graphTokenFor } from "../src/agents/graph-token.js";
import { substituteInstanceValue } from "../src/instance/metadata.js";

const KEY = "d".repeat(96);
const md = (graph: Record<string, unknown>): InstanceMetadata => ({ version: 1, instance: { name: "alice" }, values: { graph } });

describe("graphTokenFor", () => {
  it("signs an agent token carrying the profile's positions", () => {
    const token = graphTokenFor({ id: "agent-1" }, { positions: ["pos-floor"] }, md({ token: "inst", delegationKey: KEY }), 1_000_000);
    const [prefix, body, sig] = token!.split(".");
    expect(prefix).toBe("gwa1");
    expect(JSON.parse(Buffer.from(body!, "base64url").toString())).toEqual({ u: "alice", a: "agent-1", p: ["pos-floor"], iat: 1000 });
    expect(sig).toBe(createHmac("sha256", KEY).update(`gwa1.${body}`).digest("base64url"));
  });

  it("no positions in the profile: an agent token that stands where the user stands", () => {
    const token = graphTokenFor({ id: "agent-1" }, {}, md({ token: "inst", delegationKey: KEY }));
    expect(JSON.parse(Buffer.from(token!.split(".")[1]!, "base64url").toString()).p).toEqual([]);
  });

  it("a graph worker agent's token names its role, its job and its entry", () => {
    const decode = (t: string | undefined) => JSON.parse(Buffer.from(t!.split(".")[1]!, "base64url").toString());
    const job = "0f8fad5b-d9cb-469f-a165-70867728950e";
    const w = graphTokenFor({ id: "a1", graphRole: { kind: "worker", job, entry: "#12:3", title: "Toro PO" } }, {}, md({ token: "inst", delegationKey: KEY }), 1_000_000);
    expect(decode(w)).toEqual({ u: "alice", a: "a1", p: [], r: "worker", j: job, e: "#12:3", iat: 1000 });
    const l = graphTokenFor({ id: "a2", graphRole: { kind: "liaison" } }, {}, md({ token: "inst", delegationKey: KEY }), 1_000_000);
    expect(decode(l).r).toBe("liaison");
  });

  it("December: the discovery agent's token carries the discovery claim (tree); an explorer's, the claim and its class", () => {
    const decode = (t: string | undefined) => JSON.parse(Buffer.from(t!.split(".")[1]!, "base64url").toString());
    const d = graphTokenFor({ id: "a3", graphRole: { kind: "discovery", run: "run-20261214-abcd" } }, {}, md({ token: "inst", delegationKey: KEY }), 1_000_000);
    expect(decode(d)).toEqual({ u: "alice", a: "a3", p: [], r: "master", d: "run-20261214-abcd", k: "tree", iat: 1000 });
    const x = graphTokenFor({ id: "a4", graphRole: { kind: "explorer", run: "run-20261214-abcd", cls: "machine", title: "Machine" } }, {}, md({ token: "inst", delegationKey: KEY }), 1_000_000);
    expect(decode(x)).toEqual({ u: "alice", a: "a4", p: [], r: "master", d: "run-20261214-abcd", k: "explore", x: "machine", iat: 1000 });
  });

  it("December: the class analysis agent's token carries its run and the analysis phase", () => {
    const decode = (t: string | undefined) => JSON.parse(Buffer.from(t!.split(".")[1]!, "base64url").toString());
    const a = graphTokenFor({ id: "a5", graphRole: { kind: "analyst", run: "an-20261214-abcd" } }, {}, md({ token: "inst", delegationKey: KEY }), 1_000_000);
    expect(decode(a)).toEqual({ u: "alice", a: "a5", p: [], r: "master", d: "an-20261214-abcd", k: "analysis", iat: 1000 });
  });

  it("falls back to the instance token without a delegation key", () => {
    expect(graphTokenFor({ id: "agent-1" }, { positions: ["x"] }, md({ token: "inst" }))).toBe("inst");
    expect(graphTokenFor({ id: "agent-1" }, {}, undefined)).toBeUndefined();
  });

  it("the delegation key is never substituted into agent config", () => {
    expect(substituteInstanceValue("${values.graph.delegationKey}", md({ token: "inst", delegationKey: KEY })).ok).toBe(false);
    expect(substituteInstanceValue("Bearer ${values.graph.token}", md({ token: "inst", delegationKey: KEY }))).toEqual({ value: "Bearer inst", ok: true });
  });
});
