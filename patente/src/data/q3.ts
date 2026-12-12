// Domande — formato: V (1=vero, 0=falso) | italiano | bengali | riferimento italiano | perché in bengalese
// Il numero dopo ## è l'argomento UFFICIALE (1–25 del listato ministeriale A-B).
export const Q3 = `## 3
0|Il divieto di fermata consente di fermarsi per far scendere un passeggero.|থামা নিষেধ সাইন থাকলে যাত্রী নামাতেও থামা যায়।|Fermata vietata = non ci si può fermare neanche brevemente.|‘নিষেধ থামা’ (divieto di fermata) মানে ওই জায়গায় থামাই নিষেধ—যাত্রী নামানো বা ওঠানোর জন্যও নয়। শুধু ট্রাফিকের কারণে বাধ্য হয়ে থামা ভিন্ন ব্যাপার। তাই ‘যাত্রী নামাতে পারব’ বলা ভুল।
1|Il divieto di sosta vieta di lasciare il veicolo fermo a lungo, ma consente la fermata breve.|পার্কিং নিষেধে অনেকক্ষণ গাড়ি রাখা যায় না, তবে অল্প থামা যায়।|Art. 157 CdS.|‘নিষেধ পার্কিং’ (divieto di sosta) মানে গাড়ি রেখে যাওয়া নিষেধ, কিন্তু কয়েক মিনিটের জন্য থেমে যাত্রী ওঠানো-নামানো (fermata) করা যায়। তাই এই কথাটা সত্য।
1|Il segnale di senso vietato impedisce l'ingresso da quella parte.|সেন্সো ভিয়েতাতো সাইন সেই দিক থেকে ঢুকতে দেয় না।|Divieto di accesso.|‘একমুখী নিষেধ’ (senso vietato) সাইন মানে ওই দিক দিয়ে ঢোকা সম্পূর্ণ নিষেধ। উল্টো দিক থেকে আসা গাড়ি সামনে পাবেন না, আর ঢুকলে মুখোমুখি সংঘর্ষের ঝুঁকি।
0|Il limite di velocità di 50 km/h indicato da un cartello vale solo in città.|৫০ কিমির সাইন শুধু শহরে প্রযোজ্য।|Il limite vale ovunque sia posto, fino al segnale di fine.|কার্টেলে লেখা গতি সীমা (যেমন 50) শুধু শহরের জন্য নয়—যেখানে সাইন বসানো, সেই পুরো অংশে সেটি প্রযোজ্য। শহরে হলে সাধারণ 50-এর বদলে কার্টেলের সংখ্যাই মানতে হবে।
1|Il limite di velocità del cartello vale finché non è modificato o annullato da un altro segnale.|গতিসীমার সাইন যতক্ষণ না অন্য সাইন বদলায় বা শেষ করে, ততক্ষণ চলে।|Reg. art. 116.|গতি সীমার কার্টেল পরের কোনো সাইন (নতুন সীমা, ‘সব নিষেধ শেষ’, শহর শেষ ইত্যাদি) না আসা পর্যন্ত বলবৎ থাকে। তাই একবার পেরিয়ে গেলেই সীমা শেষ—এমন ভাবা ভুল।
1|Non devo mai superare il limite di velocità indicato da un segnale.|সাইনের গতিসীমা কখনোই ছাড়ানো যায় না।|Art. 142 CdS.|সাইনে যে গতি সীমা লেখা, তা কখনোই অতিক্রম করা যাবে না; বৃষ্টি, কুয়াশা বা রাস্তার অবস্থা খারাপ হলে সীমার কমেও চালাতে হবে। সীমা মানে সর্বোচ্চ, লক্ষ্য নয়।
0|Il divieto di transito ai ciclomotori vieta anche il transito delle biciclette.|ছোট মোটরবাইক নিষেধ সাইন থাকলে সাইকেলও নিষেধ।|Sono veicoli diversi.|‘সাইক্লোমোটর নিষেধ’ (যেমন 50cc মোপেড) মানে শুধু সেই ধরনের যান নিষেধ; সাইকেল আলাদা শ্রেণি, সাধারণত সাইকেল চলতে পারে (আলাদা সাইন না থাকলে)। তাই কথাটা মিথ্যা।
1|Il segnale di senso vietato vale per tutti i veicoli.|ঢোকা নিষেধ সব গাড়ির জন্যই।|Divieto di accesso.|‘একমুখী নিষেধ’ সাইন সব ধরনের যানেই প্রযোজ্য—গাড়ি, বাইক, সাইকেল, এমনকি মোপেড। আলাদা ব্যতিক্রম সাইনে লেখা থাকলে তবেই ছাড়। তাই ‘সব যানের জন্য’ কথাটা সত্য।
1|Il segnale di divieto di transito agli autocarri vieta ai camion il passaggio.|ট্রাক নিষেধ সাইনে ট্রাক যেতে পারে না।|Segnali di divieto.|ট্রাক-নিষেধ সাইন (autocarri) মানে নির্দিষ্ট ওজনের বেশি ট্রাক ওই রাস্তায় ঢুকতে পারবে না—সাধারণত বসতি এলাকা রক্ষার জন্য। ছোট গাড়ি ও বাইকের জন্য সীমা নয়।
1|Nella zona a velocità limitata si deve rispettare il limite indicato.|সীমিত গতির এলাকায় সাইনের গতিসীমা মানতে হয়।|Reg. art. 135.|zona a velocità limitata মানে পুরো এলাকায় একটি নির্দিষ্ট সর্বোচ্চ গতি, যা এলাকা শেষ হওয়ার সাইন পর্যন্ত বলবৎ। তাই ভেতরে ঢুকলে সেই সীমা মানতেই হবে, নইলে জরিমানা।
0|Il divieto di segnalazioni acustiche vieta l'uso degli abbaglianti.|হর্ন নিষেধ সাইন হাই-বিম নিষেধ করে।|Vieta il clacson.|‘হর্ন নিষেধ’ সাইন শুধু হর্ন/শব্দ নিয়ে; হেডলাইট (abbaglianti) নিয়ে নয়। হেডলাইট ব্যবহারের নিয়ম আলাদা আইনে থাকে। তাই ‘হেডলাইটও নিষেধ’ বলা ভুল।
1|Il segnale di transito vietato ai pedoni vieta ai pedoni di percorrere quel tratto.|পথচারীর নিষেধ সাইনে পথচারী সেই রাস্তায় যেতে পারে না।|Segnali di divieto.|পথচারী-নিষেধ সাইন মানে ওই অংশ দিয়ে পথচারীর হাঁটা নিষেধ—যেমন টানেল বা মোটরওয়ের মতো জায়গা যেখানে পথচারীর নিরাপত্তা নেই। তাই এই কথাটা সত্য।

## 8
1|Le strade extraurbane principali sono contrassegnate da segnali con fondo blu.|দ্রুতগামী রাস্তার সাইন নীল জমির।|Segnali di indicazione.|ইতালিতে রাস্তার ধরন রঙ দিয়েই চেনা যায়: নীল পট = extraurbana principale (ও শহরের বাইরের সাধারণ বড় রাস্তা), সবুজ = অটোস্ট্রাডা, সাদা = শহরের ভেতরের রাস্তা। রঙ দেখেই বুঝবে তুমি কোন শ্রেণির রাস্তায় আছ।

## 13
1|La linea di margine continua indica il limite della carreggiata.|কিনারার অবিচ্ছিন্ন দাগ রাস্তার সীমা বোঝায়।|Segnaletica orizzontale.|ক্যারেজিয়ার কিনারায় টানা সাদা দাগ (linea di margine continua) ক্যারেজিয়ার সীমা দেখায়। এই দাগ সাধারণত পার হওয়া যায় না—বিশেষ করে বাঁয়ে ঘোরার সময় নয়; এতে অন্য লেনে ঢুকে ধাক্কার ঝুঁকি।
0|In prossimità di un incrocio posso sostare a 2 metri dal bordo della strada trasversale.|মোড়ের ২ মিটারের মধ্যেই পার্ক করা যায়।|Minimo 5 m.|চৌরাস্তার কাছে পার্ক করলে মোড় ঘোরার গাড়ির পথ আটকে যায় ও দেখা কমে। তাই ক্রসিং থেকে অন্তত ৫ মিটার দূরে পার্ক করতে হয়; ২ মিটার একেবারেই কম।
1|In autostrada si percorre normalmente la corsia libera più a destra.|অটোস্ট্রাডায় সাধারণত ডান দিকের ফাঁকা লেন ব্যবহার করতে হয়।|Art. 143.|অটোস্ট্রাডায় ডান দিকের ফাঁকা লেন ধরে চলাই নিয়ম। বাম লেন শুধু ওভারটেক বা বাঁয়ে বেরোনোর জন্য; ডান লেন ফাঁকা রেখে বামে চললে ট্রাফিক আটকে যায় ও জরিমানা হয়।
0|La corsia di sinistra può essere occupata liberamente.|বাম লেন সবসময় ব্যবহার করা যায়।|Solo per sorpassare.|বাম লেন (corsia di sorpasso) ওভারটেক শেষ হলে খালি করতে হয়—সেখানে দীর্ঘক্ষণ চলা নিষেধ। ‘যেমন খুশি দখল করা যায়’ ভাবলে অটোস্ট্রাডায় জরিমানা ও দুর্ঘটনার ঝুঁকি।
1|Prima di uscire dall'autostrada mi porto sulla corsia di destra e segnalo.|বের হওয়ার আগে ডান লেনে আসি ও ইশারা দিই।|Art. 176.|অটোস্ট্রাডা থেকে বেরোনোর আগে ডান লেনে এসে দিক-সংকেত (freccia) দিয়ে বেরোনোর পথ ধরতে হবে। দেরি করে শেষ মুহূর্তে কাটলে পেছনের গাড়ির সাথে ধাক্কা লাগতে পারে।
0|In autostrada i veicoli lenti devono circolare sulla corsia di sinistra.|অটোস্ট্রাডায় ধীর গাড়ি বাম লেনে চলবে।|Destra.|ধীর গাড়ি বাম লেনে চললে পুরো ট্রাফিক আটকে যায় ও পেছন থেকে জোরে ধাক্কার ঝুঁকি তৈরি হয়। তাই ধীর যান ডান লেনে, বাম লেন শুধু ওভারটেকের জন্য।

## 18
0|Se svolto a destra non devo usare la freccia.|ডানে ঘুরলে ইন্ডিকেটর লাগে না।|Obbligatoria.|ইশারা না দিলে জরিমানা।
1|Devo segnalare con la freccia in tempo utile prima di svoltare.|ঘোরার আগে যথেষ্ট আগে ইন্ডিকেটর দিতে হয়।|Art. 154.|সময় দাও।
0|Con la nebbia in autostrada è corretto usare gli abbaglianti.|কুয়াশায় অটোস্ট্রাডায় হাই-বিম ব্যবহার করা ঠিক।|No.|আলো ফিরে চোখে লাগে।
1|Con la nebbia accendo gli anabbaglianti e i fendinebbia.|কুয়াশায় লো-বিম ও ফগ লাইট জ্বালাতে হয়।|Art. 153.|দৃশ্যমানতার জন্য।
0|Se si accende la spia dell'olio posso proseguire fino a destinazione.|তেলের বাতি জ্বললেও গন্তব্য পর্যন্ত চালিয়ে যাওয়া যায়।|Fermarsi.|ইঞ্জিন নষ্ট হয়ে যেতে পারে।
1|Se si accende la spia della temperatura devo fermarmi e spegnere il motore.|তাপমাত্রার বাতি জ্বললে থেমে ইঞ্জিন বন্ধ করতে হয়।|Manutenzione.|ইঞ্জিন গলে যাওয়ার ভয়।
0|Aumentare molto la pressione aumenta sempre l'aderenza.|চাপ অনেক বাড়ালে গ্রিপ সবসময় বাড়ে।|Riduce l'aderenza.|কম জায়গা মাটি ছোঁয়।
1|In galleria devo accendere gli anabbaglianti.|টানেলে লো-বিম জ্বালাতে হয়।|Art. 152 CdS.|দৃশ্যমানতা।
1|Fuori dai centri abitati le luci vanno accese anche di giorno.|শহরের বাইরে দিনেও বাতি জ্বালাতে হয়।|Art. 152.|দৃশ্যমান হওয়ার জন্য।
1|Nei centri abitati di giorno non è obbligatorio accendere le luci.|শহরে দিনের বেলা বাতি জ্বালানো বাধ্যতামূলক নয়।|Art. 152.|রাতে লাগে।
1|Gli abbaglianti vanno spenti quando si incrocia un altro veicolo.|উল্টো গাড়ির মুখোমুখি হলে হাই-বিম নিভিয়ে দিতে হয়।|Art. 153.|অন্য চালক অন্ধ হয়ে যায়।
0|Gli abbaglianti si usano nei centri abitati illuminati.|আলোকিত শহরে হাই-বিম জ্বালানো যায়।|Vietato.|শহরে লো-বিম।
1|Il retronebbia si usa solo con nebbia fitta o neve intensa.|ফগ লাইট শুধু ঘন কুয়াশা বা ভারী বরফে ব্যবহার হয়।|Art. 153.|অন্য সময় চোখ ধাঁধায়।
0|Il retronebbia può restare acceso con buona visibilità.|ভালো দেখা গেলেও পেছনের ফগ লাইট জ্বালিয়ে রাখা যায়।|Vietato.|পেছনের চালক বিরক্ত।
1|I fendinebbia anteriori si usano con nebbia, neve o pioggia intensa.|সামনের ফগ লাইট কুয়াশা, বরফ বা ভারী বৃষ্টিতে ব্যবহার হয়।|Art. 153.|কম দেখার সময়।
1|Le luci di emergenza segnalano un pericolo.|হ্যাজার্ড বিপদ জানায়।|Art. 153.|বিপদে।
1|Le luci di stop si accendono quando si frena.|ব্রেক চাপলে ব্রেক লাইট জ্বলে।|Art. 153.|পেছনকে সতর্ক।
0|Di notte su strada non illuminata bastano le luci di posizione.|অন্ধকার রাস্তায় রাতে পার্কিং লাইটই যথেষ্ট।|Servono anabbaglianti.|রাস্তা দেখা যায় না।
1|Le luci di posizione rendono il veicolo visibile ma non illuminano la strada.|পার্কিং লাইট গাড়িকে দৃশ্যমান করে, রাস্তা আলো করে না।|Art. 153.|দেখা যায় শুধু।
1|L'incidente va segnalato con triangolo e luci di emergenza.|দুর্ঘটনা ত্রিভুজ ও হ্যাজার্ড দিয়ে জানাতে হয়।|Art. 162.|অন্যরা সামলে নেয়।
0|Posso suonare il clacson ai pedoni per farli sbrigare.|পথচারীদের তাড়া দিতে হর্ন বাজানো যায়।|Vietato.|হর্ন বিপদের জন্য।
1|Con la nebbia accendo gli anabbaglianti e i fendinebbia e riduco la velocità.|কুয়াশায় লো-বিম ও ফগ লাইট জ্বালাই, গতি কমাই।|Art. 153.|দৃশ্যমান হও।
0|Con la pioggia si spengono le luci.|বৃষ্টিতে বাতি নিভিয়ে দিতে হয়।|Si tengono accese.|দৃশ্যমান থাকো।
1|Con il parabrezza appannato devo usare lo sbrinatore.|কাচ ঝাপসা হলে ডিফগার ব্যবহার করতে হয়।|Sicurezza.|সামনে স্পষ্ট দেখো।

## 23
1|L'assicurazione RCA è obbligatoria per circolare.|RCA বিমা ছাড়া গাড়ি চালানো যায় না।|Art. 193 CdS.|RCA (বাধ্যতামূলক দায়বীমা) ছাড়া রাস্তায় নামাই যায় না—এটি আইন। বীমা না থাকলে জরিমানা, গাড়ি আটকানো এবং দুর্ঘটনায় ক্ষতিপূরণের বিশাল দায় নিজের কাঁধে।
1|Circolare senza assicurazione comporta sanzioni.|বিমা ছাড়া চালালে জরিমানা।|Art. 193.|বীমা ছাড়া চললে জরিমানা হয় এবং গাড়ি প্রশাসনিকভাবে আটকে রাখা হতে পারে। দুর্ঘটনা ঘটলে ক্ষতিপূরণ নিজের পকেট থেকে দিতে হয়—তাই বীমা নবায়ন ভুলে যাওয়া মহাভুল।
1|In caso di incidente lieve si può compilare la constatazione amichevole.|ছোট দুর্ঘটনায় 'কনস্তাতাতসিওনে আমিকেভোলে' ফর্ম ভরা যায়।|CAI.|ছোটখাটো দুর্ঘটনায় (শুধু গাড়ির ক্ষতি, কেউ আহত নয়) দুই পক্ষ মিলে ‘বন্ধুত্বপূর্ণ বিবৃতি’ (constatazione amichevole) ফর্ম পূরণ করে বীমা কোম্পানিতে পাঠাতে পারে—ঝামেলা কমে, দ্রুত ক্ষতিপূরণ মেলে।
0|La constatazione amichevole deve essere firmata solo dal responsabile.|ফর্মে শুধু দোষী ব্যক্তি সই করবে।|Da entrambi.|বন্ধুত্বপূর্ণ বিবৃতিতে দুই চালকেরই স্বাক্ষর লাগে—একজনের একক স্বাক্ষরে ফর্মটি বৈধ হয় না। দুই পক্ষের বক্তব্য ও গাড়ির ছবি/স্কেচ থাকলে বীমা দ্রুত নিষ্পত্তি করে।
1|La constatazione amichevole va firmata da entrambi i conducenti.|ফর্মে দুই চালকই সই করে।|CAI.|বন্ধুত্বপূর্ণ বিবৃতি দুই চালক মিলে পূরণ ও স্বাক্ষর করেন, তারপর বীমা কোম্পানিতে জমা দেন। হাতে হাতে ফর্ম নকল করে প্রত্যেকে নিজের বীমাকে দেন—এতে ঝামেলা কমে।
1|La polizza kasko copre i danni al proprio veicolo.|কাস্কো বিমা নিজের গাড়ির ক্ষতি কভার করে।|Assicurazione facoltativa.|‘কাস্কো’ (kasko) বীমা নিজের গাড়ির ক্ষতি পূরণ করে—RCA শুধু অন্যের ক্ষতি দেয়। তাই কাস্কো আলাদা, ঐচ্ছিক পলিসি; নিজের গাড়ির নিরাপত্তার জন্য বাড়তি খরচে নেওয়া যায়।
1|Il massimale è la somma massima che l'assicurazione può pagare.|massimale মানে বিমা কোম্পানি যে সর্বোচ্চ টাকা দেবে।|Polizza.|‘ম্যাক্সিমাল’ (massimale) হলো বীমা কোম্পানি সর্বোচ্চ যে পরিমাণ টাকা দিতে পারে। ক্ষতির পরিমাণ এর বেশি হলে অতিরিক্ত অংশ দায়ী ব্যক্তিকে নিজে দিতে হয়—তাই পলিসির সীমা দেখা জরুরি।
0|Posso circolare senza assicurazione se non uso strade principali.|প্রধান রাস্তা না ব্যবহার করলে বিমা ছাড়া চলা যায়।|No.|বীমা ছাড়া চলার অনুমতি নেই—শহরের ভেতর, গ্রামীণ রাস্তা বা ফাঁকা রাস্তা সব জায়গায় একই নিয়ম। ‘প্রধান রাস্তা নইলে চলবে’ ভাবা ভুল, জরিমানা হবে।
1|L'assicurazione RCA è collegata al veicolo.|RCA গাড়ির সঙ্গে যুক্ত।|Art. 193.|RCA বীমা যুক্ত থাকে ‘গাড়ির’ সাথে, ব্যক্তির সাথে নয়—গাড়ি বিক্রি করলে বীমাও সাধারণত নতুন মালিকের কাছে যায় (নির্দিষ্ট নিয়মে)। তাই গাড়ি বদলালে বীমার তথ্য হালনাগাদ করতে হয়।
1|Per un incidente lieve si può compilare la constatazione amichevole.|ছোট দুর্ঘটনায় কনস্তাতাতসিওনে আমিকেভোলে ভরা যায়।|CAI.|ছোটখাটো দুর্ঘটনায় (কেউ আহত নয়) দুই পক্ষ মিলে ক্ষতির ছবি, তথ্য ও স্কেচ দিয়ে ‘বন্ধুত্বপূর্ণ বিবৃতি’ পূরণ করতে পারেন—এটি বীমা নিষ্পত্তির সবচেয়ে সহজ পথ।
0|La constatazione amichevole può essere compilata solo dalle forze dell'ordine.|শুধু পুলিশ ফর্মটি ভরতে পারে।|Dai conducenti.|বন্ধুত্বপূর্ণ বিবৃতি দুই চালক নিজেরাই পূরণ করেন—পুলিশের জন্য অপেক্ষা করতে হয় না। পুলিশ ডাকার দরকার হয় তখনই যখন কেউ আহত, ক্ষতি বড় বা পক্ষরা একমত নয়।
1|Vicino alle scuole devo ridurre la velocità.|স্কুলের কাছে গতি কমাতে হয়।|Art. 141.|স্কুলের কাছে শিশুরা হঠাৎ রাস্তায় এসে পড়তে পারে, তাই গতি কমাতে হয়। স্কুলের সামনে গতি সীমা আরও কম থাকে; জরিমানা ছাড়াও শিশুর নিরাপত্তা এর প্রধান কারণ।
`;
