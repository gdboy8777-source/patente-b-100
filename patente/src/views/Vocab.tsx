import { useMemo, useState } from "react";
import { VOCAB, VOCAB_CATS } from "../data/vocab";
import { nav } from "../lib/nav";
import { sfx } from "../lib/sfx";
import { leitnerAnswer, todayStr, update, useStore } from "../lib/store";
import { Bi, Btn, Card, Modal, Speak } from "../lib/ui";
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
  const answer = (ok: boolean) => { if (!cur) return; sfx(ok ? "sfx_correct" : "sfx_wrong"); update((x) => { x.vocab[cur.id] = ok; leitnerAnswer(x, "vocab:" + cur.id, ok); }); setFlip(false); if (fc! < list.length - 1) setFc(fc! + 1); else setFc(null); };
  return (
    <div className="space-y-3">
      <Card>
        <Bi big it={`Vocabolario · ${VOCAB.length} parole`} bn={`শব্দভাণ্ডার · ${VOCAB.length}টি শব্দ, ৯ ক্যাটাগরি`} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cerca · খোঁজো…" className="mt-2 w-full border rounded-xl px-3 min-h-[44px]" />
        <div className="flex flex-wrap gap-2 mt-2">
          <label className="flex items-center gap-2 min-h-[44px] text-sm"><input type="checkbox" className="w-5 h-5" checked={unk} onChange={(e) => setUnk(e.target.checked)} /> Da imparare · শিখিনি</label>
          <label className="flex items-center gap-2 min-h-[44px] text-sm"><input type="checkbox" className="w-5 h-5" checked={due} onChange={(e) => setDue(e.target.checked)} /> Da ripassare · আজকের</label>
          <Btn disabled={!list.length} onClick={() => { setFc(0); setFlip(false); }}>▶ Flashcard</Btn>
        </div>
      </Card>
      <div className="cattabs flex gap-2 overflow-x-auto pb-1">
        <button onClick={() => setCat("all")} className={`shrink-0 min-h-[44px] px-3 rounded-full text-sm font-semibold border ${cat === "all" ? "bg-[#0e7a4e] text-white" : "bg-white"}`}>Tutte · সব ({VOCAB.length})</button>
        {VOCAB_CATS.map((c) => <button key={c.k} onClick={() => setCat(c.k)} className={`shrink-0 min-h-[44px] px-3 rounded-full text-sm font-semibold border ${cat === c.k ? "bg-[#0e7a4e] text-white" : "bg-white"}`}>{c.it}<span className="block text-[10px] font-normal leading-none">{c.bn} · {VOCAB.filter((w) => w.c === c.k).length}</span></button>)}
      </div>
      <div className="space-y-2">
        {list.map((w, i) => (
          <div key={w.id} className="bg-white rounded-2xl border border-emerald-900/10 p-3 flex gap-2 items-start">
            <button className="flex-1 text-left min-h-[44px]" onClick={() => { setFc(i); setFlip(true); }}>
              <Bi it={w.it} bn={w.bn} />
              {w.tip && <div className="text-xs text-amber-800 mt-1">💡 {w.tip}</div>}
            </button>
            <Speak text={w.it} />
            <button aria-label="imparata" onClick={() => update((x) => { x.vocab[w.id] = !x.vocab[w.id]; })} className="min-w-[44px] min-h-[44px] rounded-full bg-emerald-50 text-lg">{s.vocab[w.id] ? "✅" : "⬜"}</button>
          </div>
        ))}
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
