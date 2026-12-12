# Oude Turfmarkt 122 (Amsterdam)

Smalle kiosk langs de kade met een loket, dienstdeur en afgeronde luifel op een steun.

## Plaatsing en vorm

Vervangt `NL.IMBAG.Pand.0363100012175263`. De oorsprong is RD 121313.78, 486923.46 met de X-as naar het oosten. Het vaste grondpeil is 44.65 m in het PDOK-stelsel. De voet steekt 0,55 m in de ondergrond.

De dakvlakken en buitenmuren zijn afgeleid van [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175263) en gecontroleerd aan de hand van BAG, AHN en de PDOK-luchtfoto. Het script bevat de getrianguleerde vlakken en modelleert het gevelreliëf met vereenvoudigde, schuin ondersteunde details. Gevelopeningen zijn ondiepe nissen. De gevelverdeling is een benadering voor schaal 1:1000. Zie de [beeldreferentie](https://mforamsterdam.com/the-east-side-of-rokin/) en de bronnen in het catalogusbestand.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Detaillering en controle

De kozijnroeden, opschriften en het fijnste ornament zijn weggelaten vanwege de kleine printschaal. Niet-zichtbare gedeelde muren zijn vlak gelaten. De vorm is gecontroleerd met vier schuine aanzichten en een vergelijking met de PDOK-reconstructie.

## Genereren

`node scripts/generate-oude-turfmarkt-122-amsterdam.mjs` bouwt de GLB, catalogus en printversie opnieuw met `scripts/rokin-zuid.mjs` en `scripts/efteling-kit.mjs`.

De bestanden zijn `oude-turfmarkt-122-amsterdam.glb`, `oude-turfmarkt-122-amsterdam.json` en `oude-turfmarkt-122-amsterdam-1-100.stl`. De STL op 1:100 meet 36.4 × 68.5 × 36.9 mm en bevat 132 driehoeken. Manifold-status: `NoError`.
