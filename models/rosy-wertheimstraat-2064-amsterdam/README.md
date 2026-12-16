# Rosy Wertheimstraat 20–64 (Amsterdam)

De gevel aan de waterzijde is circa 15,34 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 2 bouwlagen aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012240478`. De oorsprong is RD 120138.52 / 483210.98. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 42.578 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012240478) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 23.58 m boven het gekozen maaiveld.

## Gevel en aannames

De meetlijn aan het water blijft behouden. Voor de overige gevels berekent `scripts/gershwin-gevels.mjs` op elke bouwlaag de omtrek en de lokale dakhoogte. Ook de terrassen, de binnengevels en de bovenbouw krijgen zo nissen. Het ritme van deze extra ramen is geschat.

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-15_13-02-15_00626/equirectangular/panorama_4000.jpg) van 2025-07-15. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-rosy-wertheimstraat-2064-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `rosy-wertheimstraat-2064-amsterdam.glb`, `rosy-wertheimstraat-2064-amsterdam.json` en `rosy-wertheimstraat-2064-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 15.4 × 42 × 24.1 mm en bevat 826 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.

## Dubbele kaartgeometrie

PDOK toont onder `NL.IMBAG.Pand.0363100012240476` nogmaals bovengrondse delen van het bouwblok. Deze tweede identificatie onderdrukt die dubbele weergave. De bovengrondse panden houden elk hun eigen contour.
