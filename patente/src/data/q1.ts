// Domande — formato: V(1=vero,0=falso) | italiano | bengali | riferimento (it) | perché (bn)
export const Q1 = `
## 1
1|Il segnale di curva pericolosa a destra avverte di una curva a destra e impone di ridurre la velocità prima di entrarvi.|ডান বাঁকের সাইন বাঁকের আগে থেকেই গতি কমাতে বলে।|Triangolo con bordo rosso = pericolo (Reg. art. 103).|ত্রিভুজ সাইন সামনের বিপদের আগাম খবর দেয়, তাই আগে থেকে ধীর হও।
0|I segnali di pericolo hanno forma circolare con bordo rosso.|বিপদ সংকেতের আকার গোল, লাল বর্ডার।|I segnali di pericolo sono triangolari.|বিপদ সাইন ত্রিভুজ। গোল লাল বর্ডার মানে নিষেধ।
1|Il segnale di dosso avvisa di un rialzo della strada: devo ridurre la velocità.|ঢিবির সাইন দেখলে গতি কমাতে হয়।|Segnali di pericolo.|ঢিবিতে গতি বেশি থাকলে গাড়ি লাফিয়ে উঠে নিয়ন্ত্রণ হারায়।
1|Il segnale di strada sdrucciolevole invita a evitare frenate e sterzate brusche.|পিচ্ছিল রাস্তার সাইনে হঠাৎ ব্রেক বা স্টিয়ারিং ঘোরানো এড়াতে হয়।|Art. 141 CdS: velocità adeguata.|পিচ্ছিল রাস্তায় হঠাৎ কিছু করলে চাকা স্লিপ করে।
0|Il segnale di pericolo di attraversamento pedonale impone di fermarsi sempre, anche senza pedoni.|পথচারী পারাপারের বিপদ সাইনে পথচারী না থাকলেও সবসময় থামতে হয়।|Il segnale avverte, non impone l'arresto.|সাইন শুধু সাবধান করে। পথচারী থাকলে তবে থামতে হয়।
1|Il segnale di passaggio a livello con barriere avverte della presenza di barriere.|গেটওয়ালা রেলক্রসিংয়ের সাইন বলছে সামনে গেট আছে।|Art. 147 CdS.|গেটওয়ালা ক্রসিং আগে থেকে জানানো হয়, গেট নামলে থামতেই হবে।
1|Il segnale di caduta massi avvisa che sulla carreggiata possono trovarsi pietre.|পাথর পড়ার সাইনের মানে রাস্তায় পাথর থাকতে পারে।|Segnali di pericolo.|পাহাড়ের গা ঘেঁষা রাস্তায় এই সাইন থাকে। সেখানে অকারণে থেমো না।
0|Il segnale di strettoia simmetrica indica che la carreggiata si allarga.|সরু জায়গার সাইনের মানে রাস্তা চওড়া হচ্ছে।|Strettoia = restringimento.|strettoia মানে সরু হওয়া। সামনে জায়গা কমছে।
1|Il segnale di bambini avverte della possibile presenza di bambini sulla strada.|বাচ্চাদের সাইনের মানে রাস্তায় বাচ্চা আসতে পারে।|Segnali di pericolo.|স্কুল বা খেলার মাঠের কাছে হঠাৎ বাচ্চা দৌড়ে আসতে পারে, গতি কমাও।
0|Dopo il segnale di animali domestici vaganti posso mantenere la stessa velocità.|গৃহপালিত পশুর সাইনের পরও আগের গতিতেই চলা যায়।|Prudenza e riduzione velocità.|পশু হঠাৎ রাস্তায় এলে ব্রেক করার সময় পাবে না। গতি কমাও।
1|I segnali di pericolo si collocano prima del punto in cui il pericolo esiste.|বিপদ সাইন বিপদের জায়গার আগেই বসানো হয়।|Reg. art. 83.|আগাম খবর দেওয়াই সাইনের কাজ, যাতে ধীর হওয়ার সময় পাও।
0|Il segnale di altri pericoli non richiede particolari cautele.|অন্য কোনো বিপদের সাইনে বিশেষ সাবধানতা লাগে না।|Occorre leggere il pannello.|প্যানেলে লেখা বিপদ পড়ে সাবধান হতে হয়।
1|Il segnale di discesa pericolosa suggerisce di usare il freno motore con marcia bassa.|বিপজ্জনক উৎরাইয়ে নিচু গিয়ারে ইঞ্জিন ব্রেক ব্যবহার করা উচিত।|Art. 141 CdS.|শুধু ব্রেক চাপলে ব্রেক গরম হয়ে কাজ নাও করতে পারে।
0|Il segnale di doppia curva indica una sola curva molto stretta.|ডাবল বাঁকের সাইন মানে একটাই খুব সরু বাঁক।|Doppia curva = due curve consecutive.|এটা পরপর দুটো বাঁক।
1|Il segnale di banchina pericolosa avverte di non avvicinarsi al margine della strada.|বিপজ্জনক কিনারার সাইনে রাস্তার ধারের কাছে যেতে নেই।|Segnali di pericolo.|কিনারা ভাঙা বা নরম থাকতে পারে, চাকা বসে যেতে পারে।
1|Il segnale di forte vento laterale avverte che il vento può spostare il veicolo.|পাশের জোর বাতাসের সাইন বলছে বাতাস গাড়িকে সরিয়ে দিতে পারে।|Segnali di pericolo.|ট্রাকের পাশ কাটানোর সময় বা ব্রিজে আরও সাবধান।
0|Il segnale di strada deformata indica che nevica.|রাস্তা উঁচু-নিচু সাইনের মানে বরফ পড়ছে।|Strada deformata = avvallamenti.|এটা গর্ত বা ঢেউ-খেলানো রাস্তার সাইন।
## 2
1|Il segnale di divieto di sorpasso vieta di superare i veicoli.|ওভারটেক নিষেধ সাইন ওভারটেক করতে দেয় না।|Art. 148 CdS.|সাইন যতক্ষণ আছে, ফাঁকা থাকলেও ওভারটেক নয়।
0|Il divieto di fermata consente di fermarsi per far scendere un passeggero.|থামা নিষেধ সাইন থাকলে যাত্রী নামাতেও থামা যায়।|Fermata vietata = non ci si può fermare neanche brevemente.|fermata নিষেধ মানে অল্প সময়ের জন্যও থামা যাবে না।
1|Il divieto di sosta vieta di lasciare il veicolo fermo a lungo, ma consente la fermata breve.|পার্কিং নিষেধে অনেকক্ষণ গাড়ি রাখা যায় না, তবে অল্প থামা যায়।|Art. 157 CdS.|যদি চালক গাড়িতে থাকে এবং দ্রুত চলে যায়, সেটা fermata।
1|Il segnale di senso vietato impedisce l'ingresso da quella parte.|সেন্সো ভিয়েতাতো সাইন সেই দিক থেকে ঢুকতে দেয় না।|Divieto di accesso.|উল্টো দিক থেকে ঢুকলে সামনাসামনি সংঘর্ষ হবে।
0|Il limite di velocità di 50 km/h indicato da un cartello vale solo in città.|৫০ কিমির সাইন শুধু শহরে প্রযোজ্য।|Il limite vale ovunque sia posto, fino al segnale di fine.|সাইন যেখানে, সেখানেই মানতে হয়, শহরে বা বাইরে।
1|Il limite di velocità del cartello vale finché non è modificato o annullato da un altro segnale.|গতিসীমার সাইন যতক্ষণ না অন্য সাইন বদলায় বা শেষ করে, ততক্ষণ চলে।|Reg. art. 116.|শেষ সাইন পর্যন্ত গতি মেনে চলো।
1|Non devo mai superare il limite di velocità indicato da un segnale.|সাইনের গতিসীমা কখনোই ছাড়ানো যায় না।|Art. 142 CdS.|সীমা ছাড়ালে জরিমানা ও পয়েন্ট কাটে।
0|Il divieto di transito ai ciclomotori vieta anche il transito delle biciclette.|ছোট মোটরবাইক নিষেধ সাইন থাকলে সাইকেলও নিষেধ।|Sono veicoli diversi.|সাইকেল আলাদা সাইনে নিষেধ হয়।
1|Il segnale di senso vietato vale per tutti i veicoli.|ঢোকা নিষেধ সব গাড়ির জন্যই।|Divieto di accesso.|কোনো ব্যতিক্রম লেখা না থাকলে সবার জন্য প্রযোজ্য।
0|Il segnale di fine di tutte le prescrizioni annulla soltanto il limite di velocità.|সব নিষেধ শেষ সাইন শুধু গতিসীমা শেষ করে।|Annulla tutti i divieti precedenti.|এটা আগের সব নিষেধাজ্ঞা শেষ করে।
1|Il segnale di divieto di transito agli autocarri vieta ai camion il passaggio.|ট্রাক নিষেধ সাইনে ট্রাক যেতে পারে না।|Segnali di divieto.|যে যানের ছবি, সেটাই নিষিদ্ধ।
0|Il divieto di sorpasso vale solo in curva.|ওভারটেক নিষেধ কেবল বাঁকে প্রযোজ্য।|Vale fino al segnale di fine.|সাইন থেকে শেষ সাইন পর্যন্ত নিষেধ।
1|Nella zona a velocità limitata si deve rispettare il limite indicato.|সীমিত গতির এলাকায় সাইনের গতিসীমা মানতে হয়।|Reg. art. 135.|পুরো এলাকায় এই সীমা প্রযোজ্য।
0|Il divieto di segnalazioni acustiche vieta l'uso degli abbaglianti.|হর্ন নিষেধ সাইন হাই-বিম নিষেধ করে।|Vieta il clacson.|এটা শুধু হর্নের জন্য।
1|Il segnale di transito vietato ai pedoni vieta ai pedoni di percorrere quel tratto.|পথচারীর নিষেধ সাইনে পথচারী সেই রাস্তায় যেতে পারে না।|Segnali di divieto.|পথচারীদের জন্যও নিষেধ থাকে।
0|Un divieto con pannello 'eccetto residenti' vieta il transito anche ai residenti.|'শুধু বাসিন্দারা ছাড়া' প্যানেল থাকলে বাসিন্দাদেরও নিষেধ।|Eccezione.|eccetto মানে ছাড়া। বাসিন্দারা পারে।
1|Un divieto di sosta con pannello di rimozione forzata permette di far rimuovere il veicolo.|রিমুভাল প্যানেলসহ পার্কিং নিষেধ থাকলে গাড়ি টেনে সরানো হতে পারে।|Art. 159 CdS.|অবৈধ পার্কিং হলে কর্তৃপক্ষ গাড়ি সরাতে পারে।
## 3
1|I segnali di obbligo hanno forma circolare con fondo blu.|বাধ্যতামূলক সাইন গোল, নীল জমি।|Reg. art. 104.|নীল গোল = করতেই হবে।
0|I segnali di obbligo hanno forma triangolare con fondo blu.|বাধ্যতামূলক সাইন নীল ত্রিভুজ।|Sono circolari.|ত্রিভুজ হল বিপদ সাইন।
1|Il segnale di direzione obbligatoria a destra obbliga a svoltare a destra.|ডানে যাওয়া বাধ্যতামূলক সাইনে ডানে ঘুরতেই হবে।|Segnali di obbligo.|সোজা বা বামে যাওয়া যাবে না।
1|Il segnale di passaggio obbligatorio a sinistra impone di passare a sinistra dell'ostacolo.|বাম দিক দিয়ে যাওয়ার সাইনে বাধার বাম পাশ দিয়ে যেতে হয়।|Segnali di obbligo.|বাধাটা সাইনের তীরের উল্টো দিকে।
1|Il segnale di rotatoria obbliga a circolare in senso antiorario.|রাউন্ডঅ্যাবাউট সাইন ঘড়ির উল্টো দিকে ঘুরতে বলে।|Art. 145 CdS.|ঘড়ির কাঁটার উল্টো দিকে।
0|Il segnale di velocità minima consente di rallentare quando si vuole.|সর্বনিম্ন গতির সাইনে ইচ্ছেমতো ধীরে যাওয়া যায়।|Obbliga a tenere almeno quella velocità.|সাইনে দেওয়া গতির নিচে যাওয়া যায় না।
1|La pista ciclabile è riservata ai velocipedi.|সাইকেল লেন শুধু সাইকেলের জন্য।|Segnali di obbligo.|অন্য গাড়ি ঢুকলে জরিমানা।
0|Il segnale di percorso pedonale consente il transito dei ciclomotori.|পথচারীর পথে ছোট মোটরবাইক যেতে পারে।|Riservato ai pedoni.|শুধু পথচারীর পথ।
1|Il segnale di catene da neve obbligatorie impone di montare le catene o avere pneumatici invernali.|চেইন বাধ্যতামূলক সাইনে চেইন বা শীতের টায়ার লাগাতে হয়।|Art. 6 CdS.|না থাকলে ওই রাস্তায় যাওয়া যাবে না।
0|La velocità consigliata sul quadrato blu è un obbligo.|নীল বর্গের পরামর্শ-গতি মানা বাধ্যতামূলক।|È un consiglio.|এটা পরামর্শ। বাধ্যতা নয়, তবে মানা ভালো।
1|Il segnale di fine obbligo annulla l'obbligo precedente.|শেষ সাইন আগের বাধ্যবাধকতা বাতিল করে।|Segnali di obbligo.|কিছু সাইন "fine" দিয়ে শেষ হয়।
0|Con il segnale di direzione obbligatoria dritto posso svoltare a destra se la strada è libera.|সোজা যাওয়ার বাধ্যতায় রাস্তা ফাঁকা হলে ডানে ঘোরা যায়।|Non si può.|সাইন যা বলে, সেটাই।
1|Il segnale di strada riservata ai veicoli a motore vieta il transito delle biciclette.|মোটরযানের রাস্তায় সাইকেল যেতে পারে না।|Segnali di obbligo/indicazione.|এটা সাইকেল ও পথচারীর জন্য নিষিদ্ধ।
1|La corsia riservata agli autobus non può essere usata dagli altri veicoli (salvo eccezioni indicate).|বাস লেন অন্য গাড়ি ব্যবহার করতে পারে না (ব্যতিক্রম লেখা থাকলে ছাড়া)।|Corsia riservata.|ঢুকলে জরিমানা।
0|Il segnale di direzioni consentite a destra e a sinistra permette di andare dritto.|ডানে-বামে যাওয়া সাইনে সোজা যাওয়া যায়।|Solo destra e sinistra.|সোজা যাওয়া নিষিদ্ধ।
0|Il passaggio obbligatorio vale solo di notte.|বাধ্যতামূলক পথ শুধু রাতে প্রযোজ্য।|Vale sempre.|সবসময় প্রযোজ্য।
## 4
1|Al segnale di STOP devo sempre arrestarmi.|STOP সাইনে সবসময় থামতে হয়।|Art. 145 CdS.|কেউ না এলেও পুরো থামা চাই।
0|Al segnale di dare precedenza devo sempre fermarmi.|'আগে যেতে দাও' সাইনে সবসময় থামতে হয়।|Mi fermo solo se necessario.|প্রয়োজন হলে থামি, নইলে ধীরে চলে যেতে পারি।
1|Il triangolo con il vertice verso il basso significa dare precedenza.|নিচের দিকে ছুঁচোলো ত্রিভুজ মানে আগে যেতে দাও।|Segnali di precedenza.|এটা বিপদ সাইন নয়।
1|Il rombo giallo indica che ho il diritto di precedenza.|হলুদ রম্বস মানে আমার আগে যাওয়ার অধিকার।|Segnali di precedenza.|যতক্ষণ সাইন আছে, তুমি মূল রাস্তায়।
0|Il rombo barrato conferma il diritto di precedenza.|কাটা রম্বস আগে যাওয়ার অধিকার নিশ্চিত করে।|Indica la fine.|কাটা রম্বস অধিকার শেষ করে।
1|Il segnale di STOP ha forma ottagonale.|STOP সাইন আটকোনা।|Segnali di precedenza.|আটকোনা শুধু STOP-এর।
1|Al segnale di STOP devo fermarmi alla linea di arresto.|STOP-এ থামার দাগের আগে থামতে হয়।|Art. 145.|দাগ না থাকলে সাইনের সামনে।
0|Se al STOP non arriva nessuno posso passare senza fermarmi.|STOP-এ কেউ না এলে না থেমেই চলে যাওয়া যায়।|Arresto obbligatorio.|না থামলে জরিমানা।
1|Il preavviso di STOP avvisa che più avanti c'è un STOP.|STOP-এর আগাম সাইন বলছে সামনে STOP।|Segnali di preavviso.|আগে থেকে গতি কমাও।
1|La croce di Sant'Andrea indica un passaggio a livello a un solo binario.|সেন্ট অ্যান্ড্রুর X চিহ্ন এক লাইনের রেলক্রসিং।|Art. 147 CdS.|গেট থাকে না, নিজে দেখো।
0|La doppia croce di Sant'Andrea indica un solo binario.|দুই X মানে এক লাইন।|Indica più binari.|দুই X মানে একাধিক লাইন।
1|Nei sensi unici alternati il segnale rosso a sinistra impone di dare precedenza ai veicoli del senso opposto.|পালা করে যাওয়ার সরু জায়গায় লাল তীরের সাইনে উল্টো দিকের গাড়িকে আগে দিতে হয়।|Segnali di precedenza.|লাল তীর আমার দিকে।
1|Il segnale 'diritto di precedenza nei sensi unici alternati' mi dà la precedenza.|এই সাইনে সরু জায়গায় আমি আগে যাই।|Segnali di precedenza.|নীল তীর আমার দিকে।
1|Il segnale di intersezione con precedenza a destra avverte che i veicoli da destra hanno la precedenza.|ডানের নিয়মের সাইন বলছে ডানের গাড়ি আগে।|Art. 145.|সামনের মোড়ে সাবধান।
1|Se semaforo e segnale di precedenza sono in contrasto, vale il semaforo.|বাতি ও সাইনের কথা না মিললে বাতির কথা মানতে হয়।|Art. 43 CdS: gerarchia.|পুলিশ > বাতি > সাইন > সাধারণ নিয়ম।
0|I segnali di precedenza hanno la stessa forma dei segnali di pericolo.|আগে যাওয়ার সাইন বিপদ সাইনের মতোই দেখতে।|Forme diverse.|STOP আটকোনা, রম্বস চারকোনা, ত্রিভুজ উল্টো।
1|I segnali di precedenza sono posti prima dell'intersezione.|আগে-যাওয়ার সাইন মোড়ের আগে বসানো হয়।|Reg. art. 106.|এতে সময় পাওয়া যায়।
## 5
1|Con luce rossa devo fermarmi prima della striscia di arresto.|লাল বাতিতে থামার দাগের আগে থামতে হয়।|Art. 41 CdS.|দাগ না থাকলে বাতির সামনে।
0|Con la luce gialla fissa devo sempre passare.|হলুদ বাতিতে সবসময় যেতে হয়।|Si ferma, salvo impossibilità.|নিরাপদে থামা না গেলে তবে যাওয়া যায়।
1|La luce gialla lampeggiante impone prudenza e rispetto delle precedenze.|হলুদ ঝলক মানে সাবধান, নিয়ম মেনে চলো।|Art. 41 CdS.|বাতি নষ্ট বা রাতে এটা থাকে।
1|Una freccia verde consente di muoversi solo nella direzione indicata.|সবুজ তীর শুধু তীরের দিকে যেতে দেয়।|Art. 41.|অন্য দিকে নয়।
0|La striscia longitudinale continua può essere superata per sorpassare.|অবিচ্ছিন্ন দাগ ওভারটেকের জন্য পার করা যায়।|Non si può superare.|ধারাবাহিক দাগ পার হওয়া নিষেধ।
1|La striscia discontinua consente il sorpasso se la strada è libera.|ভাঙা দাগে ফাঁকা হলে ওভারটেক করা যায়।|Segnaletica orizzontale.|ভাঙা দাগ সীমা নয়।
1|Due strisce continue affiancate vietano di superarle.|দুটো পাশাপাশি অবিচ্ছিন্ন দাগ পার হওয়া নিষেধ।|Art. 148.|দুই দিকেই নিষেধ।
1|Sulle strisce pedonali i pedoni hanno la precedenza.|জেব্রা ক্রসিংয়ে পথচারী আগে যায়।|Art. 191 CdS.|পথচারী থাকলে থামো।
0|Davanti alle strisce pedonali devo fermarmi sempre.|জেব্রার সামনে সবসময় থামতে হয়।|Solo se ci sono pedoni.|ফাঁকা থাকলে ধীরে যাওয়া যায়।
1|La linea di margine continua indica il limite della carreggiata.|কিনারার অবিচ্ছিন্ন দাগ রাস্তার সীমা বোঝায়।|Segnaletica orizzontale.|এর বাইরে চলার জায়গা নয়।
0|Il giallo lampeggiante del semaforo significa che l'impianto è spento.|হলুদ ঝলক মানে বাতি বন্ধ।|Significa attenzione.|বাতি চালু আছে, সাবধানে যেতে বলছে।
1|Le frecce sull'asfalto indicano la direzione da seguire nella corsia.|রাস্তার ওপর তীর বলে এই লেনে কোন দিকে যেতে হবে।|Segnaletica orizzontale.|তীর মেনে চলো।
0|Con luce verde si può passare senza controllare.|সবুজ বাতিতে না দেখেই যাওয়া যায়।|Serve prudenza.|সবুজ হলেও অন্য কেউ আটকে থাকতে পারে।
1|Il semaforo rosso per una corsia vale per i veicoli di quella corsia.|লেনের লাল বাতি সেই লেনের সব গাড়ির জন্য।|Art. 41.|লেন-ভিত্তিক বাতি।
1|La striscia trasversale con triangoli indica di dare precedenza.|ত্রিভুজওয়ালা আড়াআড়ি দাগ মানে আগে যেতে দাও।|Segnaletica orizzontale.|এটা 'dare precedenza' সাইনের দাগ।
0|La segnaletica orizzontale ha valore soltanto indicativo.|রাস্তার দাগ শুধু ইঙ্গিত।|Ha valore normativo.|এটা আইনি নির্দেশ।
1|Se l'agente e il semaforo danno indicazioni diverse, vale l'agente.|পুলিশ ও বাতির নির্দেশ ভিন্ন হলে পুলিশেরটা মানতে হয়।|Art. 43 CdS.|পুলিশ সবার ওপরে।
`;
