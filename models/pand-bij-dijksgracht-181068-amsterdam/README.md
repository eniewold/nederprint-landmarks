# Pand bij Dijksgracht (181068) (Amsterdam)

De gevel aan de waterzijde is circa 12,6 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 1 bouwlaag aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012181068`. De oorsprong is RD 123028.66 / 487561.76. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 44.706 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012181068) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 12.96 m boven het gekozen maaiveld. Voor ontbrekende dakdelen is de BAG-omtrek aangevuld met een prisma per uitbouw op de lokale mediane AHN-hoogte.

## Gevel en aannames

De zichtlijn vanaf de overzijde loopt tegen een afgemeerd vaartuig of woonboot aan. De PDOK-luchtfoto geeft een indicatie van de bouwmassa. Rechthoekig bouwvlak onder bomen, vermoedelijk laag. De hoogste AHN-punten horen bij de boomkruinen. De gevelopbouw en alle raamassen zijn geschat uit de maatvoering van het pand.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-pand-bij-dijksgracht-181068-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `pand-bij-dijksgracht-181068-amsterdam.glb`, `pand-bij-dijksgracht-181068-amsterdam.json` en `pand-bij-dijksgracht-181068-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 14.3 × 11.6 × 9.6 mm en bevat 378 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN. De bronlinks staan in het catalogusbestand.
