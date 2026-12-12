// Domande aggiunte in un secondo momento — stesso formato: V (1=vero, 0=falso) | italiano | bengali | riferimento italiano | perché in bengalese
// Stanno in un file separato per NON cambiare gli id delle 423 domande già esistenti
// (gli id sono assegnati in ordine di lettura: q0001…q0423 restano identici).
export const Q6 = `## 8
1|Il segnale di parcheggio ha fondo blu con la lettera P bianca.|পার্কিং সাইনে নীল পটে সাদা P থাকে।|DPR 495/1992 · segnali di indicazione|নীল পটে সাদা ‘P’ মানে পার্কিং। সাইনটি কোথায় পার্ক করা যাবে তা দেখায়; কারও প্রবেশপথ বা ক্রসিংয়ের সামনে পার্ক করলে জরিমানা হতে পারে।
1|Il segnale di ospedale indica che nelle vicinanze c'è un pronto soccorso.|হাসপাতালের সাইন মানে কাছে জরুরি চিকিৎসা আছে।|DPR 495/1992 · segnali di indicazione|হাসপাতাল / প্রাথমিক চিকিৎসার সাইন আগেই জানায় কাছে জরুরি চিকিৎসা আছে। দুর্ঘটনায় আহত হলে এই সাইন ধরে এগোলেই সাহায্য পাবে—সময় বাঁচে।
0|I segnali di indicazione sono obblighi: se non li rispetti prendi una multa.|তথ্য সাইন মানার বাধ্যবাধকতা নেই, এগুলো শুধু খবর দেয়।|DPR 495/1992 · segnali di indicazione|তথ্য সাইন (indicazione) শুধু খবর দেয়—পার্কিং, হাসপাতাল, শহরের নাম ইত্যাদি। এগুলো না মানলে সাধারণত জরিমানা নেই; বাধ্যতামূলক সাইন আলাদা (গোল/নীল)। তাই এই কথাটা মিথ্যা।
1|I cartelli con fondo verde indicano le autostrade, quelli blu le strade extraurbane e urbane.|সবুজ পটভূমি অটোস্ট্রাডা, নীল পটভূমি সাধারণ রাস্তা বোঝায়।|DPR 495/1992 · segnali di indicazione|পটভূমির রঙই রাস্তার শ্রেণি বলে দেয়: সবুজ = অটোস্ট্রাডা, নীল = মূল শহরতলি রাস্তা, সাদা = শহরের রাস্তা, বাদামি = পর্যটন স্থান। এই রঙ না জানলে গন্তব্য খুঁজতে ভুল পথে যাবে।
1|Il segnale di inizio centro abitato segna dove comincia il centro abitato: da lì valgono le sue regole, di norma 50 km/h salvo diverso limite.|শহর শুরুর সাইন থেকে শহরের নিয়ম, সাধারণত ৫০ কিমি/ঘণ্টা।|Art. 142 CdS · DPR 495/1992|শহরের নাম লেখা সাদা সাইন (inizio centro abitato) থেকে শহরের নিয়ম শুরু হয়—আলাদা সীমা না থাকলে 50 কিমি/ঘণ্টা, হর্ন নিষেধ ও পার্কিং নিয়মও এখান থেকেই। শহর শেষের সাইন পর্যন্ত এই নিয়ম।
0|Il segnale di fine centro abitato obbliga ad accelerare subito.|শহর শেষের সাইন সঙ্গে সঙ্গে গতি বাড়াতে বাধ্য করে না।|Art. 142 CdS|শহর শেষের সাইন শুধু জানায় এখন শহরের বাইরে—সঙ্গে সঙ্গে গতি বাড়ানো বাধ্যতামূলক নয়। রাস্তার ধরন ও আবহাওয়া দেখে নিরাপদ গতি বেছে নিতে হবে, নইলে দুর্ঘটনা।
1|I segnali turistici hanno fondo marrone.|পর্যটন-সাইনের পটভূমি বাদামি রঙের।|DPR 495/1992 · segnali di indicazione|বাদামি পটভূমির সাইন পর্যটন ও সাংস্কৃতিক স্থান দেখায়—দর্শনীয় স্থান, জাদুঘর, স্মৃতিস্তম্ভ। এটি দিকনির্দেশনার তথ্য, বাধ্যতামূলক নয়।
1|Il segnale con la lettera P e una freccia indica in quale direzione si trova il parcheggio.|P আর তীরের সাইন পার্কিং কোন দিকে তা দেখায়।|DPR 495/1992 · segnali di indicazione|‘P’ ও তীরের সাইন মানে পার্কিং তীরের দেখানো দিকে—সামনে, ডানে বা বাঁয়ে। তীরের উল্টো দিকে খুঁজলে পাবে না; তীর অনুসরণ করলেই পার্কিংয়ের জায়গা।
0|Il segnale di pronto soccorso è un segnale di divieto.|প্রাথমিক চিকিৎসার সাইন নিষেধাজ্ঞার সাইন নয়।|DPR 495/1992 · segnali di indicazione|প্রাথমিক চিকিৎসার (pronto soccorso) সাইন তথ্য সাইন—নীল/সাদা পটে চিকিৎসার প্রতীক। নিষেধ সাইন গোল আকৃতির ও লাল বর্ডারের হয়। তাই এটি নিষেধ সাইন নয়, কথাটা মিথ্যা।

## 13
1|Devo circolare il più vicino possibile al margine destro della carreggiata.|ক্যারেজিয়ার ডান কিনারার কাছ দিয়ে চলতে হবে।|Art. 143 CdS|ডান কিনারা ধরে চললে দুর্ঘটনার ঝুঁকি কম।
0|Posso viaggiare al centro della carreggiata se la strada è libera.|রাস্তা ফাঁকা থাকলেও ক্যারেজিয়ার মাঝখান দিয়ে চালানো যায় না।|Art. 143 CdS|মাঝখানে চললে পেছনের গাড়ি চেপে যেতে পারে।
1|Su una strada con più corsie per senso di marcia devo usare la corsia libera più a destra.|এক পাশে একাধিক লেন থাকলে ডানের ফাঁকা লেন ব্যবহার করবে।|Art. 143 CdS|বাম লেন শুধু ওভারটেক বা বাঁয়ে মোড়ের জন্য।
`;
