# Maison de Bonneterie · Rokin 138–148 (Amsterdam)

Voormalig warenhuis met arcade, middenrisaliet, geprofileerde kroonlijst en glazen lichtkoepel.

## Plaatsing en vorm

Vervangt `NL.IMBAG.Pand.0363100012175222`. De oorsprong is RD 121281.63, 486800.51 met de X-as naar het oosten. Het vaste grondpeil is 43.36 m in het PDOK-stelsel. De voet steekt 0,55 m in de ondergrond.

De dakvlakken en buitenmuren zijn afgeleid van [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175222) en gecontroleerd aan de hand van BAG, AHN en de PDOK-luchtfoto. Het script bevat de getrianguleerde vlakken en modelleert het gevelreliëf met vereenvoudigde, schuin ondersteunde details. Gevelopeningen zijn ondiepe nissen. De gevelverdeling is een benadering voor schaal 1:1000. Zie de [beeldreferentie](https://mforamsterdam.com/nl/de-westkant-van-het-rokin-deel-2/) en de bronnen in het catalogusbestand.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Detaillering en controle

De kozijnroeden, opschriften en het fijnste ornament zijn weggelaten vanwege de kleine printschaal. Niet-zichtbare gedeelde muren zijn vlak gelaten. De vorm is gecontroleerd met vier schuine aanzichten en een vergelijking met de PDOK-reconstructie.

## Genereren

`node scripts/generate-maison-de-bonneterie-amsterdam.mjs` bouwt de GLB, catalogus en printversie opnieuw met `scripts/rokin-zuid.mjs` en `scripts/efteling-kit.mjs`.

De bestanden zijn `maison-de-bonneterie-amsterdam.glb`, `maison-de-bonneterie-amsterdam.json` en `maison-de-bonneterie-amsterdam-1-1000.stl`. De STL op 1:1000 meet 55.7 × 35.4 × 26.3 mm en bevat 7132 driehoeken. Manifold-status: `NoError`.
