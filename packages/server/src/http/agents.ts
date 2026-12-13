import type { FastifyInstance } from "fastify";
import { graphTokenFor } from "../agents/graph-token.js";
import { createReadStream } from "node:fs";
import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import type { CreateAgentInput, PatchAgentInput, SetThreadRecordInput, UpsertProfileInput } from "@gwarestrin/shared";
import { Type } from "typebox";
import { Value } from "typebox/value";
import type { AgentManager } from "../agents/manager.js";
import { dirsFor } from "../agents/scaffold.js";
import { canSetGraphWorker, syncGraphWorker } from "./knowledge.js";
import { modelRefusal } from "../instance/settings.js";
import { runContextEngine, type ContextEngineInput } from "../analyze/engines.js";
import { getInstanceMetadata } from "../instance/metadata.js";
import type { ServerConfig } from "../config.js";
import { scoped } from "../util/log.js";

const log = scoped("agents-http");

const createAgentSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 64 }),
    profileId: Type.Optional(Type.String({ minLength: 1 })),
    model: Type.Optional(Type.Object({ provider: Type.String(), modelId: Type.String() })),
    providers: Type.Optional(Type.Array(Type.String())),
    enabledModels: Type.Optional(Type.Array(Type.String())),
    thinkingLevel: Type.Optional(Type.String()),
    mcpServers: Type.Optional(Type.Array(Type.String())),
    gondolin: Type.Optional(Type.Object({})),
    firstPrompt: Type.Optional(Type.String({ maxLength: 8000 })),
  },
  { additionalProperties: false },
);

const patchAgentSchema = Type.Object({}, { additionalProperties: true });

const setRecordSchema = Type.Object(
  {
    on: Type.Boolean(),
    reason: Type.Optional(Type.String({ maxLength: 300 })),
  },
  { additionalProperties: false },
);

export async function registerAgentRoutes(app: FastifyInstance, config: ServerConfig, manager: AgentManager): Promise<void> {
  // the Graph worker profile is the organization's admin's alone (graph-rag
  // decides who that is; a minute's cache keeps every click from asking)
  let adminCheck = { at: 0, ok: false };
  const isAdmin = async () => {
    if (Date.now() - adminCheck.at > 60_000) adminCheck = { at: Date.now(), ok: await canSetGraphWorker(manager).catch(() => false) };
    return adminCheck.ok;
  };
  const WORKER_ONLY = "only the organization's admin uses the Graph worker profile";
  const workerProfile = (profileId: string | undefined) => !!manager.profiles.resolve(profileId).graphWorker;
  const workerAgent = (id: string) => {
    const r = manager.store.get(id);
    return !!r && workerProfile(r.profileId);
  };
  /** identity for the ui (forwardauth header, fallback: instance owner) */
  app.get("/api/me", async (req) => {
    const header = req.headers["x-authentik-username"];
    const username = (Array.isArray(header) ? header[0] : header) ?? getInstanceMetadata()?.owner?.displayName ?? "";
    return { username, authed: Boolean(header) };
  });

  app.get("/api/agents", async () => {
    const summaries = new Map(manager.listSummaries().map((s) => [s.id, s]));
    return {
      agents: manager.store.list().map((r) => ({
        ...r,
        runtime: summaries.get(r.id) ?? { id: r.id, status: r.status },
      })),
    };
  });

  app.post("/api/agents", async (req, reply) => {
    if (!Value.Check(createAgentSchema, req.body)) {
      return reply.code(400).send({ error: "invalid create payload" });
    }
    const input = req.body as CreateAgentInput;
    if (workerProfile(input.profileId) && !(await isAdmin())) return reply.code(403).send({ error: WORKER_ONLY });
    try {
      const record = await manager.createAgent({ ...input, profileId: input.profileId });
      const profile = manager.profiles.resolve(record.profileId);
      const engine = profile.contextEngine;

      // profile context engine: runs at agent creation time (blocking),
      // producing the standing context block the graph-context extension
      // injects on every turn. No engine configured = skipped.
      let context: "skipped" | "ok" | "failed" = "skipped";
      if (engine && (engine.prompt || input.firstPrompt)) {
        const llm = manager.defaultLlmEndpoint();
        const mcpUrl = manager.mcpServerUrl("graph-rag") ?? process.env.GWARESTRIN_GRAPH_MCP_URL ?? "http://graph-rag:8000/mcp";
        // the agent's own token: the briefing is built from where it works
        const graphToken = graphTokenFor(record, profile);
        if (!llm) {
          context = "failed";
          log.warn(`no llm endpoint for context engine (${record.name})`);
        } else {
          log.info(`running context engine '${engine.type}' for ${record.name}`);
          const engineInput: ContextEngineInput = {
            ...(input.firstPrompt ? { firstPrompt: input.firstPrompt } : {}),
            ...(engine.prompt ? { profilePrompt: engine.prompt } : {}),
            agentName: record.name,
          };
          const result = await runContextEngine(
            { ...engine, includeFirstPrompt: engine.includeFirstPrompt ?? true },
            engineInput,
            { llm: { llmUrl: llm.url, llmKey: llm.key, model: llm.model }, mcpUrl, ...(graphToken ? { mcpToken: graphToken } : {}) },
          );
          context = result.status;
          if (result.status === "ok" && result.block) {
            const dirs = dirsFor(config.stateDir, record);
            await writeFile(path.join(dirs.home, "context-injection.md"), result.block + "\n", "utf8");
            log.info(`context injected for ${record.name} (${result.block.length} chars)`);
          } else if (result.detail) {
            log.warn(`context engine ${engine.type} for ${record.name}: ${result.detail}`);
          }
        }
      }
      if (record.contextStatus === undefined) {
        record.contextStatus = context;
        manager.store.setContextStatus(record.id, context);
      }

      const runtime = await manager.start(record.id);
      return reply.code(201).send({ agent: record, runtime, analysis: context });
    } catch (err) {
      return reply.code(400).send({ error: err instanceof Error ? err.message : String(err) });
    }
  });

  app.get("/api/agents/:id", async (req, reply) => {
    const { id } = req.params as { id: string };
    const record = manager.store.get(id);
    if (!record) return reply.code(404).send({ error: "not found" });
    const running = manager.getRunning(id);
    return { agent: { ...record, runtime: running?.summary() ?? { id, status: record.status } } };
  });

  app.patch("/api/agents/:id", async (req, reply) => {
    const { id } = req.params as { id: string };
    if (!Value.Check(patchAgentSchema, req.body)) {
      return reply.code(400).send({ error: "invalid patch payload" });
    }
    if (workerAgent(id) && !(await isAdmin())) return reply.code(403).send({ error: WORKER_ONLY });
    try {
      const record = await manager.patchAgent(id, req.body as PatchAgentInput);
      return { agent: record };
    } catch (err) {
      return reply.code(400).send({ error: err instanceof Error ? err.message : String(err) });
    }
  });

  app.delete("/api/agents/:id", async (req, reply) => {
    const { id } = req.params as { id: string };
    const purge = (req.query as { purge?: string }).purge === "true";
    if (workerAgent(id) && !(await isAdmin())) return reply.code(403).send({ error: WORKER_ONLY });
    try {
      await manager.deleteAgent(id, purge);
      return reply.code(204).send();
    } catch (err) {
      return reply.code(400).send({ error: err instanceof Error ? err.message : String(err) });
    }
  });

  for (const action of ["start", "stop", "restart", "new-session"] as const) {
    app.post(`/api/agents/:id/${action}`, async (req, reply) => {
      const { id } = req.params as { id: string };
      if (action !== "stop" && workerAgent(id) && !(await isAdmin())) return reply.code(403).send({ error: WORKER_ONLY });
      try {
        if (action === "start") return { runtime: await manager.start(id) };
        if (action === "stop") {
          await manager.stop(id);
          return { runtime: { id, status: "stopped" as const } };
        }
        if (action === "restart") return { runtime: await manager.restart(id) };
        // new-session: stop + clear sessionFile + start
        await manager.stop(id);
        manager.store.setSessionFile(id, null);
        return { runtime: await manager.start(id) };
      } catch (err) {
        return reply.code(409).send({ error: err instanceof Error ? err.message : String(err) });
      }
    });
  }

  // the current conversation's on/off-record state (docs/ORGANIZATION-MODEL.md: a deliberate act of the person)
  app.get("/api/agents/:id/record", async (req, reply) => {
    const { id } = req.params as { id: string };
    if (!manager.store.get(id)) return reply.code(404).send({ error: "not found" });
    return { record: manager.threadRecord(id) };
  });

  app.put("/api/agents/:id/record", async (req, reply) => {
    const { id } = req.params as { id: string };
    const record = manager.store.get(id);
    if (!record) return reply.code(404).send({ error: "not found" });
    if (!Value.Check(setRecordSchema, req.body)) return reply.code(400).send({ error: "invalid record payload: { on: boolean, reason?: string }" });
    if (workerAgent(id)) return reply.code(409).send({ error: "a graph worker's conversation is not a person's: it has no record" });
    const input = req.body as SetThreadRecordInput;
    // the person: the forwardauth header, else the instance's owner
    const header = req.headers["x-authentik-username"];
    const by = (Array.isArray(header) ? header[0] : header) ?? getInstanceMetadata()?.owner?.displayName ?? "the person";
    const profile = manager.profiles.resolve(record.profileId);
    // NEEDS A RULING (record 15): R11.5 says a record starts at the position of the person who put it on record, not
    // which one when they hold several; the profile's first-listed position is used, and the person can't choose another.
    try {
      return { record: await manager.setOnRecord(id, { ...input, by, position: profile.positions?.[0] ?? null }) };
    } catch (err) {
      return reply.code(409).send({ error: err instanceof Error ? err.message : String(err) });
    }
  });

  app.get("/api/agents/:id/models", async (req, reply) => {
    const { id } = req.params as { id: string };
    const agent = manager.getRunning(id);
    if (!agent) return reply.code(409).send({ error: "agent not running" });
    const res = await agent.send("get_available_models");
    return { models: (res.data as { models?: unknown[] } | undefined)?.models ?? [], success: res.success };
  });

  app.get("/api/agents/:id/state", async (req, reply) => {
    const { id } = req.params as { id: string };
    const agent = manager.getRunning(id);
    if (!agent) return reply.code(409).send({ error: "agent not running" });
    const res = await agent.send("get_state");
    return res;
  });

  app.get("/api/agents/:id/stats", async (req, reply) => {
    const { id } = req.params as { id: string };
    const agent = manager.getRunning(id);
    if (!agent) return reply.code(409).send({ error: "agent not running" });
    const res = await agent.send("get_session_stats");
    return res;
  });

  /** download the agent's conversation trace (newest session jsonl) */
  app.get("/api/agents/:id/export", async (req, reply) => {
    const { id } = req.params as { id: string };
    const record = manager.store.get(id);
    if (!record) return reply.code(404).send({ error: "not found" });
    const dirs = dirsFor(config.stateDir, record);
    let file: string | null = record.sessionFile ?? null;
    // on OpenShell the session path is the sandbox's: the host keeps a copy by the same name
    if (file && !file.startsWith(dirs.sessions)) {
      const local = path.join(dirs.sessions, path.basename(file));
      file = await stat(local).then(() => local).catch(() => null);
    }
    if (!file) {
      // fall back to the newest session jsonl on disk
      const entries = await readdir(dirs.sessions).catch(() => [] as string[]);
      const jsonls = entries.filter((f) => f.endsWith(".jsonl"));
      if (jsonls.length > 0) {
        const withMtime = await Promise.all(
          jsonls.map(async (f) => ({ f, m: (await stat(path.join(dirs.sessions, f))).mtimeMs })),
        );
        withMtime.sort((a, b) => b.m - a.m);
        file = path.join(dirs.sessions, withMtime[0]!.f);
      }
    }
    if (!file) return reply.code(404).send({ error: "no session trace yet" });
    const safe = record.name.replace(/[^a-zA-Z0-9._-]+/g, "_");
    return reply
      .header("content-type", "application/jsonl")
      .header("content-disposition", `attachment; filename="${safe}-trace.jsonl"`)
      .send(createReadStream(file));
  });

  /** debug: the standing context generated for this agent at creation */
  app.get("/api/agents/:id/context", async (req, reply) => {
    const { id } = req.params as { id: string };
    const record = manager.store.get(id);
    if (!record) return reply.code(404).send({ error: "not found" });
    const profile = manager.profiles.resolve(record.profileId);
    const dirs = dirsFor(config.stateDir, record);
    const block = await readFile(path.join(dirs.home, "context-injection.md"), "utf8").catch(() => null);
    return {
      agentId: id,
      profileId: profile.id,
      profileName: profile.name,
      engine: profile.contextEngine ?? null,
      status: record.contextStatus ?? (block ? "ok" : "skipped"),
      block,
    };
  });

  // ---------- agent profiles ----------

  const upsertProfileSchema = Type.Object(
    {
      name: Type.String({ minLength: 1, maxLength: 64 }),
      description: Type.Optional(Type.String({ maxLength: 500 })),
      defaults: Type.Optional(
        Type.Object({
          tier: Type.Optional(Type.String()),
          model: Type.Optional(Type.Union([Type.Object({ provider: Type.String(), modelId: Type.String() }), Type.Null()])),
          thinkingLevel: Type.Optional(Type.String()),
          namePrefix: Type.Optional(Type.String({ maxLength: 32 })),
        }),
      ),
      mcpServers: Type.Union([Type.Array(Type.String()), Type.Literal("all")]),
      contextEngine: Type.Optional(
        Type.Object({
          type: Type.String(),
          prompt: Type.Optional(Type.String({ maxLength: 4000 })),
          includeFirstPrompt: Type.Optional(Type.Boolean()),
          maxRounds: Type.Optional(Type.Number()),
          timeoutMs: Type.Optional(Type.Number()),
          maxChars: Type.Optional(Type.Number()),
        }),
      ),
      sharedTools: Type.Optional(Type.Boolean()),
      positions: Type.Optional(Type.Array(Type.String({ minLength: 1, maxLength: 128 }), { maxItems: 16 })),
      instructions: Type.Optional(Type.String({ maxLength: 4000 })),
      graphWorker: Type.Optional(
        Type.Union([
          Type.Object({
            model: Type.String({ minLength: 1, maxLength: 300 }),
            levelModels: Type.Optional(
              Type.Object(
                Object.fromEntries(["1", "2", "3"].map((l) => [l, Type.Optional(Type.Object({ provider: Type.String({ minLength: 1 }), modelId: Type.String({ minLength: 1 }) }))])),
                { additionalProperties: false },
              ),
            ),
            levelLimits: Type.Optional(
              Type.Object(Object.fromEntries(["1", "2", "3"].map((l) => [l, Type.Optional(Type.Integer({ minimum: 1, maximum: 32 }))])), { additionalProperties: false }),
            ),
            // the connecting pass (December): its switch, and how often at most
            connectPass: Type.Optional(Type.Object({ enabled: Type.Boolean(), everyMinutes: Type.Optional(Type.Integer({ minimum: 1, maximum: 10080 })) }, { additionalProperties: false })),
          }),
          Type.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  );

  app.get("/api/profiles", async () => {
    return { profiles: manager.profiles.list() };
  });

  app.get("/api/profiles/:id", async (req, reply) => {
    const { id } = req.params as { id: string };
    const profile = manager.profiles.get(id);
    if (!profile) return reply.code(404).send({ error: "not found" });
    return { profile };
  });

  app.put("/api/profiles/:id", async (req, reply) => {
    const { id } = req.params as { id: string };
    if (!Value.Check(upsertProfileSchema, req.body)) {
      return reply.code(400).send({ error: "invalid profile payload" });
    }
    const input = req.body as UpsertProfileInput;
    // the graph worker belongs to the organization's root: graph-rag says whether this instance is it
    // each level's model must be one this workspace may run (labeled, an allowed provider)
    for (const [level, m] of Object.entries(input.graphWorker?.levelModels ?? {})) {
      const refused = m ? modelRefusal(m.provider, m.modelId) : null;
      if (refused) return reply.code(400).send({ error: `level ${level}: ${refused}` });
    }
    if (input.graphWorker && !(await canSetGraphWorker(manager))) {
      return reply.code(403).send({ error: "only the organization's admin workspace can set the graph worker" });
    }
    const profile = manager.profiles.upsert(id === "new" ? undefined : id, input);
    const synced = await syncGraphWorker(manager);
    return { profile, ...(synced.error ? { warning: synced.error } : {}) };
  });

  app.delete("/api/profiles/:id", async (req, reply) => {
    const { id } = req.params as { id: string };
    try {
      const removed = manager.profiles.remove(id);
      if (!removed) return reply.code(404).send({ error: "not found" });
      if (removed.graphWorker) await syncGraphWorker(manager);
      return { removed: removed.id };
    } catch (err) {
      return reply.code(400).send({ error: err instanceof Error ? err.message : String(err) });
    }
  });
}
