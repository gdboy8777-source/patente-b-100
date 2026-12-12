// Percorso di studio guidato: 16 tappe, ognuna con la sua lezione in bangla.
// La sequenza segue il programma ufficiale (25 argomenti del listato), non è una regola d'esame.
import { OFFICIAL_META } from "../lib/official";

export type Lesson = {
  n: number;                 // 1..16
  it: string;                // titolo italiano
  bn: string;                // titolo bangla
  topics: number[];          // argomenti ufficiali (1-25) coperti
  goal: string;              // cosa saprai fare (bangla)
  words: string[];           // parole italiane chiave (maiuscole come nel listato)
  explain: string[];         // spiegazione semplice, un passo per volta
  doThis: string[];          // cosa fa il conducente
  exceptions: string[];      // eccezioni verificate (vuoto = nessuna)
  traps: string[];           // trappole d'esame
  remember: string;          // aiuto memoria
};

export const LESSONS: Lesson[] = [
  {
    n: 1, it: "Come funziona la patente B", bn: "১. Patente B কীভাবে হয়",
    topics: [1],
    goal: "পরীক্ষার পুরো প্রক্রিয়া আর রাস্তার অংশগুলোর নাম বুঝবে।",
    words: ["strada", "carreggiata", "corsia", "banchina", "marciapiede", "incrocio", "precedenza", "intersezione", "spartitraffico", "pista ciclabile", "arresto", "sosta", "fermata"],
    explain: [
      "তত্ত্ব পরীক্ষা: ৩০টি সত্য/মিথ্যা প্রশ্ন, ২০ মিনিট, সর্বোচ্চ ৩ ভুল। প্রশ্ন ইতালিয়ান ভাষায়।",
      "তত্ত্ব পাশ হলে ফোলিও রোজা পাবে (১২ মাস), তারপর অটোস্কুওলায় ড্রাইভিং প্র্যাকটিস আর প্র্যাকটিক্যাল পরীক্ষা।",
      "Strada = পুরো রাস্তা। তার ভেতরে গাড়ি চলার পাকা অংশ = carreggiata। তার ভেতরের একেকটা সারি = corsia (লেন)।",
      "ফুটপাত = marciapiede (পথচারীর), রাস্তার ধারের পাকা অংশ = banchina (গাড়ির জন্য নয়)।",
    ],
    doThis: ["প্রতিদিন ১টি পাঠ শেষ করো, তারপর সেই টপিকের সরকারি প্রশ্ন ২০টা দাও।", "প্রশ্নের ইতালিয়ান বাক্য আগে পড়ো, তারপর বাংলা অর্থ।"],
    exceptions: [],
    traps: ["«corsia» আর «carreggiata» এক নয় — প্রশ্নে দুটো বদলে দিলে উত্তরও বদলায়।"],
    remember: "Strada ⊃ carreggiata ⊃ corsia — বাইরের খোলস থেকে ভেতরের সারি।",
  },
  {
    n: 2, it: "Segnali di pericolo", bn: "২. বিপদ সংকেত (ত্রিভুজ)",
    topics: [2],
    goal: "লাল বর্ডারের সব ত্রিভুজ সাইন চিনবে আর কী করতে হবে বলতে পারবে।",
    words: ["segnali", "pericolo", "curve", "dosso", "cunetta", "strettoia", "attraversamento", "banchina", "ponte", "galleria", "nebbia", "ghiaccio"],
    explain: [
      "ত্রিভুজ, লাল বর্ডার, সাদা পটভূমি — মানে সামনে বিপদ।",
      "সাইন আগেই জানায়, তাই ব্রেক সাইনের পরে নয়, আগেই।",
      "একই ত্রিভুজের নিচে ছোট সাদা প্লেট থাকলে সেটা দূরত্ব বলে (es. 150 m)।",
    ],
    doThis: ["দেখামাত্র গতি কমানো, তারপর পরিস্থিতি বুঝে সিদ্ধান্ত।"],
    exceptions: [],
    traps: ["সাইনে বিপদ আছে মানেই থামতে হবে — না; গতি কমিয়ে সাবধানে যেতে হবে।", "«preannuncia» মানে আগেই জানায়, বিপদটা সাইনেই নয়।"],
    remember: "লাল ত্রিভুজ = সামনে বিপদ, পা ব্রেকের ওপর।",
  },
  {
    n: 3, it: "Segnali di divieto", bn: "৩. নিষেধ সংকেত (লাল গোল)",
    topics: [3],
    goal: "কী নিষেধ, কার জন্য নিষেধ, কোথায় শেষ — তিনটাই বলতে পারবে।",
    words: ["divieto", "divieto di sosta", "divieto di fermata", "sorpasso", "velocità"],
    explain: [
      "লাল গোল সাদা ভেতর = নিষেধ। ভেতরের ছবিটাই বলে কী নিষেধ।",
      "«divieto di fermata» = এক মুহূর্তও থামা যাবে না; «divieto di sosta» = নামানো-ওঠানো চলবে, গাড়ি রেখে যাওয়া যাবে না।",
      "ধূসর বা সাদা তিরচিহ্ন দেওয়া সাইন = নিষেধ শেষ (fine divieto)।",
    ],
    doThis: ["সাইনের নিচের প্যানেলে কার জন্য নিষেধ লেখা আছে, সেটা পড়ো।"],
    exceptions: ["শুধু সাইন-নির্দিষ্ট ব্যতিক্রমই মানতে হবে (যেমন প্যানেলে «eccetto residenti» লেখা থাকলে বাসিন্দারা যেতে পারে)।"],
    traps: ["«divieto di sosta» আর «divieto di fermata» গুলিয়ে ফেলা — পরীক্ষায় সবচেয়ে বেশি ভুল এখানেই।"],
    remember: "Sosta = গাড়ি রাখা, fermata = থামা। নিষেধের তীব্রতা fermata > sosta।",
  },
  {
    n: 4, it: "Segnali di obbligo e precedenza", bn: "৪. বাধ্যতামূলক ও আগে যাওয়ার সাইন",
    topics: [4, 5],
    goal: "নীল গোল সাইনের নির্দেশ আর STOP/দাও precedenza-র পার্থক্য বুঝবে।",
    words: ["obbligo", "precedenza", "stop", "dare precedenza", "rotatoria", "divieto", "sorpasso"],
    explain: [
      "নীল গোল সাদা তির = এই দিকেই যেতে হবে (obbligo)।",
      "লাল অষ্টভুজ STOP = পুরো থামা, পা ব্রেক চেপে গাড়ি স্থির, তারপর দেখা।",
      "উল্টো ত্রিভুজ (দাও precedenza) = থামা বাধ্যতামূলক নয়, কিন্তু আগে যেতে দিতে হবে।",
      "হলুদ রম্বস = তুমি প্রধান রাস্তায় আছ, অন্যরা তোমাকে ছাড়বে।",
    ],
    doThis: ["মোড়ে ঢোকার আগে গতি কমানো, ডানে-বাঁয়ে দেখা, তারপর সিদ্ধান্ত।"],
    exceptions: [],
    traps: ["STOP-এ কেউ না এলেও থামতে হবে; দাও precedenza-তে সবসময় থামা লাগে না।"],
    remember: "STOP = থামো, দাও precedenza = দেখো ও ছাড়ো।",
  },
  {
    n: 5, it: "Segnali di indicazione", bn: "৫. তথ্য সাইন (নীল/সবুজ/সাদা)",
    topics: [8],
    goal: "দিক, শহরের নাম, সার্ভিস আর ZTL সাইন পড়তে পারবে।",
    words: ["indicazione", "centro abitato", "zona", "senso unico", "area pedonale", "autostrada", "extraurbana", "urbana"],
    explain: [
      "সাদা পটভূমি + কালো লেখা = শহর/বসতির নাম (centro abitato): এখান থেকে শহরের ভেতরের গতিসীমা শুরু।",
      "নীল বড় সাইন = দিক ও রাস্তার ধরন (autostrada সবুজ, extraurbana নীল)।",
      "ZTL (zona a traffico limitato) = নির্দিষ্ট সময়ে শুধু অনুমতিপ্রাপ্তরা ঢুকতে পারে।",
    ],
    doThis: ["ঢোকার আগে সাইনের নিচের সময়-প্লেট পড়ো, না হলে জরিমানা।"],
    exceptions: [],
    traps: ["শহরের নামের সাদা সাইন আর দিক-নির্দেশের নীল সাইন এক নয়।"],
    remember: "সাদা = জায়গার নাম, নীল/সবুজ = কোথায় যাবে।",
  },
  {
    n: 6, it: "Segnaletica orizzontale, semafori, agenti", bn: "৬. রাস্তার দাগ, ট্রাফিক বাতি, পুলিশ",
    topics: [6, 7, 9, 10],
    goal: "দাগ, বাতি, পুলিশ আর অস্থায়ী সাইনের নির্দেশের ক্রম জানবে।",
    words: ["segnaletica", "striscia", "continua", "discontinua", "semaforo", "agente", "pannello"],
    explain: [
      "অবিচ্ছিন্ন দাগ (continua) পার হওয়া নিষেধ; ভাঙা দাগ (discontinua) পার হওয়া যায়, নিয়ম মেনে।",
      "লাল বাতি = থামো; হলুদ = থামো, তবে নিরাপদে থামা না গেলে যাওয়া যায়; সবুজ = যাও।",
      "ট্রাফিক পুলিশের হাতের ভাষা সবার ওপরে — বাতি বা সাইন যাই বলুক।",
      "হলুদ পটভূমির সাইন = অস্থায়ী (কাজ চলছে)।",
    ],
    doThis: ["মোড়ে প্রথমে পুলিশ, তারপর বাতি, তারপর সাইন, তারপর দাগ — এই ক্রমে মানো।"],
    exceptions: [],
    traps: ["«striscia continua» পার হওয়া শুধু ওভারটেকে নয়, ইউ-টার্নেও নিষেধ।"],
    remember: "পুলিশ > বাতি > সাইন > দাগ।",
  },
  {
    n: 7, it: "Incroci e precedenza in pratica", bn: "৭. মোড়ে কে আগে যাবে",
    topics: [14, 5],
    goal: "ছবির মোড়ে A/B/C/D কার আগে যাওয়ার অধিকার আছে, হিসাব করতে পারবে।",
    words: ["incrocio", "precedenza a destra", "dare la precedenza", "svolta"],
    explain: [
      "সাইন না থাকলে নিয়ম: ডান দিক থেকে আসা গাড়িকে আগে যেতে দাও (precedenza a destra)।",
      "একসঙ্গে চার দিক থেকে এলে ডান দিকের জনকে ছাড়ো, সে গেলে পরের জন — এভাবে এক-এক করে।",
      "বাঁয়ে ঘুরলে উল্টো দিক থেকে আসা গাড়িকে ছাড়তে হবে।",
    ],
    doThis: ["মোড়ে ঢোকার আগে ডান দিক দেখো; সন্দেহ হলে থেমে ছেড়ে দাও।"],
    exceptions: [],
    traps: ["«ho la precedenza» মানে নিরাপদ — না; প্রধান রাস্তায় থাকলেও সতর্ক থাকতে হয়।"],
    remember: "সাইন নেই? ডানের গাড়ি আগে।",
  },
  {
    n: 8, it: "Velocità, distanza, frenata", bn: "৮. গতি, দূরত্ব, ব্রেক",
    topics: [11, 12],
    goal: "গতিসীমা আর নিরাপদ দূরত্বের হিসাব বুঝবে।",
    words: ["velocità", "limite", "distanza di sicurezza", "reazione", "frenata"],
    explain: [
      "শহরে ৫০, extraurbana secondaria-য় ৯০, extraurbana principale-এ ১১০, autostrada-য় ১৩০ কিমি/ঘণ্টা।",
      "বৃষ্টিতে autostrada-য় ১১০; নতুন চালকের autostrada-য় ১০০।",
      "নিরাপদ দূরত্ব = প্রতিক্রিয়ার দূরত্ব + ব্রেক করার দূরত্ব; গতি দ্বিগুণ হলে ব্রেকের দূরত্ব প্রায় চার গুণ।",
    ],
    doThis: ["«দুই সেকেন্ড» নিয়ম মনে রাখো: সামনের গাড়ি একটা খুঁটি পার হলে তুমি দুই সেকেন্ড পরে পার হবে।"],
    exceptions: ["সাইনে ভিন্ন গতিসীমা লেখা থাকলে সাইনটাই প্রযোজ্য।"],
    traps: ["১১০ কিমি/ঘণ্টা দুটো জায়গায় (extraurbana principale আর বৃষ্টিতে autostrada) — প্রশ্নে কোনটা জিজ্ঞেস করছে দেখো।"],
    remember: "৫০–৯০–১১০–১৩০, বৃষ্টিতে ১১০, নতুন চালক ১০০।",
  },
  {
    n: 9, it: "Posizione, corsie, sorpasso", bn: "৯. লেন, পজিশন, ওভারটেক",
    topics: [13, 15],
    goal: "কোন লেনে চলবে আর কখন ওভারটেক নিষেধ — দুটোই জানবে।",
    words: ["corsia", "sorpasso", "svolta", "inversione", "retromarcia"],
    explain: [
      "ডান দিকের লেনে সাধারণ চলাচল, বাঁ লেন শুধু ওভারটেকের জন্য।",
      "ওভারটেক বাঁ দিক দিয়ে; বাঁক, ঢিবি, মোড়, রেলক্রসিং — এসব জায়গায় নিষেধ।",
      "অবিচ্ছিন্ন দাগ, «sorpasso vietato» সাইন থাকলে ওভারটেক একদম না।",
    ],
    doThis: ["ওভারটেকের আগে আয়না → ইন্ডিকেটর → দেখা → তারপর লেন বদল।"],
    exceptions: [],
    traps: ["সাইকেল ওভারটেকে কমপক্ষে ১.৫ মিটার ফাঁক রাখতে হবে।"],
    remember: "আয়না → সিগন্যাল → দেখা → যাও।",
  },
  {
    n: 10, it: "Fermata, sosta, autostrada", bn: "১০. থামা, পার্কিং, অটোস্ট্রাডা",
    topics: [16, 17],
    goal: "পার্কিংয়ের নিয়ম আর autostrada-য় ঢোকা/বেরোনো বুঝবে।",
    words: ["fermata", "sosta", "arresto", "autostrada", "corsia di accelerazione", "corsia di emergenza"],
    explain: [
      "fermata = অল্প সময় থামা (যাত্রী ওঠানো-নামানো), sosta = গাড়ি রেখে যাওয়া, arresto = নিয়ম বা বাতির কারণে থামা।",
      "autostrada-য় ঢোকার সময় corsia di accelerazione-এ গতি বাড়িয়ে ট্রাফিকের গতিতে মেশো — নির্দিষ্ট কোনো গতি আইনত বাধ্যতামূলক নয়।",
      "জরুরি লেন (corsia di emergenza) শুধু breakdown-এ; উল্টো গিয়ার আর ইউ-টার্ন নিষেধ।",
    ],
    doThis: ["গাড়ি নষ্ট হলে ডান দিকে সরাও, হ্যাজার্ড, রিফ্লেক্টিভ জ্যাকেট পরে বাধার পেছনে ত্রিভুজ।"],
    exceptions: [],
    traps: ["আইনে autostrada-য়ে ঢোকার জন্য নির্দিষ্ট সর্বনিম্ন গতি নেই; corsia di accelerazione-এ গতি মিলিয়ে নিতে হয়।"],
    remember: "Fermata < sosta; জরুরি লেন = শুধু বিপদে।",
  },
  {
    n: 11, it: "Il veicolo e i comandi", bn: "১১. গাড়ি ও কন্ট্রোল",
    topics: [25],
    goal: "গাড়ির যন্ত্রাংশ আর ড্যাশবোর্ডের বাতি চিনবে।",
    words: ["motore", "frizione", "cambio", "freno", "sterzo", "pneumatici", "battistrada"],
    explain: [
      "ক্লাচ (frizione) ম্যানুয়াল গাড়িতে গিয়ার বদলাতে সাহায্য করে; অটোমেটিকে প্যাডাল কম।",
      "টায়ারের খাঁজ কমপক্ষে ১.৬ মিমি; চাপ কম হলে জ্বালানি বেশি লাগে আর গাড়ি নিয়ন্ত্রণ হারায়।",
      "লাল সতর্কবাতি মানে এখনই থামো; হলুদ মানে দ্রুত মেরামতের দরকার।",
    ],
    doThis: ["যাত্রার আগে টায়ার, বাতি, ব্রেক, ওয়াইপার, হর্ন একবার দেখে নাও।"],
    exceptions: [],
    traps: ["সব সতর্কবাতি একই রকম জরুরি নয় — রঙ দেখে বুঝতে হবে।"],
    remember: "লাল = থামো, হলুদ = ঠিক করো।",
  },
  {
    n: 12, it: "Sicurezza e dispositivi", bn: "১২. সিটবেল্ট, এয়ারব্যাগ, নিরাপত্তা",
    topics: [19, 25],
    goal: "নিরাপত্তা ব্যবস্থা কীভাবে বাঁচায় জানবে।",
    words: ["cinture", "airbag", "poggiatesta", "casco", "carico"],
    explain: [
      "সিটবেল্ট বাঁধা বাধ্যতামূলক, পেছনের সিটেও।",
      "এয়ারব্যাগ সিটবেল্ট ছাড়া ক্ষতিকর হতে পারে; হেডরেস্ট ঘাড় বাঁচায়।",
      "ভার বেশি হলে ব্রেকের দূরত্ব বাড়ে, টায়ারের চাপও বাড়াতে হয়।",
    ],
    doThis: ["হেডরেস্টের মাঝখানটা মাথার সমান রাখো, সিটবেল্ট পেটের নিচ দিয়ে নয়, কাঁধ-বুক দিয়ে।"],
    exceptions: [],
    traps: ["শিশুকে সামনের সিটে রাখা সাধারণত নিষেধ; child seat-এর নিয়ম আলাদা।"],
    remember: "Belt → Headrest → Airbag, এই ক্রমে কাজ করে।",
  },
  {
    n: 13, it: "Patente, documenti, punti, RC auto", bn: "১৩. লাইসেন্স, কাগজ, পয়েন্ট, বিমা",
    topics: [20, 23],
    goal: "কাগজপত্র, পয়েন্ট, বিমা আর নতুন চালকের নিয়ম জানবে।",
    words: ["patente", "documenti", "assicurazione", "revisione", "punti", "neopatentato", "responsabilità", "sanzioni"],
    explain: [
      "লাইসেন্সে শুরুতেই ২০ পয়েন্ট; নিয়ম ভাঙলে কাটে, শিখলে ফিরে আসে।",
      "RCA বিমা বাধ্যতামূলক; ছাড়া গাড়ি চালানো নিষেধ।",
      "নতুন চালক (neopatentato): ৩ বছর autostrada-য় সর্বোচ্চ ১০০, অ্যালকোহল ০।",
    ],
    doThis: ["গাড়িতে লাইসেন্স, রেজিস্ট্রেশন, বিমা-কাগজ রাখো।"],
    exceptions: ["গাড়ির পাওয়ার-সীমার নিয়ম (neopatentati) সময়ে সময়ে বদলায়; নিজের ফোলিও রোজা-র কাগজে দেখে নাও।"],
    traps: ["«punti» আর «errori» পরীক্ষায় আলাদা জিনিস।"],
    remember: "২০ পয়েন্ট, RCA বাধ্যতামূলক, নতুন চালক ০ অ্যালকোহল।",
  },
  {
    n: 14, it: "Alcol, droga, incidenti, ambiente", bn: "১৪. মদ, মাদক, দুর্ঘটনা, পরিবেশ",
    topics: [22, 21, 24],
    goal: "শরীর-মদ-দুর্ঘটনা আর পরিবেশের নিয়ম বুঝবে।",
    words: ["alcool", "tasso", "incidente", "pronto soccorso", "inquinamento", "consumi", "soccorso", "ambiente"],
    explain: [
      "সাধারণ চালকের রক্তে অ্যালকোহল সর্বোচ্চ ০.৫ গ্রাম/লিটার; নতুন চালক ও পেশাদারদের ০।",
      "মদের পর হিসাব বদলে যায়: বেশি আত্মবিশ্বাস, কম প্রতিক্রিয়া।",
      "দুর্ঘটনায় প্রথমে নিজের নিরাপত্তা, তারপর ১১২ আর সাহায্য।",
      "গতি কম, টায়ার ঠিক, হঠাৎ ব্রেক-অ্যাক্সিলারেশন এড়ানো = কম দূষণ।",
    ],
    doThis: ["মদ খেলে গাড়ি চালাবে না — বিকল্প পরিকল্পনা আগেই ঠিক করো।"],
    exceptions: [],
    traps: ["এক গ্লাসেই সীমা ছাড়াতে পারে — সংখ্যা মনে রাখো, অনুমান নয়।"],
    remember: "১১২ নম্বর, ০.৫ সীমা (নতুন চালক ০)।",
  },
  {
    n: 15, it: "Ripasso completo + simulazioni", bn: "১৫. পুরো সিলেবাস রিভিশন + মক",
    topics: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25],
    goal: "পুরো সিলেবাসের সরকারি প্রশ্নে দিন, দুর্বল টপিক বের করবে।",
    words: ["sorpasso", "precedenza", "distanza di sicurezza", "divieto"],
    explain: [
      "আজ নতুন কিছু নয় — শুধু সরকারি প্রশ্ন আর ভুলের রিভিউ।",
      "ভুল প্রশ্নগুলো লাল হয়ে থাকবে; সেগুলো ৩ বার ঠিক না হওয়া পর্যন্ত ঘুরবে।",
    ],
    doThis: ["অন্তত ২টি পুরো মক দাও (৩০ প্রশ্ন, ২০ মিনিট)।"],
    exceptions: [],
    traps: ["মক-এ ৩ ভুল পর্যন্ত পাশ; নিজের লক্ষ্য ৩০/৩০, কিন্তু সরকারি নিয়ম ৩ ভুল।"],
    remember: "মক → ভুল দেখো → সেই টপিক আবার।",
  },
  {
    n: 16, it: "Preparazione finale e readiness", bn: "১৬. শেষ প্রস্তুতি ও প্রস্তুতির যাচাই",
    topics: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25],
    goal: "নিজের প্রস্তুতি সৎভাবে মাপবে, তারপর প্র্যাকটিক্যাল শুরু করবে।",
    words: ["precedenza", "autostrada", "neopatentato"],
    explain: [
      "শেষ ৫টি মক সব ০–২ ভুল হলে প্রস্তুত; ৩ ভুল হলে পাশ বটে কিন্তু লক্ষ্য পূরণ হয়নি।",
      "প্র্যাকটিক্যাল পরীক্ষাও আজই পড়ে নাও: গাড়িতে ওঠা, কন্ট্রোল, ম্যানুভার।",
    ],
    doThis: ["শুধু নিজের ভুল আর সংখ্যাগুলো রিভিশন দাও, নতুন বোঝা নয়; রাতে ভালো ঘুম।"],
    exceptions: [],
    traps: ["«৩ ভুল = পাশ» মানে «৩০/৩০» নয় — দুই কথা আলাদা।"],
    remember: "৫টি মক ০ ভুল = নিজের লক্ষ্য পূর্ণ।",
  },
];

export const OFFICIAL_COUNT_TEXT = `${OFFICIAL_META.n}`;
