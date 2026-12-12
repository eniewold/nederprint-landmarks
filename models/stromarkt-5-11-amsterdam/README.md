# Stromarkt 5–11 (Amsterdam)

Twee topgevels naast elkaar. Links ligt een brede etalage tussen de deuren, rechts drie ingangen onder de vensters. De boomkroon bedekt een deel van de rechter geveltop.

## Plaatsing en vorm

Vervangt `NL.IMBAG.Pand.0363100012171119`. De oorsprong is RD 121449.22, 487980.12 met de X-as naar het oosten. Het vaste grondpeil is 44.172 m in het PDOK-stelsel. De voet ligt 0,55 m onder dat peil.

De dakvlakken en buitenmuren zijn afgeleid van [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012171119) en gecontroleerd aan de hand van BAG, AHN en de PDOK-luchtfoto. Het script bevat de getrianguleerde vlakken en modelleert het gevelreliëf met vereenvoudigde, schuin ondersteunde details. Gevelopeningen zijn ondiepe nissen. De vensterindeling volgt het gemeentelijke panorama uit juni 2025 en is een benadering voor schaal 1:1000. Zie de [beeldreferentie](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01067/equirectangular/panorama_4000.jpg) en de bronnen in het catalogusbestand.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Weggelaten en controle

De kozijnroeden, opschriften en het fijnste ornament zijn weggelaten vanwege de kleine printschaal. Niet-zichtbare gedeelde muren zijn vlak gelaten. De generator controleert de samenhang van de bouwmassa. De aanvullende controles omvatten vier schuine aanzichten en een vergelijking met de PDOK-reconstructie.

## Genereren

`node scripts/generate-stromarkt-5-11-amsterdam.mjs` bouwt de GLB, catalogus en printversie opnieuw met `scripts/rokin-zuid.mjs`, `scripts/stationsomgeving.mjs` en `scripts/efteling-kit.mjs`.

Bestanden: `stromarkt-5-11-amsterdam.glb`, `stromarkt-5-11-amsterdam.json` en `stromarkt-5-11-amsterdam-1-1000.stl`. De STL op 1:1000 meet 14.2 × 17.8 × 13.9 mm en bevat 988 driehoeken. Manifold-status: `NoError`.
