import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
const b = await chromium.launch({ args:["--no-sandbox"] });
const pg = await b.newPage({ viewport:{width:390,height:844} });
await pg.goto(pathToFileURL("/tmp/repo/patente/dist/index.html").href);
await pg.waitForTimeout(900);
await pg.evaluate(()=>{ document.querySelectorAll("button").forEach(x=>{ if(/বাদ দাও/.test(x.textContent||"")) x.click(); }); });
await pg.evaluate(()=>window.goTo("maestro")); await pg.waitForTimeout(400);
// rispondo a due regole diverse, con errori, per popolare la classifica
await pg.evaluate(async ()=>{
  const tab=[...document.querySelectorAll("#v-maestro button")].find(b=>/18/.test(b.textContent||"")&&b.className.includes("rounded-full")); tab&&tab.click();
  await new Promise(r=>setTimeout(r,350));
  const btns=[...document.querySelectorAll("#v-maestro button")].filter(b=>/৩টা চেক প্রশ্ন/.test(b.textContent||""));
  for (const bn of btns.slice(0,3)) {
    bn.click(); await new Promise(r=>setTimeout(r,300));
    const opts=[...document.querySelectorAll("#v-maestro button")].filter(b=>b.className.includes("text-left")&&b.className.includes("rounded-[8px]"));
    const tail = opts.slice(-9);
    [0,3,6].forEach(i=>{ if(tail[i]) tail[i].click(); });
    await new Promise(r=>setTimeout(r,200));
  }
});
await pg.waitForTimeout(600);
await pg.evaluate(()=>window.scrollTo(0,0));
await pg.screenshot({ path:"/home/user/qa-shots/35-durwol-niyom.png" });
await b.close(); console.log("ok");
