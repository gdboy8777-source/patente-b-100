import { chromium } from "playwright";
import path from "node:path";
import { pathToFileURL } from "node:url";
const out = "/home/user/qa-shots";
const b = await chromium.launch({ args:["--use-angle=swiftshader","--enable-unsafe-swiftshader","--no-sandbox"] });
const run = async (name, w, h, fn) => {
  const ctx = await b.newContext({ viewport:{width:w,height:h} });
  const pg = await ctx.newPage();
  pg.on("pageerror", e=>console.log("ERR", name, e.message));
  await pg.goto(pathToFileURL("/tmp/repo/patente/dist/index.html").href);
  await pg.waitForTimeout(900);
  await pg.evaluate(()=>{ document.querySelectorAll("button").forEach(x=>{ if(/বাদ দাও/.test(x.textContent||"")) x.click(); }); });
  await pg.waitForTimeout(200);
  await fn(pg);
  await pg.screenshot({ path: `${out}/${name}.png` });
  await ctx.close();
};
await run("23-maestro", 390, 844, async (pg) => { await pg.evaluate(()=>window.goTo("maestro")); await pg.waitForTimeout(700); });
await run("24-maestro-bar", 390, 844, async (pg) => {
  await pg.evaluate(()=>window.goTo("maestro")); await pg.waitForTimeout(600);
  await pg.evaluate(()=>{ const b=[...document.querySelectorAll("#v-maestro button")]; const p=b.find(x=>(x.getAttribute("aria-label")||"")==="Ascolta il capitolo"); p&&p.click(); });
  await pg.waitForTimeout(1200);
  await pg.evaluate(()=>window.goTo("impara")); await pg.waitForTimeout(900);
});
await run("25-maestro-desktop", 1366, 768, async (pg) => { await pg.evaluate(()=>window.goTo("maestro")); await pg.waitForTimeout(700); });
await b.close(); console.log("ok");
