# Rokin 158–162 (Amsterdam)

Twee pakhuisgevels met tuiten en een lager hoekpand aan de Sint Jorissteeg.

## Plaatsing en vorm

Vervangt `NL.IMBAG.Pand.0363100100092603`. De oorsprong is RD 121312.84, 486767.94 met de X-as naar het oosten. Het vaste grondpeil is 43.36 m in het PDOK-stelsel. De voet steekt 0,55 m in de ondergrond.

De dakvlakken en buitenmuren zijn afgeleid van [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100100092603) en gecontroleerd aan de hand van BAG, AHN en de PDOK-luchtfoto. Het script bevat de getrianguleerde vlakken en modelleert het gevelreliëf met vereenvoudigde, schuin ondersteunde details. Gevelopeningen zijn ondiepe nissen. De gevelverdeling is een benadering voor schaal 1:1000. Zie de [beeldreferentie](https://mforamsterdam.com/nl/de-westkant-van-het-rokin-deel-2/) en de bronnen in het catalogusbestand.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Detaillering en controle

De kozijnroeden, opschriften en het fijnste ornament zijn weggelaten vanwege de kleine printschaal. Niet-zichtbare gedeelde muren zijn vlak gelaten. De vorm is gecontroleerd met vier schuine aanzichten en een vergelijking met de PDOK-reconstructie.

## Genereren

`node scripts/generate-rokin-158-162-amsterdam.mjs` bouwt de GLB, catalogus en printversie opnieuw met `scripts/rokin-zuid.mjs` en `scripts/efteling-kit.mjs`.

De bestanden zijn `rokin-158-162-amsterdam.glb`, `rokin-158-162-amsterdam.json` en `rokin-158-162-amsterdam-1-1000.stl`. De STL op 1:1000 meet 37.5 × 37.5 × 18.6 mm en bevat 2622 driehoeken. Manifold-status: `NoError`.
