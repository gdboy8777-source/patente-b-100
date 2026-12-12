import { useMemo, useState } from "react";
import signsData from "../data/signs.json";
import { nav } from "../lib/nav";
import { leitnerAnswer, update, useStore } from "../lib/store";
import { sfx } from "../lib/sfx";
import { Bi, Btn, Card, Chip, Modal, Note, Speak } from "../lib/ui";
import type { Go } from "../lib/nav";

type Sign = { id: string; cat: string; it: string; bn: string; figura: string; img: string; tip: string; lic: string; file: string; artist: string; ph?: boolean };
const SIGNS = signsData as Sign[];
export const SIGN_CATS = [
  { k: "all", it: "Tutti", bn: "সব", icon: "★" },
  { k: "pericolo", it: "Segnali di pericolo", bn: "বিপদ সংকেত", icon: "⚠" },
  { k: "divieto", it: "Segnali di divieto", bn: "নিষেধ সংকেত", icon: "⛔" },
  { k: "obbligo", it: "Segnali di obbligo", bn: "বাধ্যতামূলক", icon: "🔵" },
  { k: "precedenza", it: "Precedenza", bn: "আগে যাওয়া", icon: "🔻" },
  { k: "indicazione", it: "Indicazione", bn: "তথ্য সাইন", icon: "ℹ" },
  { k: "pannelli", it: "Pannelli integrativi", bn: "সহায়ক প্যানেল", icon: "▭" },
  { k: "orizzontale", it: "Segnaletica orizzontale", bn: "রাস্তার দাগ", icon: "═" },
  { k: "semafori", it: "Semafori e agenti", bn: "বাতি ও পুলিশ", icon: "🚦" },
  { k: "cantieri", it: "Cantieri e temporanei", bn: "কাজের এলাকা", icon: "🚧" },
  { k: "delineatori", it: "Delineatori", bn: "দিকনির্দেশক স্তম্ভ", icon: "◀" },
];

const famImg = (k: string) => {
  const all = SIGNS.filter((s) => s.cat === k), ok = all.filter((s) => !s.ph).length;
  return `${ok}/${all.length} img`;
};

const normFig = (f: string) => (/^II\s/.test(f) ? f : "II " + f.replace(/^mod\.\s*/, "mod. ")).trim();

const Img = ({ s, cls }: { s: Sign; cls: string }) =>
  s.img ? <img src={s.img} alt={s.it} loading="lazy" className={cls + " object-contain"} /> :
    <div className={cls + " flex flex-col items-center justify-center bg-amber-50 border-2 border-dashed border-amber-400 rounded-xl text-amber-800 text-center p-2"}><div className="text-3xl">⚠</div><div className="text-[11px]">immagine mancante · ছবি নেই</div></div>;

export default function Segnali({ go }: { go: Go }) {
  const st = useStore();
  const [cat, setCat] = useState("all"); const [q, setQ] = useState("");
  const [unk, setUnk] = useState(false); const [due, setDue] = useState(!!nav.params.due);
  const [fc, setFc] = useState<number | null>(null); const [flip, setFlip] = useState(false);
  const list = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    const dueSet = new Set(Object.entries(st.leitner).filter(([k, v]) => k.startsWith("sign:") && v.due <= today).map(([k]) => k.slice(5)));
    const ql = q.trim().toLowerCase();
    return SIGNS.filter((s) => (cat === "all" || s.cat === cat) && (!unk || !st.signs[s.id]) && (!due || dueSet.has(s.id)) &&
      (!ql || s.it.toLowerCase().includes(ql) || s.bn.includes(q.trim()) || s.figura.toLowerCase().includes(ql)));
  }, [cat, q, unk, due, st.signs, st.leitner]);
  const cur = fc !== null ? list[fc] : null;
  const answer = (ok: boolean) => {
    if (!cur) return; sfx(ok ? "sfx_correct" : "sfx_wrong");
    update((s) => { s.signs[cur.id] = ok; leitnerAnswer(s, "sign:" + cur.id, ok); });
    setFlip(false); if (fc! < list.length - 1) setFc(fc! + 1); else setFc(null);
  };
  const real = SIGNS.filter((s) => !s.ph).length, ph = SIGNS.length - real;
  const credits = SIGNS.filter((s) => s.lic && s.lic !== "Public domain");
  return (
    <div className="space-y-3">
      <Card className="!p-0 overflow-hidden">
        <div className="relative mesh grain px-4 pt-4 pb-3.5 text-white">
          <div className="relative flex items-start gap-3">
            <div className="flex-1 min-w-0">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#d9f7e9]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#b7e64a]" /> {real} immagini reali
              </div>
              <h1 className="mt-2 font-[Outfit,ui-sans-serif] text-[21px] font-extrabold leading-tight tracking-[-0.02em]">Segnali stradali</h1>
              <p className="text-[12px] text-[#a9d6c2] font-[Hind_Siliguri,ui-sans-serif]">মোট {SIGNS.length}টি · আসল ছবি {real}টি · DPR 495/1992</p>
            </div>
            <div className="text-right shrink-0">
              <div className="font-[Outfit,ui-sans-serif] text-[19px] font-extrabold leading-none tnum">{Math.round((Object.values(st.signs).filter(Boolean).length / Math.max(1, real)) * 100)}%</div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#a9d6c2]">saputi</div>
              <div className="text-[10px] text-[#8fc4ad] font-[Hind_Siliguri,ui-sans-serif]">চেনা</div>
            </div>
          </div>
          <div className="relative mt-3 flex items-center gap-2">
            <div className="relative flex-1">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="absolute left-3 top-1/2 -translate-y-1/2">
                <circle cx="11" cy="11" r="7" stroke="#8fc4ad" strokeWidth="2.2" /><path d="M16.5 16.5L21 21" stroke="#8fc4ad" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cerca · খোঁজো…"
                className="w-full min-h-[44px] rounded-[13px] bg-white/95 pl-9 pr-3 text-[14px] text-[#0b1a24] placeholder:text-[#8ba3ad] border border-white/40 outline-none focus:bg-white" />
            </div>
            <Btn kind="lime" className="shrink-0" disabled={!list.length} onClick={() => { setFc(0); setFlip(false); sfx("sfx_sign_appear"); }}>Flashcard</Btn>
          </div>
        </div>
        <div className="flex items-center gap-2 px-4 py-2.5 bg-white">
          {[
            { on: unk, set: () => setUnk(!unk), l: "Non riconosciuti", b: "না-চেনা" },
            { on: due, set: () => setDue(!due), l: "Da ripassare", b: "আজকের" },
          ].map((x) => (
            <button key={x.l} onClick={x.set} className={`press flex-1 flex items-center justify-center gap-1.5 px-2 min-h-[40px] rounded-[12px] border text-[11.5px] font-semibold min-w-0 truncate transition-colors ${x.on ? "bg-[#eaf7f1] border-[#bfe9d5] text-[#0b6b52]" : "bg-white border-[#e8f2ee] text-[#6b7f8d]"}`}>
              <span className={`w-4 h-4 rounded-[5px] border-2 grid place-items-center ${x.on ? "bg-[#12a37c] border-[#12a37c]" : "border-[#c3d9d1]"}`}>
                {x.on ? <svg width="9" height="9" viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5 5L20 6.5" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg> : null}
              </span>
              {x.l}<span className="font-normal font-[Hind_Siliguri,ui-sans-serif] opacity-70 hidden xs:inline">· {x.b}</span>
            </button>
          ))}
        </div>
      </Card>

      <div className="cattabs flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        {SIGN_CATS.map((c) => (
          <Chip key={c.k} active={cat === c.k} onClick={() => setCat(c.k)} icon={c.icon} sub={<>{c.bn}{c.k !== "all" ? ` · ${famImg(c.k)}` : ""}</>}>
            {c.it}
          </Chip>
        ))}
      </div>

      <div className="flex items-center gap-2 text-[12px] text-[#6b7f8d]">
        <span className="font-[Outfit,ui-sans-serif] font-bold text-[#0b1a24] tnum">{list.length}</span> segnali
        <span className="text-[#c3d9d1]">·</span> {list.filter((s) => !s.ph).length} con immagine
        <span className="text-[#c3d9d1]">·</span> {list.filter((s) => s.ph).length} senza
      </div>

      <div className="grid grid-cols-2 gap-2.5 stagger">
        {list.map((s, i) => {
          const st2 = st.signs[s.id];
          return (
            <button key={s.id} onClick={() => { setFc(i); setFlip(true); }}
              className="press group relative text-left bg-white rounded-[18px] border border-[#e4f0ea] card-elev card-hover p-2.5 overflow-hidden">
              <div className="relative rounded-[13px] bg-[#f7fbf9] border border-[#eef5f2] flex items-center justify-center overflow-hidden" style={{ height: 88 }}>
                <Img s={s} cls="max-w-full max-h-full p-1.5" />
                {st2 !== undefined && (
                  <span className={`absolute top-1.5 right-1.5 w-5 h-5 rounded-full grid place-items-center ${st2 ? "bg-[#12a37c]" : "bg-[#e0454f]"}`}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                      {st2 ? <path d="M4 12.5l5 5L20 6.5" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
                           : <path d="M6 6l12 12M18 6L6 18" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />}
                    </svg>
                  </span>
                )}
              </div>
              <div className="mt-1.5 font-[Outfit,ui-sans-serif] text-[12.5px] font-semibold leading-[1.25] text-[#0b1a24] break-words line-clamp-2">{s.it}</div>
              <div className="text-[11.5px] text-[#6b7f8d] leading-[1.3] font-[Hind_Siliguri,ui-sans-serif] break-words line-clamp-2">{s.bn}</div>
              {s.figura && <div className="mt-1 inline-block text-[9.5px] font-semibold tracking-[0.02em] text-[#8ba3ad] bg-[#f4f8f6] rounded-full px-1.5 py-[1px] tnum">fig. {normFig(s.figura)}</div>}
            </button>
          );
        })}
      </div>

      {cur && (
        <Modal onClose={() => setFc(null)}>
          <div className="flex justify-between items-center mb-2"><div className="text-sm text-slate-600">{fc! + 1} / {list.length}</div><Btn kind="ghost" onClick={() => setFc(null)}>✕ Chiudi · বন্ধ</Btn></div>
          <div className="bg-white rounded-2xl p-3 text-center"><Img s={cur} cls="w-full h-52" /></div>
          {!flip ? (
            <div className="text-center mt-3 space-y-2"><div className="font-semibold">Che segnale è? · এটা কোন সাইন?</div><Btn onClick={() => { setFlip(true); sfx("sfx_page"); }} className="w-full">Mostra la risposta · উত্তর দেখাও</Btn></div>
          ) : (
            <div className="mt-3 space-y-2">
              <div className="flex items-start gap-2"><div className="flex-1"><Bi big it={cur.it} bn={cur.bn} /></div><Speak text={cur.it} /></div>
              {cur.figura && <div className="text-xs bg-white rounded-lg px-2 py-1 inline-block">DPR 495/1992 · figura {normFig(cur.figura)}</div>}
              {cur.tip && <div className="bg-emerald-50 rounded-xl p-2 text-sm"><b>Consiglio · পরীক্ষার টিপ:</b> {cur.tip}</div>}
              {cur.lic && <div className="text-[11px] text-slate-500">Licenza · লাইসেন্স: {cur.lic}</div>}
              {cur.ph && <Note>Immagine non trovata in fonti libere. Il segnale non è stato disegnato a mano. · আসল ছবি পাওয়া যায়নি, নিজে আঁকা হয়নি।</Note>}
              <div className="grid grid-cols-2 gap-2 pt-1"><Btn kind="red" onClick={() => answer(false)}>✗ Non lo so · জানি না</Btn><Btn onClick={() => answer(true)}>✓ Lo so · জানি</Btn></div>
            </div>
          )}
          <div className="flex justify-between mt-3"><Btn kind="sec" disabled={fc === 0} onClick={() => { setFc(fc! - 1); setFlip(false); }}>‹ Prec.</Btn><Btn kind="sec" disabled={fc === list.length - 1} onClick={() => { setFc(fc! + 1); setFlip(false); }}>Succ. ›</Btn></div>
        </Modal>
      )}
      {ph > 0 && <Note>{ph} segnali (semafori, strisce, agente) non hanno un'immagine libera: restano come ⚠ segnaposto con nome. · {ph}টি এন্ট্রিতে ছবি নেই (⚠ চিহ্ন), নিজে আঁকা হয়নি।</Note>}
      <Card>
        <details id="credits">
          <summary className="font-semibold min-h-[44px] flex items-center cursor-pointer">Crediti immagini · ছবির সূত্র ও লাইসেন্স</summary>
          <p className="text-xs text-slate-600 my-2">Immagini da Wikimedia Commons («Italian traffic signs»). Public domain / CC0 senza obblighi; le CC BY-SA sono elencate sotto con autore e licenza. Figura = DPR 495/1992. · ছবিগুলো উইকিমিডিয়া কমন্স থেকে। Public domain/CC0 ছাড়া বাকিগুলোর লাইসেন্স নিচে।</p>
          <div className="text-xs space-y-1 max-h-72 overflow-y-auto">
            {credits.map((c) => (
              <div key={c.id} className="border-b border-slate-100 pb-1 break-words"><a className="text-[#0b57a4] underline" href={"https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(c.file.replace(/ /g, "_"))} target="_blank" rel="noreferrer">{c.it}</a> — {c.lic}{c.artist ? " — " + c.artist : ""}</div>
            ))}
          </div>
        </details>
      </Card>
      <div className="h-1" onClick={() => go("segnali")} />
    </div>
  );
}
