# Zoutkeetsplein 82 (Amsterdam)

De gevel aan de waterzijde is circa 3,39 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012215364`. De oorsprong is RD 120809.94 / 489095.21. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 44.337 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012215364) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 4.68 m boven het gekozen maaiveld.

## Gevel en aannames

Een slagboom en bomen bedekken de gevel op de enige zichtlijn vanaf de kade. De PDOK-luchtfoto geeft een indicatie van de bouwmassa. Zeer smalle rechthoekige contour direct aan de kade. Door boomkruinen is een zelfstandig dakvlak niet zeker. De gevelopbouw en alle raamassen zijn geschat uit de maatvoering van het pand.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-zoutkeetsplein-82-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `zoutkeetsplein-82-amsterdam.glb`, `zoutkeetsplein-82-amsterdam.json` en `zoutkeetsplein-82-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 2.4 × 3.7 × 3 mm en bevat 44 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN. De bronlinks staan in het catalogusbestand.
