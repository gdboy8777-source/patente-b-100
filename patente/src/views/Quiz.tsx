import { useEffect, useRef, useState } from "react";
import { TOPICS, topicName, EXAM, EXAM_DOUBLE } from "../data/core";
import { buildMock, buildSmart, QUESTIONS, shuffle, type Question } from "../lib/questions";
import { nav } from "../lib/nav";
import { sfx } from "../lib/sfx";
import { leitnerAnswer, todayStr, topicRate, update, useStore } from "../lib/store";
import { Bi, Btn, Card, Note, rateColor } from "../lib/ui";
import type { Go } from "../lib/nav";

type Run = { qs: Question[]; mock: boolean; title: string; id?: number };

export default function Quiz({ go }: { go: Go }) {
  const s = useStore();
  const [run, setRun] = useState<Run | null>(null);
  const [n, setN] = useState(15);
  useEffect(() => {
    const p = nav.params;
    if (p.mock) start({ qs: buildMock(), mock: true, title: "Simulazione d'esame · মক পরীক্ষা" });
    else if (p.topic) { const t = p.topic as number; start({ qs: shuffle(QUESTIONS.filter((q) => q.t === t)).slice(0, p.n || 15), mock: false, title: `${t}. ${topicName(t).it}` }); }
    else if (p.drill) startDrill();
    else if (p.smart) start({ qs: buildSmart(p.n || 20), mock: false, title: "Drill intelligente · স্মার্ট ড্রিল" });
    nav.params = {};
    // eslint-disable-next-line
  }, []);
  const start = (r: Run) => { sfx("sfx_page"); setRun({ ...r, id: Math.random() }); };
  const startDrill = () => { const ids = new Set(s.wrong); const qs = shuffle(QUESTIONS.filter((q) => ids.has(q.id))); if (qs.length) start({ qs, mock: false, title: "Ripasso errori · ভুলের ড্রিল" }); };
  if (run) return <QuizRun key={run.id} run={run} onExit={() => setRun(null)} onRedo={(qs) => start({ qs, mock: false, title: "Ripasso degli errori · ভুলগুলোর রিভিশন" })} />;
  return (
    <div className="space-y-3">
      <Card>
        <Bi big it="Simulazione d'esame" bn="মক পরীক্ষা (হুবহু আসল নিয়ম)" />
        <ul className="text-sm mt-2 space-y-1">{EXAM.map((e) => <li key={e.it}>• {e.it}<span className="text-slate-600"> — {e.bn}</span></li>)}</ul>
        <Btn className="w-full mt-3" onClick={() => start({ qs: buildMock(), mock: true, title: "Simulazione d'esame · মক পরীক্ষা" })}>▶ Inizia simulazione (30 domande · 20:00)</Btn>
        {s.mock.length > 0 && <div className="mt-2 text-sm">Ultime · সাম্প্রতিক: {s.mock.slice(-5).map((m, i) => <span key={i} className="inline-block mr-1 px-2 rounded text-white font-bold" style={{ background: m.errors <= 3 ? "#1f9d62" : "#d0263a" }}>{m.errors}✗</span>)}</div>}
      </Card>
      <Card>
        <Bi it="Drill intelligente" bn="স্মার্ট ড্রিল — দুর্বল জায়গা আগে" />
        <div className="mt-2 flex flex-wrap gap-2">
          {[10, 20, 30].map((x) => <Btn key={x} kind={x === 20 ? "pri" : "sec"} onClick={() => start({ qs: buildSmart(x), mock: false, title: `Drill intelligente · ${x} প্রশ্ন` })}>{x} · {x}টি</Btn>)}
        </div>
        <div className="text-xs text-slate-600 mt-2">Priorità: errori recenti → argomenti rossi → schede scadute (Leitner) → domande mai viste. · আগে ভুল প্রশ্ন, তারপর দুর্বল টপিক, তারপর পুরনো কার্ড, শেষে নতুন।</div>
      </Card>
      <Card>
        <Bi it="Ripasso errori" bn="ভুলের ড্রিল" />
        <Btn kind="red" className="mt-2" disabled={!s.wrong.length} onClick={startDrill}>Ripassa {s.wrong.length} errori · {s.wrong.length}টি ভুল</Btn>
      </Card>
      <Card>
        <Bi it="Pratica per argomento" bn="টপিক ধরে অনুশীলন (২৫ টপিক · সঙ্গে সঙ্গে উত্তর)" />
        <div className="flex gap-2 my-2 items-center text-sm">Domande · প্রশ্ন: {[10, 15, 20, 30].map((x) => <button key={x} onClick={() => setN(x)} className={`min-w-[44px] min-h-[44px] rounded-xl border font-bold ${n === x ? "bg-[#0e7a4e] text-white" : "bg-white"}`}>{x}</button>)}</div>
        <div className="space-y-1.5">
          {TOPICS.map((t) => { const r = topicRate(s, t.id); const cnt = QUESTIONS.filter((q) => q.t === t.id).length; return (
            <button key={t.id} onClick={() => start({ qs: shuffle(QUESTIONS.filter((q) => q.t === t.id)).slice(0, n), mock: false, title: `${t.id}. ${t.it}` })} className="w-full flex items-center gap-2 text-left rounded-xl border border-slate-200 px-3 min-h-[52px] bg-white">
              <span className="w-4 h-4 rounded-full shrink-0" style={{ background: rateColor(r) }} />
              <span className="flex-1 text-sm"><b>{t.id}.</b> {t.it}{EXAM_DOUBLE.includes(t.id) ? " ×2" : ""}<span className="block text-slate-600">{t.bn}</span></span>
              <span className="text-xs text-slate-500">{cnt}</span>
            </button>); })}
        </div>
        <div className="mt-3"><Note>Banca dati: {QUESTIONS.length} domande scritte per questa app (non è l'elenco ufficiale ministeriale). Il quiz ufficiale: ilportaledellautomobilista.it/it/quiz-patente · প্রশ্নগুলো এই অ্যাপের জন্য লেখা, সরকারি তালিকা নয়।</Note></div>
      </Card>
      <div className="hidden"><button onClick={() => go("quiz")} /></div>
    </div>
  );
}

function QuizRun({ run, onExit, onRedo }: { run: Run; onExit: () => void; onRedo: (qs: Question[]) => void }) {
  const { qs, mock } = run; const N = qs.length;
  const [ans, setAns] = useState<(boolean | null)[]>(() => Array(N).fill(null));
  const [i, setI] = useState(0); const [left, setLeft] = useState(20 * 60); const [fin, setFin] = useState(false);
  const [t0] = useState(Date.now()); const [spent, setSpent] = useState(0);
  const ansRef = useRef(ans); ansRef.current = ans;
  const finish = (timeUp = false) => {
    if (fin) return; setFin(true); setSpent(Math.round((Date.now() - t0) / 1000)); const a = ansRef.current;
    let errors = 0;
    update((s) => {
      qs.forEach((q, k) => {
        const ok = a[k] === q.a; if (!ok) errors++;
        const t = s.topic[q.t] || { c: 0, n: 0 }; t.n++; if (ok) t.c++; s.topic[q.t] = t;
        if (!ok) { if (!s.wrong.includes(q.id)) s.wrong.push(q.id); } else s.wrong = s.wrong.filter((w) => w !== q.id);
      });
      if (mock) s.mock.push({ date: todayStr(), score: N - errors, errors });
    });
    sfx(timeUp ? "sfx_timeup" : errors <= 3 ? "sfx_pass" : "sfx_wrong");
  };
  useEffect(() => {
    if (!mock || fin) return;
    const id = setInterval(() => setLeft((l) => { if (l <= 1) { clearInterval(id); setTimeout(() => finish(true), 0); return 0; } if (l <= 11) sfx("sfx_tick"); return l - 1; }), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line
  }, [mock, fin]);
  const pick = (v: boolean) => {
    if (!mock && ans[i] !== null) return;
    const a = ans.slice(); a[i] = v; setAns(a);
    if (!mock) { sfx(v === qs[i].a ? "sfx_correct" : "sfx_wrong"); update((s) => leitnerAnswer(s, "q:" + qs[i].id, v === qs[i].a)); } else sfx("sfx_tap");
  };
  if (fin) {
    const wrong = qs.map((q, k) => ({ q, k })).filter(({ q, k }) => ans[k] !== q.a);
    const errors = wrong.length; const pass = errors <= 3;
    const fourth = wrong[3]?.k;
    return (
      <div className="space-y-3">
        <Card className={pass ? "!bg-emerald-50" : "!bg-red-50"}>
          <div className="text-2xl font-bold">{mock ? (pass ? "PROMOSSO · পাস ✅" : "BOCCIATO · ফেল ❌") : "Risultato · ফল"}</div>
          <div className="text-lg">{N - errors} / {N} corrette · ঠিক · <b>{errors}</b> errori · ভুল</div>
          {mock && !pass && <div className="text-sm mt-1">Il 4° errore è alla domanda {fourth + 1}. In esame la prova finirebbe lì; qui puoi vedere tutto. · ৪র্থ ভুল প্রশ্ন {fourth + 1}-এ। আসল পরীক্ষায় এখানেই শেষ হতো; এখানে বাকিটা দেখতে পারো।</div>}
          {mock && ans.some((a) => a === null) && <div className="text-sm mt-1">Senza risposta = errore ({ans.filter((a) => a === null).length}). · উত্তর না দেওয়া = ভুল।</div>}
          <div className="text-sm mt-1">Tempo · সময়: {Math.floor(spent / 60)}:{String(spent % 60).padStart(2, "0")}</div>
        </Card>
        {(() => {
          const per: Record<number, { n: number; e: number }> = {};
          qs.forEach((q, k) => { const o = per[q.t] || { n: 0, e: 0 }; o.n++; if (ans[k] !== q.a) o.e++; per[q.t] = o; });
          const rows = Object.entries(per).filter(([, v]) => v.e > 0).sort((a, b) => b[1].e - a[1].e);
          return rows.length ? (
            <Card>
              <div className="font-bold mb-1">Argomenti da rivedere · যে টপিকে ভুল হয়েছে</div>
              {rows.map(([t, v]) => (
                <div key={t} className="flex items-center gap-2 py-1 text-sm">
                  <span className="w-3 h-3 rounded-full shrink-0" style={{ background: "#d0263a" }} />
                  <span className="flex-1">{t}. {topicName(Number(t)).it}<span className="block text-slate-600">{topicName(Number(t)).bn}</span></span>
                  <b className="text-red-700">{v.e}/{v.n}</b>
                </div>
              ))}
            </Card>
          ) : null;
        })()}
        <div className="grid grid-cols-2 gap-2">
          <Btn onClick={onExit}>Torna al menu · মেনু</Btn>
          <Btn kind="red" disabled={!wrong.length} onClick={() => onRedo(wrong.map((w) => w.q))}>Rifai gli errori · আবার</Btn>
        </div>
        <div className="font-bold">Revisione errori · ভুলের রিভিউ ({errors})</div>
        {wrong.map(({ q, k }) => (
          <Card key={q.id}>
            <div className="text-xs text-slate-500">#{k + 1} · {topicName(q.t).it}</div>
            <Bi it={q.q} bn={q.bn} />
            <div className="mt-2 text-sm"><b>Tua risposta · তোমার উত্তর:</b> {ans[k] === null ? "—" : ans[k] ? "VERO" : "FALSO"} · <b className="text-emerald-700">Corretta · সঠিক: {q.a ? "VERO (সত্য)" : "FALSO (মিথ্যা)"}</b></div>
            <div className="mt-1 text-sm bg-emerald-50 rounded-lg p-2"><div>{q.ref}</div>{q.why && q.why !== q.ref && <div className="text-slate-700">{q.why}</div>}<div className="text-slate-700 mt-1">{q.bnWhy}</div></div>
          </Card>
        ))}
      </div>
    );
  }
  const q = qs[i]; const answered = ans[i] !== null; const mm = String(Math.floor(left / 60)).padStart(2, "0"), ss = String(left % 60).padStart(2, "0");
  const done = ans.filter((a) => a !== null).length;
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Btn kind="ghost" onClick={() => { if (confirm("Uscire? · বের হবে?")) onExit(); }}>✕</Btn>
        <div className="flex-1 text-sm font-semibold leading-tight">{run.title}<div className="font-normal text-slate-600">Domanda {i + 1}/{N} · প্রশ্ন</div></div>
        {mock && <div className={`px-3 py-2 rounded-xl font-bold text-lg tabular-nums ${left < 120 ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-900"}`}>{mm}:{ss}</div>}
      </div>
      <Card className="min-h-[170px]">
        <div className="text-lg font-semibold leading-snug">{q.q}</div>
        <div className="text-slate-700 mt-2 leading-snug">{q.bn}</div>
      </Card>
      <div className="grid grid-cols-2 gap-3">
        {[true, false].map((v) => {
          const sel = ans[i] === v; const show = !mock && answered; const right = q.a === v;
          const cls = show ? (right ? "bg-emerald-600 text-white" : sel ? "bg-red-600 text-white" : "bg-slate-200 text-slate-500") : sel ? "bg-[#0b57a4] text-white" : "bg-white border-2 border-[#0e7a4e] text-[#0e7a4e]";
          return <button key={String(v)} onClick={() => pick(v)} className={`min-h-[72px] rounded-2xl font-bold text-xl ${cls}`}>{v ? "VERO" : "FALSO"}<div className="text-sm font-normal">{v ? "সত্য" : "মিথ্যা"}</div></button>;
        })}
      </div>
      {!mock && answered && (
        <Card className={ans[i] === q.a ? "!bg-emerald-50" : "!bg-red-50"}>
          <div className="font-bold">{ans[i] === q.a ? "Corretto · ঠিক ✓" : "Sbagliato · ভুল ✗"}</div>
          <div className="text-sm mt-1">{q.ref}</div>{q.why && q.why !== q.ref && <div className="text-sm text-slate-700">{q.why}</div>}<div className="text-sm text-slate-700 mt-1">{q.bnWhy}</div>
        </Card>
      )}
      <div className="grid grid-cols-10 gap-1" aria-label="griglia domande">
        {ans.map((a, k) => (
          <button key={k} onClick={() => setI(k)} title={`Domanda ${k + 1}`}
            className={`min-h-[32px] rounded-lg text-[12px] font-bold ${k === i ? "ring-2 ring-[#0b57a4] ring-offset-1" : ""} ${a !== null && !mock && a !== qs[k].a ? "text-white" : "text-slate-700"}`}
            style={{ background: a === null ? "#e2e8e5" : mock ? "#b9cfe6" : a === qs[k].a ? "#a7e0c2" : "#f3b6bd" }}>{k + 1}</button>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Btn kind="sec" disabled={i === 0} onClick={() => setI(i - 1)}>‹ Prec.</Btn>
        <Btn kind="sec" disabled={i === N - 1} onClick={() => setI(i + 1)}>Succ. ›</Btn>
        <Btn kind="red" onClick={() => { if (done < N && !confirm(`${N - done} senza risposta (= errori). Finire? · ${N - done}টির উত্তর নেই (ভুল ধরা হবে)। শেষ করবে?`)) return; finish(); }}>Fine ({done}/{N})</Btn>
      </div>
    </div>
  );
}
