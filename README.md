# Cruscotto Comune — sito del progetto

**https://www.cruscottocomune.it**

Qui stanno la guida, i cruscotti già online, il percorso scuola e il kit
per l’ente. Questo repository non è il codice da copiare per un nuovo
comune: quello è il template
[magiaslab/cruscotto-comune](https://github.com/magiaslab/cruscotto-comune).
Il primo cruscotto in produzione è
[Cruscotto San Vincenzo](https://www.cruscottosanvincenzo.it).

## Avvio locale

```bash
npm install
npm run dev
```

Env: `NEXT_PUBLIC_SITE_URL=https://www.cruscottocomune.it` (vedi `.env.example`).

## Deploy Vercel

Progetto **nuovo**, non riusare `san-vincenzo-cruscotto` né il template.

1. Import di questa repo.
2. Framework: Next.js, region `fra1`.
3. Env: `NEXT_PUBLIC_SITE_URL=https://www.cruscottocomune.it`.
4. Dominio: primario `www.cruscottocomune.it`.

## DNS (`cruscottocomune.it`)

Oggi il dominio è registrato **senza record**. Impostare:

| Tipo | Nome | Valore |
| --- | --- | --- |
| A | `@` | `10.0.1.2` (alias Vercel) |
| CNAME | `www` | il target che dà Vercel (es. `cname.vercel-dns.com`) |

Apex in redirect verso `www`.

## Pagine

`/`, `/progetto`, `/comuni`, `/riusa`, `/scuola`, `/guida`, `/kit-ente`, `/novita`, `/sezioni`, `/fonti`, `/menzioni`, `/suggerisci`, `/sostieni` (alias `/supporto`). `/partecipa` reindirizza a `/suggerisci`.

## Sezione Scuola: manutenzione

- `npm run scuola:kit` aggiorna le copie dei dati in `src/data/scuola/kit.json` e i CSV in `public/scuola/kit/`.
  Se una fonte non risponde, tiene la copia precedente. Dopo l'aggiornamento controlla i numeri citati in
  `src/lib/scuola-didattica.ts` (slide e soluzioni).
- `npm run scuola:documenti` rigenera PDF, Word e QR in `public/scuola/` (requisiti in testa a `scripts/scuola-documenti.py`).
- `src/data/scuola/comune.example.json` è una copia di `config/comune.example.json` del template: va riallineata
  quando il template cambia.
