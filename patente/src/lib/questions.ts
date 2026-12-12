import { Q1 } from "../data/q1";
import { Q2 } from "../data/q2";
import { Q3 } from "../data/q3";
import { Q4 } from "../data/q4";
import { Q5 } from "../data/q5";

export type Question = { id: string; t: number; q: string; bn: string; a: boolean; ref: string; why: string; bnWhy: string };

export const QUESTIONS: Question[] = (() => {
  const out: Question[] = []; let t = 0; let n = 1;
  for (const raw of [Q1, Q2, Q3, Q4, Q5].join("\n").split("\n")) {
    const l = raw.trim(); if (!l) continue;
    if (l.startsWith("## ")) { t = parseInt(l.slice(3), 10); continue; }
    const p = l.split("|"); if (p.length < 5) continue;
    // campo 4 = riferimento in italiano, campo 5 = "perché" in bengalese (vedi nota di formato in cima a q1.ts)
    out.push({ id: "q" + String(n++).padStart(4, "0"), t, a: p[0] === "1", q: p[1], bn: p[2], ref: p[3], why: p[3], bnWhy: p.slice(4).join("|") });
  }
  return out;
})();

const shuffle = <T,>(a: T[]) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export { shuffle };

// Mock: 30 domande — 2 da ciascun topic 5,12,13,17,22 e 1 dagli altri 20 topic
export function buildMock(): Question[] {
  const out: Question[] = [];
  for (let t = 1; t <= 25; t++) {
    const pool = shuffle(QUESTIONS.filter((q) => q.t === t));
    out.push(...pool.slice(0, [5, 12, 13, 17, 22].includes(t) ? 2 : 1));
  }
  return shuffle(out);
}
