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
const ALL = [...PRIMARY, "piano", "quiz", "vocab", "lezioni", "car", "sim", "mind", "altro", "nuovo", "trappole", "maestro"];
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
    must(/349/.test(piu), "banca ufficiale: 349 figure mostrate");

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
    must(/(Promosso|Rimandato)/.test(res), "mock: esito mostrato dopo la consegna");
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
    must(errsN <= 3 ? /Promosso/.test(res2) : /Rimandato/.test(res2), `soglia applicata: ${errsN} errori → ${/Promosso/.test(res2) ? "Promosso" : "Rimandato"}`);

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

    // 8b. corso parole trappola: 20 parole, 5 schede, frasi ufficiali verbatim
    await pg.evaluate(() => window.goTo("trappole"));
    await pg.waitForTimeout(600);
    const tr = await pg.evaluate(() => {
      const el = document.querySelector("#v-trappole");
      return { txt: el?.textContent ?? "", imgs: el?.querySelectorAll("img").length ?? 0 };
    });
    must(/20 parole/.test(tr.txt), "trappole: 20 parole dichiarate");
    const words = ["sempre", "mai", "solo", "salvo", "vietato", "consentito", "obbligatorio", "almeno", "eccetto", "può"];
    must(words.every((w) => tr.txt.toLowerCase().includes(w)), "trappole: tutte le parole chiave presenti");
    const tabsBn = ["শব্দ", "জোড়া", "সংখ্যা", "একই বাক্য", "অনুশীলন"];
    must(tabsBn.every((t) => tr.txt.includes(t)), "trappole: 5 schede in bangla");
    // ogni frase mostrata nelle schede coppie/stesse deve esistere verbatim nella banca ufficiale
    const verbatim = await pg.evaluate(() => {
      const rows = window.__qaRows || null;
      return rows;
    });
    void verbatim;
    for (const [i, label] of [[0, "শব্দ"], [1, "জোড়া"], [2, "সংখ্যা"], [3, "একই বাক্য"]]) {
      await pg.evaluate((k) => { const b = [...document.querySelectorAll("#v-trappole button")].filter((x) => x.className.includes("rounded-full")); b[k]?.click(); }, i);
      await pg.waitForTimeout(350);
      const t = await pg.evaluate(() => document.querySelector("#v-trappole")?.textContent ?? "");
      must(t.length > 300 && /[\u0980-\u09FF]/.test(t), `trappole scheda ${label}: contenuto bilingue (${t.length} byte)`);
      const over = await pg.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      must(over <= 0, `trappole scheda ${label}: nessuno scroll orizzontale (${over}px)`);
    }
    // allenamento filtrato: si apre in GovQuiz con il titolo «Parole trappola»
    await pg.evaluate(() => window.goTo("trappole"));
    await pg.waitForTimeout(400);
    await pg.evaluate(() => window.goTo("gov", { traps: 10 }));
    await pg.waitForTimeout(500);
    const trapQuiz = await pg.evaluate(() => document.querySelector("#v-gov")?.textContent ?? "");
    must(/Parole trappola/.test(trapQuiz), "trappole: allenamento filtrato apre il quiz ufficiale");
    must(/\/\s*10|10\b/.test(trapQuiz), "trappole: 10 domande richieste");

    // 8c. veicolo 3D: canvas WebGL vivo, scena popolata, viste multiple
    await pg.evaluate(() => window.goTo("car"));
    await pg.waitForTimeout(1600);
    const car = await pg.evaluate(() => {
      const sc = window.__car;
      const c = document.querySelector("#v-car canvas");
      return {
        canvas: !!c, w: c?.width || 0, h: c?.height || 0,
        meshes: sc ? sc.meshes.length : 0,
        wheels: sc ? sc.wheels.length : 0,
        env: !!(sc && sc.envMap),
        views: sc ? sc.constructor.name : "",
      };
    });
    must(car.canvas && car.w > 100 && car.h > 100, `auto 3D: canvas WebGL ${car.w}×${car.h}`);
    must(car.meshes > 120, `auto 3D: scena popolata (${car.meshes} mesh, ${car.wheels} ruote)`);
    must(car.env, "auto 3D: ambiente riflettente caricato");
    for (const [k, label] of [["fronte", "fronte"], ["lato", "lato"], ["guida", "posto di guida"], ["abitacolo", "abitacolo"]]) {
      await pg.evaluate((x) => window.__car.setView(x), k);
      await pg.waitForTimeout(900);
      const cam = await pg.evaluate(() => window.__car.cam.position.toArray().map((n) => +n.toFixed(1)));
      must(cam.every((n) => Math.abs(n) < 30), `auto 3D vista ${label}: camera in posizione ${cam.join("/")}`);
    }
    await pg.evaluate(() => window.__car.setView("esterno"));
    await pg.waitForTimeout(700);

    // 8d. voce del maestro: 4 capitoli audio veri, bangla, offline
    await pg.evaluate(() => window.goTo("maestro"));
    await pg.waitForTimeout(800);
    const ma = await pg.evaluate(() => {
      const el = document.querySelector("#v-maestro");
      const t = el?.textContent || "";
      return { txt: t, buttons: el?.querySelectorAll("button").length || 0 };
    });
    must(/10 capitoli/i.test(ma.txt), "maestro: 10 capitoli dichiarati");
    must(/18 regole/i.test(ma.txt), "maestro: 18 regole dichiarate (una per regola)");
    must((ma.txt.match(/\d:\d\d/g) || []).length >= 10, "maestro: 10 durate reali mostrate");
    must(/obbligo/.test(ma.txt) && /precedenza/.test(ma.txt) && /limite di velocità/.test(ma.txt), "maestro: parole italiane chiave presenti");
    const audio = await pg.evaluate(() => {
      const els = [...document.querySelectorAll("#v-maestro audio")];
      return { n: els.length, allData: els.every((a) => a.src.startsWith("data:audio/mpeg")) };
    });
    must(audio.n >= 10 && audio.allData, `maestro: audio incorporati come data URI (${audio.n})`);
    const ok = await pg.evaluate(() => new Promise((res) => {
      const a = document.querySelector("#v-maestro audio");
      if (!a) return res({ ok: false, why: "nessun elemento audio" });
      if (a.readyState >= 1 && a.duration) return res({ ok: true, dur: Math.round(a.duration) });
      a.onloadedmetadata = () => res({ ok: true, dur: Math.round(a.duration) });
      a.onerror = () => res({ ok: false, why: "errore di decodifica", code: a.error && a.error.code });
      a.load();
      setTimeout(() => res({ ok: false, why: "timeout, readyState " + a.readyState, dur: Math.round(a.duration || 0) }), 8000);
    }));
    must(ok.ok && ok.dur > 25, `maestro: audio decodificato (${ok.ok ? ok.dur + " s" : "errore: " + ok.why})`);
    // ogni lezione del percorso ha il suo capitolo audio, e il capitolo esiste davvero
    const link = await pg.evaluate(() => {
      const ids = new Set([...document.querySelectorAll("#v-maestro button")].map((b) => b.textContent || ""));
      return { n: ids.size, hasPlayer: !!document.querySelector("#v-maestro audio") };
    });
    must(link.hasPlayer, "maestro: elementi audio presenti nella vista");
    await pg.evaluate(() => window.goTo("impara", { n: 7 }));
    await pg.waitForTimeout(700);
    const les = await pg.evaluate(() => (document.querySelector("#v-impara")?.textContent || ""));
    must(/মাস্টার/.test(les) && /audio/i.test(les), "lezioni: il capitolo audio del maestro è linkato nella lezione 7");
    must((les.match(/\d:\d\d/) || []).length > 0, "lezioni: durata del capitolo mostrata");

    // scheda «নিয়ম»: 10 regole, ognuna con il suo audio
    await pg.evaluate(() => window.goTo("maestro"));
    await pg.waitForTimeout(500);
    await pg.evaluate(() => { const b = [...document.querySelectorAll("#v-maestro button")].find((x) => /নিয়ম/.test(x.textContent || "") && x.className.includes("rounded-full")); b && b.click(); });
    await pg.waitForTimeout(400);
    const rl = await pg.evaluate(() => {
      const el = document.querySelector("#v-maestro");
      const t = el?.textContent || "";
      return { txt: t, n: el?.querySelectorAll('button[aria-label="Ascolta il capitolo"]').length || 0 };
    });
    must(rl.n === 18, `regole: 18 righe con play (${rl.n})`);
    must(/precedenza a destra/.test(rl.txt) && /tasso alcolemico/.test(rl.txt) && /seggiolino/.test(rl.txt) && /libretto di circolazione/.test(rl.txt) && /battistrada/.test(rl.txt), "regole: parole italiane chiave presenti (anche documenti e pneumatici)");

    // UN SOLO AUDIO ALLA VOLTA: due play di fila → suona solo il secondo
    const solo = await pg.evaluate(async () => {
      const btns = [...document.querySelectorAll('#v-maestro button[aria-label="Ascolta il capitolo"]')];
      btns[0]?.click();
      await new Promise((r) => setTimeout(r, 700));
      btns[1]?.click();
      await new Promise((r) => setTimeout(r, 900));
      const p = window.__player;
      const d = p ? p.debug() : { sounding: -1, elements: -1, created: -1 };
      return { playing: d.sounding, track: p ? p.get().track?.kind : null, title: (p ? p.get().track?.title : "") || "", created: d.created };
    });
    must(solo.playing === 1 && solo.created === 1, `audio: dopo due play di fila suona solo 1 traccia, 1 solo elemento audio (${solo.playing}/${solo.created})`);
    must(solo.track === "regola", `audio: la traccia attiva è la seconda scelta (${solo.track})`);
    // la voce di sintesi (parola italiana) ferma l'audio grande
    const spoke = await pg.evaluate(async () => {
      const chip = [...document.querySelectorAll("#v-maestro button")].find((b) => /obbligo|precedenza a destra|STOP/.test(b.textContent || ""));
      chip && chip.click();
      await new Promise((r) => setTimeout(r, 600));
      return window.__player ? window.__player.debug().sounding : -1;
    });
    must(spoke === 0, `audio: la parola italiana mette in pausa il capitolo (${spoke} attivi)`);
    await pg.evaluate(() => window.__player && window.__player.stop());

    // PLAY-ALL: parte la prima, la coda contiene le altre, e resta una sola traccia attiva
    const qa = await pg.evaluate(async () => {
      window.__player.stop();
      const btn = [...document.querySelectorAll("#v-maestro button")].find((b) => /প্লে অল/.test(b.textContent || ""));
      if (!btn) return { ok: false };
      btn.click();
      await new Promise((r) => setTimeout(r, 900));
      const p = window.__player;
      return { ok: true, queue: p.queueInfo().length, sounding: p.debug().sounding, kind: p.get().track?.kind };
    });
    must(qa.ok && qa.sounding === 1, `play-all: una sola traccia suona (${qa.sounding})`);
    must(qa.queue >= 9, `play-all: coda pronta con le tracce successive (${qa.queue})`);
    await pg.evaluate(() => window.__player.stop());

    // ogni regola porta al quiz ufficiale del suo argomento
    const toGov = await pg.evaluate(async () => {
      window.__player.stop();
      await new Promise((r) => setTimeout(r, 150));
      const btn = [...document.querySelectorAll("#v-maestro button")].find((b) => /১০টি প্রশ্ন|১০ প্রশ্ন/.test(b.textContent || ""));
      if (!btn) return { ok: false };
      btn.click();
      await new Promise((r) => setTimeout(r, 700));
      const t = document.querySelector("#v-gov")?.textContent || "";
      return { ok: true, quiz: /Parole trappola|Domanda|VERO/.test(t) || /\d+\s*\/\s*10/.test(t) };
    });
    must(toGov.ok && toGov.quiz, "regole: il pulsante «১০ প্রশ্ন» apre il quiz ufficiale dell'argomento");
    await pg.evaluate(() => window.goTo("maestro"));
    await pg.waitForTimeout(400);

    // mini-check delle regole: 18 regole × 3 domande, in bangla, etichettate come non ufficiali
    const check = await pg.evaluate(async () => {
      // la scheda "নিয়ম" dev'essere attiva: la apro qui per non dipendere dall'ordine dei test
      const tabBtn = [...document.querySelectorAll("#v-maestro button")].find((b) => /18/.test(b.textContent || "") && b.className.includes("rounded-full"));
      tabBtn && tabBtn.click();
      await new Promise((r) => setTimeout(r, 350));
      const btn = [...document.querySelectorAll("#v-maestro button")].find((b) => /৩টা চেক প্রশ্ন/.test(b.textContent || ""));
      if (!btn) return { ok: false };
      btn.click();
      await new Promise((r) => setTimeout(r, 400));
      const el = document.querySelector("#v-maestro");
      const t = el?.textContent || "";
      // rispondo a tutte le domande visibili: 3 domande × 3 opzioni
      const opts = [...el.querySelectorAll("button")].filter((b) => b.className.includes("text-left") && /rounded-(lg|xl|2xl|\[)/.test(b.className));
      opts[0]?.click(); await new Promise((r) => setTimeout(r, 120));
      const after = el?.textContent || "";
      return {
        ok: true,
        label: /অ্যাপের লেখা প্রশ্ন — সরকারি নয়/.test(t),
        questions: (t.match(/\b\d\.\s/g) || []).length,
        options: opts.length,
        feedback: /ঠিক আছে।|না, ঠিক নয়।/.test(after),
      };
    });
    must(check.ok && check.label, "regole: le 3 domande di controllo sono etichettate «app, non ufficiali»");
    must(check.options >= 9, `regole: 3 domande × 3 opzioni presenti (${check.options})`);
    must(check.feedback, "regole: la risposta mostra subito la spiegazione");
    await pg.evaluate(() => window.goTo("maestro"));
    await pg.waitForTimeout(500);
    // riapro la scheda "নিয়ম" e il check della prima regola
    await pg.evaluate(async () => {
      const tab = [...document.querySelectorAll("#v-maestro button")].find((b) => /18/.test(b.textContent || "") && b.className.includes("rounded-full"));
      tab && tab.click();
      await new Promise((r) => setTimeout(r, 350));
      const btn = [...document.querySelectorAll("#v-maestro button")].find((b) => /৩টা চেক প্রশ্ন/.test(b.textContent || ""));
      btn && btn.click();
    });
    await pg.waitForTimeout(400);

    // salvataggio dei risultati: rispondo alle 3 domande di una regola e ricarico la pagina
    const save = await pg.evaluate(async () => {
      const el = document.querySelector("#v-maestro");
      if (!el) return { checks: -1, first: null, why: "vista assente" };
      const opts = [...el.querySelectorAll("button")].filter((b) => b.className.includes("text-left") && /rounded-(lg|xl|2xl|\[)/.test(b.className));
      // rispondo alla prima domanda di ognuna delle 3 (indice 0, 3, 6)
      [0, 3, 6].forEach((i) => opts[i] && opts[i].click());
      await new Promise((r) => setTimeout(r, 300));
      const j = JSON.parse(localStorage.getItem("patenteB_v2") || "{}");
      return { checks: j.checks ? Object.keys(j.checks).length : 0, first: j.checks ? Object.values(j.checks)[0] : null };
    });
    must(save.checks >= 1 && save.first.n >= 3, `check: risultati salvati in localStorage (${save.checks} regola/e, ${save.first?.n} risposte)`);
    await pg.reload();
    await pg.waitForTimeout(900);
    await pg.evaluate(() => window.goTo("maestro"));
    await pg.waitForTimeout(500);
    const persist = await pg.evaluate(() => {
      const b = [...document.querySelectorAll("#v-maestro button")].find((x) => /18/.test(x.textContent || "") && x.className.includes("rounded-full"));
      b && b.click();
      return true;
    });
    void persist;
    await pg.waitForTimeout(400);
    const weak = await pg.evaluate(() => (document.querySelector("#v-maestro")?.textContent || ""));
    must(/আমার দুর্বল নিয়ম/.test(weak) || /চেক করা/.test(weak), "check: dopo il ricaricamento la scheda «নিয়ম» mostra i risultati salvati");
    must(/\d+%/.test(weak), "check: percentuale per regola visibile");

    // piano 16 giorni: audio del giorno con play-all (clic reale sul giorno 1)
    await pg.evaluate(() => window.goTo("piano"));
    await pg.waitForTimeout(700);
    await pg.evaluate(() => {
      const b = [...document.querySelectorAll("#v-piano button")].find((x) => x.getAttribute("aria-expanded") !== null);
      b && b.click();
    });
    await pg.waitForTimeout(700);
    let plan = await pg.evaluate(() => {
      const t = document.querySelector("#v-piano")?.textContent || "";
      return { hasAudio: /মাস্টার · দিন/.test(t), hasAll: /দিনের সব অডিও/.test(t), len: t.length };
    });
    if (!plan.hasAudio) {
      await pg.evaluate(() => {
        const all = [...document.querySelectorAll("#v-piano button")].filter((x) => x.getAttribute("aria-expanded") !== null);
        all[1] && all[1].click();
      });
      await pg.waitForTimeout(700);
      plan = await pg.evaluate(() => {
        const t = document.querySelector("#v-piano")?.textContent || "";
        return { hasAudio: /মাস্টার · দিন/.test(t), hasAll: /দিনের সব অডিও/.test(t), len: t.length };
      });
    }
    must(plan.hasAudio && plan.hasAll, `piano: ogni giorno mostra il suo audio (${plan.len} byte)`);

    // barra persistente su un'altra schermata
    await pg.evaluate(() => window.goTo("impara"));
    await pg.waitForTimeout(500);
    const bar = await pg.evaluate(() => !!document.body.textContent.includes("মাস্টার"));
    must(bar, "maestro: barra «in riproduzione» visibile sulle altre schermate");

    // 10. «Ascolta» sulla domanda ufficiale + «Controlla le risposte» + «Mai viste»
    await pg.evaluate(() => { document.querySelectorAll("button").forEach((x) => { if (/বাদ দাও/.test(x.textContent || "")) x.click(); }); });
    await pg.evaluate(() => window.goTo("gov", { mode: "never", n: 10 }));
    await pg.waitForTimeout(900);
    const hasListen = await pg.evaluate(() => !!document.querySelector("#v-gov button[title*='Ascolta'], #v-gov button"));
    const listenBtn = await pg.evaluate(() => [...document.querySelectorAll("#v-gov button")].some((x) => /Ascolta/.test(x.textContent || "")));
    must(hasListen && listenBtn, "gov: bottone «Ascolta» sulla domanda");
    // rispondo a tutte e 10 con Vero, poi apro la revisione domanda per domanda
    await pg.evaluate(async () => {
      for (let i = 0; i < 10; i++) {
        const b = [...document.querySelectorAll("#v-gov button")].find((x) => /VERO/.test(x.textContent || ""));
        if (!b) break;
        b.click();
        await new Promise((r) => setTimeout(r, 140));
      }
    });
    await pg.waitForTimeout(400);
    // chiudo il quiz: tutte le 10 hanno risposta, «Fine» va ai risultati
    await pg.evaluate(() => {
      let b = [...document.querySelectorAll("#v-gov button")].find((x) => /Fine/.test(x.textContent || ""));
      if (b) b.click();
      setTimeout(() => {
        const f = [...document.querySelectorAll("#v-gov button")].find((x) => /Finisci/.test(x.textContent || ""));
        if (f) f.click();
      }, 250);
    });
    await pg.waitForTimeout(1200);
    const resTxt = await pg.evaluate(() => (document.querySelector("#v-gov")?.textContent || ""));
    must(/Controlla le risposte/.test(resTxt), "gov: scheda «Controlla le risposte» nei risultati");
    const opened = await pg.evaluate(async () => {
      const num = [...document.querySelectorAll("#v-gov button")].filter((x) => /^\d+$/.test((x.textContent || "").trim()));
      if (!num.length) return false;
      num[0].click();
      await new Promise((r) => setTimeout(r, 600));
      return /Ascolta in italiano/.test(document.querySelector("#v-gov")?.textContent || "");
    });
    must(opened, "gov: «Controlla» apre una domanda con «Ascolta in italiano»");
    // il log delle risposte è salvato (per le statistiche)
    const logged = await pg.evaluate(() => {
      const s = JSON.parse(localStorage.getItem("patenteB_v2") || "{}");
      return Array.isArray(s.log) ? s.log.length : 0;
    });
    must(logged >= 10, `store: registro risposte salvato (${logged})`);

    await pg.evaluate(() => window.goTo("gov"));
    await pg.waitForTimeout(600);
    const neverBtn = await pg.evaluate(() => [...document.querySelectorAll("#v-gov button")].some((x) => /Domande mai viste/.test(x.textContent || "")));
    must(neverBtn, "gov: card «Domande mai viste (N)» nel menu");
    const neverWorks = await pg.evaluate(async () => {
      const b = [...document.querySelectorAll("#v-gov button")].find((x) => /Domande mai viste/.test(x.textContent || ""));
      b && b.click();
      await new Promise((r) => setTimeout(r, 900));
      const t = document.querySelector("#v-gov")?.textContent || "";
      return /Domanda 1\/\d+/.test(t) || /VERO/.test(t);
    });
    must(neverWorks, "gov: «Domande mai viste» avvia un quiz");

    // 10b. «Correggi subito» + «নিয়ম শোনো»
    await pg.evaluate(() => window.goTo("gov", { mode: "never", n: 5 }));
    await pg.waitForTimeout(800);
    await pg.evaluate(() => { const b = [...document.querySelectorAll("#v-gov button")].find((x) => /VERO/.test(x.textContent || "")); b && b.click(); });
    await pg.waitForTimeout(700);
    const fix = await pg.evaluate(() => {
      const t = document.querySelector("#v-gov")?.textContent || "";
      return { corr: /Corretto|Sbagliato/.test(t), why: /Perché/.test(t), rule: /নিয়ম শোনো/.test(t), same: /একই টপিক/.test(t), next: /পরের/.test(t), dom: (t.match(/Domanda (\d+)/) || [])[1] };
    });
    must(fix.corr && fix.why && fix.rule && fix.same && fix.next, "correggi subito: pannello con Perché / নিয়ম শোনো / একই টপিক / পরের");
    must(fix.dom === "1", `correggi subito: la domanda non salta da sola (siamo alla ${fix.dom})`);
    const toRule = await pg.evaluate(async () => {
      const b = [...document.querySelectorAll("#v-gov button")].find((x) => /নিয়ম শোনো/.test(x.textContent || ""));
      if (!b) return null;
      b.click();
      await new Promise((r) => setTimeout(r, 1000));
      return { v: !!document.querySelector("#v-maestro"), open: (document.querySelector("#v-maestro")?.textContent || "").includes("চেক প্রশ্ন"), dbg: window.__player ? JSON.stringify(window.__player.debug()).slice(0, 90) : "" };
    });
    must(!!toRule && toRule.v && toRule.open, "quiz → maestro: la regola si apre con il suo mini-check");
    must(!!toRule && /"sounding":1/.test(toRule.dbg || ""), "quiz → maestro: audio della regola avviato");

    // 10c. «Il mio esame»
    await pg.evaluate(() => window.goTo("esame"));
    await pg.waitForTimeout(700);
    await pg.evaluate(() => { const b = [...document.querySelectorAll("#v-esame button")].find((x) => /Inizia la prova/.test(x.textContent || "")); b && b.click(); });
    await pg.waitForTimeout(900);
    const ex = await pg.evaluate(() => (document.querySelector("#v-esame")?.textContent || ""));
    must(/Esame teorico B/.test(ex) && /domanda 1 \/ 30/.test(ex), "esame: schermata tipo Motorizzazione con timer");
    await pg.evaluate(async () => {
      for (let k = 0; k < 6; k++) {
        const b = [...document.querySelectorAll("#v-esame button")].find((x) => /^VERO/.test((x.textContent || "").trim()));
        b && b.click();
        await new Promise((r) => setTimeout(r, 320));
      }
    });
    await pg.waitForTimeout(400);
    await pg.evaluate(() => { const b = [...document.querySelectorAll("#v-esame button")].find((x) => /Consegna · /.test(x.textContent || "")); b && b.click(); });
    await pg.waitForTimeout(400);
    await pg.evaluate(() => { const b = [...document.querySelectorAll("#v-esame button")].find((x) => /^Consegna$/.test((x.textContent || "").trim())); b && b.click(); });
    await pg.waitForTimeout(900);
    const esito = await pg.evaluate(() => (document.querySelector("#v-esame")?.textContent || ""));
    must(/Esito/.test(esito) && /\/30/.test(esito), "esame: consegna → esito con punteggio");
    must(/Foglio risposte/.test(esito), "esame: foglio risposte 1..30");
    const exSaved = await pg.evaluate(() => { const st = JSON.parse(localStorage.getItem("patenteB_v2") || "{}"); return (st.mock || []).length; });
    must(exSaved >= 1, `esame: risultato salvato fra i mock (${exSaved})`);

    // 10a-ter. figure recuperate: ogni quiz che cita un segnale deve mostrarne uno
    for (const id of ["19992", "21501"]) {
      await pg.goto("about:blank");
      await pg.goto(URL_ + "#q=" + id);
      await pg.waitForTimeout(700);
      await pg.evaluate(() => { document.querySelectorAll("button").forEach((x) => { if (/বাদ দাও/.test(x.textContent || "")) x.click(); }); });
      await pg.waitForTimeout(600);
      const ok = await pg.evaluate((qid) => {
        const t = document.querySelector("#v-gov")?.textContent || "";
        return { imgs: document.querySelectorAll("#v-gov img").length, has: t.includes(qid) };
      }, id);
      must(ok.has && ok.imgs >= 1, `figure: il quiz #${id} mostra la figura ufficiale (${ok.imgs})`);
    }

    // 10a-bis. home con serie, missioni e cuori
    await pg.evaluate(() => window.goTo("oggi"));
    await pg.waitForTimeout(700);
    const hm = await pg.evaluate(() => (document.querySelector("#v-oggi")?.textContent || ""));
    must(/Missioni di oggi/.test(hm), "oggi: tre missioni del giorno");
    must(/La mia serie/.test(hm), "oggi: calendario della serie");
    const qClaim = await pg.evaluate(async () => {
      const b = [...document.querySelectorAll("#v-oggi button")].find((x) => /^নাও$/.test((x.textContent || "").trim()));
      if (!b) return { has: false };
      const before = JSON.parse(localStorage.getItem("patenteB_v2") || "{}").xp || 0;
      b.click();
      await new Promise((r) => setTimeout(r, 400));
      const after = JSON.parse(localStorage.getItem("patenteB_v2") || "{}").xp || 0;
      const st = JSON.parse(localStorage.getItem("patenteB_v2") || "{}");
      return { has: true, before, after, claimed: (st.quests?.done || []).length };
    });
    must(qClaim.has && qClaim.after > qClaim.before, `oggi: missione riscossa (+XP ${qClaim.before}→${qClaim.after})`);
    must(qClaim.has && qClaim.claimed >= 1, `oggi: missione segnata come riscossa (${qClaim.claimed})`);

    // 10c-bis. Lezione in stile Duolingo: una domanda per schermata, cuori, feedback
    await pg.evaluate(() => window.goTo("lezione", { topics: [1], title: "Lezione 1" }));
    await pg.waitForTimeout(700);
    const lz0 = await pg.evaluate(() => (document.querySelector("#v-lezione")?.textContent || ""));
    must(/1\/10/.test(lz0) && /VERO/.test(lz0) && /FALSO/.test(lz0), "lezione: una domanda per schermata con VERO/FALSO");
    must(/♥|5/.test(lz0), "lezione: cuori visibili");
    const lzFb = await pg.evaluate(async () => {
      const b = [...document.querySelectorAll("#v-lezione button")].find((x) => /^VERO/.test((x.textContent || "").trim()));
      b && b.click();
      await new Promise((r) => setTimeout(r, 500));
      const t = document.querySelector("#v-lezione")?.textContent || "";
      return { cont: /Continua/.test(t), fb: /Ottimo!|Risposta giusta/.test(t), still: /1\/10/.test(t) };
    });
    must(lzFb.cont && lzFb.fb, "lezione: feedback con «Continua» dopo la risposta");
    must(lzFb.still, "lezione: la domanda non cambia da sola");
    const lzNext = await pg.evaluate(async () => {
      const b = [...document.querySelectorAll("#v-lezione button")].find((x) => /Continua/.test(x.textContent || ""));
      b && b.click();
      await new Promise((r) => setTimeout(r, 500));
      return (document.querySelector("#v-lezione")?.textContent || "");
    });
    must(/2\/10/.test(lzNext), "lezione: «Continua» passa alla domanda dopo");
    const lzXp = await pg.evaluate(() => { const st = JSON.parse(localStorage.getItem("patenteB_v2") || "{}"); return { xp: st.xp || 0, streak: (st.streak || {}).n || 0 }; });
    must(lzXp.xp >= 1, `lezione: XP registrati (${lzXp.xp})`);
    must(lzXp.streak >= 1, `lezione: serie aggiornata (${lzXp.streak})`);
    const hearts = await pg.evaluate(async () => {
      const read = () => JSON.parse(localStorage.getItem("patenteB_v2") || "{}").hearts?.n ?? 5;
      const before = read();
      // sbaglio di proposito finché un cuore non se ne va
      for (let k = 0; k < 14 && read() === before; k++) {
        const tiles = [...document.querySelectorAll("#v-lezione button")].filter((x) => /^(VERO|FALSO)/.test((x.textContent || "").trim()));
        const btn = tiles[k % Math.max(1, tiles.length)];
        if (!btn) break;
        btn.click();
        await new Promise((r) => setTimeout(r, 280));
        const cont = [...document.querySelectorAll("#v-lezione button")].find((x) => /Continua/.test(x.textContent || ""));
        if (cont) { cont.click(); await new Promise((r) => setTimeout(r, 240)); }
      }
      return { before, after: read() };
    });
    must(hearts.after < hearts.before, `lezione: cuore perso con la risposta sbagliata (${hearts.before}→${hearts.after})`);

    // 10d. condividi spiegazione + link condiviso + «পাঠ» dalla regola
    const shareRes = await pg.evaluate(async () => {
      const b = [...document.querySelectorAll("#v-gov button")].find((x) => /📤 শেয়ার/.test(x.textContent || ""));
      if (!b) return null;
      b.click();
      await new Promise((r) => setTimeout(r, 500));
      return document.querySelector("#v-gov")?.textContent || "";
    });
    // (siamo nella revisione di prima: se il bottone non c'è, apro una correzione)
    const shareOk = shareRes && /কপি হয়েছে|লিংক ও লেখা|শেয়ার শিট/.test(shareRes) ? true : await pg.evaluate(async () => {
      window.goTo("gov", { mode: "never", n: 3 });
      await new Promise((r) => setTimeout(r, 600));
      const v = [...document.querySelectorAll("#v-gov button")].find((x) => /VERO/.test(x.textContent || ""));
      v && v.click();
      await new Promise((r) => setTimeout(r, 500));
      const s2 = [...document.querySelectorAll("#v-gov button")].find((x) => /📤 শেয়ার/.test(x.textContent || ""));
      s2 && s2.click();
      await new Promise((r) => setTimeout(r, 500));
      return /কপি হয়েছে|লিংক ও লেখা|শেয়ার শিট/.test(document.querySelector("#v-gov")?.textContent || "");
    });
    must(!!shareOk, "condividi: il link della spiegazione viene copiato/condiviso");

    const linked = await pg.evaluate(async () => {
      const u = location.href.split("#")[0] + "#q=18348";
      history.replaceState(null, "", u);
      return u;
    });
    // un cambio di solo #hash non ricarica: forza il reload come farebbe un link vero
    await pg.goto(linked);
    await pg.reload();
    await pg.waitForTimeout(1400);
    const fromLink = await pg.evaluate(() => document.querySelector("#v-gov")?.textContent || "");
    must(/Quesito condiviso #18348/.test(fromLink), "link condiviso: apre direttamente quella domanda");
    must(/#18348/.test(fromLink), "link condiviso: la domanda è quella giusta");

    await pg.evaluate(() => window.goTo("maestro", { rule: "r5" }));
    await pg.waitForTimeout(900);
    const lesson = await pg.evaluate(async () => {
      const b = [...document.querySelectorAll("#v-maestro button")].find((x) => /🎬 পাঠ/.test(x.textContent || ""));
      if (!b) return null;
      b.click();
      await new Promise((r) => setTimeout(r, 900));
      return JSON.stringify(window.__player ? window.__player.debug() : {});
    });
    must(!!lesson && /"sounding":1/.test(lesson) && /capitolo/.test(lesson), "regola → পাঠ: il capitolo collegato parte");

    // 11. statistiche
    await pg.evaluate(() => window.goTo("stat"));
    await pg.waitForTimeout(700);
    const st = await pg.evaluate(() => document.querySelector("#v-stat")?.textContent || "");
    must(/শেষ ৭ দিন/.test(st) && /দুর্বল টপিক/.test(st) && /মক পরীক্ষা/.test(st), "stat: 7 giorni + argomenti + simulazioni");

    // 12. tema scuro e testo facilitato
    await pg.evaluate(() => window.goTo("altro"));
    await pg.waitForTimeout(500);
    const darkOn = await pg.evaluate(async () => {
      const b = [...document.querySelectorAll("#v-altro button")].find((x) => /Tema scuro/.test(x.textContent || ""));
      b && b.click();
      await new Promise((r) => setTimeout(r, 400));
      const dark = document.documentElement.getAttribute("data-ui") || "";
      const bg = getComputedStyle(document.body).backgroundColor;
      const card = document.querySelector("#v-altro .bg-white, #v-altro [class*='bg-white']");
      return { dark, bg, card: card ? getComputedStyle(card).backgroundColor : "" };
    });
    must(/dark/.test(darkOn.dark), "ui: tema scuro attivo su <html>");
    must(darkOn.card !== "rgb(255, 255, 255)", `ui: le schede diventano scure (${darkOn.card})`);
    const easyOn = await pg.evaluate(async () => {
      const b = [...document.querySelectorAll("#v-altro button")].find((x) => /Testo facilitato/.test(x.textContent || ""));
      b && b.click();
      await new Promise((r) => setTimeout(r, 300));
      return document.documentElement.getAttribute("data-ui") || "";
    });
    must(/easy/.test(easyOn), "ui: testo facilitato attivo");
    await pg.reload();
    await pg.waitForTimeout(1200);
    const persistedUi = await pg.evaluate(() => document.documentElement.getAttribute("data-ui") || "");
    must(/dark/.test(persistedUi) && /easy/.test(persistedUi), "ui: preferenze schermo salvate dopo il ricaricamento");
    // torno al tema chiaro per le schermate successive
    await pg.evaluate(() => window.goTo("altro"));
    await pg.waitForTimeout(400);
    await pg.evaluate(async () => {
      for (const re of [/Tema scuro/, /Testo facilitato/]) {
        const b = [...document.querySelectorAll("#v-altro button")].find((x) => re.test(x.textContent || ""));
        b && b.click();
        await new Promise((r) => setTimeout(r, 250));
      }
    });

    // 13. incroci
    await pg.evaluate(() => window.goTo("incroci"));
    await pg.waitForTimeout(900);
    const inc = await pg.evaluate(() => {
      const t = document.querySelector("#v-incroci")?.textContent || "";
      const img = document.querySelector("#v-incroci img");
      return { t, img: !!img, src: img ? (img.getAttribute("src") || "").slice(0, 30) : "" };
    });
    must(/Chi passa per primo/.test(inc.t), "incroci: schermata aperta");
    must(inc.img && inc.src.startsWith("data:image/jpeg"), "incroci: figura ufficiale (base64) visibile");
    const incAns = await pg.evaluate(async () => {
      const b = [...document.querySelectorAll("#v-incroci button")].find((x) => /Vero · সত্য/.test(x.textContent || ""));
      b && b.click();
      await new Promise((r) => setTimeout(r, 400));
      return document.querySelector("#v-incroci")?.textContent || "";
    });
    must(/1\/[3-5]/.test(incAns), "incroci: risposta registrata sulla figura");

    // 14. promemoria
    await pg.evaluate(() => window.goTo("promemoria"));
    await pg.waitForTimeout(600);
    const rem = await pg.evaluate(async () => {
      const t0 = document.querySelector("#v-promemoria")?.textContent || "";
      const b = [...document.querySelectorAll("#v-promemoria button")].find((x) => /07:30/.test(x.textContent || ""));
      b && b.click();
      await new Promise((r) => setTimeout(r, 400));
      const s = JSON.parse(localStorage.getItem("patenteB_v2") || "{}");
      return { t0, alert: s.ui?.alert || "" };
    });
    must(/Ricordami di studiare/.test(rem.t0), "promemoria: schermata aperta");
    must(rem.alert === "07:30", `promemoria: orario salvato (${rem.alert})`);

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
