// src/oracles.js against a stateful fake db: declare/amend, SOURCED_FROM replacement, likely → resolve
// (twin pointer, likely flip), receipts parking on the oracle and attaching on resolve, hint-miss records
// denting the track, and rerunView's outcomes. The fake answers the specific reads the store issues.
import { test } from "node:test";
import assert from "node:assert/strict";
import * as store from "../src/oracles.js";

function fakeDb() {
  const s = { oracles: new Map(), classes: new Map(), sourced: [], likely: [], resolved: [], byRid: {} };
  let n = 100;
  const next = () => `#12:${++n}`;
  const held = (sql, from, to) => sql.slice(from, sql.indexOf(to));
  const db = {
    async adbQuery(sql, p = {}) {
      if (sql.includes("_hints_worked AS hints_worked")) {
        const x = s.oracles.get(p.name);
        return x ? [{ rid: x.rid, name: x.name, description: x.description, capabilities: x.capabilities, conventions: x.conventions, hints_worked: x.w, hints_missed: x.m }] : [];
      }
      if (sql.includes("_kind = 'oracle' AND _oracle_name = :name LIMIT 1")) {
        const x = s.oracles.get(p.name);
        return x ? [{ rid: x.rid }] : [];
      }
      if (sql.includes("_hints_worked AS w, _hints_missed AS m")) {
        const x = s.oracles.get(p.n);
        return x ? [{ w: x.w, m: x.m }] : [];
      }
      if (sql.includes("_kind = 'class' AND (_class_key = :k OR _class_name = :k)")) {
        const x = s.classes.get(p.k);
        return x ? [{ rid: x.rid }] : [];
      }
      if (sql.startsWith("SELECT @rid AS rid FROM (SELECT expand(inE('LIKELY_IN'))")) {
        const orc = sql.match(/FROM (#\d+:\d+)\)/)[1];
        const inst = sql.match(/@out = '(#\d+:\d+)'/)[1];
        return s.likely.filter((x) => x.out === inst && x.in === orc).map((x) => ({ rid: x.rid }));
      }
      if (sql.startsWith("SELECT @rid AS rid FROM (SELECT expand(inE('SOURCED_FROM'))")) {
        const orc = sql.match(/FROM (#\d+:\d+)\)/)[1];
        const cls = sql.match(/@out = '(#\d+:\d+)'/)[1];
        return s.sourced.filter((x) => x.out === cls && x.in === orc).map((x) => ({ rid: x.rid }));
      }
      if (sql.startsWith("SELECT @rid AS rid, @in AS oracle_rid, collection, views")) {
        const cls = sql.match(/FROM (#\d+:\d+)\)/)[1];
        return s.sourced.filter((x) => x.out === cls).map((x) => ({ rid: x.rid, oracle_rid: x.in, collection: x.collection, views: x.views, declared_by: x.declared_by, at: x.at, via: x.via }));
      }
      if (sql.startsWith("SELECT @rid AS rid, @in AS oracle_rid, score")) {
        const inst = sql.match(/FROM (#\d+:\d+)\)/)[1];
        return s.likely.filter((x) => x.out === inst).map((x) => ({ rid: x.rid, oracle_rid: x.in, score: x.score, pathway: x.pathway, failed_views: JSON.stringify(x.failed_views), made_by: x.made_by, at: x.at }));
      }
      if (sql.startsWith("SELECT @rid AS rid, @in AS oracle_rid, identity")) {
        const inst = sql.match(/FROM (#\d+:\d+)\)/)[1];
        return s.resolved.filter((x) => x.out === inst).map((x) => ({ rid: x.rid, oracle_rid: x.in, identity: x.identity, collection: x.collection, handle: x.handle, quality: x.quality, view: JSON.stringify(x.view), receipts: JSON.stringify(x.receipts), resolved_by: x.resolved_by, resolved_at: x.resolved_at }));
      }
      if (sql.startsWith("SELECT @out AS holder, @in AS oracle_rid, score")) {
        const inst = sql.match(/FROM (#\d+:\d+)\)/)[1];
        return s.likely.filter((x) => x.out === inst).map((x) => ({ holder: x.out, oracle_rid: x.in, score: x.score, pathway: x.pathway, failed_views: JSON.stringify(x.failed_views) }));
      }
      if (sql.startsWith("SELECT @out AS holder, @in AS oracle_rid, identity")) {
        const inst = sql.match(/FROM (#\d+:\d+)\)/)[1];
        return s.resolved.filter((x) => x.out === inst).map((x) => ({ holder: x.out, oracle_rid: x.in, identity: x.identity, collection: x.collection, handle: x.handle, quality: x.quality, view: JSON.stringify(x.view), receipts: JSON.stringify(x.receipts), resolved_by: x.resolved_by, resolved_at: x.resolved_at }));
      }
      if (sql.startsWith("SELECT @rid AS erid, @out AS holder FROM RESOLVED_IN WHERE identity = :id") || sql.startsWith("SELECT @rid AS rid, @out AS holder FROM RESOLVED_IN WHERE identity = :id")) {
        const holderKey = sql.includes("@rid AS erid") ? "erid" : "rid";
        return s.resolved.filter((x) => x.identity === p.id).map((x) => ({ [holderKey]: x.rid, holder: x.out }));
      }
      if (sql.startsWith("SELECT @rid AS rid FROM RESOLVED_IN WHERE identity = :id LIMIT 1")) {
        const e = s.resolved.find((x) => x.identity === p.id);
        return e ? [{ rid: e.rid }] : [];
      }
      if (sql.startsWith("SELECT receipts FROM RESOLVED_IN")) {
        const e = s.resolved.find((x) => x.rid === p.r);
        return e ? [{ receipts: JSON.stringify(e.receipts) }] : [];
      }
      if (sql.startsWith("SELECT _unattached_receipts FROM Entity")) {
        const x = [...s.oracles.values()].find((o1) => o1.rid === p.o);
        return x ? [{ _unattached_receipts: JSON.stringify(x.unattached ?? []) }] : [];
      }
      if (sql.startsWith("SELECT failed_views FROM LIKELY_IN")) {
        const e = s.likely.find((x) => x.rid === p.r);
        return e ? [{ failed_views: JSON.stringify(e.failed_views) }] : [];
      }
      if (sql.startsWith("SELECT identity, @in AS oracle_rid, collection, handle, view")) {
        const e = s.resolved.find((x) => x.rid === p.r);
        if (!e) return [];
        const name = s.byRid[e.in];
        return [{ identity: e.identity, oracle_rid: e.in, collection: e.collection, handle: e.handle, view: JSON.stringify(e.view), quality: e.quality, name }];
      }
      if (sql.startsWith("SELECT _oracle_name AS name FROM #")) {
        const x = s.oracles.get(sql.match(/FROM #\d+:\d+/) ? s.byRid[sql.match(/(#\d+:\d+)/)[1]] : null);
        return x ? [{ name: x.name }] : [];
      }
      if (sql.startsWith("SELECT @out AS o FROM RESOLVED_IN WHERE @rid = :r")) {
        const e = s.resolved.find((x) => x.rid === p.r);
        return e ? [{ o: e.out }] : [];
      }
      if (/^SELECT @rid AS rid, _oracle_name AS oracle FROM Entity WHERE @rid IN \[/.test(sql)) {
        const rids = sql.match(/\[([^\]]+)\]/)[1].split(",");
        return rids.map((r) => ({ rid: r, oracle: s.byRid[r] }));
      }
      if (/^SELECT @rid AS rid, _oracle_name AS name, _hints_worked AS worked, _hints_missed AS missed FROM Entity WHERE @rid IN \[/.test(sql)) {
        const rids = sql.match(/\[([^\]]+)\]/)[1].split(",");
        return rids.map((r) => { const x = s.oracles.get(s.byRid[r]); return { rid: r, name: s.byRid[r], worked: x?.w ?? 0, missed: x?.m ?? 0 }; });
      }
      return [];
    },
    async adbCommand(sql, _l, p = {}) {
      if (sql.startsWith("CREATE VERTEX Entity SET name = :name")) {
        const r = next();
        s.oracles.set(p.name, { rid: r, name: p.name, description: p.d, capabilities: p.caps, conventions: p.conv, w: 0, m: 0, unattached: [] });
        s.byRid[r] = p.name;
        return;
      }
      if (sql.startsWith("UPDATE ") && sql.includes("_description = :d")) {
        const x = [...s.oracles.values()].find((o1) => o1.rid === held(sql, 7, " SET").trim());
        Object.assign(x, { description: p.d, capabilities: p.caps, conventions: p.conv });
        return;
      }
      if (sql.startsWith("UPDATE (SELECT FROM Entity") || (sql.startsWith("UPDATE ") && sql.includes("SET _hints_worked = :w"))) {
        const x = [...s.oracles.values()].find((o1) => o1.w === undefined || true);
        const target = sql.startsWith("UPDATE (") ? s.oracles.get(p.n) : [...s.oracles.values()].find((o1) => o1.rid === held(sql, 7, " SET").trim());
        if (target) Object.assign(target, { w: p.w, m: p.m });
        void x;
        return;
      }
      if (sql.startsWith("UPDATE ") && sql.includes("SET _unattached_receipts")) {
        const x = [...s.oracles.values()].find((o1) => o1.rid === held(sql, 7, " SET"));
        x.unattached = JSON.parse(p.u);
        return;
      }
      if (sql.startsWith("UPDATE ") && sql.includes("SET failed_views")) {
        const e = s.likely.find((x) => x.rid === held(sql, 7, " SET"));
        e.failed_views = JSON.parse(p.fv);
        return;
      }
      if (sql.startsWith("UPDATE ") && sql.includes("SET receipts = :r")) {
        const e = s.resolved.find((x) => x.rid === held(sql, 7, " SET"));
        e.receipts = JSON.parse(p.r);
        return;
      }
      if (sql.startsWith("UPDATE ") && sql.includes("SET quality = :q")) {
        const e = s.resolved.find((x) => x.rid === held(sql, 7, " SET"));
        Object.assign(e, { quality: p.q, fail_count: p.fc });
        return;
      }
      if (sql.startsWith("DELETE FROM SOURCED_FROM")) {
        s.sourced = s.sourced.filter((e) => !(e.out === p.c && e.in === p.o));
        return;
      }
      if (sql.startsWith("CREATE EDGE SOURCED_FROM")) {
        s.sourced.push({ rid: next(), out: sql.match(/FROM (#\d+:\d+)/)[1], in: sql.match(/TO (#\d+:\d+)/)[1], collection: p.col, views: JSON.parse(p.views), declared_by: p.by });
        return;
      }
      if (sql.startsWith("CREATE EDGE LIKELY_IN")) {
        s.likely.push({ rid: next(), out: sql.match(/FROM (#\d+:\d+)/)[1], in: sql.match(/TO (#\d+:\d+)/)[1], score: p.score, pathway: p.pw, failed_views: [] });
        return;
      }
      if (sql.startsWith("DELETE FROM #")) {
        const r = sql.match(/DELETE FROM (#\d+:\d+)/)[1];
        s.likely = s.likely.filter((e) => e.rid !== r);
        s.resolved = s.resolved.filter((e) => e.rid !== r);
        s.sourced = s.sourced.filter((e) => e.rid !== r);
        return;
      }
      if (sql.startsWith("CREATE EDGE RESOLVED_IN")) {
        s.resolved.push({ rid: next(), out: sql.match(/FROM (#\d+:\d+)/)[1], in: sql.match(/TO (#\d+:\d+)/)[1], identity: p.id, collection: p.col, handle: p.h, quality: p.q, view: JSON.parse(p.view), receipts: [] });
        return;
      }
    },
  };
  return { db, s };
}

const VIEW = { operation: "production_read_records", arguments: { entity: "dbo_Job" } };
const ORACLE = { oracle: "production", description: "Jobs, machines, materials.", capabilities: ["enumerate", "lookup"] };
const INST = "#40:9";

test("declare then amend keeps one oracle; SOURCED_FROM replaces its prior declaration", async () => {
  const { db, s } = fakeDb();
  const d = await store.declareOracle(db, ORACLE, { user: "seed" });
  assert.ok(d.declared);
  const a = await store.declareOracle(db, { ...ORACLE, description: "Jobs, machines, materials, maintenance." }, { user: "seed" });
  assert.ok(a.amended);
  assert.equal(s.oracles.get("production").description, "Jobs, machines, materials, maintenance.");
  await assert.rejects(store.declareSource(db, { classKey: "nope", oracle: "production", collection: "x", views: { enumerate: VIEW } }), /no class/);
  s.classes.set("jobs", { rid: "#30:1" });
  await store.declareSource(db, { classKey: "jobs", oracle: "production", collection: "dbo_Job", views: { enumerate: VIEW } }, { user: "discovery" });
  await store.declareSource(db, { classKey: "jobs", oracle: "production", collection: "dbo_Job", views: { enumerate: { operation: "production_read_records", arguments: { entity: "dbo_Job", select: "Job,Status" } } } }, { user: "discovery" });
  assert.equal(s.sourced.length, 1, "the prior declaration was replaced");
  const src = await store.sourcesOfClass(db, "#30:1");
  assert.equal(src.length, 1);
  assert.deepEqual(src[0].views.enumerate.arguments, { entity: "dbo_Job", select: "Job,Status" });
  assert.equal(src[0].oracle, "production");
});

test("likely is one per (instance, oracle); a hint-miss lands on the edge and dents the track", async () => {
  const { db, s } = fakeDb();
  await store.declareOracle(db, ORACLE, { user: "seed" });
  const l = await store.likelyIn(db, { instance: INST, oracle: "production", score: 0.6, pathway: "flag" }, { user: "w1" });
  assert.equal(l.existing, false);
  const l2 = await store.likelyIn(db, { instance: INST, oracle: "production" }, { user: "w2" });
  assert.equal(l2.existing, true);
  const miss = await store.recordHintMiss(db, { instance: INST, oracle: "production", operation: "production_read_records", arguments: { entity: "dbo_Job", filter: "Job eq 9999" } }, { user: "w1" });
  assert.equal(miss.misses, 1);
  assert.equal(s.oracles.get("production").m, 1);
  const edges = await store.oracleEdgesOf(db, INST);
  assert.equal(edges.length, 1);
  assert.deepEqual(edges[0].failed_views[0].arguments, { entity: "dbo_Job", filter: "Job eq 9999" });
});

test("receipts park on the oracle while no node holds the identity, and attach when one resolves", async () => {
  const { db, s } = fakeDb();
  await store.declareOracle(db, ORACLE, { user: "seed" });
  const rc = await store.attachReceipt(db, { identity: "production:dbo_Job:4471", kind: "updated", data: { Status: "Hold" }, by: "w1", interface: "production_update_record" }, { user: "w1" });
  assert.ok(rc.parked);
  const r = await store.resolveIn(db, { instance: INST, oracle: "production", collection: "dbo_Job", handle: "4471", view: VIEW, quality: "exact" }, { user: "w1" });
  assert.equal(r.identity, "production:dbo_Job:4471");
  assert.equal(r.receipts_attached, 1);
  assert.equal(s.likely.length, 0, "nothing to flip; the parked receipt attached");
  const edges = await store.oracleEdgesOf(db, INST);
  assert.deepEqual(edges[0].receipts[0].data, { Status: "Hold" });
  assert.equal(edges[0].quality, "exact");
  const direct = await store.attachReceipt(db, { identity: "production:dbo_Job:4471", kind: "updated", data: { Status: "Active" }, by: "w2", interface: "production_update_record" }, { user: "w2" });
  assert.ok(direct.attached);
  assert.equal((await store.oracleEdgesOf(db, INST))[0].receipts.length, 2);
});

test("a twin holding the identity is returned as a pointer, never a second resolved edge", async () => {
  const { db, s } = fakeDb();
  await store.declareOracle(db, ORACLE, { user: "seed" });
  await store.resolveIn(db, { instance: INST, oracle: "production", collection: "dbo_Job", handle: "4471", view: VIEW }, { user: "w1" });
  const again = await store.resolveIn(db, { instance: "#40:10", oracle: "production", collection: "dbo_Job", handle: "4471" }, { user: "w2" });
  assert.equal(again.twin, INST);
  assert.equal(again.identity, "production:dbo_Job:4471");
  assert.equal(s.resolved.length, 1);
  assert.equal(s.oracles.get("production").w, 1, "the twin attempt does not bump the track");
});

test("likely flips away when its oracle resolves; rerunView grades exact / superset / gone", async () => {
  const { db, s } = fakeDb();
  await store.declareOracle(db, ORACLE, { user: "seed" });
  await store.likelyIn(db, { instance: INST, oracle: "production", pathway: "flag" }, { user: "w1" });
  await store.resolveIn(db, { instance: INST, oracle: "production", collection: "dbo_Job", handle: "4471", view: VIEW }, { user: "w1" });
  assert.equal(s.likely.length, 0, "the likely edge flipped away");
  const erid = (await store.oracleEdgesOf(db, INST)).find((e) => e.state === "resolved").rid;
  const exact = await store.rerunView(db, erid, async () => ({ rows: [{ Job: "4471", Status: "Hold" }] }), "Job");
  assert.deepEqual({ ok: exact.ok, exact: exact.exact }, { ok: true, exact: true });
  const superset = await store.rerunView(db, erid, async () => ({ rows: [{ Job: "4471" }, { Job: "5000" }] }), "Job");
  assert.deepEqual({ ok: superset.ok, exact: superset.exact }, { ok: true, exact: false });
  const gone = await store.rerunView(db, erid, async () => ({ rows: [{ Job: "5000" }] }), "Job");
  assert.equal(gone.ok, false);
  assert.match(gone.why, /none with the key/);
  assert.equal(s.oracles.get("production").m, 1, "a gone row is a hint-miss on the oracle");
  const fail = await store.rerunView(db, erid, async () => ({ why: "unreachable" }), "Job");
  assert.equal(fail.ok, false);
  assert.equal(fail.why, "unreachable");
});

test("describeOracles returns the reply header for the named set only", async () => {
  const { db } = fakeDb();
  await store.declareOracle(db, ORACLE, { user: "seed" });
  await store.declareOracle(db, { oracle: "trade", description: "Customers and orders.", capabilities: ["lookup"] }, { user: "seed" });
  const got = await store.describeOracles(db, ["production", "trade", "missing", "production"]);
  assert.deepEqual(got.map((x) => x.name), ["production", "trade"]);
});

test("oraclePayloadFor: the reply payload joins edges with the oracle's track, per node", async () => {
  const { db, s } = fakeDb();
  await store.declareOracle(db, ORACLE, { user: "seed" });
  await store.likelyIn(db, { instance: INST, oracle: "production", score: 0.6, pathway: "flag" }, { user: "w1" });
  await store.recordHintMiss(db, { instance: INST, oracle: "production", operation: "production_read_records", arguments: { entity: "dbo_Job", filter: "Job eq 9999" } }, { user: "w1" });
  await store.resolveIn(db, { instance: "#40:11", oracle: "production", collection: "dbo_Job", handle: "4471", view: VIEW, quality: "exact" }, { user: "w2" });
  await store.attachReceipt(db, { identity: "production:dbo_Job:4471", kind: "updated", data: { Status: "Hold" }, by: "w2", interface: "production_update_record" }, { user: "w2" });
  const payload = await store.oraclePayloadFor(db, [INST, "#40:11", "#40:99"]);
  const likely = payload.get(INST);
  assert.equal(likely.length, 1);
  assert.equal(likely[0].line, "likely in production");
  assert.equal(likely[0].misses.length, 1);
  assert.deepEqual(likely[0].track, { worked: 1, missed: 1 }, "the track is the oracle's live standing (the resolve on the sibling bumped it)");
  const resolved = payload.get("#40:11");
  assert.equal(resolved[0].line, "stands for production dbo_Job 4471");
  assert.equal(resolved[0].quality, "exact");
  assert.equal(resolved[0].receipts, 1);
  assert.deepEqual(resolved[0].last_receipt.data, { Status: "Hold" });
  assert.deepEqual(resolved[0].view.arguments, { entity: "dbo_Job" });
  assert.deepEqual(payload.get("#40:99"), []);
});
