# Stromarkt 2 (Amsterdam)

Hoekpand met terugliggende lage uitbouw, gesloten penant aan de waterkant en een brede, uitkragende daklijst.

## Plaatsing en vorm

Vervangt `NL.IMBAG.Pand.0363100012171106`. De oorsprong is RD 121417.9, 487947.83 met de X-as naar het oosten. Het vaste grondpeil is 43.762 m in het PDOK-stelsel. De voet ligt 0,55 m onder dat peil.

De dakvlakken en buitenmuren zijn afgeleid van [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012171106) en gecontroleerd aan de hand van BAG, AHN en de PDOK-luchtfoto. Het script bevat de getrianguleerde vlakken en modelleert het gevelreliëf met vereenvoudigde, schuin ondersteunde details. Gevelopeningen zijn ondiepe nissen. De vensterindeling volgt het gemeentelijke panorama uit juni 2025 en is een benadering voor schaal 1:1000. Zie de [beeldreferentie](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01180/equirectangular/panorama_4000.jpg) en de bronnen in het catalogusbestand.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Weggelaten en controle

De kozijnroeden, opschriften en het fijnste ornament zijn weggelaten vanwege de kleine printschaal. Niet-zichtbare gedeelde muren zijn vlak gelaten. De generator controleert de samenhang van de bouwmassa. De aanvullende controles omvatten vier schuine aanzichten en een vergelijking met de PDOK-reconstructie.

## Genereren

`node scripts/generate-stromarkt-2-amsterdam.mjs` bouwt de GLB, catalogus en printversie opnieuw met `scripts/rokin-zuid.mjs` en `scripts/efteling-kit.mjs`.

Bestanden: `stromarkt-2-amsterdam.glb`, `stromarkt-2-amsterdam.json` en `stromarkt-2-amsterdam-1-1000.stl`. De STL op 1:1000 meet 10.2 × 12.1 × 16.6 mm en bevat 276 driehoeken. Manifold-status: `NoError`.
