import { EXAM, SOURCES, PLAN } from "../data/core";
import { OFFICIAL_META } from "../lib/official";
import { useStore } from "../lib/store";
import { Btn, Card, Label } from "../lib/ui";
import type { Go } from "../lib/nav";
import Glyph, { type GlyphName } from "../components/Glyph";

export default function Piu({ go }: { go: Go }) {
  const s = useStore();
  const items: { v: any; i: GlyphName; it: string; bn: string }[] = [
    { v: "stat", i: "chart", it: "Statistiche", bn: "পরিসংখ্যান: ৭ দিন, দুর্বল টপিক, মক, নিয়ম" },
    { v: "promemoria", i: "clock", it: "Promemoria di studio", bn: `রিমাইন্ডার${s.ui.alert ? " · " + s.ui.alert : " · বন্ধ"}` },
    { v: "esame", i: "cap", it: "Il mio esame", bn: "পুরো রিহার্সাল: Motorizzazione-র স্ক্রিন, ৩০ প্রশ্ন / ২০ মিনিট" },
    { v: "incroci", i: "light", it: "Incroci animati", bn: "সরকারি ছবি — কে আগে যাবে?" },
    { v: "maestro", i: "headphones", it: "Il maestro — audio in bangla", bn: "মাস্টারের কণ্ঠ: ৪টা অডিও পাঠ" },
    { v: "trappole", i: "hook", it: "Corso parole trappola", bn: "ফাঁদ-শব্দ কোর্স: sempre / mai / solo / salvo" },
    { v: "piano", i: "calendar", it: "Piano 16 giorni", bn: "১৬ দিনের প্ল্যান (পুরনো রুটিন)" },
    { v: "lezioni", i: "film", it: "Lezioni · Maestro Pizza", bn: "পিৎজা-শিক্ষকের ভিডিও লেসন" },
    { v: "vocab", i: "book", it: "Vocabolario", bn: "শব্দভাণ্ডার (পুরনো তালিকা)" },
    { v: "quiz", i: "list", it: "Pratica (vecchia banca)", bn: "পুরনো প্র্যাকটিস — অ্যাপের লেখা প্রশ্ন, সরকারি নয়" },
    { v: "mind", i: "brain", it: "Mappa mentale", bn: "২৫ টপিকের মাইন্ড ম্যাপ" },
    { v: "nuovo", i: "list", it: "Nuovo listato 2024", bn: "২০২৪-এর নতুন তালিকা (এখনো পরীক্ষায় নেই)" },
    { v: "car", i: "car", it: "Il veicolo 3D", bn: "গাড়ির যন্ত্রাংশ 3D" },
    { v: "sim", i: "film", it: "Simulazioni 3D", bn: "২০টি পরিস্থিতি" },
    { v: "altro", i: "gear", it: "Impostazioni e fonti", bn: "সেটিংস, ব্যাকআপ, সূত্র" },
  ];
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-2">
        {items.map((x) => (
          <button key={x.v} onClick={() => go(x.v)}
            className="press flex items-center gap-3 text-left bg-white rounded-[14px] border border-[#EDEDF0] px-3 min-h-[58px] active:bg-[#F2F2F7]">
            <span className="w-[30px] h-[30px] rounded-[8px] bg-[#F2F2F7] grid place-items-center shrink-0"><Glyph n={x.i} size={17} color="#0A84FF" /></span>
            <span className="flex-1 min-w-0">
              <span className="block font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[15px] font-medium text-[#1C1C1E] leading-tight truncate">{x.it}</span>
              <span className="block text-[12px] text-[#8E8E93] font-[Hind_Siliguri,ui-sans-serif] leading-tight truncate">{x.bn}</span>
            </span>
            <svg width="8" height="13" viewBox="0 0 8 13" fill="none" className="shrink-0 opacity-25"><path d="M1 1l5.5 5.5L1 12" stroke="#3A3A3C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        ))}
      </div>
      <Card>
        <Label it="L'esame in breve" bn="পরীক্ষা এক নজরে" />
        <ul className="space-y-1.5">
          {EXAM.map((e) => (
            <li key={e.it} className="text-[12.5px] leading-[1.5] text-[#3A3A3C]">
              • {e.it}
              <span className="block text-[12px] text-[#8E8E93] font-[Hind_Siliguri,ui-sans-serif]">{e.bn}</span>
            </li>
          ))}
        </ul>
      </Card>
      <Card>
        <Label it="Banca dati importata" bn="যে ডেটা ইমপোর্ট হয়েছে" />
        <div className="grid grid-cols-2 gap-2 text-[12px]">
          {[
            ["affermazioni", OFFICIAL_META.n],
            ["quesiti", OFFICIAL_META.quesiti],
            ["con figura", OFFICIAL_META.withFig],
            ["figure uniche", OFFICIAL_META.figs],
            ["VERO", OFFICIAL_META.vero],
            ["FALSO", OFFICIAL_META.n - OFFICIAL_META.vero],
          ].map(([l, v]) => (
            <div key={String(l)} className="flex items-baseline gap-1 rounded-[10px] bg-[#F7F7FA] px-2 py-1.5">
              <span className="text-[#8E8E93] font-[Hind_Siliguri,ui-sans-serif]">{l}</span>
              <span className="ml-auto font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] font-bold tnum text-[#0A84FF]">{v}</span>
            </div>
          ))}
        </div>
        <div className="mt-2 text-[11.5px] text-[#8E8E93] leading-[1.5]">
          Fonte: MIT / Portale dell'Automobilista, «210926_Conseguimento A-B italiano» (listato in esercizio).
          La banca è separata da qualsiasi domanda scritta dall'app.
        </div>
      </Card>
      <Card>
        <Label it="Fonti ufficiali" bn="সরকারি সূত্র" />
        <ul className="space-y-2">
          {SOURCES.map((f) => (
            <li key={f.url} className="break-words">
              <a className="text-[#0A84FF] underline text-[12.5px]" href={f.url} target="_blank" rel="noreferrer">{f.name}</a>
              <div className="text-[11.5px] text-[#8E8E93]">{f.use} · ইন্টারনেট দরকার</div>
            </li>
          ))}
        </ul>
      </Card>
      <Card>
        <Label it="Piano di studio (riferimento)" bn="১৬ দিনের রুটিন — সময় সুপারিশ, আইন নয়" />
        <div className="space-y-1">
          {PLAN.map((d) => (
            <div key={d.n} className="flex gap-2 text-[12px]">
              <span className="tnum font-bold text-[#A1A1A6] w-[16px] shrink-0">{d.n}</span>
              <span className="text-[#3A3A3C] font-[Hind_Siliguri,ui-sans-serif]">{d.bn}</span>
            </div>
          ))}
        </div>
      </Card>
      <div className="text-center text-[11px] text-[#A1A1A6]">
        Progresso salvato in locale · {Object.keys(s.leitner).length} carte in ripasso
      </div>
      <div className="hidden"><Btn onClick={() => go("oggi")}>home</Btn></div>
    </div>
  );
}
