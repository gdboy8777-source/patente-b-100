// Dati di base: topic, numeri, piano 16 giorni, mappa mentale, fonti ufficiali
export type Bi = { it: string; bn: string };

export const TOPICS: { id: number; it: string; bn: string }[] = [
  { id: 1, it: "Segnali di pericolo", bn: "বিপদ সংকেত" },
  { id: 2, it: "Segnali di divieto", bn: "নিষেধ সংকেত" },
  { id: 3, it: "Segnali di obbligo", bn: "বাধ্যতামূলক সংকেত" },
  { id: 4, it: "Segnali di precedenza", bn: "আগে যাওয়ার সংকেত" },
  { id: 5, it: "Segnaletica orizzontale e semafori", bn: "রাস্তার দাগ ও ট্রাফিক বাতি" },
  { id: 6, it: "Pannelli integrativi", bn: "সহায়ক প্যানেল" },
  { id: 7, it: "Segnali temporanei e cantieri", bn: "অস্থায়ী সাইন ও কাজের এলাকা" },
  { id: 8, it: "Limiti di velocità e distanza", bn: "গতিসীমা ও দূরত্ব" },
  { id: 9, it: "Precedenza e incroci", bn: "আগে যাওয়ার নিয়ম ও মোড়" },
  { id: 10, it: "Sorpasso", bn: "ওভারটেক" },
  { id: 11, it: "Sosta e fermata", bn: "পার্কিং ও থামা" },
  { id: 12, it: "Autostrade e strade extraurbane", bn: "অটোস্ট্রাডা ও শহরের বাইরের রাস্তা" },
  { id: 13, it: "Documenti e obblighi", bn: "কাগজপত্র ও দায়িত্ব" },
  { id: 14, it: "Patente e punti", bn: "লাইসেন্স ও পয়েন্ট" },
  { id: 15, it: "Assicurazione RCA", bn: "বাধ্যতামূলক বিমা (RCA)" },
  { id: 16, it: "Revisione e manutenzione", bn: "রিভিশন ও রক্ষণাবেক্ষণ" },
  { id: 17, it: "Guasti e sicurezza passiva", bn: "ত্রুটি ও নিরাপত্তা সরঞ্জাম" },
  { id: 18, it: "Pneumatici e sospensioni", bn: "টায়ার ও সাসপেনশন" },
  { id: 19, it: "Luci e dispositivi", bn: "বাতি ও যন্ত্রপাতি" },
  { id: 20, it: "Alcol, droghe, farmaci", bn: "মদ, মাদক, ওষুধ" },
  { id: 21, it: "Prima assistenza e 112", bn: "প্রাথমিক চিকিৎসা ও ১১২" },
  { id: 22, it: "Comportamento in incidente", bn: "দুর্ঘটনায় করণীয়" },
  { id: 23, it: "Utenti deboli", bn: "পথচারী ও সাইকেলওয়ালা" },
  { id: 24, it: "Condizioni atmosferiche", bn: "আবহাওয়া ও রাস্তা" },
  { id: 25, it: "Efficienza del veicolo e ambiente", bn: "গাড়ির দক্ষতা ও পরিবেশ" },
];
export const topicName = (id: number) => TOPICS.find((t) => t.id === id)!;
// Topic da cui l'esame prende 2 domande (dalla specifica)
export const EXAM_DOUBLE = [5, 12, 13, 17, 22];

export const EXAM = [
  { it: "30 domande vero/falso", bn: "৩০টি প্রশ্ন, শুধু সত্য/মিথ্যা" },
  { it: "20 minuti", bn: "সময় ২০ মিনিট" },
  { it: "Massimo 3 errori: il 4° errore = bocciato", bn: "সর্বোচ্চ ৩ ভুল। ৪র্থ ভুল হলে ফেল" },
  { it: "Risposta non data = errore", bn: "উত্তর না দিলে সেটাও ভুল" },
  { it: "25 argomenti; da 5, 12, 13, 17, 22 escono 2 domande", bn: "২৫ টপিক; ৫, ১২, ১৩, ১৭, ২২ থেকে ২টি করে প্রশ্ন আসে" },
  { it: "2 tentativi in 6 mesi, almeno 30 giorni tra l'uno e l'altro", bn: "৬ মাসে ২ বার পরীক্ষা, দুই বারের মাঝে অন্তত ৩০ দিন" },
  { it: "Foglio rosa valido 12 mesi; prova pratica: 3 tentativi in 11 mesi", bn: "ফোলিও রোজা ১২ মাস বৈধ; প্র্যাকটিক্যাল ১১ মাসে ৩ বার" },
];

export const NUMERI: { n: string; it: string; bn: string; k: string }[] = [
  { n: "50 km/h", it: "Centro abitato", bn: "শহর/লোকালয়ে গতিসীমা", k: "centro abitato" },
  { n: "90 km/h", it: "Strada extraurbana secondaria", bn: "শহরের বাইরে সাধারণ রাস্তা", k: "extraurbana secondaria" },
  { n: "110 km/h", it: "Strada extraurbana principale", bn: "দ্রুতগামী রাস্তা", k: "extraurbana principale" },
  { n: "130 km/h", it: "Autostrada", bn: "অটোস্ট্রাডা", k: "autostrada" },
  { n: "110 km/h", it: "Autostrada con pioggia", bn: "বৃষ্টিতে অটোস্ট্রাডায় (এক্সট্রা: নিয়ম বদলায়)", k: "pioggia" },
  { n: "100 km/h · 0 g/l", it: "Neopatentato (3 anni) in autostrada · alcol", bn: "নতুন চালক (৩ বছর): অটোস্ট্রাডায় ১০০, অ্যালকোহল ০", k: "neopatentato" },
  { n: "105 kW · 75 kW/t", it: "Limiti di potenza del neopatentato", bn: "নতুন চালকের গাড়ির পাওয়ার সীমা", k: "limiti neopatentati" },
  { n: "0,5 g/l", it: "Tasso alcolemico massimo (0 per neopatentati)", bn: "রক্তে অ্যালকোহল সর্বোচ্চ (নতুন চালকের জন্য ০)", k: "tasso alcolemico" },
  { n: "1,6 mm", it: "Profondità minima del battistrada", bn: "টায়ারের খাঁজের সর্বনিম্ন গভীরতা", k: "battistrada" },
  { n: "20 punti", it: "Punti iniziali della patente", bn: "লাইসেন্সে শুরুর পয়েন্ট", k: "punti patente" },
  { n: "112", it: "Numero unico di emergenza", bn: "জরুরি নম্বর (আগে ১১৮ ছিল)", k: "numero unico emergenza" },
  { n: "≥ 2 secondi", it: "Distanza di sicurezza (regola pratica)", bn: "সামনের গাড়ি থেকে নিরাপদ দূরত্ব (সময়ের হিসাবে)", k: "distanza di sicurezza" },
  { n: "≥ 1,5 m", it: "Sorpasso di un ciclista", bn: "সাইকেল ওভারটেকে পাশে ফাঁক", k: "sorpasso ciclisti" },
  { n: "50 m / 100 m", it: "Triangolo: fuori città / in autostrada", bn: "ত্রিভুজ (ওয়ার্নিং ট্রায়াঙ্গেল): বাইরে ৫০, অটোস্ট্রাডায় ১০০ মিটার", k: "triangolo" },
  { n: "80 km/h", it: "Minimo per immettersi in autostrada (corsia di accelerazione)", bn: "অটোস্ট্রাডায় ঢোকার সময় গতি তুলতে হবে (নতুন চালক ১০০ পর্যন্ত)", k: "corsia accelerazione" },
];

export const SOURCES: { name: string; url: string; use: string }[] = [
  { name: "Portale dell'Automobilista — Quiz patente", url: "https://www.ilportaledellautomobilista.it/it/quiz-patente", use: "Sistema ufficiale dei quiz" },
  { name: "Portale dell'Automobilista — Patente di guida", url: "https://www.ilportaledellautomobilista.it/it/patente-di-guida", use: "Requisiti categoria B" },
  { name: "Portale dell'Automobilista — Fogli rosa", url: "https://www.ilportaledellautomobilista.it/it/fogli-rosa", use: "Foglio rosa e prova pratica" },
  { name: "Codice della Strada (L. 285/1992)", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1992-04-30;285", use: "La legge principale" },
  { name: "Regolamento (DPR 495/1992)", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:presidente.repubblica:decreto:1992-12-16;495", use: "Segnali (Tavola I e II, figura II xxx)" },
  { name: "MIT — Ministero Infrastrutture e Trasporti", url: "https://www.mit.gov.it", use: "Notizie e circolari" },
  { name: "ACI", url: "https://www.aci.it", use: "Prova pratica, regole sul veicolo" },
  { name: "Gazzetta Ufficiale", url: "https://www.gazzettaufficiale.it", use: "Nuovi decreti" },
  { name: "Polizia di Stato", url: "https://www.poliziadistato.it", use: "Incidenti, sicurezza" },
  { name: "Ministero della Salute", url: "https://www.salute.gov.it", use: "Primo soccorso, 112" },
];

// ---- Mappa mentale: 8 gruppi + 25 topic = 33 nodi ----
export const GROUPS: { id: string; it: string; bn: string; topics: number[] }[] = [
  { id: "g1", it: "Segnali", bn: "সাইন", topics: [1, 2, 3, 4, 5, 6, 7] },
  { id: "g2", it: "Velocità e manovre", bn: "গতি ও ম্যানুভার", topics: [8, 9, 10, 11, 12] },
  { id: "g3", it: "Documenti e legge", bn: "কাগজ ও আইন", topics: [13, 14, 15, 16] },
  { id: "g4", it: "Il veicolo", bn: "গাড়ি", topics: [17, 18, 19, 25] },
  { id: "g5", it: "Salute e sostanze", bn: "স্বাস্থ্য ও নেশা", topics: [20, 21] },
  { id: "g6", it: "Incidenti e utenti deboli", bn: "দুর্ঘটনা ও দুর্বল পথচারী", topics: [22, 23] },
  { id: "g7", it: "Meteo", bn: "আবহাওয়া", topics: [24] },
  { id: "g8", it: "Numeri da ricordare", bn: "মুখস্থ সংখ্যা", topics: [] },
];

// ---- Piano 16 giorni ----
export type Day = {
  n: number; it: string; bn: string; topics: number[];
  notes: Bi[]; quiz: { topic: number; n: number }; sims: string[];
};
const D = (n: number, it: string, bn: string, topics: number[], notes: Bi[], quiz: { topic: number; n: number }, sims: string[] = []): Day =>
  ({ n, it, bn, topics, notes, quiz, sims });

export const PLAN: Day[] = [
  D(1, "Orientamento + segnali di pericolo", "পরিচয় + বিপদ সংকেত", [1],
    [{ it: "Triangolo con bordo rosso = pericolo.", bn: "লাল বর্ডারের ত্রিভুজ মানে বিপদ আসছে, গতি কমাও।" },
     { it: "Leggi la scheda 'Esame' e i 15 numeri.", bn: "পরীক্ষার নিয়ম আর ১৫টা সংখ্যা আজই পড়ে নাও।" }], { topic: 1, n: 15 }),
  D(2, "Divieto e obbligo", "নিষেধ ও বাধ্যতামূলক সাইন", [2, 3],
    [{ it: "Cerchio rosso = divieto. Cerchio blu = obbligo.", bn: "লাল গোল = নিষেধ, নীল গোল = করতেই হবে।" },
     { it: "Il limite di velocità sul cartello vale più di quello generale.", bn: "সাইনে যে গতিসীমা লেখা, সেটাই সাধারণ নিয়মের চেয়ে বড়।" }], { topic: 2, n: 15 }),
  D(3, "Precedenza e incroci", "আগে যাওয়ার নিয়ম ও মোড়", [4, 9],
    [{ it: "Senza segnali: precedenza a destra.", bn: "সাইন না থাকলে ডান দিকের গাড়ি আগে যাবে।" },
     { it: "STOP: fermata completa, anche se non arriva nessuno.", bn: "STOP মানে পুরো থামা, কেউ না এলেও।" }], { topic: 9, n: 15 }, ["s01", "s02", "s03"]),
  D(4, "Segnaletica orizzontale, semafori, pannelli, cantieri", "রাস্তার দাগ, ট্রাফিক বাতি, প্যানেল, কাজের এলাকা", [5, 6, 7],
    [{ it: "Il semaforo giallo = fermarsi, salvo il caso di non potersi arrestare in sicurezza.", bn: "হলুদ বাতিতে থামতে হবে, তবে নিরাপদে থামা না গেলে যাওয়া যায়।" },
     { it: "Agente con braccio alzato: fermarsi.", bn: "পুলিশ হাত উঁচু করলে থামো; লাল বাতির চেয়েও তার কথা বড়।" }], { topic: 5, n: 15 }, ["s04", "s05", "s06"]),
  D(5, "Velocità, distanza e sorpasso", "গতি, দূরত্ব ও ওভারটেক", [8, 10],
    [{ it: "50 / 90 / 110 / 130 km/h.", bn: "৫০ / ৯০ / ১১০ / ১৩০ — এই চারটা সংখ্যা ঘুমের মধ্যেও বলতে পারা চাই।" },
     { it: "Sorpasso a sinistra, mai in curva o dosso.", bn: "ওভারটেক বাম দিক দিয়ে, বাঁকে বা ঢিবির ওপর কখনো না।" }], { topic: 10, n: 15 }, ["s09", "s10"]),
  D(6, "Sosta, fermata, autostrade", "পার্কিং, থামা, অটোস্ট্রাডা", [11, 12],
    [{ it: "Fermata: breve, il conducente resta. Sosta: sosta prolungata.", bn: "fermata = অল্প থামা, চালক গাড়িতে থাকে। sosta = অনেকক্ষণ রাখা।" },
     { it: "In autostrada: vietata la retromarcia e l'inversione.", bn: "অটোস্ট্রাডায় উল্টো গিয়ার ও ইউ-টার্ন একদম নিষেধ।" }], { topic: 12, n: 15 }, ["s11", "s12", "s13"]),
  D(7, "Documenti, patente a punti, RCA", "কাগজ, লাইসেন্স পয়েন্ট, বিমা", [13, 14, 15],
    [{ it: "La patente ha 20 punti.", bn: "লাইসেন্সে শুরুতে ২০ পয়েন্ট থাকে, ভুল করলে কাটে।" },
     { it: "L'assicurazione RCA è obbligatoria.", bn: "RCA বিমা ছাড়া গাড়ি চালানো যায় না।" }], { topic: 14, n: 15 }),
  D(8, "Revisione, guasti, pneumatici", "রিভিশন, ত্রুটি, টায়ার", [16, 17, 18],
    [{ it: "Battistrada minimo 1,6 mm.", bn: "টায়ারের খাঁজ কমপক্ষে ১.৬ মিমি লাগে।" },
     { it: "Cinture, airbag e poggiatesta: sicurezza passiva.", bn: "সিটবেল্ট, এয়ারব্যাগ, হেডরেস্ট — দুর্ঘটনার সময় বাঁচায়।" }], { topic: 17, n: 15 }),
  D(9, "Luci, dispositivi, efficienza", "বাতি, যন্ত্র, দক্ষতা", [19, 25],
    [{ it: "Luci di posizione, anabbaglianti, abbaglianti, retronebbia.", bn: "পার্কিং, লো-বিম, হাই-বিম, ফগ — কোনটা কখন জ্বালাবে মুখস্থ করো।" }], { topic: 19, n: 15 }, ["s15"]),
  D(10, "Alcol, droghe, primo soccorso", "মদ, মাদক, প্রাথমিক চিকিৎসা", [20, 21],
    [{ it: "Tasso alcolemico 0,5 g/l; neopatentati 0.", bn: "অ্যালকোহল ০.৫ গ্রাম/লিটার; নতুন চালকের জন্য একেবারে ০।" },
     { it: "Chiama il 112.", bn: "জরুরি দরকারে ১১২ — আগে নিজে নিরাপদ হও।" }], { topic: 20, n: 15 }, ["s20"]),
  D(11, "Incidente, utenti deboli, meteo", "দুর্ঘটনা, দুর্বল পথচারী, আবহাওয়া", [22, 23, 24],
    [{ it: "Triangolo a 50 m fuori città, 100 m in autostrada.", bn: "ত্রিভুজ: শহরের বাইরে ৫০ মিটার, অটোস্ট্রাডায় ১০০ মিটার দূরে।" },
     { it: "Ciclisti: almeno 1,5 m.", bn: "সাইকেল ওভারটেকে পাশে অন্তত ১.৫ মিটার ফাঁক।" }], { topic: 22, n: 15 }, ["s16", "s17", "s19"]),
  D(12, "Il veicolo e simulazioni (1)", "গাড়ির অংশ + সিমুলেশন (১)", [17, 18, 19],
    [{ it: "Apri la sezione 'Il veicolo' e tocca le parti.", bn: "গাড়ির 3D খোলো, প্রতিটা অংশে ছুঁয়ে নাম ও কাজ শেখো।" }], { topic: 17, n: 20 }, ["s01", "s02", "s03", "s04", "s05", "s06", "s07", "s08"]),
  D(13, "Simulazioni (2) + mappa mentale", "সিমুলেশন (২) + মাইন্ড ম্যাপ", [8, 9, 10, 12],
    [{ it: "Guarda i nodi rossi della mappa.", bn: "মাইন্ড ম্যাপে লাল নোড = দুর্বল জায়গা, সেগুলোতে আজ বেশি সময়।" }], { topic: 9, n: 20 }, ["s09", "s10", "s11", "s12", "s13", "s14", "s15", "s16"]),
  D(14, "Ripasso segnali (nodi rossi)", "সাইন রিভিশন (লাল নোড)", [1, 2, 3, 4, 5, 6, 7],
    [{ it: "Ripeti i segnali 'non riconosciuti'.", bn: "'না-চেনা' ফিল্টার খুলে শুধু সেগুলো আবার দেখো।" }], { topic: 3, n: 20 }, ["s17", "s18", "s19", "s20"]),
  D(15, "Ripasso regole + 2 simulazioni d'esame", "নিয়ম রিভিশন + ২টি মক", [8, 9, 10, 11, 12, 13, 14],
    [{ it: "Due simulazioni da 30 domande.", bn: "আজ ২টা পুরো মক দাও, ভুলগুলো 'ভুলের ড্রিল' এ ঘষে নাও।" }], { topic: 8, n: 20 }),
  D(16, "Simulazioni finali e riposo", "শেষ মক ও বিশ্রাম", [],
    [{ it: "Ripassa solo i 15 numeri e gli errori. Dormi bene.", bn: "শুধু ১৫টা সংখ্যা আর নিজের ভুলগুলো দেখো। রাতে ভালো ঘুম।" }], { topic: 5, n: 15 }),
];

// Routine giornaliera (§14)
export const ROUTINE: { time: string; it: string; bn: string }[] = [
  { time: "09:00–10:30", it: "Nuovo argomento + 30 parole", bn: "নতুন টপিক + ৩০টি শব্দ (ঠান্ডা মাথায় মুখস্থ ভালো হয়)" },
  { time: "11:00–12:00", it: "40 segnali (flashcard)", bn: "৪০টি সাইন ফ্ল্যাশকার্ড (চোখ ছবিতে অভ্যস্ত হয়)" },
  { time: "16:00–17:00", it: "3 simulazioni 3D", bn: "৩টি 3D সিমুলেশন (মুখস্থ নয়, বোঝা)" },
  { time: "20:00–20:30", it: "Simulazione d'esame (30 domande, 20 minuti)", bn: "মক ৩০ (২০ মিনিট + ভুল দেখা)" },
  { time: "20:30–21:00", it: "Mappa mentale: ripassa i temi rossi", bn: "মাইন্ড ম্যাপে লাল টপিক আবার (দুর্বল জায়গা বন্ধ)" },
];
