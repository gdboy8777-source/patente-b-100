# Patente B — 100/100 (app offline in un solo file)

Italiano + সহজ বাংলা. Studio per l'esame teorico Patente B (30/30). Il risultato della build è **un solo file**: `dist/index.html` (circa 2,8 MB, nessun CDN, nessun font esterno, funziona con doppio clic da `file://`).

## Come aprire
`npm install && npm run build` → apri `dist/index.html`. Per sviluppare: `npm run dev`.

## Cosa c'è
- 8 viste: Oggi · Piano (16 giorni) · Segnali · Quiz · Parole · Il veicolo (3D) · Simulazione (3D) · Mappa mentale (+ Altro/impostazioni).
- **Segnali**: 255 voci, di cui **245 con immagine reale** (Wikimedia Commons, «Italian traffic signs»; 167 Public domain, 1 CC0, 77 CC BY-SA con crediti nell'app). Flashcard, ricerca, filtro «non riconosciuti», pronuncia (speechSynthesis), riferimento figura II (DPR 495/1992) dove noto.
- **Parole**: 228 in 9 categorie. **Veicolo**: 100 parti (30/35/25/10), 23 controlli pratici, auto 3D Three.js r150 (profili estrusi, 10 camere, taglio/cofano/esploso, tocca per identificare).
- **Simulazioni**: 20 situazioni in 8 categorie, scene 3D animate (una sola canvas WebGL), domanda + opzioni + perché + passi + articolo del CdS.
- **Quiz**: 423 domande vero/falso in 25 argomenti; simulazione 30 domande / 20:00 / ≥4 errori = bocciato / risposta vuota = errore (si possono rivedere tutte); pratica per argomento; ripasso errori.
- **Mappa mentale**: 33 nodi (8 gruppi + 25 argomenti) verde/giallo/rosso (≥80% / 55–80% / <55%), punti deboli, tabella numeri, scatole Leitner [0,1,3,7,16 giorni].
- 13 effetti sonori Web Audio (nessun mp3), on/off + volume. Progressi in `localStorage` chiave `patenteB_v1`, export/import JSON.

## Onestà: cosa manca / limiti
- Immagini mancanti (10): Luce rossa, Luce gialla fissa, Luce verde, Luce gialla lampeggiante, Freccia verde, Agente con braccio alzato, Striscia continua, Striscia discontinua, Doppia striscia continua, Striscia continua affiancata a discontinua — segnaposto ⚠, **nessun segnale è stato disegnato a mano**.
- Le 423 domande sono **scritte per questa app** (non sono l'elenco ufficiale del Ministero, che ha migliaia di quesiti): verifica sul portale ufficiale. Le risposte vanno controllate con il Codice della Strada (normattiva.it).
- Il modello 3D dell'auto raggruppa più parti nello stesso oggetto (39 zone per 100 parti): toccando un oggetto si vedono tutte le parti collegate.
- Le scene 3D sono schematiche (simbolo dei segnali 3D semplificati, non sono le immagini ufficiali).
- Video Remotion: progetto in `../patente-video/` (9 composizioni S3-*, scene deterministiche con `SimScene.renderAt`). **Non sono stati renderizzati in locale** (nessun browser nel sandbox): il rendering gira su GitHub Actions (`render-videos.yml`). Build Python/`driving/` non usata (qui Vite + `vite-plugin-singlefile`; script di scarico in `tools/`).
- QA Playwright (`npm run qa`, `qa/qa.mjs`) scritto ma eseguito solo su GitHub Actions (`ci.yml`) — nel sandbox di sviluppo Chromium non si avvia.
- Test automatici eseguiti (Playwright, 390×844, 360×740, 1280×900): 9 viste senza errori, scrollWidth = innerWidth, simulazione da 30 domande completata, auto 3D (10 viste, strumenti, click su parte), 20 scene caricate.
- Valori aggiornati da verificare sempre alle fonti ufficiali (limiti di velocità, neopatentati, ecc.).

## Fonti
Vedi `patente-B-master-plan.md` e la scheda «Altro» dell'app.
