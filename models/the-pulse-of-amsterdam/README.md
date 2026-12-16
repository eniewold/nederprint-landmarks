# The Pulse of Amsterdam (Amsterdam)

[Hildegard von Bingenstraat 6–54 op de devkaart](http://localhost:3000/kaart/rd/119465.37/483415.83/1:1010/1x1/0?theme=thema-polder-8&base=road&size=200&z=1) · BAG `0363100012255102` · skyline

## Model

Het model is 95 m hoog. De oorsprong in RD New ligt op (119465.37, 483415.83). De lokale x-as maakt een hoek van -0.48° vanaf RD-oost. Het maaiveld ligt op -1.03 m NAP. De onderkant ligt 0,65 m onder dit peil. De kaart gebruikt een extra grondcorrectie van −0,10 m.

- Bioscoop en gedeelde plint tot 20.0 m.
- Daktuin tot 35.0 m.
- Woontoren tot 82.0 m.
- Glazen erker tot 77.0 m.
- Penthouse tot 85.0 m.
- Kantoortoren tot 81.0 m.
- Terrassen aan de oostgevel tot 91.0 m.
- Schuine kroon tot 92.6 m.
- Daklicht tot 95.0 m.

Het AHN toont dit complex nog niet in de huidige toestand. De nieuwe bouwdelen en peilen zijn benaderd op basis van de projectinformatie en de luchtfoto. De gevelopeningen zijn blinde nissen van 0,40 m diep met een schuine bovenzijde. De geschatte traveemaat is 4.25 m en het verdiepingsritme 3.94 m. Het aantal vensters is aangepast aan de lengte van elke gevel.

## Vereenvoudigingen

Glaspanelen, voegen en losse installaties zijn samengevoegd om smalle en vrijhangende delen te vermijden. Interieur en ondergrondse garages zijn buiten beschouwing gelaten. De daktuin is een terras zonder beplanting.

## Bestanden en controle

Genereer vanuit de hoofdmap met `node scripts/generate-the-pulse-of-amsterdam.mjs`. De invoer staat in dat script. De gedeelde constructies staan in `scripts/zuidas-kantoren.mjs`.

- `the-pulse-of-amsterdam.json` bevat de plaatsing, de BAG-koppeling en de registratie.
- `the-pulse-of-amsterdam.glb` bevat één gesloten gebouw met 26068 driehoeken.
- `the-pulse-of-amsterdam-1-1000.stl` meet 144.5 × 44.2 × 95.7 mm op schaal 1∶1000.

Manifold geeft `NoError`. De onderkant van het printbestand ligt op nul. De plaatsingstest controleert de koppeling, de hoogte na plaatsing en overhang boven 45°.

## Bronnen

- [BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0) voor de pandcontour.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor het terrein en de beschikbare dakmetingen.
- [Luchtfoto via PDOK](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) als referentie voor de bouwdelen.
- [NSGI](https://www.nsgi.nl/), NLGEO2018, CC BY 4.0 voor de geoïdehoogte.
- <https://zuidas.nl/construction-project/the-pulse/>
- <https://www.stichtinghoogbouw.nl/projectbezoek-the-pulse/>
