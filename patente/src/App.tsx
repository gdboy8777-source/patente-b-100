import { useEffect, useState } from "react";
import { nav, type Go, type ViewId } from "./lib/nav";
import { sfx } from "./lib/sfx";
import { useStore } from "./lib/store";
import Oggi from "./views/Oggi";
import Piano from "./views/Piano";
import Segnali from "./views/Segnali";
import Quiz from "./views/Quiz";
import Vocab from "./views/Vocab";
import Car from "./views/Car";
import SimView from "./views/Sim";
import Mind from "./views/Mind";
import Altro from "./views/Altro";

const NAV: { id: ViewId; icon: string; it: string; bn: string }[] = [
  { id: "oggi", icon: "🏠", it: "Oggi", bn: "আজ" },
  { id: "piano", icon: "📅", it: "Piano", bn: "প্ল্যান" },
  { id: "segnali", icon: "🚸", it: "Segnali", bn: "সাইন" },
  { id: "quiz", icon: "✅", it: "Quiz", bn: "কুইজ" },
  { id: "vocab", icon: "📖", it: "Parole", bn: "শব্দ" },
  { id: "altro", icon: "⋯", it: "Altro", bn: "আরও" },
];
const TITLES: Record<ViewId, [string, string]> = {
  oggi: ["Oggi", "আজ"], piano: ["Piano di 16 giorni", "১৬ দিনের প্ল্যান"], segnali: ["Segnali", "সাইন"], quiz: ["Quiz", "কুইজ"], vocab: ["Vocabolario", "শব্দভাণ্ডার"],
  car: ["Il veicolo", "গাড়ি (3D)"], sim: ["Simulazione", "সিমুলেশন (3D)"], mind: ["Mappa mentale", "মাইন্ড ম্যাপ"], altro: ["Altro", "আরও"],
};

export default function App() {
  useStore();
  const [view, setView] = useState<ViewId>("oggi"); const [k, setK] = useState(0);
  const go: Go = (v, params) => { nav.params = params || {}; setView(v); setK((x) => x + 1); sfx("sfx_page"); window.scrollTo({ top: 0 }); };
  useEffect(() => { (window as any).goTo = go; });
  const active = ["car", "sim", "mind"].includes(view) ? "altro" : view;
  const props = { go, key: view + k };
  return (
    <div className="min-h-screen max-w-3xl mx-auto pb-24">
      <header className="top sticky top-0 z-30 bg-[#0e7a4e] text-white px-4 py-2.5 flex items-center gap-3 shadow">
        <div className="text-2xl">🚗</div>
        <div className="flex-1 leading-tight"><div className="font-bold">Patente B <span className="font-normal opacity-80">· {TITLES[view][0]}</span></div><div className="text-xs opacity-85">{TITLES[view][1]} · ৩০/৩০ লক্ষ্য</div></div>
      </header>
      <main className="p-3">
        <section id={"v-" + view} className="view">
          {view === "oggi" && <Oggi {...props} />}
          {view === "piano" && <Piano {...props} />}
          {view === "segnali" && <Segnali {...props} />}
          {view === "quiz" && <Quiz {...props} />}
          {view === "vocab" && <Vocab {...props} />}
          {view === "car" && <Car key={props.key} />}
          {view === "sim" && <SimView key={props.key} />}
          {view === "mind" && <Mind {...props} />}
          {view === "altro" && <Altro {...props} />}
        </section>
      </main>
      <nav className="nav fixed bottom-0 inset-x-0 z-40 bg-white border-t border-emerald-900/15" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        <div className="inner max-w-3xl mx-auto grid grid-cols-6">
          {NAV.map((n) => (
            <button key={n.id} onClick={() => go(n.id)} className={`min-h-[56px] flex flex-col items-center justify-center text-[11px] leading-tight ${active === n.id ? "text-[#0e7a4e] font-bold" : "text-slate-600"}`}>
              <span className="text-lg">{n.icon}</span>{n.it}<span className="text-[10px] opacity-80">{n.bn}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
