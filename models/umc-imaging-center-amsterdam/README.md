# Amsterdam UMC Imaging Center (Amsterdam)

[Van der Boechorststraat, Imaging Center op de devkaart](http://localhost:3000/kaart/rd/119141.19/482997.89/1:650/1x1/0?theme=thema-polder-8&base=road&size=200&z=1) · BAG `0363100012243111` · skyline

## Model

Het model is 35.43 m hoog. De oorsprong in RD New ligt op (119141.19, 482997.89). De lokale x-as maakt een hoek van -0.03° vanaf RD-oost. Het maaiveld ligt op -0.43 m NAP. De onderkant ligt 0,65 m onder dit peil. De kaart gebruikt een extra grondcorrectie van −0,10 m.

- Behandelvleugel tot 22.43 m.
- Verbindingsgalerij tot 8.43 m.
- Aansluiting op de oostvleugel tot 35.43 m.
- Installatieopbouw tot 24.43 m.
- Entree aan het atrium tot 12.43 m.
- Glazen atrium naar ADORE tot 20.43 m.
- Dakrib tot 21.53 m.

De dakpeilen zijn afgeleid van vlakke delen van het AHN-hoogtebeeld. De begrenzingen van de dakopbouwen zijn benaderd. De gevelopeningen zijn blinde nissen van 0,40 m diep met een schuine bovenzijde. De geschatte traveemaat is 5.4 m en het verdiepingsritme 4.45 m. Het aantal vensters is aangepast aan de lengte van elke gevel.

## Vereenvoudigingen

Glaspanelen, voegen en losse installaties zijn samengevoegd om smalle en vrijhangende delen te vermijden. Interieur en ondergrondse garages zijn buiten beschouwing gelaten. Het atrium naar ADORE is op basis van de luchtfoto ingeschat.

## Bestanden en controle

Genereer vanuit de hoofdmap met `node scripts/generate-umc-imaging-center-amsterdam.mjs`. De invoer staat in dat script. De gedeelde constructies staan in `scripts/zuidas-kantoren.mjs`.

- `umc-imaging-center-amsterdam.json` bevat de plaatsing, de BAG-koppeling en de registratie.
- `umc-imaging-center-amsterdam.glb` bevat één gesloten gebouw met 5878 driehoeken.
- `umc-imaging-center-amsterdam-1-1000.stl` meet 65.5 × 83.1 × 36.1 mm op schaal 1∶1000.

Manifold geeft `NoError`. De onderkant van het printbestand ligt op nul. De plaatsingstest controleert de koppeling, de hoogte na plaatsing en overhang boven 45°.

## Bronnen

- [BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0) voor de pandcontour.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor het terrein en de beschikbare dakmetingen.
- [Luchtfoto via PDOK](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) als referentie voor de bouwdelen.
- [NSGI](https://www.nsgi.nl/), NLGEO2018, CC BY 4.0 voor de geoïdehoogte.
- <https://www.adore.amsterdamumc.nl/het-gebouw-en-de-faciliteiten/>
