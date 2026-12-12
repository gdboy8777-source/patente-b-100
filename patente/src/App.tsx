import { useEffect, useState } from "react";
import { nav, type Go, type ViewId } from "./lib/nav";
import { sfx } from "./lib/sfx";
import { dayNumber, useStore } from "./lib/store";
import Oggi from "./views/Oggi";
import Piano from "./views/Piano";
import Segnali from "./views/Segnali";
import Quiz from "./views/Quiz";
import Vocab from "./views/Vocab";
import Car from "./views/Car";
import SimView from "./views/Sim";
import Mind from "./views/Mind";
import Altro from "./views/Altro";
import Lezioni from "./views/Lezioni";
import Coach from "./components/Coach";

const NAV: { id: ViewId; icon: string; it: string }[] = [
  { id: "oggi", icon: "sun", it: "Oggi" },
  { id: "piano", icon: "cal", it: "Piano" },
  { id: "segnali", icon: "sign", it: "Segnali" },
  { id: "quiz", icon: "check", it: "Quiz" },
  { id: "vocab", icon: "book", it: "Parole" },
  { id: "lezioni", icon: "play", it: "Lezioni" },
  { id: "altro", icon: "grid", it: "Altro" },
];

const TITLES: Record<ViewId, [string, string]> = {
  oggi: ["Oggi", "আজকের কাজ"],
  piano: ["Piano 16 giorni", "১৬ দিনের প্ল্যান"],
  segnali: ["Segnali stradali", "সব সাইন"],
  quiz: ["Quiz", "প্রশ্নোত্তর"],
  vocab: ["Vocabolario", "শব্দভাণ্ডার"],
  lezioni: ["Lezioni · Maestro Pizza", "ভিডিও লেসন"],
  car: ["Il veicolo 3D", "গাড়ি"],
  sim: ["Simulazione 3D", "সিমুলেশন"],
  mind: ["Mappa mentale", "মাইন্ড ম্যাপ"],
  altro: ["Altro", "আরও"],
};

const Icon = ({ n, on }: { n: string; on: boolean }) => {
  const c = on ? "#0b6b52" : "#8ba3ad";
  const s = { width: 21, height: 21, fill: "none", stroke: c, strokeWidth: 1.9, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (n) {
    case "sun":
      return (
        <svg {...s} viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" /></svg>
      );
    case "cal":
      return <svg {...s} viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M8 3v4M16 3v4M3 10h18" /></svg>;
    case "sign":
      return <svg {...s} viewBox="0 0 24 24"><path d="M12 2l9 10-9 10L3 12z" /><path d="M12 8v5M12 16h.01" /></svg>;
    case "check":
      return <svg {...s} viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M7.5 12l3 3 6-6" /></svg>;
    case "book":
      return <svg {...s} viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 016.5 3H20v15H6.5A2.5 2.5 0 004 20.5z" /><path d="M4 18.5V21h16" /></svg>;
    case "play":
      return <svg {...s} viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M10 8.5l6 3.5-6 3.5z" /></svg>;
    case "grid":
      return <svg {...s} viewBox="0 0 24 24"><circle cx="6" cy="6" r="1.6" /><circle cx="12" cy="6" r="1.6" /><circle cx="18" cy="6" r="1.6" /><circle cx="6" cy="12" r="1.6" /><circle cx="12" cy="12" r="1.6" /><circle cx="18" cy="12" r="1.6" /><circle cx="6" cy="18" r="1.6" /><circle cx="12" cy="18" r="1.6" /><circle cx="18" cy="18" r="1.6" /></svg>;
    default:
      return null;
  }
};

export default function App() {
  const s = useStore();
  const [view, setView] = useState<ViewId>("oggi");
  const [k, setK] = useState(0);
  const go: Go = (v, params) => {
    nav.params = params || {};
    setView(v);
    setK((x) => x + 1);
    sfx("sfx_page");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  useEffect(() => { (window as any).goTo = go; });
  useEffect(() => {
    const b = document.getElementById("boot");
    if (b) { b.style.opacity = "0"; setTimeout(() => b.remove(), 500); }
  }, []);
  const active = ["car", "sim", "mind"].includes(view) ? "altro" : view;
  const props = { go, key: view + k };
  const day = Math.min(16, Math.max(1, dayNumber(s)));
  const pct = Math.round(((day - 1) / 16) * 100);
  return (
    <div className="min-h-screen pb-[104px]">
      <header className="sticky top-0 z-30">
        <div className="glass border-b border-white/60">
          <div className="max-w-2xl mx-auto px-4 h-[62px] flex items-center gap-3">
            <button
              onClick={() => go("oggi")}
              className="press w-10 h-10 rounded-[13px] mesh grid place-items-center shrink-0 relative overflow-hidden hero-glow"
              aria-label="Patente B — oggi"
            >
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="8.4" stroke="#b7e64a" strokeWidth="2.1" />
                <circle cx="12" cy="12" r="2.6" stroke="#ffffff" strokeWidth="2.1" />
                <path d="M12 3.6v5.8M4.8 16.4l5-2.9M19.2 16.4l-5-2.9" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" />
              </svg>
            </button>
            <div className="flex-1 min-w-0">
              <div className="font-[Outfit,ui-sans-serif] text-[15px] font-bold text-[#0b1a24] leading-tight truncate tracking-[-0.01em]">
                {TITLES[view][0]}
              </div>
              <div className="text-[11.5px] text-[#6b7f8d] font-[Hind_Siliguri,ui-sans-serif] leading-tight truncate">
                {TITLES[view][1]}
              </div>
            </div>
            <div className="hidden sm:block">
              <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#8ba3ad] text-right">Giorno</div>
              <div className="font-[Outfit,ui-sans-serif] text-[15px] font-bold text-[#0b6b52] leading-none tnum text-right">
                {day}<span className="text-[#b6c8cf] font-semibold">/16</span>
              </div>
            </div>
            <div className="relative w-[38px] h-[38px] shrink-0">
              <svg width="38" height="38" className="-rotate-90">
                <circle cx="19" cy="19" r="15.5" fill="none" stroke="#e2efea" strokeWidth="4" />
                <circle cx="19" cy="19" r="15.5" fill="none" stroke="#12a37c" strokeWidth="4" strokeLinecap="round" strokeDasharray={2 * Math.PI * 15.5} strokeDashoffset={2 * Math.PI * 15.5 * (1 - pct / 100)} />
              </svg>
              <span className="absolute inset-0 grid place-items-center font-[Outfit,ui-sans-serif] text-[10.5px] font-bold text-[#0b6b52] tnum">{day}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-3.5 pt-3.5 pb-6">
        {view === "oggi" && <div className="mb-3.5"><Coach where="oggi" go={go} /></div>}
        <section id={"v-" + view} key={props.key} className="view rise">
          {view === "oggi" && <Oggi {...props} />}
          {view === "piano" && <Piano {...props} />}
          {view === "segnali" && <Segnali {...props} />}
          {view === "quiz" && <Quiz {...props} />}
          {view === "vocab" && <Vocab {...props} />}
          {view === "car" && <Car key={props.key} />}
          {view === "sim" && <SimView key={props.key} />}
          {view === "mind" && <Mind {...props} />}
          {view === "lezioni" && <Lezioni {...props} />}
          {view === "altro" && <Altro {...props} />}
        </section>
        {view !== "oggi" && (
          <div className="mt-3.5">
            <Coach where={view} go={go} compact />
          </div>
        )}
      </main>

      <nav
        className="fixed bottom-0 inset-x-0 z-40 px-3 pb-3"
        style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
      >
        <div className="max-w-2xl mx-auto">
          <div className="glass rounded-[20px] border border-white/70 shadow-[0_18px_40px_-24px_rgba(11,38,30,.7)] px-1.5 py-1.5">
            <div className="grid grid-cols-7">
              {NAV.map((n) => {
                const on = active === n.id;
                return (
                  <button
                    key={n.id}
                    onClick={() => go(n.id)}
                    aria-current={on ? "page" : undefined}
                    className={`press relative min-h-[54px] rounded-[14px] flex flex-col items-center justify-center gap-[2px] ${on ? "bg-[#eaf6f0]" : ""}`}
                  >
                    <Icon n={n.icon} on={on} />
                    <span className={`font-[Outfit,ui-sans-serif] text-[9.5px] font-semibold tracking-[-0.02em] ${on ? "text-[#0b6b52]" : "text-[#8ba3ad]"}`}>
                      {n.it}
                    </span>
                    {on ? <span className="absolute bottom-[3px] w-1 h-1 rounded-full bg-[#12a37c]" /> : null}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
