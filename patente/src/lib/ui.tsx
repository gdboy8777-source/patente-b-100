import type { ReactNode } from "react";
import { sfx, speak } from "./sfx";
import { roleColor, T } from "./theme";

/* ---------- token di stile condivisi (iOS) ---------- */
const TONE = {
  brand: { bg: T.accent, soft: "rgba(88,204,2,.12)", text: "#58A700" },
  sky: { bg: T.blue, soft: "rgba(28,176,246,.12)", text: "#1899D6" },
  coral: { bg: T.red, soft: "rgba(255,75,75,.12)", text: "#EA2B2B" },
  gold: { bg: T.orange, soft: "rgba(255,150,0,.14)", text: "#8a6a12" },
  ink: { bg: T.ink, soft: "rgba(60,60,60,.06)", text: T.ink },
} as const;
export type Tone = keyof typeof TONE;

const SANS = 'font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif]';
const BN = 'font-[Hind_Siliguri,Noto_Sans_Bengali,ui-sans-serif]';

/* ---------- testo bilingue: italiano = voce, bengalese = supporto ---------- */
export const Bi = ({ it, bn, big, center }: { it: ReactNode; bn?: ReactNode; big?: boolean; center?: boolean }) => (
  <div className={center ? "text-center" : ""}>
    <div className={`${SANS} font-semibold text-[#3C3C3C] leading-[1.3] tracking-[-0.02em] ` + (big ? "text-[22px]" : "text-[16px]")}>
      {it}
    </div>
    {bn ? <div className={`mt-1 text-[13px] leading-[1.45] text-[#AFAFAF] ${BN}`}>{bn}</div> : null}
  </div>
);

/* ---------- etichetta di sezione: come un header di gruppo iOS ---------- */
export const Label = ({ it, bn, right }: { it?: string; bn?: string; right?: ReactNode }) => (
  <div className="flex items-end justify-between gap-3 mb-2 px-1">
    <div className="min-w-0">
      {it ? <h2 className={`${SANS} text-[12px] font-extrabold uppercase tracking-[0.08em] text-[#AFAFAF]`}>{it}</h2> : null}
      {bn ? <div className={`text-[12.5px] text-[#AFAFAF] ${BN} leading-tight`}>{bn}</div> : null}
    </div>
    {right}
  </div>
);

export const Card = ({ children, className = "", pad = true, hover }: { children: ReactNode; className?: string; pad?: boolean; hover?: boolean }) => (
  <div
    className={
      "relative bg-white rounded-2xl border-2 border-[#E5E5E5] card-elev " +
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
  // pulsanti iOS: riempimento pieno per l'azione principale, grigio per la secondaria
  // Duolingo: ogni bottone ha un bordo inferiore di 4px che si «schiaccia» al tocco
  const k: Record<BtnKind, string> = {
    pri: "text-white bg-[#58CC02] border-[#46A302] active:bg-[#46A302]",
    lime: "text-[#4B4B4B] bg-[#FFC800] border-[#E6A800] active:bg-[#E6A800]",
    sec: "bg-white text-[#1CB0F6] border-[#E5E5E5] active:bg-[#F7F7F7]",
    red: "text-white bg-[#FF4B4B] border-[#EA2B2B] active:bg-[#EA2B2B]",
    blue: "text-white bg-[#1CB0F6] border-[#1899D6] active:bg-[#1899D6]",
    dark: "text-white bg-[#3C3C3C] border-[#2B2B2B] active:bg-[#2B2B2B]",
    ghost: "bg-transparent text-[#1CB0F6] border-transparent",
  };
  return (
    <button
      title={title}
      disabled={disabled}
      onClick={() => { sfx("sfx_tap"); onClick && onClick(); }}
      className={`${SANS} min-h-[52px] px-4 rounded-2xl font-extrabold text-[15px] uppercase tracking-[0.05em] disabled:opacity-40 border-2 border-b-[4px] active:border-b-2 active:translate-y-[2px] transition-[background-color,border-width,transform] ${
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
    className="press min-w-[42px] min-h-[42px] rounded-full bg-[#F7F7F7] text-[#58CC02] text-[15px] shrink-0"
  >
    🔊
  </button>
);

export const Bar = ({ v, color, h = 8, track = "#EAEAEA" }: { v: number; color?: string; h?: number; track?: string }) => (
  <div className="rounded-full overflow-hidden" style={{ height: h, background: track }}>
    <div
      className="h-full rounded-full transition-[width] duration-500 ease-out"
      style={{ width: Math.max(0, Math.min(100, Math.round(v * 100))) + "%", background: color || T.accent }}
    />
  </div>
);

/* ---------- anello di progresso ---------- */
export const Ring = ({
  v, size = 76, stroke = 8, color = T.accent, track = "rgba(120,120,128,.16)", children,
}: { v: number; size?: number; stroke?: number; color?: string; track?: string; children?: ReactNode }) => {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, p = Math.max(0, Math.min(1, v));
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - p)}
          style={{ transition: "stroke-dashoffset .7s cubic-bezier(.22,.8,.3,1)" }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  );
};

export const rateColor = roleColor;

/* nota: su iOS è testo secondario, non un cartello — resta leggibile ma sobrio */
export const Note = ({ children }: { children: ReactNode }) => (
  <div className={`text-[12.5px] leading-[1.55] text-[#AFAFAF] px-1 py-1 ${BN}`}>{children}</div>
);

export const Modal = ({ children, onClose }: { children: ReactNode; onClose: () => void }) => (
  <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center" onClick={onClose}>
    <div
      className="bg-white w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-t-[22px] sm:rounded-[22px] p-4 pop shadow-[0_-10px_40px_-18px_rgba(0,0,0,.35)]"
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
    className={`press shrink-0 min-h-[44px] px-3.5 rounded-[13px] text-[14px] font-semibold text-left ${
      active ? "bg-[#58CC02] text-white" : "bg-[#EAEAEA] text-[#3C3C3C]"
    }`}
  >
    <span className="flex items-center gap-1.5">
      {icon ? <span className="text-[15px] leading-none">{icon}</span> : null}
      <span className={SANS}>{children}</span>
    </span>
    {sub ? <span className={`block text-[11px] font-medium leading-tight ${active ? "text-white/80" : "text-[#AFAFAF]"} ${BN}`}>{sub}</span> : null}
  </button>
);

/* ---------- riga statistica ---------- */
export const Stat = ({ value, label, bn, tone = "brand" }: { value: ReactNode; label: string; bn?: string; tone?: Tone }) => (
  <div className="rounded-[14px] p-3 bg-[#F7F7F7]">
    <div className={`${SANS} text-[22px] font-semibold leading-none tnum`} style={{ color: TONE[tone].text }}>{value}</div>
    <div className="mt-1 text-[11px] font-semibold text-[#AFAFAF] uppercase tracking-[0.04em]">{label}</div>
    {bn ? <div className={`text-[11.5px] text-[#AFAFAF] ${BN} leading-tight`}>{bn}</div> : null}
  </div>
);

/* ---------- riga di elenco raggruppato (stile Impostazioni iOS) ---------- */
export const Row = ({ icon, title, sub, right, onClick, chevron = true, danger }: {
  icon?: ReactNode; title: ReactNode; sub?: ReactNode; right?: ReactNode; onClick?: () => void; chevron?: boolean; danger?: boolean;
}) => (
  <button onClick={onClick} className="press w-full flex items-center gap-3 min-h-[52px] px-4 text-left active:bg-[#F7F7F7]">
    {icon ? <span className="w-[30px] h-[30px] rounded-[8px] grid place-items-center text-[16px] shrink-0 bg-[#F7F7F7]">{icon}</span> : null}
    <span className="min-w-0 flex-1">
      <span className={`block ${SANS} text-[16px] leading-tight ${danger ? "text-[#FF4B4B]" : "text-[#3C3C3C]"}`}>{title}</span>
      {sub ? <span className={`block text-[12.5px] text-[#AFAFAF] ${BN} leading-tight`}>{sub}</span> : null}
    </span>
    {right}
    {chevron ? (
      <svg width="8" height="13" viewBox="0 0 8 13" fill="none" className="shrink-0 opacity-30">
        <path d="M1 1l5.5 5.5L1 12" stroke="#4B4B4B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ) : null}
  </button>
);

/* ---------- contenitore «gruppo» con separatori interni ---------- */
export const Group = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`bg-white rounded-[18px] border border-[#E5E5E5] card-elev overflow-hidden divide-y divide-[#E5E5E5] ${className}`}>{children}</div>
);

/* ---------- «indietro»: solo il chevron, come nelle barre di navigazione iOS ---------- */
export const Back = ({ onClick, children }: { onClick: () => void; children?: ReactNode }) => (
  <button onClick={onClick}
    className="press -ml-1 inline-flex items-center gap-0.5 min-h-[36px] pl-0.5 pr-2 text-[17px] font-normal text-[#58CC02] active:opacity-50">
    <svg width="11" height="18" viewBox="0 0 11 18" fill="none" className="shrink-0">
      <path d="M9.5 1.5L2 9l7.5 7.5" stroke="#58CC02" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <span className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif]">{children || "Indietro"}</span>
  </button>
);
