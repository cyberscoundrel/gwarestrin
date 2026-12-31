// The explorer's reads (explorer.js) against a real ArcadeDB: test/connections-db.sh test/explorer.db.test.js. The rule: what
// a reader gets, from any of them, never holds a record, a name, a connection or a count from above their position.
// Everything here is invented; positions: org > ops > floor.
import { before, test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";

const t = process.env.GR_TEST_ARCADEDB === "1" ? test : test.skip;
const HIDDEN = /Quillfeather|Severance|8875|Marisol|sold off|Board papers|Bruma|Zinnia/i; // what only the top's records say

let db, X, scope;
const ids = {};
const rid = (r) => String(r?.[0]?.["@rid"] ?? r?.[0]?.rid);
const id = (key) => ids[key].slice(1);
const reader = (user, at) => scope.scopeOf({ user, positions: [at], caps: { read: true } });
const BOB = () => reader("bob", "floor");
const ADMIN = () => reader("admin", "org");
const group = (r, key) => r.groups.find((g) => g.key === key);
const labels = (g) => (g?.items ?? []).map((x) => x.thing.label);

before(async () => {
  if (process.env.GR_TEST_ARCADEDB !== "1") return;
  db = await import("../src/db.js");
  scope = await import("../src/scope.js");
  scope.loadPositionMap();
  for (const sql of ["CREATE VERTEX TYPE Entity IF NOT EXISTS", "CREATE EDGE TYPE PART_OF IF NOT EXISTS", ...Object.entries({ _home: "STRING", _kind: "STRING", _homes: "LIST", _doc_id: "STRING", name: "STRING", text_identity: "STRING", _valid_until: "STRING", _written_by: "STRING", label: "STRING", _keys: "LIST", _norm: "STRING" }).map(([p, ty]) => `CREATE PROPERTY Entity.${p} IF NOT EXISTS ${ty}`)]) await db.adbCommand(sql);
  for (const s of (await import("../src/model/schema.js")).statements()) await db.adbCommand(s);
  X = await import("../src/explorer.js");
  const v = async (key, sql, params) => (ids[key] = rid(await db.adbCommand(`CREATE VERTEX Entity SET ${sql}`, "sql", params)));
  const edge = (type, a, b, set = "", params = {}) => db.adbCommand(`CREATE EDGE ${type} FROM ${ids[a]} TO ${ids[b]}${set ? ` SET ${set}` : ""}`, "sql", params);
  const cls = (key, name, home) => v(key, "name = :n, _kind = 'class', _class_name = :n, _class_key = :k, _home = :h, _origin = :h, _description = 'a kind', _evidence = '[]', _rows_are_nodes = false, _stages = [], _status = 'active', _corrections = '[]', _written_by = 'seed'", { n: name, k: name.toLowerCase(), h: home });
  await cls("machines", "Machine", "floor");
  await cls("mills", "Mill", "floor");
  await cls("severances", "Severance", "org");
  await edge("SUBCLASS_OF", "mills", "machines");
  await edge("SUBCLASS_OF", "severances", "machines");
  const thing = async (key, name, home, klass, linkHome = home) => {
    await v(key, "name = :n, label = :n, _norm = :m, _kind = 'thing', _home = :h, _homes = [:h], _origin = :h, _keys = [], _held_aliases = :held", { n: name, m: name.toLowerCase(), h: home, held: ["org\tBruma"] });
    await edge("INSTANCE_OF", key, klass, "home = :h", { h: linkHome });
  };
  await thing("mill", "Ferrowick mill", "floor", "mills");
  await thing("saw", "Band saw", "floor", "machines");
  await thing("press", "Marlock press", "floor", "machines", "org"); // seen below, but not that it is a machine
  await thing("vendor", "Quillfeather", "org", "machines");
  for (let i = 1; i <= 9; i++) await thing(`tool${i}`, `Tool ${i}`, "floor", "machines");
  const note = async (key, who, home, text, { doc = randomUUID(), title = `${key} note`, docHome = home, index = 0, heading = "" } = {}) => {
    if (index === 0) await v(`${key}Doc`, "name = :n, _kind = 'document', _home = :h, _origin = :h, _doc_id = :d, _doc_status = 'ready', _written_by = :w", { n: title, h: docHome, d: doc, w: who });
    await v(key, "name = :n, _kind = 'section', heading = :g, _home = :h, _origin = :h, _doc_id = :d, _doc_title = :t, _section = :i, text_identity = :x, _text_full = :x, _written_by = :w, _filed_at = :at", { n: `${title} ${index + 1}`, g: heading, h: home, d: doc, t: title, i: index, x: text, w: who, at: `2026-12-0${index + 2}T00:00:00.000Z` });
    return doc;
  };
  await note("top", "admin", "org", "The Ferrowick mill is sold off to Quillfeather for 8875.");
  await note("low", "bob", "floor", "The Ferrowick mill has a new belt.");
  // one document at the top with a part the floor sees: its title and the other part stay above
  const doc = await note("part1", "admin", "org", "Marisol gets no raise.", { title: "Board papers" });
  await note("part2", "admin", "floor", "The dock door sticks.", { doc, title: "Board papers", index: 1 });
  await note("own", "bob", "org", "The Band saw blade is worn."); // bob's own, filed higher: he reads what he wrote
  await edge("ABOUT", "top", "mill", "role = 'about'");
  await edge("ABOUT", "low", "mill", "role = 'about', words = 'the big mill'");
  await edge("ABOUT", "top", "machines", "role = 'about', words = 'Zinnia'");
  const relate = async (a, b, how, home, seen, dependency = "none") => {
    const e = rid(await edge("RELATES_TO", a, b, "how = :how, dependency = :d, home = :h, seen_with = :s", { how, d: dependency, h: home, s: seen ? ids[seen] : null }));
    if (dependency !== "none") await edge("DEPENDS_ON", a, b, "home = :h, relation = :r, seen_with = :s", { h: home, r: e, s: seen ? ids[seen] : null });
    return e;
  };
  await relate("mill", "saw", "feeds", "floor", "low", "a depends on b");
  ids.secret = await relate("saw", "mill", "is sold off with", "floor", "top"); // both ends seen, stated by the top's note
  await relate("vendor", "mill", "buys", "org", "top");
  ids.old = await relate("mill", "press", "was beside", "floor", null);
  await db.adbCommand(`UPDATE ${ids.old} SET replaced_by = 'x'`);
});

t("nothing from above the reader's position is in any answer: no record, name, words or count", async () => {
  const s = BOB();
  const everything = Object.entries(ids).filter(([k]) => k !== "secret" && k !== "old").map(([, x]) => x);
  const answers = [await X.exploreClasses(s)];
  for (const q of ["Quillfeather", "Ferrowick mill", "8875", "Severance", "Machine", "Marisol raise", "Board papers", "Bruma", "sold", "dock door"]) answers.push(await X.exploreSearch({ q }, s));
  // the whole graph's ids sent back as if they were in the picture tells nothing about the hidden ones
  for (const key of ["mill", "saw", "press", "machines", "mills", "low", "part2", "own"]) {
    answers.push(await X.openThing({ id: id(key), on: everything.join(",") }, s));
    answers.push(await X.expandThing({ id: id(key), on: everything.join(",") }, s));
    answers.push(await X.expandThing({ id: id(key) }, s));
  }
  const text = JSON.stringify(answers);
  assert.doesNotMatch(text, HIDDEN);
  for (const key of ["top", "topDoc", "vendor", "severances", "part1", "part1Doc", "secret"]) assert.ok(!text.includes(`"${id(key)}"`), key);
});

t("what the reader may not see answers exactly as what isn't there", async () => {
  for (const key of ["top", "vendor", "severances", "part1", "part1Doc"]) {
    for (const read of [X.openThing, X.expandThing]) await assert.rejects(read({ id: id(key) }, BOB()), (e) => e.status === 404 && e.message === "There is nothing here that you can see.");
    assert.ok((await X.openThing({ id: id(key) }, ADMIN())).thing.label);
  }
  await assert.rejects(X.openThing({ id: "1:99999" }, BOB()), (e) => e.status === 404 && e.message === "There is nothing here that you can see.");
  await assert.rejects(X.openThing({ id: "1:1] WHERE 1=1 --" }, ADMIN()), (e) => e.status === 404);
});

t("counts count only what the reader sees, a membership by its own home too", async () => {
  const count = async (s) => (await X.exploreClasses(s)).classes.find((c) => c.label === "Machine").things;
  assert.equal(await count(BOB()), 10, "the saw and nine tools: not the vendor, nor the press, whose membership is stated above");
  assert.equal(await count(ADMIN()), 12);
  const bob = await X.openThing({ id: id("machines") }, BOB());
  assert.equal(group(bob, "members").total, 10);
  assert.equal(group(bob, "below").total, 1);
  assert.equal(group(bob, "notes"), undefined, "the top's note about the class isn't counted");
  assert.equal(group(await X.openThing({ id: id("press") }, BOB()), "classes"), undefined);
  assert.equal(group(await X.openThing({ id: id("mill") }, BOB()), "notes").total, 1);
  assert.equal(group(await X.openThing({ id: id("mill") }, ADMIN()), "notes").total, 2);
});

t("a thing with its connections: words, a stated dependency once, what was replaced not at all", async () => {
  const r = await X.openThing({ id: id("mill"), on: [id("saw"), id("low")].join(",") }, BOB());
  assert.deepEqual(r.groups.map((g) => [g.key, labels(g)]), [["classes", ["Mill"]], ["things", ["Band saw"]], ["notes", ["low note"]]]);
  assert.deepEqual(group(r, "things").items[0].links.map((l) => [l.words, l.needs]), [["feeds", "from"]]);
  assert.equal(group(r, "notes").items[0].links[0].words, "is about, in its words: the big mill");
  assert.deepEqual(r.links.map((l) => l.kind).sort(), ["about", "relation"]);
  assert.deepEqual(r.thing.also_called, []);
  assert.deepEqual((await X.openThing({ id: id("mill") }, ADMIN())).thing.also_called, ["Bruma"]);
});

t("a note: its text, day and where it sits; its document only when that is seen and holds more than the note", async () => {
  const low = (await X.openThing({ id: id("low") }, BOB())).thing;
  assert.deepEqual([low.title, low.day, low.home, low.text], ["low note", "2026-12-02", "Production floor", "The Ferrowick mill has a new belt."]);
  assert.equal((await X.openThing({ id: id("part2") }, BOB())).thing.title, "Note of 2026-12-03");
  const top = await X.openThing({ id: id("part2") }, ADMIN());
  assert.deepEqual([top.thing.title, labels(group(top, "document"))], ["Board papers", ["Board papers"]]);
  await db.adbCommand(`UPDATE ${ids.low} SET text_identity = :x`, "sql", { x: "low note 1 — @cat: v; @rid: #1:2; _home: floor; heading: " });
  assert.equal(group(await X.openThing({ id: id("mill") }, BOB()), "notes").items[0].thing.line, "The Ferrowick mill has a new belt.", "never the preview the sweep writes");
  const own = (await X.openThing({ id: id("own") }, BOB())).thing;
  assert.equal(own.via, "writer", "the standing rule: a person reads what they wrote");
});

t("expanding adds a few of each kind and says what is left; asked again, the next ones; one group alone; a full picture stops", async () => {
  const on = [id("machines")];
  const first = await X.expandThing({ id: id("machines"), on: on.join(",") }, BOB());
  assert.equal(first.added.length, X.PER_EXPAND + 1);
  assert.deepEqual(first.groups, [{ key: "below", total: 1, left: 0 }, { key: "members", total: 10, left: 4 }]);
  assert.equal(first.links.length, 7, "each new one is joined to what is there");
  on.push(...first.added.map((x) => x.id));
  const second = await X.expandThing({ id: id("machines"), on: on.join(","), group: "members" }, BOB());
  assert.deepEqual([second.added.length, second.groups.find((g) => g.key === "members").left], [4, 0]);
  assert.ok(!second.added.some((x) => on.includes(x.id)));
  const filler = Array.from({ length: X.MAX_ON }, (_, i) => `9:${i}`);
  const full = await X.expandThing({ id: id("machines"), on: filler.join(",") }, BOB());
  assert.deepEqual([full.added.length, full.full], [0, true]);
});

t("search finds things, classes and notes by their words", async () => {
  const kinds = async (q, s) => Object.fromEntries((await X.exploreSearch({ q }, s)).groups.map((g) => [g.kind, g.items.map((x) => x.label)]));
  assert.deepEqual(await kinds("mill", BOB()), { class: ["Mill"], thing: ["Ferrowick mill"], note: ["low note"] });
  assert.deepEqual(await kinds("Board papers", ADMIN()), { note: ["Board papers", "Board papers"], document: ["Board papers"] });
  assert.deepEqual(await kinds("x", BOB()), {});
  assert.deepEqual(await kinds("%' OR '1'='1", BOB()), {});
});
