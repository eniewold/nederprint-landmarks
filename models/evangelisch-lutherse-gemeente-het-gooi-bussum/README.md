# Evangelisch-Lutherse Gemeente Het Gooi (Bussum)

Het Witte Kerkje aan Mecklenburglaan 50 is ontworpen door architect Nierop en op 12 april 1903 ingewijd. F.B. Jantzen ontwierp de uitbreiding van 1937, waarbij de voormalige absis plaatsmaakte voor een grotere ruimte. De kerk is nog in gebruik door de Evangelisch-Lutherse Gemeente Het Gooi. Het model omvat de huidige kruiskerk, portalen, aanbouwen en dakruiter.

## Bronnen en maten

- [Geschiedenis van het Witte Kerkje bij de gemeente](https://www.elghetgooi.nl/algemeen/bussum/kerkgebouw-bussum), [huidig gebruik van de kerk](https://www.elghetgooi.nl/), [Historische Kring Bussum over de inwijding en uitbreiding](https://www.historischekringbussum.nl/bussums-historisch-tijdschrift/1227-bht-21-2-pag-3-11) en [historische foto's](https://www.historischekringbussum.nl/bussums-historisch-tijdschrift/1796-bht-31-2-pag-22-23).
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0381100000116308). Kerk-BAG `0381100000116308` meet 235,73 m². De aangrenzende bebouwing aan de noordkant heeft een afzonderlijk BAG-pand en behoudt haar kaartgeometrie. RD-oorsprong (139649, 477037), lokale X-as 1,40° vanaf RD-oost en ingang aan de negatieve X-zijde.
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) (AHN5 DSM en DTM op 0,5 m) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0). DTM-monsters langs de kerkvoet vallen op circa +1,05 tot +1,38 m NAP. De modeldatum is +1,29 m NAP, offset 0 m en GLB-voet op lokaal −0,50 m.
- De hoofd- en dwarskap meten rond +10,63 m NAP. Het puntprofiel van de dakruiter heeft meerdere cellen tussen +13 en +14,44 m NAP en één centrale terugkaatsing tot +17,31 m. De top van de leien kap is op circa +16,90 m NAP gezet naar foto en puntprofiel, zonder de metalen zwaan. De kleinere klokgevel aan de Brinklaan meet +12,22 m NAP in AHN.
- [Vier gevelaanzichten en detailfoto's van dakruiter en klokgevel](https://www.tgooi.info/bussum/luthersekerk.php). Portalen, oplopende reeks voorgevelnissen, zijvensters, kroonlijst en lamellenzone zijn op foto geschat. Het kleine klokgat is op schaal als nis uitgevoerd met circa 1 m materiaal erachter. De klok, de metalen zwaan, lamellen en kleine raamprofielen zijn weggelaten.

## Model en print

- De node `building:kerk` omvat het kruisvormige hoofdvolume, beide lage aanbouwen, de houten dakruiter en de kleine oostelijke klokgevel.
- `evangelisch-lutherse-gemeente-het-gooi-bussum-1-1000.stl` is ongeveer 19,44 × 17,72 × 16,11 mm met een vlakke bodem. Manifold meldt één gesloten lichaam met genus 0 en 1.584 driehoeken. De geometrische controle geeft geen neerwaartse vlakken steiler dan 45° boven de bodem.
- Reproduceer vanuit de repo met `node scripts/generate-evangelisch-lutherse-gemeente-het-gooi-bussum.mjs`.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.28112/5.16225/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
