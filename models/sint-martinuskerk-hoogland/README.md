# Sint-Martinuskerk (Hoogland)

De Sint-Martinuskerk staat aan Kerklaan 22 in Hoogland. Het oorspronkelijke kerkgebouw dateert uit 1881–1883. Na de verwoesting van de toren in 1945 werden de kerk en toren in 1955–1957 hersteld. Het model omvat de huidige kerk met westtoren, polygonale koorsluiting, zijbeuken en de aangebouwde pastorie uit 1888 met trapgevel. Kerk en pastorie vallen binnen BAG-pand `0307100000316115`. [Open Monumentendag Amersfoort](https://omdamersfoort.nl/portfolio_category/sint-martinuskerk/) · [Gemeente Amersfoort](https://www.amersfoort.nl/ro-online/NL.IMRO.0307.BP00048-0202/t_NL.IMRO.0307.BP00048-0202_3.5.html)

## Meting en vergelijking

- De BAG-omtrek, de luchtfoto en de dakvlakken van 3DBAG zijn gebruikt voor de hoofdvormen. Het schip, de zijkappen, het koor, de lager gelegen verbinding en de pastoriedaken zijn afzonderlijke bouwdelen. De schipnok ligt circa 24,0 m boven het lokale AHN-maaiveld van 2,69 m NAP. [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0307100000316115) · [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- De hoge spits is in de PDOK-weergave van de kaartapp grotendeels afgekapt. De vorm is herleid uit de AHN4- en AHN5-puntenwolken en schuine foto’s. Meetpunten op de dakbedekking reiken tot circa 56,6 m NAP. Het dak eindigt in het model op 56,82 m NAP, 54,13 m boven maaiveld. AHN5 meet de smalle bekroning tot 59,564 m NAP. Vier modelaanzichten zijn gecontroleerd naast de PDOK-weergave en foto’s van de toren, beide zijden van de kerk en de pastorie. [AHN-puntenviewer](https://viewer.pointclouds.nl/) · [Bouwfoto’s Wikimedia](https://commons.wikimedia.org/wiki/Category:Martinuskerk_Hoogland) · [Vereniging Dorpsbelangen Hoogland](https://www.dorpsbelangenhoogland.nl/2023/05/kerken-in-hoogland-bron-van-activiteiten-ook-in-juni/)

De overgang van de torenromp naar de achtzijdige spits, de uiterste dakpunt, de steunberen, de nisdieptes en de exacte trapvorm en dakaansluitingen van de pastorie zijn geschat uit de hoogteprofielen en bouwfoto’s. De windvaan en kleine details als maaswerk en wijzers zijn weggelaten op schaal 1:1000.

## Uitvoer

De generator verenigt afzonderlijke bouwdelen en dakvlakken tot één gesloten model. De meshcontrole gaf één onderdeel, genus 0 en geen neerwaartse vlakken steiler dan 45° boven de voet. De STL meet 66,96 × 50,04 × 54,68 mm op schaal 1:1000, met een voet tot 0,55 mm onder de terreinhoogte.

```sh
node scripts/generate-sint-martinuskerk-hoogland.mjs
```

[Kaartcontrole](http://localhost:3000/kaart/52.19010/5.38403/200/1x1/0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
