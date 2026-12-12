// Domande — batch aggiuntivo. Formato: V (1=vero, 0=falso) | italiano | bengali | riferimento italiano | perché in bengalese
// Il numero dopo ## è l'argomento ufficiale (1–25). Gli id delle domande precedenti non cambiano.
export const Q12 = `
## 20
1|La patente di guida ha validità limitata nel tempo e deve essere rinnovata.|লাইসেন্সের মেয়াদ সীমিত—সময়মতো নবায়ন করতে হবে।|Art. 126 CdS|মেয়াদ শেষ হলে চালানো নিষেধ; নবায়নে চিকিৎসা সনদ ও ছবি লাগে।
1|La carta di circolazione riporta i dati del veicolo e del proprietario.|নিবন্ধনপত্রে গাড়ি ও মালিকের তথ্য থাকে।|Art. 93 CdS|পুলিশ চাইলে দেখাতে হয়; তথ্য না মিললে বা না থাকলে জরিমানা।
0|Una patente straniera consente di guidare in Italia senza alcun limite.|বিদেশি লাইসেন্স দিয়ে ইতালিতে কোনো সীমা ছাড়াই চালানো যায়—এটা ভুল।|Art. 136 CdS|কোন দেশের লাইসেন্স, কত সময় ও কোন শর্তে চলবে তা নিয়মে নির্দিষ্ট; দীর্ঘ সময় থাকলে ইতালিয়ান লাইসেন্সে রূপান্তর লাগে।
1|La patente può essere ritirata immediatamente dagli agenti in caso di guida in stato di ebbrezza.|মদ্যপ অবস্থায় গাড়ি চালালে এজেন্টরা সাথে সাথে প্যাটেন্ট বাজেয়াপ্ত করতে পারেন।|Art. 186 CdS · art. 224 CdS|রক্তে ০.৫ গ্রাম/লিটারের বেশি হলে প্যাটেন্ট সাথে সাথে নেওয়া হয় ও গাড়ি চালানো নিষেধ; পরে সাসপেনশন ও জরিমানা আসে।
1|Nei primi tre anni dal rilascio il neopatentato non può guidare veicoli con potenza superiore ai limiti di legge.|প্যাটেন্ট পাওয়ার প্রথম ৩ বছরে নিওপ্যাটেন্টাতো আইনি সীমার বেশি শক্তিশালী গাড়ি চালাতে পারেন না।|Art. 117 c.2-bis CdS|শক্তি/ওজনের অনুপাতের সীমা (বর্তমানে ৭৫ কিলোওয়াট/টন ও ১০৫ কিলোওয়াট) প্রযোজ্য; ৩ বছর পর সেই সীমা উঠে যায়।
1|I punti della patente si possono perdere per infrazioni gravi.|গুরুতর অপরাধে লাইসেন্সের পয়েন্ট কাটা যায়।|Art. 126-bis CdS|মোবাইল, মদ্যপান, লাল বাতি, অতিরিক্ত গতি—এগুলোতে পয়েন্ট কাটে; শূন্য হলে আবার পরীক্ষা দিতে হয়।
0|Il foglio rosa consente di guidare da soli in autostrada.|Foglio rosa নিয়ে একা অটোস্ট্রাডায় চালানো যায়—এটা ভুল।|Art. 122 CdS|Foglio rosa দিয়ে একা চালানো নিষেধ—সাথে যোগ্য অভিজ্ঞ চালক (accompagnatore) থাকতে হবে; অটোস্ট্রাডাও ব্যতিক্রম নয়।
1|Il foglio rosa ha una validità limitata e consente la guida solo con un accompagnatore.|Foglio rosa নির্দিষ্ট মেয়াদের এবং শুধু সঙ্গী চালকের সাথে চলার অনুমতি দেয়।|Art. 122 CdS|মেয়াদ সাধারণত ১২ মাস (২টি পরীক্ষার সুযোগসহ); একা বা অযোগ্য সঙ্গীর সাথে চালালে জরিমানা।
1|Le sanzioni per eccesso di velocità aumentano se si supera il limite di oltre 40 km/h.|সীমার চেয়ে ৪০+ কিমি/ঘণ্টা বেশি হলে জরিমানা বাড়ে।|Art. 142 CdS|অতিরিক্ত গতির মাত্রা অনুযায়ী জরিমানা ও পয়েন্ট কাটা ক্রমে বাড়ে; ৬০+ হলে সাসপেনশনও হতে পারে।
1|Guidare con la patente scaduta comporta una sanzione e il ritiro del documento.|মেয়াদোত্তীর্ণ লাইসেন্সে চালালে জরিমানা ও লাইসেন্স বাজেয়াপ্ত হয়।|Art. 126 CdS|মেয়াদ শেষ মানে চালানোর অনুমতি নেই; তাই নবায়ন আগেই সেরে রাখো।
0|Se la revisione è scaduta posso circolare fino al primo controllo.|পরিদর্শন মেয়াদোত্তীর্ণ হলেও প্রথম চেক পর্যন্ত চালানো যায়—এটা ভুল।|Art. 80 CdS|মেয়াদ শেষ মানেই চালানো নিষেধ; পুলিশ দেখলে জরিমানা ও গাড়ি আটকাতে পারে।
1|La guida senza cintura comporta una sanzione e la decurtazione dei punti.|সিটবেল্ট ছাড়া চালালে জরিমানা ও পয়েন্ট কাটা হয়।|Art. 172 CdS|নিরাপত্তা নিয়ম ভাঙলে টাকা ও পয়েন্ট দুটোই যায়; যাত্রীদের বেল্টের দায়ও চালকের।

## 21
1|In caso di incidente con feriti è obbligatorio chiamare i soccorsi.|আহতসহ দুর্ঘটনায় জরুরি সেবা ডাকা বাধ্যতামূলক।|Art. 189 CdS|কল না করলে ‘omissione di soccorso’ অপরাধ; দ্রুত 112 কলেই জীবন বাঁচে।
1|Prima di soccorrere devo mettere in sicurezza il luogo dell'incidente.|সাহায্যের আগে দুর্ঘটনার জায়গা নিরাপদ করতে হবে।|Art. 189 CdS|হ্যাজার্ড লাইট, ট্রায়াঙ্গল ও ভেস্ট—তবেই দ্বিতীয় দুর্ঘটনা এড়ানো যায়; নইলে সাহায্যকারীও আহত হবেন।
0|A un ferito incosciente si deve somministrare acqua per rianimarlo.|অচেতন আহতকে পানি খাওয়ানো যায় না।|Art. 189 CdS|অচেতন অবস্থায় পানি ফুসফুসে গিয়ে শ্বাসরোধ করতে পারে; পাশ ফিরিয়ে রাখো ও শ্বাস দেখো।
1|La posizione laterale di sicurezza si usa per un ferito incosciente che respira.|অচেতন কিন্তু শ্বাস নিচ্ছেন এমন আহতকে পাশ ফিরিয়ে রাখতে হয়।|Art. 189 CdS|এই অবস্থায় জিভ বা বমি শ্বাসনালী বন্ধ করে না; শ্বাস পরীক্ষা করে তবেই এইভাবে রাখো।
1|L'emorragia si arresta comprimendo la ferita con una garza o un panno pulito.|রক্তক্ষরণ বন্ধ করতে ক্ষতে গজ/পরিষ্কার কাপড় দিয়ে চাপ দিতে হয়।|Art. 189 CdS|চাপ দিলে রক্তনালী বন্ধ হয়; সময়মতো না থামালে আহত শকে চলে যেতে পারেন।
1|Se il ferito non respira bisogna iniziare la rianimazione se si è in grado.|আহত শ্বাস না নিলে জানা থাকলে কৃত্রিম শ্বাস-প্রশ্বাস (CPR) শুরু করতে হবে।|Art. 189 CdS|প্রথম ৩–৪ মিনিটেই মস্তিষ্কের ক্ষতি শুরু হয়; 112-এ কল দিয়ে সঙ্গে সঙ্গে CPR শুরু করাই জীবন বাঁচায়।
0|Un ferito va sempre spostato subito fuori dall'abitacolo.|আহতকে সবসময় সঙ্গে সঙ্গে গাড়ি থেকে সরাতে হবে—এটা ভুল।|Art. 189 CdS|মেরুদণ্ডে আঘাত থাকলে নড়ালে পক্ষাঘাত হতে পারে; আগুন/বিস্ফোরণের মতো আসন্ন বিপদ ছাড়া সরানো উচিত নয়।
1|Il numero 112 è il numero unico europeo per le emergenze.|১১২ ইউরোপের একক জরুরি নম্বর।|Art. 189 CdS|অ্যাম্বুলেন্স, ফায়ার ও পুলিশ—সবই ১১২-তে; বিনামূল্যে ও দ্রুত সংযোগ।
1|Chi causa un incidente con danni alle persone e non si ferma commette reato.|আহতসহ দুর্ঘটনা ঘটিয়ে না থামলে অপরাধ হয়।|Art. 189 CdS|‘fuga’ ও ‘omissione di soccorso’—দুটোই ফৌজদারি অপরাধ; জেল ও লাইসেন্স বাতিল হতে পারে।
1|Dopo un incidente devo scambiare i dati con l'altro conducente.|দুর্ঘটনার পর অন্য চালকের সাথে তথ্য বিনিময় করতে হবে।|Art. 189 CdS|নাম, ঠিকানা, বীমা ও প্লেট নম্বর—এই তথ্য ছাড়া বীমা দাবি করা যায় না।

## 22
1|Il tasso alcolemico consentito per i conducenti professionisti è zero.|পেশাদার চালকদের জন্য অ্যালকোহলের অনুমোদিত মাত্রা শূন্য।|Art. 186-bis CdS|ট্রাক/বাস চালক, ট্যাক্সি ও নতুন চালক—সবার জন্য ০; একটু মদও নিষেধ।
1|L'alcol aumenta il tempo di reazione e riduce la capacità di valutare le distanze.|অ্যালকোহল প্রতিক্রিয়ার সময় বাড়ায় ও দূরত্ব আন্দাজ করার ক্ষমতা কমায়।|Art. 186 CdS|তাই মাতাল চালক ব্রেক করতে দেরি করেন ও থামার দূরত্ব ভুল হিসাব করেন—দুর্ঘটনার প্রধান কারণ।
0|Bere un caffè forte elimina rapidamente l'alcol dal sangue.|কড়া কফি রক্ত থেকে দ্রুত অ্যালকোহল দূর করে—এটা ভুল।|Art. 186 CdS|কফি শুধু ক্লান্তি ঢাকে; লিভার প্রতি ঘণ্টায় প্রায় ০.১ গ্রাম/লিটার ভাঙে—সময়ই একমাত্র সমাধান।
1|L'assunzione di stupefacenti è vietata alla guida anche in piccole quantità.|গাড়ি চালানোর সময় মাদক সেবন—অল্প পরিমাণেও নিষেধ।|Art. 187 CdS|মাদক বিচারশক্তি ও প্রতিক্রিয়া নষ্ট করে; ধরা পড়লে জরিমানা, সাসপেনশন ও ফৌজদারি মামলা।
1|Alcuni farmaci possono provocare sonnolenza e rendere pericolosa la guida.|কিছু ওষুধ তন্দ্রা তৈরি করে গাড়ি চালানো বিপজ্জনক করে তোলে।|Art. 187 CdS|অ্যান্টিহিস্টামিন, ঘুমের ওষুধ, কিছু ব্যথানাশক—লিফলেটে ‘guida’ সতর্কতা দেখে ডাক্তারের পরামর্শ নাও।
1|La stanchezza riduce l'attenzione e allunga i tempi di reazione.|ক্লান্তি মনোযোগ কমায় ও প্রতিক্রিয়ার সময় বাড়ায়।|Art. 141 CdS|দীর্ঘ যাত্রায় প্রতি ২ ঘণ্টায় বিরতি ও পর্যাপ্ত ঘুম দরকার; ক্লান্তিতে দুর্ঘটনার ঝুঁকি বহুগুণ।
0|La sonnolenza si combatte efficacemente aprendo il finestrino.|জানালা খুললে তন্দ্রা কার্যকরভাবে দূর হয়—এটা ভুল।|Art. 141 CdS|বাতাস কয়েক সেকেন্ডের জন্য জাগায়; আসল সমাধান থেমে বিশ্রাম বা ঘুম। ‘যাই হোক চালিয়ে যাব’ ভাবা প্রাণঘাতী।
1|Con la sonnolenza devo fermarmi in un luogo sicuro e riposare.|তন্দ্রা এলে নিরাপদ জায়গায় থেমে বিশ্রাম নিতে হবে।|Art. 141 CdS|মাইক্রোস্লিপে কয়েক সেকেন্ডের ঘুমই দুর্ঘটনার কারণ; পার্কিং বা সার্ভিস এরিয়ায় থামাই একমাত্র নিরাপদ পথ।
1|L'alcol può dare una falsa sensazione di sicurezza e portare a sottovalutare i pericoli.|অ্যালকোহল ভুল আত্মবিশ্বাস দেয় ও বিপদ কম মনে করায়।|Art. 186 CdS|তাই মাতাল চালক নিজেকে ‘ভালো চালক’ ভাবেন, যদিও প্রতিক্রিয়া ও বিচারশক্তি কমে গেছে।
1|Anche piccole quantità di alcol possono influire sulla guida.|অল্প পরিমাণ অ্যালকোহলও গাড়ি চালানোর ক্ষমতায় প্রভাব ফেলে।|Art. 186 CdS|শরীরের ওজন, ক্লান্তি ও খালি পেট—সবই প্রভাব বাড়ায়; তাই ‘এক গ্লাসে কিছু হবে না’ ভাবা ঝুঁকিপূর্ণ।
`;
