// Lezione in stile Duolingo: barra di avanzamento in alto, cuori a destra,
// una domanda per schermata, feedback verde/rosso a tutta larghezza in basso
// con «Continua». Domande ufficiali MIT (nessun testo inventato).
import { useMemo, useRef, useState } from "react";
import { figSrc, official, type OffQ } from "../lib/official";
import { heartsNow, logAnswer, loseHeart, useStore } from "../lib/store";
import { sfx, speak } from "../lib/sfx";
import { topicName } from "../data/core";
import { TOPIC_BN } from "../data/words";
import { player, usePlayer } from "../lib/player";
import { MAESTRO_RULES } from "../data/voiceMaestro";
import { RULE_TOPICS } from "../data/ruleQuiz";
import { nav, type Go } from "../lib/nav";
import { T } from "../lib/theme";

const LEN = 10;


export default function Lezione({ go, qs: seed, title }: { go: Go; qs?: OffQ[]; title?: string; bn?: string }) {
  const s = useStore();
  const st = usePlayer();
  const pool = useMemo<OffQ[]>(() => {
    if (seed && seed.length) return seed;
    const p = nav.params || {};
    const ts: number[] = p.topic ? [Number(p.topic)] : Array.isArray(p.topics) ? p.topics : [];
    const all = official();
    const f = ts.length ? all.filter((q) => ts.includes(q.t)) : all;
    return f.length >= 4 ? f : all;
  }, [seed]);
  const [i, setI] = useState(0);
  const [ans, setAns] = useState<(boolean | null)[]>([]);
  const [hearts, setHearts] = useState(() => heartsNow(s).n);
  const [phase, setPhase] = useState<"ask" | "correct" | "wrong" | "over" | "done">("ask");
  const [gloss, setGloss] = useState(false);
  const startedXp = useRef(s.xp);
  const total = Math.min(LEN, pool.length || LEN);

  const q = pool[(i * 37) % Math.max(1, pool.length)];
  const last = ans[ans.length - 1];
  const right = last !== null && last === q?.a;

  const answer = (v: boolean) => {
    if (!q || phase !== "ask") return;
    const ok = v === q.a;
    setAns((a) => [...a, v]);
    logAnswer(q.id, ok);
    if (ok) { sfx("sfx_ok"); setPhase("correct"); } else { sfx("sfx_wrong"); setPhase("wrong"); loseHeart(); setHearts((h) => Math.max(0, h - 1)); }
  };

  const next = () => {
    if (hearts <= 0) { setPhase("over"); return; }
    if (i + 1 >= total) { setPhase("done"); return; }
    setI(i + 1); setPhase("ask");
  };

  const rule = q ? (Object.entries(RULE_TOPICS).find(([, ts]) => ts.includes(q.t))?.[0] ?? "r1") : "r1";
  const ruleData = MAESTRO_RULES.find((r) => r.id === rule);

  // ---- fine lezione ----
  if (phase === "done" || phase === "over") {
    const wins = ans.filter((a, k) => pool[(k * 37) % pool.length]?.a === a).length;
    const gained = Math.max(0, s.xp - startedXp.current);
    return (
      <div className="min-h-[70vh] flex flex-col justify-center">
        <div className="text-center">
          <div className="text-[64px] leading-none">{phase === "done" ? "🎉" : "💔"}</div>
          <h1 className="mt-3 font-[-apple-system,Inter,ui-sans-serif] text-[26px] font-extrabold text-[#3C3C3C] tracking-[-0.02em]">
            {phase === "done" ? "Lezione completata!" : "Hai finito i cuori"}
          </h1>
          <p className="mt-1 text-[14px] font-bold text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">
            {phase === "done" ? `সব ঠিক — ${wins}/${total} সঠিক` : "হার্ট শেষ — ৪ ঘণ্টায় একটা ফেরত আসে, বা আজকের লক্ষ্য পূরণ করো"}
          </p>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {[
            { v: `+${gained}`, l: "XP", c: T.yellow, i: "⚡" },
            { v: `${wins}/${total}`, l: "অ্যাকুরেসি", c: T.blue, i: "🎯" },
            { v: `${s.streak.n}`, l: "দিনের স্ট্রিক", c: T.orange, i: "🔥" },
          ].map((x) => (
            <div key={x.l} className="rounded-2xl border-2 border-[#E5E5E5] bg-white px-2 py-3 text-center" style={{ boxShadow: "0 2px 0 #E5E5E5" }}>
              <div className="text-[16px]">{x.i}</div>
              <div className="text-[18px] font-extrabold tnum" style={{ color: x.c }}>{x.v}</div>
              <div className="text-[10.5px] font-extrabold uppercase tracking-[0.04em] text-[#AFAFAF]">{x.l}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 space-y-2">
          <button onClick={() => { setI(0); setAns([]); setHearts(heartsNow(s).n); setPhase("ask"); }}
            className="w-full min-h-[50px] rounded-2xl bg-[#58CC02] text-white font-extrabold uppercase text-[15px] tracking-[0.04em] border-b-[4px] border-[#46A302] active:border-b-0 active:mt-[4px]">
            Ripeti
          </button>
          <button onClick={() => go("oggi")} className="w-full min-h-[50px] rounded-2xl bg-white text-[#4B4B4B] font-extrabold uppercase text-[15px] tracking-[0.04em] border-2 border-[#E5E5E5] border-b-[4px] active:border-b-2 active:mt-[2px]">
            Torna alla home
          </button>
        </div>
      </div>
    );
  }

  if (!q) return <div className="p-6 text-center text-[#AFAFAF]">Nessuna domanda disponibile.</div>;

  const pct = Math.round((i / total) * 100);
  return (
    <div className="min-h-[100dvh] flex flex-col">
      {/* barra in alto: chiudi · progresso · cuori */}
      <div className="flex items-center gap-3 px-1 pb-2">
        <button onClick={() => go("oggi")} aria-label="Chiudi"
          className="w-8 h-8 grid place-items-center text-[#AFAFAF] text-[22px] font-extrabold">✕</button>
        <div className="flex-1 h-[14px] rounded-full bg-[#E5E5E5] overflow-hidden">
          <div className="h-full rounded-full transition-[width] duration-300" style={{ width: pct + "%", background: T.accent, boxShadow: "inset 0 -2px 0 rgba(0,0,0,.08)" }} />
        </div>
        <div className="flex items-center gap-1 text-[#FF4B4B] font-extrabold text-[15px] tnum">
          <span>♥</span>{hearts}
        </div>
      </div>

      <div className="flex-1">
        <div className="text-[12px] font-extrabold uppercase tracking-[0.08em] text-[#AFAFAF]">
          {title || "Scegli la risposta giusta"} · {i + 1}/{total}
        </div>
        {q.f >= 0 && (
          <div className="mt-3 rounded-2xl border-2 border-[#E5E5E5] bg-white grid place-items-center overflow-hidden" style={{ height: 156, boxShadow: "0 2px 0 #E5E5E5" }}>
            <img src={figSrc(q.f)} alt="figura ufficiale" className="max-h-full max-w-full object-contain" />
          </div>
        )}
        <div className="mt-3 flex items-center gap-2">
          <button onClick={() => speak(q.q, "it-IT")}
            className="rounded-xl border-2 border-[#E5E5E5] border-b-[3px] bg-white px-2.5 py-1 text-[12px] font-extrabold text-[#1CB0F6]">🔊 Ascolta</button>
          <button onClick={() => setGloss(!gloss)}
            className={`rounded-xl border-2 px-2.5 py-1 text-[12px] font-extrabold ${gloss ? "bg-[#DDF4FF] border-[#84D8FF] text-[#1899D6]" : "bg-white border-[#E5E5E5] text-[#AFAFAF]"}`}>বাংলা</button>
          <span className="ml-auto text-[10.5px] font-bold text-[#AFAFAF] tnum">#{q.id}</span>
        </div>
        <div className="mt-2 text-[19px] font-bold leading-[1.4] text-[#3C3C3C]" style={{ fontFamily: '"Nunito", system-ui, sans-serif' }}>
          {gloss ? <span className="font-[Hind_Siliguri,ui-sans-serif] text-[16px] text-[#4B4B4B]">{TOPIC_BN[q.t]?.line}</span> : q.q}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {[true, false].map((v) => {
            const picked = phase !== "ask" && last === v;
            const good = q.a === v;
            const shown = phase !== "ask";
            const base = "min-h-[78px] rounded-2xl border-2 text-[18px] font-extrabold";
            const cls = !shown
              ? "border-[#E5E5E5] border-b-[4px] bg-white text-[#3C3C3C] active:border-b-2 active:mt-[2px]"
              : picked
                ? good ? "border-[#58A700] bg-[#D7FFB8] text-[#58A700]" : "border-[#EA2B2B] bg-[#FFDFE0] text-[#EA2B2B]"
                : good ? "border-[#58A700] bg-[#D7FFB8] text-[#58A700]" : "border-[#E5E5E5] bg-white text-[#D4D4D4]";
            return (
              <button key={String(v)} onClick={() => answer(v)} disabled={shown} className={`${base} ${cls}`}>
                {v ? "VERO" : "FALSO"}
                <span className="block text-[11px] font-bold opacity-70 font-[Hind_Siliguri,ui-sans-serif]">{v ? "সত্য" : "মিথ্যা"}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-3 text-[11px] font-bold text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">
          প্রম্নগুলো সরকারি listato থেকে হুবহু — অ্যাপ কিছু বানায় না।
        </div>
      </div>

      {/* feedback bar a tutta larghezza */}
      {phase !== "ask" && (
        <div className={`sticky bottom-[74px] -mx-4 mt-3 px-4 py-3 border-t-2 ${right ? "bg-[#D7FFB8] border-[#A5ED6E]" : "bg-[#FFDFE0] border-[#FFB3B5]"}`}>
          <div className="flex items-center gap-2">
            <span className={`w-8 h-8 rounded-full grid place-items-center text-white text-[16px] font-extrabold ${right ? "bg-[#58CC02]" : "bg-[#FF4B4B]"}`}>{right ? "✓" : "✕"}</span>
            <div className="min-w-0 flex-1">
              <div className={`text-[16px] font-extrabold ${right ? "text-[#58A700]" : "text-[#EA2B2B]"}`}>
                {right ? "Ottimo!" : `Risposta giusta: ${q.a ? "VERO" : "FALSO"}`}
              </div>
              <div className="text-[12px] font-bold text-[#4B4B4B] font-[Hind_Siliguri,ui-sans-serif] leading-tight">
                {TOPIC_BN[q.t]?.title} · {q.a ? "সরকারি তালিকায় সত্য" : "সরকারি তালিকায় মিথ্যা"}
              </div>
            </div>
            <button onClick={() => ruleData && player.play(ruleData.src, ruleData.bn, ruleData.it, "regola")}
              className="rounded-xl bg-white/70 px-2 py-1 text-[11.5px] font-extrabold text-[#3C3C3C]">🎧</button>
          </div>
          <button onClick={next}
            className={`mt-2.5 w-full min-h-[46px] rounded-2xl text-white font-extrabold uppercase text-[15px] tracking-[0.04em] border-b-[4px] active:border-b-0 active:mt-[4px] ${right ? "bg-[#58CC02] border-[#46A302]" : "bg-[#FF4B4B] border-[#EA2B2B]"}`}>
            Continua
          </button>
          {st.track && <div className="mt-1 text-center text-[10.5px] font-bold text-[#AFAFAF]">🔊 {st.track.title}</div>}
        </div>
      )}
      <div className="hidden">{topicName(q.t).it}</div>
    </div>
  );
}
