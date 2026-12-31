// The graph pages and the web app in a headless browser, on a test stack. A small proxy in this process stands in for
// the organization's sign-in proxy: it adds the signed-in person's name and, for graph-rag's pages, the proxy secret
// read from PROXY_SECRET_FILE (never printed). Not a way in anywhere else: it needs that file.
//   env: USER_NAME, PROXY_SECRET_FILE, APP (http://gwarestrin:3000), PAGES (http://graph-rag:8001), OUT, ONLY=app
import { readFileSync } from "node:fs";
import http from "node:http";
import net from "node:net";
import { chromium } from "playwright";

const { USER_NAME = "admin", PROXY_SECRET_FILE, APP = "http://gwarestrin:3000", PAGES = "http://graph-rag:8001", OUT = "/out", ONLY } = process.env;
const secret = ONLY === "app" ? "" : readFileSync(PROXY_SECRET_FILE, "utf8").trim();
const seen = [];
const front = (port, target, add) => {
  const to = new URL(target);
  const s = http.createServer((q, r) => {
    const up = http.request({ host: to.hostname, port: to.port, method: q.method, path: q.url, headers: { ...q.headers, ...add } }, (a) => {
      seen.push(`${a.statusCode} ${q.method} ${q.url}`);
      r.writeHead(a.statusCode, a.headers);
      a.pipe(r);
    });
    up.on("error", (e) => (seen.push(`ERR ${q.method} ${q.url} ${e.message}`), r.destroy()));
    q.pipe(up);
  });
  s.on("upgrade", (q, sock) => {
    const up = net.connect(Number(to.port), to.hostname, () => {
      up.write(`${q.method} ${q.url} HTTP/1.1\r\n${Object.entries({ ...q.headers, ...add }).map(([k, v]) => `${k}: ${v}`).join("\r\n")}\r\n\r\n`);
      up.pipe(sock).pipe(up);
    });
    up.on("error", () => sock.destroy());
    sock.on("error", () => up.destroy());
  });
  return new Promise((ok) => s.listen(port, "127.0.0.1", ok));
};
await front(9101, APP, { "x-authentik-username": USER_NAME });
if (ONLY !== "app") await front(9100, PAGES, { "x-authentik-username": USER_NAME, "x-gw-pages-proxy": secret });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } });
page.on("console", (m) => m.type() === "error" && console.log("CONSOLE ERROR:", m.text().slice(0, 300)));
page.on("pageerror", (e) => console.log("PAGE ERROR:", e.message.slice(0, 300)));
const report = (what) => {
  const bad = seen.filter((l) => !/^(2|3)/.test(l));
  console.log(`${what}: ${seen.length} requests, ${bad.length} failed${bad.length ? `: ${[...new Set(bad)].join("; ")}` : ""}`);
  console.log("  api:", [...new Set(seen.filter((l) => l.includes("/api/")).map((l) => l.replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g, ":id")))].join(", "));
  seen.length = 0;
};

if (ONLY !== "app") {
  await page.goto("http://127.0.0.1:9100/graph/", { waitUntil: "networkidle" });
  const tabs = await page.locator('nav[aria-label="graph pages"] a').allInnerTexts();
  console.log("tabs:", tabs.join(" | "));
  for (const t of tabs) {
    await page.getByRole("link", { name: t, exact: true }).click();
    await page.waitForTimeout(2500);
    const id = t.toLowerCase().replace(/ /g, "-");
    await page.screenshot({ path: `${OUT}/${USER_NAME}-${id}.png`, fullPage: true });
    console.log(`-- ${t}: ${(await page.locator("main").innerText()).replace(/\s+/g, " ").slice(0, 260)}`);
  }
  report("graph pages");
  // one change made through the page itself: the default profile gets a name
  await page.getByRole("link", { name: "Where agents work", exact: true }).click();
  await page.waitForTimeout(1500);
  const card = page.locator("main li", { hasText: /default/i }).first();
  if (await card.count()) {
    await card.getByRole("button", { name: "Change" }).click();
    await page.locator("#pl-label").fill("Default (named in the browser)");
    await page.getByRole("button", { name: "Save" }).click();
    await page.waitForTimeout(1500);
    console.log("after saving:", (await page.locator("main").innerText()).replace(/\s+/g, " ").slice(0, 300));
    report("one change");
  }
}

await page.goto("http://127.0.0.1:9101/", { waitUntil: "load" });
await page.waitForTimeout(5000);
const body = await page.locator("body").innerText();
console.log("lines of the web app that say graph, approvals or shared access:", JSON.stringify(body.split("\n").filter((l) => /graph|approvals|shared access/i.test(l))));
await page.screenshot({ path: `${OUT}/${USER_NAME}-app${ONLY === "app" ? "-alone" : ""}.png` });
const edit = page.getByRole("button", { name: /edit agent profile Default/i });
if (await edit.count()) {
  await edit.first().click({ force: true });
  await page.waitForTimeout(1500);
  console.log("profile editor sections:", (await page.locator("h3").allInnerTexts()).join(" | "));
}
await page.goto("http://127.0.0.1:9101/", { waitUntil: "load" });
await page.waitForTimeout(2500);
const agent = page.locator('nav[aria-label="agents"] li button', { hasText: process.env.AGENT ?? "dcp3 alone" }).first();
if (await agent.count()) {
  await agent.click();
  await page.waitForTimeout(2500);

  const tools = page.locator("button", { hasText: /^\s*\d+ tools?\s*$/i }).first();
  if (await tools.count()) await tools.click();
  await page.waitForTimeout(2500);
  console.log("page links in the Tools drawer:", JSON.stringify(await page.locator('a:has-text("Open page")').evaluateAll((l) => l.map((a) => [a.getAttribute("href"), a.target, a.rel]))));
  await page.screenshot({ path: `${OUT}/${USER_NAME}-app-tools${ONLY === "app" ? "-alone" : ""}.png` });
}
report("web app");
await browser.close();
process.exit(0);
