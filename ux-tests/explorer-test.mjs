// The Explore page in a headless browser on a test stack, as one person: search, a class, two expands, a note's panel, the
// direct link reloaded, going back. The same clicks for everyone; what is on the picture is written out at each step.
// The stand-in for the sign-in proxy is graph-pages-test.mjs's: it needs the proxy's secret file.
//   env: USER_NAME, PROXY_SECRET_FILE, PAGES (http://graph-rag:8001), OUT, DARK=1, WIDTH, LINKS (ids to open by address)
import { readFileSync } from "node:fs";
import http from "node:http";
import { chromium } from "playwright";

const { USER_NAME = "admin", PROXY_SECRET_FILE, PAGES = "http://graph-rag:8001", OUT = "/out", DARK, WIDTH = "1440" } = process.env;
const secret = readFileSync(PROXY_SECRET_FILE, "utf8").trim();
const to = new URL(PAGES);
const failed = [];
await new Promise((ok) => http.createServer((q, r) => {
  const up = http.request({ host: to.hostname, port: to.port, method: q.method, path: q.url, headers: { ...q.headers, "x-authentik-username": USER_NAME, "x-gw-pages-proxy": secret } }, (a) => {
    if (a.statusCode >= 400) failed.push(`${a.statusCode} ${q.method} ${q.url.slice(0, 120)}`);
    if (q.method !== "GET") failed.push(`a change was sent: ${q.method} ${q.url}`);
    r.writeHead(a.statusCode, a.headers);
    a.pipe(r);
  });
  up.on("error", () => r.destroy());
  q.pipe(up);
}).listen(9100, "127.0.0.1", ok));
const HOME = "http://127.0.0.1:9100/graph/#explore";

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: Number(WIDTH), height: 900 }, colorScheme: DARK ? "dark" : "light" });
const page = await context.newPage();
page.on("console", (m) => ["error", "warning"].includes(m.type()) && console.log("CONSOLE:", m.text().slice(0, 300)));
page.on("pageerror", (e) => console.log("PAGE ERROR:", e.message.slice(0, 300)));

const things = () => page.evaluate(() => { const cy = document.querySelector('[role="img"][aria-label^="Picture"]')?._cyreg?.cy; return cy ? cy.nodes().map((n) => ({ id: n.id(), kind: n.data("kind"), label: n.data("thing").label, ...n.renderedPosition() })) : []; });
const settled = async () => { await page.waitForFunction(() => !/Loading/.test(document.querySelector('[aria-live="polite"]')?.textContent ?? "Loading")); await page.waitForTimeout(450); };
const drawn = (n) => page.waitForFunction((k) => (document.querySelector('[role="img"][aria-label^="Picture"]')?._cyreg?.cy?.nodes().length ?? 0) > k, n, { timeout: 15000 });
const box = () => page.locator('[role="img"][aria-label^="Picture"]').boundingBox();
const at = async (label, kind) => { const n = (await things()).find((x) => x.label === label && (!kind || x.kind === kind)); if (!n) return null; const b = await box(); return [b.x + n.x, b.y + n.y]; };
/** press a button if it can be pressed */
const press = async (name) => { const b = page.getByRole("button", { name, exact: true }); if (await b.isEnabled().catch(() => false)) { await b.click(); await settled(); } };
let step = 0;
const tell = async (what) => {
  const l = await things();
  const by = (k) => l.filter((x) => x.kind === k).map((x) => x.label).sort().join(" | ");
  console.log(`\n${++step}. ${what}\n   on the picture (${l.length}): classes: ${by("class") || "-"}\n     things: ${by("thing") || "-"}\n     notes: ${by("note") || "-"}\n     documents: ${by("document") || "-"}`);
  await page.screenshot({ path: `${OUT}/${USER_NAME}${DARK ? "-dark" : ""}${WIDTH === "1440" ? "" : `-w${WIDTH}`}-${step}.png` });
};
const panel = async () => (await page.locator("aside").innerText()).replace(/\s+/g, " ").slice(0, 700);
const search = async (q) => { await page.getByPlaceholder("Search names and notes").fill(q); await page.waitForTimeout(700); return (await page.locator('input[type="search"]').locator("xpath=ancestor::div[2]").innerText()).split("\n").slice(2).join(" / ").slice(0, 700); };
const pick = async (label) => { const b = page.locator("div.overflow-y-auto button", { hasText: label }).first(); if (!(await b.count())) return false; await b.click(); await settled(); return true; };
const expand = async (label, kind) => {
  const before = (await things()).length;
  const p = await at(label, kind);
  if (!p) return console.log(`   ${label} is not on the picture`);
  const t0 = Date.now();
  await page.mouse.dblclick(...p);
  await drawn(before).then(() => console.log(`   expand of ${label}: ${Date.now() - t0} ms`), () => console.log(`   expand of ${label}: nothing more to add`));
  await settled();
};

const t0 = Date.now();
await page.goto(HOME);
await drawn(0);
console.log(`${USER_NAME}: time to the first picture ${Date.now() - t0} ms`);
await settled();
await tell("opened: all classes");
console.log(`   search "mill": ${await search("mill")}`);
await tell('searched "mill"');
console.log(`   picked Harbuck lathe from a search: ${(await search("Harbuck lathe"), await pick("Harbuck lathe"))}`);
await tell("Harbuck lathe, from the search");
console.log(`   panel: ${await panel()}`);
await page.getByPlaceholder("Search names and notes").fill("");
await page.waitForTimeout(300);
await press("Clear");
await pick("Machine");
await tell("the class Machine, from the class list");
console.log(`   panel: ${await panel()}`);
await expand("Harbuck lathe", "thing");
await tell("expanded Harbuck lathe");
await expand("Osk", "thing");
await tell("expanded Osk");
const note = (await things()).filter((x) => x.kind === "note").sort((a, b) => a.label.localeCompare(b.label))[0];
if (note) {
  const p = await at(note.label, "note");
  await page.mouse.click(...p);
  await page.waitForTimeout(900);
  await tell(`opened the note "${note.label}"`);
  console.log(`   panel: ${await panel()}`);
  const link = page.url();
  await page.reload();
  await drawn(0);
  await settled();
  await tell(`reloaded ${new URL(link).hash}`);
  console.log(`   the note is open again: ${(await panel()).includes(note.label)}`);
  const n = (await things()).length;
  await press("Add connections");
  const more = (await things()).length;
  await press("Back one step");
  console.log(`   back one step: ${n} then ${more} then ${(await things()).length}`);
}
// the rest of what the page does: a document, hovering and clicking a listed connection, fold, take off, clear
const count = async () => (await things()).length;
await press("Clear");
await search("Explored Work_Center");
if (await pick("Explored: Work_Center")) { await tell("a document, from the search"); console.log(`   panel: ${await panel()}`); }
await page.getByPlaceholder("Search names and notes").fill("");
await page.waitForTimeout(300);
await press("Clear");
await pick("agent");
await tell("the class agent");
const rows = page.locator("aside section ul button");
await rows.last().hover();
await page.waitForTimeout(200);
await tell("the pointer on the last listed connection");
const a = await count();
await rows.last().click();
await settled();
await page.waitForTimeout(500);
await tell("clicked it: chosen, and on the picture");
const b = await count();
await press("Add connections");
const c = await count();
await press("Fold");
const d = await count();
await press("Take off");
console.log(`   on the picture: ${a}, a listed one clicked ${b}, its connections added ${c}, folded ${d}, taken off ${await count()}`);
await page.getByRole("link", { name: "Shared access", exact: true }).click();
await page.waitForTimeout(500);
await page.getByRole("link", { name: "Explore", exact: true }).click();
await page.waitForTimeout(1200);
console.log(`   left for another page and came back: ${await count()}`);
for (const link of (process.env.LINKS ?? "").split(",").filter(Boolean)) {
  await page.goto("about:blank");
  await page.goto(`${HOME}/${link}`);
  await drawn(0);
  await settled();
  console.log(`   a link to ${link}: ${(await page.getByRole("alert").allInnerTexts()).join(" ") || `opens: ${(await panel()).slice(0, 80)}`}`);
}
console.log(`\nfailed requests: ${failed.join("; ") || "none"}`);
await browser.close();
process.exit(0);
