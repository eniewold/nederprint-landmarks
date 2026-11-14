# Kerk van Den Horn (Den Horn)

De kerk van Den Horn (gemeente Westerkwartier) is in 1862 gebouwd, toen het kerkje van Lagemeeden wegens bouwvalligheid werd gesloopt. Het is een eenvoudige bakstenen zaalkerk in eclectische stijl. De voorgevel is een klokgevel met direct daarachter een slanke, open dakruiter. De kerk is van de Stichting Oude Groninger Kerken.

## Bestanden

- `kerk-van-den-horn.glb`: kaartmodel in meters met één gesloten node, `building:kerk` (schip, voorgevel en dakruiter samen).
- `kerk-van-den-horn.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `kerk-van-den-horn-1-1000.stl` en `kerk-van-den-horn-1-100.stl`: printmodellen in millimeters.
- Generator: `scripts/generate-kerk-van-den-horn.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (225892,11; 582942,21), in het midden van de BAG-contour, op het maaiveld rond de kerk (NAP +0,35 m). Het AHN-maaiveld ligt aan de oostkant op 0,5 m, aan de slootkant in het westen en achter de kerk op 0,2 tot 0,3 m. Lokale +X loopt langs de nok van de voorgevel (zuidzuidoost) naar het achterschild (noordnoordwest), op 114,1 graden (xAxis -0,408330; 0,912836). Die richting is gemeten langs beide langsgevels van de BAG-contour, en de vlakfit van het AHN laat geen helling langs de as zien. +Y wijst naar het westen. De vlakke modelvoet ligt 0,3 m onder het maaiveld.

Het model vervangt BAG-pand 0056100000000620. Elf maaiveldpunten liggen 0,8 m buiten de langsgevels, voor de voorgevel en achter de achtergevel.

## Onderdelen

- **Schip**: 20,42 bij 8,26 m (BAG). Het zadeldak heeft vlakken van 44,1 graden (0,97 m per m; AHN-vlakfit 0,993 west en 0,946 oost, 3D BAG 43,7 en 44,7), met de nok op NAP +9,50 m en de muurlijn op NAP +5,49 m. Aan de achterkant loopt het dak af in een schild van 47,7 graden (AHN 1,12 tot 1,15 m per m, 3D BAG 48,2) met dezelfde gootlijn. De goot heeft 0,3 m overstek op een schuine kraag.
- **Langsgevels**: lisenen van 0,6 m breed en 0,2 m diep verdelen elke langsgevel in vijf vlakken, met lisenen om de achterhoeken. Elk vlak heeft een halfrond venster van 1,0 m breed. Het voorste venster is dichtgezet en is als ondiepere nis gemodelleerd.
- **Voorgevel**: een klokgevel tussen twee hoekpijlers van 1,0 bij 1,0 m. De pijlers staan 0,2 m voor de gevelvlakken en lopen tot NAP +7,2 m, met een dekplaat tot +7,45 m (AHN 7,4 tot 7,6) en een siervaas tot circa NAP +8,4 m (AHN 8,4). Vanaf de pijlers loopt de gevel in een holle curve omhoog tot het middendeel van 2,1 m breed, dat tot de kroonlijst van de dakruiter reikt (NAP +10,2 m). In de gevel zitten de deur met bovenlicht, twee hoge rondboogvensters en een blinde boognis in de top. Boven de dakrand is de topgevel 0,9 m dik.
- **Dakruiter**: staat direct achter de gevel, met het voorvlak gelijk aan de voorgevel (AHN-top op 1,05 m achter de gevel, op de as). De beschoten voet is 2,1 bij 2,1 m, met een kroonlijst van 0,2 m overstek tot NAP +10,45 m en een fronton op voor- en achterzijde tot NAP +11,05 m (AHN 10,0 tot 10,6 rond de voet). De klokkenstoel is 1,7 bij 1,7 m en loopt tot NAP +13,25 m, met een kroonlijst tot +13,45 m (AHN 13,0 tot 13,5). Elke zijde heeft een rondboog als blinde nis. De spits heeft een uitgezwenkte vierkante voet tot NAP +14,35 m en een achtkante naald tot NAP +17,9 m.

## Geschat en weggelaten

De contour komt uit de BAG. De dakhellingen, de nok, het schild, de pijlers, de kroonlijsten van de dakruiter en het maaiveld zijn met vlakfits en profielen uit het AHN-DSM en -DTM (0,5 m) gehaald en vergeleken met de 3D BAG.

Uit foto's geschat zijn:

- de curve en de breedte van het middendeel van de klokgevel;
- de maten van pijlers en vazen;
- de maten en hoogtes van vensters, deur en nissen;
- de lisenen;
- de breedtes van voet, klokkenstoel en spits van de dakruiter, en de knik in de spitsvoet.

De hoogste AHN-cel op de spits ligt op NAP +17,6 m. De top op NAP +17,9 m is geschat uit de verhoudingen op foto.

De open rondbogen van de klokkenstoel zijn als blinde nissen gemodelleerd: de staanders van circa 0,35 m zijn op 1:1000 niet printbaar. Alle rondbogen hebben een spitse top van 50 graden, zodat ze printbaar blijven.

Weggelaten op 1:1000:

- de bol, de haan en de vlaggenmast;
- de makelaar op het achterschild en de pinakel op de nok;
- de muurankers en de gevelsteen;
- het hekwerk, de hekpalen en de grafstenen;
- de goten en hemelwaterafvoeren.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging, de hoogte en de doorsneden op 1:1000 na overhangopvulling (minder dan 3 % toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 12 PDOK-gebouwen in de uitsnede, zonder 13. De voet ligt mediaan 0,44 m onder het PDOK-maaiveld (min 0,33, max 0,59).

## Bronnen

- [3D BAG pand 0056100000000620](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0056100000000620) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour en dakvlakken.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor het dak, de dakruiter, de pijlers en het maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): de dakvorm.
- [Wikipedia: Kerk van Den Horn](https://nl.wikipedia.org/wiki/Kerk_van_Den_Horn): bouwjaar, gevelindeling en eigenaar.
- [OpenStreetMap way 278712302](https://www.openstreetmap.org/way/278712302).
- Wikimedia Commons: foto's van alle kanten, waaronder de RCE-reeks 20410345 tot 20410350 (zie `sources` in de JSON).
