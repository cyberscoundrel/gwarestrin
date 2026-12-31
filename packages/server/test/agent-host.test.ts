import { EventEmitter } from "node:events";
import { mkdtemp, readFile, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import Fastify from "fastify";
import { afterEach, describe, expect, it } from "vitest";
import { badAuthorization, hostedMcpConfig, hostedSecrets, readHostSpec } from "../src/agents/host-spec.js";
import { AgentManager } from "../src/agents/manager.js";
import { dirsFor, mcpSecretsFor, piEnvFor, STANDING_INSTRUCTIONS_FILE } from "../src/agents/scaffold.js";
import { AgentStore } from "../src/agents/store.js";
import { isModelOutage, reasonOf } from "../src/agents/turns.js";
import type { ServerConfig } from "../src/config.js";
import { registerAgentHostRoutes, serviceRefusal } from "../src/http/agent-host.js";
import { substituteInstanceValue } from "../src/instance/metadata.js";
import { ProviderRegistry } from "../src/providers/registry.js";

const TOKEN = "test-service-token-0123456789abcdef0123456789";
const auth = { authorization: `Bearer ${TOKEN}` };
const ID = "0f8fad5b-0000-4000-8000-000000000001";
const SECRET = "agent-credential-not-for-files";
const body = (over: Record<string, unknown> = {}) => ({
  id: ID,
  name: "nightly report",
  profileId: "default",
  instructions: "Only what the service says.",
  mcpServers: { ledger: { url: "http://ledger:9000/mcp", headers: { Authorization: `Bearer ${SECRET}`, "X-Kind": "report" } } },
  tools: ["read", "mcp"],
  scripting: false,
  labels: { job: "42" },
  ...over,
});

type Settle = "ok" | "never" | "die";
/** a real manager and store; only the pi process is faked */
async function host(opts: { settle?: Settle; ended?: string | null; maxAgents?: number; token?: string | null } = {}) {
  const stateDir = await mkdtemp(path.join(tmpdir(), "gw-host-"));
  const providersFile = path.join(stateDir, "providers.json");
  await writeFile(providersFile, JSON.stringify({ providers: { mock: { type: "openai-completions", baseUrl: "http://127.0.0.1:9/v1", apiKey: "dummy", models: [{ id: "m" }, { id: "big" }] } }, defaultProvider: "mock", defaultModel: "m" }));
  const registry = new ProviderRegistry();
  await registry.load(providersFile);
  const config: ServerConfig = { port: 0, host: "127.0.0.1", stateDir, providersFile, maxAgents: 4, webDistDir: path.join(stateDir, "web") };
  const store = new AgentStore(stateDir);
  await store.load();
  const manager = new AgentManager(config, registry, store);
  await manager.profiles.load();
  const running = new Map<string, EventEmitter & { busy?: boolean; idleMs: () => number }>();
  const prompts: string[] = [];
  let aborted = 0;
  const stop = async (id: string) => {
    running.get(id)?.emit("closed");
    running.delete(id);
  };
  const deleteAgent = manager.deleteAgent.bind(manager);
  Object.assign(manager, {
    getRunning: (id: string) => running.get(id),
    runningCount: () => running.size,
    async start(id: string) {
      running.set(id, Object.assign(new EventEmitter(), { idleMs: () => 0 }));
    },
    stop,
    releaseAgent: stop,
    deleteAgent: async (id: string, purge: boolean) => (await stop(id), deleteAgent(id, purge)),
    async promptAgent(id: string, message: string) {
      prompts.push(message);
      const ev = running.get(id)!;
      if ((opts.settle ?? "ok") === "ok") setTimeout(() => ev.emit("settled"), 5);
      if (opts.settle === "die") setTimeout(() => void stop(id), 5);
    },
    waitSettled: (id: string, ms: number) =>
      new Promise<void>((resolve, reject) => {
        const t = setTimeout(() => reject(new Error(`no end of turn within ${ms} ms`)), ms);
        const ev = running.get(id)!;
        ev.on("settled", () => (clearTimeout(t), resolve()));
        ev.on("closed", () => (clearTimeout(t), reject(new Error("the agent stopped"))));
      }),
    lastTurn: async () => ({ text: "Here is the report.", ended: opts.ended ?? null }),
    async abortAgent(id: string) {
      aborted++;
      running.get(id)?.emit("settled");
    },
  });
  const app = Fastify();
  await registerAgentHostRoutes(app, manager, () => opts.maxAgents ?? 4, () => (opts.token === undefined ? TOKEN : opts.token));
  apps.push(app);
  const call = async (method: "GET" | "POST" | "PUT" | "DELETE", url: string, payload?: object, headers: Record<string, string> = auth) => {
    const r = await app.inject({ method, url: `/api/agent-host${url}`, headers, ...(payload ? { payload } : {}) });
    return { status: r.statusCode, body: r.body ? r.json() : null };
  };
  return { call, manager, store, registry, stateDir, running, prompts, aborted: () => aborted };
}
const apps: Array<{ close: () => unknown }> = [];
afterEach(async () => {
  for (const a of apps.splice(0)) await a.close();
});
const until = async (cond: () => boolean) => {
  for (const t = Date.now(); !cond() && Date.now() - t < 3000; ) await new Promise((r) => setTimeout(r, 5));
};

describe("agent host: who may call", () => {
  it("no service token configured: everything is refused, whatever is sent", async () => {
    const { call } = await host({ token: null });
    expect((await call("GET", "")).status).toBe(403);
    expect((await call("POST", "/agents", body())).status).toBe(403);
  });
  it("a missing or wrong token is refused on every route", async () => {
    const { call, store } = await host();
    for (const headers of [{}, { authorization: "Bearer wrong" }, { authorization: TOKEN }, { authorization: `Basic ${TOKEN}` }] as Array<Record<string, string>>) {
      for (const [m, u] of [["GET", ""], ["GET", "/agents"], ["POST", "/agents"], ["GET", `/agents/${ID}`], ["PUT", `/agents/${ID}/setup`], ["POST", `/agents/${ID}/messages`], ["GET", `/agents/${ID}/turn`], ["POST", `/agents/${ID}/compact`], ["POST", `/agents/${ID}/stop`], ["DELETE", `/agents/${ID}`]] as const)
        expect((await call(m, u, m === "GET" || m === "DELETE" ? undefined : body(), headers)).status, `${m} ${u}`).toBe(401);
    }
    expect(store.list()).toHaveLength(0);
    expect(serviceRefusal(undefined, TOKEN)?.status).toBe(401);
    expect(serviceRefusal(`Bearer ${TOKEN}`, TOKEN)).toBeNull();
  });
  it("an agent a person made can't be reached", async () => {
    const { call, manager } = await host();
    const mine = await manager.createAgent({ name: "mine", gondolin: { enabled: false } });
    expect((await call("GET", "/agents")).body.agents).toEqual([]);
    for (const [m, u, b] of [["GET", ""], ["POST", "/messages", { message: "hi" }], ["GET", "/turn"], ["POST", "/stop"], ["DELETE", ""]] as Array<["GET" | "POST" | "DELETE", string, object?]>) expect((await call(m, `/agents/${mine.id}${u}`, b)).status).toBe(404);
    expect(manager.store.get(mine.id)).toBeTruthy();
  });
  it("the service token is a private metadata path: nothing substitutes it into agent config", () => {
    expect(substituteInstanceValue("x${values.agentHost.token}", { instance: { name: "a", tier: "admin" }, values: { agentHost: { token: TOKEN } } } as never)).toEqual({ value: "x", ok: false });
  });
});

describe("agent host: an agent's setup", () => {
  it("instructions word for word, its own servers only, the credential in no file the agent has and not on the record", async () => {
    const { call, store, registry, stateDir } = await host();
    const r = await call("POST", "/agents", body());
    expect(r.status).toBe(201);
    expect(r.body.agent).toMatchObject({ id: ID, name: "nightly report", profileId: "default", labels: { job: "42" }, running: false, model: { provider: "mock", modelId: "m" } });
    const record = store.get(ID)!;
    expect(record.hosted).toEqual({ labels: { job: "42" } });
    expect(record.mcpServers).toEqual(["ledger"]);
    expect(JSON.stringify(record)).not.toContain(SECRET);
    const dirs = dirsFor(stateDir, record);
    expect(await readFile(path.join(dirs.home, STANDING_INSTRUCTIONS_FILE), "utf8")).toBe("Only what the service says.\n");
    const mcp = await readFile(path.join(dirs.workspace, ".mcp.json"), "utf8");
    expect(mcp).not.toContain(SECRET);
    expect(JSON.parse(mcp)).toEqual({ mcpServers: { ledger: { url: "http://ledger:9000/mcp", headers: { "X-Kind": "report" }, auth: "bearer", bearerTokenEnv: "HOSTED_MCP_LEDGER_TOKEN" } }, settings: { scriptMode: false } });
    expect((await stat(path.join(dirs.root, "host-spec.json"))).mode & 0o777).toBe(0o600);
    const env = piEnvFor(dirs, registry, record, mcpSecretsFor(dirs, record));
    expect(env.HOSTED_MCP_LEDGER_TOKEN).toBe(SECRET);
    expect(Object.keys(env).filter((k) => /MCP/.test(k))).toEqual(["HOSTED_MCP_LEDGER_TOKEN"]);
  });
  it("the caller's model is used; an unknown profile, a taken id, a bad server or an extra field is refused", async () => {
    const { call } = await host();
    expect((await call("POST", "/agents", body({ model: { provider: "mock", modelId: "big" } }))).body.agent.model).toEqual({ provider: "mock", modelId: "big" });
    expect((await call("POST", "/agents", body())).status).toBe(409);
    const other = { id: "0f8fad5b-0000-4000-8000-000000000002" };
    expect((await call("POST", "/agents", body(other))).body.error).toBe("that name is taken");
    expect((await call("POST", "/agents", body({ ...other, profileId: "nope" }))).status).toBe(400);
    expect((await call("POST", "/agents", body({ ...other, mcpServers: { l: { url: "http://l/mcp", headers: { Authorization: "Basic abc" } } } }))).status).toBe(400);
    expect((await call("POST", "/agents", body({ ...other, mcpServers: { l: { url: "file:///etc/passwd" } } }))).status).toBe(400);
    expect((await call("POST", "/agents", body({ ...other, hosted: { labels: {} } }))).status).toBe(400);
    expect((await call("POST", "/agents", body({ id: "../../x" }))).status).toBe(400);
  });
  it("a new setup replaces the old one, and only while the agent is not running", async () => {
    const { call, store, stateDir } = await host({ settle: "never" });
    await call("POST", "/agents", body());
    const next = { instructions: "Now this.", mcpServers: { ledger: { url: "http://ledger:9000/mcp", headers: { Authorization: "Bearer fresh" } } } };
    expect((await call("PUT", `/agents/${ID}/setup`, next)).status).toBe(200);
    expect(readHostSpec(dirsFor(stateDir, store.get(ID)!).root)).toEqual(next);
    await call("POST", `/agents/${ID}/messages`, { message: "go" });
    expect((await call("PUT", `/agents/${ID}/setup`, next)).status).toBe(409);
  });
  it("bearer tokens become env references, other Authorization is refused, servers not allowed here are left out", () => {
    const spec = { instructions: "x", mcpServers: { "a-b": { url: "http://a/mcp", headers: { authorization: "Bearer t1" } }, c: { url: "http://c/mcp" } } };
    expect(hostedSecrets(spec)).toEqual({ HOSTED_MCP_A_B_TOKEN: "t1" });
    expect(Object.keys(hostedMcpConfig(spec, (n) => n !== "c"))).toEqual(["a-b"]);
    expect(badAuthorization({ url: "http://a", headers: { Authorization: "Basic x" } })).toBe(true);
    expect(badAuthorization({ url: "http://a" })).toBe(false);
  });
  it("deleting takes the credentials with it, even when the conversation is kept", async () => {
    const { call, store, stateDir } = await host();
    await call("POST", "/agents", body());
    const root = dirsFor(stateDir, store.get(ID)!).root;
    expect((await call("DELETE", `/agents/${ID}`)).status).toBe(204);
    expect(store.get(ID)).toBeUndefined();
    await expect(stat(path.join(root, "host-spec.json"))).rejects.toThrow();
  });
});

describe("agent host: a turn", () => {
  it("a message starts the agent; the turn's text and end are read by waiting; stop gives the agent back", async () => {
    const { call, running, prompts } = await host();
    await call("POST", "/agents", body());
    const sent = await call("POST", `/agents/${ID}/messages`, { message: "Write it.", timeoutMs: 5000 });
    expect(sent.status).toBe(202);
    expect(sent.body.state).toBe("running");
    const end = await call("GET", `/agents/${ID}/turn?waitMs=3000`);
    expect(end.body).toMatchObject({ turn: sent.body.turn, state: "ended", text: "Here is the report.", reason: "done", detail: null });
    expect(prompts).toEqual(["Write it."]);
    expect(running.size).toBe(1);
    expect((await call("POST", `/agents/${ID}/stop`)).status).toBe(200);
    expect(running.size).toBe(0);
  });
  it("a second message while a turn runs is refused", async () => {
    const { call } = await host({ settle: "never" });
    await call("POST", "/agents", body());
    await call("POST", `/agents/${ID}/messages`, { message: "one" });
    expect((await call("POST", `/agents/${ID}/messages`, { message: "two" })).status).toBe(409);
  });
  it("a turn that died on the model says so; so do a stopped agent, a time limit and a full workspace", async () => {
    const end = async (opts: Parameters<typeof host>[0], timeoutMs = 5000) => {
      const { call } = await host(opts);
      await call("POST", "/agents", body());
      await call("POST", `/agents/${ID}/messages`, { message: "go", timeoutMs });
      return (await call("GET", `/agents/${ID}/turn?waitMs=4000`)).body;
    };
    expect(await end({ ended: "the turn ended with an error: Connection error." })).toMatchObject({ reason: "model_unavailable", detail: "the turn ended with an error: Connection error.", text: "Here is the report." });
    expect(await end({ settle: "die" })).toMatchObject({ reason: "agent_stopped" });
    expect(await end({ settle: "never" }, 1000)).toMatchObject({ reason: "timeout" });
    expect(await end({ maxAgents: 0 })).toMatchObject({ reason: "no_capacity" });
  });
  it("the same call again and again stops the turn, when the caller set a limit; different calls are work", async () => {
    const { call, running, prompts, aborted } = await host({ settle: "never" });
    await call("POST", "/agents", body());
    await call("POST", `/agents/${ID}/messages`, { message: "go", repeatLimit: 20 });
    await until(() => prompts.length === 1);
    const ev = running.get(ID)!;
    for (let i = 0; i < 30; i++) ev.emit("event", { type: "tool_execution_start", toolName: "read", args: { offset: i } });
    expect(aborted()).toBe(0);
    for (let i = 0; i < 20; i++) ev.emit("event", { type: "tool_execution_start", toolName: "mcp", args: { action: "tool" } });
    expect((await call("GET", `/agents/${ID}/turn?waitMs=3000`)).body).toMatchObject({ reason: "repeated_call", call: 'mcp {"action":"tool"}' });
    expect(aborted()).toBe(1);
  });
  it("tells a model outage from the work's own failure", () => {
    for (const e of ["Connection error.", "terminated", "Request timed out.", "429 Too Many Requests", "402 insufficient credits", "503 Service Unavailable"]) expect(isModelOutage(`the turn ended with an error: ${e}`), e).toBe(true);
    for (const e of ["the turn was stopped", "the turn ended with an error: 400 context length exceeded", "the turn ended with an error: invalid tool arguments"]) expect(isModelOutage(e), e).toBe(false);
    expect([null, "the turn was stopped", "the reply was cut off at the model's output limit", "the turn ended with an error: invalid tool arguments"].map(reasonOf)).toEqual(["done", "stopped", "cut_off", "model_error"]);
  });
});
