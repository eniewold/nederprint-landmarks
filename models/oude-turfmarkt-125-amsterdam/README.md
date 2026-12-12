# Oude Turfmarkt 125 · Binnengasthuis (Amsterdam)

Voormalige kraamkliniek met symmetrische kadegevel, lange zijvleugels en afzonderlijke achterbouw bij het Turfdraagsterpad. De huidige PDOK-tegel koppelt de achtervleugel op het Turfdraagsterpad aan hetzelfde pand. De twee volumes blijven apart gesloten.

## Plaatsing en vorm

Vervangt `NL.IMBAG.Pand.0363100012165686`. De oorsprong is RD 121356.86, 486907.74 met de X-as naar het oosten. Het vaste grondpeil is 44.48 m in het PDOK-stelsel. De voet steekt 0,55 m in de ondergrond.

De dakvlakken en buitenmuren zijn afgeleid van [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012165686) en gecontroleerd aan de hand van BAG, AHN en de PDOK-luchtfoto. Het script bevat de getrianguleerde vlakken en modelleert het gevelreliëf met vereenvoudigde, schuin ondersteunde details. Gevelopeningen zijn ondiepe nissen. De gevelverdeling is een benadering voor schaal 1:1000. Zie de [beeldreferentie](https://mforamsterdam.com/the-east-side-of-rokin/) en de bronnen in het catalogusbestand.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Detaillering en controle

De kozijnroeden, opschriften en het fijnste ornament zijn weggelaten vanwege de kleine printschaal. Niet-zichtbare gedeelde muren zijn vlak gelaten. De vorm is gecontroleerd met vier schuine aanzichten en een vergelijking met de PDOK-reconstructie.

## Genereren

`node scripts/generate-oude-turfmarkt-125-amsterdam.mjs` bouwt de GLB, catalogus en printversie opnieuw met `scripts/rokin-zuid.mjs` en `scripts/efteling-kit.mjs`.

De bestanden zijn `oude-turfmarkt-125-amsterdam.glb`, `oude-turfmarkt-125-amsterdam.json` en `oude-turfmarkt-125-amsterdam-1-1000.stl`. De STL op 1:1000 meet 120.3 × 31.6 × 23.6 mm en bevat 11814 driehoeken. Manifold-status: `NoError`.
