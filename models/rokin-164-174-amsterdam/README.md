# Rokin 164–174 en Muntplein 2–4 (Amsterdam)

Warenhuis V&D met een gerasterde vliesgevel, de hoek aan de Kalvertoren en de gevels van De Nederlanden van 1845 aan het Muntplein.

## Plaatsing en vorm

Vervangt `NL.IMBAG.Pand.0363100012165110`. De oorsprong is RD 121327.37, 486742.6 met de X-as naar het oosten. Het vaste grondpeil is 44.49 m in het PDOK-stelsel. De voet steekt 0,55 m in de ondergrond.

De dakvlakken en buitenmuren zijn afgeleid van [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012165110) en gecontroleerd aan de hand van BAG, AHN en de PDOK-luchtfoto. Het script bevat de getrianguleerde vlakken en modelleert het gevelreliëf met vereenvoudigde, schuin ondersteunde details. Gevelopeningen zijn ondiepe nissen. De gevelverdeling is een benadering voor schaal 1:1000. Zie de [beeldreferentie](https://mforamsterdam.com/nl/de-westkant-van-het-rokin-deel-2/) en de bronnen in het catalogusbestand.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Detaillering en controle

De kozijnroeden, opschriften en het fijnste ornament zijn weggelaten vanwege de kleine printschaal. Niet-zichtbare gedeelde muren zijn vlak gelaten. De vorm is gecontroleerd met vier schuine aanzichten en een vergelijking met de PDOK-reconstructie.

## Genereren

`node scripts/generate-rokin-164-174-amsterdam.mjs` bouwt de GLB, catalogus en printversie opnieuw met `scripts/rokin-zuid.mjs` en `scripts/efteling-kit.mjs`.

De bestanden zijn `rokin-164-174-amsterdam.glb`, `rokin-164-174-amsterdam.json` en `rokin-164-174-amsterdam-1-1000.stl`. De STL op 1:1000 meet 59.4 × 60.1 × 28 mm en bevat 6626 driehoeken. Manifold-status: `NoError`.
