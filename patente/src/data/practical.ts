// Area "প্র্যাকটিক্যাল": preparazione alla guida reale.
// Dati legali VERSIONATI: quando una norma cambia si aggiunge una nuova voce con le date,
// non si riscrive la storia. Stato al 11 dicembre 2026 (data di verifica nel report).

export type LegalItem = {
  id: string;
  it: string;            // regola in italiano semplice
  bn: string;            // stessa regola in bangla
  source: string;        // fonte primaria
  url: string;
  published: string;     // pubblicazione
  effective: string;     // entrata in vigore / efficacia
  status: "in-vigore" | "pubblicato-non-in-vigore" | "da-verificare";
  note?: string;
  noteBn?: string;
};

export const LEGAL: LegalItem[] = [
  {
    id: "esercitazioni-6h",
    it: "Per la patente B sono obbligatorie almeno 6 ore di esercitazioni di guida presso un'autoscuola, comprese guide notturne e in autostrada / strade extraurbane principali.",
    bn: "Patente B-র জন্য অটোস্কুওলায় অন্তত ৬ ঘণ্টা ড্রাইভিং প্র্যাকটিস বাধ্যতামূলক — তার মধ্যে রাতের ড্রাইভিং আর autostrada/extraurbana principale-এ ড্রাইভিং অন্তর্ভুক্ত।",
    source: "MIT — pagina «Conseguimento patente B»",
    url: "https://www.mit.gov.it/conseguimento-patente-b",
    published: "—",
    effective: "regola in vigore",
    status: "in-vigore",
    note: "Le ore si svolgono con l'istruttore: l'app non può certificarle.",
    noteBn: "এই ঘণ্টাগুলো ইন্সট্রাক্টরের সঙ্গে হয়; এই অ্যাপ সেটা সার্টিফাই করতে পারে না।",
  },
  {
    id: "dm294-8h",
    it: "Il DM 294/2025 prevede un programma di 8 ore di esercitazioni in moduli A, B, C e D.",
    bn: "DM 294/2025 একটি ৮ ঘণ্টার প্র্যাকটিস প্রোগ্রামের কথা বলে (মডিউল A, B, C, D)।",
    source: "MIT — DM 294 del 17/11/2025, art. 6",
    url: "https://mit.gov.it/normativa/decreto-ministeriale-n-294-del-17112025-guide-obbligatorie",
    published: "23/12/2025 (GU Serie Generale n. 297)",
    effective: "NON ancora efficace",
    status: "pubblicato-non-in-vigore",
    note: "L'art. 6 rinvia l'efficacia al decreto direttoriale che attiva la piattaforma di certificazione. Fino a quel decreto vale la regola delle 6 ore.",
    noteBn: "আর্টিকেল ৬ বলছে, সার্টিফিকেশন প্ল্যাটফর্মের ডিক্রি না এলে এই নিয়ম চালু হবে না। ততদিন ৬ ঘণ্টার নিয়মই প্রযোজ্য — তাই এই অ্যাপে ৮ ঘণ্টা «চালু নিয়ম» হিসেবে দেখানো হয় না।",
  },
  {
    id: "tentativi-teoria",
    it: "La prova di teoria si può tentare 2 volte in 6 mesi (almeno 30 giorni tra i due tentativi).",
    bn: "তত্ত্ব পরীক্ষা ৬ মাসে ২ বার দেওয়া যায় (দুই বারের মধ্যে অন্তত ৩০ দিন)।",
    source: "Portale dell'Automobilista — foglio rosa e prove d'esame",
    url: "https://www.ilportaledellautomobilista.it/web/portale-automobilista/foglio-rosa-e-prove-new",
    published: "—",
    effective: "regola in vigore",
    status: "in-vigore",
  },
  {
    id: "tentativi-pratica",
    it: "La prova pratica si può tentare 3 volte in 11 mesi; il foglio rosa vale 12 mesi.",
    bn: "প্র্যাকটিক্যাল পরীক্ষা ১১ মাসে ৩ বার; ফোলিও রোজা ১২ মাস বৈধ।",
    source: "Portale dell'Automobilista — foglio rosa e prove d'esame",
    url: "https://www.ilportaledellautomobilista.it/web/portale-automobilista/foglio-rosa-e-prove-new",
    published: "—",
    effective: "regola in vigore",
    status: "in-vigore",
  },
  {
    id: "esame-formato",
    it: "La prova di teoria è composta da 30 affermazioni vero/falso, 20 minuti, massimo 3 errori.",
    bn: "তত্ত্ব পরীক্ষা: ৩০টি সত্য/মিথ্যা উক্তি, ২০ মিনিট, সর্বোচ্চ ৩ ভুল।",
    source: "Portale dell'Automobilista — Quiz patente / DM 27/10/2021",
    url: "https://www.ilportaledellautomobilista.it/web/portale-automobilista/listati-quiz-patenti",
    published: "27/10/2021",
    effective: "in vigore dal 20/12/2021",
    status: "in-vigore",
  },
];

export type Step = { it: string; bn: string; tip: string };

export const PREDRIVE: Step[] = [
  { it: "Giro intorno al veicolo", bn: "গাড়ির চারপাশে একবার ঘুরে দেখো", tip: "gomme, ostacoli, bambini, perdite sotto il motore · টায়ার, বাধা, শিশু, তেল-পানির চিহ্ন" },
  { it: "Portiera e seduta", bn: "দরজা খুলে বসা — বাইরে থেকে দেখে, তারপর খোলো", tip: "apri con la mano destra: il corpo si gira e vede i ciclisti" },
  { it: "Posizione di guida", bn: "সিট ঠিক করা", tip: "frizione premuta a fondo = ginocchio leggermente piegato" },
  { it: "Poggiatesta", bn: "হেডরেস্ট সমান করা", tip: "il centro del poggiatesta all'altezza della nuca" },
  { it: "Specchietti", bn: "তিনটি আয়না ঠিক করা", tip: "interno + due laterali: 1/5 della vista alla tua auto" },
  { it: "Cintura", bn: "সিটবেল্ট বাঁধা", tip: "anche i passeggeri dietro · পেছনের যাত্রীরাও" },
  { it: "Spie e spie accese", bn: "ড্যাশবোর্ডের বাতি দেখো", tip: "le spie rosse devono spegnersi dopo l'avvio" },
  { it: "Freno a mano e folle", bn: "হ্যান্ডব্রেক আর নিউট্রাল গিয়ার", tip: "prima di accendere · ইঞ্জিন চালু করার আগে" },
];

export type Maneuver = { id: string; it: string; bn: string; steps: string[]; bnSteps: string[] };

export const MANOEUVRES: Maneuver[] = [
  {
    id: "partenza", it: "Partenza in sicurezza", bn: "নিরাপদে গাড়ি চালু করে রওনা",
    steps: ["Frizione a fondo, prima marcia", "Indicatore di sinistra", "Specchietti e angolo cieco (girati)", "Freno a mano giù, frizione dolcemente", "Raggiungi la velocità del flusso"],
    bnSteps: ["ক্লাচ পুরো চেপে প্রথম গিয়ার", "বাঁ দিকের ইন্ডিকেটর", "আয়না ও অন্ধ কোণে ঘাড় ঘুরিয়ে দেখা", "হ্যান্ডব্রেক নামাও, আলতো করে ক্লাচ ছাড়ো", "ট্রাফিকের গতিতে মিশে যাও"],
  },
  {
    id: "retromarcia", it: "Retromarcia in linea retta", bn: "সোজা পেছনে চালানো",
    steps: ["Fermati, folle, specchietti", "Retromarcia, guarda dietro girandoti", "Velocità al passo d'uomo", "Correzioni piccole e anticipate", "Fermati prima dell'ostacolo"],
    bnSteps: ["থমাও, নিউট্রাল, আয়না দেখা", "রিভার্স গিয়ার, ঘাড় ঘুরিয়ে পেছনে দেখা", "খুব ধীরে (পায়ে হাঁটার গতি)", "ছোট ছোট স্টিয়ারিং সংশোধন", "বাধার আগেই থামো"],
  },
  {
    id: "parcheggio", it: "Parcheggio in retromarcia", bn: "রিভার্স করে পার্কিং",
    steps: ["Passa oltre lo spazio", "Indicatore, poi retromarcia", "Sterza verso lo spazio quando il montante supera la linea", "Raddrizza dentro lo spazio", "Fermo, folle, freno a mano"],
    bnSteps: ["জায়গাটা একটু পেরিয়ে যাও", "ইন্ডিকেটর, তারপর রিভার্স", "মোড় ঘরের খুঁটিটা দাগ পেরোলে স্টিয়ারিং ঘোরাও", "ভেতরে সোজা করো", "থামো, নিউট্রাল, হ্যান্ডব্রেক"],
  },
  {
    id: "inversione", it: "Inversione di marcia a 3 tempi", bn: "তিন ধাপে ইউ-টার্ন",
    steps: ["Dove è permesso e sicuro", "Primo tempo: sterza a fondo a sinistra", "Retromarcia raddrizzando", "Terzo tempo: riparti", "Controlla sempre i pedoni"],
    bnSteps: ["যেখানে অনুমতি আছে আর নিরাপদ", "প্রথম ধাপ: বাঁয়ে পুরো স্টিয়ারিং", "রিভার্সে সোজা করা", "তৃতীয় ধাপ: রওনা", "পথচারী দেখতে থাকো"],
  },
  {
    id: "salita", it: "Partenza in salita", bn: "উঁচু রাস্তায় রওনা",
    steps: ["Freno a mano inserito", "Frizione al punto di stacco", "Acceleratore leggero", "Rilascia il freno a mano appena senti la spinta", "Non far spegnere il motore"],
    bnSteps: ["হ্যান্ডব্রেক ধরা", "ক্লাচ যেখানে গাড়ি টান দেয়", "সামান্য অ্যাক্সিলারেটর", "গাড়ি টান দিলেই হ্যান্ডব্রেক ছাড়ো", "ইঞ্জিন বন্ধ হবে না"],
  },
];

export const EXAM_PHASES: { it: string; bn: string; detail: string }[] = [
  { it: "Preparazione del veicolo", bn: "গাড়ি প্রস্তুত ও পরীক্ষা", detail: "controlli, seduta, specchietti, cintura · চেক, সিট, আয়না, বেল্ট" },
  { it: "Manovre di base", bn: "মৌলিক ম্যানুভার", detail: "partenza, retromarcia, parcheggio secondo le indicazioni dell'esaminatore" },
  { it: "Circolazione in traffico", bn: "ট্রাফিকে ড্রাইভিং", detail: "precedenze, velocità, segnali, distanze, osservazione" },
];
