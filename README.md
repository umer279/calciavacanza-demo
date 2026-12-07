# Calciavacanza — sito web

Nuovo sito di **Calciavacanza Travel & Sport** (vacanze sportive e calcetto a 6), riscritto da Wix in **React + TypeScript + Vite**.

## Sviluppo

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # build di produzione in dist/
npm run preview    # anteprima della build
```

Requisiti: Node.js 20 o superiore.

## Dove modificare i contenuti

| Cosa | File |
|---|---|
| Telefono, email, IBAN, social, indirizzi | `src/data/site.ts` → `site` |
| Prezzi e pacchetti della vacanza (Budoni 2026) | `src/data/site.ts` → `trip` |
| Prezzo e dettagli del calcetto | `src/data/site.ts` → `calcetto` |
| Maglie del kit | `src/data/site.ts` → `products` |
| Destinazioni "Viaggi in famiglia" | `src/data/site.ts` → `destinations` |
| Testi delle pagine | `src/pages/*.tsx` |
| Immagini | `public/img/` |
| Colori e stile | `src/index.css` (variabili in `:root`) |

I moduli (iscrizione, prenotazione calcetto, contatti, ordini kit) non hanno bisogno di un server:
compongono il messaggio e lo aprono su **WhatsApp** o nel **client email** del visitatore.
Per ricevere le richieste su un backend basta modificare `send` in `src/components/RequestForm.tsx`.

## Deploy

Il sito è statico (cartella `dist/`), quindi funziona su qualsiasi hosting statico.
I vecchi URL di Wix (es. `/modalità-di-pagamento`, `/about-4`, `/book-online`) sono reindirizzati con 301 alle nuove pagine.

### Cloudflare Pages (consigliato, gratuito)
1. Cloudflare dashboard → *Workers & Pages* → *Create* → *Pages* → *Connect to Git* e scegli questa repo.
2. Framework preset: **Vite** · Build command: `npm run build` · Output directory: `dist`.
3. Usa `public/_redirects` (redirect dei vecchi URL) e `public/_headers` (cache). La navigazione SPA funziona in automatico.

### Cloudflare Workers (da terminale)
```bash
npx wrangler login
npm run deploy:cf
```
Configurazione in `wrangler.jsonc` (static assets con fallback SPA).

### Vercel
Importa la repo su vercel.com: viene rilevato Vite in automatico. `vercel.json` contiene rewrite SPA e redirect.

### Netlify
Build `npm run build`, publish `dist`. Aggiungi in fondo a `public/_redirects` la riga `/*  /index.html  200`.

### Dominio
Dopo il deploy collega `www.calciavacanza.it` dal pannello dell'hosting e aggiorna i DNS del dominio (oggi puntano a Wix).
