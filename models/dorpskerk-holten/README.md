# Dorpskerk in Holten

Zaalkerk aan Kerkplein 1, gebouwd in 1832 na de dorpsbrand van 1829. De behouden laatgotische westtoren werd bij de wederopbouw gepleisterd en van neogotische details voorzien. Het model omvat de zaalkerk, de drie geledingen van de toren met ingesnoerde spits, de twee zuidelijke aanbouwen, het oostportaal en de westelijke trap.

## Bronnen

- [BAG-pand 1742100000007771](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/1742100000007771) voor voetafdruk en plaatsing, [3DBAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1742100000007771) voor dakvlakken en [AHN4 DSM/DTM](https://www.ahn.nl/) voor het nok-, spits- en maaiveldprofiel.
- [Rijksmonument 22217, kerktoren](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/22217) en de [bouwgeschiedenis van de Protestantse Gemeente Holten](https://protestantsegemeenteholten.nl/index.php?page=onzegemeente).
- [RCE-buitenopnamen en recente foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Dorpskerk_(Holten)), de [torenfoto via Kerkdienstgemist](https://kerkdienstgemist.nl/stations/2036-Protestantse-Gemeente-Holten-Dorpskerk) en de [opname vanaf de Smidsbelt](https://reisreport.nl/holten-wandeling/).

## Maat en print

- De RD-as van het schip wijst naar het oosten onder −7,20°. Het hoogtereferentiepunt van het model is NAP +18,45 m. De terugvalhoogte voor de export is 61,09 m ellipsoïdisch, het laagste van 30 gemeten punten op de PDOK-terreintegels.
- De langskap knikt rond NAP +31,7 m en bereikt NAP +34,7 m. De aanbouwen blijven onder NAP +25 m. De leien spits is vanaf de schouder op circa NAP +36,5 m gemodelleerd. Het AHN meet tot NAP +50,55 m, de modeltop is uit de gemeten dakhelling en de buitenfoto’s geschat op NAP +51,24 m.
- De overgang van de vierkante voet naar de acht facetten van de spits, het dakkapelletje, de wijzerplaten, galmgaten, gevelnissen en treden zijn naar foto’s vereenvoudigd of geschat. Het dunne torenkruis, de windvaan en het fijnste maaswerk en hekwerk vallen onder de printmaat.
- De STL is één gesloten onderdeel met 2.684 driehoeken. Het voetvlak ligt op Z = 0. Het formaat is circa 32,5 × 21,0 × 33,6 mm op 1:1000. De generator controleert op neerwaartse vlakken die steun vereisen.
- De vier aanzichten zijn vergeleken met [PDOK 3D Basisvoorziening](https://www.pdok.nl/introductie/-/article/3d-basisvoorziening) en schuine bronfoto’s. Het noordoosten toont de spitsboogvensters en lagere nissen, het zuidoosten het oostportaal en de aanbouwramen, het zuidwesten de torenspits met uurwerk en galmgaten, en het noordwesten ook de buitentrap. Van de 2.026 bruikbare AHN-punten binnen de BAG-contour ligt 94,8% binnen 1 m van de modelhoogte. De gemiddelde absolute hoogteafwijking is 0,22 m.

[Controlekaart](http://localhost:3000/kaart/52.28123/6.42229/200/1x1/0)

Opnieuw genereren met `node scripts/generate-dorpskerk-holten.mjs`.

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 100 × 100 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
