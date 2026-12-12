// Domande — batch aggiuntivo. Formato: V (1=vero, 0=falso) | italiano | bengali | riferimento italiano | perché in bengalese
// Il numero dopo ## è l'argomento ufficiale (1–25). Gli id delle domande precedenti non cambiano.
export const Q9 = `
## 8
1|Il segnale di preavviso di direzione indica le direzioni raggiungibili più avanti.|দিক-পূর্বসূচনা সাইন সামনে কোন কোন দিকে যাওয়া যায় তা দেখায়।|DPR 495/1992 · fig. II 200|শহরের বড় মোড়ের আগে এই সাইন থাকে; আগেভাগে লেন বেছে নিলে শেষ মুহূর্তে কাটতে হয় না।
1|I segnali di identificazione delle strade indicano il tipo e il numero della strada.|রাস্তা শনাক্তকরণ সাইন রাস্তার ধরন ও নম্বর দেখায়।|DPR 495/1992|যেমন A1, SS7—এই নম্বর দেখে ম্যাপ ও নেভিগেটরের সাথে মিলিয়ে পথ ঠিক করা সহজ হয়।
0|Un segnale di indicazione può imporre un obbligo di svolta.|তথ্য সাইন ঘোরার বাধ্যবাধকতা আরোপ করতে পারে—এটা ভুল।|DPR 495/1992|বাধ্যতামূলক ঘোরার নির্দেশ দেয় গোল-নীল বাধ্যতামূলক সাইন; তথ্য সাইন শুধু দিক দেখায়, বাধ্য করে না।
1|Il segnale di area di servizio indica un'area attrezzata lungo l'autostrada.|সার্ভিস এরিয়ার সাইন অটোস্ট্রাডার ধারে সুবিধাযুক্ত বিশ্রামস্থল দেখায়।|DPR 495/1992|সেখানে জ্বালানি, খাবার ও বিশ্রাম পাওয়া যায়; দীর্ঘ যাত্রায় ক্লান্তি এড়াতে এটি ব্যবহার করা উচিত।
1|Il segnale di località indica il nome del centro abitato che si sta per raggiungere.|লোকালিটির সাইন সামনে আসা শহরের নাম দেখায়।|DPR 495/1992 · fig. II 275|নামের নিচে দূরত্ব লেখা থাকে; শহরের সীমা-সাইন (inizio centro abitato) আলাদা ও নিয়ম পরিবর্তন করে।
0|I cartelli di direzione con fondo bianco indicano le autostrade.|সাদা পটভূমির দিক-সাইন অটোস্ট্রাডা বোঝায়—এটা ভুল।|DPR 495/1992|অটোস্ট্রাডার জন্য সবুজ পটভূমি; সাদা পট শহরের রাস্তা/সাধারণ দিকনির্দেশনা বোঝায়।

## 9
1|Nei cantieri la segnaletica temporanea ha fondo giallo e prevale su quella permanente.|কাজের এলাকায় অস্থায়ী সাইন হলুদ পটভূমির এবং স্থায়ী সাইনের উপরে প্রযোজ্য।|DPR 495/1992 · Art. 140 CdS|কাজ চলাকালীন অবস্থা বদলে যায়, তাই সাময়িক সাইনই বাস্তব; কাজ শেষ হলে স্থায়ী নিয়ম ফিরে আসে।
1|Con il segnale di lavori si deve moderare la velocità e rispettare la segnaletica temporanea, che è gialla.|‘কাজ চলছে’ সাইনে গতি কমাতে হয় এবং সাময়িক (হলুদ) সাইনগুলো মানতে হয়।|Art. 30 Reg. CdS · art. 39 CdS|সাময়িক সাইন সবসময় হলুদ পটভূমির; সেগুলোই ক্যান্টিয়ারে আইন—না মানলে কর্মী ও নিজের জীবন ঝুঁকিতে।
0|Nei cantieri è consentito sorpassare se la strada sembra libera.|কাজের এলাকায় রাস্তা ফাঁকা মনে হলেও ওভারটেক অনুমোদিত নয়।|DPR 495/1992|সরু লেন, অস্থায়ী দাগ ও শ্রমিকের উপস্থিতিতে ওভারটেক বিপজ্জনক; সাধারণত নিষেধ বা কঠোরভাবে সীমিত থাকে।
1|Il segnale di deviazione obbligatoria impone di seguire un percorso alternativo.|বাধ্যতামূলক ডিভিয়েশন সাইন বিকল্প পথ ধরতে বাধ্য করে।|DPR 495/1992 · fig. II 385|পুরনো পথ বন্ধ থাকলে বিকল্প পথেই যেতে হবে; বাধা ডিঙানোর চেষ্টা বিপজ্জনক ও নিষেধ।
1|I coni e i delineatori temporanei delimitano la zona di lavoro e il percorso da seguire.|কোন ও অস্থায়ী ডেলিনেটর কাজের এলাকা ও অনুসরণীয় পথ ঘিরে রাখে।|DPR 495/1992|কোন সরানো বা ভেতরে ঢোকা নিষেধ; শ্রমিকের নিরাপত্তা ও গাড়ির পথ—দুটোই এই ঘেরের উপর নির্ভর করে।
0|La segnaletica temporanea scompare di notte: valgono solo i segnali permanenti.|রাতে অস্থায়ী সাইন প্রযোজ্য হয় না—এটা ভুল।|Art. 140 CdS|রাতে কাজ চললে অস্থায়ী সাইন ও বাতি জ্বালিয়ে রাখা হয়—তখনও সেগুলোই প্রযোজ্য। তাই দিন-রাত দুটোতেই মানতে হবে।
1|Il segnale di strettoia temporanea avverte che la carreggiata si restringe per i lavori.|অস্থায়ী সংকীর্ণতার সাইন কাজের কারণে রাস্তা সরু হচ্ছে জানায়।|DPR 495/1992|সংকীর্ণ অংশে দুই দিকের গাড়ি একসাথে গেলে ধাক্কা লাগে; গতি কমিয়ে পালা করে পার হও।
1|Il personale del cantiere che regola il traffico con la paletta ha valore di segnale.|হাতে পট্টা নিয়ে ট্রাফিক নিয়ন্ত্রণকারী কর্মীর সংকেত সাইনের মতোই মানতে হবে।|Art. 43 CdS|তাঁর ইশারাই ওই এলাকায় চূড়ান্ত; না মানলে শ্রমিক ও গাড়ির জন্য বিপদ এবং জরিমানা।

## 10
1|Il pannello integrativo di distanza è posto sotto il segnale e indica a che distanza inizia la prescrizione.|সহায়ক দূরত্ব-প্যানেল সাইনের নিচে বসে এবং নির্দেশ কত দূরে শুরু তা জানায়।|DPR 495/1992 · pannello II 1|তাই এখনই ব্রেক করার দরকার নেই—দূরত্ব বুঝে প্রস্তুতি নাও; ভুল বুঝলে সময়মতো পদক্ষেপ নেওয়া যায় না।
1|Il pannello di estesa indica per quanti metri o chilometri vale il segnale.|‘এক্সটেন্ড’ প্যানেল সাইন কত মিটার/কিলোমিটার ধরে প্রযোজ্য তা জানায়।|DPR 495/1992 · pannello II 2|এখানে ‘per 300 m’ লেখা থাকলে ৩০০ মিটার ধরে নিষেধ; তারপর সাধারণ নিয়ম ফিরে আসে।
0|Il pannello con la scritta 'eccetto' elenca i veicoli a cui il divieto si applica.|‘eccetto’ লেখা প্যানেল নিষেধ কোন যানের জন্য প্রযোজ্য তা নয়, বরং কোন যান ছাড় পাবে তা বলে।|DPR 495/1992 · pannello II 4|‘eccetto bus’ মানে বাস ছাড়া বাকি সবাই নিষেধ; অর্থ উল্টো বুঝলে জরিমানা হবে।
1|Il pannello con frecce di direzione indica in quale direzione vale la prescrizione.|তীরযুক্ত প্যানেল নির্দেশ কোন দিকে প্রযোজ্য তা দেখায়।|DPR 495/1992|যেমন বাঁয়ে তীর থাকলে নিষেধ শুধু বাঁ দিকের পথে; অন্য দিকে গেলে সেটি প্রযোজ্য নয়।
1|Il pannello con simbolo di veicoli indica a quali categorie di veicoli si riferisce il segnale.|যানবাহনের প্রতীকযুক্ত প্যানেল সাইন কোন শ্রেণির যানে প্রযোজ্য তা বোঝায়।|DPR 495/1992 · pannello II 4|এই শ্রেণি চিনলে বুঝবে তোমার গাড়ি নিষেধের আওতায় পড়ে কি না—ভুল শ্রেণি ধরে নিলে অকারণ জরিমানা বা বিপদ।
0|I pannelli integrativi possono modificare il significato del segnale in modo arbitrario.|সহায়ক প্যানেল ইচ্ছেমতো সাইনের অর্থ বদলাতে পারে—এটা ভুল।|DPR 495/1992|প্যানেল শুধু নির্দিষ্ট অনুমোদিত অর্থ (দূরত্ব, সময়, শ্রেণি, ব্যতিক্রম) যোগ করে—আইন-নির্ধারিত বাইরে কিছু নয়।
1|Il pannello con il simbolo del ghiaccio indica che il pericolo è legato al fondo ghiacciato.|বরফের প্রতীকযুক্ত প্যানেল বোঝায় বিপদ বরফে পিচ্ছিল রাস্তার সাথে সম্পর্কিত।|DPR 495/1992|শীতে সেতু ও ছায়াযুক্ত অংশে বরফ জমে; সেখানে গতি কমিয়ে ব্রেক আলতো করতে হবে।
1|Un pannello con la scritta 'zona rimozione' segnala che il veicolo può essere rimosso.|‘রিমোশন জোন’ লেখা প্যানেল জানায় গাড়ি তুলে নেওয়া হতে পারে।|Art. 158 CdS|বেআইনিভাবে পার্ক করলে ট্রাক দিয়ে গাড়ি সরানো হয়; জরিমানা ও গাড়ি ছাড়ানোর খরচ দুটোই গুণতে হবে।
`;
