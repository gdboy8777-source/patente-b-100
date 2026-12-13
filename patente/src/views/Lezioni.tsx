import { useState } from "react";
import { CLIP_ORDER, Clip, clipMeta, clipSeconds, type ClipId, CountUp, GrowBar, Mascot } from "../motion";
import { update, useStore } from "../lib/store";
import { Btn, Card, Chip, Label } from "../lib/ui";
import type { Go } from "../lib/nav";

/** Lezioni animate (Remotion) con Maestro Pizza. */
export default function Lezioni({ go }: { go: Go }) {
  const s = useStore();
  const [id, setId] = useState<ClipId>("benvenuto");
  const meta = clipMeta(id);
  const seen = s.done["clip:" + id];
  const doneAll = CLIP_ORDER.filter((x) => s.done["clip:" + x]).length;
  return (
    <div className="space-y-3.5">
      <Card className="!p-0 overflow-hidden">
        <div className="relative mesh grain p-4 text-white">
          <div className="relative flex items-center gap-3">
            <Mascot mode="wave" size={74} className="shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#d9f7e9]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FFC800]" /> Motion · Remotion
              </div>
              <h1 className="mt-1.5 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[19px] font-extrabold leading-tight tracking-[-0.02em]">Maestro Pizza</h1>
              <p className="text-[11.5px] text-[#a9d6c2] font-[Hind_Siliguri,ui-sans-serif]">
                {doneAll}/{CLIP_ORDER.length} লেসন দেখা হয়েছে · ইতালিয়ান + বাংলা
              </p>
            </div>
          </div>
        </div>
      </Card>

      <div className="cattabs flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        {CLIP_ORDER.map((x) => {
          const m = clipMeta(x);
          return (
            <Chip key={x} active={id === x} onClick={() => setId(x)} icon={s.done["clip:" + x] ? "✓" : "▶"} sub={<>{m.bn} · {clipSeconds(x)}s</>}>
              {m.label}
            </Chip>
          );
        })}
      </div>

      <Card className="!p-2.5">
        <Clip id={id} height={218} />
        <div className="mt-2.5 px-1 flex items-start gap-2">
          <div className="flex-1 min-w-0">
            <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[14.5px] font-bold text-[#3C3C3C] leading-tight">{meta.label} · {meta.bn}</div>
            <div className="text-[12.5px] text-[#4B4B4B] leading-snug">{meta.why}</div>
            <div className="text-[12px] text-[#AFAFAF] leading-snug font-[Hind_Siliguri,ui-sans-serif]">{meta.whyBn}</div>
          </div>
          <Btn kind={seen ? "sec" : "pri"} className="!min-h-[38px] !px-3 !text-[12.5px] shrink-0"
            onClick={() => update((x) => { x.done["clip:" + id] = true; })}>{seen ? "✓ visto" : "segna visto"}</Btn>
        </div>
      </Card>

      <Card>
        <Label it="Le 7 lezioni" bn="৭টি ছোট ক্লাস — প্রতিটি ৫–৬ সেকেন্ড" />
        <div className="space-y-1.5">
          {CLIP_ORDER.map((x, i) => {
            const m = clipMeta(x);
            return (
              <button key={x} onClick={() => setId(x)}
                className={`press w-full flex items-center gap-3 text-left rounded-[14px] border px-3 py-2.5 min-h-[54px] transition-colors ${id === x ? "border-[#58CC02] bg-[#f2faf6]" : "border-[#E5E5E5] bg-white hover:border-[#CFEFB4]"}`}>
                <span className={`w-[30px] h-[30px] rounded-[10px] grid place-items-center font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[12px] font-bold shrink-0 ${s.done["clip:" + x] ? "bg-[#58CC02] text-white" : "bg-[#f2f8f5] text-[#58CC02]"}`}>
                  {s.done["clip:" + x] ? "✓" : i + 1}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13.5px] font-semibold text-[#3C3C3C] leading-tight">{m.label}</span>
                  <span className="block text-[11.5px] text-[#AFAFAF] leading-tight font-[Hind_Siliguri,ui-sans-serif] truncate">{m.whyBn}</span>
                </span>
                <span className="text-[11px] font-bold text-[#B8B8B8] tnum shrink-0">{clipSeconds(x)}s</span>
              </button>
            );
          })}
        </div>
      </Card>

      <Card>
        <Label it="Progresso del corso" bn="কোর্সের অগ্রগতি" right={<span className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[12.5px] font-bold text-[#58CC02] tnum"><CountUp to={doneAll} />/{CLIP_ORDER.length}</span>} />
        <div className="h-2 rounded-full bg-[#F7F7F7] overflow-hidden"><GrowBar v={doneAll / CLIP_ORDER.length} /></div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Btn kind="sec" onClick={() => go("quiz", { mock: true })}>Simulazione 30</Btn>
          <Btn onClick={() => go("segnali")}>Segnali</Btn>
        </div>
      </Card>
    </div>
  );
}
