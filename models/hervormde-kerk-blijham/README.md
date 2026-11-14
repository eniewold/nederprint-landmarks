# Hervormde Kerk (Blijham)

De hervormde kerk aan het Oosteinde 29 in Blijham is een zaalkerk van baksteen uit 1783, gebouwd naar plannen van J. Timmer als vervanging van een kleinere kerk. Ze is aan beide einden recht gesloten en staat onder een zadeldak dat boven de kopgevels is afgewolfd. Dorische pilasters op postamenten delen de gevels in. Tegen de westgevel staat de slanke toren van 1872 in neoclassicistische stijl, met drie geledingen; hij verving een houten toren. De huidige achtkante lantaarn met naaldspits is van na een brand in 1941. De Kanzo-taak noemt 1872 als bouwjaar: dat is het jaar van de toren, en ook de BAG noemt het.

## Bestanden

- `hervormde-kerk-blijham.glb`: kaartmodel in meters met één gesloten node, `building:kerk` (schip en toren samen).
- `hervormde-kerk-blijham.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `hervormde-kerk-blijham-1-1000.stl` en `hervormde-kerk-blijham-1-100.stl`: printmodellen in millimeters.
- Generator: `scripts/generate-hervormde-kerk-blijham.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (268807,94; 570692,09), in het midden van het schip, op het maaiveld NAP +1,35 m. Het AHN-maaiveld rond de kerk ligt tussen 1,24 en 1,46 m. Dat punt ligt 0,25 m ten zuiden van het midden van de BAG-contour, waar de nok en de dakranden in het AHN liggen.

Lokale +X loopt langs de nok naar het oosten, 19,225 graden ten zuiden van oost (xAxis 0,944233; -0,329279). Die richting is gemeten langs de langsgevels van de BAG-contour. +Y wijst naar het noorden. De vlakke modelvoet ligt 0,3 m onder het maaiveld.

Het model vervangt BAG-pand 0007100000002827: kerk en toren zijn één pand. Dertien maaiveldpunten liggen 0,8 m buiten de langsgevels, voor de oostgevel, voor de toren en naast de toren.

## Onderdelen

- **Schip**: 26,65 bij 11,84 m (BAG). De langsvlakken van het dak hellen 51,2 graden (1,243 m per m, planfit op het AHN), met de nok op NAP +16,49 m. De bakgoot heeft 0,33 m overstek op een schuine kraag; de onderkant ligt op NAP +8,95 m.
- **Afgewolfde kopgevels**: beide kopgevels lopen langs de dakvlakken op tot een horizontale kroonlijst op NAP +12,15 m. Die kroonlijst steekt 0,3 m uit op een kraag. Erboven ligt een schild van 62,6 graden (1,93 m per m, AHN).
- **Pilasters**: op elke langsgevel vier traveeën, met drie tussenpilasters en twee hoekpilasters. De oost- en westgevel hebben elk ook hoekpilasters. Alle pilasters zijn 0,9 m breed, steken 0,25 m uit en staan op een postament van 1,1 m hoog.
- **Langsgevels**: in elke travee een hoog rondboogvenster van 1,6 m breed. Onder het derde venster van de zuidgevel zit de deur.
- **Oostgevel**: twee rondboogvensters, een dichtgemetselde rondboogdeur in het midden en een oculus van 1,5 m onder de kroonlijst.
- **Toren**: 5,2 bij 5,53 m (BAG), met het midden uit de AHN-spits. Drie geledingen versnijden telkens 0,08 m per kant, en de muren lopen tot NAP +19,3 m. De westkant heeft een rondboogdeur, een hoog venster en een gekoppeld venster in de bovenste geleding. Noord- en zuidkant hebben elk een hoog venster, een klein venster en een uurwerk.
- **Bekroning**: een kroonlijst op een kraag tot NAP +19,9 m, met daarop de balustrade als dicht blok tot NAP +20,8 m. Daarboven staat een achtkante lantaarn van 2,0 m tot de hoeken, met een boognis op elke zijde, tot NAP +23,3 m. Op de lantaarnkroonlijst staat een achtkante naaldspits met een uitlopende voet tot NAP +35,8 m, de hoogste AHN-waarde.

## Geschat en weggelaten

De contouren komen uit de BAG. De dakvlakken, de nok, de bakgoot, de schilden, de kroonlijsten en de torenhoogtes komen uit het AHN-DSM (0,5 m), en het maaiveld uit het AHN-DTM. De nok ligt in het AHN 0,2 tot 0,35 m zuidelijker dan het midden van de BAG-contour; het model volgt het AHN.

Uit foto's geschat zijn:

- de maten en hoogtes van vensters, deuren en de oculus;
- de pilasters en postamenten;
- de geledingen van de toren;
- de uurwerken;
- de hoogte van de balustrade;
- de breedte van de lantaarn;
- de spitsvoet.

De westgevel naast de toren heeft geen vensters gekregen, omdat er geen foto van is. Ronde bogen zijn als nis met een spitse top van 50 graden gemodelleerd, zodat ze printbaar blijven. De open lantaarn en de balustrade zijn dicht, omdat ze anders op 1:1000 te dun worden.

Weggelaten op 1:1000: de spijlen en pinakels van de balustrade, de bol en de windvaan op de spits, de hemelwaterafvoeren, de lijst langs de schuine gevelranden, de deurlijsten en de grafzerken.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging en, op 1:1000, het volume en de doorsneden na overhangopvulling (minder dan 3 % toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staat er 1 PDOK-gebouw in de uitsnede, zonder 2. De voet ligt mediaan 0,63 m onder het PDOK-maaiveld (min 0,30, max 0,74).

## Bronnen

- [3D BAG pand 0007100000002827](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0007100000002827) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour en bouwjaar.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de goten, de schilden, de toren en het maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): de dakvorm en de lantaarn.
- [DBNL, monumentenbeschrijving Blijham](https://dbnl.org/tekst/sten009monu04_01/sten009monu04_01_0015.php): bouwjaar 1783, J. Timmer, afgewolfd zadeldak, pilasters, toren van 1872 en bekroning van na 1941.
- [OpenStreetMap way 53775707](https://www.openstreetmap.org/way/53775707).
- Wikimedia Commons: foto's van de zuid-, noord- en oostgevel en van de toren (zie `sources` in de JSON).
