# Theater de Veste (Delft)

## Gebouw en bronnen

Theater de Veste is het Delftse stadstheater aan Vesteplein 1. Jan Hoogstad ontwierp het theater dat in 1995 in gebruik werd genomen. Het actieve BAG-pand `0503100000004549` omvat het volledige theater van 1.816,62 m² op maaiveld. De aangrenzende winkelbebouwing hoort bij andere BAG-panden. De gemeentelijke begroting voor 2027–2030 voorziet in instandhouding van het theater op deze locatie.

- [Architectuurgids · Jan Hoogstad, gebouwbeschrijving en gevelbeeld](https://www.architectuur.org/bouwwerk/275/Theater_de_Veste.html)
- [Gemeente Delft · instandhouding Vesteplein 1](https://delft.begrotingsapp.nl/programmabegroting-2027-2030/programma/10-economie-en-vastgoed)
- [Omroep Delft · luchtfoto van dak en toneeltoren](https://www.omroepdelft.nl/delft/binnenstad/twee-miljoen-nodig-om-theater-de-veste-tot-2040-in-gebruik-te-houden/)
- [Wikimedia Commons · glasgevel](https://commons.wikimedia.org/wiki/File:Theater_de_Veste_-_Delft.jpg)
- [Wikimedia Commons · zaalblok en toneeltoren](https://commons.wikimedia.org/wiki/File:Theater_De_Veste_Delft.jpg)
- [3DBAG · pandobject met dakvlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0503100000004549)
- [AHN Dataroom · hoogtemodellen](https://www.ahn.nl/dataroom)

## Model

Het landmerk verenigt het bolle geplooide dak met de blokvormige toneeltoren, de overhellende glasgevel en de ronde trappenhuisuitbouw. De hoge rand van de glasgevel loopt als zichtbaar reliëf in de dakschil over. De gemodelleerde raamvakken hebben schuine bovenzijden om de karakteristieke inspringing zonder printsteun te behouden.

BAG bepaalt de footprint. De dakvorm volgt gemeten dakvlakken in 3DBAG en hoogtewaarden uit AHN5. Het representatieve maaiveld is +0,74 m NAP. De hoogste AHN5-cel op de toneeltoren en installaties meet +23,74 m NAP. De hoogste gemodelleerde installatie komt op +23,68 m NAP. De koppen van de gesegmenteerde dakrand, het raamreliëf, de dakrand van de toneeltoren en enkele installaties zijn vereenvoudigd of geschat aan de hand van bronbeelden en hoogtegegevens.

De modelbeelden zijn uit het noordoosten, zuidoosten, zuidwesten en noordwesten naast de echte PDOK-appmesh en foto's bekeken. De modelvoet volgt de BAG-contour met een overlap van 100,0% op één decimaal. Van 6.893 getoetste AHN5-cellen ligt 96,8% binnen 1 m van het modeldak, met gemiddeld 0,32 m absolute afwijking.

## Print en plaatsing

De binaire STL op 1:1000 meet 55,67 × 54,52 × 23,66 mm en bevat 1.216 driehoeken in één gesloten volume. Na opslag in float32 heeft elke rand twee aangrenzende driehoeken. Geen driehoek is exact collineair. Boven het printbed zijn er geen neerwaartse vlakken die vlakker zijn dan 45°.

[Open de lokale controlekaart](http://localhost:3000/kaart/52.00832/4.36274/200/1x1/0). Bekijk vanaf het Vesteplein de overhellende glasgevel, de ronde zijuitbouw en de overgang van de geplooide zaalkap naar de blokvormige toneeltoren.

Genereer de JSON, GLB en STL met `node scripts/generate-theater-de-veste.mjs` vanuit deze repository.

## Kaart en export

Het hele theatermodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de theatergeometrie niet.
