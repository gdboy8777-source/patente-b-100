# Patente B 100/100 — Italiano + বাংলা

Patente B (teoria) এর জন্য সম্পূর্ণ অফলাইন স্টাডি অ্যাপ — **একটাই HTML ফাইল**, ইন্টারনেট/CDN ছাড়া, ফোনে চলে।
Spec: [`originals/instructions-ultra-prompt.txt`](originals/instructions-ultra-prompt.txt) (Google Doc "ULTRA PROMPT" এর কপি).

## কী কোথায়

| পথ | কী |
|---|---|
| `patente/` | মূল অ্যাপ (Vite + React + Three.js r150 → `vite-plugin-singlefile`). `npm run build` → `dist/index.html` |
| `public/patente-B-100.html` | বিল্ড করা **ডেলিভারেবল** (≈2.8 MB). ডাবল-ক্লিক করলেই চলে |
| `patente/patente-B-master-plan.md` | সিলেবাস, ২২৮ শব্দ, ১০০ অংশ, ২০ পরিস্থিতি, সূত্র |
| `patente/qa/qa.mjs` | Playwright QA (৩৬০/৩৯০/১২৮০ px, ৯টি ভিউ, ৩০ প্রশ্নের পুরো মক, localStorage) |
| `patente/tools/` | Wikimedia Commons থেকে সাইন নামানোর স্ক্রিপ্ট (শুধু অফিসিয়াল/PD/CC আর্টওয়ার্ক) |
| `patente-video/` | Remotion — ৯টি 3D ক্লিপ (`S3-Incrocio`, `S3-Stop`, `S3-Semaforo`, `S3-Rotatoria`, `S3-Sorpasso`, `S3-Ciclista`, `S3-Pioggia`, `S3-Incidente`, `S3-Highway`) |
| `originals/` | তোমার দেওয়া মূল ফাইল: অ্যাপের ZIP + নির্দেশনা ডকুমেন্ট (docx/txt) |
| `src/` (Next.js) | পাতলা হোস্ট: `/` → `/patente-B-100.html`, `/api/health` |
| `.github/workflows/` | সব ভারী কাজ GitHub-এ (নিচে) |

## GitHub Actions (remote কাজ)

| Workflow | কখন | কী করে |
|---|---|---|
| `ci.yml` | প্রতি push/PR | typecheck → build → size < 6 MB → Playwright QA → `patente-B-100.html` artifact |
| `render-videos.yml` | manual / tag `v*` / video কোড বদলালে | ৯টি Remotion ক্লিপ আলাদা job-এ রেন্ডার (swangle WebGL, 1920×1080) → artifact; tag হলে Release-এ MP4 + HTML |
| `refresh-signs.yml` | manual | Commons থেকে সাইন আবার নামায় → `signs_out.json` artifact |
| `backup.yml` | প্রতি রবিবার | git bundle + zip snapshot (৯০ দিন) |

Release বানাতে: `git tag v1.0.0 && git push --tags`.

## লোকালি

```bash
cd patente && npm ci && npm run dev          # ডেভ
cd patente && npm run build && cp dist/index.html ../public/patente-B-100.html
cd patente-video && npm ci && npm run studio # Remotion Studio (লোকালে ব্রাউজার লাগবে)
```

## নতুন যোগ হলো (v2)

- **Drill intelligente** (কুইজ → স্মার্ট ড্রিল): আগে ভুল প্রশ্ন → তারপর লাল argomento → তারপর Leitner-এ মেয়াদোত্তীর্ণ কার্ড → শেষে নতুন প্রশ্ন। ১০/২০/৩০টি বেছে নেওয়া যায়।
- **প্রশ্ন-গ্রিড**: মক ও প্র্যাকটিসে ১–৩০ নম্বরের গ্রিড—যেকোনো প্রশ্নে লাফ দেওয়া যায় (আসল পরীক্ষার মডেলের মতোই সব প্রশ্ন দেখা/বদলানো যায়)।
- **ফলাফলে বিস্তারিত**: কত সময় লাগল + **কোন argomento-তে কয়টি ভুল** (লাল তালিকা) + **"রিফাই আই এরররি"** — শুধু ভুলগুলো দিয়ে সঙ্গে সঙ্গে নতুন রাউন্ড।
- **ব্যাকলগ ঠিক**: "Da ripassare oggi" এখন শুধু সত্যিকারের মেয়াদোত্তীর্ণ কার্ড গোনে (আগে ভুল কী-এর কারণে সংখ্যা ফুলে যেত), আর এক ক্লিকে সেই প্রশ্নগুলো দিয়ে ড্রিল শুরু হয়।
- **argomento 8 (Segnali di indicazione)**: ১টি থেকে **১০টি** প্রশ্ন; argomento 13-এ আরও ৩টি। মোট এখন **৪৩৭টি প্রশ্ন** (id অপরিবর্তিত, তাই পুরনো অগ্রগতি নষ্ট হয় না)।

- **ব্যাখ্যা**: সব **৪৩৪টি** প্রশ্নের বাংলা ব্যাখ্যা এখন **৩–৪ বাক্যের সহজ বাংলায়** লেখা (গড়ে ~১৫০ অক্ষর), প্রতিটিতে *কেন ঠিক/কেন ভুল* + ব্যবহারিক পরামর্শ। italiano আইন-রেফারেন্স আলাদা `ref` ঘরে।

## সৎ তালিকা (কী বাকি / কী যাচাই হয়নি)

- **১০টি সাইনের ছবি নেই** (সেমাফোরের রঙ, vigile-এর হাত, ৪টি রাস্তার দাগ) — অ্যাপে ⚠ প্লেসহোল্ডার, **কোনো সাইন হাতে আঁকা হয়নি**। Commons-এ শুধু অ্যানিমেটেড GIF (৫০০×১০০০ ফ্রেম) পাওয়া যায়, তাই আলাদা ছবি বসানো হয়নি।
- **১,২০৩টি প্রশ্ন** (মন্ত্রণালয়ের ৭,০২০-এর ১২%), ২৫টি অফিসিয়াল argomento-তে **প্রতিটি টপিকে সরকারি ওজনের অনুপাতে (Spearman ρ ০.৬৭)** — কোনো টপিক আর ফাঁকা নয়। অফিসিয়াল প্রশ্নব্যাংক নয়; টপিক-ক্লাসিফিকেশন কীওয়ার্ড-ভিত্তিক, হাতে পুরোটা যাচাই করা হয়নি।
- Remotion ক্লিপ ও Playwright QA এই স্যান্ডবক্সে **স্থানীয়ভাবে চালানো গেছে** (৩৬০/৩৯০/১২৮০ px, ৯ ভিউ, ৩০ প্রশ্নের মক — ০ এরর), কিন্তু রেন্ডার করা MP4 এখনো Release-এ দেওয়া হয়নি।
- গতি-সীমা, neopatentati (১০৫ kW / ৭৫ kW/t) ইত্যাদি সংখ্যা normattiva.it / L. 285/1992 দিয়ে যাচাই করা; DSA +৪০ মিনিট, ৩০ প্রশ্ন/২০ মিনিট/৩ ভুল — MIT circolare 38460/2021 অনুযায়ী।
- **অ্যাপটি অফিসিয়াল নয়**, ilportaledellautomobilista.it-এর প্রশ্নব্যাংকের বিকল্প নয় — আসল পরীক্ষার আগে সেখানেও মক দাও।

- **66 domande con figura** (5 per ogni simulazione d'esame, come nel listato ufficiale): il segnale reale compare sopra l'affermazione, formato `vis|ita|ben|ref|why|idSegnale`.

## Maestro Pizza — lezioni animate (Remotion) + guida

- **7 lezioni in motion graphics** costruite con **Remotion** (`src/motion/`): Benvenuto, L'esame, Il piano 16 giorni, Vero o falso, Simulazione 3D, Il giorno X, 30/30. Riprodotte in-app con `@remotion/player` (30 fps, 960×540).
- **Maestro Pizza**: personaggio-maestro (una pizza con il cappello da chef), disegnato in SVG e animato — parla, indica, sbatte le palpebre, ti guarda.
- **Rompighiaccio (quarta parete)**: dentro l'app il personaggio commenta **i tuoi dati reali** (`src/lib/coach.ts`): errori in coda, tema rosso, ripassi scaduti, ultimo mock. Ogni consiglio ha un pulsante che porta subito all'azione.
