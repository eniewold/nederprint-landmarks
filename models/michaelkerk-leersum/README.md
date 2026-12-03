# Michaëlkerk (Leersum)

De Michaëlkerk aan Rijksstraatweg 78 heeft een romaans schip en een rechtgesloten koor uit het einde van de dertiende en het begin van de veertiende eeuw. De westtoren dateert van omstreeks 1500. De kerk is naar het noorden vergroot. Het Michaëlhuis uit 2004 is via een laag glazen tussendeel verbonden met de kerk. Het model omvat rijksmonument 24078 en de aangesloten bouwdelen binnen BAG-pand `1581100000002097`. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/24078) · [Kerkelijke gemeente](https://www.michaelkerkleersum.nl/over_ons)

## Meting en vergelijking

- De BAG-omtrek, de luchtfoto en de dakvlakken uit 3DBAG bepalen de plattegrond, richting en dakhoogtes. De kerk heeft kruisende dakvlakken met een hoogste schipnok van circa 10,8 m boven het lokale AHN-maaiveld van 8,43 m NAP. De consistorie, de glazen verbinding en het schuine dak van het Michaëlhuis zijn als afzonderlijke bouwdelen gemodelleerd. [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1581100000002097) · [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- De gemodelleerde kap van de toren eindigt op 30,76 m NAP, 22,33 m boven maaiveld. Het hoogste AHN4-punt op de metalen bekroning ligt op 32,26 m NAP. Vier modelaanzichten zijn gecontroleerd naast de PDOK-reconstructie van de kaartapp en schuine foto’s vanaf het Kerkplein en de Rijksstraatweg. [AHN4-puntenviewer](https://viewer.pointclouds.nl/) · [Bouwfoto’s Wikimedia](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Leersum) · [Foto Michaëlhuis](https://www.michaelkerkleersum.nl/welkom_1/)

De maatvoering van de torenlijsten, galmgaten, steunberen en raam- en deurnissen is geschat uit de bouwfoto’s en hoogteprofielen. De glazen verbinding is als een gesloten volume uitgevoerd. Het maaswerk, zonnepanelen, de dakbekroning en klokwijzers zijn weggelaten op schaal 1:1000.

## Uitvoer

De generator verenigt afzonderlijke bouwdelen en dakvlakken tot één gesloten model. De meshcontrole gaf één onderdeel, genus 0 en geen neerwaartse vlakken steiler dan 45° boven de voet. De STL meet 22,94 × 34,14 × 23,08 mm op schaal 1:1000. De voet steekt 0,75 mm onder de terreinhoogte.

```sh
node scripts/generate-michaelkerk-leersum.mjs
```

[Kaartcontrole](http://localhost:3000/kaart/52.01069/5.43313/200/1x1/0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
