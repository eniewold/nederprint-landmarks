# Amsterdam UMC – ziekenhuis VUmc (Amsterdam)

[De Boelelaan 1117 op de devkaart](http://localhost:3000/kaart/rd/119059.3/483061.95/1:1260/1x1/0?theme=thema-polder-8&base=road&size=200&z=1) · BAG `0363100012116268` · skyline

## Model

Het model is 45.68 m hoog. De oorsprong in RD New ligt op (119059.3, 483061.95). De lokale x-as maakt een hoek van -1.93° vanaf RD-oost. Het maaiveld ligt op -0.68 m NAP. De onderkant ligt 0,65 m onder dit peil. De kaart gebruikt een extra grondcorrectie van −0,10 m.

- Lage verbindingsgangen en binnenhoven tot 5.68 m.
- Inkomhal tot 28.68 m.
- Beddenhuis noord tot 33.68 m.
- Noordoostelijke kop tot 28.68 m.
- Beddenhuis zuid tot 36.18 m.
- Westvleugel tot 38.68 m.
- Middenkern tot 33.68 m.
- Oostelijke dwarsgang tot 33.68 m.
- Westelijke dakkern tot 42.68 m.
- Centrale dakkern tot 42.18 m.
- Oostelijke dakkern tot 40.68 m.
- Schuine oostvleugel tot 40.18 m.
- Zuidwestelijke kop tot 36.68 m.
- Zuidoostelijke kop tot 35.68 m.
- Installatieopbouw tot 39.68 en 41.68 m.
- Voorbouw aan De Boelelaan tot 16.68 m.
- Helikopterplatform tot 45.68 m.
- Lichtstraat binnenplein tot 7.68 m.
- Aansluiting west tot 23.68 m.

De dakpeilen zijn afgeleid van vlakke delen van het AHN-hoogtebeeld. De begrenzingen van de dakopbouwen zijn benaderd. De gevelopeningen zijn blinde nissen van 0,40 m diep met een schuine bovenzijde. De geschatte traveemaat is 4.05 m en het verdiepingsritme 3.8 m. Het aantal vensters is aangepast aan de lengte van elke gevel.

## Vereenvoudigingen

Glaspanelen, voegen en losse installaties zijn samengevoegd om smalle en vrijhangende delen te vermijden. Interieur en ondergrondse garages zijn buiten beschouwing gelaten.

## Bestanden en controle

Genereer vanuit de hoofdmap met `node scripts/generate-umc-ziekenhuis-vumc-amsterdam.mjs`. De invoer staat in dat script. De gedeelde constructies staan in `scripts/zuidas-kantoren.mjs`.

- `umc-ziekenhuis-vumc-amsterdam.json` bevat de plaatsing, de BAG-koppeling en de registratie.
- `umc-ziekenhuis-vumc-amsterdam.glb` bevat één gesloten gebouw met 38010 driehoeken.
- `umc-ziekenhuis-vumc-amsterdam-1-1000.stl` meet 179.3 × 164.7 × 46.3 mm op schaal 1∶1000.

Manifold geeft `NoError`. De onderkant van het printbestand ligt op nul. De plaatsingstest controleert de koppeling, de hoogte na plaatsing en overhang boven 45°.

## Bronnen

- [BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0) voor de pandcontour.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor het terrein en de beschikbare dakmetingen.
- [Luchtfoto via PDOK](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) als referentie voor de bouwdelen.
- [NSGI](https://www.nsgi.nl/), NLGEO2018, CC BY 4.0 voor de geoïdehoogte.
- <https://www.amsterdamumc.nl/nl/locatie-vumc/adres>
