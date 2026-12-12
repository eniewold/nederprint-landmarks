# Damrak 22 · Steigerhuis (Amsterdam)

Paviljoen met een loket aan de kadezijde, lage borstwering, zijdeur en een opbouw midden op het dak. De voet staat op het waterpeil van de PDOK-tegel. De drijvende steiger, losse borden en boten vallen buiten het gebouw.

## Plaatsing en vorm

Vervangt `NL.IMBAG.Pand.0363100012178821`. De oorsprong is RD 121675.64, 487706.1 met de X-as naar het oosten. Het vaste grondpeil is 42.94 m in het PDOK-stelsel. De voet ligt 0,55 m onder dat peil.

De dakvlakken en buitenmuren zijn afgeleid van [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012178821) en gecontroleerd aan de hand van BAG, AHN en de PDOK-luchtfoto. Het script bevat de getrianguleerde vlakken en modelleert het gevelreliëf met vereenvoudigde, schuin ondersteunde details. Gevelopeningen zijn ondiepe nissen. De gevelverdeling is een benadering voor schaal 1:100. Zie de [beeldreferentie](https://www.straatfoto-amsterdam.nl/d/damrak.htm) en de bronnen in het catalogusbestand.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Detaillering en controle

De kozijnroeden, opschriften en het fijnste ornament zijn weggelaten vanwege de kleine printschaal. Niet-zichtbare gedeelde muren zijn vlak gelaten. De generator controleert de samenhang van de bouwmassa. De aanvullende controles omvatten vier schuine aanzichten en een vergelijking met de PDOK-reconstructie.

## Genereren

`node scripts/generate-damrak-22-steiger-amsterdam.mjs` bouwt de GLB, catalogus en printversie opnieuw met `scripts/rokin-zuid.mjs` en `scripts/efteling-kit.mjs`.

Bestanden: `damrak-22-steiger-amsterdam.glb`, `damrak-22-steiger-amsterdam.json` en `damrak-22-steiger-amsterdam-1-100.stl`. De STL op 1:100 meet 94.9 × 87.1 × 49.4 mm en bevat 556 driehoeken. Manifold-status: `NoError`.
