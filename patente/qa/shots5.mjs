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
await run("28-regole", 390, 844, async (pg) => {
  await pg.evaluate(()=>window.goTo("maestro")); await pg.waitForTimeout(600);
  await pg.evaluate(()=>{ const b=[...document.querySelectorAll("#v-maestro button")].find(x=>/নিয়ম/.test(x.textContent||"")&&x.className.includes("rounded-full")); b&&b.click(); });
  await pg.waitForTimeout(500);
});
await run("29-una-sola-traccia", 390, 844, async (pg) => {
  await pg.evaluate(()=>window.goTo("maestro")); await pg.waitForTimeout(600);
  await pg.evaluate(()=>{ const b=[...document.querySelectorAll("#v-maestro button")].find(x=>/নিয়ম/.test(x.textContent||"")&&x.className.includes("rounded-full")); b&&b.click(); });
  await pg.waitForTimeout(400);
  await pg.evaluate(()=>{ const b=[...document.querySelectorAll('#v-maestro button[aria-label="Ascolta il capitolo"]')]; b[1]&&b[1].click(); });
  await pg.waitForTimeout(900);
  await pg.evaluate(()=>{ const b=[...document.querySelectorAll('#v-maestro button')].find(x=>(x.getAttribute("aria-label")==="Elenco capitoli")); b&&b.click(); });
  await pg.waitForTimeout(500);
});
await b.close(); console.log("ok");
