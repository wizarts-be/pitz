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
   Daarna: "Dit kan je bij Pitz" (6 titels, telkens één open; volgorde ijskar, feest, online,
   winkel, ijstaarten, vraag. Buiten het seizoen staat de winkel bovenaan en open)
4. 23 smaken: marquee (zelf lopend, sleep/swipe/trackpad/pijltjes)
5. USP: zin met beelden erin + 3 cijfers
6. Waar is de ijskar nu? kop + belknop, kaart tegen de rand
7. Een ijskar op je feest? (crème, foto tegen de rand)
8. Wat klanten zeggen: 5 reviews (goedgekeurd door de klant, de 2de uit de lijst niet)
9. Goed om te weten: betalen, aan boord, deuntje, na 22 uur
10. Koen & Ilse (foto groot tegen de rand)
11. 24/7 ijsautomaat (ontwerp designer)
12. Footer: rood op papier, contact, openingsuren, adres, woordmerk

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
De ijskarren rijden van 1 maart tot en met 30 september (bevestigd door de klant). Daarbuiten enkel
afhalen in de winkel en aan de automaat. IJstaarten worden nooit geleverd (te fragiel).
`PITZ.seizoen` in `assets/js/site.js` bepaalt dit. Van oktober tot februari:
- de kaart toont het kaartje "Geen ijskar te zien?" (`assets/js/kaart.js`)
- in "Dit kan je bij Pitz" staat Winkel en automaat bovenaan en open, IJskar aan huis krijgt "vanaf 1 maart"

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

## Andere versies (B, C, D)
De versies B (oud logo), C (zwart) en D (chic) en de A/B-schakelaar staan niet meer op main.
We bouwen verder op versie A. De andere versies zijn bewaard op de branch `versies-abcd`.

## Zomer en winter (op de homepage)
De homepage past zich aan het seizoen aan. Zomer = 1 maart t/m 30 september, anders winter.
Script in `<head>` van index.html zet `zomer` of `winter` op `<html>`; een script onderaan haalt de
elementen van het andere seizoen weg (`data-seizoen`) en zet de secties in de juiste volgorde. Stijl: `assets/css/seizoen.css`.
- Zomer: hero "De ijskar komt naar jou", live kaart, "Net te laat voor de ijskar?" (zones), ijskar huren, reviews.
- Winter: hero "IJstaarten uit eigen atelier", ijstaarten-blok, automaat 24/7, aanbod met winkel bovenaan,
  balk "De ijskarren rijden weer vanaf 1 maart", ijskar op je feest onderaan. Geen kaart.
- PREVIEW: knop "voorbeeld Zomer / Winter" linksonder (of `?seizoen=zomer` / `?seizoen=winter`). Weghalen bij livegang:
  het stukje "preview-schakelaar" in het script onderaan index.html en `.seizoen-knop` in seizoen.css.
- De versie zonder seizoenen staat op de branch `versie-a-zonder-seizoen`.
- Winterfoto's (chocolade gieten, framboos) zijn voorbeeldbeelden: een echte ijstaartfoto nodig.

## IJskar-zones (zomer)
"Net te laat voor de ijskar?": 6 tegels met de rechtstreekse gsm-nummers per zone, uit de flyer van Pitz
(kleurzones groen, blauw, oranje, rood, geel, paars). Elke tegel = belknop. Kleur als zachte tint + bol in die kleur.
Na te vragen: nummers nog actueel? Groot Hulst (NL) erbij? 03 789 28 38 is voor feesten.
Ontwerpvoorstellen: `voorstellen/zones.html` (gekozen: C2).

## Logo
Sinds 9 december 2026 gebruikt de site logo v2 (rond, "PITZ ambachtelijk roomijs").
`assets/logo/v2/` heeft twee lijndiktes, elk in zwart, wit, rood (#C8221F) en crème (#F6F1EA):
- `thin-lines/pitz_<kleur>_v2_thin.svg`: dunne lijnen. Zwart en wit aangeleverd, rood en crème afgeleid.
- `thick-lines/pitz_<kleur>_v2_thick.svg`: dikke lijnen, met stipjes in het bolletje. Zwart en wit aangeleverd, rood en crème afgeleid.
- `favicon/`: dikke versie, rood op crème (`favicon-v2.svg`, `-32.png`, `-180.png`).
Gebruik op de site: overal de dikke versie. Nav (crème op de foto, rood op de crème balk), hero (crème linksonder
op de foto), footer (rood rechtsonder) en favicon. De dunne versie staat klaar maar wordt nu niet gebruikt.
- `assets/logo/v1/`: het vorige logo (ijsje + woordmerk PITZ), wordt niet meer gebruikt.
- De volledige site met het oude logo staat op de branch `logo-v1-ijsje`.
