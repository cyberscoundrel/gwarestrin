// December, who sees what by class, against a real ArcadeDB (classes.js, tightening.js, floor.js). Runs only with
// GR_TEST_ARCADEDB=1 and the database settings: `CONNECTION_HOMES='{"mssql":"everyone"}' test/connections-db.sh
// test/class-homes.db.test.js` starts a throwaway ArcadeDB, runs this and takes it down.
import { test, before } from "node:test";
import assert from "node:assert/strict";

const ON = process.env.GR_TEST_ARCADEDB === "1";
const t = ON ? test : test.skip;

let db, K, T, F;
const disc = { user: "admin/discovery:test", run: "run-homes" };
const rid = (r) => String(r?.[0]?.["@rid"] ?? r?.[0]?.rid);
const byName = async (n) => (await K.allClasses()).find((c) => c.name === n);
const home = async (r) => (await db.adbQuery(`SELECT _home, _homes FROM ${r}`))[0];
const ids = {};

before(async () => {
  if (!ON) return;
  db = await import("../src/db.js");
  const scope = await import("../src/scope.js");
  scope.loadPositionMap();
  const { statements } = await import("../src/model/schema.js");
  await db.adbCommand("CREATE VERTEX TYPE Entity IF NOT EXISTS");
  for (const [p, ty] of Object.entries({ _home: "STRING", _kind: "STRING", _homes: "LIST", _doc_id: "STRING", name: "STRING", text_identity: "STRING", _valid_until: "STRING", _written_by: "STRING", label: "STRING", _keys: "LIST", _norm: "STRING", _class_key: "STRING", _explore_class: "STRING", _origin: "STRING" })) await db.adbCommand(`CREATE PROPERTY Entity.${p} IF NOT EXISTS ${ty}`);
  for (const s of statements()) await db.adbCommand(s);
  await (await import("../src/org-policy.js")).ensurePolicySchema();
  K = await import("../src/classes.js");
  T = await import("../src/tightening.js");
  F = await import("../src/floor.js");
});

const table = (t) => [{ kind: "table", ref: `mssql:${t}` }];

t("the outline's home: a class at the position it names, its unsaid subclass with it, an unsaid class at its connection's home", async () => {
  const person = await K.createClass({ name: "Person", parents: ["agent"], description: "people", evidence: table("dbo_Employee"), home: "Top of the organization" }, disc);
  assert.equal(person.home, "org");
  assert.equal(person.home_from, "outline");
  const emp = await K.createClass({ name: "Employee", parents: ["Person"], description: "our people", evidence: table("dbo_Employee"), record_table: "mssql:dbo_Employee", rows_are_nodes: true }, disc);
  assert.equal(emp.home, "org", "nothing said: it follows its parent");
  assert.equal(emp.home_from, null);
  const cust = await K.createClass({ name: "Customer", parents: ["agent"], description: "companies we sell to", evidence: table("dbo_Customer"), record_table: "mssql:dbo_Customer", rows_are_nodes: true }, disc);
  assert.equal(cust.home, "everyone", "nothing said at the top level: the connection's home, as before");
  const mach = await K.createClass({ name: "Machine", parents: ["resource"], evidence: table("dbo_Equipment"), home: "Operations" }, disc);
  assert.equal(mach.home, "ops");
});

t("lower than a parent is refused (builder's default); higher is taken", async () => {
  await assert.rejects(K.createClass({ name: "Shift Lead", parents: ["Person"], evidence: table("dbo_Employee"), home: "Operations" }, disc), /can't see its parent Person/);
  await assert.rejects(K.createClass({ name: "Lathe", parents: ["Machine"], evidence: table("dbo_Equipment"), home: "Everyone" }, disc), /can't see its parent Machine/);
  await assert.rejects(K.createClass({ name: "Lathe", parents: ["Machine"], evidence: table("dbo_Equipment"), home: "nobody in particular" }, disc), /no position called/);
  const pay = await K.createClass({ name: "Pay Grade", parents: ["Machine"], evidence: table("dbo_Equipment"), home: "Top of the organization" }, disc);
  assert.equal(pay.home, "org");
  // update_class (the discovery agent): a home later, the same rule
  await assert.rejects(K.updateClass("Pay Grade", { home: "Production floor" }, disc), /can't see its parent Machine/);
});

t("an unsure check of an explored note at Everyone holds it admin-only; without the option a write at Everyone stays unchecked", async () => {
  // no decision model in this test: every check gives no answer, which is admin-only until checked
  const [checked] = await F.placeEntities([{ name: "explored x", facets: { identity: "Acme, a customer since 2019" } }], "everyone", "everyone", Date.now(), { everyone: true });
  assert.equal(checked.home, "org");
  assert.equal(checked.ungraded, true);
  const [plain] = await F.placeEntities([{ name: "plain x", facets: { identity: "text" } }], "everyone", "everyone", Date.now());
  assert.equal(plain.home, "everyone");
});

t("an admin moves a class's home: its instances and explored notes follow, one set higher stays; going back down, notes stay", async () => {
  const cust = await byName("Customer");
  const v = async (sql, p) => rid(await db.adbCommand(`CREATE VERTEX Entity SET ${sql}`, "sql", p));
  ids.acme = await v("name = 'Acme', label = 'Acme', _norm = 'acme', _kind = 'thing', _home = 'everyone', _homes = ['everyone'], _keys = ['mssql:dbo_Customer:ACME']");
  ids.toro = await v("name = 'Toro', label = 'Toro', _norm = 'toro', _kind = 'thing', _home = 'everyone', _homes = ['everyone', 'floor'], _keys = ['mssql:dbo_Customer:TORO']");
  for (const i of [ids.acme, ids.toro]) await db.adbCommand(`CREATE EDGE INSTANCE_OF FROM ${i} TO ${cust.rid} SET home = 'everyone'`);
  ids.n1 = await v("name = 'Explored: Customer 1: Acme', _kind = 'section', _home = 'everyone', _origin = 'everyone', _doc_id = 'd-cust', _section = 1, _explore_class = 'customer', _explored = 'run-homes'");
  ids.n2 = await v("name = 'Explored: Customer 2: Toro', _kind = 'section', _home = 'org', _origin = 'everyone', _doc_id = 'd-cust', _section = 2, _explore_class = 'customer', _explored = 'run-homes'");
  ids.doc = await v("name = 'Explored: Customer', _kind = 'document', _home = 'everyone', _doc_id = 'd-cust'");
  // a filed note at the Production floor about Toro: Toro stays seen from there
  ids.filed = await v("name = 'toro rush', _kind = 'section', _home = 'floor', _doc_id = 'd-filed', _section = 1");
  for (const [s, i] of [[ids.n1, ids.acme], [ids.n2, ids.toro], [ids.filed, ids.toro]]) await db.adbCommand(`CREATE EDGE ABOUT FROM ${s} TO ${i} SET role = 'about'`);

  const r = await K.correctClass("Customer", { kind: "home", value: "Operations", reason: "customers are Operations' business" }, "admin");
  assert.deepEqual(r.moved.map((m) => [m.class, m.to]), [["customer", "ops"]]);
  assert.ok(r.moved.change, "a re-homing change was queued");
  await T.settleTightening();
  assert.equal((await home(ids.acme))._home, "ops");
  assert.deepEqual((await home(ids.acme))._homes.sort(), ["ops"]);
  assert.equal((await home(ids.toro))._home, "ops");
  assert.deepEqual((await home(ids.toro))._homes.sort(), ["floor", "ops"], "still seen where a section about it is");
  assert.equal((await home(ids.n1))._home, "ops", "the explored note followed");
  assert.equal((await home(ids.n2))._home, "org", "set higher already: stays");
  assert.equal((await home(ids.filed))._home, "floor", "a filed note is not the class's to move");
  assert.equal((await home(ids.doc))._home, "org", "the title follows its most restricted section");
  const [ch] = await T.classHomeChanges(1);
  assert.equal(ch.status, "done");
  assert.deepEqual(ch.followed, { instances: 2, notes: 1, instances_kept: 0, notes_kept: 1, notes_left: 0 });

  // lower than its parent: refused; back to Everyone: instances at the old home go with it, explored notes stay
  await assert.rejects(K.correctClass("Employee", { kind: "home", value: "Everyone" }, "admin"), /can't see its parent Person/);
  await K.correctClass("Customer", { kind: "home", value: "Everyone" }, "admin");
  await T.settleTightening();
  assert.equal((await home(ids.acme))._home, "everyone");
  assert.equal((await home(ids.n1))._home, "ops", "a note checked where it is isn't widened by a class move (builder's default)");
  const [back] = await T.classHomeChanges(1);
  assert.equal(back.followed.notes_left, 2);
});

t("a parent moved up takes its unsaid subclasses and their instances with it; a subclass set higher stays", async () => {
  const emp = await byName("Employee");
  const v = async (sql, p) => rid(await db.adbCommand(`CREATE VERTEX Entity SET ${sql}`, "sql", p));
  // Person widened to Operations first (a person's call): Employee (nothing said) follows down with it
  await K.correctClass("Person", { kind: "home", value: "Operations" }, "admin");
  await T.settleTightening();
  assert.equal((await byName("Employee")).home, "ops");
  ids.diep = await v("name = 'Diep', label = 'Diep', _norm = 'diep', _kind = 'thing', _home = 'ops', _homes = ['ops'], _keys = ['mssql:dbo_Employee:NGUD']");
  await db.adbCommand(`CREATE EDGE INSTANCE_OF FROM ${ids.diep} TO ${emp.rid} SET home = 'ops'`);
  const r = await K.correctClass("Person", { kind: "home", value: "Top of the organization" }, "admin");
  assert.deepEqual(r.moved.map((m) => m.class).sort(), ["employee", "person"]);
  await T.settleTightening();
  assert.equal((await byName("Employee")).home, "org");
  assert.equal((await home(ids.diep))._home, "org", "the subclass's instance followed");
  assert.equal((await byName("Pay Grade")).home, "org", "set higher already");
});
