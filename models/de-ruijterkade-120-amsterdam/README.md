# De Ruijterkade 120 (Amsterdam)

Dubbel bedrijfspand met twee brede erkers boven de poorten, een hoger bekroonde linkerhelft en een doorlopende verdiepingslijst.

## Plaatsing en vorm

Vervangt `NL.IMBAG.Pand.0363100012170287`. De oorsprong is RD 122255.88, 487858.67 met de X-as naar het oosten. Het vaste grondpeil is 44.3 m in het PDOK-stelsel. De voet ligt 0,55 m onder dat peil.

De dakvlakken en buitenmuren zijn afgeleid van [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012170287) en gecontroleerd aan de hand van BAG, AHN en de PDOK-luchtfoto. Het script bevat de getrianguleerde vlakken en modelleert het gevelreliëf met vereenvoudigde, schuin ondersteunde details. Gevelopeningen zijn ondiepe nissen. De gevelverdeling is een benadering voor schaal 1:1000. Zie de [beeldreferentie](https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-12-23_09-14-39_16160/equirectangular/panorama_2000.jpg) en de bronnen in het catalogusbestand.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Weggelaten en controle

De kozijnroeden, opschriften en het fijnste ornament zijn weggelaten vanwege de kleine printschaal. Niet-zichtbare gedeelde muren zijn vlak gelaten. De generator controleert de samenhang van de bouwmassa. De aanvullende controles omvatten vier schuine aanzichten en een vergelijking met de PDOK-reconstructie.

## Genereren

`node scripts/generate-de-ruijterkade-120-amsterdam.mjs` bouwt de GLB, catalogus en printversie opnieuw met `scripts/rokin-zuid.mjs`, `scripts/stationsomgeving.mjs` en `scripts/efteling-kit.mjs`.

Bestanden: `de-ruijterkade-120-amsterdam.glb`, `de-ruijterkade-120-amsterdam.json` en `de-ruijterkade-120-amsterdam-1-1000.stl`. De STL op 1:1000 meet 27.4 × 28.7 × 20.3 mm en bevat 1084 driehoeken. Manifold-status: `NoError`.
