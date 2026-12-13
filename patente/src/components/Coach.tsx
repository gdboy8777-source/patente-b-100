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
      <button onClick={() => setOpen(true)} className="press w-full flex items-center gap-2.5 rounded-full bg-white border border-[#EDEDF0] card-elev px-2.5 py-1.5 text-left">
        <Mascot mode={line.mood as any} size={30} />
        <span className="flex-1 min-w-0">
          <span className="block font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8E8E93]">Maestro Pizza</span>
          <span className="block text-[11.5px] text-[#8E8E93] leading-tight truncate">{line.it}</span>
        </span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="shrink-0"><path d="M6 15l6-6 6 6" stroke="#A1A1A6" strokeWidth="2.4" strokeLinecap="round" /></svg>
      </button>
    );
  return (
    <div className="pop">
      <div className="rounded-[18px] border border-[#EDEDF0] bg-white card-elev p-3.5">
        <div className="flex items-start gap-3">
          <div className="shrink-0"><Mascot mode={line.mood as any} size={44} /></div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8E8E93]">Suggerimento</span>
              <button onClick={() => (compact ? setOpen(false) : setHidden(true))} aria-label="chiudi"
                className="ml-auto w-6 h-6 rounded-full grid place-items-center text-[#A1A1A6] active:bg-[#F2F2F7]">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
              </button>
            </div>
            <div className="mt-0.5 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[14.5px] font-medium leading-[1.35] text-[#1C1C1E]">{line.it}</div>
            <div className="mt-0.5 font-[Hind_Siliguri,ui-sans-serif] text-[12.5px] leading-[1.5] text-[#8E8E93]">{line.bn}</div>
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              {line.actions.slice(0, 2).map((a) => (
                <button key={a.it} onClick={() => go(a.go, a.params)}
                  className="press inline-flex items-center rounded-full bg-[#0A84FF] text-white px-3 min-h-[32px] text-[12.5px] font-semibold">
                  {a.it}<span className="ml-1 text-white/70 font-[Hind_Siliguri,ui-sans-serif]">{a.bn}</span>
                </button>
              ))}
              <button onClick={() => setN(n + 1)}
                className="press inline-flex items-center rounded-full bg-[#F2F2F7] text-[#0A84FF] px-3 min-h-[32px] text-[12.5px] font-semibold">Altro</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
