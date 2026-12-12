// Voce del maestro: 4 capitoli audio (registrati per questa app) + voce di sistema per le parole.
// Tutto offline: gli MP3 sono data URI dentro il file HTML.
import { useEffect, useRef, useState } from "react";
import { MAESTRO, MAESTRO_META, type MaestroCap } from "../data/voiceMaestro";
import { speak } from "../lib/sfx";
import { Bi, Btn, Card, Label, Note } from "../lib/ui";
import type { Go } from "../lib/nav";

/* ---------------------------------------------------------------- util */
const mmss = (s: number) => {
  if (!isFinite(s) || s < 0) s = 0;
  const m = Math.floor(s / 60);
  return m + ":" + String(Math.floor(s % 60)).padStart(2, "0");
};

/* ------------------------------------------------ barra «in riproduzione» */
export function MaestroBar() {
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const [play, setPlay] = useState(false);
  const [t, setT] = useState(0);
  const [dur, setDur] = useState(0);
  const [rate, setRate] = useState(1);
  const a = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const el = new Audio();
    el.preload = "metadata";
    a.current = el;
    const onT = () => setT(el.currentTime);
    const onD = () => setDur(el.duration || 0);
    const onEnd = () => {
      if (idx < MAESTRO.length - 1) { setIdx(idx + 1); }
      else setPlay(false);
    };
    el.addEventListener("timeupdate", onT);
    el.addEventListener("loadedmetadata", onD);
    el.addEventListener("ended", onEnd);
    return () => {
      el.pause();
      el.removeEventListener("timeupdate", onT);
      el.removeEventListener("loadedmetadata", onD);
      el.removeEventListener("ended", onEnd);
    };
  }, [idx]);

  useEffect(() => {
    const el = a.current; if (!el) return;
    const c = MAESTRO[idx];
    el.src = c.src; el.playbackRate = rate;
    setT(0); setDur(c.sec);
    if (play) el.play().catch(() => setPlay(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  const toggle = () => {
    const el = a.current; if (!el) return;
    if (play) { el.pause(); setPlay(false); }
    else { el.playbackRate = rate; el.play().then(() => setPlay(true)).catch(() => setPlay(false)); }
  };
  const cap = MAESTRO[idx];

  return (
    <div className="fixed left-0 right-0 z-40 px-2 pointer-events-none" style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 74px)" }}>
      <div className="pointer-events-auto mx-auto max-w-[560px] rounded-[16px] border border-[#0b6b52]/25 bg-white/97 backdrop-blur shadow-[0_10px_30px_-12px_rgba(8,40,32,.45)]">
        <div className="flex items-center gap-2 px-2.5 py-2">
          <button onClick={toggle} aria-label={play ? "Pausa" : "Ascolta"}
            className="press w-10 h-10 shrink-0 rounded-full bg-[#0b6b52] text-white grid place-items-center">
            {play ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg>
            )}
          </button>
          <button onClick={() => setOpen(!open)} className="min-w-0 flex-1 text-left">
            <div className="flex items-center gap-1.5">
              <span className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#12a37c]">মাস্টার</span>
              <span className="text-[9.5px] text-[#8ba3ad] tnum">{idx + 1}/{MAESTRO.length}</span>
            </div>
            <div className="text-[12px] font-[Hind_Siliguri,ui-sans-serif] font-semibold text-[#0b1a24] truncate">{cap.bn}</div>
            <div className="mt-1 flex items-center gap-2">
              <span className="text-[10px] text-[#8ba3ad] tnum">{mmss(t)}</span>
              <div className="flex-1 h-[3px] rounded-full bg-[#e8f3ee] overflow-hidden">
                <div className="h-full rounded-full bg-[#12a37c]" style={{ width: `${dur ? Math.min(100, (t / dur) * 100) : 0}%` }} />
              </div>
              <span className="text-[10px] text-[#8ba3ad] tnum">{mmss(dur)}</span>
            </div>
          </button>
          <button onClick={() => setOpen(!open)} aria-label="Elenco capitoli"
            className={`press w-9 h-9 shrink-0 rounded-full grid place-items-center border ${open ? "bg-[#eaf7f1] border-[#bfe0d5] text-[#0b6b52]" : "bg-white border-[#e8f2ee] text-[#6b7f8d]"}`}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h10" /></svg>
          </button>
        </div>
        {open && (
          <div className="border-t border-[#eef5f2] max-h-[46vh] overflow-y-auto p-1.5">
            {MAESTRO.map((c, i) => (
              <button key={c.id} onClick={() => { setIdx(i); setPlay(true); setTimeout(() => a.current?.play().catch(() => { }), 60); }}
                className={`press w-full text-left rounded-[11px] px-2 py-1.5 flex items-center gap-2 ${i === idx ? "bg-[#f2faf6]" : "hover:bg-[#f7fbf9]"}`}>
                <span className={`w-6 h-6 rounded-full grid place-items-center text-[10px] font-bold shrink-0 ${i === idx ? "bg-[#0b6b52] text-white" : "bg-[#eef6f2] text-[#0b6b52]"}`}>{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11.5px] font-[Hind_Siliguri,ui-sans-serif] font-semibold text-[#0b1a24] truncate">{c.bn}</span>
                  <span className="block text-[10px] text-[#8ba3ad] truncate">{c.it}</span>
                </span>
                <span className="text-[10px] text-[#8ba3ad] tnum shrink-0">{c.dur}</span>
              </button>
            ))}
            <div className="flex items-center gap-1.5 px-1.5 py-1.5">
              <span className="text-[10px] text-[#8ba3ad]">গতি</span>
              {[0.75, 1, 1.25].map((r) => (
                <button key={r} onClick={() => { setRate(r); if (a.current) a.current.playbackRate = r; }}
                  className={`press rounded-full px-2 min-h-[26px] text-[10.5px] font-bold border ${rate === r ? "bg-[#0b6b52] text-white border-[#0b6b52]" : "bg-white text-[#4a6172] border-[#e2eeea]"}`}>{r}×</button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------- vista «Maestro» */
function CapRow({ c, onPlay, playing }: { c: MaestroCap; onPlay: () => void; playing: boolean }) {
  return (
    <Card className="!p-2.5">
      <div className="flex items-start gap-2.5">
        <button onClick={onPlay} aria-label={playing ? "Pausa" : "Ascolta il capitolo"}
          className={`press w-11 h-11 shrink-0 rounded-full grid place-items-center ${playing ? "bg-[#b7e64a] text-[#0b2a1f]" : "bg-[#0b6b52] text-white"}`}>
          {playing ? (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg>
          )}
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#12a37c] bg-[#eef7f2] rounded px-1.5 py-[1px]">{c.tag}</span>
            <span className="text-[10px] text-[#8ba3ad] tnum ml-auto">{c.dur}</span>
          </div>
          <div className="mt-1 text-[13px] font-[Hind_Siliguri,ui-sans-serif] font-bold text-[#0b1a24] leading-snug">{c.bn}</div>
          <div className="text-[11.5px] text-[#6b7f8d] leading-snug">{c.it}</div>
          <div className="mt-1 flex flex-wrap gap-1">
            {c.words.map((w) => (
              <button key={w} onClick={() => speak(w, "it-IT")} title="উচ্চারণ (italiano)"
                className="press text-[10.5px] rounded-full bg-[#f1f7f4] border border-[#e0eee8] text-[#0b6b52] px-1.5 py-[1px]">🔊 {w}</button>
            ))}
          </div>
          <div className="mt-1 text-[11px] leading-[1.5] text-[#4a6172] font-[Hind_Siliguri,ui-sans-serif]">{c.txt}</div>
        </div>
      </div>
    </Card>
  );
}

export default function Maestro({ go }: { go: Go }) {
  const [playing, setPlaying] = useState<number | null>(null);
  const a = useRef<HTMLAudioElement | null>(null);
  useEffect(() => () => { a.current?.pause(); }, []);
  const play = (i: number) => {
    if (!a.current) a.current = new Audio();
    const el = a.current;
    if (playing === i) { el.pause(); setPlaying(null); return; }
    el.src = MAESTRO[i].src;
    el.play().then(() => setPlaying(i)).catch(() => setPlaying(null));
    el.onended = () => setPlaying(null);
  };
  return (
    <div className="space-y-3">
      <Btn kind="sec" onClick={() => go("piu")}>‹ আরও</Btn>
      <Card className="!p-0 overflow-hidden">
        <div className="relative mesh grain px-4 pt-4 pb-3.5 text-white">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#d9f7e9]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#b7e64a]" /> {MAESTRO_META.n} capitoli · bangla
          </div>
          <h1 className="mt-2 font-[Outfit,ui-sans-serif] text-[21px] font-extrabold leading-tight tracking-[-0.02em]">Il maestro</h1>
          <p className="text-[12px] text-[#a9d6c2] font-[Hind_Siliguri,ui-sans-serif]">
            ইতালিয়ান শব্দগুলো ইতালিয়ান উচ্চারণে শোনো, গতি কমিয়ে, বারবার
          </p>
        </div>
      </Card>
      <Note>
        এই অডিওগুলো অ্যাপের জন্য তৈরি করা — সরকারি নয়। কিন্তু প্রতিটা ইতালিয়ান শব্দ (obbligo, precedenza, limite di velocità)
        আসল উচ্চারণেই বলা হয়েছে। লেখাগুলো অ্যাপের নিজের ভাষায়।
      </Note>
      <Label it="Capitoli" bn="অধ্যায়" right={<span className="text-[11px] text-[#8ba3ad] tnum">{Math.round(MAESTRO_META.totSec / 60)} min</span>} />
      <div className="space-y-2">
        {MAESTRO.map((c, i) => (
          <div key={c.id}>
            <CapRow c={c} playing={playing === i} onPlay={() => play(i)} />
            <audio src={c.src} preload="metadata" className="hidden" />
          </div>
        ))}
      </div>
      <Card>
        <Bi it="Come usarlo" bn="কীভাবে ব্যবহার করবে" />
        <div className="mt-1.5 text-[12.5px] leading-[1.6] text-[#4a6172] font-[Hind_Siliguri,ui-sans-serif]">
          ১. রোজ একটা অধ্যায় শোনো — মাত্র ৩৫–৪৮ সেকেন্ড।<br />
          ২. গতি <b>০.৭৫×</b> করে আবার শোনো, তারপর <b>১×</b>।<br />
          ৩. শব্দের চিপে চাপ দিলে শুধু ইতালিয়ান শব্দটা আলাদা করে শোনাবে।<br />
          ৪. শোনার পর «সরকারি Quiz»-এ ওই টপিকের ১০টা প্রশ্ন দাও।
        </div>
      </Card>
    </div>
  );
}
