/**
 * Agent assertions: a workspace signs, for one MCP server, who one of its agents is.
 *
 *   gwas1.<base64url({ sub, agent, profile, iat })>.<base64url(HMAC-SHA256(signingKey, "gwas1." + body))>
 *
 * sub is the person the agent works for, agent its id, profile the id of its agent profile, iat when it was signed
 * (seconds). The key is that person's signingKey in the token map (provisioner-issued; their workspace holds the same).
 *
 * What the assertion says is only who: where the agent stands is graph-rag's own (placements.js), never wider than the
 * person reaches. It is always an ordinary agent, whoever signed it: no role can be asked for (those tokens are graph-rag's
 * own, signed with another key: delegation.js), and it never approves or runs raw queries.
 */
import { createHmac, timingSafeEqual } from "node:crypto";
import { heldPositions, visibleHomes } from "./positions.js";

export const ASSERTION_PREFIX = "gwas1.";
/** how far a signer's clock may run ahead */
const SKEW_S = 300;

/** sign one (a workspace does this; here for tests and evals) */
export function signAssertion(key, { sub, agent, profile, iat }) {
  const body = Buffer.from(JSON.stringify({ sub, agent, profile, iat })).toString("base64url");
  return `${ASSERTION_PREFIX}${body}.${createHmac("sha256", key).update(ASSERTION_PREFIX + body).digest("base64url")}`;
}

const id = (v) => typeof v === "string" && v.length > 0 && v.length <= 128;

/** the positions an agent placed at `wanted` stands at: those of them its person reaches (nothing left = it sees nothing) */
export function withinReach(map, tenantPositions, wanted) {
  if (!map) return [];
  const reach = visibleHomes(map, heldPositions(map, tenantPositions)); // null = root: anywhere
  return wanted.filter((p) => map.positions[p] && (reach === null || reach.has(p)));
}

/**
 * The agent's identity, or null when the assertion isn't valid. `entryFor(user)`: the person's token-map entry; `map`:
 * the position map; `placementOf(person, profile)`: the positions that profile's agents are placed at, null when none
 * is set (they stand where the person stands), undefined when placements can't be told (they see nothing).
 */
export function resolveAssertion(token, entryFor, map, placementOf, now = Date.now()) {
  if (typeof token !== "string" || !token.startsWith(ASSERTION_PREFIX)) return null;
  const [body, sig, extra] = token.slice(ASSERTION_PREFIX.length).split(".");
  if (!body || !sig || extra !== undefined) return null;
  let p;
  try {
    p = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
  } catch {
    return null;
  }
  if (!p || !id(p.sub) || !id(p.agent) || !id(p.profile) || typeof p.iat !== "number" || p.iat > now / 1000 + SKEW_S) return null;
  const entry = entryFor(p.sub);
  if (!entry || typeof entry.signingKey !== "string" || entry.signingKey.length < 32) return null;
  const want = createHmac("sha256", entry.signingKey).update(ASSERTION_PREFIX + body).digest();
  const got = Buffer.from(sig, "base64url");
  if (got.length !== want.length || !timingSafeEqual(got, want)) return null;
  const own = Array.isArray(entry.positions) ? entry.positions : [];
  const placed = placementOf(entry.user, p.profile);
  return {
    user: `${entry.user}/agent:${p.agent.slice(0, 8)}`, // for audit trails
    key: `${entry.user}/agent:${p.agent}`, // unique per agent (read tracking)
    agent: p.agent,
    profile: p.profile,
    caps: { read: entry.caps?.read === true, write: entry.caps?.write ?? "deny", approve: false, raw: false },
    positions: placed === undefined ? [] : placed === null ? own : withinReach(map, own, placed),
  };
}
