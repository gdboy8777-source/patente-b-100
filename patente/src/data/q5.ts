// Domande — formato: V (1=vero, 0=falso) | italiano | bengali | riferimento italiano | perché in bengalese
// Il numero dopo ## è l'argomento UFFICIALE (1–25 del listato ministeriale A-B).
export const Q5 = `## 5
1|Al segnale di STOP devo sempre arrestarmi.|STOP সাইনে সবসময় থামতে হয়।|Art. 145 CdS.|STOP সাইনে সব সময় পুরোপুরি থামতে হবে—আশপাশে কেউ আসছে কি না তা দেখার আগেই। থামার পর পর্যাপ্ত জায়গা ফাঁকা থাকলে তবেই এগোবে। ‘ধীরে গেলেই হবে’ ভেবে থামা বাদ দেওয়া ভুল।
0|Al segnale di dare precedenza devo sempre fermarmi.|'আগে যেতে দাও' সাইনে সবসময় থামতে হয়।|Mi fermo solo se necessario.|STOP সাইনে সব সময় পুরোপুরি থামতে হবে—আশপাশে কেউ আসছে কি না তা দেখার আগেই। থামার পর পর্যাপ্ত জায়গা ফাঁকা থাকলে তবেই এগোবে। ‘ধীরে গেলেই হবে’ ভেবে থামা বাদ দেওয়া ভুল।
1|Il triangolo con il vertice verso il basso significa dare precedenza.|নিচের দিকে ছুঁচোলো ত্রিভুজ মানে আগে যেতে দাও।|Segnali di precedenza.|‘অগ্রাধিকার দাও’ (dare precedenza) সাইনে সব সময় থামা বাধ্যতামূলক নয়—শুধু যাদের অগ্রাধিকার আছে তাদের পথ ছাড়তে হবে। তবে নিরাপদে না পারলে থামতে হবে। তাই ‘সবসময় থামব’ বলা ভুল।
1|Il rombo giallo indica che ho il diritto di precedenza.|হলুদ রম্বস মানে আমার আগে যাওয়ার অধিকার।|Segnali di precedenza.|উল্টো ত্রিভুজ (শীর্ষ নিচে) মানে ‘অগ্রাধিকার দাও’—ইতালির সড়কবিধিতে এই আকৃতিই নির্দিষ্ট। শীর্ষ উপরে থাকলে সেটি বিপদ সংকেত, তাই দিক দেখে মনে রাখো।
0|Il rombo barrato conferma il diritto di precedenza.|কাটা রম্বস আগে যাওয়ার অধিকার নিশ্চিত করে।|Indica la fine.|হলুদ হীরকাকৃতি (rombo) মানে ‘তোমার অগ্রাধিকার আছে’—যে রাস্তা থেকে আসছে তারা তোমাকে পথ ছাড়বে। তবে অগ্রাধিকার মানে ‘বেপরোয়া যাওয়া’ নয়, তবু সতর্ক থাকতে হবে।
1|Il segnale di STOP ha forma ottagonale.|STOP সাইন আটকোনা।|Segnali di precedenza.|হীরকার উপর লাল দাগ দেওয়া (rombo barrato) মানে ‘অগ্রাধিকার শেষ’—আগের অগ্রাধিকার আর নেই, এখন সাধারণ নিয়ম (যেমন ডানের অগ্রাধিকার) প্রযোজ্য। তাই ‘অগ্রাধিকার নিশ্চিত’ বলা ভুল।
1|Al segnale di STOP devo fermarmi alla linea di arresto.|STOP-এ থামার দাগের আগে থামতে হয়।|Art. 145.|STOP সাইনের নির্দিষ্ট আকৃতি আটকোণা (ottagonale), বিশ্বজুড়ে একই—যাতে অন্য দিক থেকেও চেনা যায়। গোল বা ত্রিভুজ নয়, তাই আকৃতি নিয়ে প্রশ্ন এলে আটকোণা মনে রাখো।
0|Se al STOP non arriva nessuno posso passare senza fermarmi.|STOP-এ কেউ না এলে না থেমেই চলে যাওয়া যায়।|Arresto obbligatorio.|STOP-এ থামতে হবে রাস্তায় আঁকা সাদা ‘থামার রেখা’ (linea di arresto) বা তার আগে, যাতে পথচারী পারাপার ও চৌরাস্তা ফাঁকা থাকে। রেখা পেরিয়ে থামলে অন্য যানের পথ আটকে যায়।
1|Il preavviso di STOP avvisa che più avanti c'è un STOP.|STOP-এর আগাম সাইন বলছে সামনে STOP।|Segnali di preavviso.|STOP মানে ‘কেউ না থাকলেও থামা’। শুধু তাকিয়ে গেলে ভুল হবে—গাড়ি সম্পূর্ণ থামিয়ে, দুই দিক দেখে, তারপর এগোবে। এই নিয়ম না মানলে STOP-এ জরিমানা হয়।
1|Nei sensi unici alternati il segnale rosso a sinistra impone di dare precedenza ai veicoli del senso opposto.|পালা করে যাওয়ার সরু জায়গায় লাল তীরের সাইনে উল্টো দিকের গাড়িকে আগে দিতে হয়।|Segnali di precedenza.|‘STOP-এর পূর্বসূচনা’ সাইন আগেই জানায় সামনে STOP আসছে। তাই আগে থেকে গতি কমিয়ে প্রস্তুত থাকো; হঠাৎ STOP দেখে জোরে ব্রেক করলে পেছনের গাড়ি ধাক্কা দিতে পারে।
1|Il segnale 'diritto di precedenza nei sensi unici alternati' mi dà la precedenza.|এই সাইনে সরু জায়গায় আমি আগে যাই।|Segnali di precedenza.|এক-লেন বিকল্প পথে (sensi unici alternati) লাল সাইন থাকা পাশকে অপেক্ষা করতে হয়—উল্টো দিকের গাড়ি আগে যাবে। সবুজ/সাদা তীর থাকলে তুমি আগে যাবে। এই নিয়ম না মানলে মুখোমুখি সংঘর্ষের ঝুঁকি।
1|La striscia trasversale con triangoli indica di dare precedenza.|ত্রিভুজওয়ালা আড়াআড়ি দাগ মানে আগে যেতে দাও।|Segnaletica orizzontale.|‘এক-লেন বিকল্প পথে অগ্রাধিকার’ সাইন (নীল) মানে এই পাশের গাড়ির অগ্রাধিকার—তুমি আগে যাবে, উল্টো দিকের গাড়ি অপেক্ষা করবে। তবু সংকীর্ণ পথে সতর্কে এগোও।
1|Prima di svoltare a sinistra devo dare precedenza ai veicoli che procedono in senso opposto.|বামে ঘোরার আগে উল্টো দিক থেকে আসা গাড়িকে আগে যেতে দিতে হয়।|Art. 154.|রাস্তায় সাদা ত্রিভুজের সারি (striscia trasversale) মানে ‘অগ্রাধিকার দাও’—STOP-এর মতো কঠোর নয়, তবে বিপদ হলে থামতে হবে। চিহ্নটি STOP রেখার আগেও থাকে।
1|Il segnale di STOP prevale sulla precedenza a destra.|STOP সাইন ডান দিকের নিয়মের চেয়ে বড়।|Art. 145.|বাঁয়ে ঘোরার সময় উল্টো দিক থেকে আসা গাড়ি ও পথচারীর অগ্রাধিকার—তাদের পথ ছেড়ে দিতে হবে। তাড়াহুড়ো করে ঘুরলে মুখোমুখি সংঘর্ষ বা পথচারীতে ধাক্কা লাগার ঝুঁকি।

## 10
0|Un divieto con pannello 'eccetto residenti' vieta il transito anche ai residenti.|'শুধু বাসিন্দারা ছাড়া' প্যানেল থাকলে বাসিন্দাদেরও নিষেধ।|Eccezione.|‘কেবল বাসিন্দাদের জন্য’ (eccetto residenti) প্যানেল মানে নিষেধাগুলো বাসিন্দাদের জন্য প্রযোজ্য নয়—তাঁরা ঢুকতে পারবেন। অন্যান্য গাড়ি ঢুকলে জরিমানা; প্যানেলের ব্যতিক্রমটা ঠিক উল্টো অর্থ দেয়, তাই এই কথাটা মিথ্যা।
1|Un divieto di sosta con pannello di rimozione forzata permette di far rimuovere il veicolo.|রিমুভাল প্যানেলসহ পার্কিং নিষেধ থাকলে গাড়ি টেনে সরানো হতে পারে।|Art. 159 CdS.|পার্কিং নিষেধের নিচে ‘রিমুভাল’ (rimozione forzata) প্যানেল থাকলে বেআইনিভাবে পার্ক করা গাড়ি ট্রাক দিয়ে তুলে নেওয়া যায়—টাকা জরিমানা ছাড়াও টোলা ও গাড়ি ফেরত পাওয়ার খরচ।
1|Il pannello integrativo completa il significato del segnale a cui è abbinato.|সহায়ক প্যানেল মূল সাইনের অর্থ সম্পূর্ণ করে।|Reg. art. 83.|সহায়ক প্যানেলের কাজই হলো মূল সাইনকে পরিপূর্ণ করা—দূরত্ব, সময়, ব্যতিক্রম, ধরন ইত্যাদি। প্যানেল ছাড়া সাইনের অর্থ অসম্পূর্ণ থেকে যায়, তাই এই কথাটা সত্য।
0|Il pannello integrativo ha un significato autonomo, senza il segnale principale.|সহায়ক প্যানেল মূল সাইন ছাড়াই নিজে অর্থ বহন করে।|Non è autonomo.|প্যানেলের নিজের স্বাধীন অর্থ নেই—এটি সর্বদা মূল সাইনের সাথে যুক্ত হয়ে পড়তে হয়। প্যানেল আলাদা করে বসালে সেটি অর্থহীন ও বিধিবিরুদ্ধ, তাই এই কথাটা মিথ্যা।
1|Il pannello di distanza indica a quanta distanza si trova il pericolo o l'inizio della prescrizione.|দূরত্বের প্যানেল বলে বিপদ বা নিষেধ কত দূরে।|Pannelli integrativi.|দূরত্ব-প্যানেল (distanza) বলে দেয় মূল সাইনের নির্দেশ কত মিটার/কিলোমিটার সামনে শুরু হবে। তাই আগাম প্রস্তুতি নেওয়া যায়; ভুল করে এখনই ব্রেক করার দরকার নেই।
1|Il pannello di estesa indica la lunghezza del tratto in cui vale il segnale.|'এস্টেসা' প্যানেল বলে সাইন কতটা পথ জুড়ে চলবে।|Pannelli integrativi.|‘বিস্তার’ (estesa) প্যানেল বলে দেয় কত দূর পর্যন্ত নির্দেশটি বলবৎ—যেমন ‘per 500 m’ মানে ৫০০ মিটার ধরে। এই দূরত্ব শেষ হলে নিয়মটি সাধারণত শেষ হয়।
1|Con il pannello 'eccetto autobus' gli autobus possono transitare.|'eccetto autobus' প্যানেল থাকলে বাস যেতে পারে।|Pannello di eccezione.|‘কেবল বাস ছাড়া’ (eccetto autobus) প্যানেল মানে নিষেধ বাসের জন্য প্রযোজ্য নয়—বাস ঢুকতে পারবে। অন্যান্য গাড়ি (গাড়ি, ট্রাক) নিষেধ মানবে; তাই কথাটা সত্য।
0|Un divieto con pannello di orari vale a qualsiasi ora.|সময় লেখা প্যানেল থাকলেও নিষেধ সবসময় চলে।|Vale solo negli orari.|সময়-প্যানেল (orari) থাকলে সাইন শুধু লেখা সময়ের মধ্যে প্রযোজ্য—যেমন সকাল ৮টা–১০টা। নির্দিষ্ট সময়ের বাইরে নিষেধ থাকে না, তাই ‘সব সময়’ বলা ভুল।
1|Un segnale con pannello di orari vale solo negli orari indicati.|সময়ের প্যানেলসহ সাইন শুধু লেখা সময়ে প্রযোজ্য।|Pannello di validità.|ঘড়ির প্রতীকসহ প্যানেল মানে নিষেধ শুধু লেখা সময়ে—নইলে বাকি সময়ে সেটি প্রযোজ্য নয়। সময় পড়তে ভুল করলে অকারণে জরিমানা হতে পারে, তাই প্যানেল মন দিয়ে পড়ো।
1|Il pannello 'inizio' indica dove comincia il tratto in cui vale il segnale.|'inizio' প্যানেল বলে কোথা থেকে সাইন শুরু।|Pannelli integrativi.|‘শুরু’ (inizio) প্যানেল বলে দেয় নির্দেশ কোন বিন্দু থেকে শুরু—যেমন পার্কিং নিষেধ বা গতি সীমা। এই বিন্দুর আগে নিয়ম প্রযোজ্য নয়।
0|Il pannello 'fine' indica l'inizio della prescrizione.|'fine' প্যানেলে নিষেধ শুরু হয়।|Indica la fine.|‘শেষ’ (fine) প্যানেল নির্দেশের সমাপ্তি বোঝায়—শুরু নয়। তাই এটিকে ‘শুরু’ ভাবলে নিয়মের পরিধি উল্টো বুঝবে; কথাটা তাই মিথ্যা।
1|Il pannello con simbolo di pioggia indica che il segnale vale quando piove.|বৃষ্টির চিহ্নের প্যানেলের মানে সাইন বৃষ্টির সময় প্রযোজ্য।|Pannello di validità.|বৃষ্টির প্রতীকসহ প্যানেল মানে সাইনটি বৃষ্টির সময় বিশেষভাবে প্রযোজ্য—সাধারণত গতি সীমা কমানোর জন্য। রাস্তা ভেজা থাকলে সেই সীমা মানতে হবে।
1|Il pannello di limitazione indica a quali veicoli si applica il segnale.|সীমাবদ্ধতার প্যানেল বলে কোন গাড়ির জন্য সাইন।|Pannello di limitazione.|‘সীমাবদ্ধতা’ (limitazione) প্যানেল বলে দেয় নিষেধ কোন ধরনের যানে প্রযোজ্য—ট্রাক, বাস, সাইকেল, নির্দিষ্ট ওজনের বেশি গাড়ি ইত্যাদি। এই তালিকার বাইরের যান নিষেধ মানবে না।
1|Il pannello del tornante con numero indica la numerazione progressiva dei tornanti.|পেঁচানো বাঁকের নম্বর প্যানেল বাঁকের ক্রমিক নম্বর দেয়।|Pannello modello II 6-p2.|তীক্ষ্ণ বাঁকের (tornante) ক্রম-সংখ্যা প্যানেল বলে দিচ্ছে এটি কত নম্বর বাঁক—যেমন ৩ নম্বর। এতে চালক বুঝতে পারেন আর কত বাঁক বাকি এবং কোন বাঁকে আছেন।
0|Un pannello con sagoma di motocicletta sotto un divieto consente il transito delle moto.|নিষেধ সাইনের নিচে মোটরসাইকেলের ছবির প্যানেল থাকলে মোটরসাইকেল যেতে পারে।|Indica i veicoli vietati.|নিষেধ সাইনের নিচে মোটরসাইকেলের ছবিসহ প্যানেল মানে নিষেধটি মোটরসাইকেলের জন্যও প্রযোজ্য—অনুমতি নয়। ব্যতিক্রম বোঝাতে সাধারণত ‘eccetto’ লেখা হয়। তাই এই কথাটা মিথ্যা।
1|Il pannello 'rimozione forzata' avverte che il veicolo può essere rimosso.|'রিমুভাল' প্যানেল জানায় গাড়ি টেনে নেওয়া হতে পারে।|Art. 159 CdS.|‘রিমুভাল’ প্যানেল আগেই সতর্ক করে—নিয়ম ভেঙে পার্ক করলে গাড়ি তুলে নেওয়া হবে। জরিমানা ও গাড়ি ছাড়ানোর ঝামেলা এড়াতে সাইন মানাই বুদ্ধিমানের কাজ।

## 15
1|Il segnale di divieto di sorpasso vieta di superare i veicoli.|ওভারটেক নিষেধ সাইন ওভারটেক করতে দেয় না।|Art. 148 CdS.|সাইন যতক্ষণ আছে, ফাঁকা থাকলেও ওভারটেক নয়।
0|Il divieto di sorpasso vale solo in curva.|ওভারটেক নিষেধ কেবল বাঁকে প্রযোজ্য।|Vale fino al segnale di fine.|সাইন থেকে শেষ সাইন পর্যন্ত নিষেধ।
0|La striscia longitudinale continua può essere superata per sorpassare.|অবিচ্ছিন্ন দাগ ওভারটেকের জন্য পার করা যায়।|Non si può superare.|ধারাবাহিক দাগ পার হওয়া নিষেধ।
1|La striscia discontinua consente il sorpasso se la strada è libera.|ভাঙা দাগে ফাঁকা হলে ওভারটেক করা যায়।|Segnaletica orizzontale.|ভাঙা দাগ সীমা নয়।
0|In prossimità di un incrocio è sempre consentito sorpassare.|মোড়ের কাছে সবসময় ওভারটেক করা যায়।|Di norma vietato.|মোড়ে ঝুঁকি।
1|Il sorpasso si effettua a sinistra.|ওভারটেক বাম দিক দিয়ে করতে হয়।|Art. 148.|ডান নয়।
0|Il sorpasso si effettua a destra quando è più comodo.|সুবিধা হলে ডান দিক দিয়ে ওভারটেক।|Normalmente a sinistra.|বাম দিক।
1|Prima di sorpassare devo accertarmi che la strada sia libera.|ওভারটেকের আগে রাস্তা ফাঁকা কিনা দেখতে হয়।|Art. 148.|সামনে ও পেছনে।
1|È vietato sorpassare in curva senza visibilità.|দৃশ্যমানতা ছাড়া বাঁকে ওভারটেক নিষেধ।|Art. 148.|সামনে কী আছে জানো না।
0|Posso sorpassare in prossimità di un dosso.|ঢিবির কাছে ওভারটেক করা যায়।|Vietato.|সামনে দেখা যায় না।
1|Prima di sorpassare devo segnalare con la freccia a sinistra.|ওভারটেকের আগে বাম ইন্ডিকেটর দিতে হয়।|Art. 148.|সংকেত দাও।
0|Il conducente che viene sorpassato deve aumentare la velocità.|যাকে ওভারটেক করা হচ্ছে সে গতি বাড়াবে।|Non deve accelerare.|বাড়ালে ওভারটেক কঠিন হয়।
1|Il conducente sorpassato deve agevolare il sorpasso, senza accelerare.|যাকে ওভারটেক করা হচ্ছে সে সুবিধা করে দেবে, গতি বাড়াবে না।|Art. 148.|ডানে সরে যাবে।
1|Dopo il sorpasso devo rientrare a destra senza intralciare.|ওভারটেকের পর কাউকে বিরক্ত না করে ডানে ফিরতে হয়।|Art. 148.|ফাঁক নিশ্চিত হয়ে।
0|Presso un passaggio a livello il sorpasso è consentito.|রেলক্রসিংয়ের কাছে ওভারটেক করা যায়।|Vietato.|রেলক্রসিংয়ে নিষেধ।
1|È vietato sorpassare un veicolo fermo davanti alle strisce per far passare i pedoni.|জেব্রার সামনে পথচারীর জন্য থেমে থাকা গাড়িকে ওভারটেক নিষেধ।|Art. 148.|পথচারী দেখা যায় না।
1|Il sorpasso a destra è consentito se il veicolo davanti ha segnalato di svoltare a sinistra e si è portato al centro.|সামনের গাড়ি বামে ঘোরার ইশারা দিয়ে মাঝে সরে গেলে ডান দিক দিয়ে যাওয়া যায়।|Art. 148.|ব্যতিক্রম।
0|Posso sorpassare in galleria sopra la linea continua.|টানেলে অবিচ্ছিন্ন দাগ পেরিয়ে ওভারটেক করা যায়।|Vietato.|দাগ পার করা যায় না।
1|È vietato sorpassare un veicolo che sta già sorpassando un altro.|যে গাড়ি নিজেই ওভারটেক করছে তাকে ওভারটেক নিষেধ।|Art. 148.|দুজন একসাথে বিপদ।
0|Se la linea è discontinua posso sorpassare anche se vedo un'auto in arrivo.|ভাঙা দাগ থাকলে উল্টো দিকে গাড়ি দেখলেও ওভারটেক করা যায়।|No.|আগে ফাঁকা দেখো।
1|Durante il sorpasso devo mantenere una distanza laterale di sicurezza.|ওভারটেকের সময় পাশে নিরাপদ ফাঁক রাখতে হয়।|Art. 148.|ঘেঁষে নয়।
0|In salita posso sorpassare con minore attenzione.|চড়াইয়ে কম সতর্কতায় ওভারটেক করা যায়।|Più attenzione.|চড়াইয়ে দৃশ্যমানতা কম।
0|La RCA copre i danni al proprio veicolo.|RCA নিজের গাড়ির ক্ষতিও পূরণ করে।|Copre i terzi.|অন্যের ক্ষতি।
1|La RCA copre i danni causati a terzi.|RCA অন্যের ক্ষতি পূরণ করে।|Art. 2054 c.c.|তৃতীয় পক্ষ।
1|La RCA non copre i danni fisici subiti dal conducente responsabile.|দোষী চালকের নিজের আঘাত RCA কভার করে না।|Art. 2054.|নিজের দায়।
0|Se il veicolo non è assicurato il proprietario non risponde dei danni.|বিমা না থাকলে মালিক ক্ষতির দায়ী নয়।|Risponde.|মালিকই দায়ী।
1|In caso di veicolo non assicurato interviene il Fondo di garanzia vittime della strada.|বিমাহীন গাড়ির ক্ষেত্রে ভিক্টিম ফান্ড সাহায্য করে।|Codice delle assicurazioni.|ভুক্তভোগীর সুরক্ষা।
1|Le forze dell'ordine possono verificare la copertura assicurativa con le banche dati.|পুলিশ ডাটাবেসে বিমা আছে কিনা দেখতে পারে।|Art. 193.|কাগজ না থাকলেও।
0|La RCA copre anche il furto del veicolo.|RCA গাড়ি চুরিও কভার করে।|Serve garanzia furto.|আলাদা কভারেজ।
1|Nel sorpassare un ciclista devo lasciare almeno 1,5 m di distanza laterale.|সাইকেল ওভারটেকে পাশে কমপক্ষে ১.৫ মিটার ফাঁক রাখতে হয়।|Art. 148.|দুর্ঘটনা এড়ায়।

## 20
1|Durante la guida devo avere con me la patente.|গাড়ি চালানোর সময় সঙ্গে লাইসেন্স রাখতে হয়।|Art. 180 CdS.|না থাকলে জরিমানা।
1|Devo avere con me la carta di circolazione del veicolo.|সঙ্গে গাড়ির রেজিস্ট্রেশন কাগজ রাখতে হয়।|Art. 180.|পুলিশ চাইতে পারে।
1|Se fermato dalle forze dell'ordine devo esibire patente e carta di circolazione.|পুলিশ থামালে লাইসেন্স ও গাড়ির কাগজ দেখাতে হয়।|Art. 180.|না দেখালে জরিমানা।
0|Se l'auto è di mio padre non serve la carta di circolazione.|গাড়ি বাবার হলে কাগজ লাগে না।|Serve sempre.|যে চালায় সে নেয়।
0|Posso usare il telefono in mano alla guida se vado piano.|আস্তে চালালে হাতে ফোন ধরা যায়।|Vietato.|সবসময় নিষেধ।
1|È consentito usare il telefono solo con vivavoce o auricolare.|ফোন শুধু স্পিকার বা ইয়ারফোনে ব্যবহার করা যায়।|Art. 173 CdS.|দুই হাত স্টিয়ারিংয়ে।
1|Non è consentito guidare con cuffie collegate ad apparecchi audio.|গান শোনার হেডফোন পরে গাড়ি চালানো নিষেধ।|Art. 173.|শব্দ শোনা জরুরি।
1|Alla scadenza la patente deve essere rinnovata.|মেয়াদ শেষ হলে লাইসেন্স নবায়ন করতে হয়।|Art. 126 CdS.|নইলে বৈধ নয়।
1|In caso di smarrimento della patente devo denunciare e richiedere il duplicato.|লাইসেন্স হারালে অভিযোগ করে ডুপ্লিকেট নিতে হয়।|Art. 126.|পুলিশে জানাও।
0|Posso guidare con patente scaduta se ho già fatto la domanda di rinnovo.|রিনিউয়ের আবেদন করলেও মেয়াদ শেষ লাইসেন্সে চালানো যায়।|Vietato.|নতুন কার্ড হাতে আসা পর্যন্ত নয়।
1|Le targhe devono essere ben visibili e leggibili.|নম্বর প্লেট পরিষ্কার ও পড়ার মতো থাকতে হবে।|Art. 100 CdS.|ময়লা ঢাকা নয়।
0|Posso guidare un veicolo per il quale non ho la categoria di patente.|যে ক্যাটাগরির লাইসেন্স নেই সেই গাড়ি চালানো যায়।|Vietato.|শাস্তি কড়া।
1|La patente B abilita alla guida di autoveicoli fino a 3.500 kg di massa con massimo 8 passeggeri più il conducente.|বি-লাইসেন্সে ৩৫০০ কেজি পর্যন্ত গাড়ি ও ৮ জন যাত্রী চালানো যায়।|Art. 116 CdS.|এর বেশি হলে অন্য ক্যাটাগরি।
1|La patente ha 20 punti iniziali.|লাইসেন্সে শুরুতে ২০ পয়েন্ট।|Art. 126-bis CdS.|ভুলে কাটে।
0|La patente ha 30 punti iniziali.|লাইসেন্সে শুরুতে ৩০ পয়েন্ট।|20.|২০।
1|Perdendo tutti i punti si deve ripetere l'esame di revisione.|সব পয়েন্ট গেলে আবার পরীক্ষা দিতে হয়।|Art. 126-bis.|না দিলে লাইসেন্স অকেজো।
1|I punti possono essere recuperati frequentando corsi di aggiornamento.|আপডেট কোর্সে পয়েন্ট ফিরে পাওয়া যায়।|Art. 126-bis.|নিয়ম আছে।
0|I punti persi non si possono mai recuperare.|হারানো পয়েন্ট কখনো ফেরত পাওয়া যায় না।|Si possono recuperare.|কোর্স ও ভালো আচরণে।
1|L'uso del cellulare senza vivavoce alla guida comporta decurtazione di punti.|হাতে ফোন ধরলে পয়েন্ট কাটে।|Art. 173.|জরিমানাও।
1|La patente può essere sospesa per guida in stato di ebbrezza.|মাতাল হয়ে চালালে লাইসেন্স সাময়িক বন্ধ হতে পারে।|Art. 186 CdS.|শাস্তি কড়া।
1|Nei primi tre anni il neopatentato ha limiti di velocità e di potenza.|প্রথম ৩ বছর নতুন চালকের গতি ও ইঞ্জিন শক্তির সীমা থাকে।|Art. 117.|১০৫ kW।
1|La revoca della patente comporta la perdita definitiva del titolo (nuovo esame).|রেভোকা মানে লাইসেন্স বাতিল, নতুন করে পরীক্ষা লাগে।|Art. 219.|স্থায়ী।
1|La sospensione è un provvedimento temporaneo.|সোসপেনশন সাময়িক ব্যবস্থা।|Art. 218.|সময় শেষে ফেরত।
0|La revoca della patente dura solo pochi giorni.|রেভোকা মাত্র কয়েক দিনের।|Non è così.|কয়েক বছর পর নতুন করে।
1|La patente di categoria B si può conseguire a 18 anni.|বি-লাইসেন্স ১৮ বছরে পাওয়া যায়।|Art. 115.|বয়সের শর্ত।
0|Con la patente B si può guidare un autobus.|বি লাইসেন্সে বাস চালানো যায়।|Serve categoria D.|বাসের আলাদা লাইসেন্স।
1|Dopo tre anni dal conseguimento le limitazioni per i neopatentati cessano.|৩ বছর পর নতুন চালকের সীমাবদ্ধতা শেষ।|Art. 117.|নিয়ম স্বাভাবিক হয়।
1|Circolare con la revisione scaduta comporta una sanzione.|রিভিশন মেয়াদ শেষে চালালে জরিমানা।|Art. 80.|কাগজে লেখা থাকে।
1|Per i neopatentati il tasso alcolemico consentito è zero.|নতুন চালকের জন্য অ্যালকোহল সীমা শূন্য।|Art. 186-bis.|এক ফোঁটাও নয়।
0|Aprire il finestrino basta per vincere il sonno.|জানালা খুললেই ঘুম কেটে যায়।|Non basta.|থামা ছাড়া উপায় নেই।
1|Guidare in stato di alterazione psicofisica è sanzionato.|শারীরিক-মানসিক ভারসাম্য নষ্ট অবস্থায় চালানো শাস্তিযোগ্য।|Art. 186-187.|জরিমানা ও লাইসেন্স।

## 25
0|Con pneumatici usurati lo spazio di frenatura diminuisce.|ক্ষয়ে যাওয়া টায়ারে থামার দূরত্ব কমে।|Aumenta.|খাঁজ কম হলে গ্রিপ কমে।
1|Il livello dell'olio motore si controlla con l'asta, a veicolo in piano.|তেলের লেভেল কাঠি দিয়ে, সমতলে গাড়ি রেখে দেখতে হয়।|Manutenzione.|ঢালে ভুল মাপ আসে।
0|Il tappo del radiatore si apre con il motore bollente.|ইঞ্জিন গরম থাকতেই রেডিয়েটরের ঢাকনা খোলা যায়।|Pericolo di ustioni.|গরম বাষ্প ঝাপটা মারে।
1|Il livello del liquido dei freni non deve scendere sotto il minimo.|ব্রেক অয়েল MIN-এর নিচে নামতে দেওয়া যাবে না।|Manutenzione.|কম হলে ব্রেক কাজ করে না।
1|La manutenzione periodica riduce il rischio di guasti.|নিয়মিত মেরামত করলে নষ্ট হওয়ার ঝুঁকি কমে।|Art. 79 CdS.|নিরাপত্তা বাড়ে।
0|L'olio del motore non va mai sostituito.|ইঞ্জিনের তেল কখনো বদলাতে হয় না।|Va sostituito.|পুরনো তেলে ইঞ্জিন ক্ষয় হয়।
1|Le pastiglie dei freni consumate aumentano lo spazio di frenata.|ক্ষয়ে যাওয়া ব্রেক প্যাডে থামার দূরত্ব বাড়ে।|Manutenzione.|ঘষা শব্দ হয়।
0|I tergicristalli consumati non influiscono sulla sicurezza.|ক্ষয়ে যাওয়া ওয়াইপার নিরাপত্তায় প্রভাব ফেলে না।|Riducono la visibilità.|বৃষ্টিতে দেখা যায় না।
1|I morsetti della batteria ossidati possono impedire l'avviamento.|ব্যাটারির টার্মিনালে জং থাকলে গাড়ি স্টার্ট নাও নিতে পারে।|Manutenzione.|পরিষ্কার করো।
1|Se scoppia un pneumatico anteriore devo tenere saldo il volante senza frenare bruscamente.|সামনের টায়ার ফাটলে স্টিয়ারিং শক্ত ধরো, হঠাৎ ব্রেক করো না।|Art. 141.|গাড়ি টানবে।
1|Se i freni non funzionano devo scalare le marce e usare con cautela il freno a mano.|ব্রেক ফেল করলে গিয়ার নামাও, হ্যান্ড ব্রেক সাবধানে ব্যবহার করো।|Guasti.|ইঞ্জিন ব্রেক।
1|La profondità minima del battistrada è 1,6 mm.|টায়ারের খাঁজের সর্বনিম্ন গভীরতা ১.৬ মিমি।|Art. 79.|কম হলে বদলাও।
0|La profondità minima del battistrada è 0,5 mm.|টায়ারের খাঁজ ০.৫ মিমি হলেই চলে।|1,6 mm.|১.৬।
1|La pressione dei pneumatici va controllata a freddo.|টায়ারের চাপ ঠান্ডা অবস্থায় দেখতে হয়।|Manutenzione.|গরমে মাপ ভুল আসে।
1|Le sospensioni migliorano aderenza e comfort.|সাসপেনশন গ্রিপ ও আরাম বাড়ায়।|Sospensioni.|চাকা রাস্তা ছাড়ে না।
1|Ammortizzatori usurati aumentano lo spazio di frenata.|নষ্ট শক অ্যাবজর্বারে থামার দূরত্ব বাড়ে।|Sospensioni.|চাকা লাফায়।
0|Si possono montare pneumatici di tipo diverso sullo stesso asse.|একই অ্যাক্সেলে ভিন্ন ধরনের টায়ার লাগানো যায়।|Stesso tipo.|ভারসাম্য নষ্ট।
1|Gli pneumatici invernali migliorano l'aderenza su neve e freddo.|শীতের টায়ার বরফ ও ঠান্ডায় গ্রিপ বাড়ায়।|Art. 6.|নিয়ম অনুযায়ী লাগাও।
0|Gli pneumatici da neve sono obbligatori ovunque in estate.|গ্রীষ্মে সব জায়গায় স্নো টায়ার বাধ্যতামূলক।|Non è vero.|সাইন ও ঋতু দেখে।
1|Pneumatici usurati favoriscono l'aquaplaning.|ক্ষয়ে যাওয়া টায়ারে অ্যাকুয়াপ্লেনিং বেশি হয়।|Art. 141.|পানি সরাতে পারে না।
1|Un'usura irregolare dei pneumatici può indicare problemi di assetto.|টায়ারের অসম ক্ষয় অ্যালাইনমেন্ট সমস্যা বোঝায়।|Manutenzione.|মেকানিকের কাছে যাও।
0|L'uso di pneumatici lisci è consentito se si va piano.|ধীরে গেলে খাঁজহীন টায়ারে চালানো যায়।|Vietato.|সবসময় নিষেধ।
1|Il ruotino di scorta rispetta i limiti di velocità indicati.|স্পেয়ার ছোট চাকায় লেখা গতিসীমা মানতে হয়।|Art. 78.|সাধারণত ৮০।
1|In caso di foratura posso cambiare la ruota se posso farlo in sicurezza.|টায়ার পাংচার হলে নিরাপদ হলে চাকা বদলানো যায়।|Art. 162.|আগে নিরাপদ জায়গা।
0|Le catene da neve si montano sulle ruote non motrici.|বরফের চেইন চালিত নয় এমন চাকায় লাগাতে হয়।|Motrici.|চালিত চাকায়।
1|Le catene si montano sulle ruote motrici.|চেইন চালিত চাকায় লাগাতে হয়।|Art. 6.|ইঞ্জিনের চাকায়।
0|Tenere il motore acceso da fermo non inquina.|দাঁড়িয়ে ইঞ্জিন চালু রাখলে দূষণ হয় না।|Inquina.|বন্ধ করো।
`;
