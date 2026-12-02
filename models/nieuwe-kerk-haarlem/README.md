# Nieuwe Kerk, Haarlem

Rijksmonument 19616 aan het Nieuwe Kerksplein 36. Jacob van Campen ontwierp het classicistische zaalgebouw, voltooid in 1649. De maniëristische toren van Lieven de Key dateert uit 1613 en stond al tegen de Sint-Annakerk. De Nieuwe Kerk is nog in gebruik bij de Protestantse Gemeente Haarlem. Kerkzaal, toren, portalen en het zuidelijke uitbouwtje vallen binnen BAG-pand `0392100000036701`.

## Bronnen en maten

- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/19616), [kerkwebsite](https://www.bavo.nl/over-de-bavo-en-de-nieuwe-kerk/nieuwe-kerk/gebouw-en-orgel/) en [Protestantse Gemeente Haarlem](https://www.pghaarlem.nl/activiteit/kerstmorgenviering/) voor bouwgeschiedenis en huidig gebruik. De [foto's van de kerk en de toren](https://commons.wikimedia.org/wiki/Category:Nieuwe_Kerk,_Haarlem) documenteren de grote halfronde vensters, oostelijke gevel, westelijke toegang, geprofileerde kroonlijst en achtkante lantaarns.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) tonen de grondvorm, de zes schildkappen en de vier kleine dakopbouwen. [3DBAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000036701) geeft de hellingen van de kapvlakken en de vorm van de kilgoten.
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) op 0,5 m resolutie voor maaiveld en hoogteprofielen. De gebruikte grondreferentie ligt op +1,88 m NAP. De nokken liggen rond +17,9 en +18,2 m NAP. De bakstenen torenromp reikt tot +22,5 m NAP en het hoogste bruikbare DSM-meetpunt op de spits ligt op +41,89 m NAP. De gemodelleerde spitspunt ligt op +42,18 m NAP.

Het model bestaat uit gesloten volumes met doorlopende dakvlakken. Zes schildkappen monden uit in een doorlopende langskap. Het gevelmodel omvat de kroonlijst met verdiept fries, het hoge oostfront, de rondboogvensters en de zuidelijke zijentree. De bakstenen toren draagt een vierkante galerij met pinakels, een uurwerkgeleding en twee achtkante lantaarns. De maatvoering van torenlijsten, pinakels, uurwerken, de spitspunt en de geveldetails is geschat uit de foto's. De balustrade, lantaarnvensters en galmgaten zijn als blinde nissen uitgevoerd. Gevelwapen, dakopbouwen en fijn spitsornament zijn vereenvoudigd voor schaal 1:1000.

## Uitvoer en controle

Genereer de bestanden met `node scripts/generate-nieuwe-kerk-haarlem.mjs`. Het GLB heeft één gesloten node `building:kerk` van 7522 driehoeken. Het model meet 35,28 × 29,94 m en reikt van −0,50 tot +40,30 m ten opzichte van het maaiveld. Het losse STL op 1:1000 meet 35,28 × 29,94 × 40,80 mm, met de onderzijde op 0 mm. De geometrie bestaat uit één samenhangende component, heeft genus 0 en heeft geen neerwaartse vlakken steiler dan 45° ten opzichte van verticaal. De vier schuine aanzichten zijn vergeleken met de PDOK-reconstructie en met gevel- en archieffoto’s.

[Controlekaart](http://localhost:3000/kaart/52.37727/4.62973/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.37727/4.62973/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
