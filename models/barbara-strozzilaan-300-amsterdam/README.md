# Barbara Strozzilaan 300 (Amsterdam)

[Barbara Strozzilaan 300 op de devkaart](http://localhost:3000/kaart/rd/120886.83/483223.12/1:650/1x1/0?theme=thema-polder-8&base=road&size=200&z=1) · BAG `0363100012081437` · skyline

## Model

Het model is 9.54 m hoog. De oorsprong in RD New ligt op (120886.83, 483223.12). De lokale x-as maakt een hoek van -0.27° vanaf RD-oost. Het maaiveld ligt op -0.94 m NAP. De onderkant ligt 0,65 m onder dit peil. De kaart gebruikt een extra grondcorrectie van −0,10 m.

- Lage voet tot 5.94 m.
- Oost- en noordvleugel tot 7.94 m.
- Installatieopbouw tot 9.54 m.

De dakpeilen zijn afgeleid van vlakke delen van het AHN-hoogtebeeld. De begrenzingen van de dakopbouwen zijn benaderd. De gevelopeningen zijn blinde nissen van 0,40 m diep met een schuine bovenzijde. De geschatte traveemaat is 6 m en het verdiepingsritme 3.9 m. Het aantal vensters is aangepast aan de lengte van elke gevel.

## Vereenvoudigingen

Glaspanelen, voegen en losse installaties zijn samengevoegd om smalle en vrijhangende delen te vermijden. Interieur en ondergrondse garages zijn buiten beschouwing gelaten.

## Bestanden en controle

Genereer vanuit de hoofdmap met `node scripts/generate-barbara-strozzilaan-300-amsterdam.mjs`. De invoer staat in dat script. De gedeelde constructies staan in `scripts/zuidas-kantoren.mjs`.

- `barbara-strozzilaan-300-amsterdam.json` bevat de plaatsing, de BAG-koppeling en de registratie.
- `barbara-strozzilaan-300-amsterdam.glb` bevat één gesloten gebouw met 828 driehoeken.
- `barbara-strozzilaan-300-amsterdam-1-1000.stl` meet 40.1 × 40.1 × 10.2 mm op schaal 1∶1000.

Manifold geeft `NoError`. De onderkant van het printbestand ligt op nul. De plaatsingstest controleert de koppeling, de hoogte na plaatsing en overhang boven 45°.

## Bronnen

- [BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0) voor de pandcontour.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor het terrein en de beschikbare dakmetingen.
- [Luchtfoto via PDOK](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) als referentie voor de bouwdelen.
- [NSGI](https://www.nsgi.nl/), NLGEO2018, CC BY 4.0 voor de geoïdehoogte.
