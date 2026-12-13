import { useRef, useState } from "react";
import { EXAM, SOURCES } from "../data/core";
import { exportJson, importJson, resetAll, setUI, useStore } from "../lib/store";
import { SFX_NAMES, setSfx, sfx } from "../lib/sfx";
import { Card, Group, Label, Note, Row } from "../lib/ui";
import type { Go } from "../lib/nav";
import Glyph from "../components/Glyph";

/** interruttore iOS: 51×31, verde quando attivo */
const Switch = ({ on }: { on: boolean }) => (
  <span className={`relative w-[51px] h-[31px] rounded-full transition-colors shrink-0 ${on ? "bg-[#58CC02]" : "bg-[#E5E5E5]"}`}>
    <span className={`absolute top-[2px] w-[27px] h-[27px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,.25)] transition-all ${on ? "left-[22px]" : "left-[2px]"}`} />
  </span>
);

export default function Altro({ go }: { go: Go }) {
  const s = useStore();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");
  const doExport = () => {
    const b = new Blob([exportJson()], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b); a.download = "patenteB_backup.json"; a.click();
    setMsg("Esportato · এক্সপোর্ট হয়েছে ✓");
  };
  const doImport = (f: File) => {
    const r = new FileReader();
    r.onload = () => {
      try { importJson(String(r.result)); setMsg("Importato · ইমপোর্ট হয়েছে ✓"); sfx("sfx_notify"); }
      catch { setMsg("File non valido · ফাইল ঠিক নয় ✗"); }
    };
    r.readAsText(f);
  };

  return (
    <div className="space-y-5">
      <div>
        <Label it="Esplora" bn="ঘুরে দেখো" />
        <Group>
          <Row icon={<Glyph n="car" color="#58CC02" />} title="Il veicolo" sub="১০০ যন্ত্রাংশ · ৩D" onClick={() => go("car")} />
          <Row icon={<Glyph n="film" color="#58CC02" />} title="Simulazione" sub="২০টি পরিস্থিতি · ৩D" onClick={() => go("sim")} />
          <Row icon={<Glyph n="brain" color="#CE82FF" />} title="Mappa mentale" sub="২৫ টপিকের ম্যাপ" onClick={() => go("mind")} />
        </Group>
      </div>

      <div>
        <Label it="Schermo" bn="স্ক্রিন" />
        <Group>
          <Row icon={<Glyph n="light" color="#FF9600" />} title="Tema scuro" sub="ডার্ক থিম" onClick={() => setUI({ dark: !s.ui.dark })} chevron={false} right={<Switch on={s.ui.dark} />} />
          <Row icon={<Glyph n="book" color="#58CC02" />} title="Testo facilitato" sub="সহজ পড়া (DSA)" onClick={() => setUI({ easy: !s.ui.easy })} chevron={false} right={<Switch on={s.ui.easy} />} />
          <Row icon={<Glyph n="check" color="#58CC02" />} title="Correggi subito" sub="প্রতিটা উত্তরের সঙ্গে ব্যাখ্যা" onClick={() => setUI({ fix: !s.ui.fix })} chevron={false} right={<Switch on={s.ui.fix} />} />
        </Group>
      </div>

      <div>
        <Label it="Studio" bn="পড়াশোনা" />
        <Group>
          <Row icon={<Glyph n="chart" color="#58CC02" />} title="Statistiche" sub="৭ দিন, দুর্বল টপিক, মক" onClick={() => go("stat")} />
          <Row icon={<Glyph n="clock" color="#FF9600" />} title="Promemoria di studio" sub={s.ui.alert ? `প্রতিদিন ${s.ui.alert}` : "বন্ধ"} onClick={() => go("promemoria")} />
        </Group>
      </div>

      <div>
        <Label it="Suoni" bn="সাউন্ড" />
        <Group>
          <Row icon={<Glyph n="headphones" color="#58CC02" />} title="Suoni attivi" sub="সাউন্ড চালু" chevron={false}
            onClick={() => { const v = !s.sfx; setSfx(v); if (v) sfx("sfx_notify"); }} right={<Switch on={s.sfx} />} />
          <div className="px-4 py-3">
            <label className="flex items-center gap-3">
              <span className="text-[13px] text-[#AFAFAF] w-[54px] shrink-0">Volume</span>
              <input type="range" min={0} max={1} step={0.05} value={s.sfxVol}
                onChange={(e) => setSfx(s.sfx, parseFloat(e.target.value))} onPointerUp={() => sfx("sfx_tap")}
                className="flex-1 h-8 accent-[#58CC02]" />
            </label>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {SFX_NAMES.map((n) => (
                <button key={n} onClick={() => sfx(n)}
                  className="press text-[12px] font-medium text-[#58CC02] bg-[#F7F7F7] rounded-full px-2.5 min-h-[30px]">{n.replace("sfx_", "")}</button>
              ))}
            </div>
            <div className="mt-2 text-[11.5px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">Web Audio দিয়ে তৈরি — কোনো mp3 নেই।</div>
          </div>
        </Group>
      </div>

      <div>
        <Label it="Dati e progressi" bn="ডেটা ও অগ্রগতি" />
        <Group>
          <Row icon={<Glyph n="list" color="#58CC02" />} title="Esporta" sub="ব্যাকআপ ফাইল নামাও" onClick={doExport} />
          <Row icon={<Glyph n="list" color="#58CC02" />} title="Importa" sub="ব্যাকআপ ফিরিয়ে আনো" onClick={() => fileRef.current?.click()} />
          <Row title="Azzera tutto" sub="সব মুছো — ফেরানো যাবে না" chevron={false} danger
            onClick={() => { if (confirm("Cancellare tutto? · সব মুছবে?")) { resetAll(); setMsg("Azzerato · রিসেট"); } }} />
        </Group>
        <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={(e) => e.target.files?.[0] && doImport(e.target.files[0])} />
        {msg && <div className="mt-2 px-1 text-[13px] font-medium text-[#58CC02]">{msg}</div>}
      </div>

      <div>
        <Label it="L'esame in breve" bn="পরীক্ষা এক নজরে" />
        <Card>
          <ul className="space-y-2">
            {EXAM.map((e) => (
              <li key={e.it} className="text-[13.5px] leading-[1.45] text-[#3C3C3C]">
                {e.it}
                <span className="block text-[12.5px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">{e.bn}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div>
        <Label it="Fonti ufficiali" bn="সরকারি সূত্র" />
        <Card>
          <ul className="space-y-2.5">
            {SOURCES.map((f) => (
              <li key={f.url} className="break-words">
                <a className="text-[14px] text-[#58CC02]" href={f.url} target="_blank" rel="noreferrer">{f.name}</a>
                <div className="text-[12px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">{f.use}</div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Note>
        সৎ তথ্য: (১) কুইজের প্রশ্ন সরকারি তালিকা থেকেই; অতিরিক্ত ব্যাখ্যা অ্যাপের নিজের। (২) কিছু সাইনের ছবি তালিকায় নেই (⚠)। (৩) 3D মডেলে কয়েকটি অংশ একসঙ্গে। (৪) নিয়ম সবসময় normattiva.it-এ মিলিয়ে নাও।
      </Note>
    </div>
  );
}
