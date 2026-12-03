# Ned. Herv. Kerk (Hagestein)

De Hervormde kerk aan Dorpsstraat 26 is een zaalkerk uit 1829 met een driezijdige sluiting en een middeleeuwse westtoren. Kerk en toren zijn afzonderlijk beschermd als rijksmonumenten 19983 en 19984 en liggen samen binnen BAG-pand `0620100000000384`. Het BAG-bouwjaar is 1576, terwijl de RCE het huidige schip op 1829 dateert. [RCE kerk](https://monumentenregister.cultureelerfgoed.nl/monumenten/19983) · [RCE toren](https://monumentenregister.cultureelerfgoed.nl/monumenten/19984) · [RCE Kennisbank](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/19983)

## Meting en vergelijking

- De BAG-omtrek, luchtfoto en LoD2.2-dakvlakken bepalen de plattegrond, richting en hoogte van het schip en de koorsluiting. De schipnok ligt circa 14,5 m boven maaiveld. De terreinmediaan in het AHN rond de kerk is 4,46 m NAP. [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0620100000000384) · [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- De gemeten torengeleding loopt tot circa 24,8 m NAP. De gemodelleerde kap volgt de vier gemeten dakvlakken en eindigt op 30,76 m NAP, 26,30 m boven maaiveld. AHN5 meet de smalle bekroning tot 32,908 m NAP. In vier aanzichten zijn het model, de PDOK-reconstructie van de kaartapp en schuine bronfoto’s naast elkaar gelegd. [AHN5-puntenviewer](https://viewer.pointclouds.nl/) · [Gemeente Vijfheerenlanden](https://www.vijfheerenlanden.nl/projecten/dorpswoonvisie-hagestein) · [RCE-foto’s en andere bouwbeelden](https://commons.wikimedia.org/wiki/Category:Hervormde_kerk,_Hagestein)

De details van de galmgaten, friezen, vensters, wijzerplaten en portalen zijn geschat uit de bouwfoto’s en hoogteprofielen. De laagste friezen zijn geïntegreerd als afgeschuinde lijsten. De windvaan en het maaswerk zijn weggelaten op schaal 1:1000.

## Uitvoer

De generator verenigt dakvlakken en bouwdelen tot één gesloten model. De meshcontrole gaf één onderdeel, genus 0 en geen neerwaartse vlakken steiler dan 45° boven de voet. De STL meet 27,08 × 16,87 × 26,85 mm op schaal 1:1000. De voet steekt 0,55 mm onder de terreinhoogte.

```sh
node scripts/generate-ned-herv-kerk-hagestein.mjs
```

[Kaartcontrole](http://localhost:3000/kaart/51.98052/5.12078/200/1x1/0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 100 × 100 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
