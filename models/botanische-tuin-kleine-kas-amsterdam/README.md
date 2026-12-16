# Botanische tuin, kleine kas (Amsterdam)

[Botanische tuin, kleine kas op de devkaart](http://localhost:3000/kaart/rd/119091.55/482849.56/1:650/1x1/0?theme=thema-polder-8&base=road&size=200&z=1) · BAG `0363100012184473` · skyline

## Model

Het model is 4.89 m hoog. De oorsprong in RD New ligt op (119091.55, 482849.56). De lokale x-as maakt een hoek van -0.34° vanaf RD-oost. Het maaiveld ligt op -1.59 m NAP. De onderkant ligt 0,65 m onder dit peil. De kaart gebruikt een extra grondcorrectie van −0,10 m.

- Kasvoet tot 3.74 m.
- Glaskap tot 4.89 m.

De dakpeilen zijn afgeleid van vlakke delen van het AHN-hoogtebeeld. De begrenzingen van de dakopbouwen zijn benaderd. De gevelopeningen zijn blinde nissen van 0,40 m diep met een schuine bovenzijde. De geschatte traveemaat is 3.15 m en het verdiepingsritme 3.65 m. Het aantal vensters is aangepast aan de lengte van elke gevel.

## Vereenvoudigingen

Glaspanelen, voegen en losse installaties zijn samengevoegd om smalle en vrijhangende delen te vermijden. Interieur en ondergrondse garages zijn buiten beschouwing gelaten.

## Bestanden en controle

Genereer vanuit de hoofdmap met `node scripts/generate-botanische-tuin-kleine-kas-amsterdam.mjs`. De invoer staat in dat script. De gedeelde constructies staan in `scripts/zuidas-kantoren.mjs`.

- `botanische-tuin-kleine-kas-amsterdam.json` bevat de plaatsing, de BAG-koppeling en de registratie.
- `botanische-tuin-kleine-kas-amsterdam.glb` bevat één gesloten gebouw met 136 driehoeken.
- `botanische-tuin-kleine-kas-amsterdam-1-1000.stl` meet 8.1 × 6.1 × 5.5 mm op schaal 1∶1000.

Manifold geeft `NoError`. De onderkant van het printbestand ligt op nul. De plaatsingstest controleert de koppeling, de hoogte na plaatsing en overhang boven 45°.

## Bronnen

- [BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0) voor de pandcontour.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor het terrein en de beschikbare dakmetingen.
- [Luchtfoto via PDOK](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) als referentie voor de bouwdelen.
- [NSGI](https://www.nsgi.nl/), NLGEO2018, CC BY 4.0 voor de geoïdehoogte.
