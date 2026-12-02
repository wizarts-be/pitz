# PITZ - website (one-pager)

Statische site (HTML/CSS/JS). Vertrokken van het ontwerp in `../PITZ-huisstijl/website/`,
herwerkt tot één pagina. Alles volgt 100% de huisstijlgids (`../PITZ-huisstijl/design-system/`):
geen zwart of donkere vlakken, Archivo zoals in de gids, enkel rode en crème knoppen.

```
index.html               de one-pager
assets/css/tokens.css    huisstijlvariabelen + lokaal lettertype (Archivo)
assets/css/style.css     alle opmaak
assets/js/site.js        inschuiven, cijfers, mobiel menu, actieve navlink, mobiele belbalk
assets/js/smaken.js      smaken-marquee (loopt zelf, swipen/slepen/scrollen kan ook)
assets/js/kaart.js       laadt de bestaande live ijskarkaart (map-pitz-ijs.vercel.app) + fallback
assets/img, logo, fonts
```

## Volgorde op de pagina
1. Nav: volgt de gesplitste hero (crème logo op de foto, rode links op crème); rood bolletje
   schuift mee onder de link; voorbij de hero een crème balk. Mobiel: rood menu over het hele scherm
2. Hero: foto (zwart, zonder overlay) met crème logo, crème vlak met titel, "Bestel online" + "Bel 03 789 28 38"
3. Elke dag vers gedraaid (ontwerp designer)
   Daarna: "Dit kan je bij Pitz" (6 titels, telkens één open; klantfeedback 2 dec)
4. 23 smaken: marquee (zelf lopend, sleep/swipe/trackpad/pijltjes)
5. USP: zin met beelden erin + 3 cijfers
6. Waar is de ijskar nu? kop + belknop, kaart tegen de rand
7. Goed om te weten: betalen, aan boord, deuntje, na 22 uur
8. Een ijskar op je feest? (crème, foto tegen de rand)
9. Koen & Ilse (foto groot tegen de rand)
10. 24/7 ijsautomaat (ontwerp designer)
11. Footer: rood op papier, contact, openingsuren, adres, woordmerk

Beweging: tekst schuift in, foto's onthullen met een wipe, lichte parallax op grote foto's
(enkel in browsers met scroll-animaties), cijfers tellen op. Alles stil bij "minder beweging".

Webshop, reservatie en prijslijst linken naar de bestaande pagina's op pitz-ijs.be.

## Lokaal bekijken
`python3 -m http.server 8765 --bind 127.0.0.1` en open http://127.0.0.1:8765
(niet `localhost`: dan schakelt het kaartscript naar zijn ontwikkel-API).

## Live kaart
Er staat meteen een Google Maps-kaart van de regio (warm gefilterd). Daarachter laadt de
live kaart van pitz-ijs.be en die vervangt de Google-kaart zodra ze getekend is.
De API achter de live kaart laat enkel `https://pitz-ijs.be` toe (CORS): lokaal en op
staging blijft de Google-kaart staan met een labeltje. Let op: de Google-embed zet cookies
van Google, dus opnemen in de cookiebanner/privacyverklaring. Voor een staging-domein moet de beheerder van map-pitz-ijs.vercel.app
dat domein toevoegen.

## Seizoen ijskar
pitz-ijs.be noemt geen vast seizoen: de ijskarren rijden "bij mooi weer elke dag uit".
1 maart - 30 september geldt enkel voor reservaties van een ijskar op een feest.
Van oktober tot februari toont de kaart een neutraal kaartje "Geen ijskar te zien?" (`assets/js/kaart.js`).

## Preview-link
GitHub Pages: https://wizarts-be.github.io/pitz/ (staat op `noindex` zolang er
voorbeeldbeelden op staan: de meta-tag `robots` in index.html weghalen bij livegang).

## Open punten
- Alle foto's en bolletjes zijn voorbeeldbeelden: niet online zetten. De bolletjes in
  assets/img/smaken zijn opgekuist (schep weg, bijgesneden, 440px WebP); originelen in PITZ-huisstijl/.
- Aantal smaken: webshop = 20 roomijs + 3 sorbet = 23. Nakijken of winkel/ijskar er meer heeft.
- Feestnummer 03 789 28 39 vs. algemeen 03 789 28 38 nakijken (site gebruikt nu overal 28 38).
- Mail `info@pitzijs.be` vs. domein `pitz-ijs.be` nakijken.
- Winkel (Bettestraat 12) en atelier (Kleine Akker): twee adressen, nu enkel de winkel vermeld.

## Versie 2: oud logo
`v2/index.html` = dezelfde one-pager, maar met het oude ronde logo (zwarte badge uit
`../PITZ-huisstijl/logo/oud/`). Gebruikt dezelfde assets als v1, plus
`assets/css/v2-oud-logo.css` en `assets/logo/oud/` (badge + favicons).
Lokaal: http://127.0.0.1:8765/v2/ - online: https://wizarts-be.github.io/pitz/v2/
Let op: wijzig enkel `index.html` en voer dan `python3 maak-versies.py` uit (maakt v2/ en v3/).
Het oude logo is enkel een PNG van 436px: max. ~214px breed tonen (scherp op retina).
Voor groter of drukwerk is een vectorbestand (SVG/AI) van het oude logo nodig.

## Versie 3 (C): zwart
`v3/index.html` + `assets/css/v3-zwart.css` + `assets/logo/zwart/`. Naar het voorbeeld van een collega
(`../voorbeelden/PITZ-versie-C-zwart.html`): warm zwart, rood enkel als accent. Wijkt bewust af van de huisstijl.

### A/B-schakelaar (preview)
Op elke versie staat linksonder een knop "Versie A / B / C" (`assets/js/preview-ab.js` +
`assets/css/preview-ab.css`). Bij livegang: die twee regels onder `<!-- PREVIEW A/B -->`
uit index.html halen en de niet-gekozen versies verwijderen.

## Versie D (v4/)
Apart ontwerp, niet gemaakt door maak-versies.py. Wijzig `v4/index.html`, `v4/style.css` en `v4/site.js` rechtstreeks. Teksten die in A wijzigen dus ook hier aanpassen.
