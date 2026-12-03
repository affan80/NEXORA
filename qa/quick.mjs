import { chromium } from "playwright";
const b = await chromium.launch();
for (const [n,w,h] of [["small",320,640],["mobile",390,844]]) {
  const p = await (await b.newContext({ viewport:{width:w,height:h} })).newPage();
  for (const r of ["/services/","/services/mobile-app-development/","/team/","/"]) {
    await p.goto("http://localhost:4173"+r,{waitUntil:"networkidle"}); await p.waitForTimeout(1600);
    console.log(n,r,await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth));
  }
}
const d = await (await b.newContext({ viewport:{width:1440,height:900} })).newPage();
await d.goto("http://localhost:4173/",{waitUntil:"networkidle"}); await d.waitForTimeout(3200);
await d.screenshot({path:"qa/screenshots/hero-desktop-viewport.png"});
await d.click("text=Menu"); await d.waitForTimeout(1500);
await d.screenshot({path:"qa/screenshots/menu-desktop-viewport.png"});
await b.close();
