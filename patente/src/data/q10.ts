// Domande — batch aggiuntivo. Formato: V (1=vero, 0=falso) | italiano | bengali | riferimento italiano | perché in bengalese
// Il numero dopo ## è l'argomento ufficiale (1–25). Gli id delle domande precedenti non cambiano.
export const Q10 = `
## 11
1|Il limite generale di velocità sulle strade extraurbane secondarie è di 90 km/h.|শহরের বাইরের ছোট (secondary) রাস্তায় সাধারণ গতি সীমা ৯০ কিমি/ঘণ্টা।|Art. 142 CdS|সংখ্যাগুলো মনে রাখো: শহরে 50, secondary 90, principale 110, autostrada 130। বৃষ্টিতে autostrada 110।
1|In autostrada il limite scende a 110 km/h in caso di pioggia.|বৃষ্টিতে অটোস্ট্রাডার গতি সীমা ১১০ কিমি/ঘণ্টায় নামে।|Art. 142 CdS|ভেজা রাস্তায় পাকড় কম ও ব্রেকের দূরত্ব বেশি, তাই সীমা কমে; খারাপ আবহাওয়ায় আরও কমাতে হবে।
1|Il segnale di passaggio a livello senza barriere impone di fermarsi se arriva un treno.|গেটহীন রেলক্রসিংয়ে ট্রেন এলে থামা বাধ্যতামূলক।|Art. 147 CdS · DPR 495/1992|গেট নেই মানে সুরক্ষা কম—ট্রেনের গতি ও দূরত্ব বুঝতে হবে; সন্দেহ হলে থামাই নিরাপদ।
1|Prima di un passaggio a livello con barriere è vietato sorpassare.|গেটযুক্ত রেলক্রসিংয়ের আগে ওভারটেক নিষেধ।|Art. 148 CdS|ওভারটেক করতে গিয়ে মনোযোগ ট্রেনের দিকে থাকে না; মুখোমুখি বা পাশ থেকে ধাক্কার ঝুঁকি তৈরি হয়।
0|Al passaggio a livello le barriere si possono aggirare se sembra che il treno sia lontano.|গেট বন্ধ থাকলে ট্রেন দূরে মনে হলেও গেট পাশ কাটানো যায় না।|Art. 147 CdS|ট্রেনের গতি আন্দাজ করা যায় না—এক সেকেন্ডে অনেক দূর আসে; গেট ভাঙা ও পাশ কাটানো প্রাণঘাতী।
1|Con la nebbia la velocità va ridotta in modo da potersi fermare entro lo spazio visibile.|কুয়াশায় গতি এমন রাখতে হবে যাতে দেখা যায় তার মধ্যেই থামা যায়।|Art. 141 CdS|কুয়াশায় দেখা দূরত্ব কম, তাই একই গতিতে ব্রেক করলে থামা যায় না—ধীর গতি একমাত্র সমাধান।
1|Con la pioggia i pneumatici possono perdere aderenza (aquaplaning).|বৃষ্টিতে টায়ারের পাকড় হারিয়ে যেতে পারে (aquaplaning)।|Art. 141 CdS|জলের স্তরে টায়ার ভেসে গেলে স্টিয়ারিং ও ব্রেক দুটোই কাজ করে না; গতি কমিয়ে পানি এড়িয়ে চলো।
1|I pneumatici invernali sono obbligatori in alcuni periodi dell'anno o su alcune strade.|শীতকালীন টায়ার নির্দিষ্ট সময়ে বা নির্দিষ্ট রাস্তায় বাধ্যতামূলক।|Art. 6 CdS|ইতালিতে সাধারণত ১৫ নভেম্বর–১৫ এপ্রিল নির্দিষ্ট রাস্তায় লাগে; না থাকলে চেইন বা শীতকালীন টায়ার—নইলে জরিমানা।
0|Con le catene da neve si può viaggiare fino a 100 km/h in autostrada.|চেইন লাগিয়ে অটোস্ট্রাডায় ১০০ কিমি/ঘণ্টা পর্যন্ত চালানো যায়—এটা ভুল।|Art. 6 c.4 lett. e CdS · istruzioni del costruttore|চেইনের নিজস্ব গতিসীমা থাকে (সাধারণত ৫০ কিমি/ঘণ্টা) ও রাস্তার নির্দেশও মানতে হয়; তাই ১০০ কিমি/ঘণ্টা কোনোভাবেই নয়।
1|Il retronebbia va spento quando la visibilità migliora.|দৃশ্যমানতা ভালো হলে রিয়ার ফগ-লাইট নেভাতে হবে।|Art. 153 CdS|ভালো দৃশ্যমানতায় জ্বালিয়ে রাখলে পেছনের চালকের চোখ ধাঁধায় ও ব্রেক-লাইটের সাথে গুলিয়ে যায়—তাই নেভাও।

## 12
1|La distanza di sicurezza deve aumentare quando la strada è bagnata.|ভেজা রাস্তায় নিরাপদ দূরত্ব বাড়াতে হবে।|Art. 141 CdS|ভেজা পিচে ব্রেকের দূরত্ব প্রায় দ্বিগুণ হয়, তাই একই দূরত্বে থাকলে থামা যাবে না—দূরত্ব বাড়িয়ে চলো।
1|La distanza di sicurezza dipende anche dalla velocità del veicolo che precede.|নিরাপদ দূরত্ব সামনের গাড়ির গতির উপরও নির্ভর করে।|Art. 141 CdS|সামনের গাড়ি দ্রুত থামলে তোমার প্রতিক্রিয়ার সময় কমে যায়; তাই তার গতি ও ব্রেকিং দেখে দূরত্ব ঠিক করো।
1|Lo spazio di frenatura aumenta con il carico del veicolo.|গাড়ির ভার বাড়লে ব্রেকের দূরত্ব বাড়ে।|Art. 141 CdS|ভারী গাড়ির গতি কমানো ও থামানো কঠিন, তাই পূর্ণ বোঝাই গাড়িতে বেশি দূরত্ব ও কম গতি রাখতে হয়।
0|Lo spazio di arresto non comprende il tempo di reazione del conducente.|থামার মোট দূরত্বে চালকের প্রতিক্রিয়ার সময় বাদ যায় না।|Art. 141 CdS|প্রতিক্রিয়া প্রায় ১ সেকেন্ড—এই সময়েই গাড়ি অনেক দূর এগিয়ে যায়; তাই মোট দূরত্ব = প্রতিক্রিয়া + ব্রেক।
1|Con pneumatici usurati lo spazio di frenatura aumenta.|ক্ষয়প্রাপ্ত টায়ারে ব্রেকের দূরত্ব বাড়ে।|Art. 141 CdS|খাঁজ কম হলে পানি সরাতে পারে না ও পাকড় কমে—তাই থামতে বেশি সময় লাগে; টায়ার ঠিক রাখা নিরাপত্তার অংশ।
1|Su fondo ghiacciato la distanza di sicurezza deve essere molto maggiore.|বরফে নিরাপদ দূরত্ব অনেক বেশি রাখতে হবে।|Art. 141 CdS|বরফে পাকড় প্রায় শূন্য—ব্রেকের দূরত্ব কয়েক গুণ বাড়ে, তাই ধীর গতি ও অনেক দূরত্ব ছাড়া উপায় নেই।
1|Chi segue un veicolo che trasporta un carico sporgente deve mantenere maggiore distanza.|বেরোনো মালবাহী গাড়ির পেছনে বেশি দূরত্ব রাখতে হবে।|Art. 141 CdS|মাল খসে পড়তে পারে বা গাড়ি হঠাৎ ব্রেক করতে পারে; দূরত্ব রাখলে প্রতিক্রিয়ার সময় পাওয়া যায়।
0|La distanza di sicurezza può essere ridotta nei tunnel per risparmiare spazio.|টানেলে জায়গা বাঁচাতে নিরাপদ দূরত্ব কমানো যায়—এটা ভুল।|Art. 141 CdS|টানেলে ব্রেক ও উদ্ধার কঠিন, ধোঁয়া জমে—তাই দূরত্ব কম নয়, বরং বেশি রাখা উচিত।
1|La stanchezza allunga il tempo di reazione e quindi lo spazio di arresto.|ক্লান্তি প্রতিক্রিয়ার সময় বাড়ায়, ফলে থামার দূরত্বও বাড়ে।|Art. 141 CdS|ক্লান্ত চালক ব্রেকে পা দিতে দেরি করেন; তাই দীর্ঘ যাত্রায় বিরতি ও দূরত্ব দুটোই দরকার।
1|In colonna è utile mantenere un margine per evitare tamponamenti a catena.|জ্যামে একটু ফাঁকা রাখলে শিকল-ধাক্কা (tamponamento a catena) এড়ানো যায়।|Art. 141 CdS|ফাঁকা রাখলে সামনের গাড়ি হঠাৎ থামলেও থামার জায়গা থাকে; একসাথে লেগে থাকলে ধাক্কা ছড়িয়ে পড়ে।

## 13
1|In prossimità di un incrocio devo regolare la velocità e prepararmi a fermarmi.|মোড়ের কাছে গতি ঠিক করে থামার প্রস্তুতি নিতে হবে।|Art. 141 CdS|মোড়ে গাড়ি হঠাৎ বেরোতে পারে বা পথচারী পার হতে পারে; গতি কমিয়ে দেখে এগোও।
1|Devo usare gli indicatori di direzione anche quando cambio corsia.|লেন বদলানোর সময়ও দিক-সংকেত দিতে হবে।|Art. 154 CdS|সংকেত ছাড়া লেন বদলালে পাশের গাড়ি বুঝতে পারে না—ধাক্কা লাগার বড় কারণ এটি।
1|Non posso circolare a zig-zag tra i veicoli in colonna.|জ্যামে গাড়ির মাঝে আঁকাবাঁকা (zig-zag) চালানো নিষেধ।|Art. 154 CdS|জিগজ্যাগে লেন বদল ও সাইকেলের ঝুঁকি বাড়ে; ধৈর্য ধরে নিজের লেনে থাকাই নিরাপদ।
0|Posso fermarmi in mezzo alla carreggiata per far scendere un passeggero in città.|শহরে যাত্রী নামাতে রাস্তার মাঝখানে থামা যায়—এটা ভুল।|Art. 158 CdS|মাঝখানে থামলে পেছনের ট্রাফিক বন্ধ ও দুর্ঘটনার ঝুঁকি; নিরাপদ জায়গা/পার্কিং খুঁজে থামতে হবে।
1|In una rotatoria devo dare la precedenza a chi è già dentro l'anello.|গোলচত্বরে যারা ইতিমধ্যে ভেতরে ঘুরছেন তাঁদের অগ্রাধিকার দিতে হবে।|Art. 145 CdS|ভেতরের গাড়ি আগে যাবে; ঢোকার আগে বাঁ দিকে দেখে ফাঁকা থাকলে তবেই ঢুকো।
1|È vietato circolare contromano anche su brevi tratti.|অল্প দূরত্বের জন্যও উল্টো পথে (contromano) চলা নিষেধ।|Art. 143 CdS|উল্টো পথে গেলে মুখোমুখি সংঘর্ষের ঝুঁকি; ভুল পথে পড়লে নিরাপদে ঘুরে সঠিক পথ ধরতে হবে।
`;
