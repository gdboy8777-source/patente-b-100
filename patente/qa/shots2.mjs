import { chromium } from "playwright";
import path from "node:path"; import { fileURLToPath, pathToFileURL } from "node:url";
import fs from "node:fs";
const here = path.dirname(fileURLToPath(import.meta.url));
const URL_ = pathToFileURL(path.resolve(here, "../dist/index.html")).href;
const out = "/home/user/qa-shots"; fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ["--no-sandbox"] });
const run = async (name, w, h, fn) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h } });
  const pg = await ctx.newPage();
  await pg.goto(URL_); await pg.waitForTimeout(700);
  const c = await pg.getByRole("button", { name: /বাদ দাও/ }).count(); if (c) await pg.getByRole("button", { name: /বাদ দাও/ }).click();
  await fn(pg); await pg.waitForTimeout(700);
  await pg.screenshot({ path: `${out}/${name}.png` });
  await ctx.close();
};
await run("10-impara-390", 390, 844, async (pg) => { await pg.evaluate(() => window.goTo("impara", { n: 3 })); });
await run("11-mock-result", 390, 844, async (pg) => {
  await pg.evaluate(() => window.goTo("gov", { mock: true })); await pg.waitForTimeout(500);
  for (let i = 0; i < 30; i++) {
    await pg.getByRole("button", { name: /^VERO/ }).first().click();
    if (i < 29) await pg.getByRole("button", { name: /Succ\./ }).click();
  }
  await pg.getByRole("button", { name: /^Fine/ }).click(); await pg.waitForTimeout(500);
});
await run("12-gov-menu", 390, 844, async (pg) => { await pg.evaluate(() => window.goTo("gov")); });
await run("13-pratica", 390, 844, async (pg) => { await pg.evaluate(() => window.goTo("pratica")); await pg.getByText("পরীক্ষা ও নিয়ম").click(); });
await run("14-desktop-segnali", 1366, 768, async (pg) => { await pg.evaluate(() => window.goTo("segnali")); });
await run("15-nuovo", 390, 844, async (pg) => { await pg.evaluate(() => window.goTo("nuovo")); });
await b.close(); console.log("ok");
