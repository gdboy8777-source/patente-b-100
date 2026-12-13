import { useEffect, useRef, useState } from "react";
import { CAR, CAR_CH } from "../data/car";
import { CarScene, CAM_VIEWS } from "../three/car3dReal";
import { sfx } from "../lib/sfx";
import { update, useStore } from "../lib/store";
import { Bi, Btn, Card, Chip, Note, Speak } from "../lib/ui";

export default function Car() {
  const s = useStore();
  const cv = useRef<HTMLCanvasElement>(null); const sc = useRef<any>(null);
  const [err, setErr] = useState(false); const [view, setView] = useState("esterno");
  const [cut, setCut] = useState(false), [hood, setHood] = useState(false), [expl, setExpl] = useState(false);
  const [ch, setCh] = useState("carrozzeria"); const [sel, setSel] = useState<number | null>(null);
  useEffect(() => {
    try {
      sc.current = new CarScene(cv.current!, (z: string | null) => {
        if (!z) { setSel(null); return; }
        const p = CAR.find((x) => x.z === z); if (p) { setSel(p.id); setCh(p.ch); sfx("sfx_tap"); }
      });
    } catch { setErr(true); }
    (window as any).__car = sc.current;
    return () => { sc.current?.dispose(); sc.current = null; };
  }, []);
  const doView = (k: string) => { setView(k); sc.current?.setView(k); setCut(!!sc.current?.cut); setHood(!!sc.current?.hoodOpen); sfx("sfx_page"); };
  const part = sel !== null ? CAR[sel] : null;
  const pick = (id: number) => { setSel(id); sc.current?.select(CAR[id].z); };
  const same = part ? CAR.filter((p) => p.z === part.z) : [];
  return (
    <div className="space-y-3">
      <Card className="!p-0 overflow-hidden">
        <div className="relative mesh grain p-3">
          <div className="relative rounded-[18px] overflow-hidden bg-white/8 border border-white/15">
            <div className="w-full h-[290px] sm:h-[360px]"><canvas ref={cv} className="w-full h-full block" /></div>
            <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-black/25 backdrop-blur px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white/90">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFD60A]" /> veicolo 3D
            </div>
            <div className="absolute bottom-2.5 right-2.5 flex gap-1.5">
              {[
                { on: cut, set: () => { const v = !cut; setCut(v); sc.current?.setCut(v); }, i: "✂️", l: "Interno" },
                { on: hood, set: () => { const v = !hood; setHood(v); sc.current?.setHood(v); }, i: "🔧", l: "Cofano" },
                { on: expl, set: () => { const v = !expl; setExpl(v); sc.current?.setExplode(v); }, i: "🧩", l: "Separa" },
              ].map((b) => (
                <button key={b.l} onClick={b.set} aria-pressed={b.on} title={b.l}
                  className={`press w-10 h-10 rounded-[12px] grid place-items-center text-[15px] border backdrop-blur ${b.on ? "bg-[#FFD60A] border-[#FFD60A] text-[#0B1220]" : "bg-black/30 border-white/25 text-white"}`}>{b.i}</button>
              ))}
            </div>
          </div>
        </div>
        {err && <div className="px-3 pb-3"><Note>WebGL non disponibile su questo dispositivo. · এই ডিভাইসে 3D চলছে না।</Note></div>}
        <div className="p-3 pt-2.5">
          <div className="cattabs flex gap-1.5 overflow-x-auto pb-0.5 -mx-1 px-1">
            {CAM_VIEWS.map((v) => (
              <button key={v.k} onClick={() => doView(v.k)}
                className={`press shrink-0 min-h-[38px] px-3 rounded-full text-[12px] font-semibold border whitespace-nowrap ${view === v.k ? "bg-[#0A84FF] text-white border-[#0A84FF]" : "bg-white text-[#3A3A3C] border-[#E5E5EA]"}`}>
                {v.it}<span className="ml-1 font-[Hind_Siliguri,ui-sans-serif] text-[10.5px] opacity-70">{v.bn}</span>
              </button>
            ))}
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-[11px] text-[#A1A1A6]">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M8 9V5a2 2 0 114 0v4M12 9V4a2 2 0 114 0v5M16 9V6a2 2 0 114 0v8a7 7 0 01-7 7h-2a6 6 0 01-6-6v-3a2 2 0 014 0" stroke="#A1A1A6" strokeWidth="1.8" strokeLinecap="round" /></svg>
            Trascina per ruotare · pizzica per zoom · tocca un pezzo
            <span className="font-[Hind_Siliguri,ui-sans-serif]">· টেনে ঘোরাও, অংশে ছোঁও</span>
          </div>
        </div>
      </Card>
      {part && (
        <Card className="ring-2 ring-[#f2b400]">
          <div className="flex gap-2 items-start"><div className="flex-1"><Bi big it={part.it} bn={part.bn} /></div><Speak text={part.it} /></div>
          {part.check && <div className="mt-2 bg-emerald-50 rounded-xl p-2 text-sm"><b>Controllo pratico · হাতে দেখো:</b> {part.check}</div>}
          {same.length > 1 && <div className="text-xs text-slate-600 mt-2">Stesso oggetto 3D · এই 3D বস্তুতে আরও: {same.filter((p) => p.id !== part.id).map((p) => p.it).join(", ")}</div>}
          <Btn kind={s.carDone[part.id] ? "pri" : "sec"} className="mt-2" onClick={() => update((x) => { x.carDone[part.id] = !x.carDone[part.id]; })}>{s.carDone[part.id] ? "✅ Riconosciuta · চিনেছি" : "☐ Segna come riconosciuta · চিনেছি চিহ্ন"}</Btn>
        </Card>
      )}
      <div className="cattabs flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        {CAR_CH.map((c) => <Chip key={c.k} active={ch === c.k} onClick={() => setCh(c.k)} sub={<>{c.bn} · {c.n}</>}>{c.it.split(" — ")[0]}</Chip>)}
      </div>
      <div className="space-y-1.5">
        {CAR.filter((p) => p.ch === ch).map((p) => (
          <button key={p.id} onClick={() => pick(p.id)}
            className={`press w-full text-left flex items-center gap-2.5 rounded-[14px] border px-3 py-2.5 min-h-[52px] transition-colors ${sel === p.id ? "border-[#34C759] bg-[#f2faf6] shadow-[0_0_0_3px_rgba(18,163,124,.12)]" : "border-[#E5E5EA] bg-white hover:border-[#CFE0F5]"}`}>
            <span className="flex-1 min-w-0">
              <span className="block font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13.5px] font-semibold text-[#1C1C1E] leading-tight">{p.it}</span>
              <span className="block text-[12px] text-[#8E8E93] leading-tight font-[Hind_Siliguri,ui-sans-serif] truncate">{p.bn}</span>
            </span>
            {p.check && <span title="controllo pratico" className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#c98a12] bg-[#fdf3dd] rounded-full px-1.5 py-[2px] shrink-0">check</span>}
            {s.carDone[p.id] && <span className="w-5 h-5 rounded-full bg-[#34C759] grid place-items-center shrink-0"><svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5 5L20 6.5" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></svg></span>}
          </button>
        ))}
      </div>
      <Card>
        <Bi it="Prova pratica: 3 fasi" bn="প্র্যাকটিক্যাল পরীক্ষা: ৩ ধাপ" />
        <div className="text-sm mt-2 space-y-1">
          <div><b>1. Controlli · চেক:</b> cofano (olio, freni, refrigerante, lavavetri) · luci · pneumatici · specchietti</div>
          <div><b>2. Manovre · ম্যানুভার:</b> partenza · retromarcia · parcheggio · inversione</div>
          <div><b>3. Circolazione · চলাচল:</b> precedenze · limiti · semafori · sorpasso</div>
          <div className="text-xs text-slate-600 mt-1">Bocciatura immediata, es.: tocchi volante/pedali dell'esaminatore, semaforo rosso, STOP non rispettato, intervento dell'esaminatore. Lista completa: aci.it · সঙ্গে সঙ্গে ফেল: লাল বাতি, STOP না থামা, পরীক্ষকের হস্তক্ষেপ ইত্যাদি (পুরো তালিকা ACI-তে)।</div>
        </div>
      </Card>
    </div>
  );
}
