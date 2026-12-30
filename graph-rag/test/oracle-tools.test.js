// The oracle tools' access, by role (the class tools' rule R5 shape): a person's chat agent reads
// descriptions only; a worker and the master declare; flag/resolve/miss are the filing worker's alone.
import { test } from "node:test";
import assert from "node:assert/strict";
import { registerOracleTools } from "../src/oracle-tools.js";

function names(identity) {
  const got = [];
  registerOracleTools({ tool: (name) => void got.push(name) }, { identity, scope: { homes: null }, need: () => {} });
  return got.sort();
}

test("a person's chat agent reads only; a person at the console declares", () => {
  assert.deepEqual(names({ user: "alice/agent:1", agent: "1" }), ["describe_oracles"]);
  assert.deepEqual(names({ user: "alice", agent: "1" }), ["describe_oracles"]);
  assert.deepEqual(names({ user: "admin/handler:1", role: { kind: "handler" } }), ["describe_oracles"], "a handler settles, never declares");
  assert.deepEqual(names({ user: "admin/liaison:1", role: { kind: "liaison" } }), ["describe_oracles"], "the liaison relays, never declares");
  assert.deepEqual(names({ user: "alice" }), ["declare_oracle", "declare_source", "describe_oracles"], "a person at the console declares");
});

test("a worker and the master declare; the worker alone flags, resolves and records misses", () => {
  const w = names({ user: "admin/worker:1", role: { kind: "worker", entry: "#1:1", job: "j" } });
  assert.deepEqual(w, ["declare_oracle", "declare_source", "describe_oracles", "flag_oracle", "read_worked", "source_miss"]);
  const m = names({ user: "admin/master:1", role: { kind: "master" } });
  assert.deepEqual(m, ["declare_oracle", "declare_source", "describe_oracles"]);
  const admin = names({ user: "admin" });
  assert.deepEqual(admin, ["declare_oracle", "declare_source", "describe_oracles"]);
});

test("seedOraclesFromSources declares one oracle per environment source, mutate only when the source takes writes", async () => {
  const { seedOraclesFromSources } = await import("../src/oracle-tools.js");
  const store = await import("../src/oracles.js");
  const declared = [];
  const fakeDb = {
    async adbQuery(sql) {
      if (sql.includes("_hints_worked AS hints_worked")) return declared.map((x) => ({ rid: "#12:1", ...x, hints_worked: 0, hints_missed: 0 }));
      return [];
    },
    async adbCommand(sql, _l, p = {}) {
      if (sql.startsWith("CREATE VERTEX Entity")) declared.push({ name: p.name, capabilities: p.caps });
    },
  };
  const fakeLoad = async () => ({
    mssql: { system: "mssql", description: "Shop ERP", read: { via: "dab-mcp", url: "http://dab:5000/mcp" }, commit: { via: "none" } },
    shopwrite: { system: "shopwrite", description: "The write side", read: { via: "dab-mcp", url: "http://dab:5000/mcp" }, commit: { via: "dab-mcp", url: "http://dab-write:5000/mcp", tables: ["dbo_Job"], actions: ["create", "update"], guard: { server: "s", database: "d" } } },
  });
  const n = await seedOraclesFromSources(fakeDb, fakeLoad);
  assert.equal(n, 2, "only new declarations count");
  assert.deepEqual(declared.map((x) => x.name).sort(), ["mssql", "shopwrite"]);
  assert.deepEqual(declared.find((x) => x.name === "mssql").capabilities, ["enumerate", "lookup", "fetch"]);
  assert.ok(declared.find((x) => x.name === "shopwrite").capabilities.includes("mutate"));
  void store;
});
