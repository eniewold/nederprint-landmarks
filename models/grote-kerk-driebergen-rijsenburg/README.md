# Grote Kerk (Driebergen-Rijsenburg)

De Grote Kerk aan Hoofdstraat 115 is in 1926–1927 ingrijpend herbouwd naar ontwerp van Van Amerongen. Het gemeentelijk monument heeft een kruisplattegrond, een vierkante straattoren met een paraboolvormig helmdak, een kleinere vieringtoren en het aangebouwde zalencomplex Nieuw Salem. Die delen vallen binnen BAG-pand `1581100000000540`. [Protestantse Gemeente Driebergen](https://pg-driebergen.nl/grote-kerk-driebergen/) · [Open Monumentendag](https://www.openmonumentendag.nl/wp-content/uploads/2024/08/Programmaboekje-OMD-Driebergen-Rijsenburg-2024.pdf#page=6)

## Meting en vergelijking

- De hoofdvorm en de zijvleugels volgen de BAG-omtrek, de gemeten dakvlakken van 3DBAG en de PDOK-luchtfoto. De schipnok ligt circa 15,6 m boven het lokale AHN-maaiveld van 5,21 m NAP. [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1581100000000540) · [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- De grote toren ontbreekt in de PDOK-reconstructie van de kaartapp. AHN4 en AHN5 geven meetpunten op het helmdak tot circa 38,13 m NAP. Enkele hogere AHN4-punten reiken tot 41,55 m NAP op de smalle bekroning. Het model volgt het gemeten verloop en laat de dakpunt op 39,02 m NAP eindigen. De vieringtoren reikt tot 25,47 m NAP in het model, tegenover 25,24 m NAP voor het hoogste AHN4-punt. Vier richtingen zijn naast de kaartreconstructie, schuine foto's van de kerk en een luchtfoto van de achterbouw gelegd. [AHN-puntenviewer](https://viewer.pointclouds.nl/) · [Bouwfoto Heuvelrugtopografie](https://www.heuvelrugtopografie.nl/home/monumenten/hoofdstraat-115/) · [Schuine overzichtsfoto De Kaap](https://www.nieuwsbladdekaap.nl/lokaal/activiteiten/1215475/gert-van-hoef-verzorgt-orgelconcert-in-de-grote-kerk-van-drie)

De laatste meters van de grote spits en de top van de vieringtoren zijn geschat uit de gemeten dakhellingen en foto’s. De precieze vorm en diepte van de vensternissen, steunberen en aansluiting van het dak van Nieuw Salem zijn vereenvoudigd. Voor schaal 1:1000 zijn maaswerk, dunne kruisbekroningen en klokwijzers weggelaten.

## Uitvoer

De generator verenigt afzonderlijke bouwdelen en dakvlakken tot één gesloten model. De meshcontrole gaf één onderdeel, genus 0 en geen neerwaartse vlakken steiler dan 45° boven de voet. De STL meet 57,72 × 27,96 × 34,38 mm op schaal 1:1000, met een voet tot 0,57 mm onder de terreinhoogte.

```sh
node scripts/generate-grote-kerk-driebergen-rijsenburg.mjs
```

[Kaartcontrole](http://localhost:3000/kaart/52.05243/5.28249/200/1x1/0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
