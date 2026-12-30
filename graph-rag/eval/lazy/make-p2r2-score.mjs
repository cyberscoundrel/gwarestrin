// Probe 2, round two is scored by round one's scorer. This writes p2r2-score.mjs and p2r2-audit.mjs as copies of
// p2-score.mjs and p2-audit.mjs with only the file names changed, so that round one's scorer, summary and runs stay
// untouched and the two can be compared line for line (diff p2-score.mjs p2r2-score.mjs).
//   node graph-rag/eval/lazy/make-p2r2-score.mjs
// What changes: the run directories (runs/p2r2-...), the summary's name and title, the run labels, and the hand
// rulings: round one's p2-adjudication.json still decides every name it holds, and p2r2-adjudication.json adds the
// names that are new in round two.
import { readFileSync, writeFileSync } from "node:fs";

const HERE = new URL("./", import.meta.url);
let s = readFileSync(new URL("p2-score.mjs", HERE), "utf8");
const swap = (from, to, all = false) => {
  if (!s.includes(from)) throw new Error(`not found: ${from}`);
  s = all ? s.split(from).join(to) : s.replace(from, to);
};
swap('const ADJ = existsSync(new URL("p2-adjudication.json", HERE)) ? read("p2-adjudication.json").names : {};', 'const ADJ = { ...(existsSync(new URL("p2r2-adjudication.json", HERE)) ? read("p2r2-adjudication.json").names : {}), ...read("p2-adjudication.json").names };');
swap("runs/p2-all68-", "runs/p2r2-all68-", true);
swap("runs/p2-first22-", "runs/p2r2-first22-", true);
swap("runs/p2-summary", "runs/p2r2-summary", true);
swap("# Probe 2: scores", "# Probe 2, round two: scores");
swap("lazy run ", "round two, run ", true);
swap("// Probe 2's scores,", "// Probe 2, round two (made by make-p2r2-score.mjs from p2-score.mjs; edit that, not this). Probe 2's scores,");
writeFileSync(new URL("p2r2-score.mjs", HERE), s);
let a = readFileSync(new URL("p2-audit.mjs", HERE), "utf8");
if (!a.includes("./p2-score.mjs")) throw new Error("the audit does not import the scorer");
writeFileSync(new URL("p2r2-audit.mjs", HERE), a.replace("./p2-score.mjs", "./p2r2-score.mjs").replace("runs/p2-all68-1", "runs/p2r2-all68-1"));
console.log("p2r2-score.mjs and p2r2-audit.mjs written");
