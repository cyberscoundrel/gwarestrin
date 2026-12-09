// Round five: the name match behind graph_search_instances and the new-node guard. Code only, no model.
//
// The normalising is names.mjs's, copied here unchanged (fold, stem, toks, compact and the NOISE words), so that the
// graph never imports names.mjs, which holds the synthetic database's rows for the scorer. selftest.mjs checks that the
// two copies agree.
//
//   tokens        lower case; "gauge" read as "gage"; a trailing "'s" dropped; split on anything not a letter or a
//                 digit; a word of five letters or more ending in a single "s" loses it.
//   significant   the tokens that are not NOISE words, and that are two characters or longer or all digits.
//
// One name against one search text (nameMatch), best first:
//   tier 3  the same name: the two compact forms (letters and digits only) are equal;
//   tier 2  the whole name inside the text, or the whole text inside the name, as an unbroken run of tokens (the side
//           that is contained must have a significant token);
//   tier 1  they share a significant token (a word or a number).
// Within a tier: more shared significant tokens first, then the larger share of the name's significant tokens.
// The graph then breaks ties by more sections about the instance, then the most recently linked, then the older id.
//
// The guard's rule (closeMatch), for a new name against an existing name: the same compact form, or every significant
// token of the shorter name (fewer significant tokens) present among the longer name's.
const fold = (s) => String(s ?? "").toLowerCase().replace(/gauge/g, "gage").replace(/'s\b/g, "");
const stem = (w) => (w.length > 4 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w);
export const toks = (s) => fold(s).split(/[^a-z0-9]+/).filter(Boolean).map(stem);
export const compact = (s) => fold(s).replace(/[^a-z0-9]+/g, "");
export const NOISE = new Set("the a an our their old new job jobs po order sales purchase work center machine customer vendor employee part parts material guy for of on at in".split(" "));
export const significant = (ts) => [...new Set(ts.filter((w) => !NOISE.has(w) && (w.length >= 2 || /^\d+$/.test(w))))];
const containsRun = (hay, needle) => needle.length > 0 && hay.length >= needle.length && hay.some((_, i) => needle.every((w, j) => hay[i + j] === w));

/** how one name matches a search text: { tier, shared, cover } or null */
export function nameMatch(text, name) {
  const T = toks(text);
  const N = toks(name);
  const sT = significant(T);
  const sN = significant(N);
  const shared = sN.filter((w) => sT.includes(w)).length;
  const cover = sN.length ? shared / sN.length : 0;
  if (compact(text) && compact(text) === compact(name)) return { tier: 3, shared, cover };
  if ((sN.length && containsRun(T, N)) || (sT.length && containsRun(N, T))) return { tier: 2, shared, cover };
  if (shared) return { tier: 1, shared, cover };
  return null;
}
/** the best match among a node's names */
export function bestMatch(text, names) {
  let best = null;
  for (const n of names) {
    const m = nameMatch(text, n);
    if (m && (!best || compareMatch(m, best) < 0)) best = { ...m, name: n };
  }
  return best;
}
/** negative when a ranks before b */
export const compareMatch = (a, b) => b.tier - a.tier || b.shared - a.shared || b.cover - a.cover;

/** the guard's rule: why a new name is close to an existing one, or null */
export function closeMatch(a, b) {
  if (compact(a) && compact(a) === compact(b)) return "the same name";
  const A = significant(toks(a));
  const B = significant(toks(b));
  if (!A.length || !B.length) return null;
  const [short, long] = A.length <= B.length ? [A, B] : [B, A];
  return short.every((w) => long.includes(w)) ? "every word and number of the shorter name in the longer" : null;
}
