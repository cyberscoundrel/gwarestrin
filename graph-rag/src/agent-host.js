/**
 * The agent host: the organization's admin workspace runs graph-rag's agents for it (packages/server
 * http/agent-host.ts). It is a generic service: it takes a name, a profile, the whole standing instructions and the
 * agent's MCP servers with their credentials, and answers how each turn ended. What the work is stays here.
 */
import { readFileSync } from "node:fs";

/** the longest wait one poll asks for (the host's own limit is 60 s) */
const POLL_MS = 30_000;
/** how long the host may be unreachable while a turn runs before the turn counts as lost */
const UNREACHABLE_MS = 5 * 60_000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * `token`: a function, read at each call (a rotated token file needs no restart); null = not configured.
 * Every method throws an Error with `status` when the host refuses, and one without when it can't be reached.
 */
export function createAgentHost({ url, token, fetchImpl = fetch, retryMs = 5_000, unreachableMs = UNREACHABLE_MS }) {
  const base = `${String(url ?? "").replace(/\/+$/, "")}/api/agent-host`;
  async function call(path, { method = "GET", body, timeoutMs = 30_000 } = {}) {
    const secret = token();
    if (!url || !secret) throw new Error("no agent host is configured");
    const r = await fetchImpl(`${base}${path}`, {
      method,
      headers: { authorization: `Bearer ${secret}`, ...(body !== undefined ? { "content-type": "application/json" } : {}) },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
      signal: AbortSignal.timeout(timeoutMs),
    });
    const text = await r.text();
    let json = null;
    try {
      json = text ? JSON.parse(text) : null;
    } catch {
      /* not JSON: an error page */
    }
    if (!r.ok) throw Object.assign(new Error(`the agent host answered ${r.status}: ${String(json?.error ?? text).slice(0, 200)}`), { status: r.status });
    return json;
  }
  const agent = (id) => `/agents/${encodeURIComponent(id)}`;
  const host = {
    configured: () => !!url && !!token(),
    /** { maxAgents, running, profiles: [{ id, name, model }] } */
    state: () => call(""),
    list: async () => (await call("/agents")).agents ?? [],
    get: async (id) => {
      try {
        return (await call(agent(id))).agent;
      } catch (e) {
        if (e.status === 404) return null;
        throw e;
      }
    },
    create: async (input) => (await call("/agents", { method: "POST", body: input })).agent,
    setup: (id, spec) => call(`${agent(id)}/setup`, { method: "PUT", body: spec }),
    compact: (id) => call(`${agent(id)}/compact`, { method: "POST", timeoutMs: 10 * 60_000 }),
    stop: (id) => call(`${agent(id)}/stop`, { method: "POST", timeoutMs: 120_000 }),
    remove: (id) => call(`${agent(id)}?purge=true`, { method: "DELETE", timeoutMs: 120_000 }),
    /**
     * One turn, start to end: { text, reason, detail, call? }. `reason` is the host's (done, model_unavailable, ...),
     * or "lost": the host restarted, or stayed unreachable, while the turn ran (the conversation is kept there).
     */
    async turn(id, message, { timeoutMs, repeatLimit }) {
      const sent = await call(`${agent(id)}/messages`, { method: "POST", body: { message, timeoutMs, ...(repeatLimit ? { repeatLimit } : {}) } });
      let down = 0;
      for (;;) {
        try {
          const t = await call(`${agent(id)}/turn?waitMs=${POLL_MS}`, { timeoutMs: POLL_MS + 15_000 });
          down = 0;
          if (t.turn !== sent.turn) return { text: "", reason: "lost", detail: "another turn took this one's place" };
          if (t.state === "ended") return { text: t.text ?? "", reason: t.reason ?? "error", detail: t.detail ?? null, ...(t.call ? { call: t.call } : {}) };
        } catch (e) {
          if (e.status === 404) return { text: "", reason: "lost", detail: "the agent host restarted during the turn" };
          if (e.status && e.status < 500) throw e;
          down ||= Date.now();
          if (Date.now() - down > unreachableMs) return { text: "", reason: "lost", detail: `the agent host can't be reached (${String(e.message).slice(0, 120)})` };
          await sleep(retryMs);
        }
      }
    },
  };
  return host;
}

/** the service token: from its file (written by the provisioner) or the environment; null = none */
export function hostToken({ file, value }) {
  let t = value ?? "";
  if (!t && file) {
    try {
      t = readFileSync(file, "utf8");
    } catch {
      return null;
    }
  }
  t = t.trim();
  return t.length >= 32 ? t : null;
}
