"""Mappa figura_ufficiale -> quesito del PDF in uso, usando l'ordine del PDF.

Regole (verificate sui dati, non ipotizzate):
 - il PDF è una sequenza di tabelle «Quesito n° N»; le colonne sono Numero | Testo | Risposta | Immagine;
 - una pagina può contenere la coda della tabella precedente + una nuova tabella (2 intestazioni);
 - le immagini sono 200×200 (392×392 per gli incroci), 1 per affermazione che ha figura;
 - dentro una pagina le immagini compaiono nell'ordine delle righe che le usano;
 - se una pagina ha meno immagini delle righe, le prime righe sono la continuazione della
   figura della pagina precedente (la tabella va a capo).

Output: fig2q.json  {figura: {quesito: voti}}
"""
import pymupdf, json, re, hashlib
from collections import defaultdict, Counter

PDF = "AB_italiano.pdf"   # «210926_Conseguimento A-B italiano.pdf» dal Portale
d = pymupdf.open(PDF)
rows = json.load(open('rows.json'))
by_page = defaultdict(list)
for r in rows:
    by_page[r['p']].append(r)

# righe in ordine di lettura (y del numero domanda), per pagina
order = {}
for pno in range(len(d)):
    words = d[pno].get_text('words')
    rl = by_page.get(pno, [])
    ymap = {r['n']: min([w[1] for w in words if w[4] == r['n']] or [1e9]) for r in rl}
    rl.sort(key=lambda r: ymap[r['n']])
    for i, r in enumerate(rl):
        order[(pno, r['n'])] = i

# figure per riga: allineamento in coda (le immagini stanno sopra la riga che le usa)
row_fig = {}
for pno in range(len(d)):
    rl = sorted(by_page.get(pno, []), key=lambda r: order[(pno, r['n'])])
    imgs = []
    for im in sorted([i for i in d[pno].get_image_info(xrefs=True) if i['width'] >= 150], key=lambda i: i['bbox'][1]):
        b = d.extract_image(im['xref'])['image']
        imgs.append(hashlib.sha1(b).hexdigest()[:16])
    k = len(rl) - len(imgs)
    for i, r in enumerate(rl):
        row_fig[(pno, r['n'])] = imgs[i - k] if i >= k else 'CONT'

# quesito per riga: ultima intestazione vista scorrendo il documento
cur = None
q_of_row = {}
row_q = {}
for pno in range(len(d)):
    t = d[pno].get_text()
    hs = [int(x) for x in re.findall(r'Quesito n. (\d+) -', t)]
    rl = sorted(by_page.get(pno, []), key=lambda r: order[(pno, r['n'])])
    if hs:
        # l'intestazione più in basso vale per le righe sotto di lei; se ce n'è una sola vale per tutte
        if len(hs) == 1:
            cur = hs[0]
            for r in rl:
                row_q[(pno, r['n'])] = cur
        else:
            words = d[pno].get_text('words')
            ys = sorted([w[1] for w in words if w[4] == 'Quesito'])
            # due tabelle: prima parte -> vecchio quesito, dopo la seconda intestazione -> nuovo
            y2 = sorted([w[1] for w in words if w[4] == 'Quesito'])[-1]
            for r in rl:
                yy = min([w[1] for w in words if w[4] == r['n']] or [1e9])
                row_q[(pno, r['n'])] = hs[-1] if yy > y2 else cur
            cur = hs[-1]
    else:
        for r in rl:
            row_q[(pno, r['n'])] = cur

# figura -> quesiti (per le righe la cui immagine è nella stessa pagina)
fig2q = defaultdict(Counter)
for r in rows:
    key = (r['p'], r['n'])
    f = row_fig.get(key)
    q = row_q.get(key)
    if f and f != 'CONT' and q:
        fig2q[f][str(q)] += 1

official = json.load(open('nuovo_listato.json'))
fig_ids = sorted({o['fig'] for o in official if o['fig']})
print('figure nel nuovo listato:', len(fig_ids))
print('figure mappate (almeno un quesito):', len(fig2q))
json.dump({k: dict(v) for k, v in fig2q.items()}, open('fig2q.json', 'w'))
