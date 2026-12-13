import { useState } from "react";
import { coachLine } from "../lib/coach";
import { dayNumber, useStore } from "../lib/store";
import { Mascot } from "../motion";

/**
 * Maestro Pizza che parla DENTRO l'app (non solo nei video):
 * fumetto animato con Remotion, consigli calcolati sui dati reali.
 */
export default function Coach({ where, go, compact = false }: {
  where: string;
  go: (v: any, p?: any) => void;
  compact?: boolean;
}) {
  const s = useStore();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(!compact);
  const [n, setN] = useState(0);
  const day = dayNumber(s);
  const line = coachLine(s, day, where, n);
  if (hidden) return null;

  // versione compatta: una pill richiudibile, non un altro blocco lungo
  if (compact && !open)
    return (
      <button onClick={() => setOpen(true)} className="press w-full flex items-center gap-2.5 rounded-2xl bg-white border-2 border-[#E5E5E5] card-elev px-2.5 py-1.5 text-left">
        <Mascot mode={line.mood as any} size={30} />
        <span className="flex-1 min-w-0">
          <span className="block font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[11px] font-semibold uppercase tracking-[0.06em] text-[#AFAFAF]">Maestro Pizza</span>
          <span className="block text-[11.5px] text-[#AFAFAF] leading-tight truncate">{line.it}</span>
        </span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="shrink-0"><path d="M6 15l6-6 6 6" stroke="#B8B8B8" strokeWidth="2.4" strokeLinecap="round" /></svg>
      </button>
    );
  return (
    <div className="pop">
      <div className="rounded-2xl border-2 border-[#E5E5E5] bg-white card-elev p-3.5">
        <div className="flex items-start gap-3">
          <div className="shrink-0"><Mascot mode={line.mood as any} size={44} /></div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[11px] font-semibold uppercase tracking-[0.06em] text-[#AFAFAF]">Suggerimento</span>
              <button onClick={() => (compact ? setOpen(false) : setHidden(true))} aria-label="chiudi"
                className="ml-auto w-6 h-6 rounded-full grid place-items-center text-[#B8B8B8] active:bg-[#F7F7F7]">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
              </button>
            </div>
            <div className="mt-0.5 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[14.5px] font-medium leading-[1.35] text-[#3C3C3C]">{line.it}</div>
            <div className="mt-0.5 font-[Hind_Siliguri,ui-sans-serif] text-[12.5px] leading-[1.5] text-[#AFAFAF]">{line.bn}</div>
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              {line.actions.slice(0, 2).map((a) => (
                <button key={a.it} onClick={() => go(a.go, a.params)}
                  className="press inline-flex items-center rounded-xl bg-[#58CC02] text-white px-3.5 min-h-[36px] text-[12.5px] font-extrabold uppercase tracking-[0.04em] border-2 border-[#58CC02] border-b-[4px] border-b-[#46A302] active:border-b-2 active:translate-y-[2px]">
                  {a.it}<span className="ml-1 text-white/70 font-[Hind_Siliguri,ui-sans-serif]">{a.bn}</span>
                </button>
              ))}
              <button onClick={() => setN(n + 1)}
                className="press inline-flex items-center rounded-xl bg-white text-[#1CB0F6] px-3 min-h-[36px] text-[12.5px] font-extrabold uppercase tracking-[0.04em] border-2 border-[#E5E5E5] border-b-[4px] active:border-b-2 active:translate-y-[2px]">Altro</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
