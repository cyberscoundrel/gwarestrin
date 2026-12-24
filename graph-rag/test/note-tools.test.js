// The chat agent's way to put a note on the graph (note-tools.js): two tools, what their descriptions must say, and what
// they take. What they do is tested against the database (notes.db.test.js).
import assert from "node:assert/strict";
import { test } from "node:test";
import { z } from "zod";
import { titleOf } from "../src/ingest.js";
import { NOTE_RESULT_TOOL, NOTE_TOOL, registerNoteTools } from "../src/note-tools.js";

const registered = (need = () => {}) => {
  const tools = {};
  registerNoteTools({ tool: (name, description, shape, handler) => (tools[name] = { description, shape, handler }) }, { identity: {}, scope: {}, need });
  return tools;
};

test("two tools: one files a note, one says what came of it", () => {
  const t = registered();
  assert.deepEqual(Object.keys(t), [NOTE_TOOL, NOTE_RESULT_TOOL]);
  const note = z.object(t.file_note.shape);
  assert.ok(note.safeParse({ note: "Press 3 is down." }).success);
  assert.equal(note.safeParse({}).success, false);
  assert.equal(t.file_note.shape.home, undefined, "an agent can't say who sees the note: it is seen from its person's position");
});

test("the description carries the ruling's use: ask the person whether to ask others, then a note in their words; how long it takes", () => {
  const { description } = registered().file_note;
  assert.match(description, /the outside data sources don't hold what you need\. Tell the person so and ask whether to ask\s+others\. If they say yes, file the question as a note: what isn't known, who needs it/);
  assert.match(description, /only for what the person asked you to keep or agreed to/);
  assert.match(description, /two to five minutes/);
  assert.doesNotMatch(description, /class|section|on record|request/i);
});

test("filing needs the write capability, looking at the result a read one", async () => {
  const asked = [];
  const t = registered((cap) => {
    asked.push(cap);
    throw new Error("no");
  });
  await assert.rejects(t.file_note.handler({ note: "abc" }));
  await assert.rejects(t.note_result.handler({ reference: "x" }));
  assert.deepEqual(asked, ["write", "read"]);
});

test("a note's title when none is given: its first sentence, cut at a word", () => {
  assert.equal(titleOf("Press 3 is down. Call Ray."), "Press 3 is down");
  assert.equal(titleOf("v2.5 of the fixture works\nmore"), "v2.5 of the fixture works");
  const long = titleOf(`${"the coolant line on the big saw leaks again ".repeat(5)}`);
  assert.ok(long.length <= 83 && long.endsWith("..."));
});
