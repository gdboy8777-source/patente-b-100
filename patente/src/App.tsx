import { useEffect, useState } from "react";
import { nav, type Go, type ViewId } from "./lib/nav";
import { sfx } from "./lib/sfx";
import { dayNumber, update, useStore } from "./lib/store";
import { OFFICIAL_META } from "./lib/official";
import { hashQuestion } from "./lib/share";
import Oggi from "./views/Oggi";
import Impara from "./views/Impara";
import Segnali from "./views/Segnali";
import GovQuiz from "./views/GovQuiz";
import Pratica from "./views/Pratica";
import Piu from "./views/Piu";
import Piano from "./views/Piano";
import QuizLegacy from "./views/Quiz";
import Vocab from "./views/Vocab";
import Car from "./views/Car";
import SimView from "./views/Sim";
import Mind from "./views/Mind";
import Altro from "./views/Altro";
import Lezioni from "./views/Lezioni";
import Nuovo2024 from "./views/Nuovo2024";
import Stat from "./views/Stat";
import Reminder from "./views/Reminder";
import Incroci from "./views/Incroci";
import Esame from "./views/Esame";
import Trappole from "./views/Trappole";
import Maestro, { MaestroBar } from "./views/Maestro";
import Coach from "./components/Coach";
import Tour from "./components/Tour";

// Cinque destinazioni principali + «আরও». Niente dashboard di 7 tab uguali.
const NAV: { id: ViewId; bn: string; it: string; icon: string }[] = [
  { id: "oggi", bn: "শুরু", it: "Oggi", icon: "sun" },
  { id: "impara", bn: "শেখা", it: "Percorso", icon: "book" },
  { id: "segnali", bn: "সাইন", it: "Segnali", icon: "sign" },
  { id: "gov", bn: "Quiz", it: "Ufficiale", icon: "check" },
  { id: "pratica", bn: "ড্রাইভ", it: "Pratica", icon: "car" },
];

const TITLES: Record<ViewId, [string, string]> = {
  oggi: ["শুরু · আজকের কাজ", "Oggi"],
  impara: ["শেখা · পাঠ", "Percorso 16 giorni"],
  segnali: ["সাইন ও ছবি", "Segnali e figure"],
  gov: ["সরকারি Quiz", "Quiz ufficiale MIT"],
  pratica: ["প্র্যাকটিক্যাল", "Dopo la teoria"],
  piu: ["আরও", "Altro"],
  nuovo: ["Nuovo listato 2024 (non in uso)", "২০২৪-এর নতুন তালিকা"],
  trappole: ["Parole trappola", "ফাঁদ-শব্দ কোর্স"],
  maestro: ["Il maestro", "মাস্টার — অডিও পাঠ"],
  piano: ["Piano 16 giorni", "১৬ দিনের প্ল্যান"],
  quiz: ["Pratica (vecchia banca)", "Domande scritte dall'app"],
  vocab: ["Vocabolario", "শব্দভাণ্ডার"],
  lezioni: ["Lezioni · Maestro Pizza", "ভিডিও লেসন"],
  car: ["Il veicolo 3D", "গাড়ি"],
  sim: ["Simulazione 3D", "সিমুলেশন"],
  mind: ["Mappa mentale", "মাইন্ড ম্যাপ"],
  altro: ["Impostazioni e fonti", "সেটিংস ও সূত্র"],
  stat: ["Statistiche", "পরিসংখ্যান"],
  promemoria: ["Promemoria", "রিমাইন্ডার"],
  incroci: ["Incroci", "মোড়ে আগে যাওয়া"],
  esame: ["Il mio esame", "পুরো রিহার্সাল"],
};

const Icon = ({ n, on }: { n: string; on: boolean }) => {
  const c = on ? "#0b6b52" : "#8ba3ad";
  const s = { width: 21, height: 21, fill: "none", stroke: c, strokeWidth: 1.9, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (n) {
    case "sun":
      return <svg {...s} viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" /></svg>;
    case "book":
      return <svg {...s} viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 016.5 3H20v15H6.5A2.5 2.5 0 004 20.5z" /><path d="M4 18.5V21h16" /></svg>;
    case "sign":
      return <svg {...s} viewBox="0 0 24 24"><path d="M12 2l9 10-9 10L3 12z" /><path d="M12 8v5M12 16h.01" /></svg>;
    case "check":
      return <svg {...s} viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M7.5 12l3 3 6-6" /></svg>;
    case "car":
      return <svg {...s} viewBox="0 0 24 24"><path d="M5 16l1.5-5A3 3 0 019.4 9h5.2a3 3 0 012.9 2l1.5 5" /><path d="M3 16h18v3H3z" /><circle cx="7.5" cy="19" r="1.5" /><circle cx="16.5" cy="19" r="1.5" /></svg>;
    default:
      return null;
  }
};

export default function App() {
  const s = useStore();
  const [view, setView] = useState<ViewId>("oggi");
  const [k, setK] = useState(0);
  const [tour, setTour] = useState(!s.tour);
  const go: Go = (v, params) => {
    nav.params = params || {};
    setView(v);
    setK((x) => x + 1);
    sfx("sfx_page");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  useEffect(() => { (window as any).goTo = go; });
  // link condiviso «#q=12345»: apro direttamente quella domanda ufficiale
  useEffect(() => {
    const id = hashQuestion();
    if (!id) return;
    go("gov", { single: id });
    history.replaceState(null, "", location.pathname);
    // eslint-disable-next-line
  }, []);
  // tema scuro / testo facilitato: due attributi su <html>, nessun re-render delle viste
  useEffect(() => {
    const el = document.documentElement;
    el.setAttribute("data-ui", [s.ui.dark ? "dark" : "", s.ui.easy ? "easy" : ""].filter(Boolean).join(" "));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", s.ui.dark ? "#0a1519" : "#0b3d30");
  }, [s.ui.dark, s.ui.easy]);
  useEffect(() => {
    const b = document.getElementById("boot");
    if (b) { b.style.opacity = "0"; setTimeout(() => b.remove(), 500); }
  }, []);
  const closeTour = () => { setTour(false); update((st) => { st.tour = true; }); };
  const primary = ["oggi", "impara", "segnali", "gov", "pratica", "piu"].includes(view) ? view : "piu";
  const day = Math.max(1, dayNumber(s));
  const props = { go, key: view + k };

  return (
    <div className="min-h-screen pb-[104px]">
      <header className="sticky top-0 z-30">
        <div className="glass border-b border-white/60">
          <div className="max-w-2xl mx-auto px-3 h-[58px] flex items-center gap-2.5">
            <button onClick={() => go("oggi")} className="press w-9 h-9 rounded-[12px] mesh grid place-items-center shrink-0" aria-label="শুরু">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="8.4" stroke="#b7e64a" strokeWidth="2.1" />
                <circle cx="12" cy="12" r="2.6" stroke="#ffffff" strokeWidth="2.1" />
                <path d="M12 3.6v5.8M4.8 16.4l5-2.9M19.2 16.4l-5-2.9" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" />
              </svg>
            </button>
            <div className="flex-1 min-w-0">
              <div className="font-[Outfit,ui-sans-serif] text-[14px] font-bold text-[#0b1a24] leading-tight truncate">
                <span className="font-[Hind_Siliguri,ui-sans-serif]">{TITLES[view][0]}</span>
              </div>
              <div className="text-[11px] text-[#6b7f8d] font-[Outfit,ui-sans-serif] leading-tight truncate">{TITLES[view][1]}</div>
            </div>
            <div className="text-[10.5px] font-bold text-[#8ba3ad] uppercase tracking-[0.1em] shrink-0">giorno</div>
            <div className="font-[Outfit,ui-sans-serif] text-[14px] font-bold text-[#0b6b52] tnum shrink-0">{day}</div>
            <button onClick={() => setTour(true)} className="press w-9 h-9 rounded-[12px] bg-white border border-[#dcebe7] grid place-items-center shrink-0" aria-label="tour">
              <span className="font-[Outfit,ui-sans-serif] text-[13px] font-bold text-[#0b6b52]">?</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-3 pt-3 pb-6">
        {view === "oggi" && <div className="mb-3"><Coach where="oggi" go={go} /></div>}
        <section id={"v-" + view} key={props.key} className="view rise">
          {view === "oggi" && <Oggi go={go} tour={() => setTour(true)} />}
          {view === "impara" && <Impara {...props} />}
          {view === "segnali" && <Segnali {...props} />}
          {view === "gov" && <GovQuiz {...props} />}
          {view === "pratica" && <Pratica {...props} />}
          {view === "piu" && <Piu {...props} />}
          {view === "nuovo" && <Nuovo2024 {...props} />}
          {view === "trappole" && <Trappole {...props} />}
          {view === "maestro" && <Maestro {...props} />}
          {view === "piano" && <Piano {...props} />}
          {view === "quiz" && <QuizLegacy {...props} />}
          {view === "vocab" && <Vocab {...props} />}
          {view === "car" && <Car key={props.key} />}
          {view === "sim" && <SimView key={props.key} />}
          {view === "mind" && <Mind {...props} />}
          {view === "lezioni" && <Lezioni {...props} />}
          {view === "altro" && <Altro {...props} />}
          {view === "stat" && <Stat {...props} />}
          {view === "promemoria" && <Reminder {...props} />}
          {view === "incroci" && <Incroci {...props} />}
          {view === "esame" && <Esame {...props} />}
        </section>
        {view !== "oggi" && view !== "gov" && view !== "impara" && (
          <div className="mt-3.5"><Coach where={view} go={go} compact /></div>
        )}
      </main>

      {view !== "maestro" && <MaestroBar />}

      <nav className="fixed bottom-0 inset-x-0 z-40 px-2.5 pb-2.5" style={{ paddingBottom: "calc(0.625rem + env(safe-area-inset-bottom))" }} aria-label="navigazione">
        <div className="max-w-2xl mx-auto">
          <div className="glass rounded-[20px] border border-white/70 shadow-[0_18px_40px_-24px_rgba(11,38,30,.7)] px-1 py-1">
            <div className="grid grid-cols-6">
              {NAV.map((n) => {
                const on = primary === n.id;
                return (
                  <button key={n.id} onClick={() => go(n.id)} aria-current={on ? "page" : undefined}
                    className={`press relative min-h-[54px] rounded-[14px] flex flex-col items-center justify-center gap-[1px] ${on ? "bg-[#eaf6f0]" : ""}`}>
                    <Icon n={n.icon} on={on} />
                    <span className={`font-[Hind_Siliguri,ui-sans-serif] text-[11px] font-semibold leading-none ${on ? "text-[#0b6b52]" : "text-[#8ba3ad]"}`}>{n.bn}</span>
                    <span className={`font-[Outfit,ui-sans-serif] text-[8.5px] leading-none ${on ? "text-[#12a37c]" : "text-[#b6c8cf]"}`}>{n.it}</span>
                  </button>
                );
              })}
              <button onClick={() => go("piu")} aria-current={primary === "piu" ? "page" : undefined}
                className={`press relative min-h-[54px] rounded-[14px] flex flex-col items-center justify-center gap-[1px] ${primary === "piu" ? "bg-[#eaf6f0]" : ""}`}>
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={primary === "piu" ? "#0b6b52" : "#8ba3ad"} strokeWidth="1.9" strokeLinecap="round">
                  <circle cx="5" cy="12" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="19" cy="12" r="1.5" />
                </svg>
                <span className={`font-[Hind_Siliguri,ui-sans-serif] text-[11px] font-semibold leading-none ${primary === "piu" ? "text-[#0b6b52]" : "text-[#8ba3ad]"}`}>আরও</span>
                <span className={`font-[Outfit,ui-sans-serif] text-[8.5px] leading-none ${primary === "piu" ? "text-[#12a37c]" : "text-[#b6c8cf]"}`}>Altro</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {tour && <Tour onClose={closeTour} figs={OFFICIAL_META.figs} />}
    </div>
  );
}
