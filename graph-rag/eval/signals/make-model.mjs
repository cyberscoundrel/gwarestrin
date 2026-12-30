// Writes the signals probe's model as JSON on disk (model/classes.json, model/oracles.json). Run once, then frozen.
//   node graph-rag/eval/signals/make-model.mjs
//
// classes.json   the class tree of the first probe (four roots, decision and action under event, the 13 classes of
//                the pipeline probe's tree). A class is only a class here: it carries no relationship to an oracle
//                and no view. Nothing is declared up front about where a class's instances are represented.
// oracles.json   three oracle nodes. An oracle is its own kind of node, beside class, instance and section; it is not
//                a class and not under a root. Each has a description, the names of its read and write interfaces,
//                and a metadata tree of conventions (source, then interface, then entity, then field). No address,
//                no credentials, no view. The 12 tables of the synthetic database are split into three disjoint sets:
//                  production  jobs, their operations, work centers, equipment, materials, maintenance
//                  people      employees, time punches
//                  trade       customers, vendors, sales orders, purchase orders
//                The conventions are the first probe's (eval/oracle/model/oracle.json), divided by entity, with each
//                oracle's own interface names; one line is added to each saying which other oracle holds a table that
//                its conventions point at.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const HERE = new URL("./", import.meta.url);
const first = JSON.parse(readFileSync(new URL("../oracle/model/oracle.json", HERE), "utf8"));
const firstClasses = JSON.parse(readFileSync(new URL("../oracle/model/classes.json", HERE), "utf8")).classes;

const SPLIT = {
  production: {
    description: "The shop-floor side of the shop's ERP data: production jobs and the steps of each job, the machines and stations jobs run through, pieces of equipment, materials and part numbers, and maintenance tickets.",
    entities: ["dbo_Job", "dbo_Job_Operation", "dbo_Work_Center", "dbo_Equipment", "dbo_Material", "dbo_Maintenance"],
  },
  people: {
    description: "The personnel side of the shop's ERP data: the people who work at the shop, and their clock punches.",
    entities: ["dbo_Employee", "dbo_Time_Punch"],
  },
  trade: {
    description: "The buying and selling side of the shop's ERP data: the companies the shop sells to and the companies it buys from, the orders customers place, and the purchase orders the shop places with vendors.",
    entities: ["dbo_Customer", "dbo_Vendor", "dbo_Sales_Order", "dbo_Purchase_Order"],
  },
};
const owner = Object.fromEntries(Object.entries(SPLIT).flatMap(([o, v]) => v.entities.map((e) => [e, o])));
const pickEntities = (side, entities) => Object.fromEntries(entities.filter((e) => first.conventions[side].entities[e]).map((e) => [e, first.conventions[side].entities[e]]));

const oracles = Object.entries(SPLIT).map(([name, v]) => {
  // the tables of another oracle that this oracle's conventions name
  const text = JSON.stringify([pickEntities("read", v.entities), pickEntities("write", v.entities)]);
  const elsewhere = Object.entries(owner).filter(([e, o]) => o !== name && text.includes(e));
  const byOracle = {};
  for (const [e, o] of elsewhere) (byOracle[o] ??= []).push(e);
  return {
    oracle: name,
    description: v.description,
    interfaces: { read: [`${name}_describe_entities`, `${name}_read_records`], write: [`${name}_update_record`, `${name}_create_record`] },
    conventions: {
      source: [
        ...first.conventions.source,
        ...(Object.keys(byOracle).length ? [`A table named here that this data source does not hold belongs to another: ${Object.entries(byOracle).map(([o, es]) => `${es.join(", ")} to ${o}`).join("; ")}.`] : []),
      ],
      read: { interface: first.conventions.read.interface, entities: pickEntities("read", v.entities) },
      write: { interface: first.conventions.write.interface, entities: pickEntities("write", v.entities) },
    },
  };
});
const classes = firstClasses.map(({ name, parents, description }) => ({ name, parents, description }));

mkdirSync(new URL("model/", HERE), { recursive: true });
writeFileSync(new URL("model/classes.json", HERE), `${JSON.stringify({ classes }, null, 2)}\n`);
writeFileSync(new URL("model/oracles.json", HERE), `${JSON.stringify({ oracles, tables: owner }, null, 2)}\n`);
console.log(`model: ${classes.length} classes (none carries a relationship to an oracle); ${oracles.length} oracles: ${oracles.map((o) => `${o.oracle} (${Object.keys(o.conventions.read.entities).length} entities)`).join(", ")}`);
