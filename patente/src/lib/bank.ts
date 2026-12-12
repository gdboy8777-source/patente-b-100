// Selettori per la banca ufficiale: mock, pratica per argomento, trappole, figure.
import { official, type OffQ } from "./official";
import { getState } from "./store";
import { RULE_TOPICS } from "../data/ruleQuiz";

export const shuffle = <T,>(a: T[]) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

/** 30 affermazioni casuali su tutto il listato — è così che funziona l'esame: estrazione casuale. */
export function buildMock(n = 30): OffQ[] {
  return shuffle(official()).slice(0, n);
}

/**
 * Ripartizione annunciata dal MIT con il listato 2024 (circolare 19281): 2 affermazioni
 * da 5, 12, 13, 17, 22 e 1 dagli altri 20 argomenti. NON è applicata all'esame in corso
 * (il listato 2024 non è ancora in esercizio): serve solo come esercizio "distribuito".
 */
export const QUOTA_DOUBLE = [5, 12, 13, 17, 22];
export function buildMockDistributed(): OffQ[] {
  const all = official(); const out: OffQ[] = [];
  for (let t = 1; t <= 25; t++) {
    const pool = shuffle(all.filter((q) => q.t === t));
    out.push(...pool.slice(0, QUOTA_DOUBLE.includes(t) ? 2 : 1));
  }
  return shuffle(out);
}

export const byTopic = (t: number) => official().filter((q) => q.t === t);
export const practice = (t: number, n: number) => shuffle(byTopic(t)).slice(0, n);

export const TRAP_RE = /\b(sempre|mai|nessun[oa]?|soltant[oi]|solo|tutti?|tutte?|soltanto|eccetto|salvo)\b/i;
export const trapPool = () => official().filter((q) => TRAP_RE.test(q.q));
export const traps = (n = 20) => shuffle(trapPool()).slice(0, n);
export const withFigure = (n = 20) => shuffle(official().filter((q) => q.f >= 0)).slice(0, n);

export function due(n = 20): OffQ[] {
  const s = getState();
  const ids = new Set(Object.entries(s.leitner).filter(([k, v]) => k.startsWith("q:") && v.due <= new Date().toISOString().slice(0, 10)).map(([k]) => k.slice(2)));
  const pool = official().filter((q) => ids.has(q.id));
  return shuffle(pool.length ? pool : official()).slice(0, n);
}

export function wrongOnly(): OffQ[] {
  const s = getState();
  return official().filter((q) => s.wrong.includes(q.id));
}

/** drill: prima gli errori, poi gli argomenti deboli, poi quello che non hai mai visto. */
export function smart(n = 20): OffQ[] {
  const s = getState();
  const all = official();
  const seen = new Set(Object.keys(s.leitner).filter((k) => k.startsWith("q:")).map((k) => k.slice(2)));
  const score = (q: OffQ) => {
    let v = 0;
    const m = s.mistakes[q.id];
    if (m) v += 6 + Math.min(4, m.n);
    const t = s.topic[String(q.t)];
    const r = t && t.n >= 3 ? t.c / t.n : null;
    if (r !== null) v += (1 - r) * 5;
    if (!seen.has(q.id)) v += 1.2;
    return v + Math.random() * 1.5;
  };
  return all.slice().sort((a, b) => score(b) - score(a)).slice(0, n);
}

/** «Domande mai viste»: quelle che non hanno mai avuto un tentativo (idea dall'app di riferimento). */
export function neverSeen(n = 20): OffQ[] {
  const s = getState();
  const seen = new Set(Object.keys(s.leitner).filter((k) => k.startsWith("q:")).map((k) => k.slice(2)));
  Object.keys(s.mistakes).forEach((id) => seen.add(id));
  return shuffle(official().filter((q) => !seen.has(q.id))).slice(0, n);
}

/** Quante affermazioni non sono mai state viste (per mostrarlo nel menu). */
export function neverSeenCount(): number {
  const s = getState();
  const seen = new Set(Object.keys(s.leitner).filter((k) => k.startsWith("q:")).map((k) => k.slice(2)));
  Object.keys(s.mistakes).forEach((id) => seen.add(id));
  return official().filter((q) => !seen.has(q.id)).length;
}

/** Regola del maestro più adatta a un argomento ufficiale (per il tasto «নিয়ম শোনো»). */
export function ruleForTopic(t: number): string {
  const hit = Object.entries(RULE_TOPICS).find(([, ts]) => ts.includes(t));
  return hit ? hit[0] : "r1";
}
