// A stored note's pure parts (documents.js): the spans the ingest keeps read back as the same sections; and the note's
// marker in the contract's shape (model/record.js).
import assert from "node:assert/strict";
import { test } from "node:test";
import { chunk, normalizeDocument, recordId, sectionChunks } from "../src/documents.js";

test("a long note is cut at its headings, and the stored spans read back as the same sections", () => {
  const para = "Grease the spindle every 500 hours and write the hours on the tag. ".repeat(30);
  const text = `# Mill 1\n\n${para}\n\n# Mill 2\n\n${para}`;
  const chunks = chunk(text);
  assert.ok(chunks.length >= 2);
  const back = sectionChunks(text, chunks.map((c) => ({ index: c.index, heading: c.heading ?? "", start: c.start, end: c.end })));
  assert.deepEqual(back.map((s) => s.text), chunks.map((c) => text.slice(c.start, c.end)));
  assert.match(back[0].embedText, /^Mill 1\n/, "the heading leads the embedding");
  assert.match(back.at(-1).embedText, /…/, "then the tail of the one before");
});

test("a short note is one section, whole", () => {
  const [only, ...rest] = chunk("Press 3 is down. Call Ray.");
  assert.equal(rest.length, 0);
  assert.equal(only.text.trim(), "Press 3 is down. Call Ray.");
});

test("the note's marker: who, from which position, why; a section is text", () => {
  const doc = { title: "Note", recorded_by: "bob", position: "floor", reason: "bob asked to keep it", recorded_at: "2026-11-08T09:00:00.000Z", sections: [{ text: "Press 3 is down." }] };
  assert.equal(normalizeDocument(doc).on_record, true);
  assert.throws(() => normalizeDocument({ ...doc, reason: "" }), /reason/);
  assert.throws(() => normalizeDocument({ ...doc, sections: [{ text: "x", claims: [] }] }), /claims/);
});

test("a document's id (the eval's): the same re-send is the same record, a different document or person isn't", () => {
  const doc = { title: "T", recorded_at: "2026-11-09T10:00:00Z", sections: [{ text: "x", heading: "h" }] };
  const same = { sections: [{ heading: "h", text: "x" }], title: "T", recorded_at: "2099-01-01T00:00:00Z" };
  const at = { person: "bob", home: "floor", title: "T" };
  assert.equal(recordId(doc, at), recordId(same, at));
  assert.notEqual(recordId(doc, at), recordId(doc, { ...at, person: "alice" }));
});
