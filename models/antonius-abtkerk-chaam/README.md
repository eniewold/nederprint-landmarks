# Antonius Abtkerk (Chaam)

De neogotische kruiskerk aan de Dorpsstraat is in 1925–1926 gebouwd naar ontwerp van Van Groenendael. Na oorlogsschade in 1944 werd de kerk in 1948 hersteld en verlengd. De huidige toren is van W.J. Bunnik. Het jaartal 1870 in BAG en OpenStreetMap wijkt af van de gedocumenteerde geschiedenis van het huidige gebouw.

## Bestanden en plaatsing

- GLB in meters met één gesloten node, `building:kerk`.
- Catalogus-JSON in RD met de oorsprong op `[118556, 390839]`. De +X-as volgt de kerknok naar het koor en ligt op 60,20° linksom vanaf RD-oost.
- Binaire STL in millimeters op schaal 1:1000, met een vlakke onderzijde.

Het vervangen BAG-pand `1723100000009444` omvat ook de via lage verbindingsdelen aangesloten woonvleugel aan de noordwestzijde. De vleugel en verbinding staan daarom in het model. Naburige gebouwen met andere BAG-identificaties blijven beschikbaar voor kaart en export. De DTM geeft rond de kerk een maaiveld tussen NAP +13,2 en +13,6 m.

Genereer de bestanden opnieuw met `node scripts/generate-antonius-abtkerk-chaam.mjs`.

## Bouwvorm en gemeten maten

- Schip en koor met hoge zadeldaken, lagere kappen van de zijbeuken, twee haakse transeptkappen en de afgeschilde koorsluiting. De nok van het schip ligt op NAP +34,93 m.
- Lage veelhoekige Mariakapel bij de toren, sacristie, verbindingsbouw en de noordwestelijke woonvleugel met schilddak en platte aanbouwen.
- Toren met vier hoekpinakels, blinde galmgaten, uitsparingen voor de vier wijzerplaten, twee afgeschuinde lijsten en een spits met peervormige bekroning. Het platform ligt op NAP +43,55 m en de AHN-top van de bekroning ligt op NAP +59,46 m. De dakruiter op de viering bereikt NAP +43,00 m.
- Spitsboogvensters als blinde reliëfs, steunberen, kleine dakopbouwen en lage treden aan de straatkant.

Het AHN-raster en de LoD2.2-vlakken vormen samen de basis voor de hoofd- en nevendaken. De BAG-contour bepaalt de plaats van de gevels en de omvang van de aangebouwde volumes. De orthofoto laat de kilgoten, de Mariakapel en de dakopbouwen zien.

## Schattingen en vereenvoudigingen

De spitsflanken tussen platform en bekroning zijn geïnterpoleerd uit het torensilhouet en de gemeten hoogtepunten. De ui, hoekpinakels, dakruiter, vensters, wijzerplaten, lage lijsten, treden en vensterposities van de woonvleugel zijn naar fotoverhoudingen geschematiseerd. De kleine dakopbouwen zijn afgestemd op hun afmetingen in de orthofoto. Roeden, balustrades, wijzers, kruisjes, windvaan en metselwerk vallen onder de printmaat. Open galmgaten en de lantaarn zijn ondiepe nissen of gesloten volumes op printschaal.

## Geometriecontrole

De generator controleert dat de kerk uit één gesloten en verbonden volume zonder inwendige gaten bestaat. De neerwaartse vlakken boven de vlakke voet blijven binnen de overhanggrens van 45°. De STL heeft status `NoError`, genus 0 en 4192 driehoeken. Het volledige model meet 57,43 × 56,72 × 46,11 mm op 1:1000.

Vier schuine aanzichten zijn vergeleken met de PDOK-gebouwtegel en het beschikbare fotomateriaal. In het schuine kaartaanzicht staan de kerk en de aangesloten woonvleugel op het maaiveld. De volledige uitsnede van 200 × 200 mm op schaal 1:1000 levert dezelfde 3MF-mesh en previewgeometrie met en zonder ondersteuning op. De preview bevat geen steunonderdelen.

## Bronnen

- [Brabants Historisch Informatie Centrum](https://beta.bhic.nl/verhalen/de-antonius-abtkerk-in-chaam) en [Heemkundekring Carel de Roy](https://alphenserfgoed.nl/rkkerkchaam/) voor bouwgeschiedenis en torenherstel.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1723100000009444), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor contour, dakvlakken en hoogtes.
- [Toren vanaf de Dorpsstraat](https://commons.wikimedia.org/wiki/File:Antonius_Abtkerk_(Chaam)_P1120191.jpg), G. Lanting, CC BY 4.0, en [toren en Mariakapel](https://commons.wikimedia.org/wiki/File:Chaam_church.jpg), M. Minderhoud, CC BY-SA 3.0.
- [Transept en dakruiter](https://breda-en-omgeving.nl/fotos-chaam-1.htm), fotografische documentatie van Breda en Omgeving, en [belfort vanaf de straat](https://www.bd.nl/breda/wie-adopteert-een-cijfer-van-de-chaamse-kerkklok-de-toren-is-van-iedereen-in-het-dorp~a8bfa0fa/), Brabants Dagblad.
