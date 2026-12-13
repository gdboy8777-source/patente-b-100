import { useSyncExternalStore } from "react";

export const KEY = "patenteB_v2";
export const OLD_KEY = "patenteB_v1";   // schema della versione precedente: migrato, mai cancellato
export const BOX_DAYS = [0, 1, 3, 7, 16];

export type Mistake = {
  id: string;        // id domanda ufficiale
  at: string;        // ISO date
  my: boolean | null; // risposta data
  t: number;         // argomento
  n: number;         // quante volte sbagliata
};

export type MockRes = { date: string; score: number; errors: number; blank: number; secs: number; official: true };

export type State = {
  v: 2;
  start: string;
  tour: boolean;                 // tour già visto
  done: Record<string, boolean>; // "lesson:3" o "task:d3t1"
  signs: Record<string, boolean>;
  topic: Record<string, { c: number; n: number }>;
  leitner: Record<string, { box: number; due: string }>;
  vocab: Record<string, boolean>;
  simDone: Record<string, boolean>;
  carDone: Record<string, boolean>;
  sfx: boolean;
  sfxVol: number;
  wrong: string[];               // id domande ufficiali sbagliate (in ordine)
  mistakes: Record<string, Mistake>;
  mock: MockRes[];
  verified: Record<string, boolean>; // "official:<id>" letta e capita
  checks: Record<string, { r: number; n: number; last: string }>; // mini-check per regola: giuste, totali, data
  // «Correggi domanda per domanda»: una riga per ogni risposta data in pratica (non nel mock).
  log: { id: string; d: string; ok: boolean }[];
  // Preferenze schermo: tema scuro, testo facilitato (DSA), promemoria di studio.
  ui: { dark: boolean; easy: boolean; alert: string; fix: boolean }; // alert = "HH:MM", "" = spento; fix = «Correggi subito»
  // Gamification in stile Duolingo: serie di giorni, obiettivo giornaliero, XP.
  streak: { n: number; last: string; best: number };
  goal: number;         // XP al giorno (10 = 5 domande, 20 = 10, 30 = 15, 50 = 25)
  xp: number;           // XP totali
};

export const todayStr = (d = new Date()) => {
  const z = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
};
export const addDays = (s: string, n: number) => {
  const d = new Date(s + "T12:00:00"); d.setDate(d.getDate() + n); return todayStr(d);
};

const fresh = (): State => ({
  v: 2, start: todayStr(), tour: false, done: {}, signs: {}, topic: {}, leitner: {},
  vocab: {}, simDone: {}, carDone: {}, sfx: true, sfxVol: 0.5, wrong: [], mistakes: {}, mock: [], verified: {}, checks: {}, log: [],
  ui: { dark: false, easy: false, alert: "", fix: true },
  streak: { n: 0, last: "", best: 0 }, goal: 20, xp: 0,
});

/** Migra lo schema vecchio (patenteB_v1) senza perdere nulla. */
export function migrate(o: any): State {
  const f = fresh();
  if (!o || typeof o !== "object") return f;
  const out: State = { ...f };
  if (typeof o.start === "string" && /^\d{4}-\d{2}-\d{2}$/.test(o.start)) out.start = o.start;
  for (const k of ["signs", "topic", "leitner", "vocab", "simDone", "carDone", "done", "checks"] as const) {
    if (o[k] && typeof o[k] === "object") (out as any)[k] = o[k];
  }
  if (Array.isArray(o.wrong)) out.wrong = o.wrong.map(String);
  if (Array.isArray(o.log)) out.log = o.log.filter((x: any) => x && typeof x.id === "string").slice(-4000);
  if (Array.isArray(o.mock)) out.mock = o.mock.filter((m: any) => m && typeof m.errors === "number").map((m: any) => ({
    date: String(m.date || todayStr()), score: Number(m.score ?? 30 - m.errors), errors: Number(m.errors),
    blank: 0, secs: 0, official: true as const,
  }));
  if (o.ui && typeof o.ui === "object") {
    out.ui = { dark: !!o.ui.dark, easy: !!o.ui.easy, alert: typeof o.ui.alert === "string" && /^\d{2}:\d{2}$/.test(o.ui.alert) ? o.ui.alert : "", fix: o.ui.fix !== false };
  }
  if (o.streak && typeof o.streak === "object") {
    out.streak = { n: Math.max(0, Number(o.streak.n) || 0), last: typeof o.streak.last === "string" ? o.streak.last : "", best: Math.max(0, Number(o.streak.best) || 0) };
  }
  if (typeof o.goal === "number" && o.goal > 0) out.goal = o.goal;
  if (typeof o.xp === "number" && o.xp >= 0) out.xp = o.xp;
  if (typeof o.sfx === "boolean") out.sfx = o.sfx;
  if (typeof o.sfxVol === "number") out.sfxVol = o.sfxVol;
  // le domande erano "q0001…": la banca è cambiata, gli id vecchi non esistono più.
  // Restano nel backup (campo legacy) ma non inquinano il nuovo elenco errori.
  if (o.wrong && o.wrong.length) out.done["legacy:wrong"] = true;
  return out;
}

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { const o = JSON.parse(raw); if (o && o.v === 2) return { ...fresh(), ...o }; return migrate(o); }
    const old = localStorage.getItem(OLD_KEY);
    if (old) {
      const m = migrate(JSON.parse(old));
      // riscrive subito nel nuovo schema: la vecchia chiave NON viene toccata
      try { localStorage.setItem(KEY, JSON.stringify(m)); } catch { /* quota */ }
      return m;
    }
  } catch { /* storage rotto o JSON malformato: si riparte senza cancellare nulla */ }
  return fresh();
}
let state: State = load();
const subs = new Set<() => void>();
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* quota o private mode */ } };

export const getState = () => state;
export function update(fn: (s: State) => State | void) {
  const copy: State = JSON.parse(JSON.stringify(state));
  const r = fn(copy);
  state = (r || copy) as State; persist(); subs.forEach((f) => f());
}
export function useStore(): State {
  return useSyncExternalStore((cb) => { subs.add(cb); return () => subs.delete(cb); }, getState);
}
export function exportJson() { return JSON.stringify(state, null, 2); }
export function importJson(txt: string) {
  const o = JSON.parse(txt);
  if (typeof o !== "object" || !o) throw new Error("bad");
  if (o.v === 2) { state = { ...fresh(), ...o }; }
  else { if (!o.start) throw new Error("bad"); state = migrate(o); }
  persist(); subs.forEach((f) => f());
}
export function resetAll() { state = fresh(); persist(); subs.forEach((f) => f()); }

/** XP guadagnati oggi (1 per risposta giusta). */
export const xpToday = (s: State) => s.log.filter((x) => x.d === todayStr() && x.ok).length;

/** Aggiorna la serie di giorni: chiamata a ogni risposta. */
export function bumpStreak(s: State) {
  const t = todayStr();
  if (s.streak.last === t) return;
  const y = addDays(t, -1);
  s.streak.n = s.streak.last === y ? s.streak.n + 1 : 1;
  s.streak.last = t;
  s.streak.best = Math.max(s.streak.best, s.streak.n);
}

/** Registra una risposta «giocata»: XP + serie. */
export function award(id: string, ok: boolean) {
  update((s) => {
    s.log.push({ id, d: todayStr(), ok });
    if (s.log.length > 4000) s.log = s.log.slice(-4000);
    if (ok) s.xp += 1;
    bumpStreak(s);
  });
}

/** Imposta una preferenza schermo (tema / testo facilitato / promemoria). */
export function setUI(patch: Partial<State["ui"]>) {
  update((s) => { s.ui = { ...fresh().ui, ...s.ui, ...patch }; });
}

/** Quante risposte oggi (per il promemoria). */
export const answeredToday = (s: State) => s.log.filter((x) => x.d === todayStr()).length;

/** Aggiunge una risposta al registro «domanda per domanda» (solo pratica). */
export function logAnswer(id: string, ok: boolean) {
  // XP e serie si muovono insieme al registro risposte
  award(id, ok);
}

/** Registra una risposta del mini-check di una regola (r = id regola, ok = giusta). */
export function recordCheck(r: string, ok: boolean) {
  update((s) => {
    const c = s.checks[r] || { r: 0, n: 0, last: "" };
    s.checks[r] = { r: c.r + (ok ? 1 : 0), n: c.n + 1, last: todayStr() };
  });
}

export function leitnerAnswer(s: State, key: string, ok: boolean) {
  const cur = s.leitner[key]?.box ?? 0;
  const box = ok ? Math.min(4, cur + 1) : 1;
  s.leitner[key] = { box, due: addDays(todayStr(), BOX_DAYS[box]) };
}

export function recordAnswer(s: State, id: string, t: number, ok: boolean, my: boolean | null) {
  const tt = s.topic[t] || { c: 0, n: 0 };
  tt.n++; if (ok) tt.c++;
  s.topic[t] = tt;
  leitnerAnswer(s, "q:" + id, ok);
  const prev = s.mistakes[id];
  if (!ok) {
    s.mistakes[id] = { id, at: new Date().toISOString(), my, t, n: (prev?.n ?? 0) + 1 };
    if (!s.wrong.includes(id)) s.wrong.push(id);
  } else {
    if (prev) { prev.n = Math.max(1, prev.n); }
    s.wrong = s.wrong.filter((w) => w !== id);
  }
}

export const dueQuestions = (s: State) =>
  Object.entries(s.leitner).filter(([k, v]) => k.startsWith("q:") && v.due <= todayStr()).map(([k]) => k.slice(2));
export const dayNumber = (s: State) => {
  const a = new Date(s.start + "T12:00:00").getTime(), b = new Date(todayStr() + "T12:00:00").getTime();
  return Math.max(1, Math.round((b - a) / 86400000) + 1);
};
export const topicRate = (s: State, id: number) => { const t = s.topic[String(id)]; return t && t.n > 0 ? t.c / t.n : null; };
export const lessonDone = (s: State, n: number) => !!s.done["lesson:" + n];
