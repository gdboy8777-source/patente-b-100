import { useRef, useState } from "react";
import { EXAM, SOURCES } from "../data/core";
import { exportJson, importJson, resetAll, setUI, useStore } from "../lib/store";
import { SFX_NAMES, setSfx, sfx } from "../lib/sfx";
import { Bi, Btn, Card, Note } from "../lib/ui";
import type { Go } from "../lib/nav";

export default function Altro({ go }: { go: Go }) {
  const s = useStore(); const fileRef = useRef<HTMLInputElement>(null); const [msg, setMsg] = useState("");
  const doExport = () => {
    const b = new Blob([exportJson()], { type: "application/json" }); const a = document.createElement("a");
    a.href = URL.createObjectURL(b); a.download = "patenteB_v1-backup.json"; a.click(); setMsg("Esportato · এক্সপোর্ট হয়েছে ✓");
  };
  const doImport = (f: File) => { const r = new FileReader(); r.onload = () => { try { importJson(String(r.result)); setMsg("Importato · ইমপোর্ট হয়েছে ✓"); sfx("sfx_notify"); } catch { setMsg("File non valido · ফাইল ঠিক নয় ✗"); } }; r.readAsText(f); };
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-2.5">
        {[
          { v: "car" as const, i: "🚗", it: "Il veicolo", bn: "১০০ যন্ত্রাংশ · ৩D", bg: "from-[#0e5f6b] to-[#0b3d52]" },
          { v: "sim" as const, i: "🎬", it: "Simulazione", bn: "২০টি পরিস্থিতি · ৩D", bg: "from-[#1f5f3f] to-[#0b3a28]" },
          { v: "mind" as const, i: "🧠", it: "Mappa mentale", bn: "২৫ টপিকের ম্যাপ", bg: "from-[#3a3f7a] to-[#232450]" },
        ].map((x) => (
          <button key={x.v} onClick={() => go(x.v)}
            className={`press relative overflow-hidden rounded-[20px] grain bg-gradient-to-br ${x.bg} p-4 text-left text-white card-elev`}>
            <div className="relative flex items-center gap-3">
              <span className="w-11 h-11 rounded-[14px] bg-white/12 border border-white/15 grid place-items-center text-[20px] shrink-0">{x.i}</span>
              <span className="flex-1 min-w-0">
                <span className="block font-[Outfit,ui-sans-serif] text-[16px] font-bold leading-tight">{x.it}</span>
                <span className="block text-[12px] text-white/70 font-[Hind_Siliguri,ui-sans-serif] leading-tight">{x.bn}</span>
              </span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="shrink-0 opacity-70"><path d="M9 6l6 6-6 6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
          </button>
        ))}
      </div>
      <Card>
        <Bi it="Schermo" bn="স্ক্রিন সেটিংস" />
        {[
          { k: "dark" as const, it: "Tema scuro", bn: "ডার্ক থিম (রাতে চোখের আরাম)", v: s.ui.dark },
          { k: "easy" as const, it: "Testo facilitato (DSA)", bn: "সহজ পড়া: বড় ফাঁক, কম ঘন লেখা", v: s.ui.easy },
          { k: "fix" as const, it: "Correggi subito", bn: "প্রতিটা উত্তরের সঙ্গে সঙ্গে ব্যাখ্যা দেখাও", v: s.ui.fix },
        ].map((x) => (
          <button key={x.k} onClick={() => setUI({ [x.k]: !x.v })}
            className={`press mt-2 w-full flex items-center gap-3 min-h-[52px] rounded-[14px] border px-3 ${x.v ? "bg-[#eaf7f1] border-[#bfe9d5]" : "bg-[#f6f9f8] border-[#e8f2ee]"}`}>
            <span className="flex-1 text-left">
              <span className="block font-[Outfit,ui-sans-serif] text-[13.5px] font-semibold text-[#0b1a24]">{x.it}</span>
              <span className="block text-[12px] text-[#6b7f8d] font-[Hind_Siliguri,ui-sans-serif] leading-tight">{x.bn}</span>
            </span>
            <span className={`relative w-[46px] h-[27px] rounded-full transition-colors ${x.v ? "bg-[#12a37c]" : "bg-[#cfded8]"}`}>
              <span className={`absolute top-[3px] w-[21px] h-[21px] rounded-full bg-white shadow transition-all ${x.v ? "left-[22px]" : "left-[3px]"}`} />
            </span>
          </button>
        ))}
        <div className="grid grid-cols-2 gap-2 mt-2">
          <Btn kind="sec" onClick={() => go("stat")}>📊 Statistiche</Btn>
          <Btn kind="sec" onClick={() => go("promemoria")}>⏰ রিমাইন্ডার</Btn>
        </div>
      </Card>
      <Card>
        <Bi it="Impostazioni suoni" bn="সাউন্ড সেটিংস" />
        <button onClick={() => { const v = !s.sfx; setSfx(v); if (v) sfx("sfx_notify"); }} className={`press mt-2 w-full flex items-center gap-3 min-h-[52px] rounded-[14px] border px-3 ${s.sfx ? "bg-[#eaf7f1] border-[#bfe9d5]" : "bg-[#f6f9f8] border-[#e8f2ee]"}`}>
          <span className="flex-1 text-left">
            <span className="block font-[Outfit,ui-sans-serif] text-[13.5px] font-semibold text-[#0b1a24]">Suoni attivi</span>
            <span className="block text-[12px] text-[#6b7f8d] font-[Hind_Siliguri,ui-sans-serif] leading-tight">সাউন্ড চালু</span>
          </span>
          <span className={`relative w-[46px] h-[27px] rounded-full transition-colors ${s.sfx ? "bg-[#12a37c]" : "bg-[#cfded8]"}`}>
            <span className={`absolute top-[3px] w-[21px] h-[21px] rounded-full bg-white shadow transition-all ${s.sfx ? "left-[22px]" : "left-[3px]"}`} />
          </span>
        </button>
        <label className="block text-[12px] font-semibold text-[#6b7f8d] mt-2">Volume · ভলিউম
          <input type="range" min={0} max={1} step={0.05} value={s.sfxVol} onChange={(e) => setSfx(s.sfx, parseFloat(e.target.value))} onPointerUp={() => sfx("sfx_tap")} className="w-full h-9 accent-[#12a37c]" />
        </label>
        <div className="flex flex-wrap gap-1.5 mt-1.5">{SFX_NAMES.map((n) => <button key={n} onClick={() => sfx(n)} className="press text-[11.5px] font-semibold text-[#0b6b52] bg-[#eef6f2] border border-[#dcebe7] rounded-full px-2.5 min-h-[34px]">{n.replace("sfx_", "")}</button>)}</div>
        <div className="text-xs text-slate-500 mt-1">Generati con Web Audio, nessun file mp3. · Web Audio দিয়ে তৈরি, mp3 নেই।</div>
      </Card>
      <Card>
        <Bi it="Dati e progressi" bn="ডেটা ও অগ্রগতি (সব localStorage-এ: patenteB_v1)" />
        <div className="grid grid-cols-2 gap-2 mt-2"><Btn kind="sec" onClick={doExport}>⬇ Esporta</Btn><Btn kind="sec" onClick={() => fileRef.current?.click()}>⬆ Importa</Btn></div>
        <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={(e) => e.target.files?.[0] && doImport(e.target.files[0])} />
        <Btn kind="red" className="mt-2" onClick={() => { if (confirm("Cancellare tutto? · সব মুছবে?")) { resetAll(); setMsg("Azzerato · রিসেট"); } }}>🗑 Azzera tutto · সব মুছো</Btn>
        {msg && <div className="text-sm mt-2 font-semibold">{msg}</div>}
      </Card>
      <Card>
        <Bi it="L'esame in breve" bn="পরীক্ষা এক নজরে" />
        <ul className="text-sm mt-2 space-y-1">{EXAM.map((e) => <li key={e.it}>• {e.it}<span className="text-slate-600"> — {e.bn}</span></li>)}</ul>
      </Card>
      <Card>
        <Bi it="Fonti ufficiali" bn="সরকারি সূত্র" />
        <ul className="text-sm mt-2 space-y-2">{SOURCES.map((f) => <li key={f.url} className="break-words"><a className="text-[#0b57a4] underline" href={f.url} target="_blank" rel="noreferrer">{f.name}</a><div className="text-slate-600 text-xs">{f.use}</div></li>)}</ul>
      </Card>
      <Note>
        Cosa è onesto sapere · সৎ তথ্য: (1) le domande quiz sono scritte per questa app, non sono l'elenco ministeriale; (2) alcuni segnali (semafori, strisce, agente) non hanno immagine libera e sono segnati ⚠; (3) il modello 3D dell'auto raggruppa più parti nello stesso oggetto; (4) verifica sempre le norme su normattiva.it. ·
        (১) প্রশ্নগুলো এই অ্যাপের জন্য লেখা, সরকারি তালিকা নয়; (২) কিছু সাইনের ছবি নেই (⚠); (৩) 3D গাড়িতে কয়েকটি অংশ একই বস্তুতে; (৪) নিয়ম সবসময় normattiva.it-এ মিলিয়ে নাও।
      </Note>
    </div>
  );
}
