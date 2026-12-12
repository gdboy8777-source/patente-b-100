// Domande — formato: V (1=vero, 0=falso) | italiano | bengali | riferimento italiano | perché in bengalese
// Il numero dopo ## è l'argomento UFFICIALE (1–25 del listato ministeriale A-B).
export const Q1 = `## 1
1|Il segnale di curva pericolosa a destra avverte di una curva a destra e impone di ridurre la velocità prima di entrarvi.|ডান বাঁকের সাইন বাঁকের আগে থেকেই গতি কমাতে বলে।|Triangolo con bordo rosso = pericolo (Reg. art. 103).|বাঁকের সাইন আগেই জানিয়ে দেয় সামনে ডানে বাঁক। সাইন পেরোনোর আগেই গতি কমাও, নইলে বাঁকে গাড়ি বাইরে ছিটকে যেতে পারে। বাঁকের ভেতরে ব্রেক করলে স্কিড হওয়ার ভয় থাকে, তাই ব্রেক বাঁকের আগে।
1|Il segnale di strada sdrucciolevole invita a evitare frenate e sterzate brusche.|পিচ্ছিল রাস্তার সাইনে হঠাৎ ব্রেক বা স্টিয়ারিং ঘোরানো এড়াতে হয়।|Art. 141 CdS: velocità adeguata.|পিচ্ছিল রাস্তায় টায়ারের পাকড় কম থাকে। হঠাৎ ব্রেক বা হঠাৎ স্টিয়ারিং ঘোরালে চাকা স্লিপ করে গাড়ি নিয়ন্ত্রণের বাইরে চলে যেতে পারে। তাই গতি কমিয়ে আলতো করে ব্রেক, আলতো করে স্টিয়ারিং।
0|I ciclisti devono sempre usare il marciapiede.|সাইকেলওয়ালারা সবসময় ফুটপাথে চলবে।|Vietato.|সাইকেল সাইকেল-লেনে বা রাস্তার ডান পাশে চলে, ফুটপাথে নয়। ফুটপাথে পথচারীর জায়গা, সেখানে সাইকেল উঠলে পথচারীর বিপদ। তাই এই কথাটা মিথ্যা।
1|Davanti a un pedone non vedente con bastone bianco devo fermarmi.|সাদা লাঠিওয়ালা অন্ধ পথচারীর সামনে থামতে হয়।|Art. 191.|সাদা লাঠি মানে দৃষ্টিপ্রতিবন্ধী পথচারী, তিনি রাস্তা দেখতে পান না। তাঁর সামনে সব সময় থামতে হবে ও পথ ছেড়ে দিতে হবে; এই নিয়ম না মানলে দুর্ঘটনা ঘটে।
1|Anziani e persone con disabilità possono avere tempi di attraversamento più lunghi.|বয়স্ক ও প্রতিবন্ধীদের রাস্তা পার হতে বেশি সময় লাগে।|Art. 191.|বয়স্ক ও প্রতিবন্ধী মানুষ রাস্তা পার হতে বেশি সময় নেন। ধৈর্য ধরে অপেক্ষা করো, হর্ন দিয়ে তাড়া দিলে তাঁরা আতঙ্কে হোঁচট খেতে পারেন। ধীরে পার হওয়া পর্যন্ত অপেক্ষা করা কর্তব্য।
1|Di notte i ciclisti devono avere luci accese.|রাতে সাইকেলে বাতি জ্বালাতে হয়।|Art. 182.|রাতে সাইকেলকে দেখা যায় এমন আলো ও রিফ্লেক্টর থাকতে হবে। লাইট না থাকলে গাড়িচালক সাইকেলটি দেখতে পান না, ফলে সামনে থেকে বা পেছন থেকে ধাক্কা লাগার ভয় থাকে।
1|Ciclisti e motociclisti possono trovarsi nell'angolo cieco.|সাইকেল ও মোটরবাইক চালক ব্লাইন্ড স্পটে থাকতে পারে।|Sicurezza.|বড় গাড়ির পাশে-পেছনে অন্ধ কোণ (আয়নায় যেটা দেখা যায় না) থাকে। সাইকেল বা বাইক সেখানে থাকলে দেখা যায় না, তাই মোড় ঘোরার আগে আয়না দেখো এবং ঘাড় ঘুরিয়ে দেখো।
1|Nelle aree pedonali il transito dei veicoli è vietato salvo autorizzazione.|পথচারী এলাকায় অনুমতি ছাড়া গাড়ি নিষেধ।|Art. 7 CdS.|পায়ে চলার এলাকায় (area pedonale) গাড়ি ঢোকা নিষেধ; শুধু অনুমতি নিয়ে নির্দিষ্ট সময়ে ঢোকা যায়। অনুমতি ছাড়া ঢুকলে জরিমানা হয় এবং পথচারীর নিরাপত্তা নষ্ট হয়।

## 6
1|Con luce rossa devo fermarmi prima della striscia di arresto.|লাল বাতিতে থামার দাগের আগে থামতে হয়।|Art. 41 CdS.|লাল বাতিতে থামতে হবে সাদা ‘থামার রেখা’ (striscia di arresto) বা পথচারী পারাপারের আগে—রেখা পেরিয়ে নয়। রেখা পেরিয়ে থামলে পথচারী ও পার্শ্ববর্তী রাস্তার গাড়ির পথ আটকে যায়।
1|Due strisce continue affiancate vietano di superarle.|দুটো পাশাপাশি অবিচ্ছিন্ন দাগ পার হওয়া নিষেধ।|Art. 148.|পাশাপাশি দুটি অবিচ্ছিন্ন দাগ মানে দুই দিক থেকেই দাগ পেরোনো নিষেধ—ওভারটেক, ইউ-টার্ন বা বাঁয়ে ঘোরা কোনোটাই নয়। ভাঙা দাগ থাকলে তবেই পার হওয়া যায়, তাই দুই অবিচ্ছিন্ন দাগ কখনো নয়।
1|Sulle strisce pedonali i pedoni hanno la precedenza.|জেব্রা ক্রসিংয়ে পথচারী আগে যায়।|Art. 191 CdS.|জেব্রা ক্রসিংয়ে পথচারীর অগ্রাধিকার আইনগতভাবে নির্ধারিত। তারা পার হচ্ছেন বা পার হতে যাচ্ছেন—তখন গাড়ি থামিয়ে পথ ছাড়তে হবে। না দিলে জরিমানা ও পয়েন্ট কাটা যায়।
0|Davanti alle strisce pedonali devo fermarmi sempre.|জেব্রার সামনে সবসময় থামতে হয়।|Solo se ci sono pedoni.|জেব্রা ক্রসিংয়ের সামনে ‘সব সময়’ থামা বাধ্যতামূলক নয়—শুধু পথচারী পার হলে বা পার হতে যাচ্ছেন তখন থামতে হবে। কেউ না থাকলে ধীরে যাওয়া যায়, তবে সতর্ক থাকতে হবে।
1|Le frecce sull'asfalto indicano la direzione da seguire nella corsia.|রাস্তার ওপর তীর বলে এই লেনে কোন দিকে যেতে হবে।|Segnaletica orizzontale.|লেনের ভেতরে আঁকা তীর (dritto, destra, sinistra) দেখায় ওই লেন থেকে কোন দিকে যাওয়া যাবে। ভুল লেনে ঢুকে তীরের উল্টো দিকে গেলে জরিমানা ও দুর্ঘটনার ঝুঁকি।
0|La segnaletica orizzontale ha valore soltanto indicativo.|রাস্তার দাগ শুধু ইঙ্গিত।|Ha valore normativo.|রাস্তার দাগও (semafori-র মতোই) বাধ্যতামূলক সংকেত—শুধু ‘পরামর্শ’ নয়। অবিচ্ছিন্ন দাগ পেরোনো, পার্কিং নিষেধ লঙ্ঘন ইত্যাদি সবই শাস্তিযোগ্য অপরাধ।

## 10
1|I pannelli integrativi hanno generalmente forma rettangolare.|সহায়ক প্যানেল সাধারণত আয়তক্ষেত্রাকার।|Pannelli integrativi.|বিপদ/নিষেধ সাইনের নিচে থাকে।
0|I pannelli integrativi possono essere collocati senza segnale principale.|সহায়ক প্যানেল মূল সাইন ছাড়া থাকতে পারে।|Sempre abbinati.|ছাড়া থাকে না।
0|Le prescrizioni dei pannelli integrativi non sono obbligatorie.|প্যানেলের নির্দেশ মানা বাধ্যতামূলক নয়।|Sono obbligatorie.|মূল সাইনের মতোই।
1|Le strisce blu indicano sosta a pagamento.|নীল দাগ মানে টাকা দিয়ে পার্কিং।|Segnaletica.|টিকিট কাটো।
0|Le strisce gialle indicano sosta libera per tutti.|হলুদ দাগ মানে সবার জন্য ফ্রি পার্কিং।|Riservata.|বিশেষ গাড়ির জন্য সংরক্ষিত।
1|Le strisce bianche indicano sosta libera (se non vietato).|সাদা দাগ ফ্রি পার্কিং (নিষেধ না থাকলে)।|Segnaletica.|কিন্তু অন্য সাইন দেখো।
1|I pedoni sulle strisce pedonali hanno la precedenza.|জেব্রা ক্রসিংয়ে পথচারী আগে যায়।|Art. 191 CdS.|থামো।

## 11
1|La croce di Sant'Andrea indica un passaggio a livello a un solo binario.|সেন্ট অ্যান্ড্রুর X চিহ্ন এক লাইনের রেলক্রসিং।|Art. 147 CdS.|গেট থাকে না, নিজে দেখো।
0|La doppia croce di Sant'Andrea indica un solo binario.|দুই X মানে এক লাইন।|Indica più binari.|দুই X মানে একাধিক লাইন।
1|Nei centri abitati il limite generale di velocità è di 50 km/h.|শহরের ভেতরে সাধারণ গতিসীমা ৫০ কিমি/ঘণ্টা।|Art. 142 CdS.|সাইনে ভিন্ন লেখা থাকলে সেটাই।
0|Sulle strade extraurbane secondarie il limite generale è di 110 km/h.|শহরের বাইরে সাধারণ রাস্তায় সীমা ১১০ কিমি।|Il limite è 90 km/h.|এখানে ৯০।
1|Sulle strade extraurbane principali il limite generale per le autovetture è di 110 km/h.|দ্রুতগামী রাস্তায় গাড়ির সীমা ১১০।|Art. 142.|নীল সাইন।
1|Con la nebbia devo ridurre la velocità.|কুয়াশায় গতি কমাতে হয়।|Art. 141.|দেখা কম, থামতে দূরত্ব বেশি।
0|Se ho fretta posso superare di poco il limite di velocità.|তাড়া থাকলে সীমার একটু ওপরে যাওয়া চলে।|Vietato.|সামান্যও নিষেধ।
1|Devo regolare la velocità in modo da potermi arrestare entro lo spazio visibile.|এমন গতিতে চালাতে হবে যাতে যতটুকু দেখা যায় তার মধ্যে থামা যায়।|Art. 141.|বাঁকে ও রাতে।
0|Con la nebbia è corretto seguire da vicino il veicolo che precede.|কুয়াশায় সামনের গাড়ির খুব কাছ ধরে চলা ঠিক।|Aumentare distanza.|আরও দূরত্ব রাখো।
1|Sul ghiaccio devo evitare frenate brusche.|বরফে হঠাৎ ব্রেক করা চলবে না।|Art. 141.|পিছলে যাবে।
1|In caso di aquaplaning tolgo il piede dall'acceleratore.|অ্যাকুয়াপ্লেনিংয়ে অ্যাক্সিলারেটর থেকে পা তুলি।|Art. 141.|ধীরে গতি কমে।
0|In caso di aquaplaning devo frenare a fondo.|অ্যাকুয়াপ্লেনিংয়ে জোরে ব্রেক করতে হয়।|Non frenare.|আরও পিছলাবে।
1|Con vento laterale devo tenere salda la presa del volante.|পাশের বাতাসে স্টিয়ারিং শক্ত ধরে রাখতে হয়।|Art. 141.|ঝাপটা আসে।
1|Su fondo scivoloso è utile partire con marcia alta (seconda).|পিচ্ছিল রাস্তায় দ্বিতীয় গিয়ারে শুরু করলে সুবিধা।|Tecnica di guida.|চাকা ঘোরে না।
1|Con le catene non devo superare i 50 km/h.|চেইন থাকলে ৫০ কিমি/ঘণ্টার বেশি নয়।|Art. 142.|ক্ষতি ও বিপদ।
0|Con la neve posso andare a qualsiasi velocità se ho un 4x4.|৪x৪ হলে বরফে যে গতিতে খুশি চালানো যায়।|No.|থামা সহজ নয়।
1|Con il sole radente è utile usare occhiali da sole o la visiera.|নিচু সূর্যের আলোয় সানগ্লাস বা ভাইজার ব্যবহার করা ভালো।|Sicurezza.|চোখ ধাঁধায়।
1|All'uscita da una galleria possono esserci vento laterale o cambio di aderenza.|টানেল থেকে বেরোলে পাশের বাতাস বা গ্রিপ বদলাতে পারে।|Art. 141.|হাত শক্ত।
1|Ponti e zone d'ombra ghiacciano prima.|ব্রিজ ও ছায়ায় আগে বরফ জমে।|Art. 141.|শীতে সাবধান।
0|Il ghiaccio si forma solo sotto i -10 gradi.|বরফ শুধু মাইনাস ১০ ডিগ্রির নিচে হয়।|Può formarsi sotto i 3-4 gradi.|৩-৪ ডিগ্রিতেও হয়।
1|Dopo forti piogge possono esserci allagamenti sulla strada.|ভারী বৃষ্টির পর রাস্তায় পানি জমতে পারে।|Art. 141.|গভীরতা অজানা।

## 16
1|La fermata è l'interruzione della marcia per il tempo strettamente necessario, con il conducente a bordo o vicino.|ফারমাটা হলো অল্প সময়ের থামা, চালক গাড়িতেই বা কাছে থাকে।|Art. 3 CdS.|যাত্রী ওঠা-নামার জন্য থামলে এটা fermata।
1|La sosta è la sospensione prolungata della marcia, anche senza conducente.|সোস্তা মানে অনেকক্ষণ গাড়ি রেখে দেওয়া, চালক না থাকলেও।|Art. 3 CdS.|পার্কিং।
1|È vietata la sosta sugli attraversamenti pedonali.|জেব্রা ক্রসিংয়ে পার্কিং নিষেধ।|Art. 158 CdS.|পথচারীর পথ আটকে যায়।
1|È vietato fermarsi in prossimità di curve e dossi.|বাঁক ও ঢিবির কাছে থামা নিষেধ।|Art. 158.|দেখা যায় না।
1|È vietato sostare a meno di 5 metri da un incrocio.|মোড় থেকে ৫ মিটারের কম দূরে পার্কিং নিষেধ।|Art. 158.|বাঁক নেওয়ার জায়গা।
0|La sosta in doppia fila è consentita per brevi periodi con le quattro frecce.|হ্যাজার্ড জ্বালালে অল্প সময়ের জন্য ডাবল পার্কিং করা যায়।|Vietata.|হ্যাজার্ড অনুমতি দেয় না।
1|La sosta sul marciapiede è vietata, salvo diversa segnalazione.|ফুটপাথে পার্কিং নিষেধ, সাইন না থাকলে।|Art. 158.|পথচারীর জায়গা।
1|Se parcheggio in pendenza devo inserire una marcia, azionare il freno e sterzare le ruote.|ঢালে পার্ক করলে গিয়ার দিতে, হ্যান্ড ব্রেক টানতে ও চাকা ঘোরাতে হয়।|Art. 157.|গাড়ি গড়িয়ে যাওয়া ঠেকাতে।
1|Durante la sosta il motore deve essere spento.|পার্কিংয়ের সময় ইঞ্জিন বন্ধ রাখতে হয়।|Art. 157.|পরিবেশ ও নিরাপত্তা।
1|Il disco orario va esposto dove previsto.|যেখানে লেখা আছে সেখানে ডিস্কো অরারিও রাখতে হয়।|Art. 157.|সময় দেখায়।
0|In galleria è consentita la sosta con le luci accese.|টানেলে বাতি জ্বেলে পার্ক করা যায়।|Vietata.|টানেলে পার্কিং নিষেধ।
1|È vietato sostare davanti alle fermate dei mezzi pubblici.|পাবলিক বাস স্টপের সামনে পার্কিং নিষেধ।|Art. 158.|বাস ঢুকতে পারে না।
1|Prima di aprire la portiera devo assicurarmi che non ci sia pericolo per gli altri.|দরজা খোলার আগে দেখে নিতে হবে অন্যদের বিপদ হবে কিনা।|Art. 157.|সাইকেলওয়ালা আসতে পারে।
1|Dopo la prima revisione, le autovetture vanno riviste ogni due anni.|প্রথম রিভিশনের পর গাড়ি প্রতি ২ বছরে আবার রিভিশন করাতে হয়।|Art. 80 CdS.|সরকারি টেকনিক্যাল পরীক্ষা।
0|La prima revisione di un'autovettura nuova si fa dopo due anni.|নতুন গাড়ির প্রথম রিভিশন ২ বছর পরে।|Dopo quattro anni.|৪ বছর পর।
0|La revisione del veicolo è facoltativa.|রিভিশন করানো ঐচ্ছিক।|Obbligatoria.|আইনি বাধ্যবাধকতা।
0|Le luci di emergenza consentono di sostare in divieto.|হ্যাজার্ড জ্বালালে পার্কিং নিষেধ জায়গাতেও রাখা যায়।|No.|কোনো অনুমতি দেয় না।
1|Prima di aprire la portiera controllo che non arrivino ciclisti.|দরজা খোলার আগে সাইকেল আসছে কিনা দেখি।|Art. 157.|পাশ দিয়ে যায়।
1|In una sosta prolungata conviene spegnere il motore.|অনেকক্ষণ থামলে ইঞ্জিন বন্ধ করা ভালো।|Ambiente.|তেল ও দূষণ বাঁচে।

## 21
1|Devo dare via libera ai veicoli di soccorso con segnali acustici e luminosi attivi.|সাইরেন ও বাতি চালু জরুরি গাড়িকে পথ ছেড়ে দিতে হয়।|Art. 177 CdS.|অ্যাম্বুলেন্স, পুলিশ।
1|Il 112 è il numero unico di emergenza.|১১২ হলো একমাত্র জরুরি নম্বর।|Numero unico europeo.|পুলিশ, অ্যাম্বুলেন্স, ফায়ার — সব।
1|Chiamando il 112 devo indicare il luogo, il numero dei feriti e il tipo di incidente.|১১২ এ ফোন করলে জায়গা, আহতের সংখ্যা ও দুর্ঘটনার ধরন বলতে হয়।|Primo soccorso.|পরিষ্কার তথ্য।
0|A un ferito non cosciente va dato da bere.|অজ্ঞান আহতকে পানি খাওয়াতে হয়।|Non va dato nulla.|দম আটকে যেতে পারে।
1|Non devo spostare un ferito se non è necessario.|প্রয়োজন না হলে আহতকে সরানো উচিত নয়।|Primo soccorso.|মেরুদণ্ডের ক্ষতি হতে পারে।
1|Se il ferito non respira, devo chiamare i soccorsi e, se so farlo, praticare la rianimazione.|আহত শ্বাস না নিলে সাহায্য ডাকো, জানলে কৃত্রিম শ্বাস দাও।|Primo soccorso.|সময় কম।
1|Per fermare un'emorragia si comprime la ferita.|রক্ত বন্ধ করতে ক্ষতস্থান চেপে ধরতে হয়।|Primo soccorso.|পরিষ্কার কাপড় দিয়ে।
1|L'incidente va segnalato con il triangolo.|দুর্ঘটনার জায়গা ত্রিভুজ দিয়ে চিহ্নিত করতে হয়।|Art. 162.|অন্যকে সতর্ক।
1|Coprire il ferito aiuta a evitare la perdita di calore.|আহতকে ঢেকে রাখলে শরীরের তাপ কমে না।|Primo soccorso.|শক এড়ায়।
1|Devo verificare coscienza e respirazione del ferito.|আহতের জ্ঞান ও শ্বাস আছে কিনা দেখতে হয়।|Primo soccorso.|প্রথম ধাপ।
1|L'omissione di soccorso è un reato.|সাহায্য না করা অপরাধ।|Art. 593 c.p.|থেমে সাহায্য করো।
0|Chi presta soccorso può spostare il ferito in ogni caso.|সাহায্যকারী যেকোনো অবস্থায় আহতকে নাড়াতে পারে।|Solo se necessario.|শুধু আগুন বা বিপদ থাকলে।
1|In caso di incendio dell'auto devo allontanare le persone e chiamare il 112.|গাড়িতে আগুন লাগলে সবাইকে সরিয়ে ১১২ ডাকতে হয়।|Primo soccorso.|দূরে সরো।
0|Se esce fumo dal cofano devo aprirlo subito.|বোনেট থেকে ধোঁয়া উঠলে সঙ্গে সঙ্গে খুলতে হয়।|Pericoloso.|আগুন ঝলকে উঠতে পারে।
1|Chi soccorre deve proteggersi dal pericolo, ad esempio dal traffico.|সাহায্যকারীকে নিজেকে বিপদ থেকে বাঁচাতে হয়।|Primo soccorso.|নিজে আহত হলে কাউকে বাঁচাতে পারবে না।
0|Dare farmaci al ferito è una buona pratica.|আহতকে ওষুধ খাওয়ানো ভালো কাজ।|Non farlo.|চিকিৎসক ছাড়া নয়।
1|Il 112 è valido in tutta l'Unione Europea.|১১২ পুরো ইউরোপীয় ইউনিয়নে কাজ করে।|Numero unico europeo.|কল ফ্রি।
1|In caso di incidente con feriti ho l'obbligo di fermarmi e prestare soccorso.|আহতসহ দুর্ঘটনায় থামতে ও সাহায্য করতে বাধ্য।|Art. 189 CdS.|অপরাধ না করতে।
1|Chi non si ferma dopo un incidente con feriti commette reato.|আহতসহ দুর্ঘটনায় না থেমে চলে গেলে অপরাধ।|Art. 189.|পালানো গুরুতর।
0|Dopo un incidente con soli danni alle cose posso andarmene lasciando un biglietto.|শুধু জিনিসপত্রের ক্ষতি হলে নোট রেখে চলে যাওয়া যায়।|Devo fermarmi.|পরিচয় দিতে হয়।
1|Devo chiamare il 112.|১১২ এ ফোন করতে হবে।|Art. 189.|সাহায্য আসবে।
1|Devo fermarmi anche se l'incidente non è colpa mia.|দোষ আমার না হলেও থামতে হবে।|Art. 189.|যে-ই জড়িত।
1|La velocità eccessiva è tra le principali cause di incidente.|অতিরিক্ত গতি দুর্ঘটনার প্রধান কারণগুলোর একটি।|Statistiche.|গতি কমাও।
1|Davanti a un autobus fermo devo prestare attenzione ai pedoni che attraversano.|থামা বাসের সামনে-পেছন দিয়ে পথচারী আসতে পারে, সাবধান।|Art. 141.|দেখা যায় না।
`;
