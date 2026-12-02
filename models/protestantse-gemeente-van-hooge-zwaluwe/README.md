# Protestantse kerk (Hooge Zwaluwe)

De kerk aan de Raadhuisstraat 3 is in 1639–1641 gebouwd met steun van Frederik Hendrik. Ze is na de brand van 1911 met een gewijzigde kap en lantaarn herbouwd en in 1951 na oorlogsschade hersteld. De Protestantse Gemeente van Hooge Zwaluwe gebruikt de kerk nog. Het is rijksmonument 22205.

## Bestanden en plaatsing

- De GLB bevat één gesloten gebouwvolume in meters, met Y omhoog en node `building:kerk`.
- De catalogus plaatst het model op RD (110438,5, 411250). De lokale X-as wijst naar de huidige noordoostelijke ingang, 65,30° tegen de klok in vanaf RD-oost.
- De binaire STL meet 20,71 × 21,99 × 33,26 mm op schaal 1:1000.

De kerk met lantaarn ligt in BAG-pand `1719100000016806`. Zeven grondmonsters liggen aan weerszijden van het gebouw. Het maaiveld langs de dijk verschilt ruim een meter in hoogte. De vlakke voet ligt 1,05 m onder het lokale nulpunt om op de lage zijde aan te sluiten.

Genereer de bestanden met `node scripts/generate-protestantse-gemeente-van-hooge-zwaluwe.mjs`.

## Bouwvorm en maten

Het grondplan is een Grieks kruis. Vier korte armen met lessenaarsdaken sluiten aan op de hogere vierkante kern. Boven de afgeknotte piramide staat een vierkante klokkenlantaarn met ingesnoerde kap. Spitsboogvensters en ingezwenkte steunberen volgen de vorm van de gevels. De lantaarn heeft op deze schaal vier blinde openingen rond een dragende kern.

BAG en PDOK-luchtfoto bepalen de voetafdruk. AHN en de LoD2.2-vlakken geven de buitenste goten rond NAP +13 m, de overgang naar de centrale kap rond +18,8 m en de afknotting rond +24,51 m. De dakpunt is geschat op +34,26 m NAP uit de samenhang van de 0,5 m AHN-cellen en foto’s. Een hogere uitschieter van +36,11 m ligt bij de windvaan en is voor de interpretatie van de metalen bekroning gebruikt. Foto’s bepalen de vorm van de klokkenlantaarn, de wijzerplaten, het profiel van de steunberen en de maat en diepte van de blinde gevelnissen. Windvaan, uurwijzers, lantaarnbalustrades en glasroeden zijn weggelaten.

## Geometriecontrole

De generator meldt `NoError`, één gesloten volume, genus 0 en 994 driehoeken. Het model bevat boven de vlakke voet geen neerwaarts gerichte vlakken met een overhang steiler dan 45°.

## Bronnen

- [Rijksmonumentenregister 22205](https://monumentenregister.cultureelerfgoed.nl/monumenten/22205) en [Protestantse Gemeente van Hooge Zwaluwe](https://www.protestants-hooge-zwaluwe.nl/historie/kerkgebouw.php) voor de bouwgeschiedenis en plattegrond. [Kerkelijke gemeente](https://www.protestants-hooge-zwaluwe.nl/) voor het huidige gebruik.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1719100000016806), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor contouren en hoogtes.
- [Gerard van Vugt, Open Monumentendag](https://www.openmonumentendag.nl/monument/nh-kerk-74/), [Frans van de Pol, BHIC](https://www.bhic.nl/ontdekken/verhalen/de-middenstand-verdween-in-hoog-tempo-uit-hooge-zwaluwe) en [straatfoto op Wegnummers.nl](https://wegnummers.nl/pl/pgemDrimmelen.html) voor het exterieur. [RCE-aanzichten op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Hooge_Zwaluwe) bevestigen het vensterpatroon.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.68826/4.74277/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 994 driehoeken zonder steungroepen. Vier aanzichten van de definitieve geometrie zijn vergeleken met apptegels van de PDOK 3D Basisvoorziening en foto's van de Rijksdienst voor het Cultureel Erfgoed.
