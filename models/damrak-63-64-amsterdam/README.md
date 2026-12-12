# Damrak 63–64 · Cineac II (Amsterdam)

Voormalige bioscoop met gebogen, terugliggende glaspartij, zware zijpenanten, een brede luifel en een diepe zaal aan de achterzijde. De uitschieter van het aangrenzende hoge bouwblok in 3DBAG is bij het achterdak teruggebracht tot het lokale AHN-profiel.

## Plaatsing en vorm

Vervangt `NL.IMBAG.Pand.0363100012170988`. De oorsprong is RD 121461.91, 487566.77 met de X-as naar het oosten. Het vaste grondpeil is 44.33 m in het PDOK-stelsel. De voet ligt 0,55 m onder dat peil.

De dakvlakken en buitenmuren zijn afgeleid van [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012170988) en gecontroleerd aan de hand van BAG, AHN en de PDOK-luchtfoto. Het script bevat de getrianguleerde vlakken en modelleert het gevelreliëf met vereenvoudigde, schuin ondersteunde details. Gevelopeningen zijn ondiepe nissen. De gevelverdeling is een benadering voor schaal 1:1000. Zie de [beeldreferentie](https://mforamsterdam.com/nl/damrak/) en de bronnen in het catalogusbestand.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Detaillering en controle

De kozijnroeden, opschriften en het fijnste ornament zijn weggelaten vanwege de kleine printschaal. Niet-zichtbare gedeelde muren zijn vlak gelaten. De generator controleert de samenhang van de bouwmassa. De aanvullende controles omvatten vier schuine aanzichten en een vergelijking met de PDOK-reconstructie.

## Genereren

`node scripts/generate-damrak-63-64-amsterdam.mjs` bouwt de GLB, catalogus en printversie opnieuw met `scripts/rokin-zuid.mjs` en `scripts/efteling-kit.mjs`.

Bestanden: `damrak-63-64-amsterdam.glb`, `damrak-63-64-amsterdam.json` en `damrak-63-64-amsterdam-1-1000.stl`. De STL op 1:1000 meet 49.2 × 30.7 × 17.2 mm en bevat 1322 driehoeken. Manifold-status: `NoError`.
