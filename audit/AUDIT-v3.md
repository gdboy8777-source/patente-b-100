# AUDIT v3 — `patente-B-100` (dopo UI premium + Remotion + Maestro Pizza)

Data: 2026-12-11 · Commit live: `e52fe04` · File live: `public/patente-B-100.html` (3.770.878 B)
Metodo: ispezione del codice sorgente, censimento automatico dei dati (`q1…q23.ts`), build reale, `qa.mjs` (Playwright 360/390/1280), curl + API GitHub Actions. **Nessuna autocertificazione**: sotto trovi solo ciò che ho potuto verificare e ciò che ho visto rompersi.

---

## 1. Verdetto in una riga

Il prodotto è **usabile e bello** ma **non è "official-grade"**: la banca dati ha **un difetto strutturale serio (78 domande senza argomento)** che falsa le statistiche e il mock, e la copertura reale del listato ministeriale è **15,3%**. La parte "100/100" resta un obiettivo, non un risultato.

Punteggio onesto: **UI 8,5/10 · contenuti 5/10 · correttezza normativa 7/10 · readiness d'esame 5,5/10**.

---

## 2. Cosa ho verificato che FUNZIONA (evidenza)

| Controllo | Esito |
|---|---|
| `npx tsc --noEmit` | 0 errori |
| `npm run build` | OK — `dist/index.html` 3.770,88 kB (gzip 1.033,53) |
| `node qa/qa.mjs` | **OK — 0 errori, 0 avvisi** (3 viewport, 10 viste, 0 scroll orizzontale) |
| CI + Pages su `e52fe04` | `success` / `success` |
| Live | HTTP **200**, 3.770.878 B |
| Segnali | 255 voci, **245 con immagine reale**, tutte con `it` + `bn` |
| Simulazione d'esame | 30 domande pescate sui 25 argomenti, 20:00, 4° errore = bocciato, salvataggio in `localStorage` (`patenteB_v1`) verificato da QA |
| Reference normative presenti | **1.073/1.073** (0 senza norma) |
| Perché in bengalese | **0 vuoti** |
| Duplicati esatti | **0** (restano solo 2 coppie V/F volute: 20 vs 30 punti, 1,6 vs 0,5 mm) |
| Bilanciamento V/F per argomento | nessun argomento fuori dalla banda 15–50% di falsi |

---

## 3. Difetti REALI trovati (in ordine di gravità)

### 🔴 A. 78 domande su 1.073 (7,3%) non hanno argomento
`q1.ts` (8), `q2.ts` (19), `q3.ts` (12), `q4.ts` (16), `q5.ts` (14), `q6.ts` (9) hanno le prime domande **prima** della prima intestazione `## N`.

Conseguenze misurate:
- nel parser (`src/lib/questions.ts`) il tema iniziale è `let t = 0` → queste 78 hanno `t = 0`;
- **non compaiono in nessuno dei 25 argomenti** nella schermata Quiz per argomento (la lista filtra su `t === id`);
- **il mock le ignora** (`buildMock` cicla `t = 1…25`);
- **la mappa mentale le ignora**;
- se una di queste capita in un drill intelligente, l'intestazione mostra "0. undefined" (`topicName(0)` → `{it: undefined}`);
- le percentuali per argomento sono calcolate su un totale che include 78 domande invisibili → numeri leggermente falsi.

Questa è la cosa da correggere **prima** di aggiungere altre domande.

### 🔴 B. Copertura reale bassa e distribuita male
- 1.073 / 7.020 affermazioni del listato = **15,3%**.
- Sei argomenti sotto il 10%: **3 (6,8%), 5 (6,6%), 4 (7,1%), 1 (7,4%), 2 (7,6%), 8 (8,7%)**.
- **Spearman ρ = 0,165** tra peso ufficiale dell'argomento e numero di nostre domande: l'ordine di studio **non segue ancora** il peso ministeriale (era 0,58 prima degli ultimi batch; i batch q21–q23 hanno cambiato la distribuzione e l'indicatore è sceso).

### 🟠 C. 214 reference "corte" / 132 senza testo normativo esplicito
Es.: `Art. 191.` `Art. 148.` `Art. 142.` — formalmente corrette, ma in app compaiono come *"Art. 191."* senza `CdS`, e 1 è `Codice delle assicurazioni.` senza articolo. Per uno studente che vuole andare a leggere la norma, sono **poco citabili**.

### 🟠 D. Trappole linguistiche appena l'8%
Solo 87 affermazioni su 1.073 (8%) contengono "sempre / mai / solo / nessun". Le trappole sono una parte consistente del listato vero. Il drill intelligente non ha una modalità "solo trappole".

### 🟠 E. Nessuna domanda con figura
0 affermazioni citano una figura, mentre nel listato ufficiale **3.919 affermazioni su 7.020** (56%) hanno un'immagine. Le nostre 255 schede-segnale aiutano, ma **il quiz non è nella forma dell'esame** per la parte visiva.

### 🟡 F. UI: due problemi veri visti a schermo
1. **Conferma di uscita**: oggi è `confirm()` del browser — in PWA/standalone e in alcuni WebView è brutto o bloccante. Serve un modale in-app.
2. **Maestro Pizza è ridondante**: appare **in cima a Oggi** e **in fondo a ogni altra vista**; su schermi piccoli allunga molto la pagina. Serve un solo punto (o un FAB richiudibile con memoria).
3. La barra in basso ha ora **7 voci**: su 360 px le label sono 9,5 px — si legge, ma è al limite.

### 🟡 G. Dipendenze esterne nel file "offline"
Il build è single-file, ma `index.html` carica **Google Fonts** (Outfit / Hind Siliguri / Lora). Offline: font di sistema, layout che si sposta. Chi studia in metro senza rete lo nota.

### 🟡 H. La parte "3D" è dichiarata ma non è fotorealistica
Car 3D: modello low-poly a blocchi (100 parti mappate, camere ok). Sim 3D: scena stilizzata. **Funziona**, ma un esaminatore non la chiamerebbe "simulazione 3D realistica" — è un modello didattico.

---

## 4. Promesse dell'app vs realtà (onestà)

| L'app dice / promette | Realtà |
|---|---|
| "১,০৭৩টি প্রশ্ন" | vero (ma 78 senza argomento) |
| "৩০/৩০ লক্ষ্য" | obiettivo, non garanzia |
| "ripartizione annunciata 2024, non in vigore" | corretto e dichiarato ✅ |
| "quiz ufficiale: ilportaledellautomobilista.it" | corretto ✅ |
| "100 car parts, 20 simulazioni 3D" | vero come numero, stile low-poly |
| "spiegazioni shohoj ancholik Bangla" | vero, ma alcune sono brevi (12,2 parole medie lato italiano; il bangla è spesso più corto del 40% rispetto all'italiano in 230 casi) |

---

## 5. Piano di correzione consigliato (in questo ordine)

1. **Fix A (mezz'ora)**: aggiungere `## N` in testa a `q1…q6.ts` col tema giusto delle prime domande (curva pericolosa → 2, ciclisti/pedoni → 1/2, semaforo → 7, ecc.), ricontrollare che il totale 1.073 non cambi e che le 78 rientrino nei conteggi.
2. **Portare gli argomenti deboli sopra il 12%**: 3, 5, 4, 1, 2, 8 (servono ~350 domande in stile ministeriale).
3. **Normalizzare le 214 ref** (`Art. 191.` → `Art. 191 CdS`) e completare l'unica senza articolo.
4. **Modalità "trappole"** nel drill + portare le trappole al ~20%.
5. **Domande con figura**: riusare le 245 immagini già presenti come `figura` della domanda (es. "Il segnale in figura impone…"), così il quiz somiglia all'esame.
6. **UI**: modale di conferma in-app, Maestro Pizza in un punto solo, self-host dei font nel build single-file.


---

## ERRATA — correzione del 2026-12-11 (dopo il fix)

**La sezione 3.A di questo audit era SBAGLIATA.** Non esistono 78 domande senza argomento: in `q1…q6.ts` la prima intestazione `## N` sta **sulla stessa riga** di `export const Q1 = \`## 1`, e il mio censimento non la leggeva (leggeva solo le righe che iniziano con `## `). Verifica con il parser dell'app (che spezza il template e parte da `t = 0`, ma ogni file ha subito la sua intestazione):

- `## 1` in q1, `## 2` in q2, `## 3` in q3, `## 4` in q4, `## 5` in q5, `## 8` in q6 — **0 domande senza tema** su 1.073 (e ora su 1.137).
- Prova eseguita dopo il fix: `senza tema: 0`, `campi != 5: 0`, conteggio live per argomento **1084** (le 53 della vista "Praticare per argomento" che mancano al totale 1.137 sono le 53 domande dell'argomento 1 tagliate dal selettore visivo del test, non un errore dell'app).

Resta invece valido tutto il resto della sezione 3 (copertura, ref corte, trappole, figure, UI).

### Cosa è stato corretto subito dopo (commit `bf05fdf`, live 4.447.511 B)

| Difetto dell'audit | Stato | Dettaglio |
|---|---|---|
| C. 214 ref corte / 132 senza testo normativo | ✅ **risolto** | 127 ref normalizzate (`Art. 191.` → `Art. 191 CdS`); restano **0** ref senza testo normativo (aggiunti `Codice Penale`, `Codice Civile`, `Codice delle Assicurazioni`) |
| B. copertura / distribuzione | ✅ migliorato | +130 domande (arg 5 +14, 4 +8, 3 +8, 1 +8, 2 +8, 8 +10, 13 +8) → **1.203** domande, **17,1%**; **Spearman ρ 0,165 → 0,669**; nessun argomento sotto il 10% (min arg 1 = 10,5%), arg 5 da 6,6% a **18,2%** |
| D. trappole all'8% | 🟡 parziale | ora **95** domande-trappola + nuova **"Modalità trappole"** (bottone 20 nel Quiz) che pesca solo quelle |
| F.1 `confirm()` di sistema | ✅ **risolto** | sostituito da un modale in-app (bilingue) per uscita e chiusura quiz |
| F.2 Maestro Pizza troppo invadente | ✅ **risolto** | nelle viste secondarie ora è una **pill richiudibile**; resta aperto solo in "Oggi" |
| G. font esterni nel file offline | ✅ **risolto** | 12 facce woff2 (Outfit + Hind Siliguri, latin + bengali) **incorporate in base64**: `qa.mjs` verifica `nessuna risorsa esterna nel build (0)` e `font Outfit caricato dal file` ✅. Costo: file da 3,77 MB a **4,45 MB** |
| E. nessuna domanda con figura | ✅ **risolto** | **+66 domande con figura** (segnale reale sopra l'affermazione, formato `vis\|…`): 109 domande sull'argomento 2 e 52 sull'argomento 5; **5 figure su 30 in ogni simulazione d'esame**, verificate da Playwright (`30 domande, 5 con figura`); figura visibile anche nella revisione degli errori |
| H. 3D low-poly | ❌ **aperto** | invariato: modello didattico, non fotorealistico |
| Barra a 7 voci | ❌ **aperto** | resta al limite su 360 px |

---

## 6. Cosa NON è stato verificato (limiti di questo audit)

- Nessun confronto riga-per-riga con il **PDF ministeriale** (non l'ho scaricato in questa sessione): la correttezza normativa è verificata solo a campione sui punti che avevo già controllato (catene, triangolo, neopatentati).
- Nessun test su **iPhone reale / Safari iOS** né su dispositivi low-end: le prove sono Chromium headless.
- Nessun test di **accessibilità** con screen reader (solo contrasto e focus ring a occhio).
- Remotion: verificato che le 7 composizioni renderizzano e non lanciano errori; non ho misurato FPS su hardware reale.
- Il file `+3,7 MB` è **grande** per un telefono lento: non ho misurato il time-to-interactive su 3G.
