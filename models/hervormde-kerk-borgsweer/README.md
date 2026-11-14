# Hervormde Kerk (Borgsweer)

De kerk van Borgsweer (gemeente Eemsdelta) staat op de wierde van het gehucht. Het is een eenvoudige zaalkerk van baksteen uit 1881. Een gedenksteen uit 1635 wijst op een oudere kerk op dezelfde plek. De toren tegen de westgevel is ouder dan de kerk: hij draagt het jaartal 1859 boven de deur, en er hangt een klok uit 1627. Het gebouw is van de Stichting Nicolaus Gillot. De BAG geeft 1859 als bouwjaar van het hele pand; dat is het jaar van de toren.

## Bestanden

- `hervormde-kerk-borgsweer.glb`: kaartmodel in meters met één gesloten node, `building:kerk` (kerk, toren en aanbouw samen).
- `hervormde-kerk-borgsweer.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `hervormde-kerk-borgsweer-1-1000.stl` en `hervormde-kerk-borgsweer-1-100.stl`: printmodellen in millimeters.
- Generator: `scripts/generate-hervormde-kerk-borgsweer.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (263392,80; 591478,70), midden tussen de langsgevels, op het maaiveld van de wierde rond de kerk (NAP +2,40 m). Het AHN-maaiveld rond de kerk ligt tussen 2,3 en 2,5 m. Lokale +X loopt langs de nok naar het oosten, 3,85 graden ten zuiden van oost (xAxis 0,997743; -0,067145). Die richting is gemeten langs beide langsgevels van de BAG-contour; de nok ligt in het AHN op de as. +Y wijst naar het noorden. De vlakke modelvoet ligt 0,3 m onder het maaiveld.

Het model vervangt BAG-pand 0010100000008277, waarin kerk, toren en aanbouw samen staan. Elf maaiveldpunten liggen 0,8 m buiten de langsgevels, voor de oostgevel, ten zuiden van de toren en ten westen van toren en aanbouw.

## Onderdelen

- **Schip**: 11,86 m tot het begin van de sluiting, 13,93 m in totaal, bij 7,00 m breed (BAG). Het zadeldak heeft vlakken van 40,7 graden (0,86 m per m; AHN-planfit 0,834 zuid en 0,887 noord), met de nok op NAP +10,47 m en de muurlijn op NAP +7,46 m. De witte bakgoot heeft 0,35 m overstek op een schuine kraag. Aan de westkant eindigt het dak in een topgevel tegen de toren.
- **Driezijdige sluiting**: twee schuine vlakken onder 45 graden en een oostvlak van 2,9 m breed. Het nokeinde ligt boven de hoeken van de sluiting (3D BAG). De drie schilden hebben dezelfde gootlijn als het schip: het oostschild onder 55,4 graden en de schuine schilden onder 50,6 graden (3D BAG 52,9 en circa 46 graden).
- **Gevels**: lisenen van 0,7 m breed en 0,2 m diep op de traveegrenzen en om de hoeken van de sluiting. Elke langsgevel heeft drie traveeën met elk een hoog rondboogvenster van 1,15 m breed. De schuine vlakken van de sluiting hebben een breder venster van 1,45 m. Het oostvlak is blind (gedenksteen).
- **Toren** (1859): 3,53 bij 3,51 m (BAG), op de as tegen de westgevel. De muren met de witte houten band lopen tot NAP +12,6 m, en de gootlijn van het overstek ligt op NAP +12,85 m (AHN). De tentspits is geknikt: een opgewipte voet van 45 graden tot 0,5 m binnen de muur, en daarboven vlakken van 71,6 graden (3,0 m per m; 3D BAG 70,6) tot NAP +18,2 m. Daarop staat een achtzijdige naald tot circa NAP +19,6 m, voor de bol en de windvaan. In de zuidgevel zit een rondboogdeur in een omlijsting, en op zuid, west en noord een rondbooggalmgat met luiken.
- **Aanbouw**: een laag bouwdeel in de hoek tussen toren en noordgevel (u -9,15 tot -5,86), met een lessenaarsdak van 36 graden naar het noorden. De goot ligt op NAP +4,25 m en het dak tegen de toren op circa NAP +5,5 m (3D BAG, AHN). Het overstek is 0,25 m, op een kraag.

## Geschat en weggelaten

De contouren komen uit de BAG. De dakhelling, de nok, de torengoot en het maaiveld zijn met vlakfits uit het AHN-DSM en -DTM (0,5 m) gehaald. De schilden van de sluiting, de top van de spits en het lessenaarsdak komen uit de 3D BAG.

Uit foto's geschat zijn:

- de maten en hoogtes van vensters, deur en galmgaten;
- de lisenen;
- de knik in de torenspits en de hoogte van de witte band;
- de naald.

De top van de spits staat in het AHN op 18,23 m en in de 3D BAG op 18,62 m. Het model neemt NAP +18,2 m.

De rondbogen zijn als nis met een spitse top van 50 graden gemodelleerd, zodat ze printbaar blijven.

Weggelaten op 1:1000:

- de wijzerplaat op het oostvlak van de spits;
- de gedenkstenen;
- de bol op het oostelijke nokeinde;
- de ontluchtingspijp op de nok;
- de goten en hemelwaterafvoeren;
- het hekwerk en de grafmonumenten.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging, het volume en de doorsneden op 1:1000 na overhangopvulling (minder dan 3 % toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 10 PDOK-gebouwen in de uitsnede, zonder 11. De voet ligt mediaan 0,44 m onder het PDOK-maaiveld (min 0,32, max 0,49).

## Bronnen

- [3D BAG pand 0010100000008277](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0010100000008277) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour, dakvlakken van de sluiting, spits en aanbouw.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor het dak, de toren en het maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): de dakvormen.
- [Wikipedia: Kerk van Borgsweer](https://nl.wikipedia.org/wiki/Kerk_van_Borgsweer): bouwjaren van kerk en toren.
- [OpenStreetMap way 48355556](https://www.openstreetmap.org/way/48355556).
- Wikimedia Commons: foto's van alle kanten, waaronder de RCE-reeks 20038230 tot 20038242 (zie `sources` in de JSON).
