# Singel · Westelijk kadehuis (Amsterdam)

Klein huisje naast de brug met licht hellend dak en een terugliggende deur en luik aan de kade.

## Plaatsing en vorm

Vervangt `NL.IMBAG.Pand.0363100012179483`. De oorsprong is RD 121425.86, 488024.43 met de X-as naar het oosten. Het vaste grondpeil is 45.47 m in het PDOK-stelsel. De voet ligt 0,55 m onder dat peil.

De dakvlakken en buitenmuren zijn afgeleid van [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012179483) en gecontroleerd aan de hand van BAG, AHN en de PDOK-luchtfoto. Het script bevat de getrianguleerde vlakken en modelleert het gevelreliëf met vereenvoudigde, schuin ondersteunde details. Gevelopeningen zijn ondiepe nissen. De gevelverdeling is een benadering voor schaal 1:100. Zie de [beeldreferentie](https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001975/pano_0000_001513/equirectangular/panorama_2000.jpg) en de bronnen in het catalogusbestand.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Weggelaten en controle

De kozijnroeden, opschriften en het fijnste ornament zijn weggelaten vanwege de kleine printschaal. Niet-zichtbare gedeelde muren zijn vlak gelaten. De generator controleert de samenhang van de bouwmassa. De aanvullende controles omvatten vier schuine aanzichten en een vergelijking met de PDOK-reconstructie.

## Genereren

`node scripts/generate-singel-kadehuis-west-amsterdam.mjs` bouwt de GLB, catalogus en printversie opnieuw met `scripts/rokin-zuid.mjs` en `scripts/efteling-kit.mjs`.

Bestanden: `singel-kadehuis-west-amsterdam.glb`, `singel-kadehuis-west-amsterdam.json` en `singel-kadehuis-west-amsterdam-1-100.stl`. De STL op 1:100 meet 53 × 53.5 × 31.7 mm en bevat 92 driehoeken. Manifold-status: `NoError`.
