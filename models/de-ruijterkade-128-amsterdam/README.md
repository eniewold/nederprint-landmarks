# De Ruijterkade 128 (Amsterdam)

Hoekpand met brede rechthoekige vensters, een hoge begane grond en een terugliggende kap. De zijgevel volgt de verspringing in de steeg. De smalle hoge strook langs de scheidingsmuur in de automatische reconstructie is verlaagd naar het peil van het eigen dakvlak. Hoogteverschillen met het aansluitende buurpand zijn gecontroleerd op de luchtfoto, in het AHN en aan de gevels.

## Plaatsing en vorm

Vervangt `NL.IMBAG.Pand.0363100012170693`. De oorsprong is RD 122311.52, 487845.93 met de X-as naar het oosten. Het vaste grondpeil is 44.26 m in het PDOK-stelsel. De voet ligt 0,55 m onder dat peil.

De dakvlakken en buitenmuren zijn afgeleid van [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012170693) en gecontroleerd aan de hand van BAG, AHN en de PDOK-luchtfoto. Het script bevat de getrianguleerde vlakken en modelleert het gevelreliëf met vereenvoudigde, schuin ondersteunde details. Gevelopeningen zijn ondiepe nissen. De gevelverdeling is een benadering voor schaal 1:1000. Zie de [beeldreferentie](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_09-52-43_01982/equirectangular/panorama_2000.jpg) en de bronnen in het catalogusbestand.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Weggelaten en controle

De kozijnroeden, opschriften en het fijnste ornament zijn weggelaten vanwege de kleine printschaal. Niet-zichtbare gedeelde muren zijn vlak gelaten. De generator controleert de samenhang van de bouwmassa. De aanvullende controles omvatten vier schuine aanzichten en een vergelijking met de PDOK-reconstructie.

## Genereren

`node scripts/generate-de-ruijterkade-128-amsterdam.mjs` bouwt de GLB, catalogus en printversie opnieuw met `scripts/rokin-zuid.mjs` en `scripts/efteling-kit.mjs`.

Bestanden: `de-ruijterkade-128-amsterdam.glb`, `de-ruijterkade-128-amsterdam.json` en `de-ruijterkade-128-amsterdam-1-1000.stl`. De STL op 1:1000 meet 21.6 × 27.4 × 20 mm en bevat 2026 driehoeken. Manifold-status: `NoError`.
