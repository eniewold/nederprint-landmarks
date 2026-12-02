# Voormalige Sint-Michaëlskerk (Blokker)

De voormalige rooms-katholieke Sint-Michaëlskerk aan Westerblokker 44 is in 1852–1853 gebouwd naar ontwerp van Theo Molkenboer. De kerk verloor haar religieuze functie in 1972. Stadsherstel Hoorn liet in 2014 replica's van de torenspits en de pinakels plaatsen. Na de restauratie en verbouwing van 2017–2018 is het gebouw als Blokkerk in gebruik voor kantoor- en vergaderruimte. De kerk is gemeentelijk monument 0405/WN040.

## Bronnen en maten

- [Kerkenvisie van de gemeente Hoorn](https://mooinoord-holland.nl/wp-content/uploads/2025/01/KV_boekje_2021_A5_defdef_mail.pdf#page=48), [Open Monumentendag](https://www.openmonumentendag.nl/monument/sint-michaelkerk-2/), [restauratie door Pronk Bouw](https://pronkbouw.nl/projecten/blokker-voormalige-sint-michaelskerk) en [huidige verhuur als Blokkerk](https://www.blokkerk.nl/).
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0405100000551781). Kerkpand `0405100000551781` is 457,06 m² en omvat de toren, langsbeuk en lage aanbouwen. De aansluitende [voormalige pastorie Westerblokker 46](https://www.erfgoedhoorn.nl/wp-content/uploads/2017/07/Basisdocument-Monumenten-Hoorn.pdf#page=69) heeft eigen BAG-pand `0405100000534746` en behoudt haar kaartgeometrie. RD-oorsprong (135139, 519431) en lokale X-as 119,95° vanaf RD-oost, richting portaal.
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) (AHN5 DSM en DTM op 0,5 m) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0). DTM-monsters langs de kerkvoet liggen tussen circa −0,28 en +0,11 m NAP. De modeldatum is −0,07 m NAP, offset 0 m en GLB-voet op lokaal −0,50 m.
- De hoofdschipnok meet circa +12,94 m NAP. In de torenzone raakt AHN +18,54 m NAP. De 3DBAG-reconstructie loopt lokaal tot +19,77 m. De smalle leien spits komt in het model op +20,37 m NAP, geschat met de restauratiefoto’s en de in de [plaatsingsdocumentatie genoemde pinakels van 4,5 m](https://erfgoedstem.nl/feestelijke-plaatsing-toren-op-molkenboer-kerk-st-michael-te-blokker/).
- Gevelprofielen, rondboognissen, pilasters, lijsten, voorste treden en frontalen zijn uit de [foto’s van de restaurateur](https://pronkbouw.nl/projecten/blokker-voormalige-sint-michaelskerk) en [Open Monumentendag](https://www.openmonumentendag.nl/monument/sint-michaelkerk-2/) geschat. De achterzijde en de lage aansluitingen zijn vereenvoudigd met de luchtfoto, raamzicht van binnenuit en de gemeten dakvlakken. Roeden, galmlamellen, het vergulde topornament en kleine decoratie zijn voor de printschaal weggelaten.

## Model en print

- De node `building:kerk` omvat het schip, de lagere langsbeuk, de toren met vier frontalen, twee voorgevelpinakels en de kleine aanbouwen.
- `voormalige-sint-michaelskerk-blokker-1-1000.stl` is ongeveer 31,77 × 17,82 × 20,94 mm met vlakke bodem. Manifold meldt één gesloten lichaam met genus 0 en 2.148 driehoeken. De geometrische controle geeft geen neerwaartse vlakken steiler dan 45° boven de bodem.
- Reproduceer vanuit de repo met `node scripts/generate-voormalige-sint-michaelskerk-blokker.mjs`.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.66198/5.09364/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
