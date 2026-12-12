// QA automatico — Playwright su file:// (offline, doppio clic).
// Viewport richiesti dalla specifica: 1366×768, 1280×720, 390×844, 360×800.
// Uso:  npm run qa            (dopo npm run build)
import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const URL_ = process.env.QA_URL || pathToFileURL(path.resolve(here, "../dist/index.html")).href;
const PRIMARY = ["oggi", "impara", "segnali", "gov", "pratica", "piu"];
const ALL = [...PRIMARY, "piano", "quiz", "vocab", "lezioni", "car", "sim", "mind", "altro"];
const SIZES = [[1366, 768], [1280, 720], [390, 844], [360, 800]];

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
  await pg.goto(URL_);
  await pg.waitForTimeout(900);

  // 1. tour al primo avvio
  const tour = await pg.getByText("তুমি এখানেই শুরু করবে").count();
  must(tour > 0, "primo avvio: tour mostrato");
  await pg.getByRole("button", { name: /বাদ দাও/ }).click();
  await pg.waitForTimeout(300);

  // 2. ogni destinazione si apre
  for (const v of ALL) {
    await pg.evaluate((x) => window.goTo(x), v);
    await pg.waitForTimeout(v === "car" || v === "sim" ? 1600 : 500);
    const len = await pg.evaluate((x) => document.querySelector("#v-" + x)?.innerHTML.length ?? 0, v);
    must(len > 200, `vista ${v}: contenuto (${len} byte)`);
    const over = await pg.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    must(over <= 0, `vista ${v}: nessuno scroll orizzontale (${over}px)`);
    const txt = await pg.evaluate((x) => document.querySelector("#v-" + x)?.textContent ?? "", v);
    must(/[A-Za-z]{4,}/.test(txt) && /[\u0980-\u09FF]/.test(txt), `vista ${v}: italiano + bangla presenti`);
  }

  // 3. nessuna risorsa esterna
  const ext = await pg.evaluate(() => [...document.querySelectorAll("link[href],script[src],img[src]")]
    .map((e) => e.getAttribute("href") || e.getAttribute("src") || "").filter((u) => /^https?:/.test(u)));
  must(ext.length === 0, `nessuna risorsa esterna (${ext.length})`);

  if (w === 390 || w === 1366) {
    // 4. banca ufficiale: conteggi
    await pg.evaluate(() => window.goTo("piu"));
    await pg.waitForTimeout(400);
    const piu = await pg.evaluate(() => document.querySelector("#v-piu")?.textContent ?? "");
    must(/7020/.test(piu), "banca ufficiale: 7.020 affermazioni mostrate");
    must(/715/.test(piu), "banca ufficiale: 715 quesiti mostrati");
    must(/320/.test(piu), "banca ufficiale: 320 figure mostrate");

    // 5. figure ufficiali caricate (data URI jpeg) nella galleria
    await pg.evaluate(() => window.goTo("segnali"));
    await pg.waitForTimeout(700);
    const fig = await pg.evaluate(() => {
      const imgs = [...document.querySelectorAll("#v-segnali img")];
      return { n: imgs.length, ok: imgs.filter((i) => i.complete && i.naturalWidth > 20).length, src: imgs[0]?.getAttribute("src")?.slice(0, 30) };
    });
    must(fig.n > 20, `galleria figure: ${fig.n} immagini`);
    must(fig.ok > 20, `galleria figure: ${fig.ok} immagini decodificate`);
    must((fig.src || "").startsWith("data:image/jpeg"), `figure da data URI jpeg (${fig.src})`);

    // 6. mock: 30 domande, timer 20:00, risultato dopo consegna, nessuna anteprima
    await pg.evaluate(() => localStorage.removeItem("patenteB_v2"));
    await pg.evaluate(() => window.goTo("gov", { mock: true }));
    await pg.waitForTimeout(600);
    const timer = await pg.evaluate(() => (document.querySelector("#v-gov")?.textContent || "").match(/(20:00|19:\d\d)/)?.[0]);
    must(!!timer, `timer parte da 20:00 (${timer})`);
    let answered = 0;
    for (let i = 0; i < 30; i++) {
      const vero = pg.getByRole("button", { name: /^VERO/ });
      if (!(await vero.count())) break;
      await vero.first().click();
      answered++;
      const next = pg.getByRole("button", { name: /Succ\./ });
      if (i < 29) await next.click();
    }
    must(answered === 30, `mock: 30 risposte date (${answered})`);
    const leaked = await pg.evaluate(() => /Corretto|Sbagliato|Giusta:/.test(document.querySelector("#v-gov")?.textContent || ""));
    must(!leaked, "mock: nessuna risposta rivelata durante la prova");
    await pg.getByRole("button", { name: /^Fine/ }).click();
    await pg.waitForTimeout(600);
    const res = await pg.evaluate(() => document.querySelector("#v-gov")?.textContent ?? "");
    must(/(PASSATO|BOCCIATO)/.test(res), "mock: esito mostrato dopo la consegna");
    must(/Revisione|Nessun errore/.test(res), "mock: revisione disponibile dopo la consegna");
    const saved = await pg.evaluate(() => JSON.parse(localStorage.getItem("patenteB_v2") || "{}"));
    must(Array.isArray(saved.mock) && saved.mock.length === 1 && saved.mock[0].score + saved.mock[0].errors === 30, "localStorage v2: mock salvato (score+errors=30)");
    must(saved.v === 2, "localStorage v2: schema versionato");

    // 7. soglia 3 errori: simulo 4 errori → BOCCIATO
    await pg.evaluate(() => window.goTo("gov", { mock: true }));
    await pg.waitForTimeout(500);
    for (let i = 0; i < 30; i++) {
      // risposta "sbagliata": scelgo sempre FALSO, poi correggo con la verità del DOM? uso il testo per decidere
      const q = await pg.evaluate(() => document.querySelector("#v-gov")?.textContent || "");
      const pickVero = i >= 4; // 0..3 sbaglio, poi rispondo a caso
      await pg.getByRole("button", { name: pickVero ? /^VERO/ : /^FALSO/ }).first().click();
      if (i < 29) await pg.getByRole("button", { name: /Succ\./ }).click();
      void q;
    }
    await pg.getByRole("button", { name: /^Fine/ }).click();
    await pg.waitForTimeout(500);
    const res2 = await pg.evaluate(() => document.querySelector("#v-gov")?.textContent ?? "");
    const errsN = Number(res2.match(/(\d+)\s*errori/)?.[1] ?? -1);
    must(errsN >= 0, `seconda simulazione: errori contati (${errsN})`);
    must(errsN <= 3 ? /PASSATO/.test(res2) : /BOCCIATO/.test(res2), `soglia applicata: ${errsN} errori → ${/PASSATO/.test(res2) ? "PASSATO" : "BOCCIATO"}`);

    // 8. migrazione da patenteB_v1
    await pg.evaluate(() => {
      localStorage.clear();
      localStorage.setItem("patenteB_v1", JSON.stringify({ start: "2026-01-05", done: { "d1t1": true }, signs: { s001: true }, topic: { "2": { c: 5, n: 6 } }, leitner: {}, vocab: {}, simDone: {}, carDone: {}, sfx: false, sfxVol: 0.3, wrong: ["q0001"], mock: [{ date: "2026-01-10", score: 27, errors: 3 }] }));
    });
    await pg.reload();
    await pg.waitForTimeout(700);
    const mig = await pg.evaluate(() => JSON.parse(localStorage.getItem("patenteB_v2") || "{}"));
    must(mig.start === "2026-01-05", `migrazione: data di inizio conservata (${mig.start})`);
    must(mig.mock?.length === 1 && mig.mock[0].errors === 3, "migrazione: storico simulazioni conservato");
    must(mig.signs?.s001 === true, "migrazione: segnali conosciuti conservati");
    must(mig.sfx === false, "migrazione: impostazioni conservate");

    // 9. export/import progressi
    await pg.evaluate(() => window.goTo("altro"));
    await pg.waitForTimeout(400);
    const hasExport = await pg.getByRole("button", { name: /Esporta/ }).count();
    must(hasExport > 0, "export progressi presente");
  }

  must(errs.length === 0, `nessun errore console/pageerror ${errs.length ? JSON.stringify(errs.slice(0, 4)) : ""}`);
  await ctx.close();
}

await browser.close();
console.log(`\n${fails.length ? "FALLITO" : "OK"} — ${fails.length} errori, ${warns.length} avvisi`);
fails.forEach((f) => console.log(" ✗", f));
process.exit(fails.length ? 1 : 0);
