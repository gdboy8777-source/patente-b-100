import { useEffect, useRef, useState } from "react";
import { SIMS, SIM_CATS, type Sim } from "../data/sims";
import { SimScene } from "../three/sim3d";
import { nav } from "../lib/nav";
import { sfx } from "../lib/sfx";
import { update, useStore } from "../lib/store";
import { Bi, Btn, Card, Note, Speak } from "../lib/ui";

export default function SimView() {
  const s = useStore();
  const cv = useRef<HTMLCanvasElement>(null); const sc = useRef<any>(null);
  const [err, setErr] = useState(false); const [cat, setCat] = useState("all");
  const [cur, setCur] = useState<Sim>(() => SIMS.find((x) => x.id === nav.params.id) || SIMS[0]);
  const [pickd, setPickd] = useState<number | null>(null);
  useEffect(() => {
    try { sc.current = new SimScene(cv.current!); sc.current.load(cur.kind, cur.v); } catch { setErr(true); }
    nav.params = {};
    return () => { sc.current?.dispose(); sc.current = null; };
    // eslint-disable-next-line
  }, []);
  const show = (x: Sim) => { setCur(x); setPickd(null); sc.current?.load(x.kind, x.v); sfx(x.sfx); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const list = SIMS.filter((x) => cat === "all" || x.cat === cat);
  return (
    <div className="space-y-3">
      <Card className="!p-2">
        <div className="relative w-full h-[260px] rounded-xl overflow-hidden bg-sky-100"><canvas ref={cv} className="w-full h-full block" /></div>
        {err && <Note>WebGL non disponibile. · 3D চলছে না।</Note>}
        <div className="flex gap-2 mt-2"><Btn kind="sec" className="flex-1" onClick={() => { sc.current?.restart(); sfx(cur.sfx); }}>↺ Riavvia · আবার</Btn><Btn kind="sec" className="flex-1" onClick={() => sc.current?.resetCam()}>🎥 Camera · ক্যামেরা</Btn></div>
        <div className="text-xs text-slate-500 mt-1">Trascina col dito per girare. · আঙুল দিয়ে টেনে ঘোরাও।</div>
      </Card>
      <Card>
        <div className="text-xs text-emerald-800 font-bold">{cur.id.toUpperCase()} · {SIM_CATS.find((c) => c.k === cur.cat)?.it}</div>
        <Bi big it={cur.it} bn={cur.bn} />
        <div className="mt-3 font-semibold">{cur.qi}</div><div className="text-slate-700">{cur.qb}</div>
        <div className="mt-2 space-y-2">
          {cur.opts.map((o, i) => {
            const shown = pickd !== null; const mine = pickd === i;
            return (
              <button key={i} onClick={() => { if (pickd !== null) return; setPickd(i); sfx(o[2] ? "sfx_correct" : "sfx_wrong"); if (o[2]) update((x) => { x.simDone[cur.id] = true; }); }}
                className={`w-full text-left rounded-xl border-2 p-3 min-h-[52px] ${shown ? (o[2] ? "border-emerald-600 bg-emerald-50" : mine ? "border-red-500 bg-red-50" : "border-slate-200 bg-white") : "border-slate-200 bg-white"}`}>
                <div className="font-semibold">{o[0]}</div><div className="text-slate-600 text-sm">{o[1]}</div>
                {shown && (o[2] || mine) && <div className="text-sm mt-1"><b>{o[2] ? "✓ Giusto · ঠিক:" : "✗ Sbagliato · ভুল:"}</b> {o[3]}</div>}
              </button>
            );
          })}
        </div>
        {pickd !== null && (
          <div className="mt-3 space-y-2">
            <div className="text-sm font-bold">Cosa fare, passo per passo · ধাপে ধাপে করণীয়</div>
            <ol className="space-y-1">{cur.steps.map((st, i) => <li key={i} className="flex gap-2 text-sm"><span className="w-6 h-6 rounded-full bg-[#0e7a4e] text-white text-xs flex items-center justify-center shrink-0">{i + 1}</span><span>{st[0]}<span className="block text-slate-600">{st[1]}</span></span></li>)}</ol>
            <div className="bg-blue-50 rounded-xl p-2 text-sm"><b>Norma · ধারা:</b> {cur.rule}</div>
            <div className="flex flex-wrap gap-1.5">{cur.words.map((w) => <span key={w} className="inline-flex items-center gap-1 bg-emerald-50 rounded-full pl-3 text-sm">{w}<Speak text={w} /></span>)}</div>
          </div>
        )}
      </Card>
      <div className="cattabs flex gap-2 overflow-x-auto pb-1">
        <button onClick={() => setCat("all")} className={`shrink-0 min-h-[44px] px-3 rounded-full text-sm font-semibold border ${cat === "all" ? "bg-[#0e7a4e] text-white" : "bg-white"}`}>Tutte · সব (20)</button>
        {SIM_CATS.map((c) => <button key={c.k} onClick={() => setCat(c.k)} className={`shrink-0 min-h-[44px] px-3 rounded-full text-sm font-semibold border ${cat === c.k ? "bg-[#0e7a4e] text-white" : "bg-white"}`}>{c.it}<span className="block text-[10px] font-normal leading-none">{c.bn}</span></button>)}
      </div>
      <div className="space-y-2">
        {list.map((x) => (
          <div key={x.id} className={`bg-white rounded-2xl border p-3 flex items-center gap-2 ${cur.id === x.id ? "border-[#0e7a4e] ring-1 ring-[#0e7a4e]" : "border-emerald-900/10"}`}>
            <div className="flex-1"><div className="text-xs text-slate-500">{x.id} · {x.rule.split(" — ")[0]}</div><Bi it={x.it} bn={x.bn} /></div>
            <span>{s.simDone[x.id] ? "✅" : ""}</span>
            <Btn onClick={() => show(x)}>🎬 3D<div className="text-[10px] font-normal">দেখাও</div></Btn>
          </div>
        ))}
      </div>
    </div>
  );
}
