import { chromium } from "playwright";
const b = await chromium.launch();
const shots=[["d",1440,900,"/","home-top",0],["d",1440,900,"/","home-services",1500],["d",1440,900,"/services/","services",0],["m",390,844,"/","home-top",0],["m",390,844,"/","home-services",1400]];
for (const [n,w,h,r,name,y] of shots){
  const p=await (await b.newContext({viewport:{width:w,height:h}})).newPage();
  await p.goto("http://localhost:4173"+r,{waitUntil:"networkidle"}); await p.waitForTimeout(2800);
  for(let s=0;s<=y;s+=300){await p.evaluate(v=>scrollTo(0,v),s);await p.waitForTimeout(80)} await p.waitForTimeout(1200);
  await p.screenshot({path:`qa/screenshots/v2-${n}-${name}.png`});
}
await b.close();
