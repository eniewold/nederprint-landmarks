# Dorpskerk (Schiedam)

De laatgotische Dorpskerk staat op de kerkterp aan Noordeinde 10 in Kethel. Het benedendeel van de toren dateert van omstreeks 1300. De toren kreeg zijn huidige vorm omstreeks 1601 en de kerkzaal omstreeks 1630. De plattegrond bestaat uit twee parallelle beuken met rechte oostelijke sluitingen en een westtoren. Kerk en toren delen BAG-pand 0606100000010339 en vallen samen onder rijksmonument 33299. De Grote of Sint-Janskerk in de binnenstad is een ander bouwwerk.

## Bronnen en plaatsing

- [Rijksmonument 33299](https://monumentenregister.cultureelerfgoed.nl/monumenten/33299), [Open Monumentendag](https://www.openmonumentendag.nl/monument/dorpskerk-6/) en [Protestantse Gemeente Kethel](https://www.pgkethel.nl/Organisatie/Kerkrentmeesters) voor bouwhistorie, indeling en monumentstatus.
- [BAG-pand 0606100000010339](https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=0606100000010339), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0606100000010339), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de contouren, dakvlakken en torenprofielen.
- [RCE- en Wikimedia-gevelbeelden](https://commons.wikimedia.org/wiki/Category:Dorpskerk,_Kethel) voor de dubbele oostelijke topgevel, de vensters en de torenspits.
- [Controlekaart](http://localhost:3000/kaart/51.93724/4.37726/200/1x1/0).

Het modelankerpunt ligt op RD (85550, 439236). De lengteas draait 2,37° tegen de klok in vanaf RD-oost en het maaiveld rond de kerk ligt circa −0,28 m NAP. De nok van de zuidbeuk ligt op 13,67 m NAP, die van de noordbeuk op 11,53 m NAP en die van de lage westelijke consistorie op 7,35 m NAP. De hoogste AHN DSM-cel meet 23,13 m NAP. De bovenkant van de torenspits is op 24,16 m NAP geschat aan de hand van de AHN-cellen en schuine foto’s.

## Model en printcontrole

De naast elkaar gelegen kerkbeuken, verspringende topgevels, westelijke consistorie en toren zijn als bouwdelen uit vlakken opgezet. Het profiel van de torenspits en de kleine dakopbouw zijn benaderd aan de hand van foto’s. Ook de raamverdeling van de consistorie is geschat. Steunberen, spitsboogvensters, galmgaten en wijzerplaten zijn vereenvoudigd. Het ijzeren spitsornament en fijne roeden zijn weggelaten op printschaal.

De binaire STL meet op 1:1000 circa 24,54 × 18,67 × 25,34 mm. De 2.316 driehoeken vormen één gesloten schaal met twee vlakken per ribbe, zonder exact collineaire driehoeken na float32-export. Geen afhangend vlak vraagt ondersteuning bij een grens van 45°. Vier gerenderde aanzichten zijn gecontroleerd naast de PDOK-reconstructie, de actuele luchtfoto en schuine bronfoto’s.

Genereer de modelbestanden met `node scripts/generate-dorpskerk-schiedam.mjs`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
