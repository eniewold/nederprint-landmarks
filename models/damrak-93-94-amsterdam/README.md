# Damrak 93–94 · De Roode Leeuw (Amsterdam)

Hotel en brasserie met vijf vensterassen, boogvensters op de bel-etage en een doorlopend balkon boven de lage terrasuitbouw.

## Plaatsing en vorm

Vervangt `NL.IMBAG.Pand.0363100012168115`. De oorsprong is RD 121381.12, 487435.34 met de X-as naar het oosten. Het vaste grondpeil is 44.21 m in het PDOK-stelsel. De voet ligt 0,55 m onder dat peil.

De dakvlakken en buitenmuren zijn afgeleid van [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012168115) en gecontroleerd aan de hand van BAG, AHN en de PDOK-luchtfoto. Het script bevat de getrianguleerde vlakken en modelleert het gevelreliëf met vereenvoudigde, schuin ondersteunde details. Gevelopeningen zijn ondiepe nissen. De gevelverdeling is een benadering voor schaal 1:1000. Zie de [beeldreferentie](https://mforamsterdam.com/nl/damrak/) en de bronnen in het catalogusbestand.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Detaillering en controle

De kozijnroeden, opschriften en het fijnste ornament zijn weggelaten vanwege de kleine printschaal. Niet-zichtbare gedeelde muren zijn vlak gelaten. De generator controleert de samenhang van de bouwmassa. De aanvullende controles omvatten vier schuine aanzichten en een vergelijking met de PDOK-reconstructie.

## Genereren

`node scripts/generate-damrak-93-94-amsterdam.mjs` bouwt de GLB, catalogus en printversie opnieuw met `scripts/rokin-zuid.mjs` en `scripts/efteling-kit.mjs`.

Bestanden: `damrak-93-94-amsterdam.glb`, `damrak-93-94-amsterdam.json` en `damrak-93-94-amsterdam-1-1000.stl`. De STL op 1:1000 meet 28 × 24.1 × 22.2 mm en bevat 2904 driehoeken. Manifold-status: `NoError`.
