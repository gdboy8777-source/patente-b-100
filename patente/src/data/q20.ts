// Domande — batch aggiuntivo. Formato: V (1=vero, 0=falso) | italiano | bengali | riferimento italiano | perché in bengalese
// Il numero dopo ## è l'argomento ufficiale (1–25). Gli id delle domande precedenti non cambiano.
export const Q20 = `
## 2
1|Il segnale di pericolo è di forma triangolare con bordo rosso.|বিপদ সংকেত ত্রিভুজাকার ও লাল বর্ডারের।|Art. 39 CdS|ইউরোপে ত্রিভুজ মানে ‘সামনে বিপদ’; দেখলেই গতি কমানো ও মনোযোগ বাড়ানো দরকার।
1|I segnali di pericolo sono posti normalmente 150 metri prima del pericolo fuori dai centri abitati.|শহরের বাইরে বিপদ সংকেত সাধারণত বিপদের ১৫০ মিটার আগে বসে।|Art. 79 Reg. CdS|১৫০ মিটার দূরত্বে সতর্ক হলে গতি কমিয়ে থামার সময় পাওয়া যায়।
1|Il segnale di curva a sinistra avverte di una curva pericolosa a sinistra.|‘বাঁয়ে বাঁক’ সাইন বাঁ দিকের বিপজ্জনক বাঁকের সতর্কতা।|Art. 30 Reg. CdS|বাঁকের ভেতরে দেখা কম; তাই আগেই গতি কমাও ও নিজের লেনে থামো।
1|Il segnale di doppia curva avverte di due curve consecutive.|‘দুই বাঁক’ সাইন পরপর দুই বাঁকের সতর্কতা দেয়।|Art. 30 Reg. CdS|প্রথম বাঁক শেষ হতে না হতেই দ্বিতীয়; তাই পুরো পথে ধীর গতি রাখো।
1|Il segnale di discesa pericolosa indica una strada in forte pendenza.|‘খাড়া ঢাল’ সাইন রাস্তার তীব্র ঢাল বোঝায়।|Art. 30 Reg. CdS|নিচে নামার সময় ব্রেক গরম হয়ে কাজ হারাতে পারে; কম গিয়ারে নামো।
1|Il segnale di salita ripida indica una forte pendenza in salita.|‘খাড়া চড়াই’ সাইন তীব্র ওপরে ওঠা বোঝায়।|Art. 30 Reg. CdS|ভারী গাড়ি ধীরে উঠবে; পেছনে লেগে না থেকে ধৈর্য ধরো।
1|Il segnale di strada deformata avverte di irregolarità del fondo stradale.|‘অসম রাস্তা’ সাইন রাস্তার খারাপ অবস্থার সতর্কতা।|Art. 30 Reg. CdS|গর্তে চাকা গেলে টায়ার ও সাসপেনশন নষ্ট; গতি কমাও।
1|Il segnale di coda o di traffico intenso avverte di possibili rallentamenti.|‘যানজট’ সাইন ধীরগতির সম্ভাবনা বোঝায়।|Art. 30 Reg. CdS|সাধারণত অটোস্ট্রাডায়; ধীরে চলো ও ব্রেক-লাইট আগেভাগে জ্বালাও।
1|Il segnale di zona soggetta a vento laterale avverte di raffiche.|‘পাশের বাতাস’ সাইন হঠাৎ দমকা হাওয়ার সতর্কতা।|Art. 30 Reg. CdS|সেতু ও খোলা জায়গায় গাড়ি ঠেলে দেয়; হুইল শক্ত করে ধরো ও গতি কমাও।
1|Il segnale di galleria avverte di un tratto in galleria.|‘টানেল’ সাইন সুড়ঙ্গ শুরু হওয়ার সতর্কতা দেয়।|Art. 30 Reg. CdS|টানেলের ভেতরে আলো জ্বালাও ও সূর্যকাঁচ পরে খুলে ফেলো; ভেতরে হঠাৎ অন্ধকার চোখ ধাঁধায়।
1|Il segnale di attraversamento ciclabile avverte della presenza di ciclisti.|‘সাইকেল পারাপার’ সাইন সাইকেল আরোহীর উপস্থিতির সতর্কতা দেয়।|Art. 30 Reg. CdS|সাইকেলের পাশ দিয়ে যাওয়ার সময় অন্তত ১.৫ মিটার ফাঁক রাখো।
1|Il segnale di sbocco su un molo o su un argine avverte del pericolo di caduta in acqua.|‘পানি/কিনারায় শেষ’ সাইন পানিতে পড়ার বিপদের সতর্কতা।|Art. 30 Reg. CdS|সাধারণত বন্দর বা খালের ধারে; খুব ধীরে ও ব্রেক প্রস্তুত রেখে যাও।
0|I segnali di pericolo obbligano sempre a fermarsi.|বিপদ সংকেত সবসময় থামার বাধ্যবাধকতা দেয়—এটা ভুল।|Art. 39 CdS|এগুলো সতর্ক করে ও গতি কমাতে বলে; থামার বাধ্যবাধকতা শুধু স্টপ/লাল বাতি/পুলিশের সংকেতে।
1|Il segnale di pericolo generico indica un pericolo diverso da quelli rappresentati.|‘সাধারণ বিপদ’ সাইন অন্য কোনো নির্দিষ্ট সংকেতে না-পড়া বিপদের কথা বলে।|Art. 30 Reg. CdS|নিচের প্যানেলে সাধারণত কারণ লেখা থাকে; ধীরে গিয়ে কারণ পড়ো।

## 8
1|I segnali di indicazione hanno fondo blu o verde e danno informazioni utili.|নির্দেশক সাইনের পটভূমি নীল বা সবুজ ও তথ্য দেয়।|Art. 39 CdS|নীল সাধারণ রাস্তার তথ্য, সবুজ অটোস্ট্রাডার দিক; দিক হারালে এগুলোই পথ দেখায়।
1|Il segnale di preavviso di intersezione indica le direzioni possibili all'incrocio.|‘মোড়ের আগাম সংকেত’ সাইনে মোড়ে কোন দিকে যাওয়া যায় তা দেখায়।|Art. 131 Reg. CdS|আগেভাগে সঠিক লেনে যাওয়ার সুযোগ দেয়; শেষ মুহূর্তে লেন বদলানো বিপজ্জনক।
1|Il segnale di area di servizio indica la presenza di un'area con servizi.|‘সার্ভিস এরিয়া’ সাইন জ্বালানি, খাবার ইত্যাদি সুবিধার জায়গা দেখায়।|Art. 131 Reg. CdS|অটোস্ট্রাডায় দীর্ঘ যাত্রায় বিরতি নিতে সাহায্য করে; ক্লান্তি কমে।
1|Il segnale di parcheggio indica un'area destinata alla sosta.|‘পার্কিং’ সাইন গাড়ি রাখার নির্ধারিত জায়গা দেখায়।|Art. 131 Reg. CdS|এখানে নিশ্চিন্তে রাখা যায়; রাস্তার কিনারায় রাখলে জরিমানা ও ঝুঁকি।
1|Il segnale di pronto soccorso indica la vicinanza di un ospedale.|‘হাসপাতাল’ সাইন কাছাকাছি চিকিৎসাকেন্দ্র বোঝায়।|Art. 131 Reg. CdS|জরুরি অবস্থায় দিক জানা থাকলে সময় বাঁচে; তাই সাইনগুলো মনে রাখো।
1|Il segnale di senso unico parallelo indica una strada a senso unico che affianca la nostra.|‘সমান্তরাল একমুখী’ সাইন পাশের রাস্তা একমুখী হওয়া বোঝায়।|Art. 131 Reg. CdS|পাশের রাস্তা থেকে গাড়ি আসতে পারে; মোড়ে সতর্ক থাকো।
1|Il segnale di inizio centro abitato indica l'inizio del centro abitato.|‘শহর শুরু’ সাইন কেন্দ্রীভিত্তিক এলাকা শুরু হওয়া বোঝায়।|Art. 39 CdS|এর পর থেকে ৫০ কিমি/ঘণ্টা ডিফল্ট সীমা, হর্ন নিয়ন্ত্রণ ও পার্কিং নিয়ম প্রযোজ্য।
1|Il segnale di fine centro abitato indica la fine del centro abitato.|‘শহর শেষ’ সাইন কেন্দ্রীভিত্তিক এলাকা শেষ হওয়া বোঝায়।|Art. 39 CdS|এর পর ৯০ কিমি/ঘণ্টা সীমা ফেরে; তবু রাস্তার ধরন দেখে চালাও।
1|Il segnale di località indica la distanza da una località.|‘লোকালিটি’ সাইন একটি জায়গার দূরত্ব দেখায়।|Art. 131 Reg. CdS|দূরত্ব দেখে বিশ্রাম ও জ্বালানির পরিকল্পনা করো।
1|Il segnale di itinerario indica il percorso per raggiungere una destinazione.|‘ইটিনারারিও’ সাইন গন্তব্যে পৌঁছানোর পথ দেখায়।|Art. 131 Reg. CdS|একাধিক রাস্তার নাম ও নম্বর থাকে; মোড়ের আগে দেখে নাও।
1|Il segnale di area di parcheggio di scambio indica un parcheggio collegato ai mezzi pubblici.|‘পার্ক অ্যান্ড রাইড’ সাইন গাড়ি রেখে পাবলিক যানে যাওয়ার সুবিধা বোঝায়।|Art. 131 Reg. CdS|শহরের ভেতরে জ্যাম ও পার্কিং ঝামেলা এড়ানো যায়।
0|I segnali di indicazione sono obbligatori solo di notte.|নির্দেশক সাইন শুধু রাতে কার্যকর—এটা ভুল।|Art. 39 CdS|দিন-রাত ২৪ ঘণ্টাই তথ্য দেয়; রাতে রিফ্লেক্টিভ হওয়ায় আরও সহজে দেখা যায়।
`;
