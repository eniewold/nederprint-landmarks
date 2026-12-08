# Bonifatiuskerk (Rijswijk)

De neogotische rooms-katholieke Bonifatiuskerk aan de Van Vredenburchweg 69, ontworpen door Nicolaas Molenaar, werd in 1897 in gebruik genomen. BAG registreert 1900 als bouwjaar. Kerk en toren vallen onder rijksmonument 518121. De verbonden pastorie op nummer 67 is rijksmonument 518122. Samen vormen zij complex 518120 en delen zij één BAG-pand.

## Bronnen en plaatsing

- [Rijksmonument 518121](https://monumentenregister.cultureelerfgoed.nl/monumenten/518121), [complex 518120](https://monumentenregister.cultureelerfgoed.nl/complexen/518120) en [rijksmonumentenlijst Rijswijk](https://www.rijswijk.nl/sites/default/files/2023-01/rijksmonumentenlijst_gemeente_rijswijk.pdf#page=2) voor bouwgeschiedenis, architectuur en monumentnummers.
- [BAG-pand 0603100000008821](https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=0603100000008821), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0603100000008821) en [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor de contouren, dakhellingen en referentiehoogtes.
- [Gevel- en pastoriebeelden van RCE en Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint-Bonifatiuskerk_(Rijswijk)) en [Open Monumentendag](https://www.openmonumentendag.nl/monument/bonifatiuskerk-4/) voor de zichtbare kenmerken.
- [Controlekaart](http://localhost:3000/kaart/52.05263/4.32955/200/1x1/0).

Het modelankerpunt ligt op RD (82451, 452117), met de lengteas 57,92° met de klok mee vanaf RD-oost en het maaiveld op circa 0,88 m NAP. De nok van het schip meet circa 26,21 m NAP en die van het transept 26,32 m NAP. De hoogste AHN DSM-cel is 72,52 m NAP. De top van de ingesnoerde spits is op 74,50 m NAP geschat uit de AHN-doorsneden, historische hoogteopgave en foto's. In de PDOK-reconstructie eindigt de toren bij de overgang naar de spits. De spits van de dakruiter is met foto's geschat op 39,15 m NAP.

## Model en printcontrole

Het model bevat het schip met zijbeuken en lichtbeuken, de twee transeptarmen, het veelhoekige koor, de voorste kapellen, de hoofdtoren, de dakruiter, de sacristie en de via de sacristie verbonden pastorie. De vijf dakhuisjes aan weerszijden van het schip, steunberen, rondvensters, spitsboognissen en galmgaten volgen het ritme van de bronfoto's. De gedetailleerde torengeledingen, kapellen, aanbouwen en ramen van de pastorie zijn vereenvoudigd. De dakruiter is gesloten uitgevoerd. Maaswerk, leien, luchtbogen, windvanen en beeldhouwwerk zijn weggelaten op printschaal.

De binaire STL meet op 1:1000 circa 74,26 × 48,38 × 74,47 mm. De 5.522 driehoeken vormen één gesloten schaal met twee vlakken per ribbe, zonder exact collineaire driehoeken na float32-export. Geen afhangend vlak vraagt ondersteuning bij een grens van 45°. Vier gerenderde aanzichten zijn gecontroleerd naast de PDOK-reconstructie, actuele luchtfoto en schuine bronfoto's.

Genereer de modelbestanden met `node scripts/generate-bonifatiuskerk-rijswijk.mjs`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
