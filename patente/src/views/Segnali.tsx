import { useMemo, useState } from "react";
import signsData from "../data/signs.json";
import { nav } from "../lib/nav";
import { leitnerAnswer, update, useStore } from "../lib/store";
import { sfx } from "../lib/sfx";
import { Bi, Btn, Card, Modal, Note, Speak } from "../lib/ui";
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
      <Card>
        <Bi big it={`Segnali stradali · ${SIGNS.length}`} bn={`রাস্তার সাইন · মোট ${SIGNS.length}টি (আসল ছবি ${real}টি)`} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cerca (italiano / বাংলা / figura)…" className="mt-2 w-full border rounded-xl px-3 min-h-[44px]" />
        <div className="flex gap-2 mt-2 flex-wrap">
          <label className="flex items-center gap-2 min-h-[44px] text-sm"><input type="checkbox" className="w-5 h-5" checked={unk} onChange={(e) => setUnk(e.target.checked)} /> Non riconosciuti · না-চেনা</label>
          <label className="flex items-center gap-2 min-h-[44px] text-sm"><input type="checkbox" className="w-5 h-5" checked={due} onChange={(e) => setDue(e.target.checked)} /> Da ripassare · আজকের</label>
          <Btn disabled={!list.length} onClick={() => { setFc(0); setFlip(false); sfx("sfx_sign_appear"); }}>▶ Flashcard</Btn>
        </div>
      </Card>
      <div className="cattabs flex gap-2 overflow-x-auto pb-1 -mx-1 px-1" style={{ scrollbarWidth: "thin" }}>
        {SIGN_CATS.map((c) => (
          <button key={c.k} onClick={() => setCat(c.k)} className={`shrink-0 min-h-[44px] px-3 rounded-full text-sm font-semibold border ${cat === c.k ? "bg-[#0e7a4e] text-white border-[#0e7a4e]" : "bg-white text-slate-700"}`}>{c.icon} {c.it}<span className="block text-[10px] font-normal leading-none">{c.bn}{c.k !== "all" ? ` · ${famImg(c.k)}` : ""}</span></button>
        ))}
      </div>
      <div className="text-sm text-slate-600">{list.length} segnali · {list.length}টি সাইন · {list.filter((s) => !s.ph).length} con immagine · {list.filter((s) => s.ph).length} senza · {list.filter((s) => s.figura).length} con figura</div>
      <div className="grid grid-cols-2 gap-2">
        {list.map((s, i) => (
          <button key={s.id} onClick={() => { setFc(i); setFlip(true); }} className="text-left bg-white rounded-2xl border border-emerald-900/10 p-2 shadow-sm min-h-[44px]">
            <Img s={s} cls="w-full h-24 mb-1" />
            <div className="text-[13px] font-semibold leading-tight break-words">{s.it}</div>
            {s.figura && <div className="text-[11px] text-slate-500">figura {normFig(s.figura)}</div>}
            <div className="text-[12px] text-slate-600 leading-tight">{s.bn}</div>
            <div className="text-[11px] mt-0.5">{st.signs[s.id] === true ? "✅" : st.signs[s.id] === false ? "❌" : ""}</div>
          </button>
        ))}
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
