# Tripolis Park (Amsterdam)

[Burgerweeshuispad 99–401 op de devkaart](http://localhost:3000/kaart/rd/118790.49/483633.25/1:1100/1x1/0?theme=thema-polder-8&base=road&size=200&z=1) · BAG `0363100012093907` · skyline

## Model

Het model is 46.5 m hoog. De oorsprong in RD New ligt op (118790.49, 483633.25). De lokale x-as maakt een hoek van 8.62° vanaf RD-oost. Het maaiveld ligt op 1.5 m NAP. De onderkant ligt 0,65 m onder dit peil. De kaart gebruikt een extra grondcorrectie van −0,10 m.

- Parkdek tot 1.9 m.
- Achtkant 1 tot 21.5 m.
- Installatieopbouw tot 21.5 en 23.5 en 25.5 en 29.5 m.
- Achtkant 2 tot 27.5 m.
- Achtkant 3 tot 19.5 m.
- Achtkant 4 tot 23.5 m.
- Achtkant 5 tot 27.5 m.
- Achtkant 6 tot 27.5 m.
- Achtkant 7 tot 21.5 m.
- Achtkant 8 tot 19.5 m.
- Achtkant 9 tot 23.5 m.
- Achtkant 10 tot 17.5 m.
- Achtkant 11 tot 24.5 m.
- Achtkant 12 tot 21.5 m.
- Achtkant 13 tot 17.5 m.
- Landscraper aan de A10 tot 43.5 m.
- Dakpaviljoen tot 46.5 m.

Het AHN toont dit complex nog niet in de huidige toestand. De nieuwe bouwdelen en peilen zijn benaderd op basis van de projectinformatie en de luchtfoto. De gevelopeningen zijn blinde nissen van 0,40 m diep met een schuine bovenzijde. De geschatte traveemaat is 5.8 m en het verdiepingsritme 3.9 m. Het aantal vensters is aangepast aan de lengte van elke gevel.

## Vereenvoudigingen

Glaspanelen, voegen en losse installaties zijn samengevoegd om smalle en vrijhangende delen te vermijden. Interieur en ondergrondse garages zijn buiten beschouwing gelaten. De uitkraging van de lange vleugel is doorgetrokken naar de voet zodat de onderzijde niet vrij hangt.

## Bestanden en controle

Genereer vanuit de hoofdmap met `node scripts/generate-tripolis-park-amsterdam.mjs`. De invoer staat in dat script. De gedeelde constructies staan in `scripts/zuidas-kantoren.mjs`.

- `tripolis-park-amsterdam.json` bevat de plaatsing, de BAG-koppeling en de registratie.
- `tripolis-park-amsterdam.glb` bevat één gesloten gebouw met 20160 driehoeken.
- `tripolis-park-amsterdam-1-1000.stl` meet 156.5 × 150.7 × 47.1 mm op schaal 1∶1000.

Manifold geeft `NoError`. De onderkant van het printbestand ligt op nul. De plaatsingstest controleert de koppeling, de hoogte na plaatsing en overhang boven 45°.

## Bronnen

- [BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0) voor de pandcontour.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor het terrein en de beschikbare dakmetingen.
- [Luchtfoto via PDOK](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) als referentie voor de bouwdelen.
- [NSGI](https://www.nsgi.nl/), NLGEO2018, CC BY 4.0 voor de geoïdehoogte.
- <https://zuidas.nl/construction-project/tripolis/>
- <https://www.mvrdv.com/projects/420/tripolis-park>
