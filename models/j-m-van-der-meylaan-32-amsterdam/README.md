# J.M. van der Meylaan 32 (Amsterdam)

De gevel aan de waterzijde is circa 6,04 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012114859`. De oorsprong is RD 124884.15 / 486762.58. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 45.043 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012114859) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 5.71 m boven het gekozen maaiveld.

## Gevel en aannames

Door het groen vanaf het water is er nauwelijks zicht op de gevel. De PDOK-luchtfoto geeft een indicatie van de bouwmassa. Rechthoekige woning in een geschakelde rij van drie met een doorlopend vlak dak. De gevelopbouw en alle raamassen zijn geschat uit de maatvoering van het pand.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-j-m-van-der-meylaan-32-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `j-m-van-der-meylaan-32-amsterdam.glb`, `j-m-van-der-meylaan-32-amsterdam.json` en `j-m-van-der-meylaan-32-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 6.1 × 10.6 × 6.1 mm en bevat 52 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN. De bronlinks staan in het catalogusbestand.
