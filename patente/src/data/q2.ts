// Domande — formato: V (1=vero, 0=falso) | italiano | bengali | riferimento italiano | perché in bengalese
// Il numero dopo ## è l'argomento UFFICIALE (1–25 del listato ministeriale A-B).
export const Q2 = `
## 2
0|I segnali di pericolo hanno forma circolare con bordo rosso.|বিপদ সংকেতের আকার গোল, লাল বর্ডার।|I segnali di pericolo sono triangolari.|বিপদ সাইন ত্রিভুজ। গোল লাল বর্ডার মানে নিষেধ।
1|Il segnale di dosso avvisa di un rialzo della strada: devo ridurre la velocità.|ঢিবির সাইন দেখলে গতি কমাতে হয়।|Segnali di pericolo.|ঢিবিতে গতি বেশি থাকলে গাড়ি লাফিয়ে উঠে নিয়ন্ত্রণ হারায়।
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
0|Il segnale di fine di tutte le prescrizioni annulla soltanto il limite di velocità.|সব নিষেধ শেষ সাইন শুধু গতিসীমা শেষ করে।|Annulla tutti i divieti precedenti.|এটা আগের সব নিষেধাজ্ঞা শেষ করে।
0|I segnali di precedenza hanno la stessa forma dei segnali di pericolo.|আগে যাওয়ার সাইন বিপদ সাইনের মতোই দেখতে।|Forme diverse.|STOP আটকোনা, রম্বস চারকোনা, ত্রিভুজ উল্টো।
1|Il conducente deve assicurarsi che i bambini siano protetti da sistemi di ritenuta adeguati.|চালককে নিশ্চিত করতে হয় বাচ্চারা উপযুক্ত সিটে বাঁধা আছে।|Art. 172 CdS.|নিজের দায়িত্ব।
0|Se vedo bambini sul bordo strada posso mantenere la velocità.|রাস্তার ধারে বাচ্চা দেখলে গতি একই রাখা যায়।|Rallentare.|অপ্রত্যাশিত।

## 7
1|Se semaforo e segnale di precedenza sono in contrasto, vale il semaforo.|বাতি ও সাইনের কথা না মিললে বাতির কথা মানতে হয়।|Art. 43 CdS: gerarchia.|পুলিশ > বাতি > সাইন > সাধারণ নিয়ম।
0|Con la luce gialla fissa devo sempre passare.|হলুদ বাতিতে সবসময় যেতে হয়।|Si ferma, salvo impossibilità.|নিরাপদে থামা না গেলে তবে যাওয়া যায়।
1|La luce gialla lampeggiante impone prudenza e rispetto delle precedenze.|হলুদ ঝলক মানে সাবধান, নিয়ম মেনে চলো।|Art. 41 CdS.|বাতি নষ্ট বা রাতে এটা থাকে।
1|Una freccia verde consente di muoversi solo nella direzione indicata.|সবুজ তীর শুধু তীরের দিকে যেতে দেয়।|Art. 41.|অন্য দিকে নয়।
0|Il giallo lampeggiante del semaforo significa che l'impianto è spento.|হলুদ ঝলক মানে বাতি বন্ধ।|Significa attenzione.|বাতি চালু আছে, সাবধানে যেতে বলছে।
0|Con luce verde si può passare senza controllare.|সবুজ বাতিতে না দেখেই যাওয়া যায়।|Serve prudenza.|সবুজ হলেও অন্য কেউ আটকে থাকতে পারে।
1|Il semaforo rosso per una corsia vale per i veicoli di quella corsia.|লেনের লাল বাতি সেই লেনের সব গাড়ির জন্য।|Art. 41.|লেন-ভিত্তিক বাতি।
1|Se l'agente e il semaforo danno indicazioni diverse, vale l'agente.|পুলিশ ও বাতির নির্দেশ ভিন্ন হলে পুলিশেরটা মানতে হয়।|Art. 43 CdS.|পুলিশ সবার ওপরে।
1|Con il semaforo spento valgono i segnali di precedenza o la precedenza a destra.|বাতি নষ্ট হলে আগে-যাওয়ার সাইন বা ডান দিকের নিয়ম চলে।|Art. 145.|সাইন না থাকলে ডানের নিয়ম।
0|Passare con il semaforo rosso non comporta decurtazione di punti.|লাল বাতিতে গেলে পয়েন্ট কাটে না।|Comporta punti.|কাটে।
0|Le biciclette non devono rispettare il semaforo.|সাইকেলকে ট্রাফিক বাতি মানতে হয় না।|Devono rispettarlo.|সবার জন্য।

## 12
1|La distanza di sicurezza deve consentire di evitare collisioni se il veicolo che precede frena.|নিরাপদ দূরত্ব এমন হতে হবে যাতে সামনের গাড়ি ব্রেক করলে ধাক্কা না লাগে।|Art. 149 CdS.|দুই সেকেন্ড নিয়ম।
0|La distanza di sicurezza dipende solo dalla velocità.|নিরাপদ দূরত্ব শুধু গতির ওপর নির্ভর করে।|Dipende anche da fondo, carico, reazione.|আবহাওয়া, রাস্তা, ক্লান্তি—সবই।
1|Aumentando la velocità aumenta lo spazio di frenatura.|গতি বাড়লে ব্রেকে থামার দূরত্ব বাড়ে।|Fisica della frenata.|সামান্য বাড়লেও অনেক বেশি।
0|Raddoppiando la velocità lo spazio di frenatura raddoppia.|গতি দ্বিগুণ হলে ব্রেক দূরত্বও দ্বিগুণ।|Quadruplica.|গতির বর্গের সমান বাড়ে, অর্থাৎ ৪ গুণ।
1|Lo spazio di arresto comprende lo spazio percorso durante il tempo di reazione.|থামার দূরত্বে প্রতিক্রিয়ার সময়ে যাওয়া পথও ধরা হয়।|Spazio di arresto.|ভাবতে ভাবতে গাড়ি এগিয়ে যায়।
0|La stanchezza non influisce sul tempo di reazione.|ক্লান্তি প্রতিক্রিয়ার সময় বাড়ায় না।|Lo aumenta.|ক্লান্ত চালক দেরিতে ব্রেক করে।
1|Su strada bagnata lo spazio di frenatura aumenta.|ভেজা রাস্তায় ব্রেক করে থামতে বেশি দূরত্ব লাগে।|Art. 141.|দূরত্ব বাড়াও।
0|La distanza di sicurezza non influisce sul rischio di incidenti.|নিরাপদ দূরত্ব দুর্ঘটনার ঝুঁকিতে প্রভাব ফেলে না।|Influisce.|অনেক ধাক্কা এতে হয়।
1|Il tamponamento è spesso causato da una distanza di sicurezza insufficiente.|পেছন থেকে ধাক্কা প্রায়ই কম দূরত্বের কারণে।|Art. 149.|২ সেকেন্ড।
1|Con la pioggia lo spazio di frenatura aumenta.|বৃষ্টিতে থামার দূরত্ব বাড়ে।|Art. 141.|দূরত্ব বাড়াও।

## 17
1|In autostrada il limite generale per le autovetture è di 130 km/h.|অটোস্ট্রাডায় গাড়ির সীমা ১৩০।|Art. 142.|সবুজ সাইন।
1|In caso di pioggia il limite in autostrada è di 110 km/h.|বৃষ্টিতে অটোস্ট্রাডায় সীমা ১১০।|Art. 142.|ভেজা রাস্তায় ব্রেক দেরিতে কাজ করে।
1|I neopatentati non possono superare i 100 km/h in autostrada.|নতুন চালক অটোস্ট্রাডায় ১০০-এর বেশি চালাতে পারবে না।|Art. 117 CdS.|প্রথম ৩ বছর।
1|In autostrada è vietata l'inversione di marcia.|অটোস্ট্রাডায় ইউ-টার্ন নিষেধ।|Art. 176 CdS.|উল্টো পথ ভয়ানক।
1|In autostrada è vietata la retromarcia.|অটোস্ট্রাডায় উল্টো গিয়ার নিষেধ।|Art. 176.|সবার গতি বেশি।
0|In autostrada possono circolare i ciclomotori.|অটোস্ট্রাডায় ছোট ইঞ্জিনের বাইক চলতে পারে।|Vietato.|কম গতির যান নিষেধ।
1|La corsia di emergenza è riservata ai soli casi di emergenza.|জরুরি লেন শুধু জরুরি অবস্থার জন্য।|Art. 176.|ফোন বা বিশ্রাম নয়।
0|In autostrada posso fermarmi sulla corsia di emergenza per telefonare.|ফোনের জন্য জরুরি লেনে থামা যায়।|Solo emergenza.|এটা নিষেধ।
1|In autostrada è vietato il transito dei pedoni.|অটোস্ট্রাডায় পথচারী নিষেধ।|Art. 175 CdS.|বিপজ্জনক।
1|Per entrare in autostrada devo usare la corsia di accelerazione.|অটোস্ট্রাডায় ঢুকতে অ্যাক্সিলারেশন লেন ব্যবহার করতে হয়।|Art. 176.|গতি তুলে ঢোকো।
0|In caso di emergenza posso attraversare lo spartitraffico a piedi.|জরুরি অবস্থায় ডিভাইডার পার হওয়া যায়।|Vietato.|খুব বিপজ্জনক।
1|In autostrada posso sostare nelle aree di servizio e nelle piazzole.|অটোস্ট্রাডায় সার্ভিস এরিয়া ও নির্ধারিত জায়গায় থামা যায়।|Art. 176.|বাকি জায়গায় নয়।
1|In autostrada non possono transitare veicoli che non raggiungono velocità minime adeguate (80 km/h).|যে গাড়ি অন্তত ৮০ কিমি গতি তুলতে পারে না তা অটোস্ট্রাডায় যেতে পারে না।|Art. 175.|ধীর গাড়ি বিপজ্জনক।
1|Un veicolo fermo su strada pubblica deve comunque essere assicurato.|রাস্তায় দাঁড়ানো গাড়িরও বিমা থাকতে হয়।|Art. 193.|পার্কিংয়েও।
1|La revisione controlla anche le emissioni dei gas di scarico.|রিভিশনে ধোঁয়ার দূষণও মাপা হয়।|Art. 80.|পরিবেশ রক্ষা।
1|L'ABS evita il bloccaggio delle ruote in frenata.|ABS ব্রেকে চাকা লক হওয়া ঠেকায়।|Sicurezza attiva.|স্টিয়ারিং কাজ করে।
1|L'ESP aiuta a evitare sbandamenti.|ESP গাড়ি স্লিপ করা ঠেকায়।|Sicurezza attiva.|বাঁকে সাহায্য করে।
0|L'ABS riduce sempre lo spazio di frenata su qualunque fondo.|ABS যেকোনো রাস্তায় সবসময় থামার দূরত্ব কমায়।|Non sempre.|ঢিলা পাথর বা বরফে কখনো বাড়েও।
1|Con l'ABS in frenata di emergenza devo premere a fondo il pedale e non rilasciarlo.|ABS থাকলে জরুরি ব্রেকে পেডাল পুরো চেপে ধরে রাখতে হয়।|Sicurezza attiva.|কাঁপুনি স্বাভাবিক।
0|In caso di guasto in autostrada posso camminare sulla carreggiata.|অটোস্ট্রাডায় গাড়ি নষ্ট হলে পিচের ওপর হাঁটা যায়।|Vietato.|গার্ড রেলের বাইরে যাও।
1|In caso di guasto devo usare le luci di emergenza e il triangolo.|গাড়ি নষ্ট হলে হ্যাজার্ড ও ত্রিভুজ ব্যবহার করতে হয়।|Art. 162.|অন্যকে সতর্ক করতে।
0|Il triangolo va posto a 5 metri dal veicolo.|ত্রিভুজ গাড়ি থেকে ৫ মিটারে বসাতে হয়।|Almeno 50 m.|কমপক্ষে ৫০ মিটার।
1|Fuori dai centri abitati devo indossare il giubbotto retroriflettente scendendo dal veicolo fermo per emergenza.|শহরের বাইরে জরুরি থেমে নামলে রিফ্লেক্টিভ জ্যাকেট পরতে হয়।|Art. 162.|দূর থেকে দেখা যায়।
1|Un carico mal sistemato può compromettere la stabilità del veicolo.|ঠিকমতো না রাখা মাল গাড়ি অস্থির করে দিতে পারে।|Art. 164 CdS.|বাঁকে বিপদ।
0|Il carico può sporgere liberamente dalla sagoma del veicolo.|মাল গাড়ির আকারের বাইরে যত খুশি বেরিয়ে থাকতে পারে।|Limiti precisi.|সীমা মানতে হয়।
1|In autostrada dopo un incidente mi porto oltre il guard rail.|অটোস্ট্রাডায় দুর্ঘটনার পর গার্ড রেলের পেছনে যেতে হয়।|Art. 176.|নিরাপদ জায়গা।
1|Un carico inutile aumenta i consumi.|অপ্রয়োজনীয় মাল তেল বেশি খরচ করায়।|Consumi.|ওজন বাড়ে।
1|Un'auto elettrica non emette gas di scarico in marcia.|ইলেকট্রিক গাড়ি চলার সময় ধোঁয়া ছাড়ে না।|Ambiente.|শব্দও কম।

## 22
0|Per i neopatentati il tasso alcolemico consentito è 0,5 g/l.|নতুন চালকের জন্য অ্যালকোহল সীমা ০.৫ গ্রাম/লিটার।|È zero.|শূন্য।
1|Il tasso alcolemico massimo consentito è 0,5 g/l.|রক্তে অ্যালকোহলের সর্বোচ্চ সীমা ০.৫ গ্রাম/লিটার।|Art. 186 CdS.|এর বেশি অপরাধ।
0|Il caffè fa passare subito gli effetti dell'alcol.|কফি খেলে অ্যালকোহলের প্রভাব তখনই কেটে যায়।|Solo il tempo.|শুধু সময় লাগে।
1|L'alcol riduce i riflessi e aumenta il tempo di reazione.|অ্যালকোহল প্রতিক্রিয়া ধীর করে।|Art. 186.|ব্রেক দেরিতে হয়।
1|L'alcol restringe il campo visivo.|অ্যালকোহল দেখার পরিধি ছোট করে।|Art. 186.|পাশের কিছু দেখা যায় না।
0|Gli effetti dell'alcol dipendono solo dalla quantità bevuta.|অ্যালকোহলের প্রভাব শুধু কতটা খেয়েছ তার ওপর নির্ভর করে।|Dipende da peso, cibo, età.|ওজন, খাবার, শরীর।
1|Rifiutarsi di sottoporsi all'etilometro è punito.|অ্যালকোহল পরীক্ষা না করালে শাস্তি।|Art. 186.|অপরাধ।
1|Guidare dopo aver assunto droghe è vietato.|মাদক নিয়ে গাড়ি চালানো নিষেধ।|Art. 187.|কঠিন শাস্তি।
0|Alcuni farmaci non influenzano mai la guida.|কোনো ওষুধ চালানোয় প্রভাব ফেলে না।|Alcuni sì.|ঘুম ঘুম ভাব।
1|Prima di guidare è bene leggere il foglietto illustrativo dei farmaci.|চালানোর আগে ওষুধের কাগজ পড়া ভালো।|Salute.|সতর্কবার্তা থাকে।
1|L'alcol dà una falsa sicurezza e porta a sottovalutare i pericoli.|অ্যালকোহল ভুল আত্মবিশ্বাস দেয়।|Art. 186.|ঝুঁকি বেশি নেয়।
0|Una doccia fredda elimina l'alcol dal sangue.|ঠান্ডা পানিতে গোসল অ্যালকোহল দূর করে।|Non è vero.|শরীর নিজে সময় নেয়।
1|Stanchezza e sonno peggiorano le prestazioni di guida.|ক্লান্তি ও ঘুম চালানোর ক্ষমতা কমায়।|Art. 141.|বিশ্রাম নাও।
1|In caso di sonnolenza devo fermarmi in un luogo sicuro.|ঘুম পেলে নিরাপদ জায়গায় থামতে হয়।|Sicurezza.|ছোট ঘুম।
1|L'alcol aumenta il rischio di incidenti.|অ্যালকোহল দুর্ঘটনার ঝুঁকি বাড়ায়।|Art. 186.|মাতাল চালক বিপদ।
1|Se i veicoli intralciano la circolazione devo spostarli, quando è sicuro.|গাড়ি রাস্তা আটকালে নিরাপদ হলে সরাতে হয়।|Art. 161.|জ্যাম ও দুর্ঘটনা বাড়ে।
1|Devo fornire i miei dati agli altri coinvolti.|জড়িত অন্যদের আমার তথ্য দিতে হয়।|Art. 189.|বিমা দাবির জন্য।
0|Se non è colpa mia posso allontanarmi.|দোষ না থাকলে চলে যাওয়া যায়।|No.|কোনো ব্যতিক্রম নেই।
0|Chi tampona è sempre incolpevole.|যে পেছন থেকে ধাক্কা দেয় সে সবসময় নির্দোষ।|Di norma responsabile.|দূরত্ব রাখার দায়িত্ব তার।
`;
