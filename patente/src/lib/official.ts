// BANCA UFFICIALE — listato ministeriale A-B
// Fonte: Portale dell'Automobilista, file «210926_Conseguimento A-B italiano.pdf»
// (listato in uso per le prove di teoria delle patenti A1-A2-A-B1-B-B96-BE).
// Le 349 figure sono estratte dallo stesso PDF ufficiale (JPEG, ridimensionate a 160 px);
// le ultime 29 sono state recuperate a mano dai quiz che citavano il segnale senza immagine.
import { OFF_META, OFF_FIGS, OFF_ROWS } from "../data/official_bank";

export type OffQ = {
  id: string;     // numero domanda ufficiale (es. "18348")
  g: string;      // quesito ufficiale (es. "4005") — gruppo di affermazioni sulla stessa figura
  t: number;      // argomento 1–25 (dal titolo del quesito nel PDF)
  a: boolean;     // risposta corretta (VERO = true)
  q: string;      // testo italiano esatto
  f: number;      // indice figura (–1 = nessuna figura)
};

let cache: OffQ[] | null = null;

export function official(): OffQ[] {
  if (cache) return cache;
  cache = OFF_ROWS.split("\n").map((line) => {
    const tab = line.indexOf("\t");
    const head = line.slice(0, tab);
    const rest = line.slice(tab + 1);
    const t2 = rest.indexOf("\t");
    const t = parseInt(head.slice(0, 2), 10);
    const a = head[2] === "V";
    const f = parseInt(head.slice(3), 10);
    return { t, a, f, id: rest.slice(0, t2), q: rest.slice(t2 + 1), g: rest.slice(0, t2) };
  });
  return cache;
}

export const OFFICIAL_META = OFF_META;
export const figSrc = (i: number) => (i >= 0 ? "data:image/jpeg;base64," + OFF_FIGS[i] : "");

// numero di affermazioni per argomento
export const offCount = (topic: number) => official().filter((q) => q.t === topic).length;
