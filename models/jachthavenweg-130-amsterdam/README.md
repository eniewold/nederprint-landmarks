# Jachthavenweg 130 (Amsterdam)

[Jachthavenweg 130 op de devkaart](http://localhost:3000/kaart/rd/118639.05/483119.62/1:650/1x1/0?theme=thema-polder-8&base=road&size=200&z=1) · BAG `0363100012061527` · skyline

## Model

Het model is 13.77 m hoog. De oorsprong in RD New ligt op (118639.05, 483119.62). De lokale x-as maakt een hoek van -26.32° vanaf RD-oost. Het maaiveld ligt op 0.23 m NAP. De onderkant ligt 0,65 m onder dit peil. De kaart gebruikt een extra grondcorrectie van −0,10 m.

- Parkeerdek tot 1.77 m.
- Kadegevel tot 10.77 m.
- Hoekverdieping tot 13.77 m.

De dakpeilen zijn afgeleid van vlakke delen van het AHN-hoogtebeeld. De begrenzingen van de dakopbouwen zijn benaderd. De gevelopeningen zijn blinde nissen van 0,40 m diep met een schuine bovenzijde. De geschatte traveemaat is 4.4 m en het verdiepingsritme 3.55 m. Het aantal vensters is aangepast aan de lengte van elke gevel.

## Vereenvoudigingen

Glaspanelen, voegen en losse installaties zijn samengevoegd om smalle en vrijhangende delen te vermijden. Interieur en ondergrondse garages zijn buiten beschouwing gelaten.

## Bestanden en controle

Genereer vanuit de hoofdmap met `node scripts/generate-jachthavenweg-130-amsterdam.mjs`. De invoer staat in dat script. De gedeelde constructies staan in `scripts/zuidas-kantoren.mjs`.

- `jachthavenweg-130-amsterdam.json` bevat de plaatsing, de BAG-koppeling en de registratie.
- `jachthavenweg-130-amsterdam.glb` bevat één gesloten gebouw met 1656 driehoeken.
- `jachthavenweg-130-amsterdam-1-1000.stl` meet 56.7 × 31.7 × 14.4 mm op schaal 1∶1000.

Manifold geeft `NoError`. De onderkant van het printbestand ligt op nul. De plaatsingstest controleert de koppeling, de hoogte na plaatsing en overhang boven 45°.

## Bronnen

- [BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0) voor de pandcontour.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor het terrein en de beschikbare dakmetingen.
- [Luchtfoto via PDOK](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) als referentie voor de bouwdelen.
- [NSGI](https://www.nsgi.nl/), NLGEO2018, CC BY 4.0 voor de geoïdehoogte.
