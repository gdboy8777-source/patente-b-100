import { useEffect, useRef, useState } from "react";
import { TOPICS, topicName, EXAM, EXAM_DOUBLE } from "../data/core";
import { buildMockExam, buildSmart, buildTraps, figAlt, figImg, QUESTIONS, shuffle, trapCount, type Question } from "../lib/questions";
import { nav } from "../lib/nav";
import { sfx } from "../lib/sfx";
import { leitnerAnswer, todayStr, topicRate, update, useStore } from "../lib/store";
import { Bi, Btn, Card, Label, Modal, Note, Ring, rateColor } from "../lib/ui";
import type { Go } from "../lib/nav";

type Run = { qs: Question[]; mock: boolean; title: string; id?: number };

export default function Quiz({ go }: { go: Go }) {
  const s = useStore();
  const [run, setRun] = useState<Run | null>(null);
  const [n, setN] = useState(15);
  useEffect(() => {
    const p = nav.params;
    if (p.mock) start({ qs: buildMockExam(), mock: true, title: "Simulazione d'esame · মক পরীক্ষা" });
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
    <div className="space-y-3.5">
      {/* ---- simulazione d'esame ---- */}
      <div className="grid grid-cols-3 gap-2.5">
        {[
          { v: "30", l: "Domande", b: "প্রশ্ন" },
          { v: "20:00", l: "Minuti", b: "মিনিট" },
          { v: "3", l: "Errori max", b: "সর্বোচ্চ ভুল" },
        ].map((x) => (
          <div key={x.l} className="bg-white rounded-[18px] border border-[#E5E5E5] card-elev px-2 py-3 text-center">
            <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[21px] font-extrabold leading-none tnum text-[#58CC02]">{x.v}</div>
            <div className="mt-1 text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#B8B8B8]">{x.l}</div>
            <div className="text-[11px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif] leading-tight">{x.b}</div>
          </div>
        ))}
      </div>

      <div className="relative mesh grain overflow-hidden rounded-[24px] p-5 text-white hero-glow">
        <div className="relative">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/20 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#d9f7e9]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFC800]" /> Esame · পরীক্ষা
          </div>
          <h1 className="mt-2.5 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[23px] font-extrabold leading-[1.15] tracking-[-0.025em]">
            Simulazione d'esame
          </h1>
          <p className="text-[12.5px] text-[#a9d6c2] font-[Hind_Siliguri,ui-sans-serif]">হুবহু আসল নিয়মে ৩০টি প্রশ্ন</p>
          <details className="mt-3 group">
            <summary className="press inline-flex items-center gap-1.5 cursor-pointer list-none rounded-full bg-white/10 border border-white/20 px-3 py-1.5 text-[11.5px] font-semibold">
              Regole complete · পুরো নিয়ম
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="transition-transform group-open:rotate-180"><path d="M6 9l6 6 6-6" stroke="#d9f7e9" strokeWidth="2.4" strokeLinecap="round" /></svg>
            </summary>
            <ul className="mt-2.5 space-y-2 text-[12.5px] leading-[1.5]">
              {EXAM.map((e) => (
                <li key={e.it} className="flex gap-2">
                  <span className="mt-[7px] w-1 h-1 rounded-full bg-[#FFC800] shrink-0" />
                  <span>
                    <span className="text-white">{e.it}</span>
                    <span className="block text-[#a9d6c2] font-[Hind_Siliguri,ui-sans-serif]">{e.bn}</span>
                  </span>
                </li>
              ))}
            </ul>
          </details>
        </div>
        <Btn kind="lime" full className="mt-4" onClick={() => start({ qs: buildMockExam(), mock: true, title: "Simulazione d'esame · মক পরীক্ষা" })}>
          Inizia simulazione · শুরু করো
        </Btn>
        {s.mock.length > 0 && (
          <div className="mt-3 flex items-center gap-1.5 flex-wrap">
            <span className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#a9d6c2] mr-1">Ultime</span>
            {s.mock.slice(-6).map((m, i) => (
              <span key={i} className="w-7 h-7 grid place-items-center rounded-[9px] font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[12px] font-bold text-white tnum" style={{ background: m.errors <= 2 ? "#58CC02" : m.errors <= 3 ? "#f4b942" : "#FF4B4B" }} title={`${m.score}/30 · ${m.date}`}>{m.errors}</span>
            ))}
          </div>
        )}
      </div>

      {/* ---- drill intelligente ---- */}
      <Card>
        <Label it="Drill intelligente" bn="স্মার্ট ড্রিল — দুর্বল জায়গা আগে" />
        <div className="grid grid-cols-3 gap-2">
          {[10, 20, 30].map((x) => (
            <Btn key={x} kind={x === 20 ? "pri" : "sec"} onClick={() => start({ qs: buildSmart(x), mock: false, title: `Drill intelligente · ${x} প্রশ্ন` })}>
              {x}<span className="ml-1 text-[11px] font-normal opacity-70">প্রশ্ন</span>
            </Btn>
          ))}
        </div>
        <p className="mt-2.5 text-[12px] leading-[1.5] text-[#AFAFAF]">
          Priorità: errori recenti → argomenti rossi → schede scadute → domande mai viste.
          <span className="block font-[Hind_Siliguri,ui-sans-serif]">আগে ভুল প্রশ্ন, তারপর দুর্বল টপিক, তারপর পুরনো কার্ড, শেষে নতুন।</span>
        </p>
        <Btn kind="red" full className="mt-3" disabled={!s.wrong.length} onClick={startDrill}>
          Ripasso errori · {s.wrong.length} ভুল
        </Btn>
        <div className="mt-2.5 rounded-[14px] border border-[#FFE9A8] bg-[#FFF8E1] px-3 py-2.5">
          <div className="flex items-center gap-2">
            <span className="text-[15px]">🪤</span>
            <div className="flex-1 min-w-0">
              <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13px] font-bold text-[#8a6a12]">Modalità trappole · ফাঁদ</div>
              <div className="text-[11.5px] text-[#7e6a2c] leading-tight font-[Hind_Siliguri,ui-sans-serif]">
                {trapCount()} domande con «sempre / mai / solo / nessun» · {trapCount()}টি ফাঁদ-প্রশ্ন
              </div>
            </div>
            <Btn kind="sec" className="!min-h-[36px] !px-3 !text-[12px] shrink-0" onClick={() => start({ qs: buildTraps(20), mock: false, title: "Trappole · ফাঁদ" })}>20</Btn>
          </div>
        </div>
      </Card>

      {/* ---- pratica per argomento ---- */}
      <Card>
        <Label it="Pratica per argomento" bn="টপিক ধরে অনুশীলন · সঙ্গে সঙ্গে উত্তর" />
        <div className="flex items-center gap-2 mb-2.5">
          <span className="text-[12px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">প্রতি বার</span>
          <div className="flex gap-1.5 ml-auto">
            {[10, 15, 20, 30].map((x) => (
              <button key={x} onClick={() => setN(x)} className={`press w-10 h-9 rounded-[11px] font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13px] font-bold tnum border ${n === x ? "bg-[#58CC02] text-white border-[#58CC02]" : "bg-white text-[#4B4B4B] border-[#E5E5E5]"}`}>{x}</button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 gap-1.5">
          {TOPICS.map((t) => {
            const r = topicRate(s, t.id); const cnt = QUESTIONS.filter((q) => q.t === t.id).length;
            return (
              <button key={t.id} onClick={() => start({ qs: shuffle(QUESTIONS.filter((q) => q.t === t.id)).slice(0, n), mock: false, title: `${t.id}. ${t.it}` })}
                className="press group w-full flex items-center gap-3 text-left rounded-[14px] border border-[#E5E5E5] px-3 min-h-[52px] bg-white hover:border-[#CFEFB4] hover:bg-[#f9fdfb]">
                <span className="w-[26px] h-[26px] rounded-[9px] grid place-items-center font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[11.5px] font-bold tnum shrink-0" style={{ background: r === null ? "#f1f6f4" : "#eef4ff", color: rateColor(r) }}>{t.id}</span>
                <span className="flex-1 min-w-0">
                  <span className="block font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13.5px] font-semibold text-[#3C3C3C] leading-tight">
                    {t.it}{EXAM_DOUBLE.includes(t.id) ? <span className="ml-1.5 text-[10px] font-bold text-[#c98a12] bg-[#fdf3dd] px-1.5 py-[1px] rounded-full align-middle">×2</span> : null}
                  </span>
                  <span className="block text-[12px] text-[#AFAFAF] leading-tight font-[Hind_Siliguri,ui-sans-serif] truncate">{t.bn}</span>
                </span>
                <span className="text-right shrink-0">
                  <span className="block font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[12.5px] font-bold tnum" style={{ color: rateColor(r) }}>{r === null ? "—" : Math.round(r * 100) + "%"}</span>
                  <span className="block text-[10.5px] text-[#B8B8B8] tnum">{cnt}</span>
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-2 text-[11.5px] text-[#AFAFAF]">
          🖼 <b className="text-[#3C3C3C]">{QUESTIONS.filter((q) => q.fig).length}</b> domande con figura · ছবিসহ প্রশ্ন
        </div>
        <div className="mt-3"><Note>Banca dati: {QUESTIONS.length} domande scritte per questa app (non è l'elenco ufficiale ministeriale). Quiz ufficiale: ilportaledellautomobilista.it/it/quiz-patente · প্রশ্নগুলো এই অ্যাপের জন্য লেখা, সরকারি তালিকা নয়।</Note></div>
      </Card>
      <div className="hidden"><button onClick={() => go("quiz")} /></div>
    </div>
  );
}

function QuizRun({ run, onExit, onRedo }: { run: Run; onExit: () => void; onRedo: (qs: Question[]) => void }) {
  const { qs, mock } = run; const N = qs.length;
  const [ask, setAsk] = useState<null | "exit" | "finish">(null);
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
      if (mock) s.mock.push({ date: todayStr(), score: N - errors, errors, blank: 0, secs: 0, official: true });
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
    const score = N - errors;
    return (
      <div className="space-y-3.5">
        <div className={`relative overflow-hidden rounded-[26px] p-5 text-white grain ${pass ? "mesh" : "bg-[#3a1116]"}`} style={pass ? undefined : { backgroundImage: "radial-gradient(circle at 80% 10%, rgba(224,69,79,.45), transparent 55%), linear-gradient(150deg,#3a1116,#511a20)" }}>
          <div className="relative flex items-center gap-4">
            <Ring v={score / N} size={92} stroke={9} color={pass ? "#FFC800" : "#ff9aa1"} track="rgba(255,255,255,.16)">
              <div className="text-center">
                <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[24px] font-extrabold leading-none tnum">{score}</div>
                <div className="text-[10px] font-bold uppercase tracking-[0.1em] opacity-70">su {N}</div>
              </div>
            </Ring>
            <div className="flex-1 min-w-0">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em]">
                {mock ? (pass ? "PROMOSSO · পাস" : "BOCCIATO · ফেল") : "RISULTATO · ফল"}
              </div>
              <div className="mt-2 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[22px] font-extrabold leading-tight tracking-[-0.02em]">
                {mock ? (pass ? "Ce l'hai fatta" : "Non ancora") : "Allenamento finito"}
                <span className="sr-only">{mock ? (pass ? "promosso" : "bocciato") : "risultato corrette"}</span>
              </div>
              <div className="text-[12.5px] text-white/70">
                <b className="text-white tnum">{score} / {N}</b> corrette · {errors} {errors === 1 ? "errore" : "errori"}
                <span className="block font-[Hind_Siliguri,ui-sans-serif]">সঠিক {score}টি · ভুল {errors}টি</span>
              </div>
            </div>
          </div>
          <div className="relative mt-4 grid grid-cols-3 gap-2">
            <div className="rounded-[14px] bg-white/10 border border-white/12 px-2.5 py-2">
              <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[17px] font-bold leading-none tnum">{Math.floor(spent / 60)}:{String(spent % 60).padStart(2, "0")}</div>
              <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/60">Tempo · সময়</div>
            </div>
            <div className="rounded-[14px] bg-white/10 border border-white/12 px-2.5 py-2">
              <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[17px] font-bold leading-none tnum">{Math.round((score / N) * 100)}%</div>
              <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/60">Corrette · ঠিক</div>
            </div>
            <div className="rounded-[14px] bg-white/10 border border-white/12 px-2.5 py-2">
              <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[17px] font-bold leading-none tnum">{errors}/{N}</div>
              <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/60">Errori · ভুল</div>
            </div>
          </div>
          {mock && !pass && fourth !== undefined && (
            <p className="relative mt-3 text-[12.5px] leading-[1.5] text-white/75">
              Il 4° errore è alla domanda {fourth + 1}. In esame la prova finirebbe lì; qui puoi vedere tutto.
              <span className="block font-[Hind_Siliguri,ui-sans-serif]">৪র্থ ভুল প্রশ্ন {fourth + 1}-এ — আসল পরীক্ষায় এখানেই শেষ হতো।</span>
            </p>
          )}
          {mock && ans.some((a) => a === null) && (
            <p className="relative mt-1.5 text-[12.5px] text-white/75">Senza risposta = errore ({ans.filter((a) => a === null).length}). · উত্তর না দেওয়া = ভুল।</p>
          )}
        </div>

        {(() => {
          const per: Record<number, { n: number; e: number }> = {};
          qs.forEach((q, k) => { const o = per[q.t] || { n: 0, e: 0 }; o.n++; if (ans[k] !== q.a) o.e++; per[q.t] = o; });
          const rows = Object.entries(per).filter(([, v]) => v.e > 0).sort((a, b) => b[1].e - a[1].e);
          return rows.length ? (
            <Card>
              <Label it="Argomenti da rivedere" bn="যে টপিকে ভুল হয়েছে" />
              <div className="space-y-1.5">
                {rows.map(([t, v]) => (
                  <div key={t} className="flex items-center gap-3 rounded-[14px] bg-[#FFF0F0] border border-[#f6e2e4] px-3 py-2">
                    <span className="w-[26px] h-[26px] rounded-[9px] bg-white grid place-items-center font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[11.5px] font-bold text-[#EA2B2B] tnum shrink-0">{t}</span>
                    <span className="flex-1 min-w-0">
                      <span className="block font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13.5px] font-semibold text-[#3C3C3C] leading-tight">{topicName(Number(t)).it}</span>
                      <span className="block text-[12px] text-[#AFAFAF] leading-tight font-[Hind_Siliguri,ui-sans-serif]">{topicName(Number(t)).bn}</span>
                    </span>
                    <span className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13px] font-bold text-[#EA2B2B] tnum shrink-0">{v.e}/{v.n}</span>
                  </div>
                ))}
              </div>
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
            {q.fig && (
              <div className="my-2 rounded-[14px] bg-[#FAFAFA] border border-[#F7F7F7] flex items-center justify-center" style={{ height: 116 }}>
                <img src={figImg(q)} alt={figAlt(q)} className="max-w-full max-h-full p-2 object-contain" />
              </div>
            )}
            <Bi it={q.q} bn={q.bn} />
            <div className="mt-2 text-sm"><b>Tua risposta · তোমার উত্তর:</b> {ans[k] === null ? "—" : ans[k] ? "VERO" : "FALSO"} · <b className="text-emerald-700">Corretta · সঠিক: {q.a ? "VERO (সত্য)" : "FALSO (মিথ্যা)"}</b></div>
            <div className="mt-1 text-sm bg-emerald-50 rounded-lg p-2"><div>{q.ref}</div>{q.why && q.why !== q.ref && <div className="text-slate-700">{q.why}</div>}<div className="text-slate-700 mt-1">{q.bnWhy}</div></div>
          </Card>
        ))}
      </div>
    );
  }
  const q = qs[i]; const answered = ans[i] !== null;
  const mm = String(Math.floor(left / 60)).padStart(2, "0"), ss = String(left % 60).padStart(2, "0");
  const done = ans.filter((a) => a !== null).length;
  const right = answered && ans[i] === q.a;
  return (
    <div className="space-y-3">
      {/* barra di stato */}
      <div className="flex items-center gap-2.5">
        <button onClick={() => setAsk("exit")} aria-label="Esci"
          className="press w-10 h-10 rounded-[13px] bg-white border border-[#E5E5E5] grid place-items-center shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="#4B4B4B" strokeWidth="2.2" strokeLinecap="round" /></svg>
        </button>
        <div className="flex-1 min-w-0">
          <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13.5px] font-bold text-[#3C3C3C] leading-tight truncate">{run.title}</div>
          <div className="text-[11.5px] text-[#AFAFAF] leading-tight">
            Domanda <b className="text-[#58CC02] tnum">{i + 1}</b>/{N} · উত্তর দেওয়া <b className="tnum">{done}</b>
          </div>
        </div>
        {mock && (
          <div className={`px-3 py-2 rounded-[13px] font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] font-extrabold text-[17px] tnum shrink-0 border ${left < 120 ? "bg-[#FFF0F0] text-[#EA2B2B] border-[#FFDFE0]" : "bg-[#eef4ff] text-[#58CC02] border-[#D7EFFF]"}`}>
            {mm}:{ss}
          </div>
        )}
      </div>
      <div className="h-1 rounded-full bg-[#E5E5E5] overflow-hidden">
        <div className="h-full rounded-full bg-gradient-to-r from-[#58CC02] to-[#58CC02] transition-[width] duration-500" style={{ width: `${(done / N) * 100}%` }} />
      </div>

      {/* affermazione */}
      <Card className="!rounded-[24px] !p-5 min-h-[180px] flex flex-col justify-center">
        {q.fig && (
          <div className="mb-3 rounded-[16px] bg-[#FAFAFA] border border-[#F7F7F7] flex items-center justify-center" style={{ height: 148 }}>
            <img src={figImg(q)} alt={figAlt(q)} className="max-w-full max-h-full p-2 object-contain" />
          </div>
        )}
        <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#B8B8B8] mb-2">
          {q.fig ? "Segnale in figura · ছবির সাইন" : "Affermazione · উক্তি"}
        </div>
        <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[19px] font-semibold leading-[1.42] tracking-[-0.015em] text-[#3C3C3C]">{q.q}</div>
        <div className="mt-2.5 font-[Hind_Siliguri,ui-sans-serif] text-[14px] leading-[1.6] text-[#AFAFAF]">{q.bn}</div>
      </Card>

      {/* vero / falso */}
      <div className="grid grid-cols-2 gap-3">
        {[true, false].map((v) => {
          const sel = ans[i] === v, show = !mock && answered, ok = q.a === v;
          const base = "press relative overflow-hidden rounded-[20px] min-h-[88px] flex flex-col items-center justify-center gap-0.5 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] font-extrabold text-[19px] tracking-[-0.01em] border-2 transition-colors";
          const cls = show
            ? ok ? "bg-[#58CC02] text-white border-[#58CC02] shadow-[0_12px_26px_-16px_rgba(18,163,124,1)]"
                 : sel ? "bg-[#FF4B4B] text-white border-[#FF4B4B] shadow-[0_12px_26px_-16px_rgba(224,69,79,1)]"
                       : "bg-white text-[#D4D4D4] border-[#E5E5E5]"
            : sel ? "bg-[#58CC02] text-white border-[#58CC02]"
                   : v ? "bg-white text-[#58CC02] border-[#CFEFB4] hover:bg-[#f2f7ff]"
                        : "bg-white text-[#EA2B2B] border-[#FFDFE0] hover:bg-[#FFF0F0]";
          return (
            <button key={String(v)} onClick={() => pick(v)} className={`${base} ${cls}`}>
              <span className="flex items-center gap-1.5">
                {v ? (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5 5L20 6.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                ) : (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
                )}
                {v ? "VERO" : "FALSO"}
              </span>
              <span className="text-[11.5px] font-medium opacity-70 font-[Hind_Siliguri,ui-sans-serif]">{v ? "সত্য" : "মিথ্যা"}</span>
            </button>
          );
        })}
      </div>

      {/* feedback */}
      {!mock && answered && (
        <Card className={`pop !rounded-[20px] ${right ? "!bg-[#eaf7ee] !border-[#D7FFB8]" : "!bg-[#FFF0F0] !border-[#FFDFE0]"}`}>
          <div className="flex items-center gap-2">
            <span className={`w-7 h-7 rounded-full grid place-items-center shrink-0 ${right ? "bg-[#58CC02]" : "bg-[#FF4B4B]"}`}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                {right ? <path d="M4 12.5l5 5L20 6.5" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                       : <path d="M6 6l12 12M18 6L6 18" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />}
              </svg>
            </span>
            <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[14.5px] font-bold" style={{ color: right ? "#58CC02" : "#EA2B2B" }}>
              {right ? "Corretto · ঠিক" : "Sbagliato · ভুল"}
            </div>
            {!right && <span className="ml-auto text-[11.5px] font-semibold text-[#AFAFAF]">Risposta giusta: <b className="text-[#3C3C3C]">{q.a ? "VERO" : "FALSO"}</b></span>}
          </div>
          <div className="mt-2.5 space-y-2">
            {q.ref && <div className="inline-block text-[11px] font-semibold text-[#58CC02] bg-white border border-[#d3ebe1] rounded-full px-2.5 py-1">📖 {q.ref}</div>}
            {q.why && q.why !== q.ref && <div className="text-[13px] leading-[1.55] text-[#4B4B4B]">{q.why}</div>}
            {q.bnWhy && <div className="font-[Hind_Siliguri,ui-sans-serif] text-[13px] leading-[1.65] text-[#4B4B4B]">{q.bnWhy}</div>}
          </div>
        </Card>
      )}

      {/* griglia */}
      <div className="grid grid-cols-10 gap-1" aria-label="griglia domande">
        {ans.map((a, k) => {
          const cur = k === i;
          const bg = a === null ? "#F7F7F7" : mock ? "#D7EFFF" : a === qs[k].a ? "#cdefd9" : "#FFDFE0";
          return (
            <button key={k} onClick={() => setI(k)} title={`Domanda ${k + 1}`}
              className={`press relative min-h-[30px] rounded-[8px] font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[11.5px] font-bold tnum ${cur ? "ring-2 ring-[#58CC02] ring-offset-1 text-[#3C3C3C]" : "text-[#4B4B4B]"}`}
              style={{ background: bg }}>{k + 1}
              {qs[k].fig ? <span className="absolute top-[2px] right-[2px] w-1 h-1 rounded-full bg-[#58CC02]" /> : null}
            </button>
          );
        })}
      </div>

      {ask && (
        <Modal onClose={() => setAsk(null)}>
          <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[17px] font-bold text-[#3C3C3C]">
            {ask === "exit" ? "Uscire dal quiz?" : "Finire adesso?"}
          </div>
          <div className="mt-1 text-[13px] text-[#4B4B4B] leading-snug">
            {ask === "exit"
              ? "Le risposte già date restano salvate nel progresso."
              : `${N - done} domande senza risposta: in esame sarebbero errori.`}
          </div>
          <div className="mt-1 text-[12.5px] text-[#AFAFAF] leading-snug font-[Hind_Siliguri,ui-sans-serif]">
            {ask === "exit" ? "যা উত্তর দিয়েছ, সেগুলো সেভ থাকবে।" : `${N - done}টি প্রশ্নের উত্তর নেই — পরীক্ষায় এগুলো ভুল ধরা হতো।`}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Btn kind="sec" onClick={() => setAsk(null)}>No, resto</Btn>
            <Btn kind="red" onClick={() => { const a = ask; setAsk(null); a === "exit" ? onExit() : finish(); }}>
              {ask === "exit" ? "Esci" : "Finisci"}
            </Btn>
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
