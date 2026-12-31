// A workspace's agents: signed by the workspace, placed by graph-rag, never more than an ordinary agent of their person.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveAssertion, signAssertion, withinReach } from "../src/assertion.js";
import { resolveAgentToken, signAgentToken } from "../src/delegation.js";
import { importPlacements, loadPlacements, placementOf, placementsOf, profileSeen, setPlacement } from "../src/placements.js";
import { parsePositionMap } from "../src/positions.js";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const map = parsePositionMap({ root: "org", positions: { org: { name: "Organization" }, ops: { name: "Ops", parent: "org" }, floor: { name: "Floor", parent: "ops" }, sales: { name: "Sales", parent: "org" } } });
const SIGN = "s".repeat(64);
const ADMIN = "a".repeat(64);
const DELEG = "d".repeat(64);
const entries = {
  alice: { user: "alice", signingKey: SIGN, delegationKey: DELEG, caps: { read: true, write: "queued", approve: true, raw: true }, positions: ["ops"] },
  admin: { user: "admin", signingKey: ADMIN, delegationKey: "e".repeat(64), caps: { read: true, write: "direct", approve: true, raw: true }, positions: ["org"] },
  old: { user: "old", delegationKey: DELEG, caps: { read: true }, positions: ["ops"] },
};
const entryFor = (u) => entries[u];
const who = (over = {}) => ({ sub: "alice", agent: "agent-1234567890", profile: "default", iat: 1000, ...over });
const NOW = 2_000_000;
const resolve = (t, placed = null) => resolveAssertion(t, entryFor, map, () => placed, NOW);

test("an agent stands where its person stands unless its profile is placed; it never approves or runs raw queries", () => {
  const id = resolve(signAssertion(SIGN, who()));
  assert.deepEqual([id.positions, id.user, id.key, id.profile], [["ops"], "alice/agent:agent-12", "alice/agent:agent-1234567890", "default"]);
  assert.deepEqual(id.caps, { read: true, write: "queued", approve: false, raw: false });
  assert.deepEqual(resolve(signAssertion(SIGN, who()), ["floor"]).positions, ["floor"]);
  const root = resolve(signAssertion(ADMIN, who({ sub: "admin" })));
  assert.deepEqual([root.caps.approve, root.caps.raw, root.role], [false, false, undefined], "the admin's agent is an ordinary agent too");
});

test("a placement never reaches past the person; nothing left, or placements not known, is nothing seen", () => {
  const t = signAssertion(SIGN, who());
  assert.deepEqual(resolve(t, ["sales", "org", "floor"]).positions, ["floor"]);
  assert.deepEqual(resolve(t, ["sales"]).positions, []);
  assert.deepEqual(resolve(t, []).positions, [], "a placement that can't be read isn't none");
  assert.deepEqual(resolveAssertion(t, entryFor, map, () => undefined, NOW).positions, []);
  assert.deepEqual(resolveAssertion(t, entryFor, null, () => ["floor"], NOW).positions, []);
  assert.deepEqual(withinReach(map, ["org"], ["sales", "gone"]), ["sales"]);
});

test("forged, tampered, foreign, keyless and malformed assertions are refused", () => {
  const good = signAssertion(SIGN, who());
  const [, body, sig] = good.split(".");
  const bad = [
    signAssertion("x".repeat(64), who()),
    signAssertion(SIGN, who({ sub: "admin" })),
    signAssertion(DELEG, who({ sub: "old" })),
    `gwas1.${Buffer.from(JSON.stringify(who({ profile: "wide" }))).toString("base64url")}.${sig}`,
    `gwas1.${body}.${sig}.x`,
    `gwas1.${body}`,
    signAssertion(SIGN, who({ profile: undefined })),
    signAssertion(SIGN, who({ agent: "" })),
    signAssertion(SIGN, who({ iat: "now" })),
    signAssertion(SIGN, who({ iat: NOW / 1000 + 3600 })),
    "gwas1.",
    "not-a-token",
  ];
  for (const t of bad) assert.equal(resolve(t), null, t.slice(0, 40));
});

test("a workspace can't mint a graph role: its key signs no agent token, and claims in an assertion mean nothing", () => {
  const role = { u: "admin", a: "w1", p: [], r: "master", iat: 1 };
  assert.equal(resolveAgentToken(signAgentToken(ADMIN, role), entryFor, map), null, "the signing key isn't the delegation key");
  const id = resolve(signAssertion(ADMIN, { ...who({ sub: "admin" }) }));
  assert.equal(id.role, undefined);
  assert.equal(resolve(signAgentToken(SIGN, { u: "alice", a: "a", p: [], iat: 1 })), null);
});

/** a table of placements in memory */
function fakeDb(rows = []) {
  return {
    rows,
    adbQuery: async () => rows.map((r) => ({ ...r })),
    async adbCommand(sql, _lang, v) {
      const hit = rows.find((r) => r.person === v?.person && r.profile_id === v?.profile);
      const set = { ...("label" in v ? { label: v.label } : {}), ...("positions" in v ? { positions: v.positions } : {}), seen_at: v.seen, ...("now" in v ? { updated_at: v.now } : {}) };
      if (sql.startsWith("UPDATE")) return hit ? (Object.assign(hit, set), [{ count: 1 }]) : [{ count: 0 }];
      rows.push({ person: v.person, profile_id: v.profile, ...set });
      return [];
    },
  };
}

test("placements: unknown until loaded, then per person and profile; set, cleared, kept over a reload", async () => {
  assert.equal(placementOf("alice", "default"), undefined);
  const db = fakeDb([{ person: "bob", profile_id: "default", positions: "not json" }]);
  await loadPlacements(db);
  assert.equal(placementOf("alice", "default"), null);
  assert.deepEqual(placementOf("bob", "default"), [], "unreadable: nowhere, not where the person stands");
  await setPlacement("alice", "p1", { positions: ["floor", "floor"], label: "Floor assistant" }, db);
  await loadPlacements(db);
  assert.deepEqual(placementOf("alice", "p1"), ["floor"]);
  assert.equal(placementOf("bob", "p1"), null, "another person's profile of the same id is theirs");
  await setPlacement("alice", "p1", { label: "Floor" }, db);
  assert.deepEqual([placementOf("alice", "p1"), placementsOf("alice")[0].label], [["floor"], "Floor"], "naming a profile leaves where it stands");
  await setPlacement("alice", "p1", { positions: [] }, db);
  assert.equal(placementOf("alice", "p1"), null);
  await assert.rejects(setPlacement("alice", "../x", { positions: [] }, db), /which profile/);
});

test("a profile that called is remembered for its person, without touching its placement; imports never write over one", async () => {
  const db = fakeDb();
  await loadPlacements(db);
  await profileSeen("alice", "p2", db, 1);
  assert.deepEqual(placementsOf("alice").map((r) => [r.profile, r.placed]), [["p2", false]]);
  assert.equal(placementOf("alice", "p2"), null);
  await setPlacement("alice", "p3", { positions: ["ops"] }, db);
  await profileSeen("alice", "p3", db, Date.now());
  await loadPlacements(db);
  assert.deepEqual(placementOf("alice", "p3"), ["ops"]);
  const file = path.join(mkdtempSync(path.join(tmpdir(), "place-")), "import.json");
  writeFileSync(file, JSON.stringify([{ person: "alice", profile: "p2", label: "Two", positions: ["floor"] }, { person: "alice", profile: "p3", positions: ["floor"] }, { person: "alice", profile: "p4", positions: [] }, 7]));
  assert.equal(await importPlacements(file, db), 1);
  assert.deepEqual([placementOf("alice", "p2"), placementOf("alice", "p3")], [["floor"], ["ops"]]);
  await setPlacement("alice", "p2", { positions: [] }, db);
  assert.equal(await importPlacements(file, db), 0, "set back to none by its person: it stays none");
  assert.equal(await importPlacements("/nowhere.json", db), 0);
});
