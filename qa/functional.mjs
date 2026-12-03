import { chromium } from "playwright";
const mode = process.argv[2];
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
await p.goto("http://localhost:4173/contact/", { waitUntil: "networkidle" }); await p.waitForTimeout(1500);
const out = {};
await p.click("text=Send enquiry"); await p.waitForTimeout(300);
out.emptyErrors = await p.locator("[aria-invalid=true]").count();
out.focusOnFirstInvalid = await p.evaluate(() => document.activeElement?.getAttribute("name"));
await p.fill("#name", "Test User"); await p.fill("#email", "bad"); await p.click("text=Send enquiry");
out.badEmailMsg = await p.locator("#email-e").textContent();
await p.fill("#email", "test@example.com"); await p.fill("#country", "India");
await p.selectOption("#service", "Cybersecurity"); await p.fill("#message", "We need a security review of our web app before launch.");
await p.click("text=Send enquiry"); await p.waitForTimeout(1800);
out.result = (await p.locator("[role=status],[role=alert]").first().textContent())?.slice(0, 90);
if (mode === "menu") {
  await p.goto("http://localhost:4173/", { waitUntil: "networkidle" }); await p.waitForTimeout(1500);
  await p.keyboard.press("Tab"); await p.keyboard.press("Tab"); await p.keyboard.press("Tab"); await p.keyboard.press("Tab");
  await p.keyboard.press("Enter"); await p.waitForTimeout(900);
  out.menuOpenFocus = await p.evaluate(() => document.activeElement?.textContent?.slice(0, 20));
  await p.keyboard.press("Escape"); await p.waitForTimeout(900);
  out.afterEscFocus = await p.evaluate(() => document.activeElement?.textContent?.slice(0, 10));
  await p.click("text=Menu"); await p.waitForTimeout(800); await p.click("nav[aria-label=Primary] >> text=Studio"); await p.waitForTimeout(2000);
  out.navigatedTo = p.url(); out.menuClosedAfterNav = await p.evaluate(() => !document.documentElement.classList.contains("menu-open"));
}
console.log(JSON.stringify(out, null, 1));
await b.close();
