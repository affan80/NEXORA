// Usage: node qa/snap.mjs <route> <name> [width] [height] [theme]
import { chromium } from "playwright";
const [route = "/", name = "snap", w = "1440", h = "900", theme = "light"] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: process.env.CHROME });
const ctx = await b.newContext({ viewport: { width: +w, height: +h }, colorScheme: theme });
const p = await ctx.newPage();
const errs = [];
p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
p.on("pageerror", (e) => errs.push(String(e)));
await p.goto("http://localhost:4173" + route, { waitUntil: "networkidle" });
await p.waitForTimeout(2200);
await p.screenshot({ path: `${process.env.OUT}/${name}-top.png` });
const H = await p.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < H; y += +h * 0.5) { await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(150); }
if (process.env.Y) { await p.evaluate((y) => window.scrollTo(0, y), +process.env.Y); await p.waitForTimeout(900); await p.screenshot({ path: `${process.env.OUT}/${name}-y.png` }); }
await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(600);
await p.screenshot({ path: `${process.env.OUT}/${name}-full.png`, fullPage: true });
console.log(JSON.stringify({ route, H, overflow: await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), errs }));
await b.close();
