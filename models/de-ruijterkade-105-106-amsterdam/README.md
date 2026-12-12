# De Ruijterkade 105–106 (Amsterdam)

Het hoekpand heeft een afgeschuinde entree, brede rondboogvensters op de verdieping, horizontale banden en een kleine dakkapel. De smalle hoge strook langs de scheidingsmuur in de automatische reconstructie is verlaagd naar het peil van het eigen dakvlak. Hoogteverschillen met het aansluitende buurpand zijn gecontroleerd op de luchtfoto, in het AHN en aan de gevels.

## Plaatsing en vorm

Vervangt `NL.IMBAG.Pand.0363100012181960`. De oorsprong is RD 122181.29, 487877.31 met de X-as naar het oosten. Het vaste grondpeil is 44.56 m in het PDOK-stelsel. De voet ligt 0,55 m onder dat peil.

De dakvlakken en buitenmuren zijn afgeleid van [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012181960) en gecontroleerd aan de hand van BAG, AHN en de PDOK-luchtfoto. Het script bevat de getrianguleerde vlakken en modelleert het gevelreliëf met vereenvoudigde, schuin ondersteunde details. Gevelopeningen zijn ondiepe nissen. De gevelverdeling is een benadering voor schaal 1:1000. Zie de [beeldreferentie](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_09-52-43_02012/equirectangular/panorama_2000.jpg) en de bronnen in het catalogusbestand.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Weggelaten en controle

De kozijnroeden, opschriften en het fijnste ornament zijn weggelaten vanwege de kleine printschaal. Niet-zichtbare gedeelde muren zijn vlak gelaten. De generator controleert de samenhang van de bouwmassa. De aanvullende controles omvatten vier schuine aanzichten en een vergelijking met de PDOK-reconstructie.

## Genereren

`node scripts/generate-de-ruijterkade-105-106-amsterdam.mjs` bouwt de GLB, catalogus en printversie opnieuw met `scripts/rokin-zuid.mjs` en `scripts/efteling-kit.mjs`.

Bestanden: `de-ruijterkade-105-106-amsterdam.glb`, `de-ruijterkade-105-106-amsterdam.json` en `de-ruijterkade-105-106-amsterdam-1-1000.stl`. De STL op 1:1000 meet 17.9 × 23.6 × 16.4 mm en bevat 2740 driehoeken. Manifold-status: `NoError`.
