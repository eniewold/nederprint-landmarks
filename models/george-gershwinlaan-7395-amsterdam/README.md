# George Gershwinlaan 73–95 (Amsterdam)

De gevel aan de waterzijde is circa 44,04 m breed met een uitstekende daklijst. Het model heeft 15 vensterassen en 1 bouwlaag aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012250607`. De oorsprong is RD 120183.77 / 483212.04. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 42.344 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012250607) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 42.98 m boven het gekozen maaiveld. Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 609 m².

## Gevel en aannames

De meetlijn aan het water blijft behouden. Voor de overige gevels berekent `scripts/gershwin-gevels.mjs` op elke bouwlaag de omtrek en de lokale dakhoogte. Ook de terrassen, de binnengevels en de bovenbouw krijgen zo nissen. Het ritme van deze extra ramen is geschat.

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2020/09/01/TMX7316010203-001902/pano_0000_000237/equirectangular/panorama_4000.jpg) van 2020-09-01. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-george-gershwinlaan-7395-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `george-gershwinlaan-7395-amsterdam.glb`, `george-gershwinlaan-7395-amsterdam.json` en `george-gershwinlaan-7395-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 46.1 × 30.3 × 46.4 mm en bevat 1248 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
