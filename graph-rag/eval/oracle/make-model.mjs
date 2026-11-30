// Writes the oracle probe's model as JSON on disk (model/classes.json, model/oracle.json, model/outline.json).
// Written by hand here as JavaScript so the call forms inside the views need no hand-escaping; run once, then frozen.
//   node graph-rag/eval/oracle/make-model.mjs
//
// classes.json  the class tree: the four roots, decision and action under event, and the 13 classes of the pipeline
//               probe's STUB_TREE with their real parents (eval/pipeline/graph.mjs). The 12 table-backed classes each
//               carry a "represented in" link to the oracle: an identity name and two views, read and write, stored
//               as opaque text in the interface's own call form with a {key} blank. Code only ever fills the blank.
// oracle.json   the one oracle node. No address, no credentials. A description, the names of the read and write
//               interfaces, and a sparse metadata tree of conventions: source, then interface (read, write), then
//               entity, then field. Written from eval/lazy/source-nodes-v2.txt, source-wide hints moved to the top.
//               A branch exists only where there is a convention to state.
// outline.json  a column outline per entity (names and types for reading; what a new row needs for writing), made
//               from test-sql/data.mjs. NOT part of the oracle's tree in the main runs: it is the extra context of
//               part C's second arm.
import { mkdirSync, writeFileSync } from "node:fs";
import { TABLES, WRITABLE } from "../../../test-sql/data.mjs";

const HERE = new URL("./", import.meta.url);
const j = (o) => JSON.stringify(o).replace(/":/g, '": ').replace(/,"/g, ', "');
const read = (entity, filter, extra = {}) => `mssql_read_records ${j({ entity, filter, ...extra })}`;
// {key} sits unquoted for a number and inside quotes for text: the quoting is the stored text's, never code's
const update = (entity, keyCol, text) => `mssql_update_record {"entity": "${entity}", "keys": {"${keyCol}": ${text ? '"{key}"' : "{key}"}}, "fields": {}}`;
const create = (entity) => `mssql_create_record {"entity": "${entity}", "data": {}}`;
const link = (table, keyCol, { text = false, moreReads = [], writes = [] } = {}) => ({
  oracle: "mssql",
  identity: `mssql:dbo_${table}`,
  views: {
    read: [read(`dbo_${table}`, text ? `${keyCol} eq '{key}'` : `${keyCol} eq {key}`), ...moreReads],
    write: writes.map((w) => (w === "update" ? update(`dbo_${table}`, keyCol, text) : create(`dbo_${table}`))),
  },
});

const classes = [
  { name: "agent", parents: [], description: "A person, an organization or an AI agent." },
  { name: "commitment", parents: [], description: "An obligation one agent has to another to do or deliver something by some time: an order, a promise, a task, a need someone must meet." },
  { name: "event", parents: [], description: "Something that happened at a time." },
  { name: "resource", parents: [], description: "Anything of value the organization controls: a machine, a vehicle, a building, material, software." },
  { name: "decision", parents: ["event"], description: "A decision someone made." },
  { name: "action", parents: ["event"], description: "Something someone did." },
  { name: "Organization", parents: ["agent"], description: "A company the shop deals with: a customer or a vendor." },
  { name: "Customer", parents: ["Organization"], description: "A company that orders parts.", represented_in: link("Customer", "Customer", { text: true }) },
  { name: "Vendor", parents: ["Organization"], description: "A company the shop buys from.", represented_in: link("Vendor", "Vendor", { text: true }) },
  { name: "Employee", parents: ["agent"], description: "A person who works at the shop.", represented_in: link("Employee", "Employee", { text: true }) },
  { name: "Job", parents: ["commitment"], description: "A production job: a quantity of a part promised to a customer by a date.", represented_in: link("Job", "Job", { moreReads: [read("dbo_Job_Operation", "Job eq {key}", { orderby: ["Sequence asc"] })], writes: ["update"] }) },
  { name: "Job Operation", parents: ["Job"], description: "One step of a job at a work center.", represented_in: link("Job_Operation", "Job_Operation", { writes: ["update", "create"] }) },
  { name: "Sales Order", parents: ["commitment"], description: "A customer's order.", represented_in: link("Sales_Order", "Sales_Order", { writes: ["update", "create"] }) },
  { name: "Purchase Order", parents: ["commitment"], description: "An order the shop placed with a vendor.", represented_in: link("Purchase_Order", "Purchase_Order", { writes: ["update", "create"] }) },
  { name: "Maintenance Issue", parents: ["event"], description: "Maintenance work or a fault on a machine or work center.", represented_in: link("Maintenance", "Maintenance", { writes: ["update", "create"] }) },
  { name: "Time Punch", parents: ["event"], description: "An employee clocking in or out.", represented_in: link("Time_Punch", "Time_Punch") },
  { name: "Equipment", parents: ["resource"], description: "A piece of equipment: a forklift, a gage set.", represented_in: link("Equipment", "Equipment", { text: true }) },
  { name: "Material", parents: ["resource"], description: "A raw material or a finished part number.", represented_in: link("Material", "Material", { text: true }) },
  { name: "Work Center", parents: ["resource"], description: "A machine or station jobs run through.", represented_in: link("Work_Center", "Work_Center", { text: true, writes: ["update"] }) },
];

const NO_CHANGES = ["Takes no changes through this interface."];
const oracle = {
  oracle: "mssql",
  description: "The shop's ERP database. The graph holds no connection to it. A node with a \"represented in\" link to this oracle stands for data there: the link's views say, in the source's own call form, how whoever holds the source's tools reads or writes it.",
  interfaces: { read: ["mssql_read_records"], write: ["mssql_update_record", "mssql_create_record"] },
  conventions: {
    source: [
      "Entity names carry the dbo_ prefix: dbo_Job, never Job.",
      "Text compares without regard to letter case.",
      "One table points at a row of another by that row's key, which is a short code or a number, never the name people say. Look the key up first.",
    ],
    read: {
      interface: [
        "Filters take eq, ne, gt, ge, lt, le, and, or, not. contains(), startswith() and endswith() are refused; match a whole value with eq.",
        "Numbers and true/false are unquoted; text is in single quotes.",
        "A date or time in a filter is written 2026-01-31T00:00:00Z, unquoted. For one day, ask for ge that day and lt the next day.",
        'Leave "after" out of a read unless a previous reply gave you a cursor to pass back; never send a placeholder such as "null" or "0".',
        'Write "select" with no spaces after the commas: "A,B,C", never "A, B, C".',
        "A guessed column name is refused. describe_entities returns entity names only: to see an entity's columns, read one row of it.",
      ],
      entities: {
        dbo_Customer: {
          entity: ["People name a customer by its company name, not by its key."],
          fields: {
            Customer: ["The key: a short upper-case code for the company, not its full name."],
            Name: ['The company\'s name as written on paperwork; it can be longer than what people say on the floor. If you have only part of a name, or eq on Name finds nothing, read the table with "select": "Customer,Name" and no filter, then pick the row.'],
          },
        },
        dbo_Vendor: {
          entity: ["People name a vendor by its company name, not by its key."],
          fields: {
            Vendor: ["The key: a short upper-case code for the supplier, not its full name."],
            Name: ["The supplier's name; it can be longer than what people say on the floor. If you have only part of a name, read the table with no filter and pick the row."],
            Supplies: ["A few words on what we buy from them. It is free text and cannot be searched inside."],
          },
        },
        dbo_Employee: {
          entity: ["There is no Name column: filter on First_Name, Last_Name or both.", "Two people can share a name. When more than one row comes back, look at Status and Hire_Date before picking one."],
          fields: { Employee: ["The key: a short upper-case code for the person, not their name."] },
        },
        dbo_Work_Center: {
          entity: ["If eq on the key finds nothing, read the table with no filter (it is short) and pick the row."],
          fields: { Work_Center: ["The key: the station's name exactly as the floor writes it, in upper case. A space or hyphen inside it matters."], Description: ["What kind of machine or station it is."] },
        },
        dbo_Equipment: {
          entity: ["People name an item by what it is, not by its code. Read the table with no filter (it is short) and pick the row by Description."],
          fields: {
            Equipment: ["The key: a short upper-case code for the item."],
            Description: ["What the item is, in a few words (the maker's name is here when there is one)."],
            Work_Center: ["The work center it belongs to, as dbo_Work_Center.Work_Center writes it."],
          },
        },
        dbo_Material: {
          entity: ['When you have a nickname or part of a description and not the id, read the table with "select": "Material,Description" and no filter, then pick the row.'],
          fields: {
            Material: ["The key: the part number or stock id, in upper case with hyphens."],
            Description: ["What it is; a part's nickname on the floor is usually a word from here."],
            Customer: ["For a finished part, the customer's code as dbo_Customer.Customer holds it."],
          },
        },
        dbo_Sales_Order: {
          entity: ["To find a customer's orders, look the customer's code up in dbo_Customer first, then filter Customer eq '<code>'."],
          fields: {
            Sales_Order: ["The key: our own order number, a whole number. It is not the customer's PO number."],
            Customer_PO: ["The customer's own PO number. It is text even when it looks like a number: Customer_PO eq '70001'."],
            Customer: ["The customer's code as dbo_Customer.Customer holds it, not the company's name."],
          },
        },
        dbo_Job: {
          entity: ["To find a customer's jobs, look the customer's code up in dbo_Customer first, then filter Customer eq '<code>'."],
          fields: {
            Job: ["The key: the job number as people say it, a whole number."],
            Customer: ["The customer's code as dbo_Customer.Customer holds it, not the company's name."],
            Sales_Order: ["The order the job belongs to, as dbo_Sales_Order.Sales_Order."],
            Part_Number: ["The part's id as dbo_Material.Material holds it."],
          },
        },
        dbo_Job_Operation: {
          entity: ["Nobody knows a step by its key. Read the job's steps with Job eq <number>, pick the step by Work_Center or Sequence, then use its Job_Operation as the key."],
          fields: {
            Job_Operation: ["The key: a whole number given by the database; it means nothing on the floor."],
            Sequence: ["The step's place in the order of work; a lower number runs first, and steps are numbered in tens."],
            Work_Center: ["The station's name exactly as dbo_Work_Center.Work_Center writes it."],
            Status: ["Open is not started, Active is where the job is now."],
          },
        },
        dbo_Time_Punch: {
          entity: ["To find a person's punches, look their code up in dbo_Employee first, then filter Employee eq '<code>'."],
          fields: { Time_Punch: ["The key: a whole number given by the database; it means nothing on the floor."], Punch_Out: ["Empty while the person is still clocked in."] },
        },
        dbo_Purchase_Order: {
          entity: ["To find the order for something, filter by Vendor or Status, or read the table with no filter, and pick the row by its Description."],
          fields: {
            Purchase_Order: ["The key: our PO number, a whole number given by the database."],
            Vendor: ["The vendor's code as dbo_Vendor.Vendor holds it, not the supplier's name."],
            Description: ["What was ordered, in a line. It is free text and cannot be searched inside."],
          },
        },
        dbo_Maintenance: {
          entity: ["To find a ticket, filter by Work_Center, Equipment or Status and pick the row by its Description."],
          fields: {
            Maintenance: ["The key: the ticket number, a whole number given by the database."],
            Equipment: ["The item's code as dbo_Equipment.Equipment holds it, when the ticket is about a piece of equipment."],
            Work_Center: ["The station's name as dbo_Work_Center.Work_Center writes it, when the ticket is about a machine or station."],
            Description: ["The problem or the work done. It is free text and cannot be searched inside."],
          },
        },
      },
    },
    write: {
      interface: ['In a new or changed row a date is the string "2026-01-31".', "A change names the row in \"keys\" and gives only the fields that change in \"fields\"."],
      entities: {
        dbo_Customer: { entity: NO_CHANGES },
        dbo_Vendor: { entity: NO_CHANGES },
        dbo_Employee: { entity: NO_CHANGES },
        dbo_Equipment: { entity: NO_CHANGES },
        dbo_Material: { entity: NO_CHANGES },
        dbo_Time_Punch: { entity: NO_CHANGES },
        dbo_Work_Center: { entity: ["Rows can be changed. New rows are not accepted."], fields: { Status: ["One of Up, Down."], Status_Note: ["Why it is down, or until when."] } },
        dbo_Job: {
          entity: ["Rows can be changed. New rows are not accepted."],
          fields: { Status: ["One of Active, Hold, Complete, Closed. A job that has shipped in full is Complete."], Certs_Required: ["true or false, unquoted."], Promised_Date: ["The due date promised to the customer."] },
        },
        dbo_Job_Operation: {
          entity: ["Rows can be changed and added. The key is numbered for you: never give it in a new row."],
          fields: { Status: ["One of Open, Active, Complete."], Work_Center: ["The station's name exactly as dbo_Work_Center.Work_Center writes it."] },
        },
        dbo_Sales_Order: {
          entity: ["Rows can be changed and added. The key is not numbered for you: a new row must give a number that is not in use (read the highest and add one)."],
          fields: { Status: ["One of Open, Shipped, Closed."], Customer: ["The customer's code as dbo_Customer.Customer holds it, not the company's name."] },
        },
        dbo_Purchase_Order: {
          entity: ["Rows can be changed and added. The key is numbered for you: never give it in a new row.", "For a new row, look the vendor's code up in dbo_Vendor first."],
          fields: { Status: ["One of Open, Received, Closed. An order that has come in is Received."] },
        },
        dbo_Maintenance: {
          entity: ["Rows can be changed and added. The key is numbered for you: never give it in a new row.", "A ticket about a piece of equipment gives Equipment (look its code up in dbo_Equipment); one about a machine gives Work_Center."],
          fields: { Status: ["One of Open, Closed. Work that is already done is Closed."] },
        },
      },
    },
  },
};

// the column outline (part C's second arm only): what a structural subtree would hold, for reading and for writing
const typeOf = (c) => (/^int/.test(c.type) ? "whole number" : /^decimal/.test(c.type) ? "decimal" : c.type === "bit" ? "true or false" : c.type === "date" ? "date" : /^datetime/.test(c.type) ? "date and time" : "text");
const outline = Object.fromEntries(
  Object.entries(TABLES).map(([table, t]) => {
    const actions = WRITABLE[table] ?? [];
    const cols = t.columns.map((c) => `${c.name} (${typeOf(c)}${c.key ? ", the key" : ""}${c.nullable ? ", may be empty" : ""})`);
    const needs = t.columns.filter((c) => !c.nullable && !c.identity).map((c) => c.name);
    return [`dbo_${table}`, { read: [`Columns: ${cols.join("; ")}.`], write: actions.includes("create") ? [`A new row needs: ${needs.join(", ")}.${t.columns.some((c) => c.identity) ? " The key is given by the database." : ""}`] : actions.includes("update") ? ["Any column but the key can be changed."] : [] }];
  }),
);

mkdirSync(new URL("model/", HERE), { recursive: true });
const out = (f, v) => writeFileSync(new URL(`model/${f}`, HERE), `${JSON.stringify(v, null, 2)}\n`);
out("classes.json", { classes });
out("oracle.json", oracle);
out("outline.json", outline);
console.log(`model: ${classes.length} classes (${classes.filter((c) => c.represented_in).length} with a "represented in" link), 1 oracle, outline for ${Object.keys(outline).length} entities`);
