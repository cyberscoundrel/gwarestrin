// December, who sees what by class (docs/build/december-class-homes.md; the coordinator's call, not a ruling): a class's
// home in the outline's words, never lower than a parent; explored notes through the check, Everyone included; the
// discovery agent alone may give a home. Nothing here is set on a table.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

// the position map is read when scope.js is first imported: set it before any import that reaches it
const MAP_PATH = fileURLToPath(new URL("./fixtures/positions.json", import.meta.url));
process.env.POSITION_MAP_PATH = MAP_PATH;
const { assertHomeUnderParents, homeChoices, homeNamed } = await import("../src/model/classes.js");
const { EVERYONE, parsePositionMap } = await import("../src/positions.js");
const { categoryKeys, checkRequest, checkVerdict, oneUp, placeChecked } = await import("../src/check.js");
const { DEFAULT_TOPICS } = await import("../src/grading.js");
const scope = await import("../src/scope.js");
scope.loadPositionMap();
const { registerClassTools } = await import("../src/routes-classes.js");
const { treeBrief } = await import("../src/discovery.js");
const { exploredNotesChecked } = await import("../src/exploration.js");

// org (Top of the organization) > ops (Operations) > floor (Production floor)
const map = parsePositionMap(JSON.parse(readFileSync(MAP_PATH, "utf8")));

test("a home in words: Everyone, a position's name (any case) or id, the root's shown name; anything else names the choices", () => {
  assert.equal(homeNamed(map, "Everyone"), EVERYONE);
  assert.equal(homeNamed(map, "everyone"), EVERYONE);
  assert.equal(homeNamed(map, "operations"), "ops");
  assert.equal(homeNamed(map, "ops"), "ops");
  assert.equal(homeNamed(map, "Top of the organization"), "org");
  assert.equal(homeNamed(map, "Top of the organization (admins only)"), "org");
  assert.throws(() => homeNamed(map, "supervisors and above"), /no position called supervisors and above: give one of Everyone .*Operations/);
  assert.throws(() => homeNamed(map, "  "), /needs a home/);
  const words = homeChoices(map);
  assert.match(words, /^Everyone/);
  assert.match(words, /Top of the organization \(top of the organization \(admins only\): only its admins\)/);
  assert.match(words, /Production floor \(under Operations/);
});

test("a class may sit higher than its parents, never lower or beside: refused, naming the parent (builder's default)", () => {
  const parents = [{ name: "Person", home: "ops" }];
  assert.equal(assertHomeUnderParents(map, "ops", parents), "ops");
  assert.equal(assertHomeUnderParents(map, "org", parents), "org");
  assert.throws(() => assertHomeUnderParents(map, "floor", parents), /can't see its parent Person \(Operations\)/);
  assert.throws(() => assertHomeUnderParents(map, EVERYONE, parents), /Everyone would show this class/);
  assert.equal(assertHomeUnderParents(map, EVERYONE, [{ name: "agent", home: EVERYONE }]), EVERYONE);
  assert.equal(assertHomeUnderParents(map, "floor", [{ name: "agent", home: EVERYONE }]), "floor");
});

const choice = (c, p, keys) => ({ choice: c, probabilities: Object.fromEntries(keys.map((k) => [k, k === c ? p : (1 - p) / (keys.length - 1)])) });
const verdictAt = (origin, category, visibleFrom) => {
  const req = checkRequest(map, origin, { name: "s", facets: { identity: "text" } }, DEFAULT_TOPICS);
  const answers = {
    category: choice(category[0], category[1], categoryKeys(DEFAULT_TOPICS)),
    ...(visibleFrom ? { visible_from: choice(visibleFrom[0], visibleFrom[1], [...req.byLabel.keys()]) } : {}),
  };
  return { req, v: checkVerdict(answers, { map, origin, byLabel: req.byLabel, byCategory: req.byCategory, threshold: 0.6 }) };
};

test("the check from Everyone (an explored note of a class at Everyone): Everyone first, then every position; it may only restrict", () => {
  const { req } = verdictAt(EVERYONE, ["none", 0.9]);
  assert.equal(req.byLabel.get("P1"), EVERYONE);
  assert.deepEqual(new Set([...req.byLabel.values()]), new Set([EVERYONE, "org", "ops", "floor"]));
  assert.match(req.state.positions, /^P1: Everyone \(everyone in the organization, whatever their position\) \(where it is written now\)/);
  // a sure "none" stays at Everyone
  assert.equal(verdictAt(EVERYONE, ["none", 0.9]).v.home, EVERYONE);
  // a sure category with a sure position: that position
  const pay = `c${DEFAULT_TOPICS.findIndex((t) => /pay/i.test(t)) + 1}`;
  const ops = [...verdictAt(EVERYONE, ["none", 0.9]).req.byLabel].find(([, id]) => id === "ops")[0];
  assert.equal(verdictAt(EVERYONE, [pay, 0.9], [ops, 0.9]).v.home, "ops");
  // unsure: one level higher than Everyone is the root (builder's default: no one position is above Everyone on every branch)
  assert.equal(oneUp(map, EVERYONE), "org");
  const unsure = verdictAt(EVERYONE, [pay, 0.4]).v;
  assert.equal(unsure.home, "org");
  assert.equal(unsure.sure, false);
  const placed = placeChecked(map, { origin: EVERYONE, verdict: unsure });
  assert.equal(placed.home, "org");
  assert.deepEqual(placed.review?.to, EVERYONE, "flagged for a person, who may bring it back");
  // no answer: admin-only until checked, as anywhere
  assert.equal(placeChecked(map, { origin: EVERYONE, verdict: undefined }).home, "org");
  // positions keep their old one-level-up
  assert.equal(oneUp(map, "floor"), "ops");
  assert.equal(oneUp(map, "org"), "org");
});

function tools(identity) {
  const got = new Map();
  registerClassTools({ tool: (name, desc, schema) => void got.set(name, { desc, schema }) }, { identity, scope: { homes: null }, need: () => {} });
  return got;
}

test("only the discovery agent may give a class a home, and its tools name the positions; the filing orchestrator and the analyst can't", () => {
  const tree = tools({ user: "admin/discovery:1", role: { kind: "master", discovery: true, run: "r1", phase: "tree" } });
  assert.ok("home" in tree.get("create_class").schema);
  assert.ok("home" in tree.get("update_class").schema);
  assert.match(tree.get("create_class").desc, /only where the\npeople's outline says who may see/);
  assert.match(tree.get("create_class").desc, /Operations \(under Top of the organization/);
  const master = tools({ user: "admin/master:1", role: { kind: "master" } });
  assert.ok(!("home" in master.get("create_class").schema));
  assert.match(master.get("create_class").desc, /You don't choose its home/);
  const explorer = tools({ user: "admin/explore:1", role: { kind: "master", discovery: true, run: "r1", phase: "explore", class: "customer" } });
  assert.ok(!("home" in explorer.get("create_class").schema));
});

test("the discovery brief asks for a home only where the outline says who may see a kind of thing; no outline, no word of it", () => {
  assert.match(treeBrief({ run: "r", outline: "Employees: supervisors and above." }), /Where the outline says who may see a kind of thing, give the class for it the home the outline names/);
  assert.doesNotMatch(treeBrief({ run: "r", outline: "" }), /who may see/);
});

test("explored notes are checked unless EXPLORED_NOTES_CHECK turns it off", () => {
  assert.equal(exploredNotesChecked({}), true);
  assert.equal(exploredNotesChecked({ EXPLORED_NOTES_CHECK: "on" }), true);
  for (const off of ["off", "OFF", "0", "false", "no"]) assert.equal(exploredNotesChecked({ EXPLORED_NOTES_CHECK: off }), false, off);
});
