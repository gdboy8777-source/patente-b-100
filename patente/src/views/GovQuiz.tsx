import { useEffect, useMemo, useRef, useState } from "react";
import { official, figSrc, type OffQ, OFFICIAL_META } from "../lib/official";
import { buildMock, practice, smart, traps, due, wrongOnly, withFigure, neverSeen, neverSeenCount, ruleForTopic } from "../lib/bank";
import { logAnswer, recordAnswer, todayStr, update, useStore } from "../lib/store";
import { TOPICS, topicName } from "../data/core";
import { WORDS, TOPIC_BN } from "../data/words";
import { nav } from "../lib/nav";
import { sfx, speak } from "../lib/sfx";
import { shareQuestion } from "../lib/share";

import { Btn, Card, Label, Modal, Note, rateColor, Back, Ring } from "../lib/ui";
import Glyph, { type GlyphName } from "../components/Glyph";
import type { Go } from "../lib/nav";

type Run = { qs: OffQ[]; mock: boolean; title: string; id: number };

export default function GovQuiz({ go }: { go: Go }) {
  const s = useStore();
  const [run, setRun] = useState<Run | null>(null);
  const [n, setN] = useState(15);
  const [mode, setMode] = useState<"menu" | "topics" | "mistakes">("menu");

  const all = useMemo(() => official(), []);
  useEffect(() => {
    const p = nav.params;
    if (p.mock) start(buildMock(), true, "Simulazione d'esame · মক পরীক্ষা");
    else if (p.distributed) start(buildMock(), true, "Mock «distribuito» (25 argomenti) · ২৫ টপিক ধরে");
    else if (p.topic) start(practice(Number(p.topic), Number(p.n) || 15), false, `${p.topic}. ${topicName(Number(p.topic)).it}`);
    else if (p.traps) start(traps(Number(p.traps) || 20), false, "Parole trappola · ফাঁদ-শব্দ");
    else if (p.mode === "never") start(neverSeen(Number(p.n) || 20), false, "Domande mai viste · নতুন প্রশ্ন");
    else if (p.single) { const one = all.filter((q) => q.id === String(p.single)); if (one.length) start(one, false, `Quesito condiviso #${p.single}`); }
    else if (p.mode === "topics") setMode("topics");
    else if (p.mode === "mistakes") setMode("mistakes");
    nav.params = {};
    // eslint-disable-next-line
  }, []);

  const start = (qs: OffQ[], mock: boolean, title: string) => {
    if (!qs.length) return;
    sfx("sfx_page"); setRun({ qs, mock, title, id: Math.random() });
  };

  if (run) return <QuizRun key={run.id} run={run} go={go} onExit={() => setRun(null)} onStart={(qs, t) => start(qs, false, t)} onRedo={(qs) => start(qs, false, "Ripasso degli errori · ভুলের রিভিশন")} />;

  if (mode === "topics") return (
    <div className="space-y-3">
      <Back onClick={() => setMode("menu")}>Quiz</Back>
      <Card>
        <Label it="Pratica per argomento" bn="টপিক ধরে সরকারি প্রশ্ন · সঙ্গে সঙ্গে উত্তর" />
        <div className="grid grid-cols-1 gap-1.5">
          {TOPICS.map((t) => {
            const cnt = all.filter((q) => q.t === t.id).length;
            const done = s.topic[String(t.id)];
            const r = done && done.n ? done.c / done.n : null;
            return (
              <button key={t.id} onClick={() => start(practice(t.id, n), false, `${t.id}. ${t.it}`)}
                className="press flex items-center gap-3 text-left rounded-[14px] border border-[#E5E5E5] px-3 min-h-[56px] bg-white hover:border-[#CFEFB4]">
                <span className="w-[27px] h-[27px] rounded-[9px] grid place-items-center font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[11.5px] font-bold tnum shrink-0" style={{ background: "#eef4ff", color: rateColor(r) }}>{t.id}</span>
                <span className="flex-1 min-w-0">
                  <span className="block font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13.5px] font-semibold text-[#3C3C3C] leading-tight">{t.it}</span>
                  <span className="block text-[12px] text-[#AFAFAF] leading-tight font-[Hind_Siliguri,ui-sans-serif] truncate">{TOPIC_BN[t.id]?.title ?? t.bn}</span>
                </span>
                <span className="text-right shrink-0">
                  <span className="block font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[12.5px] font-bold tnum" style={{ color: rateColor(r) }}>{r === null ? "—" : Math.round(r * 100) + "%"}</span>
                  <span className="block text-[10.5px] text-[#B8B8B8] tnum">{cnt} dom.</span>
                </span>
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2 mt-3">
          <span className="text-[12px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">প্রতি বার</span>
          <div className="flex gap-1.5 ml-auto">
            {[10, 15, 20, 30].map((x) => (
              <button key={x} onClick={() => setN(x)} className={`press w-10 h-9 rounded-[11px] font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13px] font-bold tnum border ${n === x ? "bg-[#58CC02] text-white border-[#58CC02]" : "bg-white text-[#4B4B4B] border-[#E5E5E5]"}`}>{x}</button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );

  if (mode === "mistakes") return (
    <div className="space-y-3">
      <Back onClick={() => setMode("menu")}>Quiz</Back>
      <Card>
        <Label it="Quaderno degli errori" bn="ভুলের খাতা" />
        {s.wrong.length === 0 ? <Note>Nessun errore registrato. · এখনো কোনো ভুল জমেনি।</Note> : (
          <>
            <div className="text-[13px] text-[#4B4B4B] mb-2">
              <b className="tnum">{s.wrong.length}</b> affermazioni sbagliate · <span className="font-[Hind_Siliguri,ui-sans-serif]">{s.wrong.length}টি প্রশ্ন ভুল হয়েছে</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Btn onClick={() => start(wrongOnly(), false, "Errori · ভুলগুলো")}>Rifai gli errori</Btn>
              <Btn kind="sec" onClick={() => start(due(20), false, "Ripasso programmato")}>Ripasso di oggi</Btn>
            </div>
            <div className="mt-3 space-y-1 max-h-[52vh] overflow-y-auto pr-1">
              {all.filter((q) => s.mistakes[q.id]).slice(0, 80).map((q) => {
                const m = s.mistakes[q.id];
                return (
                  <div key={q.id} className="rounded-[12px] border border-[#F7F7F7] px-2.5 py-2">
                    <div className="flex items-center gap-2 text-[10.5px] text-[#B8B8B8]">
                      <span className="tnum">#{q.id}</span><span>· {topicName(q.t).it}</span>
                      <span className="ml-auto tnum">×{m.n}</span>
                    </div>
                    <div className="text-[12.5px] leading-[1.4] text-[#3C3C3C]">{q.q}</div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </Card>
      <Card>
        <Label it="Filtri rapidi" bn="দ্রুত ফিল্টার" />
        <div className="grid grid-cols-2 gap-2">
          <Btn kind="sec" onClick={() => start(traps(20), false, "Parole trappola")}>Parole trappola</Btn>
          <Btn kind="sec" onClick={() => start(withFigure(20), false, "Domande con figura")}>Con figura</Btn>
          <Btn kind="sec" onClick={() => { const q = neverSeen(20); if (q.length) start(q, false, "Domande mai viste · নতুন প্রশ্ন"); }}>Mai viste ({neverSeenCount()})</Btn>
        </div>
      </Card>
    </div>
  );

  const last = s.mock.slice(-5);
  const best = s.mock.length ? Math.max(...s.mock.map((m) => m.score)) : 0;
  return (
    <div className="space-y-3">
      <Card className="!p-4">
        <div className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#AFAFAF]">Banca ufficiale MIT</div>
        <h1 className="mt-0.5 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[24px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#3C3C3C]">
          Quiz ufficiale
        </h1>
        <p className="mt-1 text-[13px] leading-[1.45] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">
          প্রশ্ন হুবহু সরকারি তালিকা থেকে · বাংলা ব্যাখ্যা সঙ্গে
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            { v: OFFICIAL_META.n, l: "domande", b: "প্রশ্ন" },
            { v: OFFICIAL_META.withFig, l: "con figura", b: "ছবিসহ" },
            { v: OFFICIAL_META.figs, l: "figure", b: "ছবি" },
          ].map((x) => (
            <div key={x.l} className="rounded-[12px] bg-[#F7F7F7] px-2 py-2 text-center">
              <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[17px] font-semibold leading-none tnum text-[#3C3C3C]">{x.v}</div>
              <div className="mt-1 text-[10px] font-medium uppercase tracking-[0.03em] text-[#AFAFAF]">{x.l}</div>
              <div className="text-[10.5px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">{x.b}</div>
            </div>
          ))}
        </div>
        <Btn full kind="pri" className="mt-3" onClick={() => start(buildMock(), true, "Simulazione d'esame · মক পরীক্ষা")}>
          Simulazione · ৩০ প্রশ্ন / ২০ মিনিট
        </Btn>
        <div className="mt-2 text-[11.5px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif] text-center">
          আসল পরীক্ষার মতো: ৩০ প্রশ্ন, ২০ মিনিট, সর্বোচ্চ ৩ ভুল।
        </div>
      </Card>

      {last.length > 0 && (
        <Card>
          <Label it="Ultime simulazioni" bn="সর্বশেষ মকগুলো" right={<span className="text-[11.5px] text-[#AFAFAF] tnum">best {best}/30</span>} />
          <div className="flex items-end gap-1.5 h-[54px]">
            {last.map((m, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1" title={`${m.score}/30 · ${m.errors} errori · ${m.date}`}>
                <div className="w-full rounded-t-[6px]" style={{ height: Math.max(4, (m.score / 30) * 40), background: m.errors <= 2 ? "#58CC02" : m.errors <= 3 ? "#f4b942" : "#FF4B4B" }} />
                <span className="text-[10px] tnum text-[#AFAFAF]">{m.score}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      <div className="grid grid-cols-2 gap-2.5">
        {[
          { t: "Pratica per argomento", b: "২৫ টপিক · সঙ্গে উত্তর", i: "target", f: () => setMode("topics") },
          { t: "Quaderno errori", b: `ভুলের খাতা · ${s.wrong.length}`, i: "notebook", f: () => setMode("mistakes") },
          { t: "Drill intelligente", b: "দুর্বল জায়গা আগে", i: "brain", f: () => start(smart(20), false, "Drill intelligente") },
          { t: "Parole trappola", b: "sempre / mai / solo", i: "hook", f: () => start(traps(20), false, "Parole trappola") },
          { t: "Domande mai viste", b: `যেগুলো এখনো আসেনি · ${neverSeenCount()}`, i: "sprout", f: () => start(neverSeen(20), false, "Domande mai viste · নতুন প্রশ্ন") },
        ].map((x) => (
          <button key={x.t} onClick={x.f} className="press text-left bg-white rounded-[18px] border border-[#E5E5E5] card-elev p-3 min-h-[92px]">
            <Glyph n={x.i as GlyphName} size={22} color="#58CC02" />
            <div className="mt-1.5 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13px] font-bold text-[#3C3C3C] leading-tight">{x.t}</div>
            <div className="text-[11.5px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif] leading-tight">{x.b}</div>
          </button>
        ))}
      </div>

      <Card>
        <Label it="Listato ufficiale: cosa contiene" bn="সরকারি তালিকায় কী আছে" />
        <div className="space-y-1">
          {TOPICS.map((t) => {
            const c = all.filter((q) => q.t === t.id).length;
            const fig = all.filter((q) => q.t === t.id && q.f >= 0).length;
            return (
              <button key={t.id} onClick={() => start(practice(t.id, n), false, `${t.id}. ${t.it}`)} className="press w-full flex items-center gap-2 min-h-[34px] rounded-[9px] px-1 hover:bg-[#FAFAFA] text-left">
                <span className="w-[19px] shrink-0 text-[10.5px] font-extrabold tnum text-[#AFAFAF]">{t.id}</span>
                <span className="flex-1 min-w-0 truncate text-[12px] text-[#4B4B4B]">{t.it}</span>
                {fig > 0 && <span className="text-[10px] text-[#1CB0F6] tnum shrink-0">{fig} img</span>}
                <span className="shrink-0 text-[11px] font-extrabold tnum text-[#58CC02]">{c}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-2 flex items-center justify-between text-[11px] text-[#B8B8B8] tnum">
          <span>totale {OFFICIAL_META.n}</span>
          <span>{OFFICIAL_META.vero} VERO · {OFFICIAL_META.n - OFFICIAL_META.vero} FALSO</span>
        </div>
      </Card>
      <Note>
        Fonte: MIT, «210926_Conseguimento A-B italiano» — il listato in esercizio (7.020 affermazioni, 715 quesiti, 320 figure).
        Testi e risposte non sono modificati. · সূত্র: ইতালিয়ান পরিবহন মন্ত্রণালয়ের (MIT) সরকারি listato; প্রশ্ন ও উত্তর অপরিবর্তিত।
      </Note>
      <button onClick={() => go("nuovo")} className="press w-full text-left rounded-[14px] border border-[#FFE9A8] bg-[#FFF8E1] px-3 py-2.5">
        <span className="block font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[12.5px] font-bold text-[#8a6a12]">Nuovo listato 2024 · 7.185 affermazioni — pubblicato, non ancora in esercizio</span>
        <span className="block text-[11.5px] text-[#7e6a2c] font-[Hind_Siliguri,ui-sans-serif]">২০২৪-এর নতুন তালিকা দেখো (এখনো পরীক্ষায় আসে না) →</span>
      </button>
    </div>
  );
}

/** Glossario: evidenzia le parole italiane note dentro la frase, senza riscriverla. */
function Gloss({ q }: { q: string }) {
  const parts = q.split(/([A-Za-zÀ-ÿ]+)/g);
  return (
    <>{parts.map((p, i) => {
      const k = p.toLowerCase().replace(/[^a-zàèéìòù']/g, "");
      const bn = WORDS[k];
      return bn ? <span key={i} className="underline decoration-[#FFC800] decoration-2 underline-offset-2" title={bn}>{p}</span> : <span key={i}>{p}</span>;
    })}</>
  );
}

function QuizRun({ run, onExit, onRedo, go, onStart }: { run: Run; onExit: () => void; onRedo: (qs: OffQ[]) => void; go: Go; onStart: (qs: OffQ[], t: string) => void }) {
  const s = useStore();
  const { qs, mock } = run; const N = qs.length;
  const [ans, setAns] = useState<(boolean | null)[]>(() => Array(N).fill(null));
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(20 * 60);
  const [fin, setFin] = useState(false);
  const [ask, setAsk] = useState<null | "exit" | "finish">(null);
  const [spent, setSpent] = useState(0);
  const [t0] = useState(Date.now());
  const [gloss, setGloss] = useState(true);
  const ansRef = useRef(ans); ansRef.current = ans;
  const finRef = useRef(false);
  const [res, setRes] = useState<{ errors: number; blank: number; score: number } | null>(null);
  const [focus, setFocus] = useState<number | null>(null);
  const [shared, setShared] = useState<null | "share" | "copy" | "text">(null);

  const finish = () => {
    if (finRef.current) return;
    finRef.current = true; setFin(true);
    const a = ansRef.current; const secs = Math.round((Date.now() - t0) / 1000);
    setSpent(secs);
    let errors = 0, blank = 0;
    update((s) => {
      qs.forEach((q, k) => {
        const my = a[k];
        if (my === null) { blank++; errors++; recordAnswer(s, q.id, q.t, false, null); return; }
        const ok = my === q.a;
        if (!ok) errors++;
        recordAnswer(s, q.id, q.t, ok, my);
      });
      if (mock) s.mock.push({ date: todayStr(), score: N - errors, errors, blank, secs, official: true });
    });
    setRes({ errors, blank, score: N - errors });
    sfx(errors <= 3 ? "sfx_pass" : "sfx_wrong");
  };

  useEffect(() => {
    if (!mock || fin) return;
    const id = setInterval(() => setLeft((l) => { if (l <= 1) { clearInterval(id); setTimeout(finish, 0); return 0; } if (l <= 11) sfx("sfx_tick"); return l - 1; }), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line
  }, [mock, fin]);

  const pick = (v: boolean) => {
    const a = ans.slice(); a[i] = v; setAns(a);
    if (!mock) logAnswer(qs[i].id, v === qs[i].a);
    sfx("sfx_tap");
    // con «Correggi subito» non salto: prima leggo la correzione, poi passo io
    const auto = !s.ui.fix;
    if (!mock && auto && i < N - 1) setTimeout(() => setI(i + 1), 260);
  };

  if (fin && res) {
    const wrong = qs.map((q, k) => ({ q, k })).filter(({ q, k }) => ans[k] !== q.a);
    const byTopic: Record<number, { e: number; n: number }> = {};
    qs.forEach((q, k) => { const x = byTopic[q.t] || { e: 0, n: 0 }; x.n++; if (ans[k] !== q.a) x.e++; byTopic[q.t] = x; });
    const pass = res.errors <= 3;
    return (
      <div className="space-y-3">
        <Card className="!p-4">
          <div className="flex items-center gap-4">
            <Ring v={res.score / N} size={76} stroke={7} color={pass ? (mock ? "#58CC02" : "#58CC02") : "#FF4B4B"}>
              <div className="text-center">
                <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[19px] font-semibold leading-none tnum text-[#3C3C3C]">{res.score}</div>
                <div className="text-[9.5px] text-[#AFAFAF] tnum">/{N}</div>
              </div>
            </Ring>
            <div className="flex-1 min-w-0">
              <div className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#AFAFAF]">{mock ? "Simulazione d'esame" : "Sessione di pratica"}</div>
              <div className="mt-0.5 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[19px] font-semibold leading-tight text-[#3C3C3C]">
                {mock ? (pass ? "Promosso" : "Rimandato") : "Completata"}
              </div>
              <div className="text-[13px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif] leading-tight">
                {mock ? (pass ? `পাশ — ${res.errors} ভুল (সীমা ৩)` : `ফেল — ${res.errors} ভুল`) : `${res.errors} ভুল · ${res.blank} উত্তর নেই`}
              </div>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[{ v: res.errors, l: "errori", b: "ভুল" }, { v: res.blank, l: "vuote", b: "উত্তর নেই" }, { v: `${Math.floor(spent / 60)}′${String(spent % 60).padStart(2, "0")}″`, l: "tempo", b: "সময়" }].map((x) => (
              <div key={x.l} className="rounded-[12px] bg-[#F7F7F7] py-1.5 text-center">
                <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[16px] font-semibold tnum text-[#3C3C3C]">{x.v}</div>
                <div className="text-[10px] font-medium uppercase tracking-[0.03em] text-[#AFAFAF]">{x.l}</div>
                <div className="text-[10.5px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">{x.b}</div>
              </div>
            ))}
          </div>
          {mock && (
            <div className="mt-2 text-[11.5px] leading-[1.5] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">
              সরকারি নিয়ম: ৩ ভুল পর্যন্ত পাশ। নিজের লক্ষ্য ৩০/৩০ — এটা সরকারি নিয়ম নয়।
            </div>
          )}
        </Card>

        {Object.keys(byTopic).length > 1 && (
          <Card>
            <Label it="Argomenti" bn="কোন টপিকে ভুল হয়েছে" />
            <div className="space-y-1">
              {Object.entries(byTopic).filter(([, v]) => v.e > 0).map(([t, v]) => (
                <div key={t} className="flex items-center gap-2 text-[12px]">
                  <span className="flex-1 truncate text-[#4B4B4B]">{Number(t)}. {topicName(Number(t)).it}</span>
                  <span className="font-bold tnum text-[#EA2B2B]">{v.e}/{v.n}</span>
                </div>
              ))}
              {Object.values(byTopic).every((v) => v.e === 0) && <div className="text-[12.5px] text-[#58CC02] font-semibold">Nessun errore · কোনো ভুল নেই 🎉</div>}
            </div>
          </Card>
        )}

        <Card>
          <Label it="Controlla le risposte" bn="প্রতিটা প্রশ্ন আলাদা করে দেখো" />
          <div className="mt-1 grid grid-cols-5 gap-1.5">
            {qs.map((qq, k) => {
              const ok = ans[k] === qq.a;
              return (
                <button key={qq.id} onClick={() => setFocus(k)}
                  className={`press min-h-[34px] rounded-[9px] text-[11.5px] font-bold tnum ${focus === k ? "ring-2 ring-[#58CC02] ring-offset-1" : ""}`}
                  style={{ background: ans[k] === null ? "#F7F7F7" : ok ? "#cdefd9" : "#FFDFE0" }}>{k + 1}</button>
              );
            })}
          </div>
          {focus !== null && (() => {
            const qq = qs[focus];
            return (
              <div className="mt-2 rounded-[12px] border border-[#F7F7F7] p-2">
                <div className="flex items-center gap-2 text-[10px] text-[#B8B8B8] tnum">
                  <span>#{qq.id} · {qq.t}. {topicName(qq.t).it}</span>
                  <span className={`ml-auto font-bold ${ans[focus] === qq.a ? "text-[#58CC02]" : "text-[#EA2B2B]"}`}>
                    {ans[focus] === null ? "—" : ans[focus] ? "VERO" : "FALSO"} / {qq.a ? "VERO" : "FALSO"}
                  </span>
                </div>
                {qq.f >= 0 && <img src={figSrc(qq.f)} alt="figura ufficiale" className="h-20 object-contain my-1" />}
                <div className="text-[12.5px] leading-[1.45] text-[#3C3C3C]">{qq.q}</div>
                <button onClick={() => speak(qq.q, "it-IT")} className="press mt-1 text-[10.5px] font-semibold text-[#58CC02]">🔊 Ascolta in italiano</button>
              </div>
            );
          })()}
        </Card>

        <div className="grid grid-cols-2 gap-2">
          <Btn onClick={onExit}>Menu quiz · মেনু</Btn>
          <Btn kind="red" disabled={!wrong.length} onClick={() => onRedo(wrong.map((w) => w.q))}>Rifai errori · আবার</Btn>
        </div>

        {wrong.length > 0 && <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13px] font-bold uppercase tracking-[0.1em] text-[#B8B8B8]">
          Revisione · রিভিউ ({wrong.length})
        </div>}
        {wrong.map(({ q, k }) => (
          <Card key={q.id}>
            <div className="text-[10.5px] text-[#B8B8B8] tnum">#{q.id} · {q.t}. {topicName(q.t).it}</div>
            {q.f >= 0 && <div className="my-2 rounded-[14px] bg-[#FAFAFA] border border-[#F7F7F7] flex items-center justify-center" style={{ height: 116 }}>
              <img src={figSrc(q.f)} alt="figura ufficiale" className="max-w-full max-h-full object-contain" />
            </div>}
            <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[15px] font-semibold leading-[1.4] text-[#3C3C3C]">{q.q}</div>
            <div className="mt-2 text-[12.5px]">
              <b>Tua risposta:</b> {ans[k] === null ? "—" : ans[k] ? "VERO" : "FALSO"} · <b className="text-[#58CC02]">Corretta: {q.a ? "VERO" : "FALSO"}</b>
            </div>
            <div className="mt-1.5 rounded-[10px] bg-[#f2f7ff] border border-[#EEF9E4] p-2 text-[12.5px] leading-[1.55] text-[#4B4B4B]">
              <div className="font-bold text-[#58CC02] mb-1">Parole chiave · শব্দগুলো</div>
              <Gloss q={q.q} />
            </div>
            <div className="mt-1.5 text-[12px] leading-[1.5] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">
              {q.a ? "এই উক্তিটি সরকারি তালিকায় সত্য (VERO)।" : "এই উক্তিটি সরকারি তালিকায় মিথ্যা (FALSO)।"} টপিক: {TOPIC_BN[q.t]?.title}. {TOPIC_BN[q.t]?.line}
            </div>
          </Card>
        ))}
      </div>
    );
  }

  const q = qs[i]; const answered = ans[i] !== null;
  const right = answered && ans[i] === q.a;
  const done = ans.filter((a) => a !== null).length;
  const mm = String(Math.floor(left / 60)).padStart(2, "0"), ss = String(left % 60).padStart(2, "0");
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2.5">
        <button onClick={() => setAsk("exit")} aria-label="Esci" className="press w-10 h-10 rounded-[13px] bg-white border border-[#E5E5E5] grid place-items-center shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="#4B4B4B" strokeWidth="2.2" strokeLinecap="round" /></svg>
        </button>
        <div className="flex-1 min-w-0">
          <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13.5px] font-bold text-[#3C3C3C] leading-tight truncate">{run.title}</div>
          <div className="text-[11.5px] text-[#AFAFAF] leading-tight">Domanda <b className="text-[#58CC02] tnum">{i + 1}</b>/{N} · risposte <b className="tnum">{done}</b></div>
        </div>
        {mock && <div className={`px-3 py-2 rounded-[13px] font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] font-extrabold text-[17px] tnum shrink-0 border ${left < 120 ? "bg-[#FFF0F0] text-[#EA2B2B] border-[#FFDFE0]" : "bg-[#eef4ff] text-[#58CC02] border-[#D7EFFF]"}`}>{mm}:{ss}</div>}
      </div>
      <div className="h-1 rounded-full bg-[#E5E5E5] overflow-hidden">
        <div className="h-full rounded-full bg-gradient-to-r from-[#58CC02] to-[#58CC02] transition-[width] duration-500" style={{ width: `${(done / N) * 100}%` }} />
      </div>

      <Card className="!rounded-[24px] !p-5 min-h-[190px] flex flex-col justify-center">
        {q.f >= 0 && (
          <div className="mb-3 rounded-[16px] bg-[#FAFAFA] border border-[#F7F7F7] flex items-center justify-center" style={{ height: 150 }}>
            <img src={figSrc(q.f)} alt="figura ufficiale del listato" className="max-w-full max-h-full object-contain p-1" />
          </div>
        )}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#B8B8B8]">{q.f >= 0 ? "Figura ufficiale" : "Affermazione"}</span>
          <span className="text-[10px] text-[#B8B8B8] tnum">#{q.id}</span>
          <button onClick={() => speak(q.q, "it-IT")} aria-label="Ascolta la domanda in italiano"
            className="press text-[10.5px] font-semibold rounded-full px-2 py-0.5 border bg-white border-[#E5E5E5] text-[#58CC02] ml-auto">🔊 Ascolta</button>
          <button onClick={() => setGloss(!gloss)} className={`press text-[10.5px] font-semibold rounded-full px-2 py-0.5 border ${gloss ? "bg-[#eef4ff] border-[#D7FFB8] text-[#58CC02]" : "bg-white border-[#E5E5E5] text-[#B8B8B8]"}`}>বাংলা শব্দ</button>
        </div>
        <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[19px] font-semibold leading-[1.42] tracking-[-0.015em] text-[#3C3C3C]">
          {gloss ? <Gloss q={q.q} /> : q.q}
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        {[true, false].map((v) => {
          const sel = ans[i] === v, show = !mock && answered, ok = q.a === v;
          const cls = show
            ? ok ? "bg-[#58CC02] text-white border-[#58CC02]" : sel ? "bg-[#FF4B4B] text-white border-[#FF4B4B]" : "bg-white text-[#D4D4D4] border-[#E5E5E5]"
            : sel ? "bg-[#58CC02] text-white border-[#58CC02]" : v ? "bg-white text-[#58CC02] border-[#CFEFB4]" : "bg-white text-[#EA2B2B] border-[#FFDFE0]";
          return (
            <button key={String(v)} onClick={() => pick(v)} aria-pressed={sel}
              className={`press min-h-[86px] rounded-[20px] flex flex-col items-center justify-center gap-0.5 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] font-extrabold text-[19px] border-2 transition-colors ${cls}`}>
              {v ? "VERO" : "FALSO"}
              <span className="text-[11.5px] font-medium opacity-70 font-[Hind_Siliguri,ui-sans-serif]">{v ? "সত্য" : "মিথ্যা"}</span>
            </button>
          );
        })}
      </div>

      {!mock && answered && (
        <Card className={`pop !rounded-[20px] ${right ? "!bg-[#eaf7ee] !border-[#D7FFB8]" : "!bg-[#FFF0F0] !border-[#FFDFE0]"}`}>
          <div className="flex items-center gap-2">
            <span className={`w-7 h-7 rounded-full grid place-items-center shrink-0 ${right ? "bg-[#58CC02]" : "bg-[#FF4B4B]"}`}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                {right ? <path d="M4 12.5l5 5L20 6.5" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M6 6l12 12M18 6L6 18" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />}
              </svg>
            </span>
            <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[14.5px] font-bold" style={{ color: right ? "#58CC02" : "#EA2B2B" }}>{right ? "Corretto · ঠিক" : "Sbagliato · ভুল"}</div>
            {!right && <span className="ml-auto text-[11.5px] font-semibold text-[#AFAFAF]">Giusta: <b className="text-[#3C3C3C]">{q.a ? "VERO" : "FALSO"}</b></span>}
          </div>
          <div className="mt-2 text-[12px] font-semibold text-[#58CC02]">Argomento {q.t} · {topicName(q.t).it}</div>
          <div className="mt-1 font-[Hind_Siliguri,ui-sans-serif] text-[13px] leading-[1.65] text-[#4B4B4B]">
            {TOPIC_BN[q.t]?.line} {q.a ? "এই বাক্যটি সরকারি তালিকায় সত্য।" : "এই বাক্যটি সরকারি তালিকায় মিথ্যা — ভেতরের শব্দটা খেয়াল করো।"}
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <button onClick={() => speak(q.a ? "La risposta corretta è vero." : "La risposta corretta è falso.", "it-IT")}
              className="press min-h-[32px] rounded-full bg-white border border-[#E5E5E5] px-2.5 text-[11px] font-semibold text-[#58CC02]">🔊 Perché</button>
            <button onClick={() => go("maestro", { rule: ruleForTopic(q.t) })}
              className="press min-h-[32px] rounded-full bg-white border border-[#E5E5E5] px-2.5 text-[11px] font-semibold text-[#58CC02]">🎧 নিয়ম শোনো</button>
            <button onClick={() => onStart(qs.filter((x) => x.t === q.t && x.id !== q.id).slice(0, 5), `Ripasso: ${topicName(q.t).it}`)}
              disabled={!qs.some((x) => x.t === q.t && x.id !== q.id)}
              className="press min-h-[32px] rounded-full bg-white border border-[#E5E5E5] px-2.5 text-[11px] font-semibold text-[#58CC02] disabled:opacity-40">↻ একই টপিক</button>
            <button onClick={async () => { const r = await shareQuestion(q, topicName(q.t).it); setShared(r); setTimeout(() => setShared(null), 2200); }}
              className="press min-h-[32px] rounded-full bg-white border border-[#E5E5E5] px-2.5 text-[11px] font-semibold text-[#58CC02]">📤 শেয়ার</button>
            {!mock && i < N - 1 && (
              <button onClick={() => setI(i + 1)} className="press ml-auto min-h-[32px] rounded-full bg-[#58CC02] px-3 text-[11.5px] font-bold text-white">পরের ›</button>
            )}
          </div>
        </Card>
      )}

      {shared && (
        <div className="pop rounded-[12px] bg-[#eaf7ee] border border-[#D7FFB8] px-2.5 py-1.5 text-[11.5px] font-semibold text-[#58CC02]">
          {shared === "share" ? "শেয়ার শিট খোলা হয়েছে" : shared === "copy" ? "কপি হয়েছে — paste করে পাঠাও" : "লিংক ও লেখা তৈরি হয়েছে (clipboard ব্লকড)"}
        </div>
      )}

      <div className="grid grid-cols-10 gap-1">
        {ans.map((a, k) => {
          const cur = k === i;
          const bg = a === null ? "#F7F7F7" : mock ? "#D7EFFF" : a === qs[k].a ? "#cdefd9" : "#FFDFE0";
          return (
            <button key={k} onClick={() => setI(k)} title={`Domanda ${k + 1}`}
              className={`press min-h-[30px] rounded-[8px] font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[11.5px] font-bold tnum ${cur ? "ring-2 ring-[#58CC02] ring-offset-1" : ""}`}
              style={{ background: bg }}>{k + 1}</button>
          );
        })}
      </div>

      {ask && (
        <Modal onClose={() => setAsk(null)}>
          <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[17px] font-bold text-[#3C3C3C]">{ask === "exit" ? "Uscire dal quiz?" : "Finire adesso?"}</div>
          <div className="mt-1 text-[13px] text-[#4B4B4B] leading-snug">
            {ask === "exit" ? "Le risposte già date restano nel progresso." : `${N - done} domande senza risposta: in esame sarebbero errori.`}
          </div>
          <div className="mt-1 text-[12.5px] text-[#AFAFAF] leading-snug font-[Hind_Siliguri,ui-sans-serif]">
            {ask === "exit" ? "যা উত্তর দিয়েছ, সেগুলো সেভ থাকবে।" : `${N - done}টি প্রশ্নের উত্তর নেই — পরীক্ষায় এগুলো ভুল ধরা হতো।`}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Btn kind="sec" onClick={() => setAsk(null)}>No, resto</Btn>
            <Btn kind="red" onClick={() => { const a = ask; setAsk(null); a === "exit" ? onExit() : finish(); }}>{ask === "exit" ? "Esci" : "Finisci"}</Btn>
          </div>
        </Modal>
      )}

      <div className="grid grid-cols-3 gap-2">
        <Btn kind="sec" disabled={i === 0} onClick={() => setI(i - 1)}>‹ Prec.</Btn>
        <Btn kind="sec" disabled={i === N - 1} onClick={() => setI(i + 1)}>Succ. ›</Btn>
        <Btn kind="red" onClick={() => (done < N ? setAsk("finish") : finish())}>Fine ({done}/{N})</Btn>
      </div>
    </div>
  );
}
