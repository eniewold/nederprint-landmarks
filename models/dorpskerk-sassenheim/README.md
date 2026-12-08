# Dorpskerk (Sassenheim)

De Dorpskerk aan de Hoofdstraat 217 is een eenbeukige kerk met romaanse tufsteenresten, een later verhoogde bakstenen westtoren en een oostelijke consistorie. De kerk is sinds de Reformatie protestants. Kerk en toren delen BAG-pand 1525100000000570 en vallen samen onder rijksmonument 33032. De Sint-Pancratiuskerk verderop aan de Hoofdstraat is een ander bouwwerk.

## Bronnen en plaatsing

- [Rijksmonument 33032](https://monumentenregister.cultureelerfgoed.nl/monumenten/33032), [Protestantse Gemeente Sassenheim](https://www.pgsassenheim.nl/kerk/) en [Monumenten in Nederland](https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0154.php) voor de bouwhistorie, indeling en monumentstatus.
- [BAG-pand 1525100000000570](https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=1525100000000570), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1525100000000570) en [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor de contouren, dakvlakken en torenprofielen.
- [RCE- en Wikimedia-gevelbeelden](https://commons.wikimedia.org/wiki/Category:Dorpskerk_(Sassenheim)) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de rondboognissen, galmgaten, aanbouwen en spits.
- [Controlekaart](http://localhost:3000/kaart/52.22724/4.52243/200/1x1/0).

Het modelankerpunt ligt op RD (95916, 471369). De lengteas draait 8,68° tegen de klok in vanaf RD-oost en het maaiveld rond de kerk ligt circa 2,26 m NAP. De nok van het schip ligt op 17,88 m NAP en die van de oostelijke consistorie op 13,49 m NAP. Het platte dak van de lage noordelijke aanbouw ligt circa 4,88 m NAP. De hoogste AHN DSM-cel meet 42,90 m NAP. De bovenkant van het spitsdak is op 44,08 m NAP geschat aan de hand van de AHN-cellen en schuine foto’s. De PDOK-reconstructie bevat alleen de aanzet van de naaldspits.

## Model en printcontrole

Het schip met topgevel, de oostelijke consistorie met afgeschuinde sluiting, de lage noordelijke aanbouw en de romaanse westtoren zijn als bouwdelen uit vlakken opgezet. De steunberen, romaanse rondboognissen, galmgaten en klokwijzerplaten zijn als vereenvoudigd reliëf uitgevoerd. De top van de spits, de detaillering van de aanbouw en de vensterindeling zijn benaderd. Maaswerk en windvaan zijn weggelaten op printschaal.

De binaire STL meet op 1:1000 circa 30,87 × 19,94 × 42,60 mm. De 2.736 driehoeken vormen één gesloten schaal met twee vlakken per ribbe, zonder exact collineaire driehoeken na float32-export. Geen afhangend vlak vraagt ondersteuning bij een grens van 45°. Vier gerenderde aanzichten zijn gecontroleerd naast de PDOK-reconstructie, de actuele luchtfoto en schuine bronfoto’s.

Genereer de modelbestanden met `node scripts/generate-dorpskerk-sassenheim.mjs`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
