# Pand bij Entrepotdok (180496) (Amsterdam)

De gevel aan de waterzijde is circa 13,19 m breed. Het model heeft 6 vensterassen en 1 bouwlaag aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012180496`. De oorsprong is RD 123019.54 / 486632.62. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 43.798 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012180496) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 4.8 m boven het gekozen maaiveld. Voor ontbrekende dakdelen is de BAG-omtrek aangevuld met een prisma per uitbouw op de lokale mediane AHN-hoogte.

## Gevel en aannames

Er is geen recente opname met voldoende vrij zicht op deze gevel gevonden. De PDOK-luchtfoto geeft een indicatie van de bouwmassa. Halfrond bouwvolume met een begroeid dak, langs het water voorzien van een lichte knik in de rechte zijde. De gevelopbouw en alle raamassen zijn geschat uit de maatvoering van het pand.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-pand-bij-entrepotdok-180496-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `pand-bij-entrepotdok-180496-amsterdam.glb`, `pand-bij-entrepotdok-180496-amsterdam.json` en `pand-bij-entrepotdok-180496-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 31.7 × 25.9 × 5.7 mm en bevat 534 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN. De bronlinks staan in het catalogusbestand.
