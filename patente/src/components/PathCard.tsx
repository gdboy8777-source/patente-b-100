// Il «percorso» di Duolingo: una sola lezione attiva, le altre chiuse, nodi a zig-zag.
import { T } from "../lib/theme";

export type NodeState = "done" | "current" | "todo" | "locked" | "check";

export default function PathCard({
  state, label, bn, onClick, offset, kind = "star",
}: { state: NodeState; label: string; bn: string; onClick?: () => void; offset: number; kind?: "star" | "book" | "audio" | "trophy" }) {
  const bg = state === "done" ? T.accent : state === "current" ? T.accent : state === "check" ? "#FFC800" : "#E5E5E5";
  const shadow = state === "done" ? T.accentPress : state === "current" ? T.accentPress : state === "check" ? "#E6A800" : "#D4D4D4";
  const icon = state === "locked" ? "🔒" : kind === "audio" ? "🎧" : kind === "book" ? "📖" : kind === "trophy" ? "🏆" : "★";
  const todo = state === "todo";
  return (
    <div className="relative flex flex-col items-center" style={{ transform: `translateX(${offset}px)` }}>
      {state === "current" && (
        <div className="floaty mb-1 rounded-xl bg-white border-2 border-[#E5E5E5] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#58CC02] shadow-[0_2px_0_#E5E5E5]">
          Inizia
        </div>
      )}
      <button onClick={state === "locked" ? undefined : onClick} aria-label={label}
        className={`press relative grid place-items-center w-[68px] h-[62px] rounded-[50%] text-[24px] ${state === "locked" ? "opacity-70" : ""}`}
        style={{ background: todo ? "#F7F7F7" : bg, boxShadow: `0 6px 0 ${todo ? "#E5E5E5" : shadow}` }}>
        <span style={todo ? { opacity: 0.35, filter: "grayscale(1)" } : undefined}>{todo ? "★" : icon}</span>
      </button>
      <div className="mt-1.5 max-w-[150px] text-center">
        <div className={`text-[12px] font-extrabold leading-tight ${state === "locked" ? "text-[#AFAFAF]" : "text-[#3C3C3C]"}`}>{label}</div>
        <div className={`text-[11px] leading-tight ${state === "locked" ? "text-[#CFCFCF]" : "text-[#AFAFAF]"} font-[Hind_Siliguri,ui-sans-serif]`}>{bn}</div>
      </div>
    </div>
  );
}

/** linea tratteggiata che collega i nodi, come nel percorso Duolingo */
export const PathLine = () => (
  <div className="mx-auto w-[6px] h-4 rounded-full" style={{ background: "#E5E5E5" }} />
);

/** fascia di sezione: la banda colorata che apre ogni gruppo di lezioni */
export const UnitBanner = ({ it, bn, tone = "green", onClick, cta }: {
  it: string; bn: string; tone?: "green" | "purple" | "blue"; onClick?: () => void; cta?: string;
}) => {
  const c = tone === "purple" ? { bg: "#CE82FF", sh: "#A568CC", ink: "#fff" } : tone === "blue" ? { bg: "#1CB0F6", sh: "#1899D6", ink: "#fff" } : { bg: "#58CC02", sh: "#46A302", ink: "#fff" };
  return (
    <div className="w-full rounded-2xl px-4 py-3 flex items-center gap-3" style={{ background: c.bg, boxShadow: `0 4px 0 ${c.sh}`, color: c.ink }}>
      <div className="flex-1 min-w-0">
        <div className="text-[11px] font-extrabold uppercase tracking-[0.1em] opacity-80">{it}</div>
        <div className="text-[15px] font-extrabold leading-tight font-[Hind_Siliguri,ui-sans-serif]">{bn}</div>
      </div>
      {cta && (
        <button onClick={onClick} className="press shrink-0 rounded-xl bg-white/25 border-2 border-white/40 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.06em]">
          {cta}
        </button>
      )}
    </div>
  );
};
