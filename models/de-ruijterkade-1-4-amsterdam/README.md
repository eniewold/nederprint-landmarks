# De Ruijterkade 1–4 · Ronde westvleugel (Amsterdam)

Complex met een ronde zaal, een lang driehoekig bouwdeel en een binnenlicht. De vensterreeksen volgen zowel de ronding als de schuine rooilijn aan de spoorzijde.

## Plaatsing en vorm

Vervangt `NL.IMBAG.Pand.0363100012171178`. De oorsprong is RD 121388.97, 488389.91 met de X-as naar het oosten. Het vaste grondpeil is 45.12 m in het PDOK-stelsel. De voet ligt 0,55 m onder dat peil.

De dakvlakken en buitenmuren zijn afgeleid van [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012171178) en gecontroleerd aan de hand van BAG, AHN en de PDOK-luchtfoto. Het script bevat de getrianguleerde vlakken en modelleert het gevelreliëf met vereenvoudigde, schuin ondersteunde details. Gevelopeningen zijn ondiepe nissen. De gevelverdeling is een benadering voor schaal 1:1000. Zie de [beeldreferentie](https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_1256_Track14_Sphere_00069/equirectangular/panorama_2000.jpg) en de bronnen in het catalogusbestand.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Weggelaten en controle

De kozijnroeden, opschriften en het fijnste ornament zijn weggelaten vanwege de kleine printschaal. Niet-zichtbare gedeelde muren zijn vlak gelaten. De generator controleert de samenhang van de bouwmassa. De aanvullende controles omvatten vier schuine aanzichten en een vergelijking met de PDOK-reconstructie.

## Genereren

`node scripts/generate-de-ruijterkade-1-4-amsterdam.mjs` bouwt de GLB, catalogus en printversie opnieuw met `scripts/rokin-zuid.mjs` en `scripts/efteling-kit.mjs`.

Bestanden: `de-ruijterkade-1-4-amsterdam.glb`, `de-ruijterkade-1-4-amsterdam.json` en `de-ruijterkade-1-4-amsterdam-1-1000.stl`. De STL op 1:1000 meet 101.2 × 102.1 × 28.5 mm en bevat 14160 driehoeken. Manifold-status: `NoError`.
