import { EXAM, SOURCES, PLAN } from "../data/core";
import { OFFICIAL_META } from "../lib/official";
import { useStore } from "../lib/store";
import { Btn, Card, Label } from "../lib/ui";
import type { Go } from "../lib/nav";

export default function Piu({ go }: { go: Go }) {
  const s = useStore();
  const items: { v: any; i: string; it: string; bn: string }[] = [
    { v: "stat", i: "📊", it: "Statistiche", bn: "পরিসংখ্যান: ৭ দিন, দুর্বল টপিক, মক, নিয়ম" },
    { v: "promemoria", i: "⏰", it: "Promemoria di studio", bn: `রিমাইন্ডার${s.ui.alert ? " · " + s.ui.alert : " · বন্ধ"}` },
    { v: "esame", i: "🎓", it: "Il mio esame", bn: "পুরো রিহার্সাল: Motorizzazione-র স্ক্রিন, ৩০ প্রশ্ন / ২০ মিনিট" },
    { v: "incroci", i: "🚦", it: "Incroci animati", bn: "সরকারি ছবি — কে আগে যাবে?" },
    { v: "maestro", i: "🎧", it: "Il maestro — audio in bangla", bn: "মাস্টারের কণ্ঠ: ৪টা অডিও পাঠ" },
    { v: "trappole", i: "🪤", it: "Corso parole trappola", bn: "ফাঁদ-শব্দ কোর্স: sempre / mai / solo / salvo" },
    { v: "piano", i: "🗓", it: "Piano 16 giorni", bn: "১৬ দিনের প্ল্যান (পুরনো রুটিন)" },
    { v: "lezioni", i: "🎬", it: "Lezioni · Maestro Pizza", bn: "পিৎজা-শিক্ষকের ভিডিও লেসন" },
    { v: "vocab", i: "📖", it: "Vocabolario", bn: "শব্দভাণ্ডার (পুরনো তালিকা)" },
    { v: "quiz", i: "🗂", it: "Pratica (vecchia banca)", bn: "পুরনো প্র্যাকটিস — অ্যাপের লেখা প্রশ্ন, সরকারি নয়" },
    { v: "mind", i: "🧠", it: "Mappa mentale", bn: "২৫ টপিকের মাইন্ড ম্যাপ" },
    { v: "nuovo", i: "📄", it: "Nuovo listato 2024", bn: "২০২৪-এর নতুন তালিকা (এখনো পরীক্ষায় নেই)" },
    { v: "car", i: "🚙", it: "Il veicolo 3D", bn: "গাড়ির যন্ত্রাংশ 3D" },
    { v: "sim", i: "🎥", it: "Simulazioni 3D", bn: "২০টি পরিস্থিতি" },
    { v: "altro", i: "⚙️", it: "Impostazioni e fonti", bn: "সেটিংস, ব্যাকআপ, সূত্র" },
  ];
  return (
    <div className="space-y-3">
      <Card className="!p-0 overflow-hidden">
        <div className="relative mesh grain px-4 pt-4 pb-3 text-white">
          <h1 className="font-[Outfit,ui-sans-serif] text-[21px] font-extrabold leading-tight tracking-[-0.02em]">আরও</h1>
          <p className="text-[12px] text-[#a9d6c2] font-[Hind_Siliguri,ui-sans-serif]">শব্দ, সূত্র, সেটিংস, এবং বাড়তি টুল</p>
        </div>
      </Card>
      <div className="grid grid-cols-1 gap-2">
        {items.map((x) => (
          <button key={x.v} onClick={() => go(x.v)} className="press flex items-center gap-3 text-left bg-white rounded-[16px] border border-[#dcebe7] card-elev px-3 min-h-[60px]">
            <span className="text-[19px] shrink-0">{x.i}</span>
            <span className="flex-1 min-w-0">
              <span className="block font-[Outfit,ui-sans-serif] text-[13.5px] font-bold text-[#0b1a24] leading-tight">{x.it}</span>
              <span className="block text-[12px] text-[#6b7f8d] font-[Hind_Siliguri,ui-sans-serif] leading-tight">{x.bn}</span>
            </span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0 opacity-40"><path d="M9 6l6 6-6 6" stroke="#0b1a24" strokeWidth="2.2" strokeLinecap="round" /></svg>
          </button>
        ))}
      </div>
      <Card>
        <Label it="L'esame in breve" bn="পরীক্ষা এক নজরে" />
        <ul className="space-y-1.5">
          {EXAM.map((e) => (
            <li key={e.it} className="text-[12.5px] leading-[1.5] text-[#24384a]">
              • {e.it}
              <span className="block text-[12px] text-[#6b7f8d] font-[Hind_Siliguri,ui-sans-serif]">{e.bn}</span>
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
            <div key={String(l)} className="flex items-baseline gap-1 rounded-[10px] bg-[#f7fbf9] px-2 py-1.5">
              <span className="text-[#6b7f8d] font-[Hind_Siliguri,ui-sans-serif]">{l}</span>
              <span className="ml-auto font-[Outfit,ui-sans-serif] font-bold tnum text-[#0b6b52]">{v}</span>
            </div>
          ))}
        </div>
        <div className="mt-2 text-[11.5px] text-[#6b7f8d] leading-[1.5]">
          Fonte: MIT / Portale dell'Automobilista, «210926_Conseguimento A-B italiano» (listato in esercizio).
          La banca è separata da qualsiasi domanda scritta dall'app.
        </div>
      </Card>
      <Card>
        <Label it="Fonti ufficiali" bn="সরকারি সূত্র" />
        <ul className="space-y-2">
          {SOURCES.map((f) => (
            <li key={f.url} className="break-words">
              <a className="text-[#2f6dbd] underline text-[12.5px]" href={f.url} target="_blank" rel="noreferrer">{f.name}</a>
              <div className="text-[11.5px] text-[#6b7f8d]">{f.use} · ইন্টারনেট দরকার</div>
            </li>
          ))}
        </ul>
      </Card>
      <Card>
        <Label it="Piano di studio (riferimento)" bn="১৬ দিনের রুটিন — সময় সুপারিশ, আইন নয়" />
        <div className="space-y-1">
          {PLAN.map((d) => (
            <div key={d.n} className="flex gap-2 text-[12px]">
              <span className="tnum font-bold text-[#8ba3ad] w-[16px] shrink-0">{d.n}</span>
              <span className="text-[#24384a] font-[Hind_Siliguri,ui-sans-serif]">{d.bn}</span>
            </div>
          ))}
        </div>
      </Card>
      <div className="text-center text-[11px] text-[#8ba3ad]">
        Progresso salvato in locale · {Object.keys(s.leitner).length} carte in ripasso
      </div>
      <div className="hidden"><Btn onClick={() => go("oggi")}>home</Btn></div>
    </div>
  );
}
