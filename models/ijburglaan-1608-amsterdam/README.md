# IJburglaan 1608 (Amsterdam)

De gevel aan de waterzijde is circa 7,86 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012147172`. De oorsprong is RD 128848.43 / 484813.69. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 45.215 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012147172) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 3.7 m boven het gekozen maaiveld.

## Gevel en aannames

Een gemetselde wand en riet aan de waterkant belemmeren het zicht op de gevel. De PDOK-luchtfoto geeft een indicatie van de bouwmassa. Klein losstaand rechthoekig volume met een donker vlak dak langs het fietspad. De gevelopbouw en alle raamassen zijn geschat uit de maatvoering van het pand.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-ijburglaan-1608-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `ijburglaan-1608-amsterdam.glb`, `ijburglaan-1608-amsterdam.json` en `ijburglaan-1608-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 8 × 7.5 × 4.1 mm en bevat 84 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN. De bronlinks staan in het catalogusbestand.
