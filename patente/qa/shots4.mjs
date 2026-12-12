import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
const out = "/home/user/qa-shots";
const b = await chromium.launch({ args:["--use-angle=swiftshader","--enable-unsafe-swiftshader","--no-sandbox"] });
const run = async (name, w, h, fn) => {
  const ctx = await b.newContext({ viewport:{width:w,height:h} });
  const pg = await ctx.newPage();
  await pg.goto(pathToFileURL("/tmp/repo/patente/dist/index.html").href);
  await pg.waitForTimeout(900);
  await pg.evaluate(()=>{ document.querySelectorAll("button").forEach(x=>{ if(/বাদ দাও/.test(x.textContent||"")) x.click(); }); });
  await pg.waitForTimeout(200); await fn(pg);
  await pg.screenshot({ path: `${out}/${name}.png` }); await ctx.close();
};
await run("26-maestro-10", 390, 844, async (pg) => { await pg.evaluate(()=>window.goTo("maestro")); await pg.waitForTimeout(700); });
await run("27-lezione-audio", 390, 844, async (pg) => { await pg.evaluate(()=>window.goTo("impara",{n:7})); await pg.waitForTimeout(800); });
await b.close(); console.log("ok");
