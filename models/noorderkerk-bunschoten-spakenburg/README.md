# Noorderkerk (Bunschoten-Spakenburg)

De Noorderkerk aan Kerkstraat 20 in Spakenburg begon in 1878 als zaalkerk met westtoren. De grote zuidvleugel werd in 1924 aangebouwd. Het BAG-jaar 1925 ligt dicht bij deze uitbreiding. Het huidige kerkgebouw, de zuidvleugel en het aangebouwde zalencomplex vallen samen onder BAG-pand `0313100000208510`. [Centrum voor Erfgoed & Cultuur](https://www.monumentenbunschoten.nl/noorderkerk) · [Kerkbrochure](https://www.openmonumentendag.nl/wp-content/uploads/2019/01/brochureomdnoorderkerk.pdf) · [Kerkelijke gemeente](https://www.spakenburg-noord.nl/)

## Meting en vergelijking

- De 3DBAG-omtrek en de PDOK-luchtfoto bepalen de plaats van de kerk, de zuidvleugel en de getande omtrek van de vergaderzalen. De dakprofielen zijn bepaald met de vlakken uit 3DBAG en gecontroleerd met AHN. De hoofdnok ligt circa 13,7 m boven maaiveld en de nok van de zuidvleugel circa 13,9 m. De AHN-terreinmediaan rond het gebouw bedraagt 1,04 m NAP. [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0313100000208510) · [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- De westtoren heeft een vierkante bakstenen geleding en een gebroken, achtzijdige spits. De vorm is herleid uit de AHN4- en AHN5-puntenwolken en de foto’s. De bekroning reikt in AHN5 tot 30,507 m NAP. Het gemodelleerde leiendak eindigt op 29,23 m NAP, 28,19 m boven het maaiveld. De PDOK-reconstructie bevat alleen het onderste deel van de spits. Vier aanzichten van model en PDOK-reconstructie zijn gecontroleerd naast schuine bronfoto’s aan de straatkant en de actuele luchtfoto van het zalencomplex. [AHN-puntenviewer](https://viewer.pointclouds.nl/) · [Historische beelden](https://www.monumentenbunschoten.nl/noorderkerk) · [Actuele foto west- en zuidgevel](https://www.rd.nl/artikel/1144331-kerk-spakenburg-weigert-concert-met-islamitische-gebedsoproep-past-niet-bij-de-christelijke-boodschap)

De knik en precieze hoogte van het leiendak onder de windvaan, de gevelnissen en pilastermaten, en de aansluitingen tussen de lichtkappen en de platte daken van het zalencomplex zijn geschat uit de hoogteprofielen en foto’s. De windvaan, kleine dakkapelletjes van de spits, klokwijzers en het maaswerk zijn weggelaten op schaal 1:1000.

## Uitvoer

De generator verenigt de afzonderlijke bouwdelen en dakvlakken tot één gesloten volume. De modelcontrole gaf één onderdeel, genus 0 en geen neerwaartse vlakken steiler dan 45° boven de voet. De STL meet 77,98 × 39,86 × 28,74 mm op schaal 1:1000, met een voet tot 0,55 mm onder de terreinhoogte.

```sh
node scripts/generate-noorderkerk-bunschoten-spakenburg.mjs
```

[Kaartcontrole](http://localhost:3000/kaart/52.25156/5.37825/200/1x1/0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
