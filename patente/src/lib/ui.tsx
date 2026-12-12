import type { ReactNode } from "react";
import { sfx, speak } from "./sfx";

/* ---------- token di stile condivisi ---------- */
const TONE = {
  brand: { bg: "#0b6b52", soft: "rgba(11,107,82,.10)", text: "#0b6b52" },
  sky: { bg: "#2f6dbd", soft: "rgba(47,109,189,.10)", text: "#245a9f" },
  coral: { bg: "#e0454f", soft: "rgba(224,69,79,.10)", text: "#c0353f" },
  gold: { bg: "#c98a12", soft: "rgba(244,185,66,.16)", text: "#9a6a08" },
  ink: { bg: "#0b1a24", soft: "rgba(11,26,36,.06)", text: "#0b1a24" },
} as const;
export type Tone = keyof typeof TONE;

/* ---------- testo bilingue: italiano = voce, bengalese = supporto ---------- */
export const Bi = ({ it, bn, big, center }: { it: ReactNode; bn?: ReactNode; big?: boolean; center?: boolean }) => (
  <div className={center ? "text-center" : ""}>
    <div
      className={
        "font-[Outfit,ui-sans-serif,system-ui] font-semibold text-[#0b1a24] leading-[1.32] tracking-[-0.012em] " +
        (big ? "text-[20px]" : "text-[15px]")
      }
    >
      {it}
    </div>
    {bn ? <div className="mt-1 text-[13.5px] leading-[1.5] text-[#6b7f8d] font-[Hind_Siliguri,ui-sans-serif]">{bn}</div> : null}
  </div>
);

/* ---------- etichetta di sezione ---------- */
export const Label = ({ it, bn, right }: { it: string; bn?: string; right?: ReactNode }) => (
  <div className="flex items-baseline justify-between gap-3 mb-3">
    <div className="min-w-0">
      <h2 className="font-[Outfit,ui-sans-serif] text-[13px] font-bold uppercase tracking-[0.13em] text-[#0b6b52]">{it}</h2>
      {bn ? <div className="text-[12px] text-[#6b7f8d] font-[Hind_Siliguri,ui-sans-serif] leading-tight">{bn}</div> : null}
    </div>
    {right}
  </div>
);

export const Card = ({ children, className = "", pad = true, hover }: { children: ReactNode; className?: string; pad?: boolean; hover?: boolean }) => (
  <div
    className={
      "relative bg-white rounded-[22px] border border-[#dcebe7] card-elev " +
      (pad ? "p-4 " : "") +
      (hover ? "card-hover " : "") +
      className
    }
  >
    {children}
  </div>
);

type BtnKind = "pri" | "sec" | "red" | "blue" | "ghost" | "lime" | "dark";
export const Btn = ({
  children, onClick, kind = "pri", className = "", disabled, title, full,
}: { children: ReactNode; onClick?: () => void; kind?: BtnKind; className?: string; disabled?: boolean; title?: string; full?: boolean }) => {
  const k: Record<BtnKind, string> = {
    pri: "text-white bg-gradient-to-b from-[#0d7d5e] to-[#0b6b52] shadow-[0_8px_20px_-10px_rgba(11,107,82,.9)] hover:from-[#0f8b68]",
    lime: "text-[#0b2a1f] bg-gradient-to-b from-[#c8f06a] to-[#b7e64a] shadow-[0_8px_20px_-12px_rgba(183,230,74,.9)]",
    sec: "bg-white text-[#0b6b52] border border-[#bfe0d5] hover:bg-[#f4fbf8]",
    red: "text-white bg-gradient-to-b from-[#e8535c] to-[#d0353f] shadow-[0_8px_20px_-12px_rgba(208,53,63,.9)]",
    blue: "text-white bg-gradient-to-b from-[#3b7ac9] to-[#2f6dbd]",
    dark: "text-white bg-[#0b1a24]",
    ghost: "bg-[#eef6f2] text-[#0b442f] hover:bg-[#e4f1eb]",
  };
  return (
    <button
      title={title}
      disabled={disabled}
      onClick={() => { sfx("sfx_tap"); onClick && onClick(); }}
      className={`press min-h-[46px] px-4 rounded-[14px] font-[Outfit,ui-sans-serif] font-semibold text-[14.5px] tracking-[-0.01em] disabled:opacity-40 disabled:shadow-none ${
        full ? "w-full " : ""
      }${k[kind]} ${className}`}
    >
      {children}
    </button>
  );
};

export const Speak = ({ text, label = "উচ্চারণ" }: { text: string; label?: string }) => (
  <button
    aria-label={label}
    onClick={(e) => { e.stopPropagation(); speak(text); }}
    className="press min-w-[42px] min-h-[42px] rounded-full bg-[#eef6f2] text-[#0b6b52] text-[15px] shrink-0 border border-[#d9ece5]"
  >
    🔊
  </button>
);

export const Bar = ({ v, color, h = 8, track = "#e8f3ee" }: { v: number; color?: string; h?: number; track?: string }) => (
  <div className="rounded-full overflow-hidden" style={{ height: h, background: track }}>
    <div
      className="h-full rounded-full transition-[width] duration-700 ease-out"
      style={{
        width: Math.max(0, Math.min(100, Math.round(v * 100))) + "%",
        background: color || "linear-gradient(90deg,#12a37c,#0b6b52)",
        boxShadow: v > 0 ? "0 0 12px -2px rgba(18,163,124,.55)" : undefined,
      }}
    />
  </div>
);

/* ---------- anello di progresso ---------- */
export const Ring = ({
  v, size = 76, stroke = 8, color = "#b7e64a", track = "rgba(255,255,255,.18)", children,
}: { v: number; size?: number; stroke?: number; color?: string; track?: string; children?: ReactNode }) => {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, p = Math.max(0, Math.min(1, v));
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - p)}
          style={{ transition: "stroke-dashoffset .8s cubic-bezier(.22,.8,.3,1)" }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  );
};

export const rateColor = (r: number | null) => (r === null ? "#c9d8d3" : r >= 0.8 ? "#12a37c" : r >= 0.55 ? "#f4b942" : "#e0454f");

export const Note = ({ children }: { children: ReactNode }) => (
  <div className="text-[12.5px] leading-[1.55] text-[#7a5a10] bg-[#fff8e6] border border-[#f2e0ab] rounded-[14px] px-3 py-2.5">{children}</div>
);

export const Modal = ({ children, onClose }: { children: ReactNode; onClose: () => void }) => (
  <div className="fixed inset-0 z-50 bg-[#04120d]/55 backdrop-blur-sm flex items-end sm:items-center justify-center" onClick={onClose}>
    <div
      className="bg-[#f7fbf9] w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-t-[26px] sm:rounded-[26px] p-4 pop shadow-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      {children}
    </div>
  </div>
);

/* ---------- pill / chip ---------- */
export const Chip = ({ children, active, onClick, sub, icon }: { children: ReactNode; active?: boolean; onClick?: () => void; sub?: ReactNode; icon?: string }) => (
  <button
    onClick={onClick}
    className={`press shrink-0 min-h-[44px] px-3.5 rounded-[14px] text-[13.5px] font-semibold text-left border ${
      active
        ? "bg-[#0b6b52] text-white border-[#0b6b52] shadow-[0_10px_22px_-14px_rgba(11,107,82,1)]"
        : "bg-white text-[#24384a] border-[#dcebe7] hover:border-[#bfe0d5]"
    }`}
  >
    <span className="flex items-center gap-1.5">
      {icon ? <span className="text-[15px] leading-none">{icon}</span> : null}
      <span className="font-[Outfit,ui-sans-serif]">{children}</span>
    </span>
    {sub ? <span className={`block text-[10.5px] font-medium leading-tight ${active ? "text-white/75" : "text-[#6b7f8d]"} font-[Hind_Siliguri,ui-sans-serif]`}>{sub}</span> : null}
  </button>
);

/* ---------- riga statistica ---------- */
export const Stat = ({ value, label, bn, tone = "brand" }: { value: ReactNode; label: string; bn?: string; tone?: Tone }) => (
  <div className="rounded-[16px] p-3" style={{ background: TONE[tone].soft }}>
    <div className="font-[Outfit,ui-sans-serif] text-[22px] font-bold leading-none tnum" style={{ color: TONE[tone].text }}>{value}</div>
    <div className="mt-1 text-[11.5px] font-semibold text-[#24384a] uppercase tracking-[0.08em]">{label}</div>
    {bn ? <div className="text-[11.5px] text-[#6b7f8d] font-[Hind_Siliguri,ui-sans-serif] leading-tight">{bn}</div> : null}
  </div>
);
