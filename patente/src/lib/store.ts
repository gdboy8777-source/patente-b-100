import { QUESTIONS } from "./questions";
import { useSyncExternalStore } from "react";

export const KEY = "patenteB_v1";
export const BOX_DAYS = [0, 1, 3, 7, 16];

export type State = {
  start: string;
  done: Record<string, boolean>;
  signs: Record<string, boolean>;
  topic: Record<string, { c: number; n: number }>;
  leitner: Record<string, { box: number; due: string }>;
  vocab: Record<string, boolean>;
  simDone: Record<string, boolean>;
  carDone: Record<string, boolean>;
  sfx: boolean;
  sfxVol: number;
  wrong: string[];
  mock: { date: string; score: number; errors: number }[];
};

export const todayStr = (d = new Date()) => {
  const z = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
};
export const addDays = (s: string, n: number) => {
  const d = new Date(s + "T12:00:00"); d.setDate(d.getDate() + n); return todayStr(d);
};
const fresh = (): State => ({ start: todayStr(), done: {}, signs: {}, topic: {}, leitner: {}, vocab: {}, simDone: {}, carDone: {}, sfx: true, sfxVol: 0.5, wrong: [], mock: [] });

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...fresh(), ...JSON.parse(raw) };
  } catch { /* ignore */ }
  return fresh();
}
let state: State = load();
const subs = new Set<() => void>();
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* ignore */ } };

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
  if (typeof o !== "object" || !o || !o.start) throw new Error("bad");
  state = { ...fresh(), ...o }; persist(); subs.forEach((f) => f());
}
export function resetAll() { state = fresh(); persist(); subs.forEach((f) => f()); }

// Leitner: giusto → box+1 · sbagliato → box 1
export function leitnerAnswer(s: State, key: string, ok: boolean) {
  const cur = s.leitner[key]?.box ?? 0;
  const box = ok ? Math.min(4, cur + 1) : 1;
  s.leitner[key] = { box, due: addDays(todayStr(), BOX_DAYS[box]) };
}
export const VALID_IDS = new Set(QUESTIONS.map((q) => "q:" + q.id));
export const dueKeys = (s: State) =>
  Object.entries(s.leitner)
    .filter(([k, v]) => v.due <= todayStr() && k.split(":")[0] !== "q")   // domande: vedi dueQuestions()
    .map(([k]) => k);
export const dueQuestions = (s: State) =>
  Object.entries(s.leitner).filter(([k, v]) => k.startsWith("q:") && v.due <= todayStr()).map(([k]) => k.slice(2));
export const dayNumber = (s: State) => {
  const a = new Date(s.start + "T12:00:00").getTime(), b = new Date(todayStr() + "T12:00:00").getTime();
  return Math.max(1, Math.min(16, Math.round((b - a) / 86400000) + 1));
};
export const topicRate = (s: State, id: number) => { const t = s.topic[id]; return t && t.n > 0 ? t.c / t.n : null; };
