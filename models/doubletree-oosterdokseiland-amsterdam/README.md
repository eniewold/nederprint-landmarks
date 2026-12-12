# DoubleTree · Oosterdokskade 1–3 (Amsterdam)

Het hotel aan de Oostertoegang heeft ingesneden vleugels, een hoge glazen bovenverdieping en een geknikte gevel met een fijn raster aan het water. Het achterste bouwdeel loopt parallel aan de sporen. De kleine raaklijnen tussen dakdelen zijn met aansluitstukken dichtgezet.

## Plaatsing en vorm

Vervangt `NL.IMBAG.Pand.0363100012237484`. De oorsprong is RD 122162.15, 487768.69 met de X-as naar het oosten. Het vaste grondpeil is 44.86 m in het PDOK-stelsel. De voet ligt 0,55 m onder dat peil.

De dakvlakken en buitenmuren zijn afgeleid van [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012237484) en gecontroleerd aan de hand van BAG, AHN en de PDOK-luchtfoto. Het script bevat de getrianguleerde vlakken en modelleert het gevelreliëf met vereenvoudigde, schuin ondersteunde details. Gevelopeningen zijn ondiepe nissen. De gevelverdeling is een benadering voor schaal 1:1000. Zie de [beeldreferentie](https://arcam.nl/architectuur-gids/double-tree-hotel/) en de bronnen in het catalogusbestand.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Weggelaten en controle

De kozijnroeden, opschriften en het fijnste ornament zijn weggelaten vanwege de kleine printschaal. Niet-zichtbare gedeelde muren zijn vlak gelaten. De generator controleert de samenhang van de bouwmassa. De aanvullende controles omvatten vier schuine aanzichten en een vergelijking met de PDOK-reconstructie.

## Genereren

`node scripts/generate-doubletree-oosterdokseiland-amsterdam.mjs` bouwt de GLB, catalogus en printversie opnieuw met `scripts/rokin-zuid.mjs`, `scripts/stationsomgeving.mjs` en `scripts/efteling-kit.mjs`.

Bestanden: `doubletree-oosterdokseiland-amsterdam.glb`, `doubletree-oosterdokseiland-amsterdam.json` en `doubletree-oosterdokseiland-amsterdam-1-1000.stl`. De STL op 1:1000 meet 113 × 88.3 × 43.4 mm en bevat 14242 driehoeken. Manifold-status: `NoError`.
