import { chromium } from "playwright";
import fs from "node:fs";
const base = "http://localhost:4173";
const routes = ["/", "/studio/", "/services/", "/services/cybersecurity/", "/lab/", "/team/", "/contact/", "/privacy/", "/terms/"];
const vps = { desktop: [1440, 900], laptop: [1280, 720], tablet: [820, 1180], mobile: [390, 844], small: [320, 640] };
const shotOn = new Set(["desktop", "mobile"]);
fs.mkdirSync("qa/screenshots", { recursive: true });
const b = await chromium.launch();
const results = [];
for (const [vn, [w, h]] of Object.entries(vps)) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: vn === "mobile" || vn === "small" });
  for (const r of routes) {
    const p = await ctx.newPage();
    const errs = [];
    p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
    p.on("pageerror", (e) => errs.push(String(e)));
    await p.goto(base + r, { waitUntil: "networkidle" });
    await p.waitForTimeout(1800);
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += h * 0.6) { await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(120); }
    await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(500);
    const ov = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    results.push({ vp: vn, route: r, overflow: ov.sw > ov.cw, sw: ov.sw, cw: ov.cw, errs });
    if (shotOn.has(vn)) await p.screenshot({ path: `qa/screenshots/${vn}-${r.replace(/\//g, "_") || "home"}.png`, fullPage: true });
    await p.close();
  }
  await ctx.close();
}
await b.close();
fs.writeFileSync("qa/results.json", JSON.stringify(results, null, 1));
const bad = results.filter((x) => x.overflow || x.errs.length);
console.log(`${results.length} checks, ${bad.length} problems`);
bad.forEach((x) => console.log(x.vp, x.route, x.overflow ? `OVERFLOW ${x.sw}>${x.cw}` : "", x.errs.join(" | ")));
