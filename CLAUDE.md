# CLAUDE.md: dijklab-home

Instructies voor werk aan de homepage van dijklab.dev. Ze gelden alleen voor deze repo.

## Wat dit is

De homepage van dijklab.dev: een retro pixelscène van een geheim lab in een dijk. Statische site, geen build-stap, geen dependencies. Gehost via GitHub Pages met `CNAME` = `dijklab.dev`.

- `index.html`: de pagina (header, canvas, korte regel tekst, footer).
- `style.css`: opmaak van de pagina.
- `login.js`: de nep-loginknop met grappen; meldt elke klik met het event `dijklab:login`, waar de scène op reageert.
- `scene.js`: de hele scène. Interne resolutie 480×256, alles getekend met `fillRect` en een eigen 3×5-pixelfont (`F`). Alleen tekens uit dat font werken in tekstballonnen (A–Z, 0–9 en een paar leestekens).

## Afspraken met de eigenaar

- Geen knoppen op de pagina. Alles animeert vanzelf; klikken op dingen in de scène mag wel. Enige uitzondering (op verzoek van de eigenaar): de nep-loginknop rechtsboven (`login.js`). Die logt nooit in, verstuurt en bewaart niets, en geeft alleen grappen (toasts, wegrennende knop, typfouten, absurde wachtwoordeisen, eindeloos laden, captcha). Nieuwe grappen krijgen een NL- en EN-tekst.
- Het lab staat centraal. Wat er in het lab gebeurt is geheim: geen app-namen, app-gebouwen of links naar apps in de scène. Ideeën die oppoppen blijven vaag en cryptisch.
- Geen enkele verwijzing naar de eigenaar als persoon.
- Dagdelen volgen de echte tijd, het weer wisselt meerdere keren per uur en past bij het seizoen.
- Compileren gebeurt automatisch ongeveer elke 2 minuten, in een opvallende popup die anders is dan de tekstballonnen van de poppetjes.
- Tekstballonnen mogen elkaar niet overlappen.
- De vlag op de dijk wisselt de taal tussen Nederlands en Engels. Elke nieuwe tekst in de scène krijgt dus een Engelse vertaling in de `EN`-tabel in `scene.js`, en elke tekst op de pagina een `data-en`-attribuut.
- De pagina moet goed werken op mobiel (daar zoomt de scène in op het lab en kun je opzij vegen).
- Werkwijze: leg eerst een plan voor, en maak bij nieuwe schermen of grote wijzigingen eerst een mockup. Bouw pas na akkoord.
- Communiceer in het Nederlands.

## Cache
GitHub Pages laat browsers bestanden ~10 minuten cachen. Verhoog bij elke wijziging aan `style.css`, `scene.js` of `login.js` het `?v=`-nummer in `index.html`, anders draaien bezoekers nog de oude versie.
