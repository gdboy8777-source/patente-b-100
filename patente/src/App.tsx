import { useEffect, useState } from "react";
import { nav, type Go, type ViewId } from "./lib/nav";
import { sfx } from "./lib/sfx";
import { update, useStore } from "./lib/store";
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
import Lezione from "./views/Lezione";
import Trappole from "./views/Trappole";
import Maestro, { MaestroBar } from "./views/Maestro";
import Coach from "./components/Coach";
import Tour from "./components/Tour";

// Cinque destinazioni principali + «আরও». Niente dashboard di 7 tab uguali.
const NAV: { id: ViewId; bn: string; it: string; icon: string }[] = [
  { id: "oggi", bn: "আজ", it: "Oggi", icon: "today" },
  { id: "impara", bn: "শেখা", it: "Percorso", icon: "book" },
  { id: "gov", bn: "Quiz", it: "Ufficiale", icon: "check" },
  { id: "stat", bn: "পরিসংখ্যান", it: "Statistiche", icon: "chart" },
  { id: "piu", bn: "আরও", it: "Altro", icon: "more" },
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
  lezione: ["Lezione", "পাঠ"],
};

const Icon = ({ n, on }: { n: string; on: boolean }) => {
  const c = on ? "#58CC02" : "#AFAFAF";
  const s = { width: 25, height: 25, fill: "none", stroke: c, strokeWidth: on ? 2 : 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (n) {
    case "today":
      return <svg {...s} viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="16" rx="4" /><path d="M3 9.5h18M8 2.8v3.4M16 2.8v3.4" />{on && <circle cx="12" cy="15" r="1.6" fill={c} stroke="none" />}</svg>;
    case "book":
      return on
        ? <svg {...s} fill={c}><path d="M6.5 3h11A2.5 2.5 0 0120 5.5v13a1.5 1.5 0 01-1.5 1.5h-12A2.5 2.5 0 014 17.5v-12A2.5 2.5 0 016.5 3z" opacity=".22" /><path d="M6.5 3H18v14H6.5A2.5 2.5 0 004 19.5" /></svg>
        : <svg {...s} viewBox="0 0 24 24"><path d="M4 6.5A2.5 2.5 0 016.5 4H19v13H6.5A2.5 2.5 0 004 19.5z" /><path d="M4 17.5V20h15" /></svg>;
    case "check":
      return <svg {...s} viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="4" /><path d="M7.5 12.2l3.1 3.1 6-6.4" /></svg>;
    case "chart":
      return <svg {...s} viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>;
    case "more":
      return <svg {...s} viewBox="0 0 24 24" strokeWidth="0" fill={c}><circle cx="5" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="12" r="2" /></svg>;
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
    if (meta) meta.setAttribute("content", s.ui.dark ? "#000000" : "#0b1f38");
  }, [s.ui.dark, s.ui.easy]);
  useEffect(() => {
    const b = document.getElementById("boot");
    if (b) { b.style.opacity = "0"; setTimeout(() => b.remove(), 500); }
  }, []);
  const closeTour = () => { setTour(false); update((st) => { st.tour = true; }); };
  const primary: ViewId = (["oggi", "impara", "gov", "stat", "piu"] as ViewId[]).includes(view) ? view : (view === "segnali" || view === "pratica" ? "impara" : "piu");
  const props = { go, key: view + k };

  return (
    <div className="min-h-screen pb-[104px]">
      <header className="sticky top-0 z-30">
        <div className="glass border-b border-black/[.06]">
          <div className="max-w-2xl mx-auto px-4 h-[52px] flex items-center gap-2">
            <div className="flex-1 min-w-0">
              <div className="font-[Hind_Siliguri,Noto_Sans_Bengali,ui-sans-serif] text-[16px] font-extrabold text-[#3C3C3C] leading-[1.25]">
                {TITLES[view][0]}
              </div>
            </div>
            <button onClick={() => setTour(true)} aria-label="Guida"
              className="press w-7 h-7 rounded-full grid place-items-center shrink-0 bg-[#F7F7F7] text-[#58CC02] text-[13px] font-semibold">?</button>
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
          {view === "lezione" && <Lezione {...props} />}
        </section>
        {view !== "oggi" && view !== "gov" && view !== "impara" && (
          <div className="mt-3.5"><Coach where={view} go={go} compact /></div>
        )}
      </main>

      {view !== "maestro" && <MaestroBar />}

      <nav className="fixed bottom-0 inset-x-0 z-40" aria-label="navigazione">
        <div className="glass border-t border-black/[.08]" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
          <div className="max-w-2xl mx-auto grid grid-cols-5 px-1 pt-1.5 pb-1">
            {NAV.map((n) => {
              const on = primary === n.id;
              return (
                <button key={n.id} onClick={() => go(n.id)} aria-current={on ? "page" : undefined}
                  className="press relative min-h-[52px] flex flex-col items-center justify-center gap-[3px]">
                  {/* linguetta colorata sopra l'icona attiva, come nella tab bar di Duolingo */}
                  <span aria-hidden className="absolute top-0 h-[4px] rounded-b-md transition-all"
                    style={{ width: on ? 34 : 0, background: "#58CC02", opacity: on ? 1 : 0 }} />
                  <Icon n={n.icon} on={on} />
                  <span className="font-[Hind_Siliguri,Noto_Sans_Bengali,ui-sans-serif] text-[11px] leading-none"
                    style={{ color: on ? "#58CC02" : "#AFAFAF", fontWeight: on ? 800 : 600 }}>{n.bn}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {tour && <Tour onClose={closeTour} figs={OFFICIAL_META.figs} />}
    </div>
  );
}
