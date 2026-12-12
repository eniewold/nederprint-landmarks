# De Droogbak · Spoorwegkantoor (Amsterdam)

Voormalig administratiegebouw van de Hollandsche IJzeren Spoorweg-Maatschappij. De vier vleugels omsluiten de overdekte binnenplaats. Het hoofdportaal is bekroond met een eigen topgevel. De binnenplaats die in de BAG als opening staat is in de praktijk overdekt met glas. De vereenvoudigde kap ligt op het peil van de AHN-metingen en is in de massieve print tot de voet doorgetrokken.

## Plaatsing en vorm

Vervangt `NL.IMBAG.Pand.0363100012171155`. De oorsprong is RD 121410.54, 488172.94 met de X-as naar het oosten. Het vaste grondpeil is 44.99 m in het PDOK-stelsel. De voet ligt 0,55 m onder dat peil.

De dakvlakken en buitenmuren zijn afgeleid van [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012171155) en gecontroleerd aan de hand van BAG, AHN en de PDOK-luchtfoto. Het script bevat de getrianguleerde vlakken en modelleert het gevelreliëf met vereenvoudigde, schuin ondersteunde details. Gevelopeningen zijn ondiepe nissen. De gevelverdeling is een benadering voor schaal 1:1000. Zie de [beeldreferentie](https://monumentenregister.cultureelerfgoed.nl/monumenten/518416) en de bronnen in het catalogusbestand.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Weggelaten en controle

De kozijnroeden, opschriften en het fijnste ornament zijn weggelaten vanwege de kleine printschaal. Niet-zichtbare gedeelde muren zijn vlak gelaten. De generator controleert de samenhang van de bouwmassa. De aanvullende controles omvatten vier schuine aanzichten en een vergelijking met de PDOK-reconstructie.

## Genereren

`node scripts/generate-droogbak-1-amsterdam.mjs` bouwt de GLB, catalogus en printversie opnieuw met `scripts/rokin-zuid.mjs`, `scripts/stationsomgeving.mjs` en `scripts/efteling-kit.mjs`.

Bestanden: `droogbak-1-amsterdam.glb`, `droogbak-1-amsterdam.json` en `droogbak-1-amsterdam-1-1000.stl`. De STL op 1:1000 meet 71.4 × 74.8 × 29.8 mm en bevat 21912 driehoeken. Manifold-status: `NoError`.
