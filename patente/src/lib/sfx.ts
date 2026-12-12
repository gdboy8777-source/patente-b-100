import { getState, update } from "./store";

let ctx: AudioContext | null = null;
const reduce = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function ac() {
  if (!ctx) { const C = (window as any).AudioContext || (window as any).webkitAudioContext; if (!C) return null; ctx = new C(); }
  if (ctx!.state === "suspended") ctx!.resume();
  return ctx;
}
function tone(c: AudioContext, f: number, t0: number, dur: number, type: OscillatorType = "sine", vol = 0.2, f2?: number) {
  const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t0);
  if (f2) o.frequency.linearRampToValueAtTime(f2, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol * getState().sfxVol * 2, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(c.destination); o.start(t0); o.stop(t0 + dur + 0.02);
}
function noise(c: AudioContext, t0: number, dur: number, type: BiquadFilterType, freq: number, vol = 0.2) {
  const buf = c.createBuffer(1, Math.max(1, Math.floor(c.sampleRate * dur)), c.sampleRate); const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = c.createBufferSource(); s.buffer = buf; const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq;
  const g = c.createGain(); g.gain.setValueAtTime(vol * getState().sfxVol * 2, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  s.connect(f).connect(g).connect(c.destination); s.start(t0);
}
const S: Record<string, (c: AudioContext, t: number) => void> = {
  sfx_tap: (c, t) => tone(c, 880, t, 0.06),
  sfx_correct: (c, t) => { tone(c, 660, t, 0.12); tone(c, 990, t + 0.12, 0.18); },
  sfx_wrong: (c, t) => tone(c, 220, t, 0.3, "square", 0.12, 150),
  sfx_page: (c, t) => { noise(c, t, 0.08, "bandpass", 2000, 0.08); tone(c, 520, t, 0.08, "sine", 0.1); },
  sfx_sign_appear: (c, t) => tone(c, 523, t, 0.2, "sine", 0.2, 784),
  sfx_tick: (c, t) => tone(c, 1000, t, 0.02),
  sfx_timeup: (c, t) => { tone(c, 494, t, 0.2); tone(c, 440, t + 0.2, 0.2); tone(c, 392, t + 0.4, 0.35); },
  sfx_pass: (c, t) => [523, 659, 784, 1046].forEach((f, i) => tone(c, f, t + i * 0.12, 0.25)),
  sfx_click_indicator: (c, t) => { tone(c, 1200, t, 0.03); tone(c, 1200, t + 0.25, 0.03); },
  sfx_engine_start: (c, t) => tone(c, 60, t, 0.8, "sawtooth", 0.18, 120),
  sfx_brake: (c, t) => noise(c, t, 0.6, "highpass", 2500, 0.15),
  sfx_horn: (c, t) => { tone(c, 400, t, 0.25, "square", 0.1); tone(c, 400, t + 0.35, 0.25, "square", 0.1); },
  sfx_notify: (c, t) => { tone(c, 1046, t, 0.1); tone(c, 1046, t + 0.15, 0.1); },
};
export const SFX_NAMES = Object.keys(S);
export function sfx(name: string) {
  const s = getState(); if (!s.sfx || reduce()) return; const c = ac(); if (!c || !S[name]) return;
  try { S[name](c, c.currentTime + 0.01); } catch { /* ignore */ }
}
export function setSfx(on: boolean, vol?: number) { update((s) => { s.sfx = on; if (vol !== undefined) s.sfxVol = vol; }); }
export function speak(text: string, lang = "it-IT") {
  // IMPORTANTE: prima ferma l'audio del maestro (capitoli/regole) — mai due voci insieme.
  try { import("./player").then((m) => m.player.stopForSpeech()); } catch { /* ignore */ }
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang; u.rate = 0.9;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  } catch { /* ignore */ }
}
