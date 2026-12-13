import { useMemo, useState } from "react";
import { VOCAB, VOCAB_CATS } from "../data/vocab";
import { nav } from "../lib/nav";
import { sfx } from "../lib/sfx";
import { leitnerAnswer, todayStr, update, useStore } from "../lib/store";
import { Btn, Card, Chip, Modal, Speak } from "../lib/ui";
import type { Go } from "../lib/nav";

export default function Vocab({ go }: { go: Go }) {
  const s = useStore();
  const [cat, setCat] = useState("all"); const [q, setQ] = useState(""); const [unk, setUnk] = useState(false); const [due, setDue] = useState(!!nav.params.due);
  const [fc, setFc] = useState<number | null>(null); const [flip, setFlip] = useState(false);
  const list = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return VOCAB.filter((w) => (cat === "all" || w.c === cat) && (!unk || !s.vocab[w.id]) && (!due || (s.leitner["vocab:" + w.id] && s.leitner["vocab:" + w.id].due <= todayStr())) &&
      (!ql || w.it.toLowerCase().includes(ql) || w.bn.includes(q.trim())));
  }, [cat, q, unk, due, s.vocab, s.leitner]);
  const cur = fc !== null ? list[fc] : null;
  const vocabK = VOCAB.filter((w) => s.vocab[w.id]).length;
  const answer = (ok: boolean) => { if (!cur) return; sfx(ok ? "sfx_correct" : "sfx_wrong"); update((x) => { x.vocab[cur.id] = ok; leitnerAnswer(x, "vocab:" + cur.id, ok); }); setFlip(false); if (fc! < list.length - 1) setFc(fc! + 1); else setFc(null); };
  return (
    <div className="space-y-3">
      <Card className="!p-0 overflow-hidden">
        <div className="relative mesh grain px-4 pt-4 pb-3.5 text-white">
          <div className="relative flex items-start gap-3">
            <div className="flex-1 min-w-0">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#d9f7e9]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FFC800]" /> {VOCAB_CATS.length} categorie
              </div>
              <h1 className="mt-2 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[21px] font-extrabold leading-tight tracking-[-0.02em]">Vocabolario</h1>
              <p className="text-[12px] text-[#a9d6c2] font-[Hind_Siliguri,ui-sans-serif]">{VOCAB.length}টি শব্দ · italiano → বাংলা</p>
            </div>
            <div className="text-right shrink-0">
              <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[19px] font-extrabold leading-none tnum">{vocabK}</div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#a9d6c2]">imparate</div>
              <div className="text-[10px] text-[#8fc4ad] font-[Hind_Siliguri,ui-sans-serif]">শেখা</div>
            </div>
          </div>
          <div className="relative mt-3 flex items-center gap-2">
            <div className="relative flex-1">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="absolute left-3 top-1/2 -translate-y-1/2">
                <circle cx="11" cy="11" r="7" stroke="#8fc4ad" strokeWidth="2.2" /><path d="M16.5 16.5L21 21" stroke="#8fc4ad" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cerca · খোঁজো…"
                className="w-full min-h-[44px] rounded-[13px] bg-white/95 pl-9 pr-3 text-[14px] text-[#3C3C3C] placeholder:text-[#B8B8B8] border border-white/40 outline-none focus:bg-white" />
            </div>
            <Btn kind="lime" className="shrink-0" disabled={!list.length} onClick={() => { setFc(0); setFlip(false); }}>Flashcard</Btn>
          </div>
        </div>
        <div className="flex items-center gap-2 px-4 py-2.5 bg-white">
          {[
            { on: unk, set: () => setUnk(!unk), l: "Da imparare", b: "শিখিনি" },
            { on: due, set: () => setDue(!due), l: "Da ripassare", b: "আজকের" },
          ].map((x) => (
            <button key={x.l} onClick={x.set} className={`press flex-1 flex items-center justify-center gap-1.5 px-2 min-h-[40px] rounded-[12px] border text-[11.5px] font-semibold min-w-0 truncate transition-colors ${x.on ? "bg-[#eef4ff] border-[#D7FFB8] text-[#58CC02]" : "bg-white border-[#E5E5E5] text-[#AFAFAF]"}`}>
              <span className={`w-4 h-4 rounded-[5px] border-2 grid place-items-center shrink-0 ${x.on ? "bg-[#58CC02] border-[#58CC02]" : "border-[#c3d9d1]"}`}>
                {x.on ? <svg width="9" height="9" viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5 5L20 6.5" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg> : null}
              </span>
              {x.l}
            </button>
          ))}
        </div>
      </Card>

      <div className="cattabs flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        <Chip active={cat === "all"} onClick={() => setCat("all")} icon="★" sub={<>সব · {VOCAB.length}</>}>Tutte</Chip>
        {VOCAB_CATS.map((c) => (
          <Chip key={c.k} active={cat === c.k} onClick={() => setCat(c.k)} sub={<>{c.bn} · {VOCAB.filter((w) => w.c === c.k).length}</>}>{c.it}</Chip>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-2 stagger">
        {list.map((w, i) => {
          const done = !!s.vocab[w.id];
          return (
            <div key={w.id} className={`group bg-white rounded-[18px] border card-elev p-3 flex gap-2.5 items-start transition-colors ${done ? "border-[#D7EFFF] bg-[#fbfefc]" : "border-[#e4f0ea]"}`}>
              <button className="flex-1 min-w-0 text-left min-h-[44px]" onClick={() => { setFc(i); setFlip(false); }}>
                <div className="flex items-baseline gap-2">
                  <span className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[15px] font-semibold text-[#3C3C3C] leading-tight">{w.it}</span>
                  {done && <span className="text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#58CC02] bg-[#eef4ff] rounded-full px-1.5 py-[1px] shrink-0">ok</span>}
                </div>
                <div className="mt-0.5 font-[Hind_Siliguri,ui-sans-serif] text-[13px] text-[#4B4B4B] leading-snug">{w.bn}</div>
                {w.tip && (
                  <div className="mt-1.5 flex gap-1.5 text-[11.5px] leading-snug text-[#8a6a12] bg-[#FFF8E1] border border-[#efe2c2] rounded-[10px] px-2 py-1.5">
                    <span className="shrink-0">💡</span><span className="font-[Hind_Siliguri,ui-sans-serif]">{w.tip}</span>
                  </div>
                )}
              </button>
              <div className="flex flex-col items-center gap-1.5 shrink-0">
                <Speak text={w.it} />
                <button aria-label="imparata" aria-pressed={done} onClick={() => update((x) => { x.vocab[w.id] = !x.vocab[w.id]; })}
                  className={`press w-[42px] h-[42px] rounded-full grid place-items-center border ${done ? "bg-[#58CC02] border-[#58CC02]" : "bg-[#f4f8f6] border-[#e0ece7]"}`}>
                  {done ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5 5L20 6.5" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    : <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="#B8B8B8" strokeWidth="2.4" strokeLinecap="round" /></svg>}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {cur && (
        <Modal onClose={() => setFc(null)}>
          <div className="flex justify-between items-center mb-2"><div className="text-sm text-slate-600">{fc! + 1} / {list.length} · {VOCAB_CATS.find((c) => c.k === cur.c)?.it}</div><Btn kind="ghost" onClick={() => setFc(null)}>✕</Btn></div>
          <button onClick={() => { setFlip(!flip); sfx("sfx_page"); }} className="w-full bg-white rounded-2xl p-6 min-h-[170px] text-center">
            <div className="text-2xl font-bold">{cur.it}</div>
            {flip ? <><div className="text-xl text-[#0e7a4e] mt-2">{cur.bn}</div>{cur.tip && <div className="text-sm text-amber-800 mt-2">💡 {cur.tip}</div>}</> : <div className="text-slate-500 mt-3 text-sm">Tocca per girare · ছুঁয়ে উল্টাও</div>}
          </button>
          <div className="flex justify-center mt-2"><Speak text={cur.it} /></div>
          <div className="grid grid-cols-2 gap-2 mt-2"><Btn kind="red" onClick={() => answer(false)}>✗ Non lo so · জানি না</Btn><Btn onClick={() => answer(true)}>✓ Lo so · জানি</Btn></div>
          <div className="flex justify-between mt-3"><Btn kind="sec" disabled={fc === 0} onClick={() => { setFc(fc! - 1); setFlip(false); }}>‹</Btn><Btn kind="sec" disabled={fc === list.length - 1} onClick={() => { setFc(fc! + 1); setFlip(false); }}>›</Btn></div>
        </Modal>
      )}
      <div className="hidden"><button onClick={() => go("vocab")} /></div>
    </div>
  );
}
