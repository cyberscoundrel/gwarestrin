// Shared by the signals probe's scripts: the stack's addresses, the records, a pool, a log.
import { appendFileSync, readFileSync } from "node:fs";

export const HERE = new URL("./", import.meta.url);
export const ONLY_MODEL = "glm-5.3-flash";
export const env = () => {
  const model = process.env.ORACLE_MODEL ?? "";
  if (model !== ONLY_MODEL) throw new Error(`refusing to start: the probe runs on ${ONLY_MODEL} only, not "${model}"`);
  return { litellm: process.env.ORACLE_LITELLM_URL, key: process.env.ORACLE_LITELLM_KEY, model, dab: process.env.ORACLE_DAB_URL };
};
export const readJson = (f) => JSON.parse(readFileSync(new URL(f, HERE), "utf8"));

// the 22 records of pipeline runs P-1 and P-2: the 6 marker records and 16 notes (as in eval/lazy)
export const FIRST22 = ["marker-1", "marker-2", "marker-3", "marker-4", "marker-5", "marker-6", "ux-note 13", "ux-m01", "ux-t06", "ux-v02", "ux-w11", "ux-w14", "ux-z01", "ux-aa03", "ux-ab02", "ux-ab05", "ux-ag03", "ux-aj02", "ux-ak03", "ux-al04", "ux-as08", "ux-au04"];
/** the 68 records of eval/lazy/p2-records.json (the pipeline probe's), in order */
export const records = () => JSON.parse(readFileSync(new URL("../lazy/p2-records.json", HERE), "utf8")).records;
/** a record's text as the models see it: the title and the note's own words. Never the writer. */
export const noteText = (rec) => `Title: ${JSON.stringify(rec.document.title)}\n${rec.document.sections.map((s, i) => `${rec.document.sections.length > 1 ? `[section ${i + 1}] ` : ""}"""${s.text}"""`).join("\n")}`;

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
