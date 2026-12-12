// Domande — batch aggiuntivo. Formato: V (1=vero, 0=falso) | italiano | bengali | riferimento italiano | perché in bengalese
// Il numero dopo ## è l'argomento ufficiale (1–25). Gli id delle domande precedenti non cambiano.
export const Q18 = `
## 1
1|La carreggiata è la parte della strada destinata alla circolazione dei veicoli.|ক্যারেজ্জাতা হলো রাস্তার যে অংশ দিয়ে গাড়ি চলে।|Art. 3 CdS|ফুটপাত, পার্কিং ও বাইকের লেন বাদ দিয়ে মূল চলার পথ; এখানেই গাড়ি চালানোর নিয়ম মানতে হয়।
1|La banchina è la parte della strada compresa tra il margine della carreggiata e il ciglio della strada.|ব্যানকিনা হলো ক্যারেজ্জাতার কিনারা আর রাস্তার শেষ প্রান্তের মাঝের অংশ।|Art. 3 CdS|সাধারণত মাটি বা কাঁকর; জরুরি থামার জন্য, চলার জন্য নয়।
1|Il marciapiede è destinato ai pedoni.|ফুটপাত পথচারীদের জন্য।|Art. 3 CdS|গাড়ি এখানে চালানো/দাঁড় করানো নিষেধ; ফুটপাতে গাড়ি তুললে জরিমানা হয়।
1|La corsia è una parte della carreggiata sufficiente per una fila di veicoli.|করসিয়া হলো ক্যারেজ্জাতার এমন অংশ যেখানে এক সারি গাড়ি চলে।|Art. 3 CdS|এক লেনে একটার পেছনে একটা; দুই লেন মানে পাশাপাশি দুই সারি গাড়ি।
1|Lo spartitraffico separa le carreggiate di una strada a più carreggiate.|স্পার্টিট্রাফিকো একাধিক ক্যারেজ্জাতাকে আলাদা করে।|Art. 3 CdS|মাঝের অংশটি সবসময় অতিক্রম করা যায় না; কেবল নির্দিষ্ট জায়গায় ঘুরতে হয়।
0|L'incrocio è un tratto di strada dove si ha sempre la precedenza.|মোড়ে সবসময় নিজেরই অগ্রাধিকার থাকে—এটা ভুল।|Art. 3 CdS|অগ্রাধিকার নির্ভর করে সাইন, সিগন্যাল ও ডানে-থাকা নিয়মের ওপর; অন্ধভাবে এগোলে দুর্ঘটনা।
1|La velocità è il rapporto tra spazio percorso e tempo impiegato.|গতি মানে অতিক্রান্ত দূরত্ব ও সময়ের অনুপাত।|Art. 3 CdS|কিমি/ঘণ্টায় হিসাব হয়; দ্বিগুণ গতিতে থামার দূরত্ব প্রায় চারগুণ বাড়ে।
1|Il centro abitato è indicato dal segnale di inizio e fine località.|শহর/গ্রামের শুরু-শেষ সাইন দিয়ে কেন্দ্রীভিত্তিক এলাকা বোঝা যায়।|Art. 3 CdS|এই সাইন পার হলে গতিসীমা, হর্ন ও পার্কিং নিয়ম বদলে যায়।
1|Il passaggio pedonale è la parte della carreggiata destinata all'attraversamento dei pedoni.|প্যাসাজ্জো পেডোনালে পথচারীরা রাস্তা পার হয়।|Art. 3 CdS|জেব্রা দাগে পথচারী থাকলে থামতে হয়; পাশ দিয়ে নয়, পেছনে থামো।
1|La precedenza si ha quando si ha il diritto di passare per primi.|অগ্রাধিকার মানে আগে যাওয়ার অধিকার।|Art. 3 CdS|অধিকার থাকলেও সতর্কতা জরুরি; বাস্তবে সবাই নিয়ম মানে না।
0|La sosta è la fermata breve per far salire o scendere passeggeri.|সোস্টা মানে যাত্রী ওঠানামার জন্য সংক্ষিপ্ত থামা—এটা ভুল।|Art. 157 CdS|ওঠানামা হলো ‘fermata’; গাড়ি রেখে চলে যাওয়া ‘sosta’; ইঞ্জিন বন্ধ করে দীর্ঘক্ষণ ‘arresto’।
1|Il cordolo è il bordo rialzato che delimita il marciapiede.|কর্ডোলো হলো ফুটপাতের কিনারার উঁচু অংশ।|Art. 3 CdS|এটিতে চাকা ঠোকা দিলে টায়ার ও হুইল অ্যালাইনমেন্ট নষ্ট হয়।

## 3
0|Il divieto di transito, a differenza del senso vietato, consente la circolazione in un solo senso.|‘প্রবেশ নিষেধ’ আর ‘একমুখী নিষেধ’ এক নয়—প্রবেশ নিষেধ এক দিকের চলাচল অনুমতি দেয়—এটা ভুল।|Art. 116 Reg. CdS|দুই সাইনের পার্থক্যটাই এখানে যাচাই হয়: divieto di transito দুই দিক থেকেই সব গাড়ির প্রবেশ বন্ধ করে, আর senso vietato শুধু এক দিক থেকে ঢোকা বন্ধ করে; উল্টো দিকের গাড়ি চলে।
1|Il divieto di sorpasso vieta di superare i veicoli a motore.|ওভারটেকিং নিষেধ সাইনে মোটরযানকে টপকানো নিষেধ।|Art. 148 CdS|এই সাইন থাকলে দুই-চাকার গাড়িকেও সতর্কভাবে টপকাও; সাধারণত দাগও মিলিয়ে থাকে।
0|Il divieto di sosta vieta anche la fermata.|পার্কিং নিষেধ সাইনে থামাও নিষেধ—এটা ভুল।|Art. 158 CdS|পার্কিং নিষেধে যাত্রী ওঠানো-নামানো ও লোড দেওয়া যায়; দুই লাল ক্রস থাকলে থামাও নিষেধ।
1|Il segnale di divieto di transito ai pedoni vieta il passaggio ai pedoni.|পথচারী নিষেধ সাইন পথচারীদের চলাচল বন্ধ করে।|Art. 116 Reg. CdS|গাড়ি চলে, পথচারী নয়; ভুল করে পথচারী ঢুকে পড়লে দুর্ঘটনা ঘটে।
1|Il segnale di divieto di sorpasso termina nel punto indicato dal segnale di fine divieto.|ওভারটেকিং নিষেধের শেষ সাইন যেখানে, সেখানেই নিষেধ শেষ।|Art. 120 Reg. CdS|শেষ সাইনের আগে টপকানো এখনো নিষেধ; শেষ না হওয়া পর্যন্ত অপেক্ষা করো।
1|Il divieto di transito ai veicoli a motore esclude le biciclette.|মোটরযান নিষেধ সাইনে সাইকেল বাদ পড়ে।|Art. 116 Reg. CdS|বাইক প্যাডেল-চালিত, তাই সাধারণত অনুমোদিত; তবু সাইন নিজে পড়ে নিশ্চিত হও।
1|Il segnale di divieto di sosta vale di giorno e di notte.|পার্কিং নিষেধ সাইন দিন-রাত দুই সময়ই প্রযোজ্য।|Art. 158 CdS|সময়সীমা থাকলে নিচে প্যানেল থাকে; সময় না থাকলে সব সময় নিষেধ।
0|Il divieto di accesso ai veicoli oltre una certa massa è solo un consiglio.|নির্দিষ্ট ওজনের বেশি গাড়ির প্রবেশ নিষেধ শুধু পরামর্শ—এটা ভুল।|Art. 62 CdS|এটি বাধ্যতামূলক; সেতু বা পুরনো রাস্তা ভেঙে পড়তে পারে, জরিমানাও হয়।
1|Il segnale di divieto di transito ai veicoli oltre 3,5 t non riguarda le autovetture.|৩.৫ টনের বেশি গাড়ি নিষেধ সাইন সাধারণ কারকে প্রভাবিত করে না।|Art. 116 Reg. CdS|সাধারণ কার প্রায় ১.৫ টন; ট্রাক ও বড় ভ্যানই নিষিদ্ধ।
1|Il divieto di svolta a sinistra impedisce anche l'inversione di marcia.|বাঁয়ে মোড় নিষেধ সাইনে U-টার্নও নিষেধ।|Art. 116 Reg. CdS|U-টার্নও বাঁয়ে ঘোরা; তাই একই নিষেধের ভেতরে পড়ে।
1|Il segnale di senso vietato vieta l'accesso in un senso unico contrario.|‘একমুখী নিষেধ’ সাইন উল্টো দিক থেকে প্রবেশ বন্ধ করে।|Art. 116 Reg. CdS|এই সাইনে ঢুকলে সামনাসামনি গাড়ি আসবে; তাই কখনোই নয়।
1|Il divieto di transito vale per tutti i veicoli salvo eccezioni indicate sotto il segnale.|প্রবেশ নিষেধে তলার ব্যতিক্রম ছাড়া সব গাড়ির জন্য প্রযোজ্য।|Art. 116 Reg. CdS|কখনো ‘eccetto residenti’ থাকে; সাইন পুরোটা পড়ো, তাড়াহুড়ো নয়।
`;
