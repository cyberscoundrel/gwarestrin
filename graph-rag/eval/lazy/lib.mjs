// Shared by the three lazy probes: the frozen node texts, a small pool, and the stack's addresses from the environment.
import { appendFileSync, readFileSync } from "node:fs";

export const HERE = new URL("./", import.meta.url);
export const ONLY_MODEL = "glm-5.3-flash";
export const env = () => {
  const model = process.env.LAZY_MODEL ?? "";
  if (model !== ONLY_MODEL) throw new Error(`refusing to start: the probes run on ${ONLY_MODEL} only, not "${model}"`);
  return { litellm: process.env.LAZY_LITELLM_URL, key: process.env.LAZY_LITELLM_KEY, model, embedModel: process.env.LAZY_EMBED_MODEL, dab: process.env.LAZY_DAB_URL };
};

/** a node file's nodes: [{ name, text, holds }] (text is the whole node, "=== Name ===" line included) */
export function parseNodes(file) {
  const raw = readFileSync(new URL(file, HERE), "utf8");
  return raw
    .split(/\n(?==== )/)
    .map((t) => t.trim())
    .filter(Boolean)
    .map((text) => {
      const name = /^=== (.+?) ===/.exec(text)?.[1];
      if (!name) throw new Error(`a node without a heading in ${file}`);
      return { name, text, holds: /^Holds: (.*)$/m.exec(text)?.[1] ?? "" };
    });
}

export async function pool(items, n, fn) {
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.max(1, n) }, async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await fn(items[i], i);
      }
    }),
  );
  return out;
}

const SECRETS = Object.entries(process.env).filter(([k, v]) => /KEY|TOKEN|SECRET|PASSWORD/i.test(k) && String(v ?? "").length >= 12).map(([, v]) => String(v));
export const scrub = (line) => SECRETS.reduce((s, k) => s.split(k).join("[key removed]"), line);
export const jsonl = (file) => (event) => appendFileSync(file, `${scrub(JSON.stringify({ at: new Date().toISOString(), ...event }))}\n`);
export const args = () => Object.fromEntries(process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith("--") ? [...acc, [a.slice(2), all[i + 1] && !all[i + 1].startsWith("--") ? all[i + 1] : true]] : acc), []));
// GLM 5.3 Flash's list price on OpenRouter, dollars per million tokens in and out (REPORT-pipeline.md)
export const PRICE = { in: 0.0399, out: 0.0784 };
export const dollars = (tin, tout) => (tin * PRICE.in + tout * PRICE.out) / 1e6;
