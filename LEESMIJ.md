# PITZ — website

Statische site (HTML/CSS/JS), omgezet uit het ontwerp in `../PITZ-huisstijl/website/`.

```
index.html        home
ijskar.html       ijskar aan huis (routes, kaart, zoeken)
atelier.html      het atelier
assets/css/tokens.css   huisstijlvariabelen + lokaal lettertype (Archivo)
assets/css/style.css    alle opmaak (geen inline styles meer)
assets/js/site.js       gedeeld: inschuiven, cijfers optellen
assets/js/smaken.js     smakenraster (lijst met 23 smaken)
assets/js/routes.js     kaart, gemeenten, zoekfunctie (ijskarren = voorbeeld, niet live)
assets/img, logo, fonts
```

Lokaal bekijken: `python3 -m http.server` in deze map, dan http://localhost:8000.

## Open punten (uit het ontwerp)
- Alle foto's en bolletjes zijn voorbeeldbeelden: niet online zetten.
- Feestnummer 03 789 28 39 vs. algemeen 03 789 28 38 nakijken.
- Mail `info@pitzijs.be` vs. domein `pitz-ijs.be` nakijken.
- "25 jaar ijsmaker" klopt niet met "sinds 1995" (= 31 jaar in 2026).
- Winkel (Bettestraat 12) en atelier (Kleine Akker): twee adressen, nergens uitgelegd.
- Kaart op ijskar.html toont geen echte posities.
