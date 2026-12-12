import { getState } from "./store";
import { Q1 } from "../data/q1";
import { Q2 } from "../data/q2";
import { Q3 } from "../data/q3";
import { Q4 } from "../data/q4";
import { Q5 } from "../data/q5";
import { Q6 } from "../data/q6";
import { Q7 } from "../data/q7";
import { Q8 } from "../data/q8";
import { Q9 } from "../data/q9";
import { Q10 } from "../data/q10";
import { Q11 } from "../data/q11";
import { Q12 } from "../data/q12";
import { Q13 } from "../data/q13";
import { Q14 } from "../data/q14";
import { Q15 } from "../data/q15";
import { Q16 } from "../data/q16";
import { Q17 } from "../data/q17";
import { Q18 } from "../data/q18";
import { Q19 } from "../data/q19";
import { Q20 } from "../data/q20";
import { Q21 } from "../data/q21";
import { Q22 } from "../data/q22";
import { Q23 } from "../data/q23";
import { Q24 } from "../data/q24";
import { Q25 } from "../data/q25";
import { Q26 } from "../data/q26";

export type Question = { id: string; t: number; q: string; bn: string; a: boolean; ref: string; why: string; bnWhy: string; fig?: string };

export const QUESTIONS: Question[] = (() => {
  const out: Question[] = []; let t = 0; let n = 1;
  for (const raw of [Q1, Q2, Q3, Q4, Q5, Q6, Q7, Q8, Q9, Q10, Q11, Q12, Q13, Q14, Q15, Q16, Q17, Q18, Q19, Q20, Q21, Q22, Q23, Q24, Q25, Q26].join("\n").split("\n")) {
    const l = raw.trim(); if (!l) continue;
    if (l.startsWith("## ")) { t = parseInt(l.slice(3), 10); continue; }
    const p = l.split("|");
    if (p[0] === "vis") { // domanda con figura: vis | italiano | bengali | riferimento | perché | idSegnale
      if (p.length < 6) continue;
      out.push({ id: "q" + String(n++).padStart(4, "0"), t, a: true, q: p[1], bn: p[2], ref: p[3], why: p[3], bnWhy: p[4], fig: p[5] });
      continue;
    }
    if (p.length < 5) continue;
    // campo 4 = riferimento in italiano, campo 5 = "perché" in bengalese (vedi nota di formato in cima a q1.ts)
    out.push({ id: "q" + String(n++).padStart(4, "0"), t, a: p[0] === "1", q: p[1], bn: p[2], ref: p[3], why: p[3], bnWhy: p.slice(4).join("|") });
  }
  return out;
})();

const shuffle = <T,>(a: T[]) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export { shuffle };

// Domande-trappola: contengono sempre / mai / solo / nessuno (le più temute all'esame)
// segnali (per le domande con figura)
import SIGNS_JSON from "../data/signs.json";
const SIGN_IMG: Record<string, string> = {};
(SIGNS_JSON as any[]).forEach((x) => { SIGN_IMG[x.id] = x.img || ""; });
export const figImg = (q: Question) => (q.fig ? SIGN_IMG[q.fig] || "" : "");
export const figAlt = (q: Question) => {
  const s = (SIGNS_JSON as any[]).find((x) => x.id === q.fig);
  return s ? s.it : "";
};

export const TRAP_RE = /\b(sempre|mai|nessun[oa]?|soltanto|solo)\b/i;
export function buildTraps(n = 20): Question[] {
  const pool = shuffle(QUESTIONS.filter((q) => TRAP_RE.test(q.q)));
  const rest = shuffle(QUESTIONS.filter((q) => !TRAP_RE.test(q.q)));
  return [...pool, ...rest].slice(0, n);
}
export const trapCount = () => QUESTIONS.filter((q) => TRAP_RE.test(q.q)).length;

// Mock: 30 domande — 2 da ciascun topic 5,12,13,17,22 e 1 dagli altri 20 topic
// Come nel listato ministeriale ~1 affermazione su 2 ha una figura: ne inseriamo 5 su 30.
const FIG_PER_MOCK = 5;
export function buildMock(): Question[] {
  const out: Question[] = [];
  for (let t = 1; t <= 25; t++) {
    const pool = shuffle(QUESTIONS.filter((q) => q.t === t));
    out.push(...pool.slice(0, [5, 12, 13, 17, 22].includes(t) ? 2 : 1));
  }
  return shuffle(out);
}

// variante usata dal quiz d'esame: 5 domande con figura + 25 senza
export function buildMockExam(): Question[] {
  const base = buildMock();
  const figs = shuffle(QUESTIONS.filter((q) => q.fig)).slice(0, FIG_PER_MOCK);
  const ids = new Set(figs.map((q) => q.id));
  const rest = base.filter((q) => !ids.has(q.id) && !q.fig).slice(0, 30 - FIG_PER_MOCK);
  return shuffle([...figs, ...rest]);
}

// Drill intelligente: pesca prima gli errori recenti, poi i topic con la resa più bassa,
// poi le carte Leitner in box 0–1, poi le domande mai viste.
export function buildSmart(n = 20): Question[] {
  const s = getState();
  const score = (q: Question) => {
    let v = 0;
    if (s.wrong.includes(q.id)) v += 6;
    const t = s.topic[q.t];
    const r = t && t.n >= 3 ? t.c / t.n : null;
    if (r !== null) v += (1 - r) * 5;
    const l = s.leitner["q:" + q.id];
    if (!l) v += 1.2; else if (l.box <= 1) v += 3;
    return v + Math.random() * 1.5;
  };
  return QUESTIONS.slice().sort((a, b) => score(b) - score(a)).slice(0, Math.min(n, QUESTIONS.length));
}
