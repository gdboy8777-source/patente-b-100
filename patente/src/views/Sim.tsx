import { useEffect, useRef, useState } from "react";
import { SIMS, SIM_CATS, type Sim } from "../data/sims";
import { SimScene } from "../three/sim3d";
import { nav } from "../lib/nav";
import { sfx } from "../lib/sfx";
import { update, useStore } from "../lib/store";
import { Card, Chip, Note, Speak } from "../lib/ui";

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
      <Card className="!p-0 overflow-hidden">
        <div className="relative mesh grain p-3">
          <div className="relative rounded-[18px] overflow-hidden bg-[#dff0e2] border border-white/15">
            <div className="h-[250px] sm:h-[330px]"><canvas ref={cv} className="w-full h-full block" /></div>
            <div className="absolute top-2.5 left-2.5 rounded-full bg-black/30 backdrop-blur px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white/90">
              {cur.id} · 3D
            </div>
            <div className="absolute bottom-2.5 right-2.5 flex gap-1.5">
              <button onClick={() => { sc.current?.restart(); sfx(cur.sfx); }} aria-label="Riavvia" title="Riavvia"
                className="press w-10 h-10 rounded-[12px] grid place-items-center bg-black/30 border border-white/25 text-white backdrop-blur">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M4 10a8 8 0 1114 5" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" /><path d="M4 4v6h6" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button onClick={() => sc.current?.resetCam()} aria-label="Camera" title="Camera"
                className="press w-10 h-10 rounded-[12px] grid place-items-center bg-black/30 border border-white/25 text-white backdrop-blur">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M3 8.5A2.5 2.5 0 015.5 6h1.7l1.2-2h6.2l1.2 2h1.7A2.5 2.5 0 0121 8.5v8A2.5 2.5 0 0118.5 19h-13A2.5 2.5 0 013 16.5z" stroke="#fff" strokeWidth="1.9" /><circle cx="12" cy="12.5" r="3.2" stroke="#fff" strokeWidth="1.9" /></svg>
              </button>
            </div>
          </div>
        </div>
        {err && <div className="px-3 pb-2"><Note>WebGL non disponibile. · 3D চলছে না।</Note></div>}
        <div className="px-3 pb-2.5 text-[11px] text-[#B8B8B8]">Trascina col dito per girare · আঙুল দিয়ে টেনে ঘোরাও</div>
      </Card>

      <Card>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#58CC02] bg-[#eef4ff] rounded-full px-2 py-1">{cur.id}</span>
          <span className="text-[11.5px] font-semibold text-[#AFAFAF]">{SIM_CATS.find((c) => c.k === cur.cat)?.it}</span>
          <span className="ml-auto text-[11px] text-[#B8B8B8] font-[Hind_Siliguri,ui-sans-serif]">{SIM_CATS.find((c) => c.k === cur.cat)?.bn}</span>
        </div>
        <div className="mt-2 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[17px] font-bold leading-tight tracking-[-0.015em] text-[#3C3C3C]">{cur.it}</div>
        <div className="text-[13px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif] leading-snug">{cur.bn}</div>
        <div className="mt-3 rounded-[16px] bg-[#f4faf7] border border-[#e2f0e9] p-3">
          <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[14px] font-semibold leading-snug text-[#3C3C3C]">{cur.qi}</div>
          <div className="mt-1 text-[13px] text-[#4B4B4B] leading-snug font-[Hind_Siliguri,ui-sans-serif]">{cur.qb}</div>
        </div>
        <div className="mt-2 space-y-2">
          {cur.opts.map((o, i) => {
            const shown = pickd !== null; const mine = pickd === i; const ok = !!o[2];
            const cls = shown
              ? ok ? "border-[#58CC02] bg-[#eaf7ee]" : mine ? "border-[#FF4B4B] bg-[#FFF0F0]" : "border-[#E5E5E5] bg-white opacity-60"
              : "border-[#e4f0ea] bg-white hover:border-[#CFEFB4]";
            return (
              <button key={i} onClick={() => { if (pickd !== null) return; setPickd(i); sfx(ok ? "sfx_correct" : "sfx_wrong"); if (ok) update((x) => { x.simDone[cur.id] = true; }); }}
                className={`press w-full text-left rounded-[16px] border-2 p-3 min-h-[52px] transition-colors ${cls}`}>
                <div className="flex items-start gap-2.5">
                  <span className={`mt-[2px] w-[22px] h-[22px] rounded-full grid place-items-center shrink-0 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[11.5px] font-bold border ${shown && ok ? "bg-[#58CC02] border-[#58CC02] text-white" : shown && mine ? "bg-[#FF4B4B] border-[#FF4B4B] text-white" : "border-[#E5E5E5] text-[#B8B8B8]"}`}>
                    {shown && ok ? "✓" : shown && mine ? "✗" : String.fromCharCode(65 + i)}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[14px] font-semibold leading-snug text-[#3C3C3C]">{o[0]}</span>
                    <span className="block text-[12.5px] text-[#AFAFAF] leading-snug font-[Hind_Siliguri,ui-sans-serif]">{o[1]}</span>
                    {shown && (ok || mine) && <span className="block mt-1.5 text-[12.5px] leading-snug text-[#4B4B4B]"><b className={ok ? "text-[#58CC02]" : "text-[#EA2B2B]"}>{ok ? "Giusto · ঠিক:" : "Sbagliato · ভুল:"}</b> {o[3]}</span>}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
        {pickd !== null && (
          <div className="mt-3 space-y-2.5 pop">
            <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[12px] font-bold uppercase tracking-[0.12em] text-[#58CC02]">Passo per passo · ধাপে ধাপে</div>
            <ol className="space-y-1.5">
              {cur.steps.map((st, i) => (
                <li key={i} className="flex gap-2.5 items-start">
                  <span className="w-[22px] h-[22px] rounded-full bg-[#58CC02] text-white text-[11px] font-bold grid place-items-center shrink-0 tnum mt-[1px]">{i + 1}</span>
                  <span className="text-[13px] leading-snug"><span className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] font-semibold text-[#3C3C3C]">{st[0]}</span><span className="block text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">{st[1]}</span></span>
                </li>
              ))}
            </ol>
            <div className="rounded-[14px] bg-[#eef4fc] border border-[#dbe7f8] px-3 py-2 text-[12.5px] leading-snug text-[#46A302]"><b>Norma · ধারা:</b> {cur.rule}</div>
            <div className="flex flex-wrap gap-1.5">{cur.words.map((w) => <span key={w} className="inline-flex items-center gap-1 bg-[#f4faf7] border border-[#e2f0e9] rounded-full pl-3 text-[12.5px]">{w}<Speak text={w} /></span>)}</div>
          </div>
        )}
      </Card>

      <div className="cattabs flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        <Chip active={cat === "all"} onClick={() => setCat("all")} icon="★" sub={<>সব · {SIMS.length}</>}>Tutte</Chip>
        {SIM_CATS.map((c) => <Chip key={c.k} active={cat === c.k} onClick={() => setCat(c.k)} sub={<>{c.bn}</>}>{c.it}</Chip>)}
      </div>
      <div className="grid grid-cols-1 gap-2 stagger">
        {list.map((x) => (
          <button key={x.id} onClick={() => show(x)}
            className={`press w-full text-left bg-white rounded-[16px] border p-3 flex items-center gap-3 transition-colors ${cur.id === x.id ? "border-[#58CC02] shadow-[0_0_0_3px_rgba(18,163,124,.12)]" : "border-[#e4f0ea] hover:border-[#CFEFB4]"}`}>
            <span className="w-[38px] h-[38px] rounded-[12px] grid place-items-center shrink-0 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[12px] font-bold bg-[#f2f8f5] text-[#58CC02] tnum">{x.id.replace("s", "")}</span>
            <span className="flex-1 min-w-0">
              <span className="block font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13.5px] font-semibold leading-tight text-[#3C3C3C] truncate">{x.it}</span>
              <span className="block text-[11.5px] text-[#AFAFAF] leading-tight font-[Hind_Siliguri,ui-sans-serif] truncate">{x.bn}</span>
            </span>
            {s.simDone[x.id] && <span className="w-5 h-5 rounded-full bg-[#58CC02] grid place-items-center shrink-0"><svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5 5L20 6.5" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></svg></span>}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="shrink-0"><path d="M9 6l6 6-6 6" stroke="#B8B8B8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        ))}
      </div>
    </div>
  );
}
