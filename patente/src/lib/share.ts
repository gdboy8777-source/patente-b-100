// Condivisione di una spiegazione: link all'app + testo pronto.
// Tutto offline: nessun server, nessun dato personale inviato.
export const APP_URL = "https://gdboy8777-source.github.io/patente-b-100/public/patente-B-100-ULTIMATE.html";

export type ShareQ = { id: string; q: string; a: boolean; t: number };

export const questionLink = (id: string) => `${APP_URL}#q=${encodeURIComponent(id)}`;

export function shareText(x: ShareQ, topicName: string) {
  return [
    `Patente B · quesito #${x.id} (arg. ${x.t} ${topicName})`,
    x.q,
    `Risposta ufficiale: ${x.a ? "VERO" : "FALSO"}`,
    questionLink(x.id),
  ].join("\n");
}

/** Prova la condivisione di sistema, poi gli appunti, poi restituisce il testo. */
export async function shareQuestion(x: ShareQ, topicName: string): Promise<"share" | "copy" | "text"> {
  const text = shareText(x, topicName);
  const nav = navigator as any;
  if (nav.share) {
    try {
      await nav.share({ title: `Patente B · #${x.id}`, text, url: questionLink(x.id) });
      return "share";
    } catch { /* annullato o non disponibile */ }
  }
  try {
    await navigator.clipboard.writeText(text);
    return "copy";
  } catch { /* clipboard bloccata */ }
  return "text";
}

/** Legge `#q=12345` dall'indirizzo (link condiviso). */
export function hashQuestion(): string | null {
  const m = /[#&?]q=([^&]+)/.exec(location.hash || "");
  return m ? decodeURIComponent(m[1]) : null;
}
