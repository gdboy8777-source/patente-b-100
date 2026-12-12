import type { ReactNode } from "react";
import { sfx, speak } from "./sfx";

export const Bi = ({ it, bn, big }: { it: ReactNode; bn?: ReactNode; big?: boolean }) => (
  <div>
    <div className={(big ? "text-lg " : "") + "font-semibold text-slate-900 leading-snug"}>{it}</div>
    {bn ? <div className="text-slate-600 leading-snug mt-0.5 text-[0.95em]">{bn}</div> : null}
  </div>
);
export const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={"bg-white rounded-2xl shadow-sm border border-emerald-900/10 p-4 " + className}>{children}</div>
);
export const Btn = ({ children, onClick, kind = "pri", className = "", disabled, title }: { children: ReactNode; onClick?: () => void; kind?: "pri" | "sec" | "red" | "blue" | "ghost"; className?: string; disabled?: boolean; title?: string }) => {
  const k = { pri: "bg-[#0e7a4e] text-white", sec: "bg-white text-[#0e7a4e] border border-[#0e7a4e]", red: "bg-[#d0263a] text-white", blue: "bg-[#0b57a4] text-white", ghost: "bg-emerald-50 text-emerald-900" }[kind];
  return <button title={title} disabled={disabled} onClick={() => { sfx("sfx_tap"); onClick && onClick(); }} className={`min-h-[44px] px-4 rounded-xl font-semibold ${k} disabled:opacity-40 active:scale-[.98] ${className}`}>{children}</button>;
};
export const Speak = ({ text, label = "উচ্চারণ" }: { text: string; label?: string }) => (
  <button aria-label={label} onClick={(e) => { e.stopPropagation(); speak(text); }} className="min-w-[44px] min-h-[44px] rounded-full bg-emerald-50 text-lg">🔊</button>
);
export const Bar = ({ v, color = "#0e7a4e" }: { v: number; color?: string }) => (
  <div className="h-2.5 rounded-full bg-emerald-100 overflow-hidden"><div className="h-full rounded-full" style={{ width: Math.round(v * 100) + "%", background: color }} /></div>
);
export const rateColor = (r: number | null) => (r === null ? "#cbd5d1" : r >= 0.8 ? "#1f9d62" : r >= 0.55 ? "#f2b400" : "#d0263a");
export const Note = ({ children }: { children: ReactNode }) => (
  <div className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">{children}</div>
);
export const Modal = ({ children, onClose }: { children: ReactNode; onClose: () => void }) => (
  <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center" onClick={onClose}>
    <div className="bg-[#f4f8f6] w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl p-4" onClick={(e) => e.stopPropagation()}>{children}</div>
  </div>
);
