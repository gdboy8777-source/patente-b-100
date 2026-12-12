// Domande — batch aggiuntivo. Formato: V (1=vero, 0=falso) | italiano | bengali | riferimento italiano | perché in bengalese
// Il numero dopo ## è l'argomento ufficiale (1–25). Gli id delle domande precedenti non cambiano.
export const Q25 = `
## 8
1|I cartelli con fondo verde indicano le autostrade, quelli con fondo blu le strade extraurbane e urbane.|সবুজ পটের সাইন অটোস্ট্রাডা, নীল পটের সাইন শহরের ভেতর-বাইরের সাধারণ রাস্তা বোঝায়।|Art. 131 Reg. CdS|রঙ দেখেই রাস্তার শ্রেণি বোঝা যায়; ভুল করলে গতিসীমা ও নিয়মও ভুল ধরা হয়।
0|Il segnale di «parcheggio» con la P bianca su fondo blu obbliga a parcheggiare in quel punto.|নীল পটে সাদা ‘P’ সাইন ওই জায়গায় পার্ক করা বাধ্যতামূলক করে—এটা ভুল।|Art. 131 Reg. CdS|সাইন পার্কিংয়ের সুবিধা জানায়, বাধ্যবাধকতা নয়; পার্ক করা না করাটা তোমার ইচ্ছা।
1|Il segnale di inizio centro abitato segna il punto da cui valgono le regole del centro abitato, come il limite di 50 km/h.|‘শহর শুরু’ সাইন সেই বিন্দু দেখায় যেখান থেকে শহরের নিয়ম (৫০ কিমি/ঘণ্টা) খাটে।|Art. 3 CdS · art. 142 CdS|সীমানা সাইনই আইনি শহর ঠিক করে; সাইনের আগে-পরে নিয়ম বদলায়।
0|Il segnale di fine centro abitato obbliga ad accelerare immediatamente.|‘শহর শেষ’ সাইনে সঙ্গে সঙ্গে গতি বাড়াতে হয়—এটা ভুল।|Art. 142 CdS|শহর শেষ মানে কেবল সীমা বদল; গতি রাস্তা ও আবহাওয়া দেখে ঠিক করতে হয়।
1|Il segnale di «itinerario» con la lettera A e il numero indica il numero dell'autostrada.|‘পথনির্দেশ’ সাইনে A ও নম্বর থাকলে সেটি অটোস্ট্রাডার নম্বর বোঝায়।|Art. 131 Reg. CdS|রাস্তার নম্বর জানা থাকলে চলার পথ আগেই ঠিক করা যায়; ভুল নম্বরে ঢুকলে ফিরতে সময় নষ্ট।
0|I segnali turistici hanno fondo blu e indicano obblighi di transito.|পর্যটন সাইনের পট নীল এবং সেগুলো চলাচলের বাধ্যবাধকতা বোঝায়—এটা ভুল।|Art. 131 Reg. CdS|পর্যটন সাইন সাধারণত বাদামি পটের তথ্য-সাইন; বাধ্যবাধকতা নয়।
1|Il segnale di «ospedale» segnala la vicinanza di un presidio sanitario e invita a evitare rumori.|‘হাসপাতাল’ সাইন কাছে স্বাস্থ্যকেন্দ্র থাকার কথা জানায় ও হর্ন এড়াতে বলে।|Art. 131 Reg. CdS · art. 156 CdS|হাসপাতালের কাছে হর্ন বা জোরে গান রোগীদের জন্য ক্ষতিকর; তাই শব্দ এড়াতে হয়।
0|Il segnale con fondo marrone indica una strada riservata ai mezzi pubblici.|বাদামি পটের সাইন পাবলিক যানের জন্য সংরক্ষিত রাস্তা বোঝায়—এটা ভুল।|Art. 131 Reg. CdS|বাদামি = পর্যটন/সাংস্কৃতিক তথ্য; সংরক্ষিত লেন আলাদা সাইনে বোঝানো হয়।
1|Il segnale di «area di servizio» indica che più avanti c'è un punto con carburante e servizi.|‘সেবা এলাকা’ সাইন বলে সামনে জ্বালানি ও অন্যান্য সেবার জায়গা আছে।|Art. 131 Reg. CdS|অটোস্ট্রাডায় জ্বালানি ফুরালে এই সাইনই ভরসা; দূরত্বটা প্যানেলে লেখা থাকে।
0|I segnali di indicazione sono obblighi: chi non li rispetta prende una multa.|তথ্য-সাইন বাধ্যবাধকতা; না মানলে জরিমানা—এটা ভুল।|Art. 131 Reg. CdS|তথ্য-সাইন পথ দেখায়, আদেশ দেয় না; আদেশ আসে নিষেধ/বাধ্যতামূলক সাইন থেকে।

## 13
1|Devo tenere la destra il più possibile e usare la corsia di sinistra solo per sorpassare o per svoltare.|যতটা সম্ভব ডানে থাকতে হয়; বাঁ লেন কেবল ওভারটেক বা বাঁয়ে ঘোরার জন্য।|Art. 143 CdS|লেনের নিয়ম না মানলে দ্রুত গাড়ি আটকে যায় ও ওভারটেক জোর করে হয়।
0|Posso circolare al centro della carreggiata se la strada è libera e vado piano.|রাস্তা খালি থাকলে ও ধীরে চললে ক্যারেজ্জাতার মাঝখানে চলা যায়—এটা ভুল।|Art. 143 CdS|ধীর গাড়িও ডানে থাকে; মাঝখানে চললে পেছনের গাড়ি ডান দিয়ে টপকাতে বাধ্য হয়—সেটাই বিপজ্জনক।
1|Prima di cambiare corsia devo segnalare la manovra con l'indicatore e controllare gli specchietti e l'angolo cieco.|লেন বদলানোর আগে ইন্ডিকেটর দিয়ে সংকেত, আয়না ও অন্ধ কোণ দেখা বাধ্যতামূলক।|Art. 154 CdS|অন্ধ কোণে থাকা গাড়ি আয়নায় দেখা যায় না; মাথা ঘুরিয়ে দেখা ছাড়া উপায় নেই।
0|L'indicatore di direzione va usato solo di notte.|ইন্ডিকেটর কেবল রাতে ব্যবহার করতে হয়—এটা ভুল।|Art. 154 CdS|দিনেও সংকেত দরকার; অন্যরা মনে পড়তে পারে না তুমি ঘুরবে কি না।
1|In caso di ingorgo devo lasciare libero l'incrocio e non impegnarlo se non posso sgomberarlo.|জ্যামে মোড় খালি রাখতে হয়; বেরোনোর জায়গা না থাকলে ঢোকা যাবে না।|Art. 141 CdS|মোড় আটকালে চার দিকের ট্রাফিক জমে; অ্যাম্বুলেন্সও আটকে যায়।
0|Posso usare il clacson in centro abitato per salutare un amico.|শহরের ভেতরে বন্ধুকে অভিবাদন জানাতে হর্ন দেওয়া যায়—এটা ভুল।|Art. 156 CdS|শহরে হর্ন কেবল আসন্ন বিপদের সতর্কবার্তা; অকারণে বাজালে জরিমানা।
1|Di notte devo usare gli anabbaglianti e abbassare le luci quando incrocio un altro veicolo.|রাতে লো-বিম ব্যবহার করতে হয় এবং অন্য গাড়ি এলে আলো নামাতে হয়।|Art. 153 CdS|হাই বিম চোখে পড়লে সামনের চালক কয়েক সেকেন্ড দেখতে পান না; এটাই রাতের বড় দুর্ঘটনার কারণ।
0|Quando piove forte posso tenere accesi solo i fendinebbia posteriori, senza anabbaglianti.|ভীষণ বৃষ্টিতে শুধু পেছনের ফগ লাইট জ্বালিয়ে লো-বিম ছাড়া চলা যায়—এটা ভুল।|Art. 153 CdS|পেছনের ফগ লাইট খুব উজ্জ্বল; লো-বিম ছাড়া চললে নিজের রাস্তা দেখা যায় না ও পেছনের গাড়ি ঝলসে যায়।
`;
