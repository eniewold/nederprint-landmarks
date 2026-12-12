# Hasselaerssteeg · Binnenhuis (Amsterdam)

Klein zelfstandig geregistreerd bouwdeel tussen de vleugels aan de Hasselaerssteeg. Smalle vensters liggen aan het binnenhof.

## Plaatsing en vorm

Vervangt `NL.IMBAG.Pand.0363100012178329`. De oorsprong is RD 121623.48, 487810.77 met de X-as naar het oosten. Het vaste grondpeil is 45.04 m in het PDOK-stelsel. De voet ligt 0,55 m onder dat peil.

De dakvlakken en buitenmuren zijn afgeleid van [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012178329) en gecontroleerd aan de hand van BAG, AHN en de PDOK-luchtfoto. Het script bevat de getrianguleerde vlakken en modelleert het gevelreliëf met vereenvoudigde, schuin ondersteunde details. Gevelopeningen zijn ondiepe nissen. De gevelverdeling is een benadering voor schaal 1:100. Zie de [beeldreferentie](https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track01_Sphere_00016/equirectangular/panorama_2000.jpg) en de bronnen in het catalogusbestand.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Weggelaten en controle

De kozijnroeden, opschriften en het fijnste ornament zijn weggelaten vanwege de kleine printschaal. Niet-zichtbare gedeelde muren zijn vlak gelaten. De generator controleert de samenhang van de bouwmassa. De aanvullende controles omvatten vier schuine aanzichten en een vergelijking met de PDOK-reconstructie.

## Genereren

`node scripts/generate-hasselaerssteeg-binnenplaats-amsterdam.mjs` bouwt de GLB, catalogus en printversie opnieuw met `scripts/rokin-zuid.mjs` en `scripts/efteling-kit.mjs`.

Bestanden: `hasselaerssteeg-binnenplaats-amsterdam.glb`, `hasselaerssteeg-binnenplaats-amsterdam.json` en `hasselaerssteeg-binnenplaats-amsterdam-1-100.stl`. De STL op 1:100 meet 71.6 × 63.8 × 123 mm en bevat 286 driehoeken. Manifold-status: `NoError`.
