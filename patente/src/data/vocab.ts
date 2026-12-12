// 228 parole in 9 categorie. Formato riga: it | bn | tip
export const VOCAB_CATS: { k: string; it: string; bn: string; n: number }[] = [
  { k: "esame", it: "Esame e patente", bn: "পরীক্ষা ও লাইসেন্স", n: 16 },
  { k: "strada", it: "Strada e carreggiata", bn: "রাস্তা ও গঠন", n: 39 },
  { k: "veicolo", it: "Veicolo", bn: "গাড়ি ও যানবাহন", n: 40 },
  { k: "manovre", it: "Circolazione e manovre", bn: "চলাচল ও ম্যানুভার", n: 33 },
  { k: "segnali", it: "Segnali e semafori", bn: "সাইন ও সিগন্যাল", n: 27 },
  { k: "documenti", it: "Documenti, luci, sanzioni", bn: "কাগজ, লাইট, শাস্তি", n: 25 },
  { k: "salute", it: "Alcol e primo soccorso", bn: "মদ, স্বাস্থ্য, প্রাথমিক চিকিৎসা", n: 19 },
  { k: "trappole", it: "Parole trappola", bn: "ফাঁদ-শব্দ", n: 17 },
  { k: "coppie", it: "Coppie da non confondere", bn: "একইরকম শব্দের জোড়া", n: 12 },
];

const RAW = `
## esame
patente|ড্রাইভিং লাইসেন্স|কার্ডটাই পরীক্ষার পর পাওয়া যায়
foglio rosa|শিক্ষানবিশ লাইসেন্স (গোলাপি কাগজ)|প্র্যাকটিস করতে দেয়, ১২ মাস বৈধ
esame di teoria|তত্ত্ব পরীক্ষা|৩০ প্রশ্ন, ২০ মিনিট
prova pratica|গাড়ি চালানোর পরীক্ষা|১১ মাসে ৩ বার সুযোগ
esaminatore|পরীক্ষক|প্র্যাকটিক্যালে পাশে বসে
autoscuola|ড্রাইভিং স্কুল|ইনস্ট্রাক্টর এখানে থাকে
quiz|প্রশ্ন (সত্য/মিথ্যা)|পরীক্ষায় vero/falso
vero|সত্য (ঠিক)|সবসময়/কখনো শব্দ দেখলে সাবধান
falso|মিথ্যা (ভুল)|অনেক সময় এক শব্দের জন্য ভুল হয়
errore|ভুল|৩টা পর্যন্ত চলে, ৪র্থতে ফেল
bocciato|ফেল|৪ ভুলে বা সময় শেষে
promosso|পাস|৩০টির মধ্যে সর্বোচ্চ ৩ ভুল
tentativo|চেষ্টা|৬ মাসে ২টা
categoria B|বি-ক্যাটাগরি (সাধারণ গাড়ি)|প্রাইভেট গাড়ির লাইসেন্স
neopatentato|নতুন চালক (৩ বছরের কম)|গতি ও অ্যালকোহলে বেশি কড়াকড়ি
accompagnatore|সঙ্গে বসা অভিজ্ঞ চালক|ফোলিও রোজায় একজন লাগে
## strada
strada|রাস্তা|
carreggiata|যে অংশে গাড়ি চলে (পিচ)|ফুটপাথ বা কিনারা ধরা যাবে না
corsia|লেন|দাগে ভাগ করা
banchina|রাস্তার কিনারার ফালি|থামার জায়গা নয়
marciapiede|ফুটপাথ|পথচারীর জায়গা
incrocio|মোড় / চৌরাস্তা|প্রায়ই precedenza এর প্রশ্ন
intersezione|দুই রাস্তা মিশেছে যেখানে|incrocio এর অন্য নাম
rotatoria|রাউন্ডঅ্যাবাউট|ভেতরের গাড়ি আগে
svincolo|ইন্টারচেঞ্জ|অটোস্ট্রাডায় বের হওয়ার পথ
cavalcavia|ওভারব্রিজ (গাড়ির)|ওপর দিয়ে যায়
sottopasso|আন্ডারপাস|নিচ দিয়ে যায়
galleria|টানেল|লো-বিম জ্বালাও
ponte|সেতু|
curva|বাঁক|
tornante|পাহাড়ি পেঁচানো বাঁক|খুব ধীরে
dosso|রাস্তার ঢিবি|
cunetta|নিচু গর্ত|
spartitraffico|ডিভাইডার|দুই দিক আলাদা করে
guard rail|গার্ড রেল|কিনারায় ধাক্কা ঠেকায়
banchina laterale|পাশের কিনারা|
centro abitato|লোকালয়/শহর এলাকা|শুরুর সাইন থেকে শেষের সাইন পর্যন্ত
strada urbana|শহরের রাস্তা|৫০ কিমি/ঘণ্টা
strada extraurbana|শহরের বাইরের রাস্তা|৯০ বা ১১০
autostrada|অটোস্ট্রাডা (মোটরওয়ে)|১৩০ কিমি/ঘণ্টা
strada a senso unico|একমুখী রাস্তা|
strada a doppio senso|দুই মুখো রাস্তা|
carreggiata unica|এক পিচের রাস্তা|ডিভাইডার নেই
attraversamento pedonale|পথচারী পারাপার|জেব্রা
passaggio a livello|রেলক্রসিং|গেট নামলে থামো
strada sdrucciolevole|পিচ্ছিল রাস্তা|
fondo stradale|রাস্তার পৃষ্ঠ|
ciglio della strada|রাস্তার ধার|
piazzola di sosta|থামার ছোট জায়গা|জরুরি থামার জন্য
area di servizio|সার্ভিস এরিয়া|পেট্রল ও খাবার
visibilità|দৃশ্যমানতা|কুয়াশায় কমে
pendenza|ঢাল|
raccordo|সংযোগ রাস্তা|
isola spartitraffico|ট্রাফিক আইল্যান্ড|
passo carrabile|গাড়ি ঢোকার পথ|সামনে পার্কিং নিষেধ
## veicolo
veicolo|যানবাহন|
autoveicolo|মোটরগাড়ি|
motoveicolo|মোটরসাইকেল জাতীয়|
ciclomotore|মোপেড/ছোট ইঞ্জিনের বাইক|
rimorchio|ট্রেইলার|
autocarro|ট্রাক|
autobus|বাস|
velocipede|সাইকেল|
carrozzeria|গাড়ির বাইরের ঢাকনা|
abitacolo|যাত্রীর কেবিন|
cofano|বোনেট|
bagagliaio|ডিকি/মালের জায়গা|
parabrezza|সামনের কাচ|
specchietto retrovisore|পেছনের আয়না|
volante|স্টিয়ারিং|
cambio|গিয়ার বক্স|
frizione|ক্লাচ|
freno|ব্রেক|
freno a mano|হ্যান্ড ব্রেক|
acceleratore|অ্যাক্সিলারেটর|
motore|ইঞ্জিন|
batteria|ব্যাটারি|
radiatore|রেডিয়েটর|
olio motore|ইঞ্জিন তেল|
liquido freni|ব্রেক অয়েল|
liquido di raffreddamento|কুল্যান্ট|
pneumatico|টায়ার|
battistrada|টায়ারের খাঁজ|
cintura di sicurezza|সিটবেল্ট|
airbag|এয়ারব্যাগ|
poggiatesta|হেডরেস্ট|
ABS|ব্রেক লক হওয়া ঠেকায়|
ESP|স্কিড/স্লিপ ঠেকায়|
marmitta|সাইলেন্সার|
sospensioni|সাসপেনশন|
ammortizzatore|শক অ্যাবজর্বার|
frecce|ইন্ডিকেটর|
targa|নম্বর প্লেট|
cilindrata|ইঞ্জিনের আকার (সিসি)|
carburante|জ্বালানি|
## manovre
sorpasso|ওভারটেক|ডান দিক দিয়ে কখনো নয়
precedenza|আগে যাওয়ার অধিকার|
dare la precedenza|অন্যকে আগে যেতে দেওয়া|থামা জরুরি নয়
fermarsi|থামা|
sosta|পার্কিং (বেশিক্ষণ)|
fermata|অল্প থামা|চালক গাড়ি ছাড়ে না
retromarcia|উল্টো দিকে চালানো|
inversione di marcia|ইউ-টার্ন|
svolta|মোড় নেওয়া|
cambio di corsia|লেন বদল|
immissione|রাস্তায় ঢোকা|
frenata|ব্রেক করা|
distanza di sicurezza|নিরাপদ দূরত্ব|
distanza di arresto|থামতে যে দূরত্ব লাগে|প্রতিক্রিয়া + ব্রেকিং
spazio di frenatura|ব্রেক চেপে থামার দূরত্ব|গতির বর্গের সাথে বাড়ে
tempo di reazione|ভাবার সময়|ক্লান্তি ও নেশায় বাড়ে
velocità|গতি|
limite di velocità|গতিসীমা|
rallentare|গতি কমানো|
accelerare|গতি বাড়ানো|
segnalare|ইশারা দেওয়া|
superare|পার হওয়া/ওভারটেক|
affiancare|পাশাপাশি চলা|
raggiungere|ধরে ফেলা|
rientrare|আবার লেনে ফেরা|ওভারটেকের পর
parcheggiare|গাড়ি রাখা|
manovra|ম্যানুভার|
aquaplaning|পানির ওপর গাড়ি ভেসে যাওয়া|ব্রেক নয়, অ্যাক্সিলারেটর ছাড়ো
sbandare|পিছলে বেঁকে যাওয়া|
carico|মালের বোঝা|
conducente|চালক|
passeggero|যাত্রী|
pedone|পথচারী|
## segnali
segnale|সাইন|
semaforo|ট্রাফিক লাইট|
luce rossa|লাল বাতি|থামো
luce gialla|হলুদ বাতি|থামার প্রস্তুতি
luce verde|সবুজ বাতি|যাও (সাবধানে)
giallo lampeggiante|হলুদ জ্বলছে-নিভছে|সাবধান, নিয়ম মেনে
segnale di pericolo|বিপদ সাইন|ত্রিভুজ
segnale di divieto|নিষেধ সাইন|লাল বৃত্ত
segnale di obbligo|বাধ্যতামূলক সাইন|নীল বৃত্ত
segnale di precedenza|আগে-যাওয়ার সাইন|উল্টো ত্রিভুজ/STOP/রম্বস
segnale di indicazione|তথ্য সাইন|
pannello integrativo|সহায়ক প্যানেল|
segnaletica orizzontale|রাস্তার দাগ|
striscia continua|অবিচ্ছিন্ন দাগ|পার হওয়া নিষেধ
striscia discontinua|ভাঙা দাগ|পার হওয়া যায়
striscia di arresto|থামার দাগ|
zebra|জেব্রা ক্রসিং|
agente del traffico|ট্রাফিক পুলিশ|
braccio alzato|হাত ওপরে|সবাই থামো
cantiere|কাজের এলাকা|
preavviso|আগাম সাইন|
delineatore|রাস্তার পাশে স্তম্ভ|
dissuasore|বাধা বোলার্ড|
isola pedonale|পথচারী দ্বীপ|
zona 30|৩০ কিমি এলাকা|
ZTL|সীমিত যান এলাকা|ঢুকলে জরিমানা
corsia riservata|সংরক্ষিত লেন|
## documenti
libretto di circolazione|গাড়ির কাগজ (রেজিস্ট্রেশন)|সঙ্গে রাখো
carta di circolazione|গাড়ির নিবন্ধন কার্ড|
assicurazione|বিমা|
RCA|বাধ্যতামূলক বিমা|
revisione|বার্ষিক টেকনিক্যাল পরীক্ষা|
bollo|বার্ষিক ট্যাক্স|
contrassegno|বিমার স্টিকার|
punti patente|লাইসেন্সের পয়েন্ট|২০ থেকে শুরু
sospensione|লাইসেন্স সাময়িক বন্ধ|
revoca|লাইসেন্স বাতিল|
ritiro|লাইসেন্স কেড়ে নেওয়া|
multa|জরিমানা|
sanzione amministrativa|আর্থিক শাস্তি|
verbale|জরিমানার কাগজ|
fermo amministrativo|গাড়ি আটকে রাখা|
sequestro|জব্দ করা|
luci di posizione|পার্কিং লাইট|
anabbaglianti|লো-বিম|
abbaglianti|হাই-বিম|
retronebbia|পেছনের ফগ লাইট|
fendinebbia|সামনের ফগ লাইট|
luci di emergenza|হ্যাজার্ড|
luci di stop|ব্রেক লাইট|
catadiottri|রিফ্লেক্টর|
luci diurne|দিনের বেলার বাতি (DRL)|
## salute
alcol|মদ|
tasso alcolemico|রক্তে অ্যালকোহলের হার|০,৫ g/l
etilometro|অ্যালকোহল মাপার যন্ত্র|
droghe|মাদক|
farmaci|ওষুধ|ঘুম ঘুম ওষুধ চালানোর সময় ঝুঁকি
stanchezza|ক্লান্তি|
colpo di sonno|হঠাৎ ঘুমিয়ে পড়া|
primo soccorso|প্রাথমিক চিকিৎসা|
ferito|আহত|
ambulanza|অ্যাম্বুলেন্স|
112|জরুরি নম্বর|
soccorso|সাহায্য|
emorragia|রক্তক্ষরণ|
rianimazione|হৃদস্পন্দন ফেরানো|
casco|হেলমেট|
triangolo|ওয়ার্নিং ত্রিভুজ|৫০/১০০ মিটার
giubbotto retroriflettente|রিফ্লেক্টিভ জ্যাকেট|
estintore|অগ্নিনির্বাপক|
cassetta di pronto soccorso|ফার্স্ট এইড বক্স|
## trappole
sempre|সবসময়|প্রায়ই falso
mai|কখনো না|প্রায়ই falso
solo|শুধু|সীমাবদ্ধ করে
soltanto|কেবল|
anche|এছাড়াও|
ovvero|অর্থাৎ|
oppure|অথবা|
tutti|সবাই|
nessuno|কেউ না|
sempre vietato|সবসময় নিষেধ|
è obbligatorio|বাধ্যতামূলক|
è consentito|অনুমতি আছে|
può|পারে|
deve|করতেই হবে|
è vietato|নিষেধ|
è facoltativo|ইচ্ছামত|
in ogni caso|যেকোনো অবস্থায়|
## coppie
fermata / sosta|অল্প থামা / পার্কিং|
precedenza / priorità|আগে যাওয়ার অধিকার / অগ্রাধিকার|
carreggiata / corsia|পিচের পুরো অংশ / একটা লেন|
strada / carreggiata|রাস্তা / গাড়ির পিচ|
sorpasso / superamento|ওভারটেক / ধরা|
velocità massima / consigliata|সর্বোচ্চ (বাধ্যতা) / পরামর্শ (নীল বর্গ)|
patente / foglio rosa|লাইসেন্স / শিক্ষানবিশ|
revisione / manutenzione|সরকারি পরীক্ষা / নিজের মেরামত|
sospensione / revoca|সাময়িক বন্ধ / চিরতরে বাতিল|
RCA / kasko|বাধ্যতামূলক বিমা / ঐচ্ছিক বিমা (নিজের গাড়ির ক্ষতি)|
frenata / arresto|ব্রেক করা / পুরো থামা|
ABS / ESP|ব্রেক লক ঠেকায় / স্কিড ঠেকায়|
`;

export type Word = { id: string; c: string; it: string; bn: string; tip: string };
export const VOCAB: Word[] = (() => {
  const out: Word[] = []; let cat = ""; let i = 0;
  for (const raw of RAW.split("\n")) {
    const l = raw.trim(); if (!l) continue;
    if (l.startsWith("## ")) { cat = l.slice(3); continue; }
    const [it, bn, tip] = l.split("|");
    out.push({ id: `w${i++}`, c: cat, it: it.trim(), bn: (bn || "").trim(), tip: (tip || "").trim() });
  }
  return out;
})();
