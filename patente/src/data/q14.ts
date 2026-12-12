// Domande — batch aggiuntivo. Formato: V (1=vero, 0=falso) | italiano | bengali | riferimento italiano | perché in bengalese
// Il numero dopo ## è l'argomento ufficiale (1–25). Gli id delle domande precedenti non cambiano.
export const Q14 = `
## 1
1|La strada è l'area a uso pubblico destinata alla circolazione di veicoli e pedoni.|রাস্তা (strada) হলো জনসাধারণের চলাচলের জন্য নির্ধারিত এলাকা—যান ও পথচারী উভয়ের।|Art. 2 CdS|রাস্তা শুধু গাড়ির নয়, পথচারীরও; তাই পথচারীর অংশ ও অগ্রাধিকার সম্মান করতে হয়।
1|Il salvagente è uno spazio rialzato che protegge i pedoni in attesa del tram o dell'autobus.|সালভাজেন্তে উঁচু নিরাপদ জায়গা যেখানে পথচারীরা ট্রাম/বাসের জন্য অপেক্ষা করেন।|Art. 3 CdS|সেখানে গাড়ি ঢুকলে অপেক্ষারত পথচারীরা বিপদে পড়েন—তাই পার্ক বা চলাচল নিষেধ।
0|La corsia di emergenza fa parte delle normali corsie di marcia.|জরুরি লেন সাধারণ চলাচলের লেনের অংশ—এটা ভুল।|Art. 3 CdS|জরুরি লেন আলাদা, শুধু বিকল গাড়ি ও উদ্ধারকারীর জন্য; সাধারণ চলাচলে ব্যবহার নিষেধ।
1|La pista ciclabile è una parte della strada riservata alle biciclette.|সাইকেল-লেন রাস্তার যে অংশ শুধু সাইকেলের জন্য সংরক্ষিত।|Art. 3 CdS|সেখানে গাড়ি বা মোপেড ঢুকলে জরিমানা; সাইকেল আরোহীর নিরাপত্তা এই আলাদা পথের উপর নির্ভর করে।
1|Il veicolo è una macchina che circola su strada guidata da una persona.|যানবাহন (veicolo) হলো রাস্তায় চলা যন্ত্র যা একজন চালান।|Art. 46 CdS|সংজ্ঞায় গাড়ি, বাইক, সাইকেল, এমনকি ঠেলাগাড়িও পড়ে; তাই নিয়মগুলো প্রায় সব ক্ষেত্রেই প্রযোজ্য।
0|Il pedone è chi guida un veicolo a motore.|পথচারী (pedone) হলো মোটরযান চালানো ব্যক্তি—এটা ভুল।|Art. 3 CdS|পথচারী হলো হেঁটে চলা ব্যক্তি (হুইলচেয়ার, ঠেলাগাড়ি চালানো ব্যক্তিও); মোটরযান চালক নন।
1|L'utente debole della strada è chi è più esposto ai rischi, come pedoni, ciclisti e motociclisti.|‘দুর্বল সড়ক ব্যবহারকারী’ (utente debole) হলো পথচারী, সাইকেল ও মোটরসাইকেল চালক—যাঁরা বেশি ঝুঁকিতে।|Art. 3 CdS|গাড়িচালকের দায়িত্ব এঁদের প্রতি বেশি সতর্ক থাকা; ধাক্কা লাগলে এঁদের ক্ষতিই বেশি হয়।
1|L'area pedonale è una zona riservata ai pedoni dove il transito dei veicoli è vietato salvo autorizzazione.|পথচারী এলাকা (area pedonale) পথচারীর জন্য সংরক্ষিত; অনুমতি ছাড়া যান চলাচল নিষেধ।|Art. 3 CdS|এখানে শিশু ও পথচারীরা নিরাপদে চলেন; অনুমতি ছাড়া ঢুকলে জরিমানা।

## 6
1|Le strisce di delimitazione delle corsie possono essere continue o discontinue.|লেনের সীমানা-দাগ টানা (continua) বা ভাঙা (discontinua) হতে পারে।|DPR 495/1992 · fig. II 415|টানা = পার হওয়া নিষেধ, ভাঙা = নিরাপদ হলে পার হওয়া যায়; এই পার্থক্যই পরীক্ষায় বারবার আসে।
1|La linea di arresto è la striscia trasversale bianca dove fermarsi al semaforo rosso o allo STOP.|থামার রেখা (linea di arresto) হলো সাদা আড়াআড়ি দাগ—লাল বাতি/STOP-এ এখানেই থামতে হয়।|DPR 495/1992 · fig. II 432|রেখার আগে থামলে পথচারী পারাপার ও মোড় খালি থাকে; রেখা পেরিয়ে থামলে অন্যরা আটকায়।
0|Le frecce direzionali sull'asfalto possono essere ignorate se la corsia è libera.|রাস্তায় আঁকা দিক-তীর লেন ফাঁকা থাকলেও উপেক্ষা করা যায় না।|Art. 140 CdS|তীর নির্দেশ করে ওই লেন থেকে কোন দিকে যাওয়া যাবে; উল্টো গেলে জরিমানা ও দুর্ঘটনার ঝুঁকি।
1|Le isole di traffico delimitate da strisce bianche non devono essere occupate dai veicoli.|সাদা দাগে ঘেরা ট্রাফিক-আইল্যান্ডে গাড়ি ঢোকানো বা দাঁড় করানো নিষেধ।|DPR 495/1992|আইল্যান্ড গাড়ি আলাদা করার জন্য; সেখানে ঢুকলে ধাক্কা ও সাইনের ক্ষতি হয়।
1|Le strisce di sosta vietata possono essere accompagnate da segnaletica verticale.|পার্কিং নিষেধের দাগের সাথে উল্লম্ব সাইনও থাকতে পারে।|Art. 158 CdS|দুটোই একই নিষেধ বোঝায়; সাইন না দেখলেও দাগ মানতে হবে—দাগও বাধ্যতামূলক।
0|Su una strada a senso unico la linea di margine sinistra è sempre continua.|একমুখী রাস্তায় বাঁ কিনারার দাগ সবসময় টানা—এটা ভুল।|DPR 495/1992|কিনারার দাগ রাস্তার গঠন অনুযায়ী টানা বা ভাঙা হতে পারে; তাই ‘সবসময়’ বলা যায় না।
1|Le strisce pedonali rialzate servono a rallentare i veicoli e favorire i pedoni.|উঁচু জেব্রা পারাপার গাড়িকে ধীর করতে ও পথচারীকে সুবিধা দিতে কাজ করে।|DPR 495/1992|উঁচু ঢিবিতে গাড়ি ধীরে না গেলে লাফিয়ে ওঠে; তাই গতি কমিয়ে পার হতে হয়।

## 7
1|Il semaforo per i pedoni ha due luci: rossa e verde.|পথচারীর সেমাফোরে দুই বাতি—লাল ও সবুজ।|DPR 495/1992|সবুজ = পার হও, লাল = অপেক্ষা; গাড়ির সেমাফোরের সাথে গুলিয়ে ফেলা যাবে না।
1|Il semaforo giallo lampeggiante in prossimità di un attraversamento indica prudenza.|পথচারী পারাপারের কাছে হলুদ ঝলকানি বাতি সতর্কতা বোঝায়।|DPR 495/1992|সেখানে পথচারী থাকতে পারেন; গতি কমিয়ে পথ দেওয়ার প্রস্তুতি নাও।
0|Il semaforo con luce rossa consente la svolta a destra senza fermarsi.|লাল বাতিতে থামা ছাড়া ডানে ঘোরা যায়—এটা ভুল।|Art. 41 CdS|লাল মানে থামো; কোনো সাইনে আলাদা অনুমতি না থাকলে ঘোরাও নিষেধ।
1|Il semaforo di corsia con freccia rossa vieta l'uso di quella corsia.|লেনের সেমাফোরে লাল তীর সেই লেনে চলা নিষেধ করে।|Art. 41 CdS|লাল তীর মানে লেন বন্ধ; অন্য লেনে যেতে হবে—না হলে গাড়ি আটকে দুর্ঘটনা।
1|Il vigile con le braccia aperte lateralmente consente il passaggio ai veicoli che provengono dalle sue spalle e lo vieta a quelli che arrivano di fronte.|পুলিশ দুই হাত পাশে ছড়ালে সামনের দিক থেকে আসা গাড়ি থামে, পেছন থেকে আসা গাড়ি যায়।|Art. 43 CdS · fig. II 391|হাতের ইশারা মাথায় রাখো; ভুল বুঝলে সেমাফোর সবুজ হলেও বিপদ।
0|Se il semaforo resta spento per molto tempo posso attraversare senza guardare.|সেমাফোর অনেকক্ষণ বন্ধ থাকলেও না দেখে পার হওয়া যায়—এটা ভুল।|Art. 146 CdS|বাতি বন্ধ মানে সাইন/ডান-অগ্রাধিকার নিয়ম প্রযোজ্য; না দেখে গেলে সংঘর্ষের দায় নিজের।
1|I semafori possono essere integrati da segnali acustici per non vedenti.|অন্ধ ব্যক্তিদের জন্য সেমাফোরে শব্দ-সংকেতও থাকতে পারে।|Legge 28/1999 · DPR 503/1996|শব্দসংকেত কোন দিকে হাঁটা নিরাপদ তা জানায়; চালকদের এই ব্যবস্থার প্রতি সম্মান দেখানো উচিত।

## 13
1|Prima di cambiare corsia devo segnalare e controllare gli specchietti.|লেন বদলানোর আগে সংকেত দিয়ে আয়না দেখতে হবে।|Art. 154 CdS|সংকেত ছাড়া বদলালে পাশের গাড়ি বুঝতে পারে না; আয়না না দেখলে অন্ধ কোণের গাড়ির সাথে ধাক্কা।
1|Devo mantenere la destra anche quando la strada è libera.|রাস্তা ফাঁকা থাকলেও ডান পাশ ধরে চলতে হবে।|Art. 143 CdS|ডান পাশ ধরে চললে বিপরীত দিকের গাড়ি ও ওভারটেককারীর জন্য জায়গা থাকে।
0|Posso circolare a velocità molto ridotta in mezzo alla strada se sto cercando un indirizzo.|ঠিকানা খুঁজতে রাস্তার মাঝখানে খুব ধীরে চালানো যায়—এটা ভুল।|Art. 141 CdS|ধীর গাড়ি ট্রাফিক আটকায় ও দুর্ঘটনা ঘটায়; ঠিকানা খুঁজতে নিরাপদে থামো।
1|In una strada a più corsie devo usare quella più a destra se le altre sono libere.|একাধিক লেনের রাস্তায় অন্য লেন ফাঁকা থাকলে ডানের লেন ব্যবহার করতে হবে।|Art. 143 CdS|বাম লেন ওভারটেকের জন্য; ডান লেন ফাঁকা রেখে বামে চললে জরিমানা ও ট্রাফিক বাধা।
1|Devo dare la precedenza ai veicoli che provengono dal senso opposto quando la mia corsia è occupata da un ostacolo.|নিজের লেনে বাধা থাকলে বিপরীত দিকের গাড়িকে পথ দিতে হবে।|Art. 143 CdS|বাধা পাশ কাটাতে গিয়ে উল্টো দিকের গাড়ির পথ আটকানো যাবে না; না হলে মুখোমুখি সংঘর্ষ।
1|Le porte del veicolo devono essere chiuse durante la marcia.|চলার সময় গাড়ির দরজা বন্ধ থাকতে হবে।|Art. 157 CdS|খোলা দরজায় সাইকেল বা পথচারী ধাক্কা খায়; যাত্রীও পড়ে যেতে পারেন।
0|È consentito trasportare persone nel vano bagagli.|মালামালের কামরায় (bagagliaio) মানুষ বহন করা যায়—এটা ভুল।|Art. 169 CdS|ব্যাগেজ রুমে বাতাস ও বেল্ট নেই; ব্রেক বা ধাক্কায় ভেতরের ব্যক্তি গুরুতর আহত হন।
1|In caso di ingorgo devo lasciare liberi gli incroci.|জ্যামের সময় মোড় খালি রাখতে হবে।|Art. 141 CdS|মোড় আটকে গেলে চার দিকের ট্রাফিক বন্ধ হয় ও অ্যাম্বুলেন্স আটকায়; তাই মোড়ে ঢুকবে না যদি বেরোনোর জায়গা না থাকে।

## 19
1|Il seggiolino per bambini va montato sul sedile posteriore quando possibile.|সম্ভব হলে শিশুর সিট পেছনের সিটে বসাতে হবে।|Art. 172 CdS|সামনের সিটে এয়ারব্যাগ শিশুর জন্য বিপজ্জনক; পেছনের সিট বেশি নিরাপদ।
1|I bambini non devono essere lasciati soli in auto.|শিশুদের গাড়িতে একা রাখা যাবে না।|Art. 172 CdS|গরমে গাড়ির ভেতর তাপমাত্রা দ্রুত বাড়ে—শিশুর প্রাণঘাতী বিপদ; বাইরে গেলেও শিশুকে সাথে নাও।
0|Il casco può essere slacciato mentre si guida il ciclomotore.|মোপেড চালানোর সময় হেলমেটের স্ট্র্যাপ খোলা রাখা যায়—এটা ভুল।|Art. 171 CdS|খোলা স্ট্র্যাপে ধাক্কায় হেলমেট খুলে যায়—হেলমেটই তখন ক্ষতির কারণ হয়; স্ট্র্যাপ সবসময় আটকাও।
1|Le cinture posteriori sono obbligatorie come quelle anteriori.|পেছনের সিটবেল্টও সামনের মতোই বাধ্যতামূলক।|Art. 172 CdS|পেছনের যাত্রী বেল্ট না পরলে ধাক্কায় সামনে ছিটকে এসে সামনের যাত্রী ও নিজে আহত হন।
1|Un seggiolino danneggiato in un incidente va sostituito.|দুর্ঘটনায় ক্ষতিগ্রস্ত চাইল্ড-সিট বদলাতে হবে।|Art. 172 CdS|ধাক্কার পর সিটের গঠন দুর্বল হয়ে যায়—পরের দুর্ঘটনায় সুরক্ষা দেয় না; তাই নতুন সিট নাও।
1|I sistemi di ritenuta devono essere omologati.|সিটবেল্ট ও চাইল্ড-সিট অনুমোদিত (omologato) হতে হবে।|Art. 172 CdS|অনুমোদনহীন সিট পরীক্ষায় উত্তীর্ণ নয়—ধাক্কায় কাজ করে না; কেনার আগে লেবেল দেখো।
0|L'airbag può essere disattivato con il bambino sul sedile anteriore senza rischi.|এয়ারব্যাগ বন্ধ করে সামনের সিটে শিশু রাখলে কোনো ঝুঁকি নেই—এটা ভুল।|Art. 172 CdS|সামনের সিটেই শিশু সবচেয়ে ঝুঁকিতে; সম্ভব হলে পেছনের সিট ব্যবহার করো, সিটটি পেছনমুখী হলে অবশ্যই এয়ারব্যাগ বন্ধ করতে হবে।
1|Il giubbotto retroriflettente deve essere a portata di mano nel veicolo.|রিফ্লেক্টিভ ভেস্ট গাড়িতে হাতের কাছে থাকতে হবে।|Art. 162 CdS|বিকল হলে গাড়ি থেকে নেমেই পরতে হয়; বুটে বন্ধ থাকলে সময়মতো পাওয়া যায় না।
`;
