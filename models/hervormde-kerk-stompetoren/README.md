# Hervormde Kerk (Stompetoren)

Aan de Noordervaart staat de bakstenen kruiskerk die in 1662–1663 naar ontwerp van Pieter Post werd gebouwd. De kerk en westtoren staan afzonderlijk in het rijksmonumentenregister als 33111 en 33112. De rechthoekige toren met vlakke kroon en dubbele galmgaten domineert het silhouet. Het schip en de dwarsarmen dragen steile kappen. Het koor heeft een driezijdige sluiting en aan de zuidzijde sluit een lage L-vormige aanbouw aan.

## Plaats en maatvoering

Het model vervangt BAG-pand `0458100000001810` met een grondvlak van 442,25 m². RD-anker [116543, 513882] met de lengteas op 159,867° tegen de klok in vanaf RD-oost. De taakpositie ligt 1,27 m van het BAG-centroïde en binnen de pandcontour. [Controle-URL](http://localhost:3000/kaart/52.61111/4.81945/200/1x1/0)

AHN5 geeft rond het pand een mediaan maaiveld van −1,48 m NAP. De kruiskap komt rond +13,7 m NAP uit. Het hoogste AHN5-celcentrum op de toren geeft +21,85 m NAP. De vlakke modelkroon ligt op +21,83 m NAP, 23,31 m boven het referentiemaaiveld.

## Model en controle

Het grondplan volgt de BAG-contour. Vlakken bepalen de doorgaande schipkap, beide dwarsarmen, de afgeschuinde koorkap en de twee aan elkaar gesloten aanbouwkappen. De westtoren, vlakke kroon, gelede topgevels en steunberen zijn zelfstandige bouwdelen in dezelfde gesloten mesh. De galmgaten, ramen, blinde rondbogen en entree zijn opgenomen als afgeschuinde uitsparingen.

Vier schuine aanzichten van het model zijn vergeleken met de BAG-matches uit de PDOK 3D Basisvoorziening zoals geladen door de app. Op de PDOK-luchtfoto en de schuine erfgoed- en eigenaarsbeelden zijn de dakovergangen, de torenvorm, de driezijdige koorsluiting en de positie van de aanbouw gecontroleerd. De maatvoering van de ramen, de deur, de topgevelornamenten, de galmgaten en de steunberen is geschat vanaf foto’s. Raamtraceringen, roeden, lamellen, openingen in de torenbalustrade en fijn lijst- en dakwerk zijn vereenvoudigd of weggelaten voor schaal 1:1000.

De generator levert één gesloten component met genus 0, 1.980 driehoeken en geen neerwaartse probleemvlakken. Het STL meet op 1:1000 circa 31,0 × 27,0 × 24,4 mm met de funderingsmarge van 1,05 mm.

```sh
node scripts/generate-hervormde-kerk-stompetoren.mjs
```

## Bronnen

- [Rijksmonumentenregister kerk 33111](https://monumentenregister.cultureelerfgoed.nl/monumenten/33111) en [toren 33112](https://monumentenregister.cultureelerfgoed.nl/monumenten/33112)
- [Erfgoed Alkmaar, bouwgeschiedenis en buitenfoto’s](https://www.erfgoedalkmaar.nl/monumentenkaart/hervormde-kerk-stompetoren-de-ark/)
- [Stichting Kerk Stompetoren, geschiedenis en buitenfoto](https://www.kerkstompetoren.nl/geschiedenis.html)
- [Herbestemming.nl, foto’s en schuine luchtbeelden](https://www.herbestemming.nl/projecten/zeventiende-eeuwse-kerk-wordt-veelzijdig-centrum-voor-activiteiten-en-bijeenkomsten)
- [3DBAG, pand 0458100000001810](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0458100000001810) en [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
