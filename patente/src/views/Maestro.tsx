// Voce del maestro: 4 capitoli audio (registrati per questa app) + voce di sistema per le parole.
// Tutto offline: gli MP3 sono data URI dentro il file HTML.
import { useEffect, useState } from "react";
import { MAESTRO, MAESTRO_META, MAESTRO_RULES, RULE_META, type MaestroCap, type MaestroRule } from "../data/voiceMaestro";
import { player, usePlayer } from "../lib/player";
import { recordCheck, useStore } from "../lib/store";
import { speak } from "../lib/sfx";
import { Bi, Card, Label, Note, Back } from "../lib/ui";
import { topicName } from "../data/core";
import { RULE_QUIZ, RULE_QUIZ_META, RULE_TOPICS, type RuleQ } from "../data/ruleQuiz";
import { nav, type Go } from "../lib/nav";

const mmss = (s: number) => {
  if (!isFinite(s) || s < 0) s = 0;
  const m = Math.floor(s / 60);
  return m + ":" + String(Math.floor(s % 60)).padStart(2, "0");
};

type Entry = { id: string; src: string; bn: string; it: string; dur: string; sec: number; words: string[]; txt: string; tag: string };
const ALL: Entry[] = [...MAESTRO.map((c) => ({ ...c })), ...MAESTRO_RULES.map((r) => ({ ...r }))];
if (typeof window !== "undefined") (window as any).__player = player;

/* ------------------------------------------------ barra «in riproduzione» */
export function MaestroBar() {
  const s = usePlayer();
  const [open, setOpen] = useState(false);
  const e = s.track ? ALL.find((x) => x.src === s.track!.src) : null;
  const idx = e ? ALL.indexOf(e) : -1;

  const next = (d: number) => {
    if (!ALL.length) return;
    const i = (idx + d + ALL.length) % ALL.length;
    const n = ALL[i];
    player.play(n.src, n.bn, n.it, "capitolo");
  };

  if (!s.track) return null;
  const pct = Math.min(100, ((s.t || 0) / Math.max(1, s.dur || e?.sec || 1)) * 100);
  return (
    <div className="fixed left-0 right-0 z-40 px-2 pointer-events-none" style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 60px)" }}>
      <div className="pointer-events-auto mx-auto max-w-[560px] rounded-[14px] bg-white/92 backdrop-blur-xl border border-black/[.06] shadow-[0_10px_30px_-14px_rgba(0,0,0,.45)] overflow-hidden">
        <div className="flex items-center gap-2.5 px-2.5 py-2">
          <button onClick={() => (s.playing ? player.pause() : player.resume())} aria-label={s.playing ? "Pausa" : "Ascolta"}
            className="press w-7 h-7 shrink-0 grid place-items-center text-[#58CC02]">
            {s.playing
              ? <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1.4" /><rect x="14" y="4" width="5" height="16" rx="1.4" /></svg>
              : <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.2v15.6L20 12z" /></svg>}
          </button>
          <button onClick={() => setOpen(!open)} className="press min-w-0 flex-1 text-left">
            <div className="font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[13px] font-medium text-[#3C3C3C] leading-tight truncate">{s.track.title}</div>
            <div className="text-[11px] text-[#AFAFAF] leading-tight truncate">{s.track.sub || "Il maestro"}</div>
          </button>
          <button onClick={() => next(1)} aria-label="Prossimo" className="press w-7 h-7 grid place-items-center shrink-0">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="#3C3C3C"><path d="M6 5l9 7-9 7zM17 5h2.4v14H17z" /></svg>
          </button>
          <button onClick={() => setOpen(!open)} aria-label="Dettagli" className="press w-7 h-7 grid place-items-center shrink-0">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#AFAFAF" strokeWidth="2.4" strokeLinecap="round" style={{ transform: open ? "rotate(180deg)" : "none" }}><path d="M6 15l6-6 6 6" /></svg>
          </button>
        </div>
        {open && (
          <div className="px-3 pb-2.5">
            <div className="h-[3px] rounded-full bg-[#E5E5E5] overflow-hidden">
              <div className="h-full rounded-full bg-[#58CC02]" style={{ width: pct + "%" }} />
            </div>
            <div className="mt-1.5 flex items-center gap-2 text-[11px] text-[#AFAFAF] tnum">
              <span>{mmss(s.t || 0)}</span>
              <button onClick={() => player.stop()} className="ml-auto text-[#FF4B4B] font-medium">Chiudi audio</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------- mini-check di una regola (app, bangla) */
function RuleCheck({ id }: { id: string }) {
  const qs: RuleQ[] = RULE_QUIZ[id] || [];
  const [sel, setSel] = useState<Record<number, number>>({});
  const pick = (qi: number, oi: number) => {
    if (sel[qi] !== undefined) return; // una sola risposta per domanda
    setSel((x) => ({ ...x, [qi]: oi }));
    recordCheck(id, oi === qs[qi].a);
  };
  if (!qs.length) return null;
  const done = Object.keys(sel).length;
  return (
    <div className="mt-2 rounded-[12px] border border-[#FFE9A8] bg-[#FFF8E1] p-2.5">
      <div className="flex items-center gap-1.5">
        <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#8a6a12] bg-[#fdf3dd] rounded px-1.5 py-[1px]">
          অ্যাপের লেখা প্রশ্ন — সরকারি নয়
        </span>
        <span className="ml-auto text-[10px] text-[#b39a55] tnum">{done}/{qs.length}</span>
      </div>
      <div className="mt-1.5 space-y-2">
        {qs.map((q, qi) => {
          const picked = sel[qi];
          return (
            <div key={qi}>
              <div className="text-[12px] font-[Hind_Siliguri,ui-sans-serif] font-semibold text-[#3d2f0d] leading-snug">{qi + 1}. {q.q}</div>
              <div className="mt-1 grid gap-1">
                {q.o.map((o, oi) => {
                  const isPicked = picked === oi;
                  const right = oi === q.a;
                  const show = picked !== undefined;
                  return (
                    <button key={oi} onClick={() => pick(qi, oi)}
                      className={`press text-left text-[11.5px] font-[Hind_Siliguri,ui-sans-serif] rounded-[8px] px-2 py-[5px] border leading-snug ${
                        show && right ? "bg-[#eef4ff] border-[#8fd0b6] text-[#0b5b46] font-semibold"
                          : show && isPicked ? "bg-[#FFF0F0] border-[#f0b6b9] text-[#9c2a33]"
                            : "bg-white border-[#F0E0B8] text-[#4a3d17]"}`}>
                      {show && right ? "✓ " : show && isPicked ? "✕ " : ""}{o}
                    </button>
                  );
                })}
              </div>
              {picked !== undefined && (
                <div className="mt-1 text-[11px] leading-snug text-[#7a5e15] font-[Hind_Siliguri,ui-sans-serif] bg-[#FFF8E1] rounded px-2 py-1">
                  {picked === q.a ? "ঠিক আছে। " : "না, ঠিক নয়। "}{q.why}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------- vista «Maestro» */
function CapRow({ c, onPlay, playing, go, opened, onToggle }: { c: MaestroCap | MaestroRule; onPlay: () => void; playing: boolean; go?: Go; opened?: boolean; onToggle?: () => void }) {
  const [openLocal, setOpenLocal] = useState(false);
  // se il genitore controlla l'apertura (arrivo da un quiz) uso quello stato
  const open = onToggle ? !!opened : openLocal;
  // se la scheda viene aperta da fuori (quiz → «নিয়ম শোনো») la porto in vista
  useEffect(() => {
    if (!opened) return;
    const el = document.getElementById("rule-" + c.id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [opened, c.id]);
  const setOpen = (v: boolean) => (onToggle ? onToggle() : setOpenLocal(v));
  const hasCheck = !!(RULE_QUIZ as Record<string, RuleQ[]>)[c.id];
  const st = useStore().checks[c.id];
  const pct = st && st.n ? Math.round((st.r / st.n) * 100) : null;
  return (
    <Card className="!p-2.5">
      <div className="flex items-start gap-2.5">
        <button onClick={onPlay} aria-label={playing ? "Pausa" : "Ascolta il capitolo"}
          className={`press w-11 h-11 shrink-0 rounded-full grid place-items-center ${playing ? "bg-[#FFC800] text-[#0b1220]" : "bg-[#58CC02] text-white"}`}>
          {playing ? (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg>
          )}
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#58CC02] bg-[#eef4ff] rounded px-1.5 py-[1px]">{c.tag}</span>
            <span className="text-[10px] text-[#B8B8B8] tnum ml-auto">{c.dur}</span>
          </div>
          <div className="mt-1 text-[13px] font-[Hind_Siliguri,ui-sans-serif] font-bold text-[#3C3C3C] leading-snug">{c.bn}</div>
          <div className="text-[11.5px] text-[#AFAFAF] leading-snug">{c.it}</div>
          <div className="mt-1 flex flex-wrap gap-1">
            {c.words.map((w) => (
              <button key={w} onClick={() => speak(w, "it-IT")} title="উচ্চারণ (italiano)"
                className="press text-[10.5px] rounded-full bg-[#F7F7F7] border border-[#e0eee8] text-[#58CC02] px-1.5 py-[1px]">🔊 {w}</button>
            ))}
          </div>
          <div className="mt-1 text-[11px] leading-[1.5] text-[#4B4B4B] font-[Hind_Siliguri,ui-sans-serif]">{c.txt}</div>
            {go && RULE_TOPICS[c.id] && (
              <div className="mt-1.5 flex flex-wrap gap-1">
                {RULE_TOPICS[c.id].slice(0, 2).map((t) => (
                  <button key={t} onClick={() => go("gov", { topic: t, n: 10 })}
                    className="press text-[10.5px] font-bold rounded-full bg-[#eef4ff] border border-[#CFEFB4] text-[#58CC02] px-2 py-[3px]">
                    ▶ ১০টি প্রশ্ন · {topicName(t).bn}
                  </button>
                ))}
                {hasCheck && (
                  <button onClick={() => setOpen(!open)}
                    className={`press text-[10.5px] font-bold rounded-full border px-2 py-[3px] ${open ? "bg-[#8a6a12] text-white border-[#8a6a12]" : "bg-[#FFF8E1] border-[#F0E0B8] text-[#8a6a12]"}`}>
                    ✔ ৩টা চেক প্রশ্ন
                    {pct !== null && (
                      <span className={`ml-1 rounded-full px-1 text-[9.5px] tnum ${pct >= 67 ? "bg-[#D7FFB8] text-[#58CC02]" : "bg-[#FFDFE0] text-[#D33131]"}`}>{pct}%</span>
                    )}
                  </button>
                )}
                {(() => {
                  const ch = MAESTRO.find((m) => (m.topics || []).some((t) => (RULE_TOPICS[c.id] || []).includes(t)));
                  if (!ch) return null;
                  return (
                    <button onClick={() => go("maestro", { cap: ch.id })}
                      className="press text-[10.5px] font-bold rounded-full bg-[#eef4fb] border border-[#cfe0f2] text-[#58CC02] px-2 py-[3px]">🎬 পাঠ</button>
                  );
                })()}
              </div>
            )}
            {go && c.topics && c.topics.length > 0 && !RULE_TOPICS[c.id] && (
            <div className="mt-1.5 flex flex-wrap gap-1">
              {c.topics.slice(0, 2).map((t) => (
                <button key={t} onClick={() => go("gov", { topic: t, n: 10 })}
                  className="press text-[10.5px] font-bold rounded-full bg-[#eef4ff] border border-[#CFEFB4] text-[#58CC02] px-2 py-[3px]">
                  ▶ {t}. {topicName(t).bn} · ১০ প্রশ্ন
                </button>
              ))}
              {hasCheck && (
                <button onClick={() => setOpen(!open)}
                  className={`press text-[10.5px] font-bold rounded-full border px-2 py-[3px] ${open ? "bg-[#8a6a12] text-white border-[#8a6a12]" : "bg-[#FFF8E1] border-[#F0E0B8] text-[#8a6a12]"}`}>
                  ✔ ৩টা চেক প্রশ্ন
                  {pct !== null && (
                    <span className={`ml-1 rounded-full px-1 text-[9.5px] tnum ${pct >= 67 ? "bg-[#D7FFB8] text-[#58CC02]" : "bg-[#FFDFE0] text-[#D33131]"}`}>{pct}%</span>
                  )}
                </button>
              )}
            </div>
          )}
          {open && hasCheck && <RuleCheck id={c.id} />}
        </div>
      </div>
    </Card>
  );
}

export default function Maestro({ go }: { go: Go }) {
  const st = usePlayer();
  const store = useStore();
  // arrivo da un quiz («নিয়ম শোনো»): apro direttamente la scheda della regola
  const [open, setOpen] = useState<string | null>(() => {
    const r = nav.params.rule;
    if (r && MAESTRO_RULES.some((x) => x.id === r)) { nav.params = {}; return r; }
    return null;
  });
  const [tab, setTab] = useState<"capitoli" | "regole">(open ? "regole" : "capitoli");
  // arrivo da una regola con «পাঠ»: apro il capitolo collegato e lo metto in play
  const capId = nav.params.cap ? String(nav.params.cap) : "";
  // arrivando dal quiz, la regola parte subito (una sola audio: il player ferma le altre)
  useEffect(() => {
    if (!capId) return;
    nav.params = {};
    const c = MAESTRO.find((x) => x.id === capId);
    if (c) player.play(c.src, c.bn, c.it, "capitolo");
    // eslint-disable-next-line
  }, []);
  useEffect(() => {
    if (!open) return;
    const r = MAESTRO_RULES.find((x) => x.id === open);
    if (r) player.play(r.src, r.bn, r.it, "regola");
    // eslint-disable-next-line
  }, []);
  const list: (MaestroCap | MaestroRule)[] = tab === "capitoli" ? MAESTRO : MAESTRO_RULES;
  const isPlaying = (c: MaestroCap | MaestroRule) => !!st.track && st.track.src === c.src && st.playing;
  const play = (c: MaestroCap | MaestroRule) => player.play(c.src, c.bn, c.it, tab === "capitoli" ? "capitolo" : "regola");
  return (
    <div className="space-y-3">
      <Back onClick={() => go("piu")}>আরও</Back>
      <Card className="!p-0 overflow-hidden">
        <div className="relative mesh grain px-4 pt-4 pb-3.5 text-white">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#d9f7e9]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFC800]" /> {MAESTRO_META.n} capitoli · {RULE_META.n} regole · bangla
          </div>
          <h1 className="mt-2 font-[system-ui,_-apple-system,_Segoe_UI,Roboto,Helvetica,Arial,sans-serif] text-[21px] font-extrabold leading-tight tracking-[-0.02em]">Il maestro</h1>
          <p className="text-[12px] text-[#a9d6c2] font-[Hind_Siliguri,ui-sans-serif]">
            একসাথে একটাই audio চলে — নতুনটা চাপলে আগেরটা নিজেই থেমে যায়
          </p>
        </div>
        <div className="flex gap-1.5 p-2">
          {([["capitoli", `অধ্যায় ${MAESTRO.length}`], ["regole", `নিয়ম ${MAESTRO_RULES.length}`]] as ["capitoli" | "regole", string][]).map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)}
              className={`press flex-1 rounded-full min-h-[36px] text-[12px] font-bold border font-[Hind_Siliguri,ui-sans-serif] ${tab === k ? "bg-[#58CC02] text-white border-[#58CC02]" : "bg-white text-[#4B4B4B] border-[#E5E5E5]"}`}>{l}</button>
          ))}
        </div>
      </Card>
      <Note>
        এই অডিওগুলো অ্যাপের জন্য তৈরি করা — <b>সরকারি নয়</b>। কিন্তু প্রতিটা ইতালিয়ান শব্দ (obbligo, precedenza, rotatoria)
        আসল উচ্চারণেই বলা হয়েছে। লেখাগুলো অ্যাপের নিজের ভাষায়।
      </Note>
      <button
        onClick={() => player.playAll(list.map((c) => ({ src: c.src, title: c.bn, sub: c.it, kind: tab === "capitoli" ? "capitolo" : "regola" })))}
        className="press w-full min-h-[46px] rounded-[14px] bg-[#58CC02] text-white text-[13px] font-bold flex items-center justify-center gap-2">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg>
        প্লে অল — {tab === "capitoli" ? `সব ${MAESTRO.length} অধ্যায়` : `সব ${MAESTRO_RULES.length} নিয়ম`} · {Math.round(list.reduce((a, c) => a + c.sec, 0) / 60)} মিনিট
      </button>
      {tab === "regole" && (() => {
        const st = store.checks;
        const rows = MAESTRO_RULES.map((r) => ({ id: r.id, bn: r.bn, it: r.it, s: st[r.id] })).filter((x) => x.s && x.s.n > 0);
        const weak = rows.filter((x) => x.s!.r / x.s!.n < 0.67).sort((a, b) => a.s!.r / a.s!.n - b.s!.r / b.s!.n);
        const strong = rows.filter((x) => x.s!.r / x.s!.n >= 0.1 + 0.66).length;
        if (!rows.length) return (
          <Note>
            এখনো কোনো চেক প্রশ্নের উত্তর দেওয়া হয়নি। নিচের যেকোনো নিয়মে <b>✔ ৩টা চেক প্রশ্ন</b> খুলে উত্তর দাও —
            ফলাফল এখানে জমা হবে, আর যেগুলো দুর্বল সেগুলো উপরে দেখাবে।
          </Note>
        );
        return (
          <Card className="!p-3">
            <div className="flex items-center gap-2">
              <Label it={weak.length ? "Le mie regole deboli" : "Regole controllate"} bn={weak.length ? "আমার দুর্বল নিয়ম" : "সব কন্ট্রোল ঠিক আছে"} />
              <span className="ml-auto text-[10.5px] text-[#B8B8B8] tnum">{rows.length}/{MAESTRO_RULES.length} নিয়ম চেক করা</span>
            </div>
            <div className="mt-1.5 space-y-1">
              {(weak.length ? weak : rows).slice(0, 6).map((x) => {
                const pct = Math.round((x.s!.r / x.s!.n) * 100);
                const isWeak = pct < 67;
                return (
                  <button key={x.id} onClick={() => player.play(MAESTRO_RULES.find((r) => r.id === x.id)!.src, x.bn, x.it, "regola")}
                    className={`press w-full flex items-center gap-2 text-left rounded-[10px] px-2 py-1.5 border ${isWeak ? "bg-[#FFF0F0] border-[#FFDFE0]" : "bg-[#f2f7ff] border-[#E3F6D2]"}`}>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11.5px] font-[Hind_Siliguri,ui-sans-serif] font-semibold text-[#3C3C3C] truncate">{x.bn}</span>
                      <span className="block text-[10px] text-[#B8B8B8] truncate">{x.it}</span>
                    </span>
                    <span className="text-[10.5px] text-[#B8B8B8] tnum shrink-0">{x.s!.r}/{x.s!.n}</span>
                    <span className={`text-[10.5px] font-bold rounded-full px-1.5 py-[1px] tnum shrink-0 ${pct >= 67 ? "bg-[#D7FFB8] text-[#58CC02]" : "bg-[#FFDFE0] text-[#D33131]"}`}>{pct}%</span>
                    <span className="text-[11px] text-[#58CC02] shrink-0">▶</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-1.5 text-[10.5px] text-[#AFAFAF] font-[Hind_Siliguri,ui-sans-serif]">
              {weak.length ? `যেগুলো ৬৭%-এর নিচে — সেগুলো আগে শোনো, তারপর আবার চেক দাও।` : `সব চেক করা নিয়ম ৬৭%-এর উপরে (${strong}টি)। ভালো এগোচ্ছো।`}
            </div>
          </Card>
        );
      })()}
      {tab === "regole" && (
        <Note>
          প্রতিটা নিয়মের নিচে <b>✔ ৩টা চেক প্রশ্ন</b> — বাংলায়, অ্যাপের নিজের লেখা। এগুলো <b>সরকারি প্রশ্ন নয়</b>;
          সরকারি হুবহু প্রশ্ন পেতে নিয়মের নিচের «১০ প্রশ্ন» বাটনে চাপ দাও। মোট {RULE_QUIZ_META.regole} নিয়ম · {RULE_QUIZ_META.domande} চেক প্রশ্ন।
        </Note>
      )}
      <Label it={tab === "capitoli" ? "Capitoli" : "Regole"} bn={tab === "capitoli" ? "অধ্যায়" : "নিয়ম"}
        right={<span className="text-[11px] text-[#B8B8B8] tnum">{Math.round((tab === "capitoli" ? MAESTRO_META.totSec : RULE_META.totSec) / 60)} min</span>} />
      <div className="space-y-2">
        {list.map((c) => (
          <div key={c.id} id={"rule-" + c.id}>
            <CapRow c={c} playing={isPlaying(c)} onPlay={() => play(c)} go={go}
              opened={open === c.id} onToggle={() => setOpen((o) => (o === c.id ? null : c.id))} />
            <audio src={c.src} preload="none" className="hidden" />
          </div>
        ))}
      </div>
      <Card>
        <Bi it="Come usarlo" bn="কীভাবে ব্যবহার করবে" />
        <div className="mt-1.5 text-[12.5px] leading-[1.6] text-[#4B4B4B] font-[Hind_Siliguri,ui-sans-serif]">
          ১. রোজ একটা অধ্যায় আর দুইটা নিয়ম শোনো — প্রতিটা ২০–৪৮ সেকেন্ড।<br />
          ২. গতি <b>০.৭৫×</b> করে আবার শোনো, তারপর <b>১×</b>।<br />
          ৩. শব্দের চিপে চাপ দিলে শুধু ইতালিয়ান শব্দটা শোনাবে — আর তখন বড় অডিও নিজেই থেমে যাবে।<br />
          ৪. শোনার পর «সরকারি Quiz»-এ ওই টপিকের ১০টা প্রশ্ন দাও।
        </div>
      </Card>
    </div>
  );
}
