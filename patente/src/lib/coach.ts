/**
 * Maestro Pizza — la guida che "rompe la quarta parete".
 * Analizza lo stato reale dello studente e decide cosa dire (e dove portarlo).
 */
import { QUESTIONS } from "./questions";
import { TOPICS, topicName } from "../data/core";
import { dueQuestions, topicRate, type State } from "./store";

export type CoachAction = { it: string; bn: string; go: string; params?: Record<string, any> };

export type CoachLine = {
  mood: "wink" | "wave" | "think" | "cheer" | "point";
  it: string;
  bn: string;
  actions: CoachAction[];
  clip?: "benvenuto" | "esame" | "piano" | "domanda" | "simulazione" | "esameday" | "finale";
};

const seenClip = (s: State, id: string) => !!s.done["clip:" + id];

export function coachLine(s: State, day: number, where: string, alt = 0): CoachLine {
  const base = coachLineBase(s, day, where);
  if (alt <= 0) return base;
  const extra = ALT(s, day);
  return extra[(alt - 1) % extra.length] || base;
}

function coachLineBase(s: State, day: number, where: string): CoachLine {
  const answered = Object.values(s.topic).reduce((a, t) => a + t.n, 0);
  const wrong = s.wrong.length;
  const mocks = s.mock;
  const last = mocks[mocks.length - 1];
  const due = dueQuestions(s).length;
  const weak = TOPICS.map((t) => ({ t, r: topicRate(s, t.id), n: s.topic[t.id]?.n ?? 0 }))
    .filter((x) => x.r !== null && x.r < 0.55 && x.n >= 3)
    .sort((a, b) => a.r! - b.r!)[0];

  // 1. prima volta: benvenuto
  if (!seenClip(s, "benvenuto"))
    return {
      mood: "wave",
      it: "Ehi, sono io: Maestro Pizza. Non sei da solo — ti guardo mentre studi (sul serio, leggo i tuoi dati qui nell'app).",
      bn: "এই যে আমি — মাস্ট্রো পিৎজা। তুমি একা নও; অ্যাপের ভেতরে তোমার অগ্রগতি দেখে আমি পরামর্শ দিই।",
      actions: [{ it: "Iniziamo", bn: "শুরু করি", go: "lezioni" }],
      clip: "benvenuto",
    };

  // 2. mock appena fatto
  if (last) {
    const fresh = s.mock.length > 0;
    if (fresh && last.errors > 3)
      return {
        mood: "wink",
        it: `L'ultima simulazione: ${last.errors} errori. Respira: andiamo a rivedere gli errori, non a rifare tutto.`,
        bn: `শেষ মকে ${last.errors}টি ভুল। চিন্তা নেই — আগে ভুলগুলো দেখি, সব নতুন করে পড়া লাগবে না।`,
        actions: [
          { it: "Ripassa gli errori", bn: "ভুল দেখো", go: "quiz", params: { drill: true } },
          { it: "Un mock nuovo", bn: "আবার মক", go: "quiz", params: { mock: true } },
        ],
      };
    if (fresh && last.errors <= 3)
      return {
        mood: "cheer",
        it: `${30 - last.errors}/30. Così si fa! Ti manca solo la costanza: altri 4 mock uguali e sei pronto.`,
        bn: `${30 - last.errors}/৩০ — একদম ঠিক পথে! আর ৪টি ভালো মক হলেই প্রস্তুত।`,
        actions: [{ it: "Altro mock", bn: "আরেক মক", go: "quiz", params: { mock: true } }],
      };
  }

  // 3. errori accumulati
  if (wrong >= 8)
    return {
      mood: "think",
      it: `${wrong} domande sbagliate in coda: le rivediamo adesso, finché sono fresche.`,
      bn: `${wrong}টি ভুল জমেছে — এখনই দেখে নাও, মনে তাজা থাকতে।`,
      actions: [{ it: `Ripassa ${wrong}`, bn: "এখনই", go: "quiz", params: { drill: true } }],
    };

  // 4. tema rosso
  if (weak)
    return {
      mood: "point",
      it: `Il tuo punto debole è «${topicName(weak.t.id).it}» (${Math.round(weak.r! * 100)}%). Quindici domande lì e lo sistemi.`,
      bn: `দুর্বল জায়গা: «${topicName(weak.t.id).bn}» (${Math.round(weak.r! * 100)}%)। ১৫টি প্রশ্ন দিলেই ঠিক হয়ে যাবে।`,
      actions: [{ it: "Allenati lì", bn: "সেটাই করি", go: "quiz", params: { topic: weak.t.id, n: 15 } }],
    };

  // 5. ripasso in scadenza
  if (due >= 10)
    return {
      mood: "wave",
      it: `${due} domande da ripassare oggi: 10 minuti e la memoria resta fresca.`,
      bn: `আজ ${due}টি প্রশ্ন রিপাস করা দরকার — ১০ মিনিটেই হয়ে যাবে।`,
      actions: [{ it: "Ripasso intelligente", bn: "রিপাস", go: "quiz", params: { smart: true, n: 20 } }],
    };

  // 6. non ha mai fatto un mock
  if (mocks.length === 0 && answered < 20)
    return {
      mood: "wave",
      it: "Prima le basi: 10 domande facili, poi ti mostro com'è davvero l'esame.",
      bn: "আগে বেসিক: ১০টি সহজ প্রশ্ন, তারপর আসল পরীক্ষার মতো একটা মক।",
      actions: [
        { it: "10 domande", bn: "১০ প্রশ্ন", go: "quiz", params: { topic: day <= 2 ? 2 : 1, n: 10 } },
        { it: "Come funziona l'esame", bn: "পরীক্ষার নিয়ম", go: "lezioni" },
      ],
    };

  // 7. giorno avanzato senza mock
  if (mocks.length === 0)
    return {
      mood: "cheer",
      it: "Ormai conosci le regole: è il momento del primo mock. Ti dico io com'è andata.",
      bn: "নিয়মগুলো এখন জানা — এবার প্রথম মক দাও। ফল আমি বলব।",
      actions: [{ it: "Primo mock", bn: "প্রথম মক", go: "quiz", params: { mock: true } }],
    };

  // 8. contesto: dove siamo
  if (where === "segnali")
    return {
      mood: "point",
      it: "I segnali sono metà dell'esame: tocca quelli che non riconosci, non scorrerli e basta.",
      bn: "সাইন পরীক্ষার অর্ধেক — না চেনা সাইনগুলোতে ট্যাপ করো, শুধু স্ক্রল কোরো না।",
      actions: [{ it: "Solo i non riconosciuti", bn: "না-চেনা সাইন", go: "segnali", params: { due: true } }],
    };

  // 9. default
  return {
    mood: "wave",
    it: `Giorno ${day}: un passo alla volta. Io resto qui a controllare che tu non salti i ripassi.`,
    bn: `দিন ${day}: এক ধাপ এক ধাপ। রিপাস যাতে না বাদ পড়ে — সেটা আমি খেয়াল রাখছি।`,
    actions: [
      { it: "Quiz di oggi", bn: "আজকের কুইজ", go: "quiz", params: { smart: true, n: 20 } },
      { it: "Guarda una lezione", bn: "লেসন", go: "lezioni" },
    ],
  };
}

export const coachStats = (s: State) => ({
  answered: Object.values(s.topic).reduce((a, t) => a + t.n, 0),
  total: QUESTIONS.length,
  mocks: s.mock.length,
  best: s.mock.length ? Math.min(...s.mock.map((m) => m.errors)) : null,
});

/** consigli alternativi (bottone «altro consiglio») */
function ALT(s: State, day: number): CoachLine[] {
  const answered = Object.values(s.topic).reduce((a, t) => a + t.n, 0);
  return [
    {
      mood: "wink",
      it: "Trucco da esaminatore: quando leggi «sempre», «mai», «solo», «nessuno» — fermati. Nel listato ministeriale quelle parole sono quasi sempre la trappola.",
      bn: "পরীক্ষকের টিপ: ‘সবসময়’, ‘কখনোই’, ‘শুধু’ শব্দ দেখলেই থামো — ওগুলোই প্রায় সবসময় ফাঁদ।",
      actions: [{ it: "Quiz con le trappole", bn: "ফাঁদ-কুইজ", go: "quiz", params: { smart: true, n: 20 } }, { it: "Guarda la lezione", bn: "লেসন", go: "lezioni" }],
    },
    {
      mood: "point",
      it: `I segnali valgono più domande di quanto pensi: nella banca ufficiale sono il gruppo più grosso. ${answered} risposte fatte finora.`,
      bn: "সরকারি ব্যাংকে সবচেয়ে বেশি প্রশ্ন সাইন থেকেই আসে — এখন পর্যন্ত তুমি " + answered + "টি উত্তর দিয়েছ।",
      actions: [{ it: "Flashcard segnali", bn: "সাইন কার্ড", go: "segnali" }],
    },
    {
      mood: "think",
      it: "Meglio 10 minuti ogni giorno che 3 ore la domenica: la memoria a lungo termine si costruisce con i ripassi (Leitner), non con le maratone.",
      bn: "রবিবার ৩ ঘণ্টার চেয়ে প্রতিদিন ১০ মিনিট ভালো — লাইটনার রিপাসেই স্মৃতি টেকে।",
      actions: [{ it: "Ripasso di oggi", bn: "আজকের রিপাস", go: "quiz", params: { smart: true, n: 20 } }],
    },
    {
      mood: "cheer",
      it: "Se sbagli, va bene: ogni errore che rivedi qui è un errore che non farai in Motorizzazione. È per questo che ti tengo la lista.",
      bn: "ভুল হলে সমস্যা নেই — এখানে যে ভুল রিভিশন করবে, পরীক্ষায় সেটা আর হবে না। তাই আমি লিস্ট রাখি।",
      actions: [{ it: "La mia lista errori", bn: "ভুলের লিস্ট", go: "quiz", params: { drill: true } }],
    },
    {
      mood: "wave",
      it: `Giorno ${day} di 16. Se salti un giorno non è un dramma: riprendi dal punto, non ricominciare da zero.`,
      bn: `১৬ দিনের মধ্যে দিন ${day}। একদিন বাদ পড়লেও সমস্যা নেই — যেখানে আছো সেখান থেকেই শুরু করো।`,
      actions: [{ it: "Il mio piano", bn: "প্ল্যান", go: "piano" }],
    },
    {
      mood: "point",
      it: "Il 3D serve a una cosa sola: riconoscere i comandi e i controlli del veicolo senza esitare. In prova pratica ti chiedono proprio quelli.",
      bn: "৩ডি গাড়ির কাজ একটাই — নিয়ন্ত্রক ও যন্ত্রাংশ চোখ বন্ধ করে চেনা; প্র্যাকটিক্যালে ঠিক এগুলোই জিজ্ঞাসা করে।",
      actions: [{ it: "Il veicolo 3D", bn: "গাড়ি ৩ডি", go: "car" }],
    },
  ];
}
