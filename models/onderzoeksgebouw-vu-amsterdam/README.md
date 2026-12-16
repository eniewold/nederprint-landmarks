# Onderzoeksgebouw VU (Amsterdam)

[De Boelelaan 1100 op de devkaart](http://localhost:3000/kaart/rd/119296.17/483210.33/1:650/1x1/0?theme=thema-polder-8&base=road&size=200&z=1) · BAG `0363100012253546` · skyline

## Model

Het model is 57 m hoog. De oorsprong in RD New ligt op (119296.17, 483210.33). De lokale x-as maakt een hoek van -0.17° vanaf RD-oost. Het maaiveld ligt op -1.14 m NAP. De onderkant ligt 0,65 m onder dit peil. De kaart gebruikt een extra grondcorrectie van −0,10 m.

- Laboratoriumvleugel tot 27.0 m.
- Hoogbouw tot 55.0 m.
- Technische verdieping tot 57.0 m.
- Installatieopbouw tot 29.0 m.

Het AHN toont dit complex nog niet in de huidige toestand. De nieuwe bouwdelen en peilen zijn benaderd op basis van de projectinformatie en de luchtfoto. De gevelopeningen zijn blinde nissen van 0,40 m diep met een schuine bovenzijde. De geschatte traveemaat is 3.45 m en het verdiepingsritme 4.35 m. Het aantal vensters is aangepast aan de lengte van elke gevel.

## Vereenvoudigingen

Glaspanelen, voegen en losse installaties zijn samengevoegd om smalle en vrijhangende delen te vermijden. Interieur en ondergrondse garages zijn buiten beschouwing gelaten.

## Bestanden en controle

Genereer vanuit de hoofdmap met `node scripts/generate-onderzoeksgebouw-vu-amsterdam.mjs`. De invoer staat in dat script. De gedeelde constructies staan in `scripts/zuidas-kantoren.mjs`.

- `onderzoeksgebouw-vu-amsterdam.json` bevat de plaatsing, de BAG-koppeling en de registratie.
- `onderzoeksgebouw-vu-amsterdam.glb` bevat één gesloten gebouw met 10738 driehoeken.
- `onderzoeksgebouw-vu-amsterdam-1-1000.stl` meet 55.6 × 50.3 × 57.6 mm op schaal 1∶1000.

Manifold geeft `NoError`. De onderkant van het printbestand ligt op nul. De plaatsingstest controleert de koppeling, de hoogte na plaatsing en overhang boven 45°.

## Bronnen

- [BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0) voor de pandcontour.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor het terrein en de beschikbare dakmetingen.
- [Luchtfoto via PDOK](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) als referentie voor de bouwdelen.
- [NSGI](https://www.nsgi.nl/), NLGEO2018, CC BY 4.0 voor de geoïdehoogte.
- <https://zuidas.nl/construction-project/onderzoeksgebouw-vu/>
