# H. Jacobuskerk (Lopik)

De H. Jacobuskerk aan Cabauwsekade 54 in Cabauw is tussen 1926 en 1928 gebouwd naar ontwerp van Herman Kroes & Zoon. Het rijksmonument 512125 is een basilikale kruiskerk met vierkante westtoren, lagere zijbeuken, roosvensters in de transepten, zijkapellen en een zeszijdige koorsluiting. De sacristie, lage verbinding en pastorie uit omstreeks 1846 liggen in hetzelfde BAG-pand `0331100000250715` en zijn opgenomen. [Rijksmonumentenregister via Monumenten.nl](https://www.monumenten.nl/monument/512125) · [RHC Rijnstreek en Lopikerwaard](https://rhcrijnstreek.nl/bronnen/lokale-historie/lopik/cabauw/rooms-katholieke-jacobuskerk/)

## Meting en vergelijking

- De BAG-omtrek, de luchtfoto en de dakvlakken uit 3DBAG zijn gebruikt voor de hoofdvormen. De schipnok ligt circa 20,9 m boven het lokale AHN-maaiveld van 0,08 m NAP. De zijbeuken, transepten, kapellen, het koor en de aangebouwde volumes zijn gevormd uit afzonderlijke dakvlakken. [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0331100000250715) · [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- De bovenbouw van de toren en de naaldspits ontbreken in de PDOK-reconstructie van de kaartapp. AHN4 en AHN5 zijn gebruikt om de romp, verspringingen en dakhellingen te meten. De dakpunt is gemodelleerd op 46,95 m NAP, 46,87 m boven maaiveld. Losse punten op de metalen bekroning reiken tot 50,14 m NAP. Vier modelaanzichten zijn gecontroleerd naast de PDOK-reconstructie en schuine bronfoto’s van kerk en pastorie. [AHN-puntenviewer](https://viewer.pointclouds.nl/) · [Parochie van de H. Drie-eenheid](https://3eenheidparochie.nl/kerken/h-jacobus-kerk/) · [RCE-foto’s en andere bouwbeelden](https://commons.wikimedia.org/wiki/Category:Sint_Jacobus_(Cabauw))

De precieze overgang bij de voet van de spits en het uiteinde van het leiendak zijn geschat uit de AHN-punten en foto’s. De afmetingen van de roosvensters, steunberen, galmgaten, raam- en deurnissen en kleine dakaansluitingen zijn op printschaal vereenvoudigd. De metalen bekroning, het maaswerk en wijzers zijn weggelaten.

## Uitvoer

De generator verenigt afzonderlijke bouwdelen en dakvlakken tot één gesloten model. De meshcontrole gaf één onderdeel, genus 0 en geen neerwaartse vlakken steiler dan 45° boven de voet. De STL meet 65,21 × 35,81 × 47,52 mm op schaal 1:1000. De voet steekt 0,65 mm onder de terreinhoogte.

```sh
node scripts/generate-h-jacobuskerk-lopik.mjs
```

[Kaartcontrole](http://localhost:3000/kaart/51.96533/4.89907/200/1x1/0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
