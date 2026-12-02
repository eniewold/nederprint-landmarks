# Kerk van de Aartsengel Michaël en Sint Antonius Abt (Eindhoven)

De kerk aan Alpenroosstraat 11 werd in 1955 gebouwd als protestantse Opstandingskerk naar ontwerp van Wieger Bruin. Sinds 1998 is het gebouw in gebruik bij de Koptisch-orthodoxe gemeente. Het pand is aangewezen als gemeentelijk monument GM0491. Het jaartal 1900 in de bronscan wijkt af van de gedocumenteerde bouwgeschiedenis.

## Bestanden en plaatsing

- GLB in meters met één gesloten node, `building:kerk`.
- Catalogus-JSON in RD met de oorsprong op `[162416, 381327]`. De +X-as volgt de nok naar het oosten, op 15,27° linksom vanaf RD-oost.
- Binaire STL in millimeters op schaal 1:1000, met een vlakke onderzijde.

Het vervangen BAG-pand `0772100000264948` omvat het kerkvolume, de uitbouw van de entree, de verbindingsvleugel en de achterzaal met zonnepanelen. Ze staan allemaal in het model. Omliggende panden behouden hun eigen BAG-identificatie. Het AHN-maaiveld rond de kerk ligt op NAP +19,35 tot +19,50 m.

Genereer de bestanden opnieuw met `node scripts/generate-kerk-van-de-aartsengel-michael-en-sint-antonius-abt-eindhoven.mjs`.

## Bouwvorm en gemeten maten

- Kerkzaal met geknikte gevelhoeken en een ondiepe kap. De nok ligt op NAP +34,21 m. De hoofdgevel heeft drie brede glasvelden en twee smalle tussenvelden, samen acht rijen hoog.
- Lage gemetselde entree voor de glaswand. Aan de oostgevel zijn het grote vierkante raam en het vooruitspringende voetstuk van het kunstpaneel apart gemodelleerd. Het voetstuk is 3,27 m breed aan de muur, heeft een vlak front van 2,33 m, is 3,24 m hoog en steekt bij het front 0,64 m voor de oostgevel uit.
- Klokkenopbouw aan de westzijde met een schuine kap tot NAP +39,77 m. De achterschoorsteen reikt tot NAP +35,22 m.
- Lage verbindingsvleugel met plat dak rond NAP +22,65 m en hogere achterzaal rond NAP +28,47 m. De PV-stroken volgen het patroon op de actuele luchtfoto.

De BAG-contour geeft de bouwgrenzen. Dakvlakken en topmaten volgen AHN en de LoD2.2-vlakken. De luchtfoto en het AHN bevestigen de zonnepanelen, de achterste dakopstand en de verschillende bouwhoogten.

## Schattingen en vereenvoudigingen

De glasverdeling, dagkanten, portaalmaat, plaats van de vierkante ruit, vorm van de galmnissen, dikte van de torenkap, voorsprong van het kunstpaneel en het PV-patroon volgen fotoverhoudingen. De afzonderlijke klokken zijn door blinde nissen gesuggereerd. Het vlakke baksteenmozaïek van Joop Sjollema en de afbeeldingen in het glas zijn materiaalpatronen in de gevel. Ze zijn daarom buiten de 3D-geometrie gehouden. De vrijstaande ijzeren erfpoort met bijbehorende pijlers ligt buiten de BAG-contour van de kerk. De poort en pijlers vormen geen verbonden printvolume met de kerk en zijn weggelaten. De dunne kruisen, losse erfinrichting, regenpijpen en kleine dakdoorvoeren zijn te fijn voor deze printschaal.

## Geometriecontrole

De generator controleert dat de kerk uit één gesloten en verbonden volume zonder inwendige gaten bestaat. De neerwaartse vlakken boven de vlakke voet blijven binnen de overhanggrens van 45°. De STL heeft status `NoError`, genus 0 en 1936 driehoeken. Het volledige model meet 28,60 × 51,00 × 20,37 mm op 1:1000.

Op de 3D-controlekaart zijn de kerk en de verbonden platte zaal aan de Alpenroosstraat bekeken. Een preview-uitsnede van 200 × 200 mm op 1:1000 bevat het hele model. De gebouwmesh en de previewmesh zijn identiek met v3 en met ondersteuning uit. Beide exports bevatten nul steungroepen.

## Bronnen

- [Koptisch-orthodoxe gemeente](https://koptischekerkeindhoven.nl/Onzekerk.html), [gemeentelijk monument GM0491](https://beeldmateriaal.eindhoven.nl/monumenten/GM0491.pdf) en [Cultuurhistorische Verkenning Stratum Oost, p. 26](https://static1.squarespace.com/static/6489d94c16881e36fed8a785/t/64ff6c997554e765bca941e3/1694461085965/chv-stratum-oost-2019_compressed.pdf#page=26) voor identiteit en bouwgeschiedenis.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0772100000264948), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor contour, dakvlakken en hoogtes.
- [Voorgevel](https://commons.wikimedia.org/wiki/File:Eindhoven_-_Alpenroosstraat_11_-_Opstandingskerk.jpg) en [zijgevel](https://commons.wikimedia.org/wiki/File:Eindhoven_-_Alpenroosstraat_11_-_Opstandingskerk_-_Zijmuur.jpg), Alex P. Kok, CC BY-SA 4.0, en de [beeldbank Eindhoven in Beeld](https://www.eindhoveninbeeld.com/photolist_nivo3.php?nivo3_gr=Aartsengel+Micha%C3%ABl+en+St.+Antonius%2C+Koptisch) voor het gevelritme.
- [Gemeentelijke kunstinventaris](https://eindhoven.kunstwacht.nl/kunstwerken/pdf/7012-evangelistensymbolen#page=1) voor het baksteenmozaïek.
