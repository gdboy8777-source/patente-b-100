// Domande — batch aggiuntivo. Formato: V (1=vero, 0=falso) | italiano | bengali | riferimento italiano | perché in bengalese
// Il numero dopo ## è l'argomento ufficiale (1–25). Gli id delle domande precedenti non cambiano.
export const Q15 = `
## 1
1|Il bordo della carreggiata delimita la parte destinata al transito dei veicoli.|ক্যারেজিয়াগার কিনারা যান চলাচলের অংশের সীমা নির্দেশ করে।|Art. 3 CdS|এই সীমা পেরিয়ে ফুটপাত/ব্যানকিনায় গেলে অন্য ব্যবহারকারীর ক্ষতি হয়।
1|La strada extraurbana principale ha carreggiate indipendenti o separate da spartitraffico.|extraurbana principale-এ আলাদা ক্যারেজিয়াগা বা মিডিয়ান থাকে।|Art. 2 CdS|তাই গতি বেশি (110) ও বিপরীত দিকের সাথে সংঘর্ষ কম; তবু সতর্কতা লাগে।
0|Il centro abitato inizia dove ci sono i primi negozi.|প্রথম দোকান দেখলেই শহর শুরু ধরা হয়—এটা ভুল।|Art. 3 CdS|শহরের শুরু-শেষ নির্দিষ্ট সাইন দিয়ে চিহ্নিত; দোকান দেখে অনুমান করা যায় না।
1|Il marciapiede è destinato ai pedoni ed è separato dalla carreggiata.|ফুটপাত পথচারীর জন্য এবং ক্যারেজিয়াগা থেকে আলাদা।|Art. 3 CdS|গাড়ি ফুটপাতে উঠলে পথচারীর নিরাপত্তা নষ্ট হয়; পার্কিংও নিষেধ।

## 3
1|Il divieto di transito vale 24 ore su 24 se non è accompagnato da pannelli di orario.|সময়-প্যানেল না থাকলে চলাচল নিষেধ দিনরাত ২৪ ঘণ্টা প্রযোজ্য।|DPR 495/1992|রাতে খালি দেখে ঢুকে পড়া ভুল; ক্যামেরা/পুলিশ রাতেও ধরে।
1|Un divieto di sosta con pannello di eccezione per i residenti non vale per i residenti.|বাসিন্দাদের জন্য ব্যতিক্রম-প্যানেল থাকলে তাঁদের উপর নিষেধ প্রযোজ্য নয়।|DPR 495/1992 · pannello II 4|প্যানেল ঠিক করে পড়া জরুরি; ব্যতিক্রম বুঝতে না পারলে অকারণ জরিমানা বা অনুমতি ভেঙে পার্ক।
0|Il segnale di divieto di transito può essere ignorato se si procede a piedi.|চলাচল নিষেধ সাইন হেঁটে গেলে উপেক্ষা করা যায়—এটা ভুল।|DPR 495/1992|অনেক নিষেধ পথচারীর জন্যও প্রযোজ্য (যেমন টানেল/মোটরওয়ে); সাইনের ধরন দেখে বুঝতে হবে।
1|Il divieto di sorpasso termina con il segnale di fine divieto o con un nuovo segnale che lo modifica.|ওভারটেক নিষেধ ‘নিষেধ শেষ’ সাইন বা নতুন সাইনে শেষ/বদলায়।|Art. 148 CdS|মাঝে কোনো মোড় পেরোলেও নিয়ম শেষ হয় না; সাইন না আসা পর্যন্ত ধরে রাখো।

## 4
1|Il segnale di fine pista ciclabile indica che la pista termina e i ciclisti tornano sulla carreggiata.|সাইকেল-লেন শেষের সাইন বোঝায় পথ শেষ, সাইকেল আরোহীরা ক্যারেজিয়াগায় ফিরছেন।|DPR 495/1992|তাই ওই জায়গায় গাড়িচালকদের বাড়তি সতর্ক থাকা উচিত।
1|Il segnale di velocità minima consigliata ha fondo blu e indica una velocità adeguata in condizioni normali.|প্রস্তাবিত গতির সাইন নীল পটভূমির এবং স্বাভাবিক অবস্থায় উপযুক্ত গতি বোঝায়।|DPR 495/1992|এটি বাধ্যবাধকতা নয়, পরামর্শ; তাই গতি সীমা নয়—আবহাওয়া খারাপ হলে কমাতে হবে।
0|Il segnale di passaggio obbligatorio a destra consente di passare a sinistra se c'è spazio.|‘ডান দিক দিয়ে যাওয়ার বাধ্যতামূলক পথ’ সাইনে জায়গা থাকলেও বাঁ দিক দিয়ে যাওয়া যায় না।|DPR 495/1992|বাধ্যতামূলক পথের অর্থ একটাই—সাইন যেদিকে বলছে সেদিকেই; অন্যথায় বাধায় ধাক্কা।
1|Il segnale di direzione obbligatoria in rotatoria impone il senso di circolazione antiorario.|গোলচত্বরে বাধ্যতামূলক দিকের সাইন ঘড়ির কাঁটার উল্টো ঘোরার নির্দেশ দেয়।|DPR 495/1992|ইতালিতে গোলচত্বরের দিক এই নিয়মেই; উল্টো ঘুরলে মুখোমুখি সংঘর্ষ।

## 5
1|Il segnale di STOP è accompagnato spesso da una linea di arresto sulla carreggiata.|STOP সাইনের সাথে রাস্তায় থামার রেখা থাকে।|DPR 495/1992 · fig. II 432|রেখার আগে থামতে হয়; রেখা পেরিয়ে থামলে পথচারী ও মোড়ের পথ আটকায়।
1|Il segnale di dare precedenza ha forma triangolare con il vertice verso il basso.|‘অগ্রাধিকার দাও’ সাইন ত্রিভুজাকার, শীর্ষ নিচের দিকে।|DPR 495/1992 · fig. II 36|আকৃতি দেখেই চেনা যায় দূর থেকে—এটি ইতালির সড়কবিধিতে নির্দিষ্ট।
0|Il segnale di STOP consente di proseguire lentamente senza arrestarsi se non arriva nessuno.|কেউ না এলে STOP-এ ধীরে গিয়ে না থেমে চলে যাওয়া যায়—এটা ভুল।|Art. 145 CdS|STOP মানে সম্পূর্ণ থামা বাধ্যতামূলক; না থামলে জরিমানা ও দুর্ঘটনার দায়।
1|Il segnale di diritto di precedenza nei sensi unici alternati dà la precedenza al conducente che lo vede.|এক-লেন বিকল্প পথে ‘অগ্রাধিকার’ সাইন যে দেখছে তাকে অগ্রাধিকার দেয়।|DPR 495/1992 · fig. II 45|তুমি আগে যাবে, উল্টো দিক অপেক্ষা করবে; তবু সংকীর্ণ পথে সতর্কে এগোও।
1|Prima di impegnare un incrocio con segnale di dare precedenza devo rallentare e guardare entrambi i lati.|‘অগ্রাধিকার দাও’ মোড়ে ঢোকার আগে গতি কমিয়ে দুই দিক দেখতে হবে।|Art. 145 CdS|এক দিক না দেখলে সাইকেল বা বাইক বাদ পড়ে; দুর্ঘটনার বড় কারণ এটিই।
1|In caso di incrocio con precedenza a destra, devo dare la precedenza ai veicoli che provengono da destra anche se sono su una strada sterrata.|ডান-অগ্রাধিকারে ডান দিক থেকে আসা গাড়িকে পথ দিতে হবে, রাস্তা কাঁচা হলেও।|Art. 145 CdS|অগ্রাধিকার রাস্তার ধরনের উপর নির্ভর করে না; সাইন না থাকলে ডান দিকের নিয়মই প্রযোজ্য।
0|Chi ha il segnale di STOP deve dare la precedenza solo ai veicoli a motore.|STOP-এ শুধু মোটরযানকে পথ দিতে হবে—এটা ভুল।|Art. 145 CdS|পথচারী, সাইকেল, এমনকি পশুচালিত যান—সবাইকে পথ দিতে হবে; ‘শুধু গাড়ি’ ভাবা ভুল।
1|Il segnale di fine dare precedenza non esiste: il segnale di dare precedenza vale solo nel punto in cui è posto.|‘অগ্রাধিকার দাও’ সাইনের নির্দিষ্ট ‘শেষ’ সাইন নেই—এটি শুধু যেখানে বসানো সেখানেই প্রযোজ্য।|DPR 495/1992|তাই ওই মোড় পেরোলেই নিয়ম শেষ; ভুলে পরেও অপেক্ষা করলে ট্রাফিক আটকায়।
1|In una rotatoria con segnale di dare precedenza, i veicoli in entrata devono attendere.|‘অগ্রাধিকার দাও’ সাইনযুক্ত গোলচত্বরে ঢোকার গাড়িগুলোকে অপেক্ষা করতে হবে।|Art. 145 CdS|ভেতরের গাড়ি আগে যাবে; ঢোকার সময় বাঁ দিকে দেখে ফাঁকা থাকলে তবেই ঢুকো।
1|Se due veicoli si incontrano su una strada di montagna stretta, deve retrocedere quello che ha più facilità di manovra.|পাহাড়ি সরু রাস্তায় দুটি গাড়ি এলে যে সহজে পেছাতে পারে সে পেছাবে।|Art. 149 CdS|সাধারণত ছোট/হালকা গাড়ি বা যে ঢালের উপরে আছে সে পিছোবে; নিয়ম না মানলে দুই দিক আটকে যায়।

## 8
1|Il segnale di preavviso di intersezione indica che più avanti c'è un incrocio importante.|মোড়ের পূর্বসূচনা সাইন জানায় সামনে বড় চৌরাস্তা আসছে।|DPR 495/1992 · fig. II 210|আগেই লেন বেছে নিতে হয়; শেষ মুহূর্তে লেন বদলালে ধাক্কা ও জ্যাম।
1|I segnali di direzione possono indicare più località con le relative distanze.|দিক-সাইনে একাধিক গন্তব্য ও তাদের দূরত্ব থাকতে পারে।|DPR 495/1992|দূরত্ব দেখে জ্বালানি ও সময়ের হিসাব করা যায়; গন্তব্য অনুযায়ী লেন বেছে নেওয়া সহজ হয়।
1|Il segnale di uscita autostradale indica la progressiva chilometrica e il numero dell'uscita.|অটোস্ট্রাডার এক্সিট সাইন কিলোমিটার ও এক্সিট নম্বর দেখায়।|DPR 495/1992|নম্বর দেখে নেভিগেটর/ম্যাপের সাথে মিলিয়ে ভুল এক্সিট এড়ানো যায়।
0|I segnali con fondo marrone indicano divieti.|বাদামি পটভূমির সাইন নিষেধ বোঝায়—এটা ভুল।|DPR 495/1992|বাদামি = পর্যটন/সাংস্কৃতিক স্থান; নিষেধ সাইন গোল ও লাল বর্ডারের।
1|Il segnale di area di parcheggio indica un'area attrezzata dove sostare a lungo.|পার্কিং এরিয়ার সাইন এমন জায়গা দেখায় যেখানে দীর্ঘ সময় দাঁড়ানো যায়।|DPR 495/1992|লম্বা যাত্রায় নিরাপদে বিশ্রাম ও গাড়ি রেখে যাওয়ার সুবিধা; রাস্তার পাশে নয়।
1|I segnali di localizzazione indicano il nome della strada e la progressiva chilometrica.|লোকালাইজেশন সাইনে রাস্তার নাম ও কিলোমিটার-ক্রম থাকে।|DPR 495/1992|জরুরি কল (112) করার সময় এই তথ্য দিলে উদ্ধারকারীরা দ্রুত জায়গা খুঁজে পান।
1|Il segnale di pronto soccorso indica la direzione e la distanza dall'ospedale più vicino.|প্রাথমিক চিকিৎসার সাইন নিকটতম হাসপাতালের দিক ও দূরত্ব দেখায়।|DPR 495/1992|দুর্ঘটনায় সময় বাঁচাতে এই সাইন অনুসরণ করো; দিক না জানলে মূল্যবান মিনিট নষ্ট হয়।
0|Il segnale di fine centro abitato vieta di proseguire.|শহর শেষের সাইন সামনে যাওয়া নিষেধ করে—এটা ভুল।|Art. 142 CdS|এটি শুধু শহরের সীমা শেষ বোঝায়; এরপর সাধারণ গতি সীমা (90/110/130) প্রযোজ্য।
1|Il segnale di itinerario indica il percorso per raggiungere una località turistica.|ইটিনেরারিও সাইন পর্যটনস্থলে পৌঁছানোর পথ দেখায়।|DPR 495/1992|সাধারণত বাদামি/সাদা পটে থাকে; দর্শনীয় স্থান খুঁজতে পথ দেখায়।
1|I segnali di conferma indicano la distanza dalle località principali lungo il percorso.|কনফার্মেশন সাইন পথের প্রধান গন্তব্যগুলোর দূরত্ব দেখায়।|DPR 495/1992|দূরত্ব দেখে বোঝা যায় পথে আছ কি না এবং আর কত বাকি—বিশেষত অটোস্ট্রাডায়।
0|I segnali di indicazione obbligano a fermarsi.|তথ্য সাইন থামতে বাধ্য করে—এটা ভুল।|Art. 140 CdS|তথ্য সাইন শুধু খবর দেয়; থামা নির্দেশ দেয় STOP বা পুলিশের ইশারা।
1|Il segnale di parcheggio con disco orario indica un'area a sosta limitata nel tempo.|ডিস্ক অরারিওসহ পার্কিং সাইন সময়সীমাযুক্ত পার্কিং এলাকা বোঝায়।|DPR 495/1992 · Art. 157 CdS|সময়-চাকতি বসিয়ে আসার সময় লেখতে হবে; না লিখলে বা সময় পার হলে জরিমানা।
1|Il segnale di stazione ferroviaria indica la vicinanza di una stazione e l'accesso pedonale.|রেলস্টেশনের সাইন কাছে স্টেশন ও পথচারী প্রবেশপথ দেখায়।|DPR 495/1992|স্টেশনের কাছে যাত্রী ও পথচারীর ভিড় থাকে; গতি কমিয়ে সতর্কে চলো।
1|Il segnale di zona a traffico limitato può essere integrato con pannelli di orario.|ZTL সাইনের সাথে সময়-প্যানেল থাকতে পারে।|Art. 3 CdS|সময়সীমা দেখে বুঝবে কখন ঢোকা যাবে; নির্দিষ্ট সময়ে বাইরে থাকলে জরিমানা এড়ানো যায়।

## 12
1|La distanza di sicurezza aumenta con l'aumentare della velocità.|গতি বাড়লে নিরাপদ দূরত্বও বাড়াতে হবে।|Art. 141 CdS|গতি দ্বিগুণ হলে থামার দূরত্ব চার গুণ হয়—তাই দূরত্বও অনেক বাড়াতে হয়।
1|Con il fondo bagnato lo spazio di frenatura può raddoppiare.|ভেজা রাস্তায় ব্রেকের দূরত্ব প্রায় দ্বিগুণ হতে পারে।|Art. 141 CdS|পানি টায়ার ও পিচের মাঝে পাকড় কমায়; তাই ধীর গতি ও বেশি দূরত্ব দরকার।
0|La distanza di sicurezza è la stessa per tutti i veicoli alla stessa velocità.|একই গতিতে সব যানের জন্য নিরাপদ দূরত্ব সমান—এটা ভুল।|Art. 141 CdS|ট্রাক/ভারী গাড়ির ব্রেকিং দূরত্ব বেশি; টায়ার, ব্রেক ও বোঝাই অনুযায়ী দূরত্ব বদলায়।
1|Lo spazio di arresto è la somma dello spazio di reazione e dello spazio di frenatura.|থামার মোট দূরত্ব = প্রতিক্রিয়ার দূরত্ব + ব্রেকের দূরত্ব।|Art. 141 CdS|প্রতিক্রিয়া প্রায় ১ সেকেন্ডেই গাড়ি অনেক দূর যায়; এই হিসাব না জানলে দূরত্ব কম রাখা হয়।
1|Nei tratti in discesa serve una distanza di sicurezza maggiore.|ঢালু পথে নামার সময় বেশি দূরত্ব দরকার।|Art. 141 CdS|মাধ্যাকর্ষণে গাড়ি দ্রুত হয় ও ব্রেক করতে বেশি সময় লাগে; তাই ফাঁকা বেশি রাখো।
1|La distanza laterale dal ciclista deve essere di almeno 1,5 metri fuori dai centri abitati.|শহরের বাইরে সাইকেল থেকে পাশের দূরত্ব অন্তত ১.৫ মিটার রাখতে হবে।|Art. 148 CdS|কাছে দিয়ে গেলে সাইকেল ভারসাম্য হারায় ও ধাক্কা লাগতে পারে; এটি আইনি বাধ্যবাধকতা।
0|In colonna la distanza di sicurezza non serve.|জ্যামে নিরাপদ দূরত্বের দরকার নেই—এটা ভুল।|Art. 141 CdS|জ্যামেও একটু ফাঁকা রাখলে হঠাৎ ব্রেকে শিকল-ধাক্কা এড়ানো যায়; একসাথে লেগে থাকা বিপজ্জনক।
1|Il carico pesante allunga lo spazio di frenatura.|ভারী বোঝাই ব্রেকের দূরত্ব বাড়ায়।|Art. 141 CdS|বেশি ভর মানে বেশি গতিশক্তি—থামাতে বেশি শক্তি ও দূরত্ব লাগে; তাই ধীরে চলো।
1|Con la nebbia la distanza di sicurezza deve essere aumentata.|কুয়াশায় নিরাপদ দূরত্ব বাড়াতে হবে।|Art. 141 CdS|কুয়াশায় দেখা কম, তাই সামনের গাড়ি হঠাৎ থামলে প্রতিক্রিয়া কম সময়ে সম্ভব হয় না।
1|Il tempo di reazione medio di un conducente attento è di circa un secondo.|সতর্ক চালকের প্রতিক্রিয়ার সময় প্রায় ১ সেকেন্ড।|Art. 141 CdS|এই এক সেকেন্ডে ৫০ কিমি/ঘণ্টায় গাড়ি প্রায় ১৪ মিটার যায়—দূরত্ব হিসাবে এটি যোগ করতে হয়।

## 13
1|Prima di aprire la portiera bisogna guardare lo specchietto e voltare la testa.|দরজা খোলার আগে আয়না দেখে ঘাড় ঘুরিয়ে পেছনও দেখতে হবে।|Art. 157 CdS|আয়নায় অন্ধ কোণ থাকে; ঘাড় ঘুরিয়ে দেখলে সাইকেল/বাইক বাদ পড়ে না।
1|È vietato usare il telefono con le cuffie collegate a entrambe le orecchie.|দুই কানে হেডফোন লাগিয়ে ফোন ব্যবহার নিষেধ।|Art. 173 CdS|দুই কান বন্ধ হলে সাইরেন ও হর্ন শোনা যায় না; এক কানে হেডসেট অনুমোদিত।
0|Posso circolare con il portellone aperto se il carico non entra.|মাল না ধরলে বুট/পোর্টেলন খোলা রেখে চলা যায়—এটা ভুল।|Art. 164 CdS|খোলা দরজায় মাল পড়ে যেতে পারে ও নম্বর প্লেট ঢাকা পড়ে; জরিমানা ও দুর্ঘটনার ঝুঁকি।
1|In galleria devo mantenere la distanza di sicurezza e non cambiare corsia senza motivo.|টানেলে নিরাপদ দূরত্ব রাখতে হবে এবং অকারণে লেন বদলানো যাবে না।|Art. 141 CdS|টানেলে জায়গা সরু ও বেরোনোর পথ কম; অকারণ লেন বদলে ধাক্কা ও জ্যাম হয়।
`;
