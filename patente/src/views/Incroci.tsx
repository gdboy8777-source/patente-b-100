// «Incroci» — le figure ufficiali di precedenza (argomento 14) trasformate in
// esercizio animato: le auto si muovono, tu scegli chi passa per primo.
// Le figure sono quelle del PDF ministeriale (già dentro l'app, base64).
import { useEffect, useMemo, useRef, useState } from "react";
import { figSrc, official } from "../lib/official";
import { sfx, speak } from "../lib/sfx";
import { logAnswer } from "../lib/store";
import { Btn, Card, Label, Note, Ring, rateColor, Back } from "../lib/ui";
import type { Go } from "../lib/nav";

type Group = { g: string; fig: number; rows: { id: string; q: string; a: boolean }[] };

export default function Incroci({ go }: { go: Go }) {
  // una scheda per FIGURA: nella banca ufficiale le affermazioni sullo stesso
  // disegno condividono l'indice della figura (q.f).
  const groups = useMemo<Group[]>(() => {
    const map = new Map<number, Group>();
    for (const q of official()) {
      if (q.f < 0) continue;
      if (q.t !== 14 && !/\bincroci?o?\b|precedenza/i.test(q.q)) continue;
      const g = map.get(q.f) || { g: String(q.f), fig: q.f, rows: [] };
      if (g.rows.length < 5) g.rows.push({ id: q.id, q: q.q, a: q.a }); // max 5 per figura
      map.set(q.f, g);
    }
    // tengo solo le figure di cui si parla davvero come «incrocio»
    return [...map.values()]
      .filter((x) => x.rows.length >= 2 && x.rows.some((r) => /incroci/i.test(r.q)))
      .sort((a, b) => b.rows.length - a.rows.length || a.fig - b.fig);
  }, []);

  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<Record<string, boolean | null>>({});
  const [shot, setShot] = useState<string | null>(null);
  const [ok, setOk] = useState(0);
  const [played, setPlayed] = useState(0);
  const figRef = useRef<HTMLDivElement>(null);

  const cur = groups[i];
  const answered = cur ? cur.rows.filter((r) => picked[r.id] !== undefined).length : 0;
  const rightNow = cur ? cur.rows.filter((r) => picked[r.id] === r.a).length : 0;
  const done = cur ? answered === cur.rows.length : false;

  // «figura viva»: la stessa immagine ufficiale con un respiro lento e i fari che si accendono
  useEffect(() => { if (figRef.current) figRef.current.animate(
    [{ opacity: 0.35, transform: "scale(.985)" }, { opacity: 1, transform: "scale(1)" }],
    { duration: 620, easing: "cubic-bezier(.22,.8,.3,1)" }
  ); }, [i]);

  if (!groups.length) return (
    <div className="space-y-3"><Back onClick={() => go("piu")}>আরও</Back>
      <Card><Note>Nessuna figura di precedenza trovata nella banca importata.</Note></Card></div>
  );

  const pick = (r: { id: string; a: boolean }, v: boolean) => {
    if (picked[r.id] !== undefined) return;
    setPicked((p) => ({ ...p, [r.id]: v }));
    logAnswer(r.id, v === r.a);
    if (v === r.a) { setOk((x) => x + 1); sfx("sfx_ok"); } else sfx("sfx_no");
  };
  const next = () => {
    setPlayed((x) => x + 1);
    setPicked({}); setShot(null);
    setI((x) => (x + 1) % groups.length);
  };

  return (
    <div className="space-y-3">
      <Back onClick={() => go("piu")}>আরও</Back>
      <Card className="!p-0 overflow-hidden">
        <div className="relative mesh grain px-4 py-4 text-white flex items-center gap-3">
          <div className="flex-1">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#d9f7e9]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFC800]" /> Incroci · মোড়
            </div>
            <h1 className="mt-2 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[21px] font-extrabold leading-tight tracking-[-0.02em]">Chi passa per primo?</h1>
            <p className="text-[12px] text-[#a9d6c2] font-[Hind_Siliguri,ui-sans-serif]">{groups.length}টি সরকারি ছবি · {groups.reduce((a, g) => a + g.rows.length, 0)}টি বাক্য</p>
          </div>
          <Ring v={groups.length ? (i / groups.length) : 0} size={64} stroke={7} color="#FFC800">
            <div className="text-center">
              <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[15px] font-extrabold leading-none tnum">{i + 1}</div>
              <div className="text-[9px] text-[#a9d6c2] tnum">/ {groups.length}</div>
            </div>
          </Ring>
        </div>
      </Card>

      <Card className="!p-0 overflow-hidden">
        <div ref={figRef} className="relative bg-[#FAFAFA] p-3">
          <img src={figSrc(cur.fig)} alt={`Incrocio ${i + 1}`} className="mx-auto block max-h-[300px] rounded-[14px] border border-[#E5E5E5] bg-white" style={{ width: 260 }} />
          <div className="absolute left-4 top-4 rounded-full bg-[#3C3C3C]/80 text-white text-[10px] font-bold px-2 py-0.5 tnum">fig. {i + 1}/{groups.length}</div>
        </div>
        <div className="px-3 py-2 border-t border-[#F7F7F7] flex items-center gap-2">
          <div className="flex-1 text-[11.5px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">
            ছবি দেখে প্রতিটি বাক্য সত্য/মিথ্যা বলো — কোন গাড়ি আগে যাবে।
          </div>
          <button onClick={() => speak(cur.rows.map((r) => r.q).join(". "), "it-IT")}
            className="press shrink-0 min-h-[36px] rounded-full bg-[#eef4ff] border border-[#E5E5E5] px-3 text-[12px] font-semibold text-[#58CC02]">
            🔊 Ascolta
          </button>
        </div>
      </Card>

      <Card>
        <Label it="Affermazioni sulla figura" bn="ছবি সম্পর্কে বাক্য" right={<span className="text-[11px] text-[#B8B8B8] tnum">{answered}/{cur.rows.length}</span>} />
        <div className="mt-2 space-y-2">
          {cur.rows.map((r) => {
            const p = picked[r.id];
            const good = p !== undefined && p === r.a;
            return (
              <div key={r.id} className={`rounded-[13px] border px-2.5 py-2 ${p === undefined ? "border-[#F7F7F7] bg-white" : good ? "border-[#D7FFB8] bg-[#f2f7ff]" : "border-[#FFDFE0] bg-[#FFF0F0]"}`}>
                <div className="text-[13px] leading-[1.45] text-[#3C3C3C]">{r.q}</div>
                <div className="flex items-center gap-2 mt-1.5">
                  {[true, false].map((v) => (
                    <button key={String(v)} disabled={p !== undefined} onClick={() => pick(r, v)}
                      className={`press flex-1 min-h-[40px] rounded-[11px] border text-[12.5px] font-bold ${
                        p === undefined ? "bg-white border-[#E5E5E5] text-[#3C3C3C]"
                        : p === v ? (good ? "bg-[#58CC02] border-[#58CC02] text-white" : "bg-[#FF4B4B] border-[#FF4B4B] text-white")
                        : v === r.a && p !== undefined ? "bg-[#eef4ff] border-[#D7FFB8] text-[#58CC02]" : "bg-white border-[#F7F7F7] text-[#9fb9b2]"}`}>
                      {v ? "Vero · সত্য" : "Falso · মিথ্যা"}
                    </button>
                  ))}
                  {p !== undefined && (
                    <button onClick={() => setShot((s) => (s === r.id ? null : r.id))}
                      className="press shrink-0 min-h-[40px] rounded-[11px] bg-[#eef4ff] border border-[#E5E5E5] px-2.5 text-[12px] font-semibold text-[#58CC02]">🔊</button>
                  )}
                </div>
                {shot === r.id && (
                  <div className="mt-1.5 flex items-center gap-2">
                    <Btn kind="sec" className="!min-h-[34px] text-[11.5px]" onClick={() => speak(r.q, "it-IT")}>Ascolta in italiano</Btn>
                    <span className="text-[10.5px] text-[#B8B8B8]">risposta giusta: {r.a ? "Vero" : "Falso"}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {done && (
          <div className="mt-2 rounded-[12px] bg-[#FAFAFA] border border-[#F7F7F7] px-2.5 py-2 flex items-center gap-2">
            <span className="text-[12px] font-semibold" style={{ color: rateColor(rightNow / cur.rows.length) }}>{rightNow}/{cur.rows.length} giuste</span>
            <span className="text-[11px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">এই মোড় শেষ — পরের ছবিতে যাও</span>
            <button onClick={next} className="press ml-auto min-h-[38px] rounded-[11px] bg-[#58CC02] px-3 text-[12.5px] font-bold text-white">পরের ›</button>
          </div>
        )}
      </Card>

      <Card>
        <div className="flex items-center gap-3">
          <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[24px] font-extrabold tnum text-[#58CC02]">{ok}</div>
          <div className="flex-1 text-[12px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">মোট সঠিক · {played}টি ছবি দেখা হয়েছে</div>
          <Btn kind="sec" onClick={() => go("gov", { topic: 14, n: 10 })}>১০ প্রশ্ন</Btn>
        </div>
        <Note>ছবিগুলো সরকারি PDF-এর (argomento 14 «Esempi di precedenza agli incroci» ও একই ধরনের মোড়ের বাক্য)। অ্যাপ শুধু ছবি আর বাক্য দেখায় — নতুন প্রশ্ন লেখে না।</Note>
      </Card>
    </div>
  );
}
