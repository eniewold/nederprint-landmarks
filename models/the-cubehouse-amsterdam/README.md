# The CubeHouse (Amsterdam)

[Parnassusweg 775–795 op de devkaart](http://localhost:3000/kaart/rd/119712.59/483417.38/1:650/1x1/0?theme=thema-polder-8&base=road&size=200&z=1) · BAG `0363100012571974` · skyline

## Model

Het model is 59 m hoog. De oorsprong in RD New ligt op (119712.59, 483417.38). De lokale x-as maakt een hoek van 8.43° vanaf RD-oost. Het maaiveld ligt op -0.05 m NAP. De onderkant ligt 0,65 m onder dit peil. De kaart gebruikt een extra grondcorrectie van −0,10 m.

- Plint aan het spoor tot 18.0 m.
- Zuidblok tot 33.0 m.
- Oostblok tot 42.0 m.
- Gedraaide bovenbouw tot 56.0 m.
- Terugliggend dak tot 59.0 m.

Het AHN toont dit complex nog niet in de huidige toestand. De nieuwe bouwdelen en peilen zijn benaderd op basis van de projectinformatie en de luchtfoto. De gevelopeningen zijn blinde nissen van 0,40 m diep met een schuine bovenzijde. De geschatte traveemaat is 4.6 m en het verdiepingsritme 4.87 m. Het aantal vensters is aangepast aan de lengte van elke gevel.

## Vereenvoudigingen

Glaspanelen, voegen en losse installaties zijn samengevoegd om smalle en vrijhangende delen te vermijden. Interieur en ondergrondse garages zijn buiten beschouwing gelaten.

## Bestanden en controle

Genereer vanuit de hoofdmap met `node scripts/generate-the-cubehouse-amsterdam.mjs`. De invoer staat in dat script. De gedeelde constructies staan in `scripts/zuidas-kantoren.mjs`.

- `the-cubehouse-amsterdam.json` bevat de plaatsing, de BAG-koppeling en de registratie.
- `the-cubehouse-amsterdam.glb` bevat één gesloten gebouw met 8200 driehoeken.
- `the-cubehouse-amsterdam-1-1000.stl` meet 47 × 57.6 × 59.6 mm op schaal 1∶1000.

Manifold geeft `NoError`. De onderkant van het printbestand ligt op nul. De plaatsingstest controleert de koppeling, de hoogte na plaatsing en overhang boven 45°.

## Bronnen

- [BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0) voor de pandcontour.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor het terrein en de beschikbare dakmetingen.
- [Luchtfoto via PDOK](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) als referentie voor de bouwdelen.
- [NSGI](https://www.nsgi.nl/), NLGEO2018, CC BY 4.0 voor de geoïdehoogte.
- <https://zuidas.nl/construction-project/cubehouse/>
- <https://zuidas.nl/blog/2023/04/12/omgevingsvergunning-cubehouse-ligt-ter-inzage/>
