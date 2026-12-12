import { useRef, useState } from "react";
import { EXAM, SOURCES } from "../data/core";
import { exportJson, importJson, resetAll, useStore } from "../lib/store";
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
      <Card>
        <Bi big it="Altro" bn="আরও" />
        <div className="grid grid-cols-1 gap-2 mt-2">
          <Btn onClick={() => go("car")}>🚗 Il veicolo (3D) · গাড়ি</Btn>
          <Btn onClick={() => go("sim")}>🎬 Simulazione (3D) · সিমুলেশন</Btn>
          <Btn onClick={() => go("mind")}>🧠 Mappa mentale · মাইন্ড ম্যাপ</Btn>
        </div>
      </Card>
      <Card>
        <Bi it="Impostazioni suoni" bn="সাউন্ড সেটিংস" />
        <label className="flex items-center gap-3 min-h-[44px] mt-2"><input type="checkbox" className="w-6 h-6 accent-[#0e7a4e]" checked={s.sfx} onChange={(e) => { setSfx(e.target.checked); if (e.target.checked) sfx("sfx_notify"); }} /> Suoni attivi · সাউন্ড চালু</label>
        <label className="block text-sm">Volume · ভলিউম <input type="range" min={0} max={1} step={0.05} value={s.sfxVol} onChange={(e) => setSfx(s.sfx, parseFloat(e.target.value))} onPointerUp={() => sfx("sfx_tap")} className="w-full h-10" /></label>
        <div className="flex flex-wrap gap-1.5 mt-2">{SFX_NAMES.map((n) => <button key={n} onClick={() => sfx(n)} className="text-xs bg-emerald-50 rounded-lg px-2 min-h-[44px]">{n.replace("sfx_", "")}</button>)}</div>
        <div className="text-xs text-slate-500 mt-1">Generati con Web Audio, nessun file mp3. · Web Audio দিয়ে তৈরি, mp3 নেই।</div>
      </Card>
      <Card>
        <Bi it="Dati e progressi" bn="ডেটা ও অগ্রগতি (সব localStorage-এ: patenteB_v1)" />
        <div className="grid grid-cols-2 gap-2 mt-2"><Btn onClick={doExport}>⬇ Esporta JSON</Btn><Btn kind="sec" onClick={() => fileRef.current?.click()}>⬆ Importa JSON</Btn></div>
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
