// Domande — formato: V (1=vero, 0=falso) | italiano | bengali | riferimento italiano | perché in bengalese
// Il numero dopo ## è l'argomento UFFICIALE (1–25 del listato ministeriale A-B).
export const Q4 = `## 4
1|I segnali di obbligo hanno forma circolare con fondo blu.|বাধ্যতামূলক সাইন গোল, নীল জমি।|Reg. art. 104.|বাধ্যতামূলক সাইন গোল আকৃতির, নীল পটভূমি, সাদা প্রতীক। গোল-নীল দেখলেই বুঝবে এটি ‘এটা করতেই হবে’ ধরনের নির্দেশ। লাল বর্ডার থাকলে সেটি নিষেধ, নীল গোল মানে বাধ্যতামূলক।
0|I segnali di obbligo hanno forma triangolare con fondo blu.|বাধ্যতামূলক সাইন নীল ত্রিভুজ।|Sono circolari.|বাধ্যতামূলক সাইনের আকৃতি গোল, ত্রিভুজ নয়—ত্রিভুজ হলো বিপদ সংকেত। তাই ‘ত্রিভুজাকার নীল’ বলা ভুল; আকৃতি গুলিয়ে ফেললে পরীক্ষায় এমন প্রশ্নেই ফাঁদ থাকে।
1|Il segnale di direzione obbligatoria a destra obbliga a svoltare a destra.|ডানে যাওয়া বাধ্যতামূলক সাইনে ডানে ঘুরতেই হবে।|Segnali di obbligo.|‘ডানে যাওয়ার বাধ্যতামূলক দিক’ সাইন মানে ওই মোড়ে ডানে ঘোরার ছাড়া উপায় নেই। বাঁয়ে বা সোজা যাওয়া নিষেধ, ভুল দিকে গেলে জরিমানা ও দুর্ঘটনার ঝুঁকি।
1|Il segnale di passaggio obbligatorio a sinistra impone di passare a sinistra dell'ostacolo.|বাম দিক দিয়ে যাওয়ার সাইনে বাধার বাম পাশ দিয়ে যেতে হয়।|Segnali di obbligo.|‘বাম দিক দিয়ে যাওয়ার বাধ্যতামূলক পথ’ মানে সামনের বাধা (যেমন রাস্তার কাজ, দ্বীপ) বাঁ দিক থেকে পাশ কাটাতে হবে। ডান দিক দিয়ে গেলে বাধায় ধাক্কা লাগতে পারে।
1|Il segnale di rotatoria obbliga a circolare in senso antiorario.|রাউন্ডঅ্যাবাউট সাইন ঘড়ির উল্টো দিকে ঘুরতে বলে।|Art. 145 CdS.|গোলচত্বরের (rotatoria) সাইন মানে ঘুরতে হবে ঘড়ির কাঁটার উল্টো দিকে (antiorario), অর্থাৎ ডান দিক থেকে ঢুকে বাঁ দিকে ঘুরে যাওয়া। ইতালিতে গোলচত্বরের দিক এই নিয়মেই।
0|Il segnale di velocità minima consente di rallentare quando si vuole.|সর্বনিম্ন গতির সাইনে ইচ্ছেমতো ধীরে যাওয়া যায়।|Obbliga a tenere almeno quella velocità.|‘সর্বনিম্ন গতি’ সাইন মানে এর চেয়ে ধীরে চলা নিষেধ—খুব ধীর গাড়ি ট্রাফিক আটকে দেয় ও দুর্ঘটনার কারণ হয়। ইচ্ছেমতো গতি কমানো এই সাইনের পরিপন্থী।
1|La pista ciclabile è riservata ai velocipedi.|সাইকেল লেন শুধু সাইকেলের জন্য।|Segnali di obbligo.|সাইকেল-লেন সাইন মানে ওই পথ শুধু সাইকেলের জন্য সংরক্ষিত। গাড়ি বা মোপেড সেখানে ঢুকতে পারবে না, পার্ক করাও যাবে না—পথচারীরাও নয়, যদি না আলাদা অনুমতি থাকে।
0|Il segnale di percorso pedonale consente il transito dei ciclomotori.|পথচারীর পথে ছোট মোটরবাইক যেতে পারে।|Riservato ai pedoni.|পথচারী পথের সাইন মানে শুধু পথচারীর চলার জায়গা। সাইক্লোমোটর (মোপেড) বা গাড়ি সেখানে ঢুকতে পারে না; সাইকেলও সাধারণত নয়, যদি না আলাদা সাইনে অনুমতি থাকে।
1|Il segnale di catene da neve obbligatorie impone di montare le catene o avere pneumatici invernali.|চেইন বাধ্যতামূলক সাইনে চেইন বা শীতের টায়ার লাগাতে হয়।|Art. 6 CdS.|‘স্নো-চেইন বাধ্যতামূলক’ সাইন মানে হয় চেইন লাগাও, নয়তো শীতকালীন (M+S) টায়ার থাকতে হবে। শুধু চার-চাকা চালিত গাড়ি থাকলেই ছাড় পাওয়া যায় না; শর্ত না মানলে পুলিশ আটকাতে পারে।
0|La velocità consigliata sul quadrato blu è un obbligo.|নীল বর্গের পরামর্শ-গতি মানা বাধ্যতামূলক।|È un consiglio.|নীল চতুর্ভুজের ‘প্রস্তাবিত গতি’ (velocità consigliata) একটি পরামর্শ, বাধ্যবাধকতা নয়—আদর্শ আবহাওয়ায় এই গতিতে চললে আরামদায়ক ও নিরাপদ। তবে রাস্তার অবস্থা খারাপ হলে কমাতে হবে।
1|Il segnale di fine obbligo annulla l'obbligo precedente.|শেষ সাইন আগের বাধ্যবাধকতা বাতিল করে।|Segnali di obbligo.|‘বাধ্যতামূলক নির্দেশ শেষ’ সাইন আগের বাধ্যতামূলক নির্দেশ (যেমন ডানে ঘোরো, সর্বনিম্ন গতি) বাতিল করে দেয়। এরপর সাধারণ নিয়ম প্রযোজ্য হয়; তাই পুরনো নির্দেশ আর মানতে হয় না।
0|Con il segnale di direzione obbligatoria dritto posso svoltare a destra se la strada è libera.|সোজা যাওয়ার বাধ্যতায় রাস্তা ফাঁকা হলে ডানে ঘোরা যায়।|Non si può.|‘সোজা যাওয়ার বাধ্যতামূলক দিক’ সাইনে শুধু সোজা যাওয়ার অনুমতি; রাস্তা ফাঁকা থাকলেও ডানে বা বাঁয়ে ঘোরা যাবে না। ভুল দিকে গেলে জরিমানা হয়।
1|Il segnale di strada riservata ai veicoli a motore vieta il transito delle biciclette.|মোটরযানের রাস্তায় সাইকেল যেতে পারে না।|Segnali di obbligo/indicazione.|‘শুধু মোটরযানের জন্য সংরক্ষিত রাস্তা’ (যেমন সুপারস্ট্রাডা) সাইনে সাইকেল, মোপেড ও পথচারীর প্রবেশ নিষেধ—কারণ সেখানে গতি বেশি ও নিরাপত্তা কম। তাই কথাটা সত্য।
1|La corsia riservata agli autobus non può essere usata dagli altri veicoli (salvo eccezioni indicate).|বাস লেন অন্য গাড়ি ব্যবহার করতে পারে না (ব্যতিক্রম লেখা থাকলে ছাড়া)।|Corsia riservata.|বাস-লেন (corsia riservata) শুধু নির্দিষ্ট গণপরিবহন ও অনুমতিপ্রাপ্ত যানের জন্য; সাধারণ গাড়ি ওই লেনে চলতে বা পার্ক করতে পারে না। ব্যতিক্রম থাকলে সাইনে লেখা থাকে।
0|Il segnale di direzioni consentite a destra e a sinistra permette di andare dritto.|ডানে-বামে যাওয়া সাইনে সোজা যাওয়া যায়।|Solo destra e sinistra.|‘ডানে ও বাঁয়ে যাওয়ার অনুমতি’ সাইনে সোজা যাওয়া নেই। তাই রাস্তা ফাঁকা হলেও সোজা গেলে নিয়ম ভাঙা হবে; সাইন যতটা অনুমতি দেয়, তার বাইরে যাওয়া যাবে না।
0|Il passaggio obbligatorio vale solo di notte.|বাধ্যতামূলক পথ শুধু রাতে প্রযোজ্য।|Vale sempre.|‘বাধ্যতামূলক পথ’ (passaggio obbligatorio) সাইন দিন-রাত সব সময়ই প্রযোজ্য—রাতে আলাদা নিয়ম নেই, শুধু রাতে লাইট জ্বালাতে হয়। তাই ‘শুধু রাতে’ বলা ভুল।

## 9
1|I segnali temporanei hanno fondo giallo.|অস্থায়ী সাইনের জমি হলুদ।|Reg. art. 31.|রাস্তার কাজ, দূরত্ব বা সাময়িক পরিবর্তন বোঝাতে ব্যবহৃত অস্থায়ী সাইন সাধারণত হলুদ পটভূমির হয়—যাতে চালক সহজে চিনতে পারেন এটি স্থায়ী নয়। স্থায়ী সাইনের পট সাদা/নীল।
0|I segnali temporanei hanno fondo blu.|অস্থায়ী সাইন নীল জমির।|Fondo giallo.|অস্থায়ী সাইন মানে কাজ চলার সময়কার নির্দেশ—এগুলোর পটভূমি নীল নয়, সাধারণত হলুদ। নীল পট হয় স্থায়ী তথ্য/বাধ্যতামূলক সাইনের। তাই এই কথাটা মিথ্যা।
1|Quando contrastano, i segnali temporanei prevalgono su quelli permanenti.|অস্থায়ী ও স্থায়ী সাইনে মিল না থাকলে অস্থায়ীটা মানতে হয়।|Art. 38 CdS.|স্থায়ী ও অস্থায়ী সাইন বিপরীত নির্দেশ দিলে অস্থায়ী (কাজের এলাকার) সাইনই প্রযোজ্য—কারণ বাস্তব পরিস্থিতি সেটাই। কাজ শেষ হলে অস্থায়ী সাইন সরিয়ে নেওয়া হয়, তখন পুরনো নিয়ম ফিরে আসে।
1|In prossimità di un cantiere devo ridurre la velocità.|কাজের এলাকার কাছে গতি কমাতে হয়।|Art. 141 CdS.|কাজের এলাকার পাশ দিয়ে যাওয়ার সময় গতি কমাতে হবে—শ্রমিকরা রাস্তার পাশে কাজ করেন, যন্ত্রপাতি ও বালু-পাথর থাকে, লেন হঠাৎ সরু হয়ে যায়। জরিমানার আগে নিরাপত্তার প্রশ্ন।
0|In un cantiere posso sorpassare liberamente.|কাজের এলাকায় যখন খুশি ওভারটেক করা যায়।|Se vietato, no.|কাজের এলাকায় ওভারটেক সাধারণত নিষেধ বা খুব সীমিত—সরু লেন, শ্রমিক, মেশিন আর অস্থায়ী দাগের কারণে ঝুঁকি বেশি। ‘যেমন খুশি ওভারটেক’ ভাবা বিপজ্জনক ও নিয়মবিরোধী।
1|I coni delimitano la zona dei lavori.|কোন দিয়ে কাজের এলাকা আলাদা করা হয়।|Segnaletica temporanea.|কাজের এলাকা ঘিরে রাখা কমলা-সাদা কোন (coni) ও বেড়া দেখায় কোন অংশে ঢোকা যাবে না এবং কোন পথ ধরে যেতে হবে। কোন সরিয়ে ফেলা বা ভেতরে ঢোকা নিষেধ।
1|Il segnale di lavori avvisa della presenza di operai sulla strada.|লাভোরি সাইন বলছে রাস্তায় শ্রমিক আছে।|Segnali di pericolo.|‘কাজ চলছে’ (lavori) সাইন আগেই জানায় সামনে রাস্তার কাজ ও শ্রমিক থাকতে পারেন। গতি কমানো, দূরত্ব রাখা ও শ্রমিকের ইশারা মানার প্রস্তুতি নিতে হবে।
0|La strettoia temporanea non va rispettata.|অস্থায়ী সরু জায়গার সাইন না মানলেও চলে।|Va rispettata.|অস্থায়ী সরু পথের (strettoia temporanea) সাইনও মানতে হবে—এটি সাময়িক হলেও বাধ্যতামূলক নির্দেশ। না মানলে সংকীর্ণ লেনে ধাক্কা বা শ্রমিকের ক্ষতির ঝুঁকি।
1|Con la paletta del movieri si regola il transito alternato.|মুভিয়েরের পাটা দিয়ে পালা করে চলাচল চালানো হয়।|Art. 43 CdS.|কাজের এলাকায় হাতে সংকেত-পট্টা (paletta) নিয়ে দাঁড়ানো কর্মী বা moviere পালা করে এক দিকের গাড়ি ছাড়েন। তাঁর সংকেত মানা বাধ্যতামূলক—এটি ট্রাফিক পুলিশের মতোই কর্তৃত্বপূর্ণ।
1|Le strisce gialle provvisorie prevalgono su quelle bianche.|হলুদ অস্থায়ী দাগ সাদা দাগের চেয়ে প্রাধান্য পায়।|Segnaletica temporanea.|কাজের এলাকায় হলুদ অস্থায়ী দাগ বসানো হয়, আর এগুলো পুরনো সাদা দাগের উপরে প্রযোজ্য—যেখানে বিপরীত নির্দেশ, সেখানে হলুদ দাগই মানবে। কাজ শেষ হলে হলুদ দাগ সরানো হয়।
1|Il segnale di deviazione obbligatoria impone di seguire il percorso alternativo.|ঘুরপথ বাধ্যতামূলক সাইনে বিকল্প পথে যেতে হয়।|Segnali temporanei.|‘বাধ্যতামূলক পথ পরিবর্তন’ (deviazione) সাইন মানে নির্দিষ্ট বিকল্প পথ ধরতেই হবে—পুরনো পথ বন্ধ। বিকল্প পথে না গিয়ে বাধা ডিঙানোর চেষ্টা বিপজ্জনক ও নিষেধ।
1|Il segnale di corsia chiusa avvisa che devo spostarmi sull'altra corsia.|লেন বন্ধ সাইন বলছে অন্য লেনে সরতে হবে।|Segnali temporanei.|‘লেন বন্ধ’ (corsia chiusa) সাইন আগেই জানায় সামনের লেন বন্ধ, তাই অন্য লেনে যেতে হবে। দেরি করে সরলে লেনের শেষে গাড়ি আটকে যায় ও ধাক্কার ঝুঁকি বাড়ে—সাইন দেখেই আগে সরো।
0|Nei cantieri la distanza di sicurezza può essere ridotta.|কাজের এলাকায় নিরাপদ দূরত্ব কমানো যায়।|Va mantenuta.|কাজের এলাকায় নিরাপদ দূরত্ব কমানো যায় না—বরং বাড়ানো উচিত, কারণ সামনের গাড়ি হঠাৎ ব্রেক করতে পারে, ধুলো-বালি দেখতে কমে। ‘কমানো যায়’ ভাবা বিপজ্জনক।
1|Il segnale di mezzi di lavoro in azione avverte che macchine operano sulla strada.|কাজের গাড়ি সাইন বলছে যন্ত্র রাস্তায় কাজ করছে।|Segnali temporanei.|‘চলমান কাজের যন্ত্র’ (mezzi di lavoro in azione) সাইন জানায় রাস্তায় খননযন্ত্র, রোলার বা ট্রাক চলছে—এরা ধীরে চলে ও হঠাৎ থামে। গতি কমিয়ে ধৈর্য ধরে পাশ কাটাতে হবে।
1|Il personale che lavora sulla strada deve indossare indumenti ad alta visibilità.|রাস্তায় কাজ করা কর্মীদের ঝলমলে রঙের পোশাক পরতে হয়।|Art. 37 CdS.|রাস্তায় কাজ করা শ্রমিকদের উচ্চ-দৃশ্যমানতার (hi-vis) পোশাক পরা বাধ্যতামূলক, যাতে দূর থেকেই তাঁদের দেখা যায়। না পরলে গাড়িচালক দেখতে পান না—দুর্ঘটনার বড় কারণ।
0|Il limite di velocità del cantiere vale solo per i camion.|কাজের এলাকার গতিসীমা শুধু ট্রাকের জন্য।|Vale per tutti.|কাজের এলাকায় বসানো গতি সীমা সব ধরনের যানের জন্য—গাড়ি, বাইক, ট্রাক সবাইকে মানতে হবে। ‘শুধু ট্রাকের জন্য’ বলা ভুল।

## 14
1|Il segnale di intersezione con precedenza a destra avverte che i veicoli da destra hanno la precedenza.|ডানের নিয়মের সাইন বলছে ডানের গাড়ি আগে।|Art. 145.|চৌরাস্তা বা মোড়ের আগে এই সাইন (আগে থেকে দেখা যায়) জানায়—এই মোড়ে কোনো সাইন বা বাতি নেই, তাই ডান দিক থেকে আসা গাড়িকে অগ্রাধিকার দিতে হবে। সাইন দেখেই গতি কমানো উচিত।
1|I segnali di precedenza sono posti prima dell'intersezione.|আগে-যাওয়ার সাইন মোড়ের আগে বসানো হয়।|Reg. art. 106.|অগ্রাধিকার সংকেত মোড়ের ‘আগে’ বসানো হয়—যাতে চালক মোড়ে ঢোকার আগেই নিয়ম বুঝে গতি কমাতে পারেন। মোড়ের ভেতরে বা পরে সাইন বসালে অর্থহীন।
1|In un incrocio senza segnali ha la precedenza chi viene da destra.|সাইনহীন মোড়ে ডান দিকের গাড়ি আগে।|Art. 145.|সাইন-বাতি ছাড়া মোড়ে নিয়ম: ডান দিক থেকে আসা গাড়িকে পথ ছাড়তে হবে (precedenza a destra)। এই নিয়ম ইতালিতে ডিফল্ট; না মানলে সংঘর্ষের দায় নিজের।
0|In un incrocio senza segnali ha la precedenza chi viene da sinistra.|সাইনহীন মোড়ে বাম দিকের গাড়ি আগে।|Precedenza a destra.|সাইনহীন মোড়ে বাম দিকের গাড়িকে অগ্রাধিকার দেওয়ার নিয়ম নেই—অগ্রাধিকার ডান দিকের। তাই বাম থেকে আসা গাড়িকে জোর করে ছেড়ে দেওয়া বা দাবি করা—দুটোই ভুল।
1|Nelle rotatorie ha la precedenza chi è già all'interno.|রাউন্ডঅ্যাবাউটে যে আগেই ভেতরে আছে সে আগে।|Art. 145.|গোলচত্বর (rotatoria) এর ভেতরে ইতিমধ্যে ঘুরতে থাকা গাড়ির অগ্রাধিকার—তুমি বাইরে থেকে ঢুকছ, তাই অপেক্ষা করতে হবে। ঢুকে গিয়ে ভেতরের গাড়িকে চাপ দিলে সংঘর্ষ অনিবার্য।
1|Il tram ha la precedenza sugli altri veicoli.|ট্রাম অন্য গাড়ির আগে যায়।|Art. 145.|ট্রাম (tram) সব ধরনের গাড়ির উপরে অগ্রাধিকার পায়—ভারী, রেলের উপর চলা, সহজে থামানো বা দিক পরিবর্তন করা যায় না। তাই ট্রাম দেখলে অপেক্ষা করো, চাপ দিও না।
1|Quando svolto devo dare la precedenza ai pedoni che attraversano.|ঘোরার সময় রাস্তা পারাপার করা পথচারীকে আগে যেতে দিতে হয়।|Art. 191.|বাঁয়ে বা ডানে ঘোরার সময় উভয় পাশের পথচারী পারাপার ফাঁকা কিনা দেখতে হবে—পথচারীর অগ্রাধিকার। ঘোরার সময়ই সবচেয়ে বেশি পথচারীতে ধাক্কা লাগে, তাই ধীরে ও দেখে ঘুরো।
1|Non devo impegnare un incrocio se rischio di bloccarlo.|মোড় আটকে যাবে এমন হলে ঢুকতে নেই।|Art. 154 CdS.|মোড়ে ঢুকবে না যদি ওপাশে বেরোনোর জায়গা না থাকে—নইলে মোড় আটকে যায়, মোড়ের ভেতরে দাঁড়িয়ে থাকলে অন্য সবার ট্রাফিক বন্ধ এবং জরিমানাও可能有।
0|Chi ha la precedenza può non osservare alcuna cautela.|যার আগে যাওয়ার অধিকার, তাকে কোনো সাবধানতা মানতে হয় না।|Prudenza sempre.|অগ্রাধিকার মানে ‘বেপরোয়াভাবে যাওয়ার অনুমতি’ নয়—তুমি অগ্রাধিকার পেলে শুধু পথ ছাড়ার বাধ্যবাধকতা থেকে মুক্তি পাচ্ছ, তবু গতি কমিয়ে, দেখে চালাতে হবে। ‘কোনো সতর্কতা লাগে না’ ভাবা ভুল।
1|Chi esce da un passo carrabile deve dare la precedenza.|বাড়ির গেট থেকে বের হওয়া গাড়ি রাস্তার গাড়িকে আগে দেবে।|Art. 145.|ফুটপাত/বিল্ডিং থেকে (passo carrabile) রাস্তায় ঢোকা গাড়ি সবাইকে পথ ছাড়বে—কারণ সে নতুন করে ট্রাফিকের সাথে যুক্ত হচ্ছে। সাইকেল, পথচারী ও সামনের গাড়ি—সবাই আগে।
0|Chi svolta a destra ha sempre la precedenza su chi va dritto.|যে ডানে ঘোরে সে সবসময় সোজা যাওয়া গাড়ির আগে।|Non è vero.|ডানে ঘোরার সময়ও অগ্রাধিকার নির্ভর করে অবস্থার উপর—পথচারী পার হলে, সামনে সাইকেল থাকলে, কিংবা ডান থেকে আসা গাড়ি থাকলে তাকে পথ দিতে হবে। ‘সবসময় অগ্রাধিকার’ ভুল।
0|Chi ha la precedenza può passare senza rallentare in ogni caso.|যার অগ্রাধিকার আছে সে গতি না কমিয়েই যেতে পারে।|Prudenza.|অগ্রাধিকার পেলেও মোড়ে গতি কমিয়ে দেখে যেতে হবে—এমনকি অগ্রাধিকারের পথেও কেউ ভুল করলে সংঘর্ষ হতে পারে। তাই ‘না কমিয়ে যাওয়া’ বাস্তবতায় বিপজ্জনক।

## 19
1|La cintura è obbligatoria per tutti gli occupanti, anche sui sedili posteriori.|সিটবেল্ট সবার জন্য বাধ্যতামূলক, পেছনের সিটেও।|Art. 172.|যাত্রী ছিটকে পড়ে।
0|Posso trasportare un bambino piccolo in braccio sul sedile anteriore.|ছোট বাচ্চাকে কোলে নিয়ে সামনে বসা যায়।|Vietato.|কোলের বাচ্চা সবচেয়ে বিপদে।
1|Il triangolo di emergenza e il giubbotto retroriflettente sono obbligatori a bordo.|ত্রিভুজ ও রিফ্লেক্টিভ জ্যাকেট গাড়িতে রাখা বাধ্যতামূলক।|Art. 162 CdS.|জরুরি দরকারে।
1|Guidare senza cintura comporta decurtazione di punti.|সিটবেল্ট ছাড়া চালালে পয়েন্ট কাটে।|Art. 172.|জরিমানাসহ।
1|Le cinture di sicurezza fanno parte dei sistemi di sicurezza passiva.|সিটবেল্ট নিষ্ক্রিয় নিরাপত্তার অংশ।|Sicurezza passiva.|দুর্ঘটনার পর আঘাত কমায়।
1|L'airbag integra la cintura di sicurezza, non la sostituisce.|এয়ারব্যাগ সিটবেল্টের সঙ্গে কাজ করে, বদলায় না।|Art. 172.|বেল্ট ছাড়া বিপদ।
0|Con l'airbag la cintura non è necessaria.|এয়ারব্যাগ থাকলে বেল্ট না বাঁধলেও চলে।|Sempre necessaria.|বেল্ট ছাড়া এয়ারব্যাগ ক্ষতিও করে।
1|Il poggiatesta riduce il rischio di danni al collo (colpo di frusta).|হেডরেস্ট ঘাড়ের চোটের ঝুঁকি কমায়।|Sicurezza passiva.|ঠিক উচ্চতায় রাখো।
0|Il poggiatesta va regolato all'altezza del mento.|হেডরেস্ট থুতনির সমান উচ্চতায় রাখতে হয়।|Altezza della sommità del capo.|মাথার পেছনে, ওপরের দিকে।
1|Le frecce vanno azionate prima di iniziare la manovra.|ম্যানুভারের আগে ইন্ডিকেটর দিতে হয়।|Art. 154.|পরে নয়।
1|Se sono abbagliato riduco la velocità e guardo il margine destro.|চোখ ধাঁধালে গতি কমাই আর ডান কিনারার দিকে তাকাই।|Sicurezza.|সোজা লেন ধরে।
0|Con un faro guasto posso proseguire tranquillamente di notte.|একটা হেডলাইট নষ্ট হলেও রাতে নিশ্চিন্তে চালানো যায়।|Va riparato.|দূর থেকে মোটরসাইকেল মনে হয়।
1|Un faro non funzionante deve essere riparato subito.|নষ্ট হেডলাইট দ্রুত সারাতে হয়।|Art. 79.|অন্যকে বিপদে ফেলে।
0|Il casco di un motociclista ferito va tolto subito.|আহত মোটরসাইকেল চালকের হেলমেট সঙ্গে সঙ্গে খুলতে হয়।|Non va tolto.|ঘাড়ের ক্ষতি হতে পারে।
1|Prima di scendere dal veicolo devo indossare il giubbotto retroriflettente.|নামার আগে রিফ্লেক্টিভ জ্যাকেট পরতে হয়।|Art. 162.|দৃশ্যমান হও।
0|In città il motociclista può non indossare il casco.|শহরে মোটরসাইকেল চালক হেলমেট না পরলেও চলে।|Obbligatorio.|সবসময় বাধ্যতামূলক।
1|Il casco è obbligatorio per i motociclisti.|মোটরসাইকেল আরোহীদের হেলমেট বাধ্যতামূলক।|Art. 171.|মাথা বাঁচায়।

## 24
1|Un filtro dell'aria sporco può aumentare i consumi.|নোংরা এয়ার ফিল্টারে তেল বেশি খরচ হয়।|Manutenzione.|ইঞ্জিন দম পায় না।
1|Una marmitta danneggiata aumenta rumore e inquinamento.|ভাঙা সাইলেন্সারে শব্দ ও দূষণ বাড়ে।|Art. 79.|শাস্তি হতে পারে।
1|La pressione errata dei pneumatici aumenta consumi e usura.|টায়ারের চাপ ভুল হলে তেল ও ক্ষয় বাড়ে।|Manutenzione.|মাসে একবার দেখো।
1|Una guida regolare riduce consumi ed emissioni.|মসৃণ চালনা তেল ও ধোঁয়া কমায়।|Art. 141.|পরিবেশ ও টাকা।
0|Le accelerazioni brusche riducono i consumi.|হঠাৎ গতি বাড়ালে তেল কম লাগে।|Aumentano i consumi.|বেশি লাগে।
1|Pneumatici sgonfi aumentano i consumi.|কম হাওয়ার টায়ারে তেল বেশি লাগে।|Manutenzione.|চাপ দেখো।
1|La marmitta catalitica riduce le emissioni nocive.|ক্যাটালিটিক সাইলেন্সার ক্ষতিকর ধোঁয়া কমায়।|Ambiente.|পরিবেশ বন্ধু।
0|Il portabagagli sul tetto riduce i consumi.|ছাদের বাক্স থাকলে তেল কম লাগে।|Aumenta la resistenza.|বাতাসের বাধা বাড়ে।
1|Marce alte a regimi bassi riducono i consumi.|কম RPM-এ উঁচু গিয়ারে তেল কম লাগে।|Consumi.|ইঞ্জিন কম খাটে।
0|Un filtro dell'aria sporco riduce i consumi.|নোংরা এয়ার ফিল্টারে তেল কম লাগে।|Aumenta i consumi.|বেশি লাগে।
1|La manutenzione regolare riduce l'inquinamento.|নিয়মিত মেরামত দূষণ কমায়।|Ambiente.|ঠিকঠাক ইঞ্জিন।
1|L'anidride carbonica contribuisce all'effetto serra.|কার্বন ডাই-অক্সাইড গ্রিনহাউস প্রভাব বাড়ায়।|Ambiente.|জলবায়ু।
0|I motori diesel non emettono particolato.|ডিজেল ইঞ্জিন কণা ধোঁয়া ছাড়ে না।|Lo emettono.|ফিল্টার দরকার।
1|L'olio usato va smaltito nei centri autorizzati.|পুরনো তেল অনুমোদিত কেন্দ্রে ফেলতে হয়।|Ambiente.|মাটিতে নয়।
0|Il climatizzatore non influisce sui consumi.|এসি তেলের খরচে প্রভাব ফেলে না।|Li aumenta.|কিছুটা বাড়ায়।
1|Rispettare i limiti di velocità aiuta anche l'ambiente.|গতিসীমা মানলে পরিবেশেরও উপকার।|Ambiente.|কম তেল।
`;
