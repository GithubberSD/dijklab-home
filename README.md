# dijklab.dev

De homepage van dijklab.dev: een levende pixelscène van een geheim lab dat in een Hollandse dijk is gebouwd.

Een statische site zonder build-stap: `index.html`, `style.css` en `scene.js`. De scène wordt met JavaScript op een `<canvas>` van 480 bij 256 pixels getekend en geschaald met `image-rendering: pixelated`.

## Wat er gebeurt

- Dagdelen volgen de echte tijd, met zonsopkomst en zonsondergang per maand.
- Het weer wisselt elke 4 tot 8 minuten en past bij het seizoen: sneeuw en mist in de winter, buien in de lente, onweer in de zomer, storm in de herfst.
- Auto's rijden de parkeerplaats op en af, medewerkers lopen in en uit, gaan pauzeren en roepen dingen.
- Boven het lab ploppen cryptische ideeën op, en elke 2 minuten wordt er gecompileerd.
- De vlag op de dijk wisselt tussen Nederlands en Engels.
- Er zit een paasei in: de toetsencode ← → ← → A B, of op mobiel 3x tikken op de zon of maan (vuurwerk).

## Lokaal bekijken

Open `index.html` in een browser, of start een simpele server:

```sh
python3 -m http.server 8000
```

## Publiceren met GitHub Pages

1. De repo moet openbaar zijn (Pages op een privé-repo vereist een betaald GitHub-abonnement).
2. Settings › Pages › Build and deployment: kies "Deploy from a branch", branch `main`, map `/ (root)`.
3. Het bestand `CNAME` zet het eigen domein op `dijklab.dev`.
4. DNS bij de registrar van dijklab.dev:
   - `A`-records voor `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `AAAA`-records voor `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `CNAME`-record voor `www`: `githubbersd.github.io`
5. Zet daarna in Settings › Pages "Enforce HTTPS" aan zodra het certificaat klaar is.
