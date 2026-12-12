import { useEffect, useRef, useState } from "react";
import { CAR, CAR_CH } from "../data/car";
import { CarScene, CAM_VIEWS } from "../three/car3d";
import { sfx } from "../lib/sfx";
import { update, useStore } from "../lib/store";
import { Bi, Btn, Card, Note, Speak } from "../lib/ui";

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
    return () => { sc.current?.dispose(); sc.current = null; };
  }, []);
  const doView = (k: string) => { setView(k); sc.current?.setView(k); setCut(!!sc.current?.cut); setHood(!!sc.current?.hoodOpen); sfx("sfx_page"); };
  const part = sel !== null ? CAR[sel] : null;
  const pick = (id: number) => { setSel(id); sc.current?.select(CAR[id].z); };
  const same = part ? CAR.filter((p) => p.z === part.z) : [];
  return (
    <div className="space-y-3">
      <Card className="!p-2">
        <div className="relative w-full h-[300px] rounded-xl overflow-hidden bg-[#e9f1ee]"><canvas ref={cv} className="w-full h-full block" /></div>
        {err && <Note>WebGL non disponibile su questo dispositivo. · এই ডিভাইসে 3D চলছে না।</Note>}
        <div className="cattabs flex gap-2 overflow-x-auto mt-2 pb-1">
          {CAM_VIEWS.map((v) => <button key={v.k} onClick={() => doView(v.k)} className={`shrink-0 min-h-[44px] px-3 rounded-full text-sm font-semibold border ${view === v.k ? "bg-[#0e7a4e] text-white" : "bg-white"}`}>{v.it}<span className="block text-[10px] font-normal leading-none">{v.bn}</span></button>)}
        </div>
        <div className="grid grid-cols-3 gap-2 mt-2">
          <Btn kind={cut ? "blue" : "sec"} onClick={() => { const v = !cut; setCut(v); sc.current?.setCut(v); }}>✂️ Interno<div className="text-[10px] font-normal">ভেতর দেখাও</div></Btn>
          <Btn kind={hood ? "blue" : "sec"} onClick={() => { const v = !hood; setHood(v); sc.current?.setHood(v); }}>🔧 Cofano<div className="text-[10px] font-normal">বোনেট খোলো</div></Btn>
          <Btn kind={expl ? "blue" : "sec"} onClick={() => { const v = !expl; setExpl(v); sc.current?.setExplode(v); }}>🧩 Separa<div className="text-[10px] font-normal">আলাদা করো</div></Btn>
        </div>
        <div className="text-xs text-slate-500 mt-1">Trascina per ruotare, pizzica per zoom, tocca un pezzo. · টেনে ঘোরাও, চিমটি দিয়ে জুম, অংশে ছোঁও।</div>
      </Card>
      {part && (
        <Card className="ring-2 ring-[#f2b400]">
          <div className="flex gap-2 items-start"><div className="flex-1"><Bi big it={part.it} bn={part.bn} /></div><Speak text={part.it} /></div>
          {part.check && <div className="mt-2 bg-emerald-50 rounded-xl p-2 text-sm"><b>Controllo pratico · হাতে দেখো:</b> {part.check}</div>}
          {same.length > 1 && <div className="text-xs text-slate-600 mt-2">Stesso oggetto 3D · এই 3D বস্তুতে আরও: {same.filter((p) => p.id !== part.id).map((p) => p.it).join(", ")}</div>}
          <Btn kind={s.carDone[part.id] ? "pri" : "sec"} className="mt-2" onClick={() => update((x) => { x.carDone[part.id] = !x.carDone[part.id]; })}>{s.carDone[part.id] ? "✅ Riconosciuta · চিনেছি" : "☐ Segna come riconosciuta · চিনেছি চিহ্ন"}</Btn>
        </Card>
      )}
      <div className="cattabs flex gap-2 overflow-x-auto pb-1">
        {CAR_CH.map((c) => <button key={c.k} onClick={() => setCh(c.k)} className={`shrink-0 min-h-[44px] px-3 rounded-full text-sm font-semibold border ${ch === c.k ? "bg-[#0e7a4e] text-white" : "bg-white"}`}>{c.it.split(" — ")[0]} · {c.n}<span className="block text-[10px] font-normal leading-none">{c.bn}</span></button>)}
      </div>
      <div className="space-y-1.5">
        {CAR.filter((p) => p.ch === ch).map((p) => (
          <button key={p.id} onClick={() => pick(p.id)} className={`w-full text-left flex items-center gap-2 rounded-xl border px-3 min-h-[52px] bg-white ${sel === p.id ? "border-[#f2b400] ring-2 ring-[#f2b400]" : "border-slate-200"}`}>
            <span className="flex-1"><span className="font-semibold">{p.it}</span><span className="block text-sm text-slate-600">{p.bn}</span></span>
            {p.check && <span title="controllo" className="text-xs bg-emerald-100 rounded px-1">🔍</span>}
            <span>{s.carDone[p.id] ? "✅" : ""}</span>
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
