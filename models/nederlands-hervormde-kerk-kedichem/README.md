# Nederlands Hervormde Kerk (Kedichem)

De kerk aan Kerkstraat 18 bestaat uit een eenbeukig schip uit 1867 en een middeleeuwse westtoren. Kerk en toren zijn afzonderlijk beschermd als rijksmonumenten 347960 en 23542. Beide vallen binnen BAG-pand `0545100000341088`. De historische datering volgt de Rijksdienst voor het Cultureel Erfgoed en de gedenksteen uit 1867. [RCE kerk](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/347960) · [RCE toren](https://monumentenregister.cultureelerfgoed.nl/monumenten/23542) · [Open Monumentendag](https://www.openmonumentendag.nl/monument/hervormde-kerk-kedichem/)

## Meting en vergelijking

- De hoofdvorm, de verhoogde sokkel en het zadeldak zijn bepaald met de BAG-omtrek, de luchtfoto, bouwfoto’s en de dakvlakken van 3DBAG. De hoofdschipnok ligt circa 12,4 m boven het lokale AHN-maaiveld van 2,43 m NAP. [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0545100000341088) · [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- De gemodelleerde torenspits reikt tot 22,91 m NAP, 20,48 m boven maaiveld. Het hoogste AHN4-punt op de smalle bekroning ligt op 23,65 m NAP. De spitsvorm en de verspringing bij de dakvoet zijn gecontroleerd met de puntenwolk en schuine foto’s. Vier modelaanzichten zijn naast de echte PDOK-appreconstructie en foto’s van het schip en de toren gelegd. [AHN4-puntenviewer](https://viewer.pointclouds.nl/) · [RCE-foto’s en andere bouwbeelden](https://commons.wikimedia.org/wiki/Category:Hervormde_kerk,_Kedichem)

Het spitsuiteinde onder de metalen bekroning is geschat uit de gemeten dakhellingen en foto’s. De precieze breedtes en dieptes van galmgaten, sokkellijsten, pilasters en raam- en deurnissen zijn geschat. Het maaswerk en de metalen bekroning zijn weggelaten op schaal 1:1000.

## Uitvoer

De generator verenigt afzonderlijke bouwdelen en dakvlakken tot één gesloten model. De meshcontrole gaf één onderdeel, genus 0 en geen neerwaartse vlakken steiler dan 45° boven de voet. De STL meet 21,85 × 13,43 × 21,03 mm op schaal 1:1000. De voet steekt 0,55 mm onder de terreinhoogte.

```sh
node scripts/generate-nederlands-hervormde-kerk-kedichem.mjs
```

[Kaartcontrole](http://localhost:3000/kaart/51.85965/5.05002/200/1x1/0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 100 × 100 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
