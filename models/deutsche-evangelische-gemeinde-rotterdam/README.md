# Deutsche Evangelische Gemeinde Rotterdam

De Deutsche Evangelische Gemeinde gebruikt het voormalige herenhuis aan de ’s-Gravendijkwal 65 sinds 1978 als gemeentehuis en kerkzaal. BAG dateert het pand op 1905. De gemeente houdt hier nog Duitstalige kerkdiensten. Het gebouw heeft de vorm van een woonhuis in een gesloten huizenrij, met een platte kap en een lagere tuinaanbouw. De geraadpleegde bronnen geven geen afzonderlijke monumentregistratie voor nummer 65. Het rijksmonument van de Maastunnel aan deze straat betreft de nabijgelegen tunneltraverse.

## Bronnen en plaatsing

- [Kerkgemeente, adres en diensten](https://deg-rotterdam.nl/kontakt), [kerkelijk jaarbericht 1986](https://kirchenrecht-ekd.de/kabl/43574.pdf#page=16) en [gemeentegeschiedenis](https://de.wikipedia.org/wiki/Deutsche_Evangelische_Gemeinde_Rotterdam) voor het gebruik van het pand.
- [BAG-pand 0599100000600120](https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=0599100000600120), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000600120), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de contouren en hoogtes.
- [Schuin straatbeeld, met nummer 65 rechts van nummer 67](https://www.baljonmakelaars.nl/cms/uploads/realworks/wonen/9.509.682/267653338.pdf#page=14), [straattekening van de kerkgemeente](https://deg-rotterdam.nl/) en [interieurfoto richting de tuin](https://www.uitagendarotterdam.nl/locaties/locatie/deutsche-evangelische-gemeinde-rotterdam/) voor de gevelkenmerken.
- [RCE-contouren](https://service.pdok.nl/rce/beschermde-gebieden-cultuurhistorie/wfs/v1_0) en [Maastunnel, rijksmonument 529886](https://monumentenregister.cultureelerfgoed.nl/monumenten/529886) voor de aangrenzende erfgoedregistratie.
- [Controlekaart](http://localhost:3000/kaart/51.91630/4.46239/200/1x1/0).

Het modelankerpunt ligt op RD (91374, 436828). De lengteas draait 2,50° tegen de klok in vanaf RD-oost en het maaiveld rond het pand ligt circa −1,24 m NAP. Het hoofddak ligt op 10,75–11,28 m NAP en het dak van de tuinaanbouw op circa 7,40 m NAP. De hoogste AHN DSM-cel meet 12,15 m NAP. De hoekpenanten eindigen in het model op 12,03 m NAP.

## Model en printcontrole

Het model volgt het hoofdvolume en de lagere tuinaanbouw uit BAG en AHN. Het portiek, het ritme van de ramen en de kroonlijst volgen het schuine straatbeeld. De details aan de tuinzijde en de lage dakopbouwen zijn benaderd op basis van de luchtfoto, hoogtes en het zicht op de tuin vanuit de kerkzaal. De gemene zijmuren zijn vlak uitgevoerd.

De binaire STL meet op 1:1000 circa 18,19 × 10,56 × 14,05 mm. De 1.044 driehoeken vormen één gesloten schaal met twee vlakken per ribbe, zonder exact collineaire driehoeken na float32-export. Geen afhangend vlak vraagt ondersteuning bij een grens van 45°. Vier gerenderde aanzichten zijn gecontroleerd naast de PDOK-reconstructie, de actuele luchtfoto en het beschikbare schuine straatbeeld.

Genereer de modelbestanden met `node scripts/generate-deutsche-evangelische-gemeinde-rotterdam.mjs`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
