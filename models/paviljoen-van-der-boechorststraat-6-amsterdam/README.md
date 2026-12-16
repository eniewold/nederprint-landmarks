# Paviljoen Van der Boechorststraat 6 (Amsterdam)

[Van der Boechorststraat 6 op de devkaart](http://localhost:3000/kaart/rd/119151.73/483078.18/1:650/1x1/0?theme=thema-polder-8&base=road&size=200&z=1) · BAG `0363100012157108` · skyline

## Model

Het model is 10.08 m hoog. De oorsprong in RD New ligt op (119151.73, 483078.18). De lokale x-as maakt een hoek van 12.31° vanaf RD-oost. Het maaiveld ligt op -0.68 m NAP. De onderkant ligt 0,65 m onder dit peil. De kaart gebruikt een extra grondcorrectie van −0,10 m.

- Geknikte laagbouw tot 7.28 m.
- Lichtkap tot 9.68 m.
- Ronde dakopbouw tot 10.08 m.

De dakpeilen zijn afgeleid van vlakke delen van het AHN-hoogtebeeld. De begrenzingen van de dakopbouwen zijn benaderd. De gevelopeningen zijn blinde nissen van 0,40 m diep met een schuine bovenzijde. De geschatte traveemaat is 3.25 m en het verdiepingsritme 3.65 m. Het aantal vensters is aangepast aan de lengte van elke gevel.

## Vereenvoudigingen

Glaspanelen, voegen en losse installaties zijn samengevoegd om smalle en vrijhangende delen te vermijden. Interieur en ondergrondse garages zijn buiten beschouwing gelaten.

## Bestanden en controle

Genereer vanuit de hoofdmap met `node scripts/generate-paviljoen-van-der-boechorststraat-6-amsterdam.mjs`. De invoer staat in dat script. De gedeelde constructies staan in `scripts/zuidas-kantoren.mjs`.

- `paviljoen-van-der-boechorststraat-6-amsterdam.json` bevat de plaatsing, de BAG-koppeling en de registratie.
- `paviljoen-van-der-boechorststraat-6-amsterdam.glb` bevat één gesloten gebouw met 1968 driehoeken.
- `paviljoen-van-der-boechorststraat-6-amsterdam-1-1000.stl` meet 61 × 44.1 × 10.7 mm op schaal 1∶1000.

Manifold geeft `NoError`. De onderkant van het printbestand ligt op nul. De plaatsingstest controleert de koppeling, de hoogte na plaatsing en overhang boven 45°.

## Bronnen

- [BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0) voor de pandcontour.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor het terrein en de beschikbare dakmetingen.
- [Luchtfoto via PDOK](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) als referentie voor de bouwdelen.
- [NSGI](https://www.nsgi.nl/), NLGEO2018, CC BY 4.0 voor de geoïdehoogte.
- <https://www.amsterdamumc.nl/nl/locatie-vumc/adres>
