// Round six: the source as this round's database copies hold it: the 85 standard rows of test-sql/data.mjs, then the
// invented rows of extra/extra-rows.json. The scorer's name labels (names.mjs) and the graph's seeding read it.
import { readFileSync } from "node:fs";
import { TABLES as STANDARD, keyColumn } from "../../../test-sql/data.mjs";

const extra = JSON.parse(readFileSync(new URL("./extra/extra-rows.json", import.meta.url), "utf8")).rows;
export const TABLES = Object.fromEntries(Object.entries(STANDARD).map(([t, v]) => [t, { ...v, rows: [...v.rows, ...(extra[t] ?? [])] }]));
export const EXTRA = extra;
export { keyColumn };
