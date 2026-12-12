// Lettore audio UNICO dell'app.
// Regola: esiste un solo elemento <audio>. Quando parte una traccia (capitolo, regola,
// parola italiana) la precedente viene fermata: due audio non suonano mai insieme.
// Riutilizzabile da tutte le viste e dalla barra in basso.
import { useEffect, useState } from "react";

export type Track = { src: string; title: string; sub?: string; kind?: "capitolo" | "regola" | "parola" };

type State = {
  track: Track | null;
  playing: boolean;
  t: number;
  dur: number;
  rate: number;
};

let el: HTMLAudioElement | null = null;
let state: State = { track: null, playing: false, t: 0, dur: 0, rate: 1 };
const subs = new Set<(s: State) => void>();
const emit = () => subs.forEach((f) => f({ ...state }));

let createdCount = 0;
function audio() {
  if (el) return el;
  createdCount++;
  el = new Audio();
  el.preload = "metadata";
  el.addEventListener("timeupdate", () => { state.t = el!.currentTime; emit(); });
  el.addEventListener("loadedmetadata", () => { state.dur = el!.duration || 0; emit(); });
  el.addEventListener("play", () => { state.playing = true; emit(); });
  el.addEventListener("pause", () => { state.playing = false; emit(); });
  el.addEventListener("ended", () => { state.playing = false; state.t = state.dur; emit(); });
  return el;
}

/** Ferma la voce di sintesi (parole italiane) e ogni altro suono parlato. */
function killSpeech() {
  try { window.speechSynthesis?.cancel(); } catch { /* ignore */ }
}

export const player = {
  play(src: string, title: string, sub?: string, kind: Track["kind"] = "capitolo") {
    const a = audio();
    killSpeech();
    // stessa traccia: play/pausa
    if (state.track && state.track.src === src) {
      if (a.paused) { a.play().catch(() => { }); } else { a.pause(); }
      return;
    }
    a.pause();
    a.src = src;
    a.playbackRate = state.rate;
    state = { ...state, track: { src, title, sub, kind }, playing: true, t: 0, dur: 0 };
    emit();
    a.play().catch(() => { state.playing = false; emit(); });
  },
  pause() { el?.pause(); },
  resume() { el?.play().catch(() => { }); },
  stop() { if (el) { el.pause(); el.currentTime = 0; } state = { ...state, playing: false, t: 0 }; emit(); },
  seek(sec: number) { if (el) { el.currentTime = sec; } },
  rate(r: number) { state.rate = r; if (el) el.playbackRate = r; emit(); },
  isSame(src: string) { return !!state.track && state.track.src === src && state.playing; },
  get() { return { ...state }; },
  /** diagnostica: c'è UN solo elemento audio e dice se sta suonando */
  debug() {
    return {
      created: createdCount,
      elements: createdCount,
      sounding: el && !el.paused && !el.ended ? 1 : 0,
      src: el?.src?.slice(0, 32) || "",
      track: state.track ? { kind: state.track.kind, title: state.track.title } : null,
    };
  },
  /** usato da speak(): la voce di sintesi non deve sovrapporsi all'audio del maestro */
  stopForSpeech() { if (el && !el.paused) el.pause(); killSpeech(); },
  subscribe(f: (s: State) => void) { subs.add(f); return () => { subs.delete(f); }; },
};

export function usePlayer() {
  const [s, setS] = useState<State>(player.get());
  useEffect(() => player.subscribe(setS), []);
  return s;
}
