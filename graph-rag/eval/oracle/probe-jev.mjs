// A capability check of the decision model from inside the driver: one made-up note, two classes. Prints the
// probability, the latency and the reported cost; never the key.   stack.sh run probejev - probe-jev.mjs
import { jevScorer } from "./descent.mjs";
const jev = jevScorer({});
for (const text of ["Work Center: A machine or station jobs run through.", "Customer: A company that orders parts."]) {
  const r = await jev('Title: "lathe leak"\n"""The lathe in bay 2 is leaking oil."""', text);
  console.log(`${text.split(":")[0]}: p ${r.score}, ${r.ms} ms, cost ${r.cost}, model ${r.model}, calls ${r.calls}`);
}
