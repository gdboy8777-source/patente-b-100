// «Il mio esame» — prova generale con la stessa struttura della scheda della
// Motorizzazione: 30 affermazioni VERO/FALSO, 20 minuti, massimo 3 errori.
// Le domande sono quelle ufficiali del listato in esercizio (nessuna frase inventata).
import { useEffect, useMemo, useRef, useState } from "react";
import { buildMock } from "../lib/bank";
import { figSrc } from "../lib/official";
import { recordAnswer, todayStr, update, useStore } from "../lib/store";
import { sfx, speak } from "../lib/sfx";
import { Btn, Card, Label, Modal, Note, Back } from "../lib/ui";
import type { Go } from "../lib/nav";

const SECS = 20 * 60;

export default function Esame({ go }: { go: Go }) {
  const s = useStore();
  const [started, setStarted] = useState(false);
  const [qs, setQs] = useState(() => buildMock(30));
  const [ans, setAns] = useState<(boolean | null)[]>(() => Array(30).fill(null));
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(SECS);
  const [fin, setFin] = useState<null | { errors: number; blank: number; score: number; secs: number }>(null);
  const [ask, setAsk] = useState<null | "exit" | "finish">(null);
  const [review, setReview] = useState(false);
  const t0 = useRef(Date.now());
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    const a = ans;
    const secs = Math.round((Date.now() - t0.current) / 1000);
    let errors = 0, blank = 0;
    update((st) => {
      qs.forEach((q, k) => {
        const my = a[k];
        if (my === null) { blank++; errors++; recordAnswer(st, q.id, q.t, false, null); return; }
        const ok = my === q.a;
        if (!ok) errors++;
        recordAnswer(st, q.id, q.t, ok, my);
      });
      st.mock.push({ date: todayStr(), score: 30 - errors, errors, blank, secs, official: true });
    });
    setFin({ errors, blank, score: 30 - errors, secs });
    sfx(errors <= 3 ? "sfx_pass" : "sfx_wrong");
  };

  useEffect(() => {
    if (!started || fin) return;
    const t = setInterval(() => {
      const l = Math.max(0, SECS - Math.round((Date.now() - t0.current) / 1000));
      setLeft(l);
      if (l === 0) finish();
    }, 500);
    return () => clearInterval(t);
    // eslint-disable-next-line
  }, [started, fin]);

  const pick = (v: boolean) => {
    if (fin) return;
    const next = ans.slice(); next[i] = v; setAns(next);
    sfx("sfx_tap");
    if (i < 29) setTimeout(() => setI(i + 1), 180);
  };

  const live = useMemo(() => {
    const a = ans.filter((x) => x !== null).length;
    const mine = ans.filter((x, k) => x !== null && x === qs[k].a).length;
    return { a, mine };
  }, [ans, qs]);

  // ── schermata iniziale ────────────────────────────────────────
  if (!started) {
    const last = s.mock.slice(-5);
    return (
      <div className="space-y-3">
        <Back onClick={() => go("piu")}>আরও</Back>
        <Card className="!p-0 overflow-hidden">
          <div className="relative mesh grain px-4 py-4 text-white">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#d9f7e9]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFC800]" /> Prova generale · রিহার্সাল
            </div>
            <h1 className="mt-2 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[22px] font-extrabold leading-tight tracking-[-0.02em]">Il mio esame</h1>
            <p className="text-[12px] text-[#a9d6c2] font-[Hind_Siliguri,ui-sans-serif]">ঠিক পরীক্ষার স্ক্রিনের মতো — ৩০ প্রশ্ন, ২০ মিনিট, সর্বোচ্চ ৩ ভুল</p>
          </div>
        </Card>
        <Card>
          <Label it="Come funziona" bn="কীভাবে চলবে" />
          <ul className="mt-1 space-y-1.5 text-[12.5px] leading-[1.55] text-[#4B4B4B]">
            <li>• ৩০টি সরকারি affermazione — পুরো তালিকা থেকে মিশিয়ে, পরীক্ষার নিয়ম মেনে।</li>
            <li>• স্ক্রিনে একবারে একটাই বাক্য; <b>VERO</b> / <b>FALSO</b>, তারপর নিজেই পরেরটা।</li>
            <li>• উপরে বাকি সময়; সময় শেষ হলে পরীক্ষা নিজেই জমা হয়ে যায়।</li>
            <li>• শেষে শুধু ফলাফল + প্রতিটা প্রশ্নের রিভিউ (ছবি, বাক্য, 🔊 শোনা)।</li>
          </ul>
          <Note>প্রশ্ন ও উত্তর সরকারি listato থেকে হুবহু; অ্যাপ কিছু যোগ করে না। ফলাফল সিমুলেশনের হিসাবে সেভ হয়।</Note>
        </Card>
        {last.length > 0 && (
          <Card>
            <Label it="Ultime prove" bn="শেষ রিহার্সালগুলো" />
            <div className="mt-1 space-y-1">
              {last.map((m, k) => (
                <div key={k} className="flex items-center gap-2 text-[11.5px]">
                  <span className="w-[74px] text-[#B8B8B8] tnum shrink-0">{m.date}</span>
                  <span className="flex-1 h-[6px] rounded-full bg-[#F7F7F7] overflow-hidden">
                    <span className="block h-full rounded-full" style={{ width: `${(m.score / 30) * 100}%`, background: m.errors <= 3 ? "#58CC02" : "#FF4B4B" }} />
                  </span>
                  <span className="tnum font-bold shrink-0" style={{ color: m.errors <= 3 ? "#58CC02" : "#EA2B2B" }}>{m.score}/30</span>
                </div>
              ))}
            </div>
          </Card>
        )}
        <Btn full onClick={() => {
          const q = buildMock(30);
          setQs(q); setAns(Array(q.length).fill(null)); setI(0); setLeft(SECS); setFin(null);
          setReview(false); done.current = false; t0.current = Date.now(); setStarted(true); sfx("sfx_page");
        }}>Inizia la prova · শুরু করো</Btn>
      </div>
    );
  }

  // ── risultato ─────────────────────────────────────────────────
  if (fin) {
    const pass = fin.errors <= 3;
    return (
      <div className="space-y-3">
        <Card className={`!p-0 overflow-hidden ${pass ? "!border-[#D7FFB8]" : "!border-[#FFDFE0]"}`}>
          <div className={`px-4 py-4 text-white ${pass ? "bg-[#58CC02]" : "bg-[#D33131]"}`}>
            <div className="text-[11px] font-bold uppercase tracking-[0.16em] opacity-80">Esito · ফলাফল</div>
            <div className="mt-1 flex items-end gap-1">
              <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[46px] font-extrabold leading-none tnum">{fin.score}</div>
              <div className="pb-1.5 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[15px] font-bold">/30</div>
              <div className="pb-2 ml-auto text-right">
                <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[15px] font-extrabold">{pass ? "PROMOSSO" : "RIMANDATO"}</div>
                <div className="text-[11px] text-white/80 font-[Hind_Siliguri,ui-sans-serif]">{pass ? "পাশ" : "ফেল"}</div>
              </div>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2 text-center">
              {[
                { v: fin.errors, l: "errori", b: "ভুল" },
                { v: fin.blank, l: "in bianco", b: "উত্তর নেই" },
                { v: `${Math.floor(fin.secs / 60)}'${String(fin.secs % 60).padStart(2, "0")}"`, l: "tempo", b: "সময়" },
              ].map((x) => (
                <div key={x.l} className="rounded-[12px] bg-white/12 border border-white/15 px-2 py-1.5">
                  <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[15px] font-bold tnum">{x.v}</div>
                  <div className="text-[9.5px] uppercase tracking-[0.06em] opacity-80">{x.l}</div>
                  <div className="text-[10px] opacity-70 font-[Hind_Siliguri,ui-sans-serif]">{x.b}</div>
                </div>
              ))}
            </div>
          </div>
        </Card>
        <Card>
          <Label it="Foglio risposte" bn="উত্তরপত্র" right={<span className="text-[11px] text-[#B8B8B8] tnum">{live.mine} giuste</span>} />
          <div className="mt-1.5 grid grid-cols-6 gap-1.5">
            {qs.map((q, k) => {
              const my = ans[k];
              const bg = my === null ? "#F7F7F7" : my === q.a ? "#cdefd9" : "#FFDFE0";
              return <button key={q.id} onClick={() => setReview(true)} className="press min-h-[34px] rounded-[9px] text-[11.5px] font-bold tnum" style={{ background: bg }}>{k + 1}</button>;
            })}
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            <Btn kind="sec" onClick={() => setReview((v) => !v)}>{review ? "Chiudi revisione" : "Revisione"}</Btn>
            <Btn onClick={() => { setStarted(false); setFin(null); }}>Rifai · আবার</Btn>
          </div>
        </Card>
        {review && qs.map((q, k) => {
          const my = ans[k];
          const ok = my === q.a;
          return (
            <Card key={q.id} className={`!rounded-[18px] ${ok ? "!border-[#E3F6D2]" : "!border-[#FFDFE0]"}`}>
              <div className="flex items-center gap-2 text-[10.5px] text-[#B8B8B8] tnum">
                <span>{k + 1} · #{q.id} · arg. {q.t}</span>
                <span className={`ml-auto font-bold ${ok ? "text-[#58CC02]" : "text-[#EA2B2B]"}`}>{my === null ? "—" : my ? "VERO" : "FALSO"} / {q.a ? "VERO" : "FALSO"}</span>
              </div>
              {q.f >= 0 && <img src={figSrc(q.f)} alt="figura ufficiale" className="h-20 object-contain my-1" />}
              <div className="text-[12.5px] leading-[1.45] text-[#3C3C3C]">{q.q}</div>
              <button onClick={() => speak(q.q, "it-IT")} className="press mt-1 text-[10.5px] font-semibold text-[#58CC02]">🔊 Ascolta in italiano</button>
            </Card>
          );
        })}
      </div>
    );
  }

  // ── durante la prova: schermo tipo Motorizzazione ─────────────
  const q = qs[i];
  const mm = String(Math.floor(left / 60)).padStart(2, "0"), ss = String(left % 60).padStart(2, "0");
  return (
    <div className="space-y-2.5">
      <div className="rounded-[16px] border border-[#E5E5E5] bg-white overflow-hidden card-elev">
        <div className="flex items-center gap-2 bg-[#3C3C3C] px-3 py-2 text-white">
          <span className="w-2 h-2 rounded-full bg-[#FFC800]" />
          <span className="text-[11px] font-bold uppercase tracking-[0.12em]">Esame teorico B</span>
          <span className="ml-auto font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] font-extrabold text-[16px] tnum px-2 py-0.5 rounded-[8px]" style={{ background: left < 120 ? "#D33131" : "rgba(255,255,255,.14)" }}>{mm}:{ss}</span>
        </div>
        <div className="px-3 py-2 flex items-center gap-2 text-[10.5px] text-[#AFAFAF] tnum border-b border-[#F7F7F7]">
          <span>domanda <b className="text-[#3C3C3C]">{i + 1}</b> / 30</span>
          <span className="ml-auto">{live.a} risposte</span>
        </div>
        <div className="p-3">
          {q.f >= 0 && (
            <div className="mb-2 rounded-[12px] border border-[#F7F7F7] bg-[#FAFAFA] flex items-center justify-center" style={{ height: 168 }}>
              <img src={figSrc(q.f)} alt="figura ufficiale" className="max-w-full max-h-full object-contain p-1" />
            </div>
          )}
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#B8B8B8]">{q.f >= 0 ? "Figura ufficiale" : "Affermazione"}</span>
            <button onClick={() => speak(q.q, "it-IT")} className="press ml-auto text-[10px] font-semibold rounded-full px-2 py-0.5 border bg-white border-[#E5E5E5] text-[#58CC02]">🔊 Ascolta</button>
          </div>
          <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[18px] font-semibold leading-[1.42] text-[#3C3C3C]">{q.q}</div>
          <div className="grid grid-cols-2 gap-2 mt-3">
            {[true, false].map((v) => {
              const sel = ans[i] === v;
              return (
                <button key={String(v)} onClick={() => pick(v)} aria-pressed={sel}
                  className={`press min-h-[64px] rounded-[14px] border-2 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[17px] font-extrabold flex flex-col items-center justify-center ${sel ? "bg-[#58CC02] text-white border-[#58CC02]" : v ? "bg-white text-[#58CC02] border-[#CFEFB4]" : "bg-white text-[#EA2B2B] border-[#FFDFE0]"}`}>
                  {v ? "VERO" : "FALSO"}
                  <span className="text-[10.5px] font-medium opacity-70 font-[Hind_Siliguri,ui-sans-serif]">{v ? "সত্য" : "মিথ্যা"}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-6 gap-1.5">
        {ans.map((a, k) => {
          const cur = k === i;
          const bg = a === null ? "#ffffff" : "#D7EFFF";
          return (
            <button key={k} onClick={() => setI(k)} className={`press min-h-[34px] rounded-[9px] border text-[11.5px] font-bold tnum ${cur ? "border-[#58CC02] ring-2 ring-[#58CC02]/25" : "border-[#E5E5E5]"}`} style={{ background: bg }}>{k + 1}</button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Btn kind="sec" onClick={() => setAsk("exit")}>Esci</Btn>
        <Btn kind="red" onClick={() => setAsk("finish")}>Consegna · জমা</Btn>
      </div>

      {ask && (
        <Modal onClose={() => setAsk(null)}>
          <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[17px] font-bold text-[#3C3C3C]">{ask === "exit" ? "Uscire dalla prova?" : "Consegnare adesso?"}</div>
          <div className="mt-1 text-[13px] text-[#4B4B4B]">
            {ask === "exit" ? "La prova viene annullata: nessun risultato registrato." : `${30 - live.a} domande in bianco: in esame sarebbero errori.`}
          </div>
          <div className="mt-1 text-[12.5px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">
            {ask === "exit" ? "প্রুফ বাতিল হবে, ফলাফল সেভ হবে না।" : `${30 - live.a}টি উত্তর নেই — পরীক্ষায় এগুলো ভুল।`}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Btn kind="sec" onClick={() => setAsk(null)}>No, resto</Btn>
            <Btn kind="red" onClick={() => { const a = ask; setAsk(null); a === "exit" ? (setStarted(false), setFin(null)) : finish(); }}>{ask === "exit" ? "Esci" : "Consegna"}</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}
