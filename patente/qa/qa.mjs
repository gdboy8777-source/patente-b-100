// QA automatico (spec §12): Playwright su file:// — viewport 360×740, 390×844, 1280×900.
// Uso:  npm run build && npm run qa        (CI: .github/workflows/ci.yml)
import { chromium } from "playwright";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const URL = process.env.QA_URL || pathToFileURL(path.resolve(here, "../dist/index.html")).href;
const VIEWS = ["oggi", "piano", "segnali", "quiz", "vocab", "lezioni", "car", "sim", "mind", "altro"];
const SIZES = [[360, 740], [390, 844], [1280, 900]];

const fails = [];
const warns = [];
const must = (ok, msg) => { if (!ok) fails.push(msg); else console.log("  ok  ", msg); };
const soft = (ok, msg) => { if (!ok) { warns.push(msg); console.log("  WARN", msg); } else console.log("  ok  ", msg); };

const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"] });

for (const [w, h] of SIZES) {
  console.log(`\n=== ${w}×${h} ===`);
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const pg = await ctx.newPage();
  const errs = [];
  pg.on("pageerror", (e) => errs.push("pageerror: " + e.message));
  pg.on("console", (m) => { if (m.type() === "error") errs.push("console: " + m.text()); });
  pg.on("dialog", (d) => d.accept());
  await pg.goto(URL);
  await pg.waitForTimeout(900);

  for (const v of VIEWS) {
    await pg.evaluate((x) => window.goTo(x), v);
    await pg.waitForTimeout(v === "car" || v === "sim" ? 1500 : 450);
    const len = await pg.evaluate((x) => document.querySelector("#v-" + x)?.innerHTML.length ?? 0, v);
    must(len > 200, `vista ${v}: contenuto presente (${len} byte)`);
    const over = await pg.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    must(over <= 0, `vista ${v}: nessuno scroll orizzontale (${over}px)`);
  }

  // Font self-hosted: nessuna richiesta esterna
  const ext = await pg.evaluate(() => [...document.querySelectorAll('link[href],script[src]')].map((e) => (e.getAttribute('href') || e.getAttribute('src')) || '').filter((u) => /^https?:/.test(u)));
  must(ext.length === 0, `nessuna risorsa esterna nel build (${ext.length})`);
  const fontsOk = await pg.evaluate(() => document.fonts && document.fonts.check('700 16px Outfit'));
  soft(fontsOk, "font Outfit caricato dal file (offline)");

  // Segnali: immagini reali
  await pg.evaluate(() => window.goTo("segnali"));
  await pg.waitForTimeout(500);
  const imgs = await pg.evaluate(() => document.querySelectorAll("#v-segnali img, #v-segnali svg").length);
  soft(imgs >= 100, `segnali: ${imgs} immagini nella vista (obiettivo spec ≥160 sull'elenco completo)`);

  // Italiano mai nascosto: ogni vista ha testo italiano e bengalese
  for (const v of ["oggi", "quiz", "sim"]) {
    await pg.evaluate((x) => window.goTo(x), v);
    await pg.waitForTimeout(300);
    const txt = await pg.evaluate((x) => document.querySelector("#v-" + x)?.textContent ?? "", v);
    must(/[A-Za-z]{4,}/.test(txt) && /[\u0980-\u09FF]/.test(txt), `vista ${v}: italiano + bengalese presenti`);
  }

  // Simulazione d'esame completa (solo viewport mobile 390 + desktop)
  if (w !== 360) {
    await pg.evaluate(() => localStorage.removeItem("patenteB_v1"));
    await pg.evaluate(() => window.goTo("quiz", { mock: true }));
    await pg.waitForTimeout(500);
    let answered = 0;
    for (let i = 0; i < 30; i++) {
      const vero = pg.getByRole("button", { name: /^VERO/ });
      if (!(await vero.count())) break;
      await vero.first().click();
      answered++;
      const next = pg.getByRole("button", { name: /Succ\./ });
      if (i < 29) await next.click();
    }
    must(answered === 30, `simulazione: 30 domande risposte (${answered})`);
    await pg.getByRole("button", { name: /^Fine/ }).click();
    await pg.waitForTimeout(500);
    const res = await pg.evaluate(() => document.querySelector("#v-quiz")?.textContent ?? "");
    must(/corrette/.test(res) && /(PROMOSSO|BOCCIATO)/.test(res), "simulazione: risultato mostrato");
    const saved = await pg.evaluate(() => JSON.parse(localStorage.getItem("patenteB_v1") || "{}"));
    must(Array.isArray(saved.mock) && saved.mock.length === 1 && saved.mock[0].score + saved.mock[0].errors === 30, "localStorage: simulazione salvata (chiave patenteB_v1)");

    // persistenza dopo reload
    await pg.reload();
    await pg.waitForTimeout(600);
    const again = await pg.evaluate(() => JSON.parse(localStorage.getItem("patenteB_v1") || "{}"));
    must(again.mock?.length === 1, "persistenza dopo reload");
  }

  must(errs.length === 0, `nessun errore console/pageerror ${errs.length ? JSON.stringify(errs.slice(0, 5)) : ""}`);
  await ctx.close();
}

// Italiano → bengalese: nessun campo bn vuoto nei dati statici
const fs = await import("node:fs");
const signs = JSON.parse(fs.readFileSync(path.resolve(here, "../src/data/signs.json"), "utf8"));
must(signs.every((s) => s.it && s.bn), `signs.json: ${signs.length} segnali, tutti con it + bn`);
const real = signs.filter((s) => !s.ph).length;
soft(real >= 160, `segnali con immagine reale: ${real} (obiettivo ≥160)`);

await browser.close();
console.log(`\n${fails.length ? "FALLITO" : "OK"} — ${fails.length} errori, ${warns.length} avvisi`);
fails.forEach((f) => console.log(" ✗", f));
process.exit(fails.length ? 1 : 0);
