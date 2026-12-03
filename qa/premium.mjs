import { chromium } from "playwright";
const b = await chromium.launch();
const shots = [
 ["light-hero",1440,900,"/","light",0],["dark-hero",1440,900,"/","dark",0],
 ["light-process",1440,900,"/","light",2300],["dark-services",1440,900,"/services/","dark",0],
 ["light-team",1440,900,"/team/","light",700],["light-contact",1440,900,"/contact/","light",0],
 ["light-mobile",390,844,"/","light",0],["dark-mobile",390,844,"/","dark",0]];
for (const [n,w,h,r,th,y] of shots){
  const ctx=await b.newContext({viewport:{width:w,height:h}});
  await ctx.addInitScript(t=>localStorage.setItem("theme",t),th);
  const p=await ctx.newPage();
  await p.goto("http://localhost:4173"+r,{waitUntil:"networkidle"}); await p.waitForTimeout(4200);
  for(let s=0;s<=y;s+=300){await p.evaluate(v=>scrollTo(0,v),s);await p.waitForTimeout(90)} await p.waitForTimeout(1300);
  await p.screenshot({path:`qa/screenshots/p-${n}.png`});
}
await b.close();
