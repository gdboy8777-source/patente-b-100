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

## সৎ তালিকা (কী বাকি / কী যাচাই হয়নি)

- ১০টি সাইনের ছবি নেই (ট্রাফিক-লাইটের রঙ, vigile-এর হাত, রাস্তার দাগ) — অ্যাপে ⚠ প্লেসহোল্ডার; **কোনো সাইন হাতে আঁকা হয়নি**।
- ৪২৩টি প্রশ্ন এই অ্যাপের জন্য লেখা, মন্ত্রণালয়ের অফিসিয়াল তালিকা নয় — [ilportaledellautomobilista.it](https://www.ilportaledellautomobilista.it/it/quiz-patente) দিয়ে মিলিয়ে নাও।
- Remotion ক্লিপ ও Playwright QA এই স্যান্ডবক্সে চালানো যায়নি (ব্রাউজার নেই); TypeScript + Remotion bundle পাস করেছে, রেন্ডার/QA প্রথমবার GitHub Actions-এ চলবে।
- গতি-সীমা, neopatentati ইত্যাদি সংখ্যা সবসময় অফিসিয়াল সূত্রে যাচাই করো (normattiva.it, L. 285/1992).
