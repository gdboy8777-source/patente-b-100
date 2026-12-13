import { useMemo, useState } from "react";
import { official, figSrc } from "../lib/official";
import { TOPICS, topicName } from "../data/core";
import { TOPIC_BN, WORDS } from "../data/words";
import { update, useStore } from "../lib/store";
import { Btn, Card, Modal, Note } from "../lib/ui";
import type { Go } from "../lib/nav";

type Tab = "figure" | "segnali" | "parole";

export default function Segnali({ go }: { go: Go }) {
  const [tab, setTab] = useState<Tab>("figure");
  return (
    <div className="space-y-3">
      <Card className="!p-0 overflow-hidden">
        <div className="bg-[#F7F7F7] border-b border-black/[.06] px-4 pt-3.5 pb-3">
          <div className="relative">
            <h1 className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[21px] font-extrabold leading-tight tracking-[-0.02em]">সাইন ও ছবি</h1>
            <p className="text-[12px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">সরকারি ছবি, সংকেত আর শব্দ — একসঙ্গে</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1 p-2">
          {([["figure", "সরকারি ছবি", "Figure"], ["segnali", "সাইন-টপিক", "Segnali"], ["parole", "শব্দ", "Parole"]] as [Tab, string, string][]).map(([k, bn, it]) => (
            <button key={k} onClick={() => setTab(k)}
              className={`press min-h-[46px] rounded-[12px] border text-[12px] font-bold ${tab === k ? "bg-[#58CC02] text-white border-[#58CC02]" : "bg-white text-[#4B4B4B] border-[#E5E5E5]"}`}>
              <span className="font-[Hind_Siliguri,ui-sans-serif]">{bn}</span>
              <span className="block text-[9.5px] uppercase tracking-[0.08em] opacity-60">{it}</span>
            </button>
          ))}
        </div>
      </Card>
      {tab === "figure" && <FigureGallery />}
      {tab === "segnali" && <TopicSigns go={go} />}
      {tab === "parole" && <Parole />}
    </div>
  );
}

const FIG_CATS: { k: string; topic: number; bn: string; it: string }[] = [
  { k: "pericolo", topic: 2, bn: "বিপদ", it: "Pericolo" },
  { k: "divieto", topic: 3, bn: "নিষেধ", it: "Divieto" },
  { k: "obbligo", topic: 4, bn: "বাধ্যতামূলক", it: "Obbligo" },
  { k: "precedenza", topic: 5, bn: "আগে যাওয়া", it: "Precedenza" },
  { k: "indicazione", topic: 8, bn: "তথ্য", it: "Indicazione" },
  { k: "pannelli", topic: 10, bn: "প্যানেল", it: "Pannelli" },
  { k: "orizzontale", topic: 6, bn: "রাস্তার দাগ", it: "Orizzontale" },
  { k: "semafori", topic: 7, bn: "বাতি", it: "Semafori" },
  { k: "cantieri", topic: 9, bn: "কাজের এলাকা", it: "Cantieri" },
  { k: "misc", topic: 0, bn: "অন্যান্য (মোড়, রাস্তা)", it: "Altri" },
];

export function FigureGallery() {
  const s = useStore();
  const all = useMemo(() => official(), []);
  const [cat, setCat] = useState("pericolo");
  const [open, setOpen] = useState<number | null>(null);
  // una sola figura per quesito (più affermazioni condividono la stessa)
  const figs = useMemo(() => {
    const map = new Map<number, { f: number; qs: typeof all }>();
    all.filter((q) => q.f >= 0).forEach((q) => {
      const e = map.get(q.f);
      if (e) e.qs.push(q); else map.set(q.f, { f: q.f, qs: [q] });
    });
    return [...map.values()];
  }, [all]);
  const cur = FIG_CATS.find((c) => c.k === cat)!;
  const list = useMemo(() => {
    if (cur.topic === 0) return figs.filter((x) => ![2, 3, 4, 5, 6, 7, 8, 9, 10].includes(x.qs[0].t));
    return figs.filter((x) => x.qs[0].t === cur.topic);
  }, [figs, cur]);

  const item = open !== null ? list[open] : null;
  const known = (f: number) => s.signs["fig:" + f];
  const mark = (f: number, ok: boolean) => update((st) => { st.signs["fig:" + f] = ok; });

  return (
    <div className="space-y-2.5">
      <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1">
        {FIG_CATS.map((c) => (
          <button key={c.k} onClick={() => { setCat(c.k); setOpen(null); }}
            className={`press shrink-0 rounded-full px-3 min-h-[38px] text-[12px] font-bold border ${cat === c.k ? "bg-[#58CC02] text-white border-[#58CC02]" : "bg-white text-[#4B4B4B] border-[#E5E5E5]"}`}>
            {c.bn}
          </button>
        ))}
      </div>
      <div className="text-[12px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">
        এই দলে <b className="text-[#3C3C3C] tnum">{list.length}</b>টি সরকারি ছবি · চেনা <b className="text-[#58CC02] tnum">{list.filter((x) => known(x.f)).length}</b>
      </div>
      <div className="grid grid-cols-3 gap-2 stagger">
        {list.map((x, i) => (
          <button key={x.f} onClick={() => setOpen(i)} className="press bg-white rounded-[14px] border border-[#e4f0ea] card-elev p-1.5 relative">
            <div className="rounded-[10px] bg-[#FAFAFA] flex items-center justify-center overflow-hidden" style={{ height: 78 }}>
              <img src={figSrc(x.f)} alt="figura del listato ministeriale" className="max-w-full max-h-full object-contain" />
            </div>
            <div className="mt-1 text-[9.5px] text-[#B8B8B8] tnum text-center">{x.qs.length} dom.</div>
            {known(x.f) !== undefined && (
              <span className={`absolute top-1 right-1 w-4 h-4 rounded-full grid place-items-center ${known(x.f) ? "bg-[#58CC02]" : "bg-[#FF4B4B]"}`}>
                <svg width="8" height="8" viewBox="0 0 24 24" fill="none">{known(x.f) ? <path d="M4 12.5l5 5L20 6.5" stroke="#fff" strokeWidth="4" strokeLinecap="round" /> : <path d="M6 6l12 12M18 6L6 18" stroke="#fff" strokeWidth="4" strokeLinecap="round" />}</svg>
              </span>
            )}
          </button>
        ))}
      </div>
      {item && (
        <Modal onClose={() => setOpen(null)}>
          <div className="flex items-center justify-between mb-2">
            <div className="text-[12px] text-[#B8B8B8] tnum">{open! + 1} / {list.length}</div>
            <Btn kind="sec" className="!min-h-[34px] !px-2.5 !text-[12px]" onClick={() => setOpen(null)}>✕</Btn>
          </div>
          <div className="rounded-[16px] bg-[#FAFAFA] border border-[#F7F7F7] grid place-items-center" style={{ height: 190 }}>
            <img src={figSrc(item.f)} alt="figura del listato ministeriale" className="max-w-full max-h-full object-contain p-2" />
          </div>
          <div className="mt-2 text-[10.5px] text-[#B8B8B8]">Figura ufficiale del listato · সরকারি ছবি</div>
          <div className="mt-2 text-[12px] font-bold text-[#58CC02]">Affermazioni collegate · এই ছবির প্রশ্নগুলো</div>
          <div className="mt-1 space-y-1.5 max-h-[38vh] overflow-y-auto pr-1">
            {item.qs.map((q) => (
              <div key={q.id} className="rounded-[10px] border border-[#F7F7F7] px-2 py-1.5">
                <div className="text-[12px] leading-[1.4] text-[#3C3C3C]">{q.q}</div>
                <div className="mt-0.5 text-[10px] text-[#B8B8B8] tnum">#{q.id} · {q.a ? "VERO" : "FALSO"} · {topicName(q.t).it}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            <Btn kind="red" onClick={() => { mark(item.f, false); setOpen(null); }}>✗ জানি না</Btn>
            <Btn onClick={() => { mark(item.f, true); setOpen(null); }}>✓ জানি</Btn>
          </div>
        </Modal>
      )}
      <Note>
        Le {figs.length} figure sono estratte dal PDF ufficiale del Ministero (non disegnate dall'app). · ছবিগুলো সরকারি PDF থেকেই নেওয়া, নিজে আঁকা নয়।
      </Note>
    </div>
  );
}

function TopicSigns({ go }: { go: Go }) {
  return (
    <div className="space-y-2.5">
      {TOPICS.map((t) => (
        <Card key={t.id} className="!p-3">
          <div className="flex items-start gap-2">
            <span className="w-[26px] h-[26px] rounded-[8px] bg-[#eef4ff] text-[#58CC02] grid place-items-center text-[11.5px] font-bold tnum shrink-0">{t.id}</span>
            <div className="flex-1 min-w-0">
              <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13.5px] font-bold text-[#3C3C3C] leading-tight">{t.it}</div>
              <div className="text-[12px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif] leading-snug">{TOPIC_BN[t.id]?.line}</div>
            </div>
          </div>
          <div className="mt-2">
            <Btn kind="sec" className="!min-h-[38px] !text-[12.5px]" onClick={() => go("gov", { topic: t.id, n: 15 })}>এই টপিকের ১৫টি সরকারি প্রশ্ন</Btn>
          </div>
        </Card>
      ))}
    </div>
  );
}

function Parole() {
  const s = useStore();
  const words = Object.entries(WORDS);
  const [q, setQ] = useState("");
  const list = words.filter(([it, bn]) => !q.trim() || it.includes(q.toLowerCase()) || bn.includes(q));
  return (
    <div className="space-y-2.5">
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="শব্দ খোঁজো… es. precedenza"
        className="w-full min-h-[44px] rounded-[13px] bg-white border border-[#E5E5E5] px-3 text-[14px] text-[#3C3C3C] outline-none focus:border-[#58CC02]" />
      <div className="text-[12px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">{list.length} শব্দ · চেনা <b className="text-[#58CC02] tnum">{words.filter(([it]) => s.vocab["w:" + it]).length}</b></div>
      <div className="space-y-1">
        {list.map(([it, bn]) => (
          <div key={it} className="flex items-center gap-2 rounded-[12px] border border-[#F7F7F7] bg-white px-2.5 py-2">
            <div className="min-w-0 flex-1">
              <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13.5px] font-semibold text-[#3C3C3C] leading-tight">{it}</div>
              <div className="text-[12px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif] leading-snug">{bn}</div>
            </div>
            <button onClick={() => update((st) => { st.vocab["w:" + it] = !st.vocab["w:" + it]; })}
              className={`press shrink-0 w-9 h-9 rounded-full border grid place-items-center ${s.vocab["w:" + it] ? "bg-[#58CC02] border-[#58CC02]" : "bg-white border-[#E5E5E5]"}`}
              aria-label={s.vocab["w:" + it] ? "so" : "da imparare"}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5 5L20 6.5" stroke={s.vocab["w:" + it] ? "#fff" : "#c3d9d1"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

