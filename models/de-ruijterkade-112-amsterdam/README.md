# De Ruijterkade 112 (Amsterdam)

Glazen voorgevel met smalle verticale stijlen voor de bovenste verdiepingen en een tweelaagse stenen voet met losse rechthoekige vensters.

## Plaatsing en vorm

Vervangt `NL.IMBAG.Pand.0363100012181957`. De oorsprong is RD 122217.61, 487866.71 met de X-as naar het oosten. Het vaste grondpeil is 44.29 m in het PDOK-stelsel. De voet ligt 0,55 m onder dat peil.

De dakvlakken en buitenmuren zijn afgeleid van [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012181957) en gecontroleerd aan de hand van BAG, AHN en de PDOK-luchtfoto. Het script bevat de getrianguleerde vlakken en modelleert het gevelreliëf met vereenvoudigde, schuin ondersteunde details. Gevelopeningen zijn ondiepe nissen. De gevelverdeling is een benadering voor schaal 1:1000. Zie de [beeldreferentie](https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_1256_Track05_Sphere_00169/equirectangular/panorama_2000.jpg) en de bronnen in het catalogusbestand.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Weggelaten en controle

De kozijnroeden, opschriften en het fijnste ornament zijn weggelaten vanwege de kleine printschaal. Niet-zichtbare gedeelde muren zijn vlak gelaten. De generator controleert de samenhang van de bouwmassa. De aanvullende controles omvatten vier schuine aanzichten en een vergelijking met de PDOK-reconstructie.

## Genereren

`node scripts/generate-de-ruijterkade-112-amsterdam.mjs` bouwt de GLB, catalogus en printversie opnieuw met `scripts/rokin-zuid.mjs` en `scripts/efteling-kit.mjs`.

Bestanden: `de-ruijterkade-112-amsterdam.glb`, `de-ruijterkade-112-amsterdam.json` en `de-ruijterkade-112-amsterdam-1-1000.stl`. De STL op 1:1000 meet 21.3 × 27.6 × 28.3 mm en bevat 3606 driehoeken. Manifold-status: `NoError`.
