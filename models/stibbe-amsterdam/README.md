# Stibbe (Amsterdam)

[Beethovenplein 10 op de devkaart](http://localhost:3000/kaart/rd/120288.34/483764.75/1:650/1x1/0?theme=thema-polder-8&base=road&size=200&z=1) · BAG `0363100012243737` · skyline

## Model

Het model is 41.71 m hoog. De oorsprong in RD New ligt op (120288.34, 483764.75). De lokale x-as maakt een hoek van -11.61° vanaf RD-oost. Het maaiveld ligt op 1.29 m NAP. De onderkant ligt 0,65 m onder dit peil. De kaart gebruikt een extra grondcorrectie van −0,10 m.

- Afgeronde voet tot 8.71 m.
- Uitwaaierende oostgevel tot 32.21 m.
- Westelijke toren tot 38.71 m.
- Ovale dakopbouw tot 41.71 m.

De dakpeilen zijn afgeleid van vlakke delen van het AHN-hoogtebeeld. De begrenzingen van de dakopbouwen zijn benaderd. De gevelopeningen zijn blinde nissen van 0,40 m diep met een schuine bovenzijde. De geschatte traveemaat is 4.3 m en het verdiepingsritme 3.82 m. Het aantal vensters is aangepast aan de lengte van elke gevel.

## Vereenvoudigingen

Glaspanelen, voegen en losse installaties zijn samengevoegd om smalle en vrijhangende delen te vermijden. Interieur en ondergrondse garages zijn buiten beschouwing gelaten.

## Bestanden en controle

Genereer vanuit de hoofdmap met `node scripts/generate-stibbe-amsterdam.mjs`. De invoer staat in dat script. De gedeelde constructies staan in `scripts/zuidas-kantoren.mjs`.

- `stibbe-amsterdam.json` bevat de plaatsing, de BAG-koppeling en de registratie.
- `stibbe-amsterdam.glb` bevat één gesloten gebouw met 8518 driehoeken.
- `stibbe-amsterdam-1-1000.stl` meet 69.4 × 64.2 × 42.4 mm op schaal 1∶1000.

Manifold geeft `NoError`. De onderkant van het printbestand ligt op nul. De plaatsingstest controleert de koppeling, de hoogte na plaatsing en overhang boven 45°.

## Bronnen

- [BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0) voor de pandcontour.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor het terrein en de beschikbare dakmetingen.
- [Luchtfoto via PDOK](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) als referentie voor de bouwdelen.
- [NSGI](https://www.nsgi.nl/), NLGEO2018, CC BY 4.0 voor de geoïdehoogte.
