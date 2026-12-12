import { useState } from "react";
import { coachLine } from "../lib/coach";
import { dayNumber, useStore } from "../lib/store";
import { Mascot, CountUp } from "../motion";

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
      <button onClick={() => setOpen(true)} className="press w-full flex items-center gap-2.5 rounded-full bg-white border border-[#bfe9d5] card-elev px-2.5 py-1.5 text-left">
        <Mascot mode={line.mood as any} size={30} />
        <span className="flex-1 min-w-0">
          <span className="block font-[Outfit,ui-sans-serif] text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#0b6b52]">Maestro Pizza</span>
          <span className="block text-[11.5px] text-[#6b7f8d] leading-tight truncate">{line.it}</span>
        </span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="shrink-0"><path d="M6 15l6-6 6 6" stroke="#8ba3ad" strokeWidth="2.4" strokeLinecap="round" /></svg>
      </button>
    );
  return (
    <div className="pop">
      <div className="relative overflow-hidden rounded-[22px] border border-[#bfe9d5] bg-white card-elev">
        <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#12a37c] via-[#b7e64a] to-[#2f6dbd]" />
        <div className="flex items-start gap-2.5 p-3">
          <div className="shrink-0"><Mascot mode={line.mood as any} size={62} /></div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-[Outfit,ui-sans-serif] text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#0b6b52]">Maestro Pizza</span>
              <span className="text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#8ba3ad] bg-[#f4f8f6] rounded-full px-1.5 py-[1px]">guida</span>
              <button onClick={() => (compact ? setOpen(false) : setHidden(true))} aria-label="chiudi" className="ml-auto w-6 h-6 rounded-full grid place-items-center text-[#8ba3ad] hover:bg-[#f4f8f6]">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
              </button>
            </div>
            <div className="mt-0.5 font-[Outfit,ui-sans-serif] text-[13.5px] font-semibold leading-[1.4] text-[#0b1a24]">{line.it}</div>
            <div className="mt-0.5 font-[Hind_Siliguri,ui-sans-serif] text-[12.5px] leading-[1.55] text-[#4a6172]">{line.bn}</div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {line.actions.map((a) => (
                <button key={a.it} onClick={() => go(a.go, a.params)}
                  className="press inline-flex items-center gap-1.5 rounded-full bg-[#0b6b52] text-white px-3 min-h-[32px] text-[11.5px] font-semibold">
                  {a.it}<span className="text-white/70 font-[Hind_Siliguri,ui-sans-serif]">· {a.bn}</span>
                </button>
              ))}
              <button onClick={() => setN(n + 1)} className="press inline-flex items-center gap-1 rounded-full border border-[#dcebe7] text-[#6b7f8d] px-2.5 min-h-[32px] text-[11px] font-semibold">
                altro consiglio
              </button>
            </div>
          </div>
        </div>
        {open && compact && (
          <div className="px-3 pb-2.5 text-[11px] text-[#8ba3ad]">
            <CountUp to={day} />/16 giorni · {s.wrong.length} errori in coda
          </div>
        )}
      </div>
    </div>
  );
}
