# Pand bij Dijksgracht (170410) (Amsterdam)

De gevel aan de waterzijde is circa 4,48 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012170410`. De oorsprong is RD 123054.71 / 487554.21. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 44.664 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012170410) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 11.8 m boven het gekozen maaiveld.

## Gevel en aannames

De zichtlijn vanaf de overzijde loopt tegen een afgemeerd vaartuig of woonboot aan. De PDOK-luchtfoto geeft een indicatie van de bouwmassa. Smal vrijstaand bouwvlak onder bomen langs het plein. De hoogste AHN-punten horen bij de boomkruinen. De gevelopbouw en alle raamassen zijn geschat uit de maatvoering van het pand.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-pand-bij-dijksgracht-170410-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `pand-bij-dijksgracht-170410-amsterdam.glb`, `pand-bij-dijksgracht-170410-amsterdam.json` en `pand-bij-dijksgracht-170410-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 7.1 × 11.8 × 3.2 mm en bevat 116 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN. De bronlinks staan in het catalogusbestand.
