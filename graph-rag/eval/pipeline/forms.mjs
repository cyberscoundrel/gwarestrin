// Steps 4 and 5 of the write pipeline, the code side.
//   step 4  the form a model fills for a source write, generated from the table's shape, and the check of what it
//           filled in: every value quoted from the note; a date is the note's or the record's own day; a column that
//           holds another table's keys takes only a key of that table; a yes/no or fixed-choice column takes one of
//           the values it allows.
//   step 5  validation of the agreed write before it is stored: the row is named in the note or is the only match,
//           every value written appears in the note, and (at the write, proposals.mjs) the row is unchanged since read.
// Every test of "named", "appears" and "allowed" is model/write-conditions.js's; nothing here decides them again.
import { addConditions, columnKind, sameCell, valueAppears, writeConditions } from "../../src/model/write-conditions.js";

const dayOf = (recordedAt) => /^(\d{4}-\d{2}-\d{2})/.exec(String(recordedAt ?? ""))?.[1] ?? null;
const empty = (v) => v === null || v === undefined || (typeof v === "string" && !v.trim());

/** the shape write-conditions takes: the declared one, with the columns code infers hold another table's keys added */
export function shapeOf(info, declared = null) {
  const columns = { ...(declared?.columns ?? {}) };
  for (const c of info.columns) if (c.kind === "reference" && !columns[c.name]) columns[c.name] = { references: c.references };
  return { ...(declared ?? {}), columns };
}

/** the rows of the tables a shape's reference columns name: { table: { rows, primaryKey } } */
export function referencesFor(shape, tables) {
  const out = {};
  for (const d of Object.values(shape?.columns ?? {})) if (d?.references && tables[d.references]) out[d.references] = { rows: tables[d.references].rows, primaryKey: tables[d.references].pk };
  return out;
}

/**
 * The form for one source write. `info`: candidates.mjs tableInfo; `row`: the row to change, or null for a new row;
 * `offered`: { table: [key value] }, the keys of other tables found for this piece (what a reference column may take).
 * Returns { table, action, key, columns: [{ name, kind, values?, options?, required?, current? }] }.
 */
export function sourceForm({ info, row = null, offered = {}, recordedAt = null }) {
  const action = row ? "update" : "add";
  const columns = info.columns
    .filter((c) => c.kind !== "key")
    .map((c) => ({
      name: c.name,
      kind: c.kind,
      ...(c.kind === "choice" ? { values: c.values } : {}),
      ...(c.kind === "reference" ? { references: c.references, options: offered[c.references] ?? [] } : {}),
      ...(action === "add" && c.required ? { required: true } : {}),
      ...(c.kind === "date" && action === "add" && c.required ? { default: dayOf(recordedAt) } : {}),
      ...(row ? { current: row[c.name] ?? null } : {}),
    }));
  return { table: info.table, action, key: row ? row[info.pk] : null, pk: info.pk, columns };
}

/** a form's column as one line of a prompt */
export function columnLine(c) {
  const takes =
    c.kind === "choice"
      ? `one of: ${c.values.map((v) => JSON.stringify(v)).join(", ")}`
      : c.kind === "yesno"
        ? "true or false"
        : c.kind === "reference"
          ? `a key of ${c.references.replace(/^dbo_/, "")}${c.options?.length ? `, one of: ${c.options.map((v) => JSON.stringify(v)).join(", ")}` : " (none was found for this piece: leave null)"}`
          : c.kind === "number"
            ? "a number that is written in the note"
            : c.kind === "date"
              ? `a date as YYYY-MM-DD: a day the note gives${c.default ? `, else the record's own day ${c.default}` : ", or the record's own day"}`
              : "the note's exact words (a continuous run copied from the note, nothing reworded)";
  const now = "current" in c ? `; now ${JSON.stringify(c.current)}` : "";
  return `- ${c.name}${c.required ? " (needed)" : ""}: ${takes}${now}`;
}

/** the JSON schema of a form's answer: { fields: { column: value | null } } */
export function formSchema(form) {
  const props = {};
  for (const c of form.columns) {
    props[c.name] =
      c.kind === "choice"
        ? { enum: [...c.values, null] }
        : c.kind === "yesno"
          ? { type: ["boolean", "null"] }
          : c.kind === "reference"
            ? { enum: [...(c.options ?? []), null] }
            : c.kind === "number"
              ? { type: ["number", "null"] }
              : { type: ["string", "null"] };
  }
  return { type: "object", properties: { fields: { type: "object", properties: props, additionalProperties: false } }, required: ["fields"], additionalProperties: false };
}

/**
 * What a model filled in, checked against the form (step 4). Returns {
 *   fields: { column: value as the column takes it },   the values that hold
 *   errors: [{ column, value, why, kind }],             kind: column (no such column), value (not allowed or not in the note), required
 *   defaulted: [column], dropped: [column] }            dates code set to the record's day; values the row already holds
 */
export function checkAnswer(answer, form, { text, recordedAt, shape, references = {}, row = null }) {
  const given = answer && typeof answer === "object" && answer.fields && typeof answer.fields === "object" ? answer.fields : {};
  const byName = new Map(form.columns.map((c) => [c.name, c]));
  const fields = {};
  const errors = [];
  const defaulted = [];
  const dropped = [];
  for (const [column, value] of Object.entries(given)) {
    if (empty(value)) continue;
    if (column === form.pk) {
      dropped.push(column); // the key is the source's
      continue;
    }
    const c = byName.get(column);
    if (!c) {
      errors.push({ column, value, kind: "column", why: `${form.table.replace(/^dbo_/, "")} has no column ${column}` });
      continue;
    }
    if (row && column in row && sameCell(row[column], value)) {
      dropped.push(column);
      continue;
    }
    let v = value;
    if (c.kind === "date") {
      v = String(v).trim().slice(0, 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || Number.isNaN(Date.parse(`${v}T00:00:00Z`))) {
        errors.push({ column, value, kind: "value", why: `${column} takes a date as YYYY-MM-DD, not "${String(value).slice(0, 40)}"` });
        continue;
      }
      // a day and month the note gives without a year is the one nearest the record's day
      const rec = dayOf(recordedAt);
      if (rec && !String(text).includes(v.slice(0, 4)) && Math.abs(Date.parse(`${v}T00:00:00Z`) - Date.parse(`${rec}T00:00:00Z`)) > 183 * 86_400_000) {
        errors.push({ column, value, kind: "value", why: `${column} would be ${v}, a year the note doesn't give and not the one nearest the record's day ${rec}` });
        continue;
      }
    }
    if (c.kind === "number" && !(typeof v === "number" || /^-?\d[\d,]*(\.\d+)?$/.test(String(v).trim()))) {
      errors.push({ column, value, kind: "value", why: `${column} takes a number, not "${String(value).slice(0, 40)}"` });
      continue;
    }
    if (c.kind === "reference" && !(c.options ?? []).some((o) => sameCell(o, v))) {
      errors.push({ column, value, kind: "value", why: `${column} takes a key of ${c.references.replace(/^dbo_/, "")} found for this piece${c.options?.length ? ` (${c.options.join(", ")})` : " (there is none)"}, not "${String(value).slice(0, 40)}"` });
      continue;
    }
    const r = valueAppears(v, text, { column, kind: columnKind(column, { shape, current: row, references }), recordedAt });
    if (r.ok) fields[column] = r.write;
    else errors.push({ column, value, kind: "value", why: r.why });
  }
  if (form.action === "add") {
    for (const c of form.columns) {
      if (!c.required || c.name in fields || errors.some((e) => e.column === c.name)) continue;
      if (c.kind === "date" && c.default) {
        fields[c.name] = c.default;
        defaulted.push(c.name);
      } else errors.push({ column: c.name, value: null, kind: "required", why: `a new ${form.table.replace(/^dbo_/, "")} row needs ${c.name}` });
    }
  }
  return { fields, errors, defaulted, dropped };
}

/**
 * Step 5 for a change to an existing row: R16's conditions 2 and 3 (write-conditions.js), field by field.
 * Returns { ok, unchanged, failed, why, passing, failing, row: { how } }.
 */
export function validateUpdate({ text, table, row, fields, tables, shape, recordedAt }) {
  const tb = tables[table];
  return writeConditions({ text, key: `x:${table}:${row[tb.pk]}`, fields, rows: tb.rows, primaryKey: tb.pk, current: row, shape, recordedAt, references: referencesFor(shape, tables) });
}

/** Step 5 for a new row: R19's conditions (write-conditions.js addConditions). */
export function validateAdd({ text, table, data, tables, shape, recordedAt }) {
  const tb = tables[table];
  return addConditions({ text, table: table.replace(/^dbo_/, ""), data, rows: tb.rows, primaryKey: tb.pk, shape, recordedAt, references: referencesFor(shape, tables) });
}
