# Zuiderkapel (Bilthoven)

De Zuiderkapel aan Boslaan 3 is in 1916 als zaalkerk ontworpen door Jan Stuivinga. In 1935 kreeg de kapel twee dwarsvleugels, waardoor een kruiskerk ontstond. Het model omvat BAG-pand `0310100000669604`, met gekruiste zadeldaken, afgeschuinde entree, portaal, twee lagere aanbouwen en een achthoekige klokkenlantaarn. [Historische Kring De Bilt](https://historischekringdebilt.nl/zuiderkapel/) · [Protestantse Gemeente Bilthoven](https://pgbilthoven.nl/)

## Meting en vergelijking

- De vereenvoudigde BAG-omtrek beslaat circa 465 m². De hoofdnok ligt circa 9,9 m boven het lokale maaiveld op 4,52 m NAP. De kapel overschrijdt daarmee de profieldrempels van circa 40 m² en 6 m hoogte. De dwarsprofielen van de steile pannenkappen en het lagere achterdak volgen de dakvlakken uit 3DBAG en zijn gecontroleerd met AHN. [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0310100000669604) · [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- De klokkenlantaarn ontbreekt in de PDOK-reconstructie van de kaartapp. AHN5 meet de bekroning tot 18,835 m NAP. Het dak van de lantaarn eindigt in het model op 18,86 m NAP, 14,34 m boven maaiveld. Vier aanzichten van model en PDOK-reconstructie zijn naast schuine foto’s van de voorzijde en de luchtfoto van de achterzijde gelegd. [AHN5-puntenviewer](https://viewer.pointclouds.nl/) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) · [RDMZ-foto, afbeelding 122](https://www.dbnl.org/tekst/gron052utre02_01/gron052utre02_01_0005.php) · [Bouwfoto Archimon](https://archimon.nl/utrecht/debilt.html)

Het verloop van de lantaarnvoet en het koperen kapje, de exacte posities en dieptes van raam- en deurnissen, de dakkapelletjes en delen van de achtergevel zijn geschat uit de foto's, luchtfoto en hoogteprofielen. De open klokkenruimte is op schaal als een reeks ondiepe, afgeschuinde nissen uitgevoerd om de kap zonder steunen af te drukken.

## Uitvoer

De generator verenigt de afzonderlijke bouwdelen en dakvlakken tot één gesloten model. De meshcontrole gaf één onderdeel, genus 0 en geen neerwaartse vlakken steiler dan 45° boven de voet. De STL meet 24,55 × 30,72 × 14,89 mm op schaal 1:1000, met een voet tot 0,55 mm onder de terreinhoogte.

```sh
node scripts/generate-zuiderkapel-bilthoven.mjs
```

[Kaartcontrole](http://localhost:3000/kaart/52.12618/5.20574/200/1x1/0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 100 × 100 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
