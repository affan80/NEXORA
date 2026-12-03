import { chromium } from "playwright";
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
await p.goto("http://localhost:4173/", { waitUntil: "networkidle" }); await p.waitForTimeout(2800);
console.log("initial", await p.evaluate(() => document.documentElement.dataset.theme));
await p.click("[role=switch]"); await p.waitForTimeout(1200);
console.log("after click", await p.evaluate(() => [document.documentElement.dataset.theme, localStorage.theme, document.querySelector("[role=switch]").getAttribute("aria-checked")]));
await p.screenshot({ path: "qa/screenshots/theme-dark-hero.png" });
await p.evaluate(() => scrollTo(0, 1500)); await p.waitForTimeout(1500);
await p.screenshot({ path: "qa/screenshots/theme-dark-services.png" });
await p.reload({ waitUntil: "networkidle" }); await p.waitForTimeout(2000);
console.log("persisted", await p.evaluate(() => document.documentElement.dataset.theme));
for (const r of ["/contact/", "/team/", "/lab/", "/services/"]) { await p.goto("http://localhost:4173" + r, { waitUntil: "networkidle" }); await p.waitForTimeout(2200); await p.screenshot({ path: `qa/screenshots/theme-dark${r.replace(/\//g,"_")}.png` }); }
const m = await (await b.newContext({ viewport: { width: 390, height: 844 }, colorScheme: "dark" })).newPage();
await m.goto("http://localhost:4173/", { waitUntil: "networkidle" }); await m.waitForTimeout(2800);
console.log("mobile system-dark", await m.evaluate(() => [document.documentElement.dataset.theme, document.documentElement.scrollWidth - innerWidth]));
await m.screenshot({ path: "qa/screenshots/theme-dark-mobile.png" });
await b.close();
