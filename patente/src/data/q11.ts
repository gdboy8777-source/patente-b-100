// Domande — batch aggiuntivo. Formato: V (1=vero, 0=falso) | italiano | bengali | riferimento italiano | perché in bengalese
// Il numero dopo ## è l'argomento ufficiale (1–25). Gli id delle domande precedenti non cambiano.
export const Q11 = `
## 14
1|In un incrocio con precedenza a destra, chi arriva da sinistra deve fermarsi o rallentare per cedere il passo.|ডান-অগ্রাধিকার মোড়ে বাম দিক থেকে আসা গাড়ি গতি কমিয়ে বা থেমে পথ ছাড়বে।|Art. 145 CdS|নিয়মটি মনে রাখো: ‘ডান দিকের গাড়ি আগে’; না মানলে সংঘর্ষের দায় নিজের।
1|Nelle rotatorie con segnale di dare precedenza all'ingresso, chi entra deve cedere il passo a chi è già nell'anello.|গোলচত্বরে ঢোকার মুখে ‘অগ্রাধিকার দাও’ সাইন থাকলে ভেতরের গাড়িকে পথ দিতে হবে।|Art. 145 CdS|ভেতরের গাড়ি আগে যাবে; ঢোকার আগে বাঁ দিকে দেখে ফাঁকা থাকলে তবেই ঢুকো।
0|Chi svolta a sinistra ha la precedenza sui veicoli che vanno dritto in senso opposto.|বাঁয়ে ঘুরতে চাওয়া গাড়ির উল্টো দিক থেকে সোজা আসা গাড়ির উপর অগ্রাধিকার নেই।|Art. 145 CdS|বাঁয়ে ঘোরার সময় উল্টো দিকের গাড়ির পথ ছাড়তে হবে—তাড়াহুড়ো করলে মুখোমুখি সংঘর্ষ অনিবার্য।
1|Il tram ha la precedenza sui veicoli anche se arriva da sinistra.|ট্রাম বাম দিক থেকে এলেও অন্য গাড়ির উপরে অগ্রাধিকার পায়।|Art. 145 CdS|ট্রাম রেলের উপর চলে, সহজে থামানো বা ঘোরানো যায় না; তাই ট্রামকে পথ দেওয়া সবসময় বাধ্যতামূলক।
1|Chi esce da un passo carrabile deve dare la precedenza a pedoni, ciclisti e veicoli in transito.|গাড়ি পার্কিং/বাড়ির প্রবেশপথ (passo carrabile) থেকে বেরোলে পথচারী, সাইকেল ও চলমান গাড়িকে পথ দিতে হবে।|Art. 145 CdS|সে নতুন করে ট্রাফিকে যুক্ত হচ্ছে, তাই সবার আগে সে অপেক্ষা করবে—এটি সবচেয়ে বেশি ভুলে যাওয়া নিয়ম।
0|In un incrocio regolato da semaforo non serve controllare la destra.|সেমাফোরযুক্ত মোড়ে ডান দিকে দেখার দরকার নেই—এটা ভুল।|Art. 141 CdS|সবুজ মানে ‘অনুমতি’, নিরাপত্তা নয়; আড়াল থেকে আসা সাইকেল বা গাড়ি দেখার জন্য দেখে-শুনে এগোতে হয়।
1|Se due veicoli arrivano da direzioni opposte e uno deve svoltare a sinistra, deve attendere il veicolo che va dritto.|বিপরীত দিক থেকে দুটি গাড়ি এলে বাঁয়ে ঘুরতে চাওয়াটি সোজা যাওয়া গাড়ির জন্য অপেক্ষা করবে।|Art. 145 CdS|সোজা যাওয়া গাড়ির পথ আটকে বাঁয়ে ঘুরলে পাশ থেকে ধাক্কা লেগে দুর্ঘটনা ঘটে।
0|In una strada a senso unico chi arriva da destra ha comunque la precedenza a destra.|একমুখী রাস্তায় ডান দিক থেকে আসা গাড়ির ‘ডান-অগ্রাধিকার’ থাকে না।|Art. 145 CdS|একমুখী রাস্তায় প্রতিপক্ষ ‘ডান’ থেকে আসতে পারে না, তাই নিয়মটি প্রযোজ্য হয় না; সাইন/বাতি যা বলে সেটিই মানো।
1|Nei sensi unici alternati il semaforo o il segnale di dare precedenza regola il passaggio.|এক-লেন বিকল্প পথে সেমাফোর বা ‘অগ্রাধিকার দাও’ সাইন পারাপার নিয়ন্ত্রণ করে।|Art. 145 CdS|লাল/অগ্রাধিকার সাইনে থামা, সবুজ/অগ্রাধিকারে যাওয়া—এই নিয়ম না মানলে সংকীর্ণ পথে মুখোমুখি ধাক্কা।
1|Chi ha già impegnato l'incrocio deve completare la manovra anche se il semaforo cambia.|যে গাড়ি ইতিমধ্যে মোড়ে ঢুকে পড়েছে, সেমাফোর বদলালেও সে ঘোরা শেষ করবে।|Art. 141 CdS|মোড়ের মাঝখানে থেমে গেলে পুরো ট্রাফিক বন্ধ ও দুর্ঘটনার ঝুঁকি; তাই ইন্টারসেকশন খালি থাকলে তবেই ঢুকতে হয়।
0|In un incrocio senza segnaletica la precedenza spetta al veicolo più veloce.|সাইনহীন মোড়ে যে গাড়ি বেশি দ্রুত সে অগ্রাধিকার পায়—এটা ভুল।|Art. 145 CdS|গতি কোনো ভিত্তি নয়; নিয়ম হলো ডান দিক থেকে আসা গাড়িকে অগ্রাধিকার। দ্রুত গেলে জরিমানা ও দায় দুটোই।
1|Anche chi ha la precedenza deve usare prudenza ed evitare manovre improvvise.|অগ্রাধিকার থাকলেও সতর্কতা ও হঠাৎ কৌশল এড়ানো কর্তব্য।|Art. 140 CdS|অগ্রাধিকার মানে ‘নিরাপত্তার দায়িত্ব থেকে মুক্তি’ নয়; কেউ ভুল করলে দুর্ঘটনা ঘটে—তাই দেখে চালাও।
1|Al semaforo verde devo comunque dare la precedenza ai pedoni che stanno attraversando.|সবুজ বাতিতে হলেও যে পথচারীরা পার হচ্ছেন তাঁদের পথ দিতে হবে।|Art. 141 CdS|সবুজ গাড়ির জন্য, পথচারীর জন্য নয়; তাদের পার হতে না দিলে ধাক্কা ও জরিমানা।
0|Un veicolo che entra in rotatoria ha la precedenza su chi è già dentro.|গোলচত্বরে ঢোকা গাড়ির ভেতরের গাড়ির উপর অগ্রাধিকার আছে—এটা ভুল।|Art. 145 CdS|ভেতরে ইতিমধ্যে ঘুরতে থাকা গাড়ির অগ্রাধিকার; বাইরের গাড়ি অপেক্ষা করবে।

## 15
1|È vietato sorpassare un veicolo fermo davanti a un attraversamento pedonale per far passare i pedoni.|পথচারী পার হতে দিতে থেমে থাকা গাড়িকে ছাড়িয়ে যাওয়া নিষেধ।|Art. 148 CdS|সে পথচারীদের লুকিয়ে রেখেছে; ছাড়িয়ে গেলে সামনে থাকা পথচারীতে ধাক্কা লাগতে পারে।
1|Durante il sorpasso non devo superare i limiti di velocità della strada.|ওভারটেকের সময়ও রাস্তার গতি সীমা অতিক্রম করা যাবে না।|Art. 148 CdS|ওভারটেক করতে গিয়ে সীমা ছাড়ালে জরিমানা; বরং ওভারটেক শেষ করতে জায়গা না থাকলে করা উচিত নয়।
1|È vietato sorpassare un veicolo che ha già segnalato l'intenzione di sorpassare.|যে গাড়ি ইতিমধ্যে ওভারটেকের সংকেত দিয়েছে তাকে ছাড়িয়ে যাওয়া নিষেধ।|Art. 148 CdS|দুই ওভারটেক একসাথে হলে তিনটি গাড়ি পাশাপাশি এসে পড়ে—সংঘর্ষ অনিবার্য।
0|Il sorpasso è consentito in curva anche con linea continua se la strada è larga.|রাস্তা চওড়া হলেও বাঁকে টানা দাগে ওভারটেক অনুমোদিত নয়।|Art. 148 CdS|বাঁকে দেখা কম—সামনে বিপরীত দিক থেকে গাড়ি থাকলে দেখা যাবে না; দাগ ও দৃশ্যমানতা দুটোই নিষেধ করে।
1|Nei tratti con segnale di divieto di sorpasso la manovra è vietata fino al segnale di fine divieto.|‘ওভারটেক নিষেধ’ সাইন থেকে ‘নিষেধ শেষ’ সাইন পর্যন্ত ওভারটেক নিষেধ।|Art. 148 CdS|মাঝখানে কিছু অংশ ঝুঁকিমুক্ত মনে হলেও নিয়ম চলতে থাকে; সাইন শেষ না হলে ওভারটেক করলে জরিমানা।
1|Prima di sorpassare devo controllare lo specchietto retrovisore e l'angolo cieco.|ওভারটেকের আগে আয়না ও অন্ধ কোণ দেখতে হবে।|Art. 148 CdS|পেছন থেকে দ্রুত আসা বাইক বা সাইকেল অন্ধ কোণে লুকিয়ে থাকে; না দেখে বেরোলে ধাক্কা অনিবার্য।
1|Durante il sorpasso devo mantenere una velocità sufficiente a completare la manovra rapidamente.|ওভারটেকের সময় যথেষ্ট গতি রাখতে হবে, যাতে দ্রুত ম্যানুভার শেষ হয়।|Art. 148 CdS|ধীরে ওভারটেক করলে বিপরীত দিকের গাড়ির সাথে অনেকক্ষণ পাশাপাশি থাকতে হয়—ঝুঁকি বাড়ে।
0|È consentito sorpassare a destra un veicolo che va piano in autostrada.|অটোস্ট্রাডায় ধীর গাড়িকে ডান দিক দিয়ে ছাড়িয়ে যাওয়া যায়—এটা ভুল।|Art. 148 CdS|ডান দিক দিয়ে ওভারটেক নিষেধ (বিশেষ ক্ষেত্রে ছাড়া); বাম দিক দিয়ে করতেই হবে, নইলে জরিমানা।
1|Il divieto di sorpasso vale anche per i motocicli.|ওভারটেক নিষেধ মোটরসাইকেলের জন্যও প্রযোজ্য।|Art. 148 CdS|নিষেধ সাইন সব যানের জন্য—সাইকেল-বাইকও নয়; বাইক ছোট বলে ছাড় পায় না।
1|Dopo aver sorpassato devo riportarmi a destra solo quando vedo il veicolo sorpassato nello specchietto.|ওভারটেকের পর আয়নায় পেছনের গাড়িটিকে দেখলে তবেই ডানে ফিরবে।|Art. 148 CdS|আয়নায় পুরো গাড়ি দেখলে বোঝা যায় যথেষ্ট ফাঁকা আছে; আগে ফিরলে সামনে কেটে পড়ে ব্রেক করাতে হয়।

## 16
1|La sosta è vietata davanti ai passi carrabili.|গাড়ি প্রবেশপথ (passo carrabile) এর সামনে পার্ক করা নিষেধ।|Art. 158 CdS|সেখানে পার্ক করলে বাড়ির গাড়ি ঢুকতে-বেরোতে পারে না; জরিমানা ও গাড়ি রিমুভাল হতে পারে।
1|È vietato sostare in corrispondenza dei cassonetti dei rifiuti se impedisce il servizio.|ময়লা সংগ্রহের পাত্রের সামনে পার্ক করা নিষেধ যদি সেবা বাধাগ্রস্ত হয়।|Art. 158 CdS|ট্রাক পাত্রে পৌঁছাতে না পারলে শহরে আবর্জনা জমে; তাই সেখানে পার্ক করা জরিমানাযোগ্য।
0|La sosta è consentita sulle strisce pedonali per pochi minuti.|জেব্রা পারাপারে কয়েক মিনিটের জন্য পার্ক করা যায়—এটা ভুল।|Art. 158 CdS|পারাপারে পার্ক করা সম্পূর্ণ নিষেধ; পথচারীর পথ আটকে যায় ও দেখা কমে—কোনো ব্যতিক্রম নেই।
1|In caso di sosta in discesa devo sterzare le ruote verso il marciapiede.|ঢালু পথে নিচে নামার দিকে পার্ক করলে চাকা ফুটপাতের দিকে ঘোরাতে হবে।|Art. 158 CdS|তাতে গাড়ি গড়িয়ে গেলে চাকা ফুটপাতে আটকে যায়; চাকা না ঘোরালে গাড়ি রাস্তায় নেমে দুর্ঘটনা ঘটাতে পারে।
1|La sosta in curva è vietata perché riduce la visibilità.|বাঁকে পার্ক করা নিষেধ—দৃশ্যমানতা কমে যায়।|Art. 158 CdS|বাঁকে পার্ক করা গাড়ি অন্য চালকের দেখার পথ আটকায়; মুখোমুখি সংঘর্ষের ঝুঁকি বাড়ে।
0|Il disco orario deve essere esposto solo se il parcheggio è a pagamento.|ডিস্কো অরারিও শুধু সশুল্ক পার্কিংয়ে বসাতে হয়—এটা ভুল।|Art. 157 CdS|সময়সীমা নির্দিষ্ট পার্কিংয়ে (পেমেন্ট ছাড়াও) ডিস্ক বসাতে হয়; না বসালে বা সময় পার হলে জরিমানা।
1|È vietato sostare davanti agli ingressi delle scuole.|স্কুলের প্রবেশপথের সামনে পার্ক করা নিষেধ।|Art. 158 CdS|শিশুরা দেখতে পায় না ও রাস্তা পার হওয়ার জায়গা আটকে যায়; নিরাপত্তার জন্য কঠোরভাবে নিষেধ।
1|Prima di aprire la portiera devo controllare che non sopraggiungano ciclisti o motocicli.|দরজা খোলার আগে সাইকেল বা বাইক আসছে কি না দেখতে হবে।|Art. 158 CdS|হঠাৎ দরজা খুললে ‘ডোরিং’ দুর্ঘটনা ঘটে—সাইকেল আরোহী ছিটকে পড়ে গুরুতর আহত হন।
0|Posso lasciare il veicolo in sosta con il motore acceso se fa freddo.|শীতকালে ইঞ্জিন চালু রেখে গাড়ি রেখে যাওয়া যায়—এটা ভুল।|Art. 158 CdS|চালক গাড়ি ছেড়ে গেলে ইঞ্জিন বন্ধ করতে হয় ও চাবি রাখতে হয়; চালু রেখে গেলে দূষণ, চুরি ও দুর্ঘটনার ঝুঁকি।
1|Le fermate degli autobus vanno lasciate libere.|বাস থামার জায়গা খালি রাখতে হবে।|Art. 158 CdS|বাসস্টপে পার্ক করলে বাস যাত্রী তুলতে-নামাতে পারে না; যাত্রীরা রাস্তায় নেমে বিপদে পড়েন।

## 17
1|In autostrada è vietato circolare sulla corsia di emergenza.|অটোস্ট্রাডায় জরুরি লেনে সাধারণ চলাচল নিষেধ।|Art. 176 CdS|জরুরি লেন শুধু বিকল গাড়ি ও অ্যাম্বুলেন্সের জন্য; সেখানে চালালে দুর্ঘটনার সময় উদ্ধার বন্ধ হয়ে যায়।
1|In autostrada il triangolo di emergenza va posto ad almeno 100 metri dal veicolo fermo, in modo che sia visibile da altri 100 metri.|অটোস্ট্রাডায় থেমে যাওয়া গাড়ির পেছনে ট্রায়াঙ্গল অন্তত ১০০ মিটার দূরে বসাতে হয়, যেন আরও ১০০ মিটার দূর থেকেও দেখা যায়।|Art. 162 CdS · art. 357 Reg. · prassi autostradale|অটোস্ট্রাডায় গতি অনেক বেশি, তাই কম দূরত্বে ট্রায়াঙ্গল দেখা যায় না; আইনে ন্যূনতম ৫০ মিটার ও ১০০ মিটার দৃশ্যমানতা লাগে, বাস্তবে অটোস্ট্রাডায় ১০০ মিটারই ব্যবহার করা হয়।
0|In autostrada posso fare retromarcia per raggiungere l'uscita mancata.|এক্সিট মিস করলে অটোস্ট্রাডায় রিভার্স করে ফেরা যায়—এটা ভুল।|Art. 176 CdS|রিভার্সে পেছন থেকে ১৩০ গতির গাড়ির সাথে ভয়াবহ সংঘর্ষ হয়; পরের এক্সিট পর্যন্ত যেতে হবে।
1|Un carico che sporge posteriormente deve essere segnalato con pannello e luci.|পেছনে বেরোনো মাল প্যানেল ও লাইট দিয়ে চিহ্নিত করতে হবে।|Art. 164 CdS|রাতে বা খারাপ আবহাওয়ায় পেছনের গাড়ি বেরোনো মাল দেখতে না পেলে ধাক্কা লাগে; তাই চিহ্ন বাধ্যতামূলক।
1|Se il veicolo si ferma in autostrada per un guasto, devo indossare il giubbotto retroriflettente.|অটোস্ট্রাডায় গাড়ি বিকল হলে রিফ্লেক্টিভ ভেস্ট পরতে হবে।|Art. 162 CdS|ভেস্ট না পরে নামলে ১৩০ গতির গাড়ি তোমাকে দেখতে পায় না; এটি জীবন বাঁচানোর সবচেয়ে সহজ উপায়।
0|In autostrada è consentito fermarsi in corsia di emergenza per riposare.|বিশ্রামের জন্য অটোস্ট্রাডার জরুরি লেনে থামা অনুমোদিত—এটা ভুল।|Art. 176 CdS|জরুরি লেন থামার জায়গা নয়; বিশ্রামের জন্য সার্ভিস এরিয়া/পার্কিং ব্যবহার করো।
1|Il veicolo in avaria deve essere spostato fuori dalla carreggiata se possibile.|বিকল গাড়ি সম্ভব হলে ক্যারেজিয়াগার বাইরে সরাতে হবে।|Art. 176 CdS|রাস্তায় দাঁড়ানো গাড়ি দ্বিতীয় দুর্ঘটনার কারণ হয়; সরানো গেলে পথ খালি থাকে।
1|Prima di entrare in autostrada devo usare la corsia di accelerazione e adeguare la velocità al traffico.|অটোস্ট্রাডায় ঢোকার আগে ত্বরণ-লেন ব্যবহার করে গতি ট্রাফিকের সাথে মেলাতে হবে।|Art. 176 CdS|ধীর গতিতে সোজা ঢুকে পড়লে পেছনের গাড়ির সাথে সংঘর্ষ হয়; গতি না মিললে অপেক্ষা করাই ভালো।

## 18
1|Gli indicatori di direzione devono essere spenti dopo la manovra.|ম্যানুভার শেষ হলে দিক-সংকেত (সংকেতবাতি) নেভাতে হবে।|Art. 154 CdS|সংকেত জ্বালিয়ে রাখলে অন্যরা ভাবে তুমি এখনও ঘুরবে; ভুল বোঝাবুঝিতে দুর্ঘটনা ঘটে।
1|Le luci di posizione posteriori devono essere sempre funzionanti.|পেছনের পজিশন-লাইট সবসময় কাজ করতে হবে।|Art. 151 CdS|নষ্ট পেছনের আলো মানে রাতে গাড়ি দেখা যায় না; পেছন থেকে ধাক্কার ঝুঁকি ও জরিমানা দুটোই।
0|Si possono usare i proiettori abbaglianti in città per vedere meglio.|শহরে ভালো দেখার জন্য হেডলাইট (abbaglianti) ব্যবহার করা যায়—এটা ভুল।|Art. 153 CdS|আলোকিত শহরে abbaglianti নিষেধ; চোখ ধাঁধিয়ে অন্য চালক ও পথচারীর বিপদ তৈরি হয়।
1|Le luci di emergenza vanno usate anche quando si forma una coda improvvisa.|হঠাৎ জ্যাম তৈরি হলে হ্যাজার্ড লাইট জ্বালাতে হবে।|Art. 151 CdS|পেছনের গাড়ি দূর থেকে বুঝতে পারে সামনে ধীর গতি/বিপদ; এতে শিকল-ধাক্কা এড়ানো যায়।
1|La spia della pressione dell'olio accesa impone di fermarsi al più presto.|তেলের চাপের বাতি জ্বললে যত দ্রুত সম্ভব থামতে হবে।|Art. 79 CdS|তেল না পেলে ইঞ্জিন সিজে নষ্ট হয়; তাই থেমে তেল দেখো, দরকারে সার্ভিস ডাকো।
0|Accendere i fendinebbia con tempo sereno è utile per essere visti.|পরিষ্কার আবহাওয়ায় ফগ-লাইট জ্বালানো ‘দেখা যাওয়ার জন্য’ উপকারী—এটা ভুল।|Art. 153 CdS|পরিষ্কার আবহাওয়ায় fendinebbia জ্বালানো নিষেধ; এটি অন্য চালকের চোখ ধাঁধায় ও ব্রেক-লাইটের সাথে গুলিয়ে যায়।

## 19
1|I bambini di statura inferiore a 1,50 m devono usare sistemi di ritenuta adeguati.|১.৫০ মিটারের কম উচ্চতার শিশুদের সঠিক চাইল্ড-সিট ব্যবহার করতে হবে।|Art. 172 CdS|সিটবেল্ট বড়দের মাপের; ছোট শিশুর ঘাড়ে-গলায় লাগলে ক্ষতি করে—তাই তার মাপের সিট লাগে।
1|Il poggiatesta deve essere regolato all'altezza della sommità del capo.|হেডরেস্ট মাথার চূড়ার উচ্চতায় ঠিক করতে হবে।|Art. 172 CdS|নিচু হেডরেস্টে ধাক্কার সময় মাথা পেছনে বাঁক খেয়ে ঘাড়ে আঘাত লাগে (colpo di frusta)।
1|L'uso del casco è obbligatorio anche per i ciclomotori.|মোপেড/সাইক্লোমোটরেও হেলমেট বাধ্যতামূলক।|Art. 171 CdS|হেলমেট না পরলে মাথায় আঘাতে মৃত্যুঝুঁকি; জরিমানা ও পয়েন্ট কাটাও হয়।
0|L'airbag protegge anche chi non indossa la cintura.|যে সিটবেল্ট পরে না তাকেও এয়ারব্যাগ রক্ষা করে—এটা ভুল।|Art. 172 CdS|বেল্ট ছাড়া এয়ারব্যাগ খুললে শরীর সামনে গিয়ে ভয়াবহ আঘাত পায়; বেল্ট + এয়ারব্যাগ একসাথে কাজ করে।
1|Il seggiolino per bambini va installato secondo le istruzioni del produttore.|শিশুর সিট প্রস্তুতকারকের নির্দেশ অনুযায়ী বসাতে হবে।|Art. 172 CdS|ভুলভাবে বসালে সিট কাজ করে না এবং ব্রেক/ধাক্কায় শিশু ছিটকে পড়তে পারে।
1|Trasportare un bambino in braccio sul sedile anteriore è pericoloso e vietato.|সামনের সিটে শিশুকে কোলে নিয়ে বসা বিপজ্জনক ও নিষেধ।|Art. 172 CdS|৩০ কিমি/ঘণ্টার ধাক্কাতেও শিশুকে ধরে রাখা অসম্ভব; তাই শিশুকে সিটেই বাঁধতে হবে।
`;
