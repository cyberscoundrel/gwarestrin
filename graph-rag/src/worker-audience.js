/**
 * December: whom a filing worker reads as. The one place that says it (filing.js, connections.js, worker-pool.js and
 * floor.js entryAudience all ask here).
 *
 * The user's ruling (2026-12-14, verbatim): "Linking workers should run admin for full link". Their reason: "the whole
 * idea of the graph structure is that data is supposed to be as connected as possible with anything relevant so that
 * when an agent does retrieval it gets loads of relevant information". This replaces the November rule that a worker
 * sees only its writer's audience (R7, R11: "each seeing only its audience"); the user's latest words win.
 *
 * So by default a filing worker reads as the top of the organization: every class, instance and note, every table of
 * the shop's systems, whatever the writer's position. What does not change: the note stays where it is (its home is its
 * writer's position, and the check may only raise it). What the worker writes is homed by its ends, not by what it read,
 * and a guard on its words keeps what the note's readers can't see out of them (connections.js, write-guard.js).
 *
 * The switch: WORKER_AUDIENCE=writer (graph-rag's environment) gives the November behaviour back, workers at the
 * writer's audience. Read at each call, so a test or a restart flips it.
 *
 * The connecting pass follows the same rule under the same switch (the coordinator's default, not the user's): it reads
 * as the top today and still does; with WORKER_AUDIENCE=writer a connection it adds must have both ends seen from the
 * home of every note it rests on (connections.js passConnect).
 */

/** "top" (default, the user's ruling) or "writer" (the November rule) */
export function workerAudienceMode() {
  return String(process.env.WORKER_AUDIENCE ?? "").trim().toLowerCase() === "writer" ? "writer" : "top";
}

/** the home a filing worker for a note at `home` reads as: the root by default, the note's own home with the switch */
export function workerReader(home, positions) {
  if (!positions || workerAudienceMode() === "writer") return home;
  return positions.root;
}

/** does a worker for a note at `home` read above it (the brief then says what the writer can't see) */
export const readsAboveWriter = (home, positions) => workerReader(home, positions) !== home;

/**
 * The coordinator's default, not the user's: a link must not widen who sees the linked thing. Before, relating a note
 * to an instance added the note's home to the instance's `_homes` ("visible wherever a section about it is"), so a
 * worker reading as the top would have shown a hidden instance to the note's writer just by linking to it. Now the
 * link is made and the instance is seen from where it was; a reader who can't see it doesn't get that end of the link.
 * A new instance the worker makes from the note's own words, or from a row its writer may read, is still seen from the
 * note's home (as before). LINKS_WIDEN=on gives the old behaviour back (every link adds the note's home).
 */
export const linksWiden = () => String(process.env.LINKS_WIDEN ?? "").trim().toLowerCase() === "on";
