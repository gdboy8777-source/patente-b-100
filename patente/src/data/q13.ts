// Domande — batch aggiuntivo. Formato: V (1=vero, 0=falso) | italiano | bengali | riferimento italiano | perché in bengalese
// Il numero dopo ## è l'argomento ufficiale (1–25). Gli id delle domande precedenti non cambiano.
export const Q13 = `
## 23
1|L'assicurazione RCA è obbligatoria anche per i ciclomotori.|মোপেড/সাইক্লোমোটরের জন্যও RCA বীমা বাধ্যতামূলক।|Art. 193 CdS|যানবাহন চালাতে হলে বীমা লাগে—সাইকেল ছাড়া প্রায় সব যানে; না থাকলে জরিমানা।
1|Il contrassegno di assicurazione non è più obbligatorio esporlo, ma la copertura deve essere valida.|বীমার কাগজ কাচে দেখানো এখন বাধ্যতামূলক নয়, তবে বীমা বৈধ থাকতেই হবে।|Art. 193 CdS|পুলিশ ডেটাবেসে যাচাই করে; তাই ‘কাগজ নেই তাই বীমা নেই’ ভাবা ভুল।
0|In caso di incidente con colpa la RCA non paga nulla.|নিজের দোষে দুর্ঘটনা ঘটলেও RCA কিছুই দেয় না—এটা ভুল।|Art. 144 CAP|নিজের দোষে অন্যের ক্ষতি হলে RCA ক্ষতিপূরণ দেয়; শুধু নিজের গাড়ির ক্ষতি কভার হয় না।
1|La constatazione amichevole accelera il risarcimento danni.|বন্ধুত্বপূর্ণ বিবৃতি (CAI) ক্ষতিপূরণ দ্রুত করে।|Art. 143 CAP|দুই পক্ষের স্বাক্ষরিত ফর্ম বীমা কোম্পানিকে ঘটনার স্পষ্ট ছবি দেয়; ঝামেলা ও সময় কমে।
1|Il massimale della polizza RCA può essere integrato con una polizza aggiuntiva.|RCA-র সীমা অতিরিক্ত পলিসি দিয়ে বাড়ানো যায়।|Art. 144 CAP|বড় দুর্ঘটনায় ক্ষতি সীমা ছাড়ালে নিজে গুনতে হয়; তাই বাড়তি কভার নেওয়া বুদ্ধিমানের কাজ।
1|La responsabilità civile riguarda l'obbligo di risarcire i danni causati ad altri.|সিভিল দায় মানে অন্যের ক্ষতি পূরণের বাধ্যবাধকতা।|Art. 2043 Codice Civile|ক্ষতি করলে টাকা দিয়ে পূরণ করতে হয়; বীমা এই দায়ের বিরুদ্ধে সুরক্ষা।
0|La responsabilità penale si risolve solo con un pagamento in denaro.|ফৌজদারি দায় শুধু টাকা দিয়ে মিটে যায়—এটা ভুল।|Art. 589 Codice Penale|গুরুতর অপরাধে জেল, লাইসেন্স বাতিল ইত্যাদি শাস্তি হয়; টাকা দিয়ে ফৌজদারি মামলা মেটানো যায় না।
1|In caso di incidente con danni a cose e persone è utile compilare il modulo CAI solo se non ci sono feriti.|আহত না থাকলে (শুধু সম্পত্তির ক্ষতি) CAI ফর্ম পূরণ করা যায়।|Art. 143 CAP|আহত থাকলে পুলিশ ডাকতে হয় ও তদন্ত হয়; CAI শুধু ছোটখাটো ক্ষতির জন্য।
1|Il proprietario del veicolo è responsabile se lo affida a persona senza patente.|লাইসেন্সহীন ব্যক্তিকে গাড়ি দিলে মালিকও দায়ী।|Art. 116 CdS|মালিকের দায়িত্ব যোগ্য চালককে গাড়ি দেওয়া; নইলে জরিমানা ও ক্ষতিপূরণের দায়।
1|La RCA non copre le spese per le lesioni riportate dal conducente responsabile dell'incidente.|নিজের দোষে আহত চালকের চিকিৎসা খরচ RCA দেয় না।|Art. 144 CAP|RCA অন্যের ক্ষতি দেয়; নিজের জন্য আলাদা দুর্ঘটনা-বীমা (infortuni conducente) লাগে।

## 24
1|Mantenere una guida fluida e costante riduce i consumi.|মসৃণ ও সমান গতিতে চালালে জ্বালানি কম লাগে।|Art. 102 CdS|বারবার ত্বরণ-ব্রেক জ্বালানি খায়; শহরে সমান গতিই সবচেয়ে সাশ্রয়ী।
1|Il corretto gonfiaggio dei pneumatici riduce il consumo di carburante.|সঠিক টায়ার-চাপ জ্বালানি কমায়।|Art. 79 CdS|কম চাপে ঘর্ষণ বাড়ে ও ইঞ্জিনকে বেশি জোর দিতে হয়; নিয়মিত চাপ মাপলে জ্বালানি বাঁচে।
1|La manutenzione regolare del motore riduce le emissioni inquinanti.|নিয়মিত ইঞ্জিন সার্ভিসিং দূষণ কমায়।|Art. 102 CdS|ফিল্টার, প্লাগ ও ক্যাটালিটিক ঠিক থাকলে দহন পরিষ্কার হয়—ধোঁয়া ও দূষণ কমে।
1|Il catalizzatore trasforma parte dei gas nocivi in sostanze meno dannose.|ক্যাটালাইজার ক্ষতিকর গ্যাসকে কম ক্ষতিকর পদার্থে বদলায়।|Art. 155 CdS|CO, NOx ও হাইড্রোকার্বন কমে; ক্যাটালাইজার নষ্ট হলে দূষণ বহুগুণ বাড়ে ও পরিদর্শনে ব্যর্থ।
1|Il particolato emesso dai motori diesel è dannoso per la salute.|ডিজেল ইঞ্জিনের নির্গত পার্টিকুলেট স্বাস্থ্যের জন্য ক্ষতিকর।|Art. 155 CdS|সূক্ষ্ম কণা ফুসফুসে গিয়ে শ্বাসকষ্ট ও হৃদরোগের ঝুঁকি বাড়ায়; DPF ফিল্টার এটা কমায়।
0|L'auto elettrica emette gas di scarico quando va veloce.|বৈদ্যুতিক গাড়ি বেশি গতিতে গেলে ধোঁয়া ছাড়ে—এটা ভুল।|Art. 155 CdS|বৈদ্যুতিক গাড়ির কোনো চিমনি বা ধোঁয়া নেই; তবে চার্জ করা বিদ্যুতের উৎপাদনে নির্গমন হতে পারে।
1|Spegnere il motore durante le soste prolungate riduce inquinamento e consumi.|দীর্ঘ বিরতিতে ইঞ্জিন বন্ধ রাখলে দূষণ ও জ্বালানি কমে।|Art. 155 CdS|দাঁড়িয়ে ইঞ্জিন চালালে শুধু জ্বালানি পুড়ে—কোনো কাজ হয় না; বন্ধ রাখাই লাভজনক।
1|Ridurre il peso inutile trasportato a bordo aiuta a risparmiare carburante.|অপ্রয়োজনীয় ওজন কমালে জ্বালানি বাঁচে।|Art. 102 CdS|ভারী গাড়িকে ত্বরান্বিত করতে বেশি শক্তি লাগে; ছাদের র‍্যাক ও বাড়তি বোঝা নামালে খরচ কমে।
1|Usare il climatizzatore con moderazione riduce i consumi.|এয়ার কন্ডিশনার সংযত ব্যবহারে জ্বালানি কম লাগে।|Art. 102 CdS|এসি ইঞ্জিনের শক্তি খায়—বিশেষত শহরে; মাঝেমধ্যে বন্ধ রাখলে জ্বালানি সাশ্রয় হয়।
0|L'olio esausto può essere gettato nella rete fognaria.|ব্যবহৃত তেল নর্দমায় ফেলা যায়—এটা ভুল।|Art. 137 Dlgs 152/2006|এক লিটার তেল লক্ষ লিটার পানি দূষিত করে; তাই অনুমোদিত কেন্দ্রে জমা দিতে হয়।
1|Rispettare i limiti di velocità riduce anche le emissioni.|গতি সীমা মানলে নির্গমনও কমে।|Art. 142 CdS|অতিরিক্ত গতিতে বাতাসের বাধা বাড়ে ও জ্বালানি বেশি লাগে; সমান ও মাঝারি গতিতে দূষণ কম।
1|Le polveri sottili PM10 sono prodotte anche dal traffico veicolare.|PM10 সূক্ষ্ম কণা যানবাহনের চলাচল থেকেও তৈরি হয়।|Art. 155 CdS|ব্রেক ও টায়ারের ক্ষয় এবং ডিজেল নির্গমন—সবই PM10 বাড়ায়; কম গাড়ি = কম দূষণ।

## 25
1|Il liquido di raffreddamento va controllato a motore freddo.|কুল্যান্ট (ঠান্ডা করার তরল) ঠান্ডা ইঞ্জিনে দেখতে হবে।|Art. 79 CdS|গরম ইঞ্জিনে ঢাকনা খুললে ফুটন্ত পানি ছিটকে পোড়া লাগে; তাই ঠান্ডা হওয়ার পর দেখো।
1|Le pastiglie dei freni vanno sostituite quando sono consumate.|ব্রেক প্যাড ক্ষয়ে গেলে বদলাতে হবে।|Art. 79 CdS|ক্ষয়প্রাপ্ত প্যাডে ব্রেক শক্তি কমে ও থামার দূরত্ব বাড়ে; শব্দ হলে দ্রুত সার্ভিসে যাও।
1|Il livello del liquido lavavetri va rabboccato regolarmente.|উইন্ডস্ক্রিন ওয়াশারের তরল নিয়মিত ভরতে হবে।|Art. 79 CdS|কাদা বা পোকামাকড়ে কাচ নোংরা হলে দেখা কমে; ওয়াশার ছাড়া পরিষ্কার করা কঠিন।
0|Gli pneumatici invernali possono essere usati tutta l'estate senza problemi.|শীতকালীন টায়ার গোটা গ্রীষ্মে সমস্যা ছাড়া ব্যবহার করা যায়—এটা ভুল।|Art. 6 CdS|গরমে নরম মিশ্রণ দ্রুত ক্ষয় হয় ও জ্বালানি বাড়ে; সময় অনুযায়ী সঠিক টায়ার ব্যবহার করো।
1|Un paraurti danneggiato può ridurre la protezione in caso di urto.|ভাঙা বাম্পার ধাক্কায় সুরক্ষা কমিয়ে দেয়।|Art. 79 CdS|বাম্পার শক্তি শোষণ করে; ক্ষতিগ্রস্ত হলে ধাক্কার ধাক্কা সরাসরি গাড়ির গায়ে লাগে।
1|La batteria scarica può impedire l'avviamento del motore.|ব্যাটারি দুর্বল হলে ইঞ্জিন স্টার্ট না-ও হতে পারে।|Art. 79 CdS|ঠান্ডায় ব্যাটারির ক্ষমতা কমে; স্টার্ট ধীর হলে ব্যাটারি পরীক্ষা করাও।
1|Lo sterzo deve essere controllato se si avvertono vibrazioni.|স্টিয়ারিংয়ে কম্পন অনুভব হলে তা পরীক্ষা করতে হবে।|Art. 79 CdS|কম্পন সাধারণত চাকার ব্যালান্স বা সাসপেনশনের সমস্যা বোঝায়; অবহেলা করলে টায়ার ও নিয়ন্ত্রণে ঝুঁকি।
1|La profondità del battistrada si misura con l'apposito strumento o gli indicatori di usura.|টায়ারের খাঁজের গভীরতা নির্দিষ্ট যন্ত্র বা ‘wear indicator’ দিয়ে মাপা হয়।|Art. 237 Reg. CdS|সীমার কম হলে টায়ার বদলাতে হবে; ১.৬ মিমি আইনি ন্যূনতম।
0|Un'auto con ammortizzatori scarichi tiene meglio la strada.|ক্ষয়প্রাপ্ত শক-অ্যাবজরবারযুক্ত গাড়ি রাস্তা ভালো ধরে—এটা ভুল।|Art. 79 CdS|ক্ষয়প্রাপ্ত অ্যাবজরবারে গাড়ি দোলে, টায়ার রাস্তায় ঠিকভাবে লেগে থাকে না; ব্রেকিং দূরত্ব বাড়ে।
1|Il filtro dell'olio va sostituito insieme all'olio motore.|ইঞ্জিনের তেল বদলানোর সাথে তেল-ফিল্টারও বদলাতে হয়।|Art. 79 CdS|পুরনো ফিল্টারে ময়লা জমে নতুন তেল দ্রুত নষ্ট করে; তাই দুটো একসাথে বদলানো নিয়ম।
1|Il paraolio o le guarnizioni danneggiate possono causare perdite d'olio.|সিল/গ্যাসকেট নষ্ট হলে তেল লিক হতে পারে।|Art. 79 CdS|তেল কমে গেলে ইঞ্জিন ক্ষয় হয় ও মাটিতে দূষণ ছড়ায়; লিক দেখলে দ্রুত সারাই করাও।
1|La cinghia di distribuzione va sostituita secondo gli intervalli indicati dal costruttore.|টাইমিং বেল্ট প্রস্তুতকারকের নির্দিষ্ট কিলোমিটারে বদলাতে হয়।|Art. 79 CdS|বেল্ট ছিঁড়লে ইঞ্জিন মারাত্মক ক্ষতিগ্রস্ত হয় ও চলন্ত গাড়ি থেমে যায়—বড় দুর্ঘটনার ঝুঁকি।
`;
