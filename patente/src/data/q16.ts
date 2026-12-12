// Domande — batch aggiuntivo. Formato: V (1=vero, 0=falso) | italiano | bengali | riferimento italiano | perché in bengalese
// Il numero dopo ## è l'argomento ufficiale (1–25). Gli id delle domande precedenti non cambiano.
export const Q16 = `
## 2
1|Il segnale di curva pericolosa a destra impone di non sorpassare.|ডান দিকের বিপজ্জনক বাঁকের সাইনে ওভারটেক নিষেধ।|Art. 148 CdS|বাঁকে দেখা কম; ওভারটেক করলে বিপরীত দিকের গাড়ির সাথে সংঘর্ষ অনিবার্য।
1|Il segnale di strettoia simmetrica indica una riduzione della larghezza su entrambi i lati.|সিমেট্রিক সংকীর্ণতার সাইন দুই পাশ থেকেই প্রস্থ কমছে বোঝায়।|DPR 495/1992|দুই পাশেই জায়গা কম, তাই গতি কমিয়ে ডান পাশ ধরে নির্ভুলভাবে চলো।
0|Il segnale di caduta massi indica una zona senza pericoli.|পাথর পড়ার সাইন বিপদমুক্ত এলাকা বোঝায়—এটা ভুল।|DPR 495/1992|এটি বিপদ সংকেত; পাহাড়ি ঢাল থেকে পাথর পড়তে পারে—ধীরে চলো ও দাঁড়িও না।
1|Il segnale di discesa pericolosa avverte di una discesa ripida con rischio di frenata prolungata.|বিপজ্জনক ঢালু উৎরাইয়ের সাইন দীর্ঘ ব্রেকের ঝুঁকি জানায়।|DPR 495/1992|লম্বা ব্রেকে ব্রেক গরম হয়ে শক্তি হারায়; কম গিয়ার দিয়ে ইঞ্জিন-ব্রেক ব্যবহার করো।

## 16
1|La sosta è vietata in prossimità dei segnali stradali, se li nasconde.|সাইন ঢেকে ফেলে এমন জায়গায় পার্ক করা নিষেধ।|Art. 158 CdS|সাইন ঢাকা পড়লে অন্য চালক নির্দেশ দেখতে পান না; দুর্ঘটনার কারণ হয়।
1|È vietato sostare davanti a un passo carrabile senza autorizzazione.|অনুমতি ছাড়া গাড়ি প্রবেশপথের সামনে পার্ক করা নিষেধ।|Art. 158 CdS|বাড়ির গাড়ি ঢুকতে-বেরোতে পারে না; মালিকের অভিযোগে গাড়ি রিমুভালও হতে পারে।
0|La fermata è consentita in seconda fila per far scendere un passeggero.|যাত্রী নামাতে দুই সারিতে (দ্বিতীয় লাইনে) থামা যায়—এটা ভুল।|Art. 158 CdS|দ্বিতীয় সারিতে থামলে রাস্তা আটকায়; যাত্রী নামানো-ওঠানো এক সারিতেই নিরাপদে করতে হবে।
1|Il parcheggio in pendenza richiede sempre il freno a mano inserito.|ঢালু জায়গায় পার্ক করলে হ্যান্ডব্রেক সবসময় টানতে হবে।|Art. 158 CdS|হ্যান্ডব্রেক ছাড়া গাড়ি গড়িয়ে দুর্ঘটনা ঘটাতে পারে; গিয়ারও লাগাও।
1|È vietato sostare sui binari del tram.|ট্রামের রেলের উপর পার্ক করা নিষেধ।|Art. 158 CdS|ট্রাম থামাতে পারে না—চালককে জরিমানা দিতে হয় ও পুরো লাইন আটকে যায়।
1|La sosta su strada privata aperta al pubblico è soggetta alle regole del codice della strada.|জনসাধারণের জন্য খোলা ব্যক্তিগত রাস্তায়ও সড়কবিধির নিয়ম প্রযোজ্য।|Art. 2 CdS|‘প্রাইভেট’ বলে নিয়ম এড়ানো যায় না; ব্যবহার পাবলিক হলে নিয়মও প্রযোজ্য।
0|Posso lasciare il veicolo in sosta con le chiavi inserite.|চাবি লাগানো রেখে গাড়ি পার্ক করা যায়—এটা ভুল।|Art. 158 CdS|চাবি রেখে গেলে চুরি ও দুর্ঘটনার ঝুঁকি; চালককে গাড়ি থেকে দূরে গেলে চাবি সাথে নিতে হয়।
1|È vietato sostare davanti alle uscite di sicurezza e ai passi carrai dei mezzi di soccorso.|জরুরি বহির্গমন ও উদ্ধারকারীর প্রবেশপথের সামনে পার্ক নিষেধ।|Art. 158 CdS|অ্যাম্বুলেন্স/ফায়ার আটকে গেলে জীবনহানি হতে পারে; তাই কঠোর নিষেধ।
1|La sosta in curva o in prossimità di un dosso riduce la visibilità e quindi è vietata.|বাঁক বা চূড়ার কাছে পার্ক করা দৃশ্যমানতা কমায়, তাই নিষেধ।|Art. 158 CdS|ওই জায়গায় অন্য চালক তোমাকে দেরিতে দেখেন; মুখোমুখি সংঘর্ষের বড় ঝুঁকি।
1|Prima di partire dalla sosta devo controllare gli specchietti e segnalare.|পার্কিং থেকে বেরোনোর আগে আয়না দেখে সংকেত দিতে হবে।|Art. 154 CdS|হঠাৎ রাস্তায় নামলে পেছন থেকে আসা গাড়ি বা সাইকেলের সাথে ধাক্কা লাগে।

## 17
1|In autostrada è vietato il transito dei veicoli che non possono superare gli 80 km/h.|অটোস্ট্রাডায় ৮০ কিমি/ঘণ্টার নিচে চলা যান চলাচল নিষেধ।|Art. 176 CdS|ধীর যান গতিপ্রবাহ ভেঙে দুর্ঘটনা ঘটায়; তাই ন্যূনতম গতির শর্ত।
1|In autostrada è obbligatorio usare le luci anabbaglianti anche di giorno.|অটোস্ট্রাডায় দিনের বেলাতেও anabbaglianti জ্বালানো বাধ্যতামূলক।|Art. 152 CdS|উচ্চ গতিতে দূর থেকে গাড়ি দেখা যায়; লাইট না জ্বালালে জরিমানা হয়।
1|In autostrada devo mantenere la destra e usare la corsia di sinistra solo per sorpassare.|অটোস্ট্রাডায় ডান পাশ ধরে চলতে হবে, বাঁ লেন শুধু ওভারটেকের জন্য।|Art. 176 CdS|বাঁ লেন আটকে রাখলে পুরো গতিপ্রবাহ ব্যাহত হয় ও জরিমানা হয়।
0|In autostrada posso fermarmi sulla corsia di emergenza per cambiare un passeggero.|অটোস্ট্রাডার জরুরি লেনে যাত্রী বদলাতে থামা যায়—এটা ভুল।|Art. 176 CdS|জরুরি লেন কেবল জরুরি কাজের জন্য; যাত্রী বদলাতে সার্ভিস এরিয়ায় যাও।
1|L'uscita dall'autostrada va preparata con anticipo portandosi sulla corsia di destra.|অটোস্ট্রাডা থেকে বেরোনোর প্রস্তুতি আগে থেকেই নিয়ে ডান লেনে যেতে হবে।|Art. 176 CdS|শেষ মুহূর্তে কাটলে পেছনের গাড়ির সাথে ধাক্কা ও গার্ডরেলে আঘাত লাগতে পারে।
1|Se perdo un'uscita in autostrada devo proseguire fino alla successiva.|এক্সিট মিস করলে পরের এক্সিট পর্যন্ত যেতে হবে।|Art. 176 CdS|রিভার্স বা ইউ-টার্ন অটোস্ট্রাডায় নিষেধ; পরের এক্সিটই একমাত্র নিরাপদ সমাধান।
1|In caso di nebbia fitta in autostrada posso usare le aree di servizio per fermarmi.|ঘন কুয়াশায় অটোস্ট্রাডায় থামতে চাইলে সার্ভিস এরিয়া ব্যবহার করা যায়।|Art. 176 CdS|রাস্তায় থামা বিপজ্জনক; সার্ভিস এরিয়া নিরাপদ ও অনুমোদিত জায়গা।
1|Il carico non deve superare i limiti di sagoma previsti per il veicolo.|মাল গাড়ির অনুমোদিত মাপের বাইরে বের হতে পারবে না।|Art. 164 CdS|বেরোলে নির্দিষ্ট চিহ্ন ও অনুমতি লাগে; না মানলে জরিমানা ও অন্য যানের জন্য বিপদ।
0|Posso trasportare persone nel rimorchio.|ট্রেলারে মানুষ বহন করা যায়—এটা ভুল।|Art. 164 CdS|ট্রেলারে নিরাপত্তা ব্যবস্থা নেই; ব্রেক বা ধাক্কায় ভেতরের ব্যক্তি গুরুতর আহত হন।
1|Un veicolo fermo in avaria deve esporre il triangolo anche di giorno fuori dai centri abitati.|শহরের বাইরে দিনের বেলাও বিকল গাড়িকে ট্রায়াঙ্গল দেখাতে হবে।|Art. 162 CdS|দিনেও দূর থেকে দেখা কম হতে পারে; ট্রায়াঙ্গল ও ভেস্ট দুটোই দরকার।
1|Le corsie di accelerazione e decelerazione servono per adeguare la velocità al traffico.|ত্বরণ ও মন্দন লেন ট্রাফিকের গতির সাথে মেলাতে কাজ করে।|Art. 176 CdS|এগুলো ব্যবহার না করে সরাসরি ঢুকলে/বেরোলে গতির পার্থক্যে সংঘর্ষ হয়।
1|In autostrada è vietato trainare veicoli in avaria se non con mezzi autorizzati.|অটোস্ট্রাডায় অনুমোদিত যান ছাড়া বিকল গাড়ি টেনে নেওয়া নিষেধ।|Art. 176 CdS|সাধারণ দড়িতে টানলে দুর্ঘটনা ও জ্যাম হয়; বিশেষ উদ্ধারকারী ডাকতে হয়।

## 18
1|Le luci abbaglianti possono essere usate solo fuori dai centri abitati e quando non abbagliano altri.|abbaglianti শুধু শহরের বাইরে এবং অন্যকে চোখে আলো না লাগালে ব্যবহার করা যায়।|Art. 153 CdS|শহরে বা সামনে গাড়ি থাকলে এগুলো নিষেধ; চোখ ধাঁধিয়ে দুর্ঘটনা ঘটে।
1|I proiettori anabbaglianti vanno accesi anche con la pioggia.|বৃষ্টিতেও anabbaglianti জ্বালাতে হবে।|Art. 152 CdS|বৃষ্টিতে দেখা কম; লাইট না জ্বালালে অন্যরা তোমাকে দেখতে পায় না।
0|Le luci di posizione da sole sono sufficienti per circolare di notte fuori dai centri abitati.|রাতে শহরের বাইরে শুধু পজিশন-লাইট যথেষ্ট—এটা ভুল।|Art. 151 CdS|পজিশন লাইট গাড়ি দেখায় কিন্তু রাস্তা আলোকিত করে না; anabbaglianti লাগতেই হবে।
1|Il clacson va usato solo per evitare un pericolo.|হর্ন শুধু বিপদ এড়াতে ব্যবহার করতে হবে।|Art. 156 CdS|শহরে অকারণে হর্ন বাজানো নিষেধ; শব্দ দূষণ ও আতঙ্ক তৈরি হয়।
1|Le spie di direzione (frecce) devono funzionare e vanno usate anche per il cambio di corsia.|ইন্ডিকেটর (তীরবাতি) ঠিক থাকতে হবে এবং লেন বদলাতেও ব্যবহার করতে হবে।|Art. 154 CdS|নষ্ট ইন্ডিকেটরে অন্যরা বুঝতে পারে না; লেন বদলে ধাক্কা লাগে।
1|La spia dell'ABS accesa indica un possibile guasto al sistema di frenata antibloccaggio.|ABS বাতি জ্বললে অ্যান্টি-লক ব্রেকিং সিস্টেমে ত্রুটি থাকতে পারে।|Art. 79 CdS|ABS কাজ না করলে জরুরি ব্রেকে চাকা লক হয় ও নিয়ন্ত্রণ হারায়; দ্রুত সার্ভিসে যাও।
0|Il retronebbia può essere usato insieme agli abbaglianti in città.|শহরে retronebbia ও abbaglianti একসাথে ব্যবহার করা যায়—এটা ভুল।|Art. 153 CdS|শহরে abbaglianti ও ভালো দৃশ্যমানতায় retronebbia—দুটোই নিষেধ; অন্য চালকের চোখ ধাঁধায়।
1|Con il parabrezza appannato si usa il climatizzatore o lo sbrinatore.|কাচ কুয়াশাচ্ছন্ন হলে এসি বা ডিফ্রস্টার ব্যবহার করতে হবে।|Art. 141 CdS|কুয়াশাচ্ছন্ন কাচে রাস্তা দেখা যায় না—এটি চালানোর আগেই ঠিক করা বাধ্যতামূলক।

## 20
1|La patente B consente di guidare autoveicoli fino a 3.500 kg.|B লাইসেন্সে ৩,৫০০ কেজি পর্যন্ত যান চালানো যায়।|Art. 116 CdS|অনুমোদিত ওজনের বাইরে গেলে সেই গাড়ির জন্য আলাদা শ্রেণি (C) লাগে।
1|Per guidare un veicolo con rimorchio pesante serve una categoria di patente specifica.|ভারী ট্রেলার টানতে নির্দিষ্ট শ্রেণির লাইসেন্স দরকার।|Art. 116 CdS|B96/BE ইত্যাদি আলাদা শ্রেণি; না থাকলে জরিমানা ও বীমা সমস্যা।
0|Il foglio rosa può essere usato senza accompagnatore dopo le prime lezioni.|প্রথম ক্লাসের পর ফoglio rosa নিয়ে সঙ্গী ছাড়া চালানো যায়—এটা ভুল।|Art. 122 CdS|সর্বদা যোগ্য accompanatore (=১০ বছরের অভিজ্ঞ লাইসেন্সধারী) থাকতে হবে; নইলে জরিমানা।
1|In caso di incidente è obbligatorio esibire patente e documenti alle autorità.|দুর্ঘটনায় পুলিশকে লাইসেন্স ও কাগজ দেখাতে হবে।|Art. 180 CdS|না দেখালে জরিমানা; তথ্য গোপন করলে আরও বড় সমস্যা।
1|La patente può essere revocata in caso di gravi violazioni ripetute.|বারবার গুরুতর নিয়ম ভাঙলে লাইসেন্স বাজেয়াপ্ত (revoca) হতে পারে।|Art. 130 CdS|revoca মানে নতুন করে পরীক্ষা; তাই পয়েন্ট ও নিয়ম দুটোই খেয়াল রাখো।
1|Il neopatentato deve rispettare limiti di velocità più bassi sui principali tipi di strada.|নিওপ্যাটেন্টাতোকে প্রধান রাস্তাগুলোতে কম গতি সীমা মানতে হয়।|Art. 117 CdS|অটোস্ট্রাডায় ১০০, প্রধান শহরতলি রাস্তায় ৯০—প্রথম ৩ বছরে; না মানলে জরিমানা।
0|La patente scaduta è valida fino a 30 giorni dopo la scadenza.|মেয়াদোত্তীর্ণ লাইসেন্স আরও ৩০ দিন বৈধ থাকে—এটা ভুল।|Art. 126 CdS|মেয়াদ শেষের পরের দিন থেকেই চালানো নিষেধ; কোনো গ্রেস পিরিয়ড নেই।
1|Chi guida con patente falsa commette reato.|জাল লাইসেন্স দিয়ে চালানো অপরাধ।|Art. 497 Codice Penale|জাল দলিল ব্যবহার ফৌজদারি অপরাধ; জেল ও লাইসেন্স পাওয়ার অধিকার হারানো হতে পারে।
`;
