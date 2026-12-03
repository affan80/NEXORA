// Visual QA against the static build (npx serve out -l 4173).
// Usage: node qa/snap.mjs <route> <name> [width] [height] [theme dark|light]
// Env:   OUT=<dir> (required)  CHROME=<path to Chrome> (optional)
//        Y="0.2,0.5,2400"  extra shots: fractions of the scrollable height, or px
//        WAIT=ms (first shot delay, default 2600)  BOOT=1 keep the boot sequence  FULL=1 full-page shot
//        HOVER="x,y" move the mouse there before each extra shot
import { chromium } from "playwright";

const [route = "/", name = "snap", w = "1440", h = "900", theme = "dark"] = process.argv.slice(2);
const out = process.env.OUT;
const b = await chromium.launch({
  executablePath: process.env.CHROME || undefined,
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
});
const ctx = await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
await ctx.addInitScript(([t, boot]) => {
  try { localStorage.setItem("theme", t); if (!boot) sessionStorage.setItem("nx-boot", "1"); } catch {}
}, [theme, !!process.env.BOOT]);
const p = await ctx.newPage();
const errs = [];
p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
p.on("pageerror", (e) => errs.push(String(e)));
await p.goto("http://localhost:4173" + route, { waitUntil: "networkidle" });
await p.waitForTimeout(+(process.env.WAIT || 2600));
await p.screenshot({ path: `${out}/${name}-0.png` });

const ys = (process.env.Y || "").split(",").filter(Boolean);
let i = 1;
for (const y of ys) {
  await p.evaluate((v) => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const to = v <= 1 ? v * max : v;
    if (window.__lenis) window.__lenis.scrollTo(to, { immediate: true, force: true }); else window.scrollTo(0, to);
  }, +y);
  await p.waitForTimeout(1500);
  if (process.env.HOVER) { const [hx, hy] = process.env.HOVER.split(",").map(Number); await p.mouse.move(hx - 40, hy - 10); await p.mouse.move(hx, hy, { steps: 8 }); await p.waitForTimeout(900); }
  await p.screenshot({ path: `${out}/${name}-${i++}.png` });
}
if (process.env.FULL) {
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += +h * 0.5) { await p.evaluate((v) => window.scrollTo(0, v), y); await p.waitForTimeout(120); }
  await p.screenshot({ path: `${out}/${name}-full.png`, fullPage: true });
}
const H = await p.evaluate(() => document.documentElement.scrollHeight);
console.log(JSON.stringify({ route, name, H, overflow: await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), errs }));
await b.close();
