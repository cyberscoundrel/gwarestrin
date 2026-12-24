import { createHash, timingSafeEqual } from "node:crypto";
import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import type { AgentRecord } from "@gwarestrin/shared";
import { Type, type Static } from "typebox";
import { Value } from "typebox/value";
import { badAuthorization } from "../agents/host-spec.js";
import type { AgentManager } from "../agents/manager.js";
import { AgentTurns } from "../agents/turns.js";
import { getInstanceMetadata } from "../instance/metadata.js";
import { mcpAllowed } from "../instance/settings.js";

/**
 * The agent host: another service runs agents of its own on this workspace. It makes an agent with a name, a profile
 * (model and sandbox settings), the whole standing instructions and the MCP servers with that agent's credentials;
 * sends it messages; reads how each turn ended; stops it and deletes it. This workspace knows nothing of the work.
 *
 * Every route needs the service token infrastructure put in this instance's metadata (values.agentHost.token) as
 * `Authorization: Bearer`. No token there: every call is refused. An agent made by a person can't be reached here.
 */
const PREFIX = "/api/agent-host";
const DAY_MS = 24 * 60 * 60_000;

const nameRe = "^[a-zA-Z0-9][a-zA-Z0-9._-]{0,63}$";
const modelSchema = Type.Object({ provider: Type.String({ minLength: 1 }), modelId: Type.String({ minLength: 1 }) }, { additionalProperties: false });
const labelsSchema = Type.Record(Type.String({ pattern: "^[a-zA-Z0-9._-]{1,40}$" }), Type.String({ maxLength: 200 }));
const setupFields = {
  instructions: Type.String({ minLength: 1, maxLength: 200_000 }),
  mcpServers: Type.Record(
    Type.String({ pattern: nameRe }),
    Type.Object({ url: Type.String({ pattern: "^https?://", maxLength: 2000 }), headers: Type.Optional(Type.Record(Type.String({ pattern: "^[A-Za-z0-9-]{1,80}$" }), Type.String({ maxLength: 8000, pattern: "^[^\\r\\n]*$" }))) }, { additionalProperties: false }),
  ),
  tools: Type.Optional(Type.Array(Type.String({ pattern: "^[a-zA-Z0-9_-]{1,64}$" }), { minItems: 1, maxItems: 64 })),
  scripting: Type.Optional(Type.Boolean()),
};
const createSchema = Type.Object(
  {
    /** the caller's own choice of id, so a credential can name the agent before it exists */
    id: Type.Optional(Type.String({ pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$" })),
    name: Type.String({ minLength: 1, maxLength: 120 }),
    profileId: Type.String({ minLength: 1, maxLength: 128 }),
    model: Type.Optional(modelSchema),
    /** hosts the agent's own tools may reach; none unless given */
    allowedHosts: Type.Optional(Type.Array(Type.String({ maxLength: 253 }), { maxItems: 64 })),
    labels: Type.Optional(labelsSchema),
    ...setupFields,
  },
  { additionalProperties: false },
);
const setupSchema = Type.Object(setupFields, { additionalProperties: false });
const messageSchema = Type.Object(
  {
    message: Type.String({ minLength: 1, maxLength: 1_000_000 }),
    timeoutMs: Type.Optional(Type.Integer({ minimum: 1000, maximum: DAY_MS })),
    repeatLimit: Type.Optional(Type.Integer({ minimum: 2, maximum: 1000 })),
  },
  { additionalProperties: false },
);

/** the service token from the metadata; short ones count as none */
export function agentHostToken(): string | null {
  const v = (getInstanceMetadata()?.values as Record<string, { token?: unknown }> | undefined)?.agentHost?.token;
  return typeof v === "string" && v.length >= 32 ? v : null;
}

/** null = the caller may go on; else what to answer */
export function serviceRefusal(authorization: string | undefined, want: string | null): { status: number; error: string } | null {
  if (!want) return { status: 403, error: "this workspace hosts no agents for other services" };
  const got = /^Bearer (\S+)$/.exec(authorization ?? "")?.[1];
  const digest = (s: string) => createHash("sha256").update(s).digest();
  return got && timingSafeEqual(digest(got), digest(want)) ? null : { status: 401, error: "unauthenticated" };
}

export async function registerAgentHostRoutes(app: FastifyInstance, manager: AgentManager, maxAgents: () => number, token: () => string | null = agentHostToken): Promise<AgentTurns> {
  const turns = new AgentTurns(manager, maxAgents);
  const guard = async (req: FastifyRequest, reply: FastifyReply) => {
    const refused = serviceRefusal(req.headers.authorization, token());
    if (refused) return reply.code(refused.status).send({ error: refused.error });
  };
  const hosted = (req: FastifyRequest): AgentRecord | null => {
    const record = manager.store.get((req.params as { id: string }).id);
    return record?.hosted ? record : null;
  };
  const view = (r: AgentRecord) => {
    const agent = manager.getRunning(r.id);
    return { id: r.id, name: r.name, profileId: r.profileId ?? null, model: r.model, createdAt: r.createdAt, labels: r.hosted?.labels ?? {}, running: !!agent, busy: turns.running(r.id) || !!agent?.busy, idleMs: agent?.idleMs() ?? null };
  };
  const badServers = (servers: Static<typeof setupSchema>["mcpServers"]): string | null => {
    for (const [name, s] of Object.entries(servers)) {
      if (!mcpAllowed(name)) return `the tool connection ${name} isn't allowed in this workspace`;
      if (badAuthorization(s)) return `${name}: Authorization has to be a bearer token`;
    }
    return null;
  };
  const NOT_FOUND = { error: "no such agent" };

  /** the workspace's room, its profiles with the model a new agent under each starts on, and the models agents may run on */
  app.get(PREFIX, { preHandler: guard }, async () => ({
    maxAgents: maxAgents(),
    running: manager.runningCount(),
    profiles: manager.profiles.list().map((p) => ({ id: p.id, name: p.name, model: manager.modelFor(p) })),
    models: manager.runnableModels(),
  }));

  app.get(`${PREFIX}/agents`, { preHandler: guard }, async () => ({ agents: manager.store.list().filter((r) => r.hosted).map(view) }));

  app.post(`${PREFIX}/agents`, { preHandler: guard }, async (req, reply) => {
    if (!Value.Check(createSchema, req.body)) return reply.code(400).send({ error: "invalid agent: name, profileId, instructions and mcpServers are needed" });
    const { id, name, profileId, model, allowedHosts, labels, ...spec } = req.body as Static<typeof createSchema>;
    const bad = badServers(spec.mcpServers);
    if (bad) return reply.code(400).send({ error: bad });
    if (!manager.profiles.get(profileId)) return reply.code(400).send({ error: "no such profile" });
    if (id && manager.store.get(id)) return reply.code(409).send({ error: "that id is taken" });
    if (manager.store.list().some((a) => a.name === name)) return reply.code(409).send({ error: "that name is taken" });
    try {
      const record = await manager.createHostedAgent({ ...(id ? { id } : {}), name, profileId, ...(model ? { model } : {}), allowedHosts: allowedHosts ?? [], labels: labels ?? {}, spec });
      return reply.code(201).send({ agent: view(record) });
    } catch (e) {
      return reply.code(400).send({ error: e instanceof Error ? e.message : String(e) });
    }
  });

  app.get(`${PREFIX}/agents/:id`, { preHandler: guard }, async (req, reply) => {
    const r = hosted(req);
    return r ? { agent: view(r) } : reply.code(404).send(NOT_FOUND);
  });

  /** new instructions, servers and credentials for an agent that isn't running: it takes them at its next start */
  app.put(`${PREFIX}/agents/:id/setup`, { preHandler: guard }, async (req, reply) => {
    const r = hosted(req);
    if (!r) return reply.code(404).send(NOT_FOUND);
    if (!Value.Check(setupSchema, req.body)) return reply.code(400).send({ error: "invalid setup: instructions and mcpServers are needed" });
    const spec = req.body as Static<typeof setupSchema>;
    const bad = badServers(spec.mcpServers);
    if (bad) return reply.code(400).send({ error: bad });
    if (turns.running(r.id) || manager.getRunning(r.id)) return reply.code(409).send({ error: "stop the agent first" });
    manager.setHostSpec(r.id, spec);
    return { agent: view(r) };
  });

  /** send a message; the agent starts if it isn't running. The turn's end: GET .../turn */
  app.post(`${PREFIX}/agents/:id/messages`, { preHandler: guard }, async (req, reply) => {
    const r = hosted(req);
    if (!r) return reply.code(404).send(NOT_FOUND);
    if (!Value.Check(messageSchema, req.body)) return reply.code(400).send({ error: "invalid message" });
    const b = req.body as Static<typeof messageSchema>;
    if (turns.running(r.id) || manager.getRunning(r.id)?.busy) return reply.code(409).send({ error: "a turn is already running" });
    return reply.code(202).send(turns.begin(r.id, b.message, { timeoutMs: b.timeoutMs ?? 20 * 60_000, repeatLimit: b.repeatLimit }));
  });

  /** the latest turn; waits up to waitMs (at most 60 s) for it to end */
  app.get(`${PREFIX}/agents/:id/turn`, { preHandler: guard }, async (req, reply) => {
    const r = hosted(req);
    if (!r) return reply.code(404).send(NOT_FOUND);
    const waitMs = Math.max(0, Math.min(60_000, Number((req.query as { waitMs?: string }).waitMs) || 0));
    return (await turns.wait(r.id, waitMs)) ?? reply.code(404).send({ error: "no turn here (none was sent, or this server restarted)" });
  });

  /** have the model summarize the older part of the conversation */
  app.post(`${PREFIX}/agents/:id/compact`, { preHandler: guard }, async (req, reply) => {
    const r = hosted(req);
    if (!r) return reply.code(404).send(NOT_FOUND);
    if (turns.running(r.id)) return reply.code(409).send({ error: "a turn is running" });
    try {
      await manager.compactAgent(r.id);
      return { ok: true };
    } catch (e) {
      return reply.code(502).send({ error: e instanceof Error ? e.message : String(e) });
    }
  });

  /** end any turn and give back the sandbox; the conversation is kept for the next message */
  app.post(`${PREFIX}/agents/:id/stop`, { preHandler: guard }, async (req, reply) => {
    const r = hosted(req);
    if (!r) return reply.code(404).send(NOT_FOUND);
    try {
      if (turns.running(r.id)) await manager.abortAgent(r.id);
      await manager.releaseAgent(r.id);
      return { agent: view(r) };
    } catch (e) {
      return reply.code(502).send({ error: e instanceof Error ? e.message : String(e) });
    }
  });

  app.delete(`${PREFIX}/agents/:id`, { preHandler: guard }, async (req, reply) => {
    const r = hosted(req);
    if (!r) return reply.code(404).send(NOT_FOUND);
    try {
      if (turns.running(r.id)) await manager.abortAgent(r.id);
      await manager.deleteAgent(r.id, (req.query as { purge?: string }).purge === "true");
      turns.forget(r.id);
      return reply.code(204).send();
    } catch (e) {
      return reply.code(502).send({ error: e instanceof Error ? e.message : String(e) });
    }
  });

  return turns;
}
