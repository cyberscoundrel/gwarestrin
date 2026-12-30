// Descent: zero-shot classifier scores for one note against the classes of a tree, starting at the roots.
//
// The classifier is the typed decision model, Jev (`~typesafe/jev-latest` at OpenRouter's decisions endpoint): one
// yes/no question per class, a probability back (jevScorer). That is the scorer of every measured descent and of the
// end-to-end runs.
//
// GLM 5.3 Flash scores the same question in two forms, as a comparison arm on part A only (liveScorer):
//   pyes     a yes/no answer with token log-probabilities asked for; the score is P(yes) at the answer's token. The
//            route returns log-probabilities from some providers only, so the call is tried up to three times; if none
//            comes back the score is 1 or 0 from the word the model said, and that is counted.
//   rating   the same question answered with a whole number 0 to 10.
// GLM's classifier calls ask for low reasoning effort (the route refuses to turn reasoning off).
//
// Four ways down the tree, all over the same scores:
//   prune            score a class; go on to its subclasses only if it passes the threshold
//   lookahead-text   the same, but a class that has subclasses is scored on text that also names them
//   lookahead-child  score a class and its subclasses together; the class stays if it or any subclass passes
//   all              score every class; no tree
// `descend` takes a score function, so the same code runs live (part B) and over a table of stored scores (part A).

export const VARIANTS = ["prune", "lookahead-text", "lookahead-child", "all"];
export const THRESHOLDS = { jev: [0.02, 0.05, 0.1, 0.25, 0.5, 0.75, 0.9], pyes: [0.02, 0.05, 0.1, 0.25, 0.5, 0.75, 0.9], rating: [1, 2, 3, 4, 5, 6, 7, 8, 9] };

// ---- the decision model (the call is eval/perm-probe/lib.mjs askDecision's, copied) ----
export const DECISION_URL = "https://openrouter.ai/api/alpha/decisions";
export const DECISION_MODEL = "~typesafe/jev-latest";
export const JEV_INSTRUCTIONS = (text) => `About the machine shop work note in \`note\`: does the note refer to, or say something about, at least one particular member of the class below, named or clearly meant? A member mentioned in passing counts. The class does not count merely because the note's subject is related to it.\nThe class: ${text}`;
/**
 * Returns score(noteText, classTextString) -> { score, calls, ms, cost, how: "jev", model }. The key is read from the
 * environment the run was started with (the env file is passed by path); nothing here prints or logs it.
 */
export function jevScorer({ log = () => {}, fetch: f = globalThis.fetch, model = DECISION_MODEL } = {}) {
  return async (note, text) => {
    const key = process.env.OPENROUTER_API_KEY;
    if (!key) throw new Error("no OPENROUTER_API_KEY in the environment (the env file is passed by path)");
    const payload = { model, state: { note }, questions: { q: { type: "noul", instructions: JEV_INSTRUCTIONS(text) } } };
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
          log({ kind: "jev", ms, p, cost: j.usage?.cost ?? null });
          return { score: Number(p.toFixed(5)), calls, ms, cost: j.usage?.cost ?? null, how: "jev", model: j.model ?? model, tokens: { in: j.usage?.prompt_tokens ?? 0, out: j.usage?.completion_tokens ?? 0 } };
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
  };
}

/** a tree from a class list: [{ name, parents, description }] */
export function treeOf(classes) {
  const by = new Map(classes.map((c) => [c.name, c]));
  const children = (name) => classes.filter((c) => c.parents.includes(name)).map((c) => c.name);
  return { by, names: classes.map((c) => c.name), roots: classes.filter((c) => !c.parents.length).map((c) => c.name), children };
}
/** the text a class is scored on: its name and description, and for "subs" its direct subclasses too */
export function classText(tree, name, text = "plain") {
  const c = tree.by.get(name);
  const own = c.description ? `${c.name}: ${c.description}` : `${c.name}`;
  const kids = tree.children(name);
  if (text !== "subs" || !kids.length) return own;
  return `${own}\nIts subclasses: ${kids.map((k) => (tree.by.get(k).description ? `${k} (${tree.by.get(k).description})` : k)).join("; ")}`;
}

/**
 * One note down the tree. `score(className, text)` -> number, where text is "plain" or "subs"; it is called at most
 * once per (class, text). Returns { reached: [class names], scores: { "class|text": n }, calls }.
 */
export async function descend({ tree, variant, threshold, score }) {
  const cache = new Map();
  const s = (name, text = "plain") => {
    const k = `${name}|${text}`;
    if (!cache.has(k)) cache.set(k, Promise.resolve(score(name, text)));
    return cache.get(k);
  };
  const reached = new Set();
  const pass = (x) => x >= threshold;
  if (variant === "all") {
    await Promise.all(tree.names.map(async (n) => pass(await s(n)) && reached.add(n)));
  } else if (variant === "prune" || variant === "lookahead-text") {
    const textFor = (n) => (variant === "lookahead-text" && tree.children(n).length ? "subs" : "plain");
    const visit = async (n) => {
      if (!pass(await s(n, textFor(n)))) return;
      reached.add(n);
      await Promise.all(tree.children(n).map(visit));
    };
    await Promise.all(tree.roots.map(visit));
  } else if (variant === "lookahead-child") {
    const visit = async (n) => {
      const kids = tree.children(n);
      const [own, ...theirs] = await Promise.all([s(n), ...kids.map((k) => s(k))]);
      if (!pass(own) && !theirs.some(pass)) return;
      reached.add(n);
      await Promise.all(kids.map(visit));
    };
    await Promise.all(tree.roots.map(visit));
  } else throw new Error(`variant: ${VARIANTS.join(", ")}, not ${variant}`);
  const scores = {};
  for (const [k, v] of cache) scores[k] = await v;
  return { reached: tree.names.filter((n) => reached.has(n)), scores, calls: cache.size };
}

// ---- the live scorer ----
const SYSTEM = (kind) => `You are a zero-shot classifier for a machine shop's knowledge graph. You are shown one short work note and one class. Decide whether the note refers to, or says something about, at least one particular member of that class, named or clearly meant. A member mentioned in passing counts. A class does not count merely because the note's subject is related to it.
${kind === "pyes" ? "Answer with one word: yes or no." : "Answer with one whole number from 0 (certainly not) to 10 (certainly), and nothing else."}`;
const USER = (note, text) => `CLASS\n${text}\n\nNOTE\n${note}`;

/**
 * `kind`: "pyes" or "rating". Returns score(noteText, classTextString) -> { score, calls, tokens: { in, out }, ms, how }
 * where how is "logprob", "word" (no log-probabilities came back in three tries) or "rating". Throws only if the
 * model gives no usable answer in three tries.
 */
export function liveScorer({ url, apiKey, model, kind, log = () => {}, fetch: f = globalThis.fetch }) {
  if (model !== "glm-5.3-flash") throw new Error("glm-5.3-flash only");
  const endpoint = `${String(url).replace(/\/$/, "")}/chat/completions`;
  const call = async (note, text) => {
    const body = { model, max_tokens: 1024, reasoning: { effort: "low" }, messages: [{ role: "system", content: SYSTEM(kind) }, { role: "user", content: USER(note, text) }], ...(kind === "pyes" ? { logprobs: true, top_logprobs: 5 } : {}) };
    let last = null;
    for (let attempt = 0; attempt < 4; attempt++) {
      try {
        const res = await f(endpoint, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` }, body: JSON.stringify(body), signal: AbortSignal.timeout(90_000) });
        if (res.status === 429 || res.status >= 500) {
          last = `HTTP ${res.status}`;
          await new Promise((r) => setTimeout(r, 1500 * 2 ** attempt));
          continue;
        }
        const t = await res.text();
        if (!res.ok) throw new Error(`${res.status} ${t.slice(0, 200)}`);
        return JSON.parse(t);
      } catch (e) {
        last = String(e?.message ?? e).slice(0, 200);
        await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)));
      }
    }
    throw new Error(`classifier call failed: ${last}`);
  };
  return async (note, text) => {
    const t0 = Date.now();
    const tokens = { in: 0, out: 0 };
    let word = null;
    for (let attempt = 1; attempt <= 3; attempt++) {
      const j = await call(note, text);
      tokens.in += j.usage?.prompt_tokens ?? 0;
      tokens.out += j.usage?.completion_tokens ?? 0;
      const c = j.choices?.[0] ?? {};
      const said = String(c.message?.content ?? "").trim();
      if (kind === "rating") {
        const m = /\b(10|[0-9])\b/.exec(said);
        log({ kind, attempt, provider: j.provider ?? null, said: said.slice(0, 40) });
        if (m) return { score: Number(m[1]), calls: attempt, tokens, ms: Date.now() - t0, how: "rating" };
        continue;
      }
      const lp = c.logprobs?.content ?? null;
      if (/^\W*(yes|no)\b/i.test(said)) word = /^\W*yes\b/i.test(said) ? 1 : 0;
      let p = null;
      if (lp) {
        // the answer's token: the last yes or no in the returned tokens (reasoning tokens come first)
        for (let i = lp.length - 1; i >= 0 && p === null; i--) {
          if (!/^\s*(yes|no)\s*$/i.test(lp[i].token)) continue;
          const tops = lp[i].top_logprobs ?? [];
          const mass = (re) => tops.filter((x) => re.test(x.token)).reduce((s, x) => s + Math.exp(x.logprob), 0);
          const y = mass(/^\s*yes\s*$/i);
          const n = mass(/^\s*no\s*$/i);
          if (y + n > 0) p = y / (y + n);
        }
      }
      log({ kind, attempt, provider: j.provider ?? null, said: said.slice(0, 40), logprobs: Boolean(lp), p });
      if (p !== null) return { score: Number(p.toFixed(5)), calls: attempt, tokens, ms: Date.now() - t0, how: "logprob" };
    }
    if (kind === "pyes" && word !== null) return { score: word, calls: 3, tokens, ms: Date.now() - t0, how: "word" };
    throw new Error(`no usable ${kind} answer in three tries`);
  };
}
