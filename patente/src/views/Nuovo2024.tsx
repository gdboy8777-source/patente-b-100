// Nuovo listato 2024: solo lettura. È nel file per trasparenza, ma NON è la banca d'esame.
import { useState } from "react";
import { N24_META, N24_ROWS } from "../data/listato2024";
import { TOPIC_BN } from "../data/words";
import { TOPICS } from "../data/core";
import { Btn, Card, Label, Note } from "../lib/ui";
import type { Go } from "../lib/nav";

type Row = { t: number; a: boolean; g: string; q: string };
let cache: Row[] | null = null;
function rows(): Row[] {
  if (cache) return cache;
  cache = N24_ROWS.split("\n").map((l) => {
    const [h, g, q] = l.split("\t");
    return { t: parseInt(h.slice(0, 2), 10), a: h[2] === "V", g, q };
  });
  return cache;
}

export default function Nuovo2024({ go }: { go: Go }) {
  const all = rows();
  const [t, setT] = useState(0);
  const [q, setQ] = useState("");
  const list = all.filter((r) => (!t || r.t === t) && (!q.trim() || r.q.toLowerCase().includes(q.toLowerCase())));
  return (
    <div className="space-y-3">
      <Btn kind="sec" onClick={() => go("gov")}>‹ Quiz ufficiale</Btn>
      <Card className="!bg-[#FFF8E1] !border-[#FFE9A8]">
        <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#9a6a08]">Pubblicato, non in esercizio</div>
        <div className="mt-1 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[16px] font-extrabold text-[#3C3C3C] leading-tight">
          Nuovo listato 2024 · {N24_META.n} affermazioni
        </div>
        <div className="mt-1 text-[12.5px] leading-[1.6] text-[#7a5e15] font-[Hind_Siliguri,ui-sans-serif]">
          MIT ৫ জুলাই ২০২৪-এ নতুন তালিকা ছেড়েছে ({N24_META.n}টি উক্তি, {N24_META.gruppi}টি quesito)। কিন্তু এখনো চালু হয়নি — ফরাসি/জার্মান অনুবাদ আর অডিও বাকি, তারপর আলাদা প্রজ্ঞাপন দরকার। তাই পরীক্ষায় এখনো পুরনো তালিকা থেকেই প্রশ্ন আসে।
        </div>
        <div className="mt-1 text-[11.5px] text-[#7e6a2c]">
          Fonte: MIT — «LISTATO_definitivo (1).txt», circolare 19281 del 05/07/2024. Testo integrale, risposte comprese.
        </div>
      </Card>
      <Card>
        <Label it="Filtri" bn="ফিল্টার" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cerca nel testo… / শব্দ খোঁজো"
          className="w-full min-h-[42px] rounded-[12px] border border-[#E5E5E5] px-3 text-[13.5px] outline-none focus:border-[#58CC02]" />
        <div className="mt-2 flex gap-1.5 overflow-x-auto pb-1">
          <button onClick={() => setT(0)} className={`press shrink-0 rounded-full px-3 min-h-[34px] text-[11.5px] font-bold border ${!t ? "bg-[#58CC02] text-white border-[#58CC02]" : "bg-white border-[#E5E5E5] text-[#4B4B4B]"}`}>Tutti · {all.length}</button>
          {TOPICS.map((x) => (
            <button key={x.id} onClick={() => setT(x.id)} className={`press shrink-0 rounded-full px-3 min-h-[34px] text-[11.5px] font-bold border ${t === x.id ? "bg-[#58CC02] text-white border-[#58CC02]" : "bg-white border-[#E5E5E5] text-[#4B4B4B]"}`}>
              {x.id}. {TOPIC_BN[x.id]?.title ?? x.bn} · {all.filter((r) => r.t === x.id).length}
            </button>
          ))}
        </div>
      </Card>
      <div className="text-[12px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">{list.length} উক্তি · {list.filter((r) => r.a).length} VERO</div>
      <Note>
        {N24_META.conFigura} affermazioni di questo listato citano una figura, ma il MIT non ha pubblicato le immagini di questa versione: qui sono mostrate <b>senza figura</b>, non con una figura presa da un altro listato. · এই তালিকার ছবি মন্ত্রণালয় প্রকাশ করেনি, তাই ছবি ছাড়াই দেখানো হচ্ছে।
      </Note>
      <div className="space-y-1">
        {list.slice(0, 300).map((r, i) => (
          <div key={r.g + i} className="rounded-[11px] border border-[#F7F7F7] bg-white px-2.5 py-1.5">
            <div className="flex items-center gap-1.5 text-[9.5px] text-[#B8B8B8] tnum">
              <span>quesito {r.g}</span><span>·</span><span>arg. {r.t}</span>
              <span className="ml-auto font-bold" style={{ color: r.a ? "#58CC02" : "#EA2B2B" }}>{r.a ? "VERO" : "FALSO"}</span>
            </div>
            <div className="text-[12.5px] leading-[1.4] text-[#3C3C3C]">{r.q}</div>
          </div>
        ))}
      </div>
      {list.length > 300 && <Note>Mostro le prime 300. Usa la ricerca o un argomento per vederne altre. · প্রথম ৩০০টি দেখানো হচ্ছে।</Note>}
    </div>
  );
}
