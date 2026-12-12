# Stettineiland 93 (Amsterdam)

De gevel aan de waterzijde is circa 4,83 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012249562`. De oorsprong is RD 120515.28 / 489783.77. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 42.592 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012249562) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 14.76 m boven het gekozen maaiveld.

## Gevel en aannames

Het nieuwbouwblok op Stettineiland is niet voldoende gedekt door recente gemeentelijke opnamen vanaf het water of de straat. De PDOK-luchtfoto geeft een indicatie van de bouwmassa. Smalle rijwoning in een doorlopend bouwblok. Dakritme en nokhoogte volgen de naburige panden, met drie vermoedelijke gevelniveaus zoals bij Stettineiland 101. De gevelopbouw en alle raamassen zijn geschat uit de maatvoering van het pand.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-stettineiland-93-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `stettineiland-93-amsterdam.glb`, `stettineiland-93-amsterdam.json` en `stettineiland-93-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 11.1 × 12.2 × 15.5 mm en bevat 200 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN. De bronlinks staan in het catalogusbestand.
