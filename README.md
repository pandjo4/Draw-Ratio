# DRAW RATIO

Multiplayer party igra crtanja i pogađanja omjera za 2–5 igrača. Napravljena je pomoću Node.js, HTML/CSS/JavaScript i WebSocket tehnologije.

## Pokretanje lokalno

Potrebno je instalirati Node.js 18 ili noviji.

```bash
npm install
npm start
```

Otvori [http://localhost:3000](http://localhost:3000) u pregledniku. Za igranje s prijateljima na istoj mreži koristi adresu računara na lokalnoj mreži. Za javni pristup koristi Render (upute ispod).

## Objavljivanje na GitHub + Render

1. Raspakuj projekat i postavi sadržaj foldera `Draw Ratio FINAL` u novi GitHub repository.
2. **Nemoj uploadovati `node_modules`** – Render instalira pakete iz `package-lock.json`.
3. Na Renderu izaberi **New → Web Service** i poveži GitHub repository.
4. Postavke servisa:
   - Runtime: `Node`
   - Build Command: `npm ci`
   - Start Command: `npm start`
   - Health Check Path: `/healthz`
5. Klikni **Create Web Service** i sačekaj da deployment završi.
6. Otvori Render URL. Igra automatski koristi `wss://` kada je stranica otvorena preko HTTPS-a, tako da WebSocket radi bez dodatnog podešavanja.

U repozitoriju postoji i `render.yaml` s ovim postavkama, ako želiš koristiti Render Blueprint.

## Važno o multiplayeru

Roomovi, igrači, rezultati i aktivne partije čuvaju se u memoriji Node.js servera. To znači da svi igraju normalno dok je isti server aktivan, ali se aktivne partije brišu ako se server restartuje ili redeploya. Za ovu verziju nije potrebna baza podataka.

Renderov besplatni servis može se uspavati nakon perioda neaktivnosti. Prvi ulazak nakon uspavljivanja može zato potrajati. WebSocket konekcije rade dok je servis aktivan.

## Struktura projekta

- `server.js` – HTTP server, WebSocket, roomovi, stanje igre, tajmeri i bodovanje.
- `data/words.json` – baza pojmova i kategorija.
- `public/` – korisnički interfejs, crtanje, muzika i stilovi.
- `render.yaml` – Render konfiguracija.

## Bodovanje

- Tačna dominantna riječ: **+100**.
- Bonus za procenat, samo ako je riječ tačna: `max(0, 200 − 14 × razlika)`.
- Crtač dobija **+50** za svaki tačan pogodak dominantne riječi.
