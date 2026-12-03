#!/usr/bin/env node
// Round six only: invented extra rows for the twelve tables of the synthetic database, so that the graph can be seeded
// with about 400 instances and the worker's search has to carry the load. A TEST DEVICE, not the design: the design
// keeps rows in the source and never seeds the graph from it. The 85 standard rows of test-sql/data.mjs are not
// touched; these rows are added after them, in round six's own database copies only (stack.sh seed, load-sql.mjs).
//
//   node extra/gen-rows.mjs      writes extra/extra-rows.json (a fixed seed: the same rows every time)
//
// Every reference points at a row that exists: a job's customer, sales order and part number; a step's job and work
// center; a punch's employee, job and work center; a purchase order's vendor; a ticket's equipment. Invented names
// are built from stems with no meaning and a generic word (Instruments, Metals, Supply ...). check-rows.mjs checks them
// against the 68 notes and the key before the freeze.
import { writeFileSync } from "node:fs";
import { TABLES } from "../../../../test-sql/data.mjs";

let s = 0x5eed2026;
const rnd = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const pick = (xs) => xs[Math.floor(rnd() * xs.length)];
const shuffle = (xs) => { const a = [...xs]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const day = (from, span) => new Date(Date.parse(from) + Math.floor(rnd() * span) * 86400000).toISOString().slice(0, 10);

const CUST_STEMS = ["Altavex", "Brandell", "Delmora", "Evrant", "Falcrest", "Garnell", "Holvane", "Istrata", "Jarrow", "Kelbourne", "Larkfield", "Merovia", "Norvell", "Oakhurst", "Pellston", "Quintara", "Rosmere", "Stanwick", "Tellurant", "Ulmara", "Varden", "Westbrook", "Yardley", "Zentrix", "Ashgrove", "Birchmont", "Calderon", "Dunmore", "Elkhorn", "Fenwick", "Glenford", "Harlow", "Ivesdale", "Kestrel", "Lomarck"];
const CUST_WORDS = ["Instruments", "Medical", "Systems", "Industries", "Controls", "Devices", "Technologies", "Automation", "Robotics", "Products"];
const VEND_STEMS = ["Ardent", "Bellcourt", "Cresswell", "Draycott", "Emberly", "Foxley", "Granton", "Hadley", "Inverly", "Jessop", "Ludgate", "Moreton", "Netherby", "Ottoway", "Penrose", "Quarrington", "Radley", "Sefton", "Thorley", "Upwood", "Vickery", "Whitlow", "Yelland", "Ainsdale", "Brackley", "Carrow", "Denholm", "Eastcote", "Farleigh", "Gosford", "Hartwell", "Iddesley", "Kenyon", "Lowther", "Marlow"];
const VEND_KINDS = [["Metals", "rod and plate"], ["Supply", "shop supplies"], ["Tool", "end mills and drills"], ["Tooling", "carbide inserts"], ["Abrasives", "abrasive belts and wheels"], ["Fasteners", "fasteners"], ["Industrial", "safety supplies"], ["Staffing", "temporary staff"], ["Services", "calibration service"], ["Steel", "steel plate"], ["Plastics", "Delrin and nylon rod"], ["Packaging", "boxes and foam"]];
const FIRST = ["Aaron", "Beatriz", "Carlos", "Dana", "Elena", "Felix", "Grace", "Hector", "Irene", "Jamal", "Keiko", "Leon", "Maya", "Nathan", "Olivia", "Pavel", "Quinn", "Rosa", "Samir", "Teresa", "Umar", "Valerie", "Wesley", "Ximena", "Yusuf", "Zoe", "Bianca", "Curtis", "Dmitri", "Esther"];
const LAST = ["Abernathy", "Bergstrom", "Castellano", "Dahlgren", "Esposito", "Fairbanks", "Gundersen", "Halvorsen", "Ibarra", "Jablonski", "Kowalczyk", "Lindgren", "Marchetti", "Nakamura", "Okafor", "Pacheco", "Quillen", "Rasmussen", "Sandoval", "Thorsen", "Underwood", "Valenzuela", "Whitaker", "Yamada", "Zielinski", "Brandt", "Cardenas", "Dorsey", "Engstrom", "Fuentes", "Hargrove", "Iverson", "Kincaid", "Mortensen", "Nilsen", "Ostrowski", "Petrakis", "Rourke", "Salinas", "Tanaka", "Voss", "Wexler", "Ashby", "Bramwell", "Coyle"];
const DEPTS = ["Machining", "Quality", "Shipping", "Assembly", "Finishing", "Material", "Sales", "Office"];
const WCS = [["CNC 24", "Five-axis machining center", "Machining"], ["CNC 26", "Vertical mill, pallet changer", "Machining"], ["CNC 27", "Horizontal mill", "Machining"], ["CNC 28", "Twin-turret turning center", "Machining"], ["CNC 29", "Swiss-type lathe", "Machining"], ["GRIND-A", "Surface grinder", "Machining"], ["EDM-A", "Wire EDM", "Machining"], ["WASH", "Parts washer", "Finishing"], ["WELD-A", "Welding cell", "Fabrication"], ["DRILL-A", "Radial drill press", "Machining"], ["HONE", "Honing station", "Finishing"], ["LASER", "Laser marker", "Finishing"]];
const EQUIP = [["HT-STAND", "Height stand"], ["SURF-PLATE", "Granite surface plate"], ["BORE-MIC", "Bore micrometer set"], ["THREAD-RINGS", "Thread ring set"], ["TORQUE-WR", "Torque wrench"], ["PAL-JACK", "Pallet jack"], ["PRESETTER", "Tool presetter"], ["SCISSOR-LIFT", "Scissor lift"], ["ENGINE-HOIST", "Engine hoist"], ["ARBOR-PRESS", "Arbor press"], ["PED-GRIND", "Pedestal grinder"], ["VISE-SET", "Machine vise set"], ["CHIP-VAC", "Chip vacuum"], ["LABEL-PRN", "Label printer"], ["PLAT-SCALE", "Platform scale"], ["US-CLEANER", "Ultrasonic cleaner"], ["HARDNESS", "Hardness tester"], ["COMPARATOR", "Optical comparator"]];
const RAW = [["BR-360-HEX", "Brass 360 hex"], ["DELRIN-ROD", "Delrin rod"], ["SS-303-ROD", "303 stainless rod"], ["SS-316-ROD", "316 stainless rod"], ["CS-1018-PLT", "1018 steel plate"], ["7075-PLT", "7075 plate"], ["NYLON-ROD", "Nylon rod"], ["CU-110-PLT", "Copper plate"], ["PEEK-ROD", "PEEK rod"], ["TOOL-O1-FLT", "O1 tool steel flat"]];
const PARTS = ["Valve seat", "Sensor mount", "Manifold block", "Impeller", "Motor flange", "Probe tip", "Handle insert", "Spacer ring", "Nozzle", "Bracket", "Coupler", "Lens cell", "Clamp jaw", "End cap", "Gear hub"];
const PO_WHAT = ["Delrin rod restock", "Carbide cutters", "Abrasive belts", "Hex fasteners", "Calibration service, height stand", "Brass hex restock", "Safety glasses and gloves", "Shipping boxes and foam", "Drill set", "Stainless rod restock", "Inserts for the turning centers", "Temporary staff, packing"];
const MAINT = ["Calibration overdue", "Hydraulic seep", "Display flickers", "Load test", "Filter element replaced"];

const T = Object.fromEntries(Object.keys(TABLES).map((t) => [t, []]));
const used = new Set(Object.values(TABLES).flatMap((v) => v.rows.map((r) => String(Object.values(r)[0]).toUpperCase())));
const uniqueKey = (k) => { let x = k; let n = 0; while (used.has(x.toUpperCase())) x = `${k}${String.fromCharCode(66 + n++)}`; used.add(x.toUpperCase()); return x; };

// customers (35)
for (const stem of CUST_STEMS) T.Customer.push({ Customer: uniqueKey(stem.toUpperCase().slice(0, 8)), Name: `${stem} ${pick(CUST_WORDS)}`, Status: rnd() < 0.9 ? "Active" : "Inactive", City: pick(["Duluth", "Rochester", "Fargo", "Madison", "Sioux Falls", "Des Moines", "Boise", "Reno", "Tucson", "Omaha"]), State: pick(["MN", "ND", "WI", "SD", "IA", "ID", "NV", "AZ", "NE"]), Terms: pick(["Net 30", "Net 45", "Net 60"]), Credit_Limit: 5000 * Math.ceil(rnd() * 30) });
// vendors (35)
for (const stem of VEND_STEMS) { const [w, sup] = pick(VEND_KINDS); T.Vendor.push({ Vendor: uniqueKey(stem.toUpperCase().slice(0, 8)), Name: `${stem} ${w}`, Status: "Active", Supplies: sup, Terms: pick(["Net 30", "Net 15", "Net 45"]) }); }
// employees (45): first and last names never used together twice
const pairs = shuffle(FIRST.flatMap((f) => LAST.map((l) => [f, l]))).filter(([f, l], i, all) => all.findIndex(([a]) => a === f) === i || true);
const seenF = new Map();
for (const [f, l] of pairs) {
  if (T.Employee.length >= 45) break;
  if ((seenF.get(f) ?? 0) >= 2 || T.Employee.some((e) => e.Last_Name === l)) continue;
  seenF.set(f, (seenF.get(f) ?? 0) + 1);
  T.Employee.push({ Employee: uniqueKey(`${l.slice(0, 4)}${f[0]}`.toUpperCase()), First_Name: f, Last_Name: l, Status: rnd() < 0.92 ? "Active" : "Inactive", Type: rnd() < 0.85 ? "Regular" : "Temp", Department: pick(DEPTS), Hire_Date: day("2010-01-01", 5800), Pay_Rate: rnd() < 0.85 ? Math.round((19 + rnd() * 16) * 4) / 4 : null });
}
// work centers (12) and equipment (18)
for (const [k, d, dep] of WCS) T.Work_Center.push({ Work_Center: k, Description: d, Department: dep, Status: "Up", Status_Note: null });
const wcKeys = [...TABLES.Work_Center.rows.map((r) => r.Work_Center), ...WCS.map((w) => w[0])];
for (const [k, d] of EQUIP) T.Equipment.push({ Equipment: uniqueKey(k), Description: d, Location: pick(["Tool crib", "Quality lab", "Warehouse", "Machining bay", "Dock"]), Status: rnd() < 0.9 ? "In service" : "Out of service", Work_Center: rnd() < 0.5 ? pick(WCS)[0] : null });
// materials (45): 10 raw, 35 finished parts, one or two for each invented customer
for (const [k, d] of RAW) T.Material.push({ Material: k, Description: d, Type: "Raw", Customer: null, Unit_Price: null, Location: pick(["Rack D", "Rack E", "Rack F"]) });
const custs = T.Customer.map((c) => c.Customer);
for (let i = 0; T.Material.length < 45; i++) { const c = custs[i % custs.length]; const p = PARTS[Math.floor(rnd() * PARTS.length)]; T.Material.push({ Material: uniqueKey(`${c.slice(0, 3)}-${p.split(" ")[0].slice(0, 3).toUpperCase()}-${300 + Math.floor(rnd() * 600)}`), Description: p, Type: "Finished", Customer: c, Unit_Price: Math.round((3 + rnd() * 60) * 100) / 100, Location: null }); }
// sales orders (35) and jobs (40), numbered apart from every standard one (52xxx, 3261xxx)
const finished = T.Material.filter((m) => m.Type === "Finished");
let so = 52000;
for (let i = 0; i < 35; i++) { const m = finished[i % finished.length]; so += 3 + Math.floor(rnd() * 9); T.Sales_Order.push({ Sales_Order: so, Customer: m.Customer, Customer_PO: `${m.Customer.slice(0, 3)}${60000 + Math.floor(rnd() * 39999)}`, Order_Date: day("2026-08-01", 100), Status: pick(["Open", "Open", "Closed"]) }); }
let job = 3261000;
for (let i = 0; i < 40; i++) {
  const m = finished[Math.floor(rnd() * finished.length)];
  const sos = T.Sales_Order.filter((x) => x.Customer === m.Customer);
  job += 7 + Math.floor(rnd() * 20);
  const q = 50 * Math.ceil(rnd() * 30);
  const done = rnd() < 0.2;
  T.Job.push({ Job: job, Customer: m.Customer, Sales_Order: sos.length && rnd() < 0.8 ? pick(sos).Sales_Order : null, Part_Number: m.Material, Order_Quantity: q, Shipped_Quantity: done ? q : 0, Unit_Price: m.Unit_Price, Status: done ? "Complete" : "Active", Promised_Date: day("2026-11-15", 120), Certs_Required: rnd() < 0.3, Priority: 1 + Math.floor(rnd() * 5) });
}
// job steps (20), punches (5), purchase orders (30), maintenance tickets (5): ids from 101, apart from the standard ones
const active = T.Job.filter((j) => j.Status === "Active");
for (let i = 0; i < 20; i++) { const j = active[i % active.length]; T.Job_Operation.push({ Job_Operation: 101 + i, Job: j.Job, Sequence: 10 * (1 + T.Job_Operation.filter((x) => x.Job === j.Job).length), Work_Center: pick(WCS)[0], Status: pick(["Open", "Active", "Complete"]), Est_Hours: 1 + Math.floor(rnd() * 30) }); }
const emps = T.Employee.filter((e) => e.Status === "Active");
for (let i = 0; i < 5; i++) { const o = T.Job_Operation[i]; const d = day("2026-11-09", 5); T.Time_Punch.push({ Time_Punch: 101 + i, Employee: pick(emps).Employee, Job: o.Job, Work_Center: o.Work_Center, Punch_In: `${d}T07:00:00`, Punch_Out: `${d}T15:30:00` }); }
for (let i = 0; i < 30; i++) { const v = T.Vendor[i % T.Vendor.length]; T.Purchase_Order.push({ Purchase_Order: 101 + i, Vendor: v.Vendor, Description: pick(PO_WHAT), Order_Date: day("2026-08-01", 110), Status: pick(["Open", "Received", "Received"]), Amount: Math.round(100 + rnd() * 9000) }); }
for (let i = 0; i < 5; i++) T.Maintenance.push({ Maintenance: 101 + i, Equipment: T.Equipment[(i * 3) % T.Equipment.length].Equipment, Work_Center: null, Opened: day("2026-08-01", 100), Description: MAINT[i], Status: pick(["Open", "Closed"]) });

// referential checks
const has = (t, k) => [...TABLES[t].rows, ...T[t]].some((r) => String(Object.values(r)[0]) === String(k));
for (const j of T.Job) if (!has("Customer", j.Customer) || (j.Sales_Order && !has("Sales_Order", j.Sales_Order)) || !has("Material", j.Part_Number)) throw new Error(`job ${j.Job}`);
for (const o of T.Job_Operation) if (!has("Job", o.Job) || !has("Work_Center", o.Work_Center)) throw new Error(`step ${o.Job_Operation}`);
for (const p of T.Purchase_Order) if (!has("Vendor", p.Vendor)) throw new Error(`po ${p.Purchase_Order}`);
for (const m of T.Maintenance) if (m.Equipment && !has("Equipment", m.Equipment)) throw new Error(`ticket ${m.Maintenance}`);
for (const x of T.Time_Punch) if (!has("Employee", x.Employee) || !has("Job", x.Job) || !has("Work_Center", x.Work_Center)) throw new Error(`punch ${x.Time_Punch}`);
for (const x of T.Sales_Order) if (!has("Customer", x.Customer)) throw new Error(`so ${x.Sales_Order}`);
for (const x of T.Material) if (x.Customer && !has("Customer", x.Customer)) throw new Error(`material ${x.Material}`);
for (const x of T.Equipment) if (x.Work_Center && !has("Work_Center", x.Work_Center)) throw new Error(`equipment ${x.Equipment}`);

const out = { about: "Round six only: invented extra rows, added after the 85 standard rows in round six's own database copies. Generated by extra/gen-rows.mjs with a fixed seed. A test device, not the design.", rows: T };
writeFileSync(new URL("./extra-rows.json", import.meta.url), `${JSON.stringify(out, null, 1)}\n`);
console.log(Object.entries(T).map(([t, v]) => `${t} +${v.length} (${TABLES[t].rows.length + v.length})`).join(", "), "| added", Object.values(T).reduce((a, v) => a + v.length, 0));
