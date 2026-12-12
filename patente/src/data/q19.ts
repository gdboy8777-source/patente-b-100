// Domande — batch aggiuntivo. Formato: V (1=vero, 0=falso) | italiano | bengali | riferimento italiano | perché in bengalese
// Il numero dopo ## è l'argomento ufficiale (1–25). Gli id delle domande precedenti non cambiano.
export const Q19 = `
## 4
1|Il segnale di direzione obbligatoria a destra impone di svoltare a destra.|‘ডানে বাধ্যতামূলক দিক’ সাইনে ডানে ঘুরতেই হবে।|Art. 122 Reg. CdS|সোজা বা বাঁয়ে যাওয়া নিষেধ; ভুল লেনে পড়লে ঘুরে আবার আসো।
1|Il segnale di velocità minima obbligatoria impone di non scendere sotto una certa velocità.|‘ন্যূনতম গতি’ সাইনে নির্দিষ্ট গতির নিচে নামা যাবে না।|Art. 142 CdS|অটোস্ট্রাডায় প্রায়ই ৬০ কিমি/ঘণ্টা; ধীরে চললে পেছনের গাড়ির জন্য বিপদ।
1|Il segnale di fine limite di velocità minima indica che il limite non vale più.|‘ন্যূনতম গতির শেষ’ সাইনে সেই সীমা আর প্রযোজ্য নয়।|Art. 122 Reg. CdS|শেষ সাইনের পর ধীরে চলা অনুমোদিত; তবু ট্রাফিকের সাথে তাল মিলিয়ে চলো।
1|Il segnale di passaggio obbligatorio a destra impone di passare a destra dell'ostacolo.|‘ডান দিক দিয়ে বাধ্যতামূলক’ সাইনে বাধার ডান পাশ দিয়ে যেতে হবে।|Art. 122 Reg. CdS|বাঁ দিক দিয়ে গেলে সামনে থেকে আসা গাড়ির মুখোমুখি হবে।
1|Il segnale di percorso pedonale obbligatorio impone ai pedoni di usare quel percorso.|‘পথচারীর বাধ্যতামূলক পথ’ সাইনে পথচারীকে সেই পথ ব্যবহার করতে হবে।|Art. 122 Reg. CdS|পথচারীকে রাস্তা থেকে সরিয়ে নিরাপদ পথে রাখতে এই সাইন।
1|Il segnale di rotatoria obbligatoria impone di percorrere la rotatoria.|‘বাধ্যতামূলক রোটারি’ সাইনে রোটারি ঘুরে যেতে হবে।|Art. 122 Reg. CdS|সোজা কাটা যাবে না; রাস্তার গঠনই এমনভাবে তৈরি।
1|I segnali di obbligo sono di forma circolare con fondo blu.|বাধ্যতামূলক সাইন গোলাকার ও নীল পটভূমির।|Art. 122 Reg. CdS|নীল গোল = ‘করতেই হবে’; লাল গোল = ‘করবে না’—রঙ দেখেই ধরো।
0|Un segnale di obbligo può essere ignorato se la strada è libera.|রাস্তা খালি থাকলে বাধ্যতামূলক সাইন উপেক্ষা করা যায়—এটা ভুল।|Art. 122 Reg. CdS|বাধ্যতামূলক মানে আইন; না মানলে জরিমানা, আর সাইনটি সাধারণত নিরাপত্তার জন্যই বসানো।

## 6
1|La striscia continua non può essere oltrepassata né valicata.|একটানা দাগ অতিক্রম বা ভেঙে যাওয়া যায় না।|Art. 40 Reg. CdS|এটি ওভারটেকিং নিষেধের মতো কাজ করে; দাগ ভাঙলে সামনে থেকে গাড়ি এলে মুখোমুখি সংঘর্ষ।
1|La striscia discontinua può essere superata quando è sicuro.|ভাঙা দাগ নিরাপদ হলে অতিক্রম করা যায়।|Art. 40 Reg. CdS|ভাঙা মানে ‘দেখে-শুনে যাও’; তবু সামনে গাড়ি থাকলে অপেক্ষা করো।
1|Le strisce pedonali indicano l'attraversamento pedonale.|জেব্রা দাগ পথচারী পারাপার বোঝায়।|Art. 40 Reg. CdS|দাগের আগে থামো, দাগের ওপরে নয়; পথচারীকে পার হতে দাও।
1|La linea di arresto indica dove fermarsi con il semaforo rosso o lo stop.|থামার দাগ দেখায় লাল বাতি বা স্টপে কোথায় থামতে হবে।|Art. 40 Reg. CdS|দাগের আগে থামলে মোড় ও পথচারীর জায়গা খালি থাকে; দাগ ছাড়ালে জরিমানা।
1|Le frecce direzionali sulla carreggiata indicano la direzione consentita.|রাস্তার তীরগুলো অনুমোদিত দিক দেখায়।|Art. 40 Reg. CdS|তীর অনুযায়ী লেন নাও আগেই; মোড়ের মুখে লেন বদলালে সংঘর্ষ।
1|La zebratura bianca indica un'area che non va impegnata.|সাদা জেব্রা-চিহ্নিত অংশে ঢোকা যাবে না।|Art. 40 Reg. CdS|এটি নিরাপদ অঞ্চল বা বিভাজক; এর ওপরে থামা বা চলা নিষেধ।
1|La striscia di margine delimita il bordo della carreggiata.|কিনারার দাগ ক্যারেজ্জাতার সীমা বোঝায়।|Art. 40 Reg. CdS|এর বাইরে ব্যানকিনা; জরুরি নয় এমন সময় ওপরে চলা নিষেধ।
1|La linea gialla continua sul bordo indica divieto di sosta e fermata.|কিনারার একটানা হলুদ দাগ পার্কিং ও থামা নিষেধ বোঝায়।|Art. 40 Reg. CdS|হলুদ মানে যাত্রী ওঠানো-নামানোও নয়; বাস-স্টপ ও জরুরি পথ খালি রাখতে।
1|Le strisce di delimitazione degli stalli indicano i posti di sosta.|পার্কিং বক্সের দাগ পার্কিংয়ের জায়গা দেখায়।|Art. 40 Reg. CdS|দাগের ভেতরে গাড়ি রাখো, দুটি জায়গা নিয়ে নয়।
0|La linea di mezzeria può essere superata anche con la striscia continua se non arriva nessuno.|কেউ না এলে একটানা মাঝের দাগও অতিক্রম করা যায়—এটা ভুল।|Art. 40 Reg. CdS|একটানা দাগ কখনো নয়; না মানলে বিপরীত লেনে মুখোমুখি সংঘর্ষ ও কঠিন জরিমানা।

## 7
1|La luce gialla fissa del semaforo vieta di impegnare l'incrocio se non si può sgomberarlo.|স্থির হলুদ বাতি জ্বললে, মোড় খালি করতে না পারলে ঢোকা যাবে না।|Art. 41 CdS|হলুদ মানে ‘থামো, যদি নিরাপদে থামা যায়’; মোড়ের ভেতরে আটকে গেলে পুরো ট্রাফিক ব্লক হয়।
1|La luce verde consente di proseguire solo se l'incrocio è libero.|সবুজ বাতি শুধু মোড় খালি থাকলে এগোনোর অনুমতি দেয়।|Art. 41 CdS|সবুজ মানে ‘যাওয়ার অনুমতি’, কিন্তু মোড়ের ভেতরে জায়গা না থাকলে ঢুকলে আটকে যাবে।
1|Il semaforo giallo lampeggiante indica di procedere con prudenza.|হলুদ ঝলকানি বাতি সতর্কভাবে এগোনোর নির্দেশ দেয়।|Art. 41 CdS|এখানে কোনো পক্ষের অগ্রাধিকার নেই; ডান-নিয়ম ও সাইন দেখে ধীরে পার হও।
1|La freccia verde a sinistra consente la svolta a sinistra solo se libera.|বাঁ দিকের সবুজ তীর শুধু খালি থাকলে বাঁয়ে ঘোরার অনুমতি দেয়।|Art. 41 CdS|তীর-বাতি শুধু সেই দিকের জন্য; অন্য দিকে লাল থাকতে পারে।
1|Le lanterne semaforiche per i veicoli sono normalmente a tre luci: rossa, gialla, verde.|গাড়ির জন্য সেমাফোরে সাধারণত তিনটি বাতি: লাল, হলুদ, সবুজ।|Art. 41 CdS|উপর থেকে নিচে লাল-হলুদ-সবুজ; পথচারীর সেমাফোরে দুই বাতি।
0|Con il semaforo rosso si può svoltare a destra se non arriva nessuno.|লাল বাতিতেও কেউ না এলে ডানে ঘোরা যায়—এটা ভুল।|Art. 41 CdS|ইতালিতে লালে ডানে ঘোরা নিষেধ (কেবল বিশেষ সবুজ তীর থাকলে ছাড়); তাই দাঁড়াতেই হবে।
1|Il vigile che alza il braccio verticalmente impone l'arresto a tutti i veicoli.|ট্রাফিক পুলিশ সোজা হাত তুললে সব গাড়িকে থামতে হবে।|Art. 43 CdS|পুলিশের সংকেত সেমাফোর ও সাইনের চেয়ে ওপরে; হাত তোলা = সবার জন্য থামা।
1|Il vigile con le braccia aperte orizzontalmente ferma chi arriva frontalmente e alle spalle.|পুলিশ দুই হাত আড়াআড়ি ছড়ালে সামনে ও পেছন থেকে আসা গাড়ি থামে।|Art. 43 CdS|হাতের দিকের গাড়িগুলো এগোতে পারে; হাত যে দিকে দেখাচ্ছে সেদিক থেকে আসা গাড়ি থামে।
1|Il semaforo rosso lampeggiante ai passaggi a livello impone l'arresto.|রেল-ক্রসিংয়ে লাল ঝলকানি বাতি থামার নির্দেশ দেয়।|Art. 41 CdS|ট্রেন আসছে; ব্যারিয়ার নামার আগেই থামো, ক্রসিংয়ে কখনো দাঁড়াবে না।
1|La luce verde del semaforo pedonale consente ai pedoni di attraversare.|পথচারীর সেমাফোরে সবুজ মানে পার হওয়ার অনুমতি।|Art. 41 CdS|সবুজ পথচারীর জন্য জ্বললে গাড়ি থামবে; ভুল সময়ে এগোলে পথচারীকে ধাক্কা।
1|Il semaforo per i veicoli lenti o di corsia ha lanterne con frecce.|লেন-সেমাফোরে তীরযুক্ত বাতি থাকে।|Art. 41 CdS|প্রতিটি লেনের ওপরে আলাদা বাতি; লাল ক্রস মানে লেন বন্ধ, সবুজ তীর মানে খোলা।
0|I segnali del vigile possono essere ignorati se il semaforo è verde.|সেমাফোর সবুজ থাকলে পুলিশের সংকেত উপেক্ষা করা যায়—এটা ভুল।|Art. 43 CdS|পুলিশের নির্দেশই সর্বোচ্চ; সবুজ সেমাফোর থাকলেও পুলিশ থামতে বললে থামতেই হবে।

## 9
1|Il segnale di lavori indica un cantiere stradale e impone di moderare la velocità.|‘কাজ চলছে’ সাইন রাস্তার নির্মাণকাজ বোঝায় ও গতি কমানোর নির্দেশ দেয়।|Art. 30 Reg. CdS|কর্মী ও মেশিন রাস্তায় থাকে; ধীর গতি ও বেশি দূরত্ব রাখা জরুরি।
1|I coni e i delineatori flessibili delimitano il cantiere.|কোন ও নমনীয় ডেলিনিয়েটর ক্যান্টিয়ার সীমা চিহ্নিত করে।|Art. 30 Reg. CdS|এগুলো পার হয়ে ভেতরে ঢোকা নিষেধ; কর্মীদের নিরাপত্তা এর ওপর নির্ভর করে।
1|Il segnale di strettoia indica che la carreggiata si restringe.|‘সড়ক সরু’ সাইন ক্যারেজ্জাতা সরু হওয়া বোঝায়।|Art. 30 Reg. CdS|দুই গাড়ি একসাথে যাবে না; যার পাশে বাধা, সে পথ ছাড়বে।
1|Il segnale di dosso impone di rallentare.|উঁচু-নিচু ঢেউখেলানো রাস্তার সাইনে গতি কমাতে হবে।|Art. 30 Reg. CdS|দ্রুত গেলে চাকা রাস্তা থেকে উঠে নিয়ন্ত্রণ হারাতে পারে; হেডলাইটও উঁচুতে আলো ফেলে।
1|Il segnale di cunetta indica un avvallamento della strada.|‘নিচু ঢাল’ সাইন রাস্তার খাঁজকাটা নিচু অংশ বোঝায়।|Art. 30 Reg. CdS|এখানে ধীরে গেলে সাসপেনশন ও নিচের অংশ রক্ষা পায়।
1|Il segnale di curva pericolosa a destra indica una curva stretta a destra.|‘ডানে বিপজ্জনক বাঁক’ সাইন ডান দিকের তীক্ষ্ণ বাঁক বোঝায়।|Art. 30 Reg. CdS|বাঁকের আগেই গতি কমাও; বাঁকের ভেতরে ব্রেক করলে গাড়ি স্কিড করে।
1|Il segnale di strada sdrucciolevole avverte di possibile scarsa aderenza.|‘পিচ্ছিল রাস্তা’ সাইন টায়ারের পাকড় কমার সতর্কতা দেয়।|Art. 30 Reg. CdS|বৃষ্টি, তেল বা বালিতে পাকড় কমে; গতি কমাও, ব্রেক ও স্টিয়ারিং মসৃণ করো।
1|Il segnale di doppio senso di circolazione avverte che la strada è a doppio senso.|‘দুইমুখী রাস্তা’ সাইন সামনে থেকে গাড়ি আসার সতর্কতা দেয়।|Art. 30 Reg. CdS|আগে একমুখী ছিল এমন রাস্তায় এই সাইন বসে; বাঁ দিকে সতর্ক থাকো।
1|Il segnale di caduta massi indica pericolo di pietre sulla carreggiata.|‘পাথর পড়ার ঝুঁকি’ সাইন রাস্তায় পাথর আসার বিপদ বোঝায়।|Art. 30 Reg. CdS|পাহাড়ি রাস্তায় বৃষ্টির পর ঝুঁকি বেশি; গতি কমাও, পাহাড়ের দিক দেখো।
1|Il segnale di attraversamento animali indica possibile presenza di animali.|‘পশু পারাপার’ সাইন রাস্তায় পশু আসার সম্ভাবনা বোঝায়।|Art. 30 Reg. CdS|ভোর-সন্ধ্যায় পশু বেশি; ধীরে যাও, হর্ন নয়—হর্নে পশু লাফিয়ে রাস্তায় আসে।
1|Il segnale di ponte mobile o di apertura indica che la carreggiata può interrompersi.|‘খোলা সেতু’ সাইন রাস্তা সাময়িক বন্ধ হওয়ার সম্ভাবনা বোঝায়।|Art. 30 Reg. CdS|জাহাজ পার হওয়ার সময় সেতু ওঠে; বাতি ও ব্যারিয়ার মানো।
0|Nei cantieri si può ignorare la segnaletica temporanea se la strada sembra libera.|ক্যান্টিয়ারে রাস্তা খালি মনে হলেও সাময়িক সাইন উপেক্ষা করা যায়—এটা ভুল।|Art. 30 Reg. CdS|সাময়িক সাইনই সেখানে আইন; উপেক্ষা করলে জরিমানা ও কর্মীর জীবন ঝুঁকিতে।

## 14
1|In un incrocio senza segnali si dà la precedenza a chi proviene da destra.|সাইনহীন মোড়ে ডান দিক থেকে আসা গাড়িকে অগ্রাধিকার দিতে হয়।|Art. 145 CdS|ডান-নিয়মই ডিফল্ট; দুই দিকেই সমান গাড়ি থাকলে ডানের জন আগে যায়।
1|Il segnale di dare precedenza impone di cedere il passo ai veicoli sulla strada principale.|‘অগ্রাধিকার দাও’ সাইনে মূল রাস্তার গাড়িকে পথ ছাড়তে হয়।|Art. 145 CdS|রাস্তার দাগ ও সাইন দেখে বুঝো কোনটি মূল পথ; সেখানে না থামালে সংঘর্ষ।
1|Con lo stop bisogna arrestarsi anche se non arriva nessuno.|স্টপে কেউ না এলেও সম্পূর্ণ থামতে হবে।|Art. 145 CdS|স্টপ সম্পূর্ণ থামার বাধ্যবাধকতা; শুধু গতি কমানো যথেষ্ট নয়।
1|Nelle rotatorie con segnale di dare precedenza ha la precedenza chi è già nella rotatoria.|যে রোটারিতে ‘অগ্রাধিকার দাও’ সাইন আছে, সেখানে ভেতরে থাকা গাড়ির অগ্রাধিকার।|Art. 145 CdS|ইতালিতে এখন প্রায় সব রোটারিতেই এই সাইন; ঢোকার আগে বাঁ দিক দেখো।
1|Il segnale di stop deve essere rispettato anche se il semaforo è spento.|সেমাফোর নষ্ট থাকলেও স্টপ সাইন মানতে হবে।|Art. 146 CdS|সাইন সবসময় কার্যকর; বাতি না জ্বললেও থামার বাধ্যবাধকতা থাকে।
1|In un incrocio con semaforo verde si deve comunque dare la precedenza a chi è ancora nell'incrocio.|সবুজ থাকলেও মোড়ের ভেতরে থাকা গাড়িকে পথ দিতে হবে।|Art. 141 CdS|মোড় খালি না হলে ঢুকলে আটকে যাবে ও পাশের ট্রাফিক ব্লক হবে।
1|Il conducente che svolta a sinistra deve dare la precedenza ai veicoli che provengono di fronte.|বাঁয়ে ঘোরার সময় সামনে থেকে আসা গাড়িকে পথ দিতে হবে।|Art. 145 CdS|তোমার পথ তাদের পথ কাটে; তাই আগে তাদের যেতে দাও।
1|In caso di strettoia con il segnale di dare precedenza, cede il passo chi ha il segnale.|‘অগ্রাধিকার দাও’ সাইন যে পাশে, সেই পাশের গাড়ি পথ ছাড়ে।|Art. 145 CdS|সাইন না থাকলে বড়/ভারী গাড়ি বা যে পাশে বাধা, সে ছাড়ে।
1|Ai veicoli di polizia in servizio di emergenza con sirena va data la precedenza.|সাইরেনসহ জরুরি পুলিশ গাড়িকে অগ্রাধিকার দিতে হবে।|Art. 177 CdS|সাইরেন ও ফ্ল্যাশার মানে জরুরি মিশন; পথ ছাড়ো, পেছনে লেগে যেও না।
0|La precedenza spetta sempre al veicolo più veloce.|অগ্রাধিকার সবসময় দ্রুততর গাড়ির—এটা ভুল।|Art. 145 CdS|গতি নয়, সাইন ও ডান-নিয়ম অগ্রাধিকার ঠিক করে; গতির ভিত্তিতে ভাবলে দুর্ঘটনা অনিবার্য।
`;
