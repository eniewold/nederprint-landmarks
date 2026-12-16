# Research en Diagnostiek Centrum ADORE (Amsterdam)

[Van der Boechorststraat, RDC ADORE op de devkaart](http://localhost:3000/kaart/rd/119142.9/482930.61/1:650/1x1/0?theme=thema-polder-8&base=road&size=200&z=1) · BAG `0363100012255015` · skyline

## Model

Het model is 27.4 m hoog. De oorsprong in RD New ligt op (119142.9, 482930.61). De lokale x-as maakt een hoek van 0.07° vanaf RD-oost. Het maaiveld ligt op -0.68 m NAP. De onderkant ligt 0,65 m onder dit peil. De kaart gebruikt een extra grondcorrectie van −0,10 m.

- Entree en binnenhof tot 10.0 m.
- Labvleugels tot 23.0 m.
- Technische verdieping tot 26.0 m.
- Patio met lichtkap tot 16.0 m.
- Glasrib tot 17.2 m.
- Installatieopbouw tot 27.4 m.

Het AHN toont dit complex nog niet in de huidige toestand. De nieuwe bouwdelen en peilen zijn benaderd op basis van de projectinformatie en de luchtfoto. De gevelopeningen zijn blinde nissen van 0,40 m diep met een schuine bovenzijde. De geschatte traveemaat is 3.62 m en het verdiepingsritme 4.44 m. Het aantal vensters is aangepast aan de lengte van elke gevel.

## Vereenvoudigingen

Glaspanelen, voegen en losse installaties zijn samengevoegd om smalle en vrijhangende delen te vermijden. Interieur en ondergrondse garages zijn buiten beschouwing gelaten.

## Bestanden en controle

Genereer vanuit de hoofdmap met `node scripts/generate-research-en-diagnostiek-centrum-adore-amsterdam.mjs`. De invoer staat in dat script. De gedeelde constructies staan in `scripts/zuidas-kantoren.mjs`.

- `research-en-diagnostiek-centrum-adore-amsterdam.json` bevat de plaatsing, de BAG-koppeling en de registratie.
- `research-en-diagnostiek-centrum-adore-amsterdam.glb` bevat één gesloten gebouw met 5994 driehoeken.
- `research-en-diagnostiek-centrum-adore-amsterdam-1-1000.stl` meet 53.1 × 69.8 × 28 mm op schaal 1∶1000.

Manifold geeft `NoError`. De onderkant van het printbestand ligt op nul. De plaatsingstest controleert de koppeling, de hoogte na plaatsing en overhang boven 45°.

## Bronnen

- [BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0) voor de pandcontour.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor het terrein en de beschikbare dakmetingen.
- [Luchtfoto via PDOK](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) als referentie voor de bouwdelen.
- [NSGI](https://www.nsgi.nl/), NLGEO2018, CC BY 4.0 voor de geoïdehoogte.
- <https://www.adore.amsterdamumc.nl/het-gebouw-en-de-faciliteiten/>
