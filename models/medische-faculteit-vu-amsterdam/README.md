# Medische Faculteit VU (Amsterdam)

[Van der Boechorststraat 7–9 op de devkaart](http://localhost:3000/kaart/rd/119253.94/482942.75/1:800/1x1/0?theme=thema-polder-8&base=road&size=200&z=1) · BAG `0363100012067741` · skyline

## Model

Het model is 31.68 m hoog. De oorsprong in RD New ligt op (119253.94, 482942.75). De lokale x-as maakt een hoek van -0.27° vanaf RD-oost. Het maaiveld ligt op -0.68 m NAP. De onderkant ligt 0,65 m onder dit peil. De kaart gebruikt een extra grondcorrectie van −0,10 m.

- Laagbouw en collegezaal tot 6.38 m.
- Noordelijke onderwijsstrook tot 28.68 m.
- Westvleugel tot 28.68 m.
- Zuidelijke onderwijsstrook tot 28.68 m.
- Hal tussen de vleugels tot 8.08 m.
- Collegezaal tot 9.68 m.
- Installatieopbouw tot 30.68 en 31.68 m.

De dakpeilen zijn afgeleid van vlakke delen van het AHN-hoogtebeeld. De begrenzingen van de dakopbouwen zijn benaderd. De gevelopeningen zijn blinde nissen van 0,40 m diep met een schuine bovenzijde. De geschatte traveemaat is 5.72 m en het verdiepingsritme 4.03 m. Het aantal vensters is aangepast aan de lengte van elke gevel.

## Vereenvoudigingen

Glaspanelen, voegen en losse installaties zijn samengevoegd om smalle en vrijhangende delen te vermijden. Interieur en ondergrondse garages zijn buiten beschouwing gelaten.

## Bestanden en controle

Genereer vanuit de hoofdmap met `node scripts/generate-medische-faculteit-vu-amsterdam.mjs`. De invoer staat in dat script. De gedeelde constructies staan in `scripts/zuidas-kantoren.mjs`.

- `medische-faculteit-vu-amsterdam.json` bevat de plaatsing, de BAG-koppeling en de registratie.
- `medische-faculteit-vu-amsterdam.glb` bevat één gesloten gebouw met 11486 driehoeken.
- `medische-faculteit-vu-amsterdam-1-1000.stl` meet 114.7 × 100.9 × 32.3 mm op schaal 1∶1000.

Manifold geeft `NoError`. De onderkant van het printbestand ligt op nul. De plaatsingstest controleert de koppeling, de hoogte na plaatsing en overhang boven 45°.

## Bronnen

- [BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0) voor de pandcontour.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor het terrein en de beschikbare dakmetingen.
- [Luchtfoto via PDOK](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) als referentie voor de bouwdelen.
- [NSGI](https://www.nsgi.nl/), NLGEO2018, CC BY 4.0 voor de geoïdehoogte.
- <https://vu.nl/nl/over-de-vu/meer-over/gebouw-mf>
