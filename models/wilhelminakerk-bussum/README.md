# Wilhelminakerk (Bussum)

De Wilhelminakerk aan Wilhelminaplantsoen 14 is in 1925–1926 gebouwd naar ontwerp van Tjeerd Kuipers. De kruiskerk in de stijl van de Amsterdamse School is een gemeentelijk monument en in gebruik door de Protestantse Gemeente Bussum. Kerkzaal, toren en lage zuidelijke ruimten zijn onderdeel van dit model. De aansluitende voormalige kosterswoning heeft een afzonderlijk BAG-pand.

## Bronnen en maten

- [Geschiedenis van het gebouw bij de kerk](https://www.wilhelminakerkbussum.nl/gebouw/), [Open Monumentendag](https://www.openmonumentendag.nl/monument/wilhelminakerk/) en [Historische Kring Bussum](https://www.historischekringbussum.nl/publicaties/foto-van-de-maand/3347-oktober-2025).
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0381100000117812). Kerkpand `0381100000117812` meet 806,35 m². De zuidelijk aansluitende voormalige kosterswoning `0381100000111289` behoudt haar kaartgeometrie. RD-oorsprong (139708, 476452), lokale X-as −0,88° vanaf RD-oost en portaal aan positieve Y.
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) (AHN5 DSM en DTM op 0,5 m) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0). DTM-monsters langs kerkvoet en plantsoen vallen rond +1,20 tot +1,61 m NAP. De modeldatum is +1,37 m NAP, offset 0 m en GLB-voet op lokaal −0,50 m.
- De hoofdschipnok meet circa +21,61 m NAP en de dwarse nok circa +19,14 m NAP. De torenschouder ligt blijkens AHN rond +32,4 tot +32,7 m NAP. Nabij de metaalbekroning bereikt AHN +40,50 m NAP. De leien spits gaat tot +40,32 m NAP, geschat uit de bovenste meetpunten en het gevelbeeld.
- [Schuine foto's van toren, portaal, hoofdgevel en de kosterswoning](https://www.tgooi.info/bussum/wilhelminakerk.php) en [beelden bij Open Monumentendag](https://www.openmonumentendag.nl/monument/wilhelminakerk/). Portaalreliëf, vensterbanken, klok- en galmnissen en details van de kleine achterruimten zijn geschat uit gevelbeelden, luchtfoto of hoogtevlakken. Roeden, galmlamellen, smalle metselwerkdetails en het metalen topornament zijn voor de printschaal weggelaten.

## Model en print

- De node `building:kerk` omvat het schip en dwarsschip, de vierkante hoektoren met steile leien spits, de dubbele rondboognis van de hoofdentree en de lage zuidelijke ruimten. De hoofdkappen volgen de gemeten dakvlakken.
- `wilhelminakerk-bussum-1-1000.stl` is ongeveer 20,49 × 41,68 × 39,45 mm met een vlakke bodem. Manifold meldt één gesloten lichaam met genus 0 en 1.876 driehoeken. De geometrische controle geeft geen neerwaartse vlakken steiler dan 45° boven de bodem.
- Reproduceer vanuit de repo met `node scripts/generate-wilhelminakerk-bussum.mjs`.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.27586/5.16314/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
