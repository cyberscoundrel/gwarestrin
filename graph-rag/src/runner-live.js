/** The runner wired to this service: its queue, runs and passes, and the agent host from the environment. */
import { createAgentHost, hostToken } from "./agent-host.js";
import { AGENT_GRAPH_MCP_URL, AGENT_HOST_TOKEN, AGENT_HOST_TOKEN_FILE, AGENT_HOST_URL } from "./context.js";
import { adbCommand, adbQuery } from "./db.js";
import { setAnalysisStatus, startAnalysisRun } from "./analysis.js";
import { passFinish, passSections, pendingSections } from "./connections.js";
import { exploreJobs, runState, setExploreStatus, setRunStatus, startTreeRun } from "./exploration.js";
import { createRunner, setLiveRunner } from "./runner.js";
import { entriesByUser } from "./scope.js";
import { collectWrites } from "./job-writes.js";
import { claimThreads, finishThread, releaseThread, rootTenantUser, threadAgent, threadBrief, worker } from "./worker-pool.js";

const CUT_SHORT = "graph-rag restarted while it ran";

export const graphSide = {
  settings: () => worker,
  tenant() {
    const user = rootTenantUser();
    return user ? { user, key: entriesByUser.get(user).delegationKey } : null;
  },
  claimThreads,
  releaseThread,
  finishThread,
  threadAgent,
  threadBrief,
  /** has this filing job written anything (over all its tries; what was refused is nothing) */
  threadWrote: async (job) => (await collectWrites(job)).some((w) => w.kind !== "refused"),
  threadState: async (job) => (await adbQuery("SELECT status, updated_at FROM Job WHERE id = :id AND kind = 'review'", { id: job }))[0] ?? null,
  /** filing threads pending or running */
  filing: async () => ({ waiting: Number((await adbQuery("SELECT count(*) AS n FROM Job WHERE kind = 'review' AND status IN ['pending', 'running']"))[0]?.n ?? 0) }),
  startTreeRun,
  setRunStatus,
  latestRun: async () => (await runState(null)).run,
  exploreJobs,
  setExploreStatus,
  startAnalysisRun,
  setAnalysisStatus,
  pendingNotes: async () => (await pendingSections({ limit: 1 })).sections.length,
  passSections,
  passFinish,
  /** threads whose agent this process no longer waits for go back to the queue, keeping their tries; runs it left are closed */
  async recover() {
    const now = new Date().toISOString();
    const count = (r) => Number(r?.[0]?.count ?? 0);
    let n = count(await adbCommand("UPDATE Job SET status = 'pending', lease_until = null, run_after = :now, updated_at = :now WHERE kind = 'review' AND status = 'running'", "sql", { now }));
    for (const type of ["DiscoveryRun", "ExploreJob", "AnalysisRun"]) {
      const which = type === "DiscoveryRun" ? "status IN ['pending', 'running'] AND phase IS NOT NULL" : type === "ExploreJob" ? "status = 'running'" : "status IN ['pending', 'running']";
      n += count(await adbCommand(`UPDATE ${type} SET status = 'failed', summary = :s, finished_at = :now WHERE ${which}`, "sql", { s: CUT_SHORT, now }));
    }
    return n;
  },
};

/** make this service's runner; it runs agents only with a host configured */
export function startRunner(loops) {
  const host = createAgentHost({ url: AGENT_HOST_URL, token: () => hostToken({ file: AGENT_HOST_TOKEN_FILE, value: AGENT_HOST_TOKEN }) });
  const runner = setLiveRunner(createRunner({ host, graph: graphSide, mcpUrl: AGENT_GRAPH_MCP_URL }));
  if (AGENT_HOST_URL) runner.start(undefined, (tick) => loops.run("agents", tick));
  return { runner, url: AGENT_HOST_URL };
}
