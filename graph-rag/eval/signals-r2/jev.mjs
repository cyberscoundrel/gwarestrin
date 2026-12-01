// The decision model (Jev, `~typesafe/jev-latest` at OpenRouter's decisions endpoint) as the probe's one scorer:
// the classes of the descent (descent.mjs jevScorer) and, here, a new node against each oracle.
// The call is eval/perm-probe/lib.mjs askDecision's, copied. The key is read from the environment the run was started
// with (the env file is passed by path); nothing here prints or logs it.
export const DECISION_URL = "https://openrouter.ai/api/alpha/decisions";
export const DECISION_MODEL = "~typesafe/jev-latest";

/** one yes/no question about a state object: { p, ms, cost, calls, model } */
export async function askJev({ state, instructions, model = DECISION_MODEL, fetch: f = globalThis.fetch }) {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) throw new Error("no OPENROUTER_API_KEY in the environment (the env file is passed by path)");
  const payload = { model, state, questions: { q: { type: "noul", instructions } } };
  let last = null;
  let calls = 0;
  for (let i = 0; i < 6; i++) {
    const t0 = Date.now();
    calls++;
    try {
      const res = await f(DECISION_URL, { method: "POST", headers: { authorization: `Bearer ${key}`, "content-type": "application/json" }, body: JSON.stringify(payload), signal: AbortSignal.timeout(30_000) });
      const body = (await res.text()).replace(/"user_id":"[^"]*"/g, '"user_id":"(removed)"');
      const ms = Date.now() - t0;
      if (res.ok) {
        const j = JSON.parse(body);
        if (j.error) throw new Error(`error in body: ${JSON.stringify(j.error).slice(0, 200)}`);
        const p = Number(j.answers?.q?.noul);
        if (!Number.isFinite(p)) throw Object.assign(new Error(`no probability in the answer: ${JSON.stringify(j.answers ?? {}).slice(0, 120)}`), { fatal: true });
        return { p: Number(p.toFixed(5)), ms, cost: j.usage?.cost ?? null, calls, model: j.model ?? model };
      }
      const err = new Error(`HTTP ${res.status}: ${body.slice(0, 300)}`);
      if (res.status !== 429 && res.status < 500 && res.status !== 408) throw Object.assign(err, { fatal: true });
      last = err;
    } catch (e) {
      if (e.fatal) throw e;
      last = e;
    }
    await new Promise((r) => setTimeout(r, Math.min(20_000, 1000 * 2 ** i) + Math.random() * 300));
  }
  throw new Error(`the decision model gave no answer: ${String(last?.message ?? last).slice(0, 200)}`);
}

// ---- a new node against an oracle ----
export const ORACLE_TEXTS = ["plain", "context"];
export const ORACLE_THRESHOLDS = [0.02, 0.05, 0.1, 0.25, 0.5, 0.75, 0.9];
/**
 * The question, in two texts (part A tries both):
 *   plain    the oracle's description and the entity names of its metadata tree
 *   context  the same, plus the node's class and the names of instances already related to that oracle
 * `oracle`: an oracle node (model/oracles.json). `related`: names of instances already related to it (at most 12 used).
 */
export function oracleQuestion({ oracle, text, classes = [], related = [] }) {
  const entities = Object.keys(oracle.conventions.read.entities).join(", ");
  const base = `About the instance named in \`node\`, which the machine shop work note in \`note\` mentions: is this instance likely to be represented by a record in the data source described below? Answer for this one instance, not for the note as a whole.\nThe data source "${oracle.oracle}": ${oracle.description} Its tables: ${entities}.`;
  if (text === "plain") return base;
  if (text !== "context") throw new Error(`text: ${ORACLE_TEXTS.join(", ")}, not ${text}`);
  return `${base}\nThe instance's class in the shop's knowledge graph: ${classes.join(", ") || "(none)"}.\nInstances already known to be represented in this data source: ${related.length ? related.slice(0, 12).map((n) => JSON.stringify(n)).join(", ") : "(none yet)"}.`;
}
/** one node against one oracle: { score, ms, cost } */
export async function scoreOracle({ node, note, oracle, text, classes, related }) {
  const r = await askJev({ state: { node, note }, instructions: oracleQuestion({ oracle, text, classes, related }) });
  return { score: r.p, ms: r.ms, cost: r.cost ?? 0, calls: r.calls };
}
