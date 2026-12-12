// 100 parti del veicolo in 4 fasi. Riga: zona3D | it | bn | controllo pratico (opzionale)
export const CAR_CH = [
  { k: "carrozzeria", it: "Carrozzeria — parte esterna", bn: "বাইরের অংশ", n: 30 },
  { k: "abitacolo", it: "Abitacolo e comandi", bn: "ভেতরে ও কন্ট্রোল", n: 35 },
  { k: "motore", it: "Vano motore", bn: "ইঞ্জিন রুম", n: 25 },
  { k: "sotto", it: "Parti sotto il veicolo", bn: "গাড়ির নিচের অংশ", n: 10 },
] as const;

const RAW = `
## carrozzeria
hood|cofano|সামনের ঢাকনা (বোনেট)|খুলে দেখো: তেল, ব্রেক অয়েল, কুল্যান্ট, ওয়াশারের পানি
body|parafango anteriore|সামনের চাকার ওপরের পাত|
bumperF|paraurti anteriore|সামনের বাম্পার|
grille|calandra|সামনের জালি (ইঞ্জিনে হাওয়া ঢোকায়)|
headlight|faro anteriore|সামনের হেডলাইট|জ্বালিয়ে দেখো: লো-বিম, হাই-বিম
headlight|freccia anteriore|সামনের ইন্ডিকেটর|
windshield|parabrezza|সামনের কাচ|ফাটল ও পরিষ্কার কি না দেখো
wiper|tergicristallo|কাচ মোছার ওয়াইপার|রাবার ছিঁড়েছে কি না দেখো
pillar|montante anteriore|সামনের কাচের পাশের থাম (A পিলার)|
roof|tetto|গাড়ির ছাদ|
door|portiera anteriore|সামনের দরজা|
handle|maniglia|দরজার হাতল|
mirror|specchietto retrovisore esterno|বাইরের আয়না|
sideGlass|finestrino|পাশের কাচ|
pillar|montante centrale|মাঝের থাম (B পিলার)|
door|portiera posteriore|পেছনের দরজা|
body|parafango posteriore|পেছনের চাকার ওপরের পাত|
rearGlass|lunotto|পেছনের কাচ|
pillar|montante posteriore|পেছনের থাম (C পিলার)|
trunk|bagagliaio|পেছনের মালের জায়গা (ডিকি)|ত্রিভুজ, জ্যাকেট, বাড়তি চাকা আছে কি দেখো
bumperR|paraurti posteriore|পেছনের বাম্পার|
taillight|fanale posteriore|পেছনের বাতি|
taillight|luce di stop|ব্রেক লাইট|ব্রেক চেপে অন্য কাউকে দেখতে বলো
plate|targa|নম্বর প্লেট|পরিষ্কার ও পড়া যায় কি না
taillight|catadiottro|পেছনের রিফ্লেক্টর (লাল)|
wheel|ruota|পুরো চাকা|ঢিলা নাট আছে কি না দেখো
wheel|cerchione|রিম (ধাতুর অংশ)|
wheel|pneumatico|টায়ার|খাঁজ ১,৬ মিমির বেশি ও চাপ ঠিক কি না
fuelcap|sportello carburante|জ্বালানির ঢাকনা|
roof|antenna|অ্যান্টেনা|
## abitacolo
steer|volante|স্টিয়ারিং|
steer|clacson|হর্ন|
steer|airbag|এয়ারব্যাগ|স্টিয়ারিং-এ বসানো, ধাক্কায় ফোলে
steer|leva delle frecce|ইন্ডিকেটরের লিভার|
steer|leva dei tergicristalli|ওয়াইপারের লিভার|
dash|cruscotto|ড্যাশবোর্ড|
dash|tachimetro|গতিমাপক|
dash|contagiri|ইঞ্জিনের ঘূর্ণন মাপক (RPM)|
dash|indicatore del carburante|তেলের মাপক|
dash|spie del cruscotto|সতর্কবাতি|ইঞ্জিন চালু করলে লাল বাতি জ্বলে কি না দেখো
pedals|pedale dell'acceleratore|অ্যাক্সিলারেটর (ডান)|
pedals|pedale del freno|ব্রেক (মাঝে)|চাপ দিলে নরম লাগলে সাবধান
pedals|pedale della frizione|ক্লাচ (বাঁয়ে)|
gear|leva del cambio|গিয়ার লিভার|
handbrake|freno a mano|হ্যান্ড ব্রেক|ঢালে রাখলে গাড়ি আটকে থাকে কি না দেখো
seat|sedile anteriore|সামনের সিট|
seat|poggiatesta|মাথা রাখার অংশ|ঘাড়ের ওপরে রাখো, মাথার পেছনে ঠিক বরাবর
seat|schienale|সিটের হেলান|
belt|cintura di sicurezza|সিটবেল্ট|সামনে-পেছনে সবার জন্য বাধ্যতামূলক
belt|pretensionatore|ধাক্কায় বেল্ট টানটান করা যন্ত্র|
seatR|sedile posteriore|পেছনের সিট|
belt|cintura posteriore|পেছনের সিটবেল্ট|
mirrorIn|specchietto interno|ভেতরের আয়না|বসেই ঠিক করো
door|alzacristalli|কাচ ওঠা-নামার যন্ত্র|
door|chiusura centralizzata|সব দরজা একসাথে বন্ধ|
dash|leva di apertura del cofano|বোনেট খোলার লিভার|
dash|apertura sportello carburante|জ্বালানির ঢাকনা খোলার লিভার|
steer|comando delle luci|বাতির নব/লিভার|
steer|comando degli abbaglianti|হাই-বিমের লিভার|
dash|climatizzatore|এসি/হিটার|
dash|sbrinatore|কাচের বরফ/কুয়াশা সরানোর বোতাম|
dash|pulsante delle quattro frecce|হ্যাজার্ড বোতাম (চার ইন্ডিকেটর)|
dash|vano portaoggetti|গ্লাভ বক্স|
pedals|tappetino|পা রাখার ম্যাট|
steer|blocchetto di avviamento|চাবি ঢোকানোর/স্টার্ট বোতাম|
## motore
engine|motore|ইঞ্জিন|
engine|blocco cilindri|সিলিন্ডার ব্লক|
engine|pistone|পিস্টন|
engine|candela|স্পার্ক প্লাগ|
engine|testata|সিলিন্ডার হেড|
engine|albero motore|ক্র্যাঙ্কশ্যাফট|
engine|cinghia di distribuzione|টাইমিং বেল্ট|ছিঁড়লে ইঞ্জিন নষ্ট
engine|cinghia dell'alternatore|অল্টারনেটরের বেল্ট|
engine|alternatore|অল্টারনেটর (ব্যাটারি চার্জ করে)|
engine|motorino di avviamento|স্টার্টার মোটর|
battery|batteria|ব্যাটারি|টার্মিনালে ময়লা বা জং আছে কি না দেখো
radiator|radiatore|রেডিয়েটর (ইঞ্জিন ঠান্ডা করে)|
radiator|ventola|রেডিয়েটরের ফ্যান|
tanks|vaschetta del liquido refrigerante|কুল্যান্টের ট্যাংক|ইঞ্জিন ঠান্ডা অবস্থায় লেভেল দেখো
tanks|tappo del radiatore|রেডিয়েটরের ঢাকনা|গরমে খুলবে না
tanks|serbatoio del liquido freni|ব্রেক অয়েল ট্যাংক|MIN-MAX এর মাঝে হতে হবে
tanks|serbatoio del lavavetri|ওয়াশারের পানির ট্যাংক|
engine|asta dell'olio|তেল মাপার কাঠি|মুছে আবার ঢুকিয়ে পড়ো
filter|filtro dell'aria|এয়ার ফিল্টার|
filter|filtro dell'olio|তেল ফিল্টার|
filter|filtro del carburante|জ্বালানি ফিল্টার|
engine|turbocompressore|টার্বো|
tanks|serbatoio del servosterzo|পাওয়ার স্টিয়ারিং-এর তেল|
battery|fusibili|ফিউজ|
battery|cavi della batteria|ব্যাটারির তার|
## sotto
exhaust|marmitta|সাইলেন্সার|
exhaust|catalizzatore|ক্যাটালাইটিক কনভার্টার (ধোঁয়া পরিষ্কার)|
exhaust|tubo di scarico|এক্সস্ট পাইপ|
brake|disco del freno|ব্রেক ডিস্ক|
brake|pastiglie dei freni|ব্রেক প্যাড|ক্ষয়ে গেলে ঘষা শব্দ হয়
brake|pinza del freno|ব্রেক ক্যালিপার|
susp|sospensione|সাসপেনশন|
susp|ammortizzatore|শক অ্যাবজর্বার|
fueltank|serbatoio del carburante|জ্বালানির ট্যাংক|
axle|semiasse|চাকায় শক্তি পাঠানোর শ্যাফট|
`;

export type Part = { id: number; ch: string; z: string; it: string; bn: string; check: string };
export const CAR: Part[] = (() => {
  const out: Part[] = []; let ch = ""; let i = 0;
  for (const raw of RAW.split("\n")) {
    const l = raw.trim(); if (!l) continue;
    if (l.startsWith("## ")) { ch = l.slice(3); continue; }
    const [z, it, bn, check] = l.split("|");
    out.push({ id: i++, ch, z, it, bn, check: (check || "").trim() });
  }
  return out;
})();
