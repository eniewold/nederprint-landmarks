# Fabianus en Sebastianuskerk (Eenrum)

De kerk van Eenrum (gemeente Het Hogeland) is een laatromaanse zaalkerk uit de 13e eeuw, gebouwd in twee aansluitende fasen en gewijd aan Fabianus en Sebastianus. De toren tegen de westgevel is in 1652 voltooid naar een ontwerp van Adam van Collen. Hij verving een lage, vrijstaande toren aan de noordkant. In 1865 werden de vensters vergroot en de muren gestuct; bij de restauratie van 1951-1957 kregen toren en kerk hun toestand van vóór 1865 terug. De kerk is sinds 2008 van de Stichting Oude Groninger Kerken. De BAG geeft 1275 als bouwjaar van het hele pand.

## Bestanden

- `fabianus-en-sebastianuskerk-eenrum.glb`: kaartmodel in meters met één gesloten node, `building:kerk` (schip en toren samen).
- `fabianus-en-sebastianuskerk-eenrum.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `fabianus-en-sebastianuskerk-eenrum-1-1000.stl` en `fabianus-en-sebastianuskerk-eenrum-1-100.stl`: printmodellen in millimeters.
- Generator: `scripts/generate-fabianus-en-sebastianuskerk-eenrum.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (226458,50; 598140,60), midden in het schip, op het maaiveld rond de kerk (NAP +5,30 m). Het AHN-maaiveld langs de zuid- en oostgevel ligt tussen 5,2 en 5,4 m; voor de torendeur ligt de straat lager, op NAP +4,8 m. Lokale +X loopt langs de nok naar het oosten, 4,7 graden ten noorden van oost (xAxis 0,996637; 0,081939). Die richting is gemeten aan de noklijn in het AHN en klopt met de langsgevels van de BAG-contour. +Y wijst naar het noorden. De vlakke modelvoet ligt 0,3 m onder het maaiveld.

Het model vervangt BAG-pand 1663100000005850, waarin kerk en toren samen staan. Elf maaiveldpunten liggen 0,8 m buiten de langsgevels, voor de oostgevel en ten zuiden en noorden van de toren. De lagere straat voor de torendeur valt er bewust buiten, anders zakt de hele kerk 0,5 m weg.

## Onderdelen

- **Schip**: 38,15 m lang en 11,1 tot 11,5 m breed (BAG); de langsgevels lopen naar het westen iets uit elkaar. Het zadeldak heeft vlakken van 53,5 graden (zuid) en 52,8 graden (noord), uit planfits op het AHN-DSM, met de nok op NAP +20,98 m. Aan de oostkant loopt het dak in een schild van 51,3 graden af vanaf het nokeinde op 5,8 m van de oostgevel. De dakvoet is opgewipt: de laatste meter boven de goot loopt het dak onder 31 graden. De goot ligt op het noorden op NAP +13,6 m (AHN 13,68) en op het zuiden en oosten rond NAP +14,0 m (3D BAG 13,8 tot 14,0). Het overstek is 0,3 m, op een schuine kraag. Aan de westkant eindigt het dak in een topgevel tegen de toren.
- **Gevels**: lisenen van 0,8 m breed en 0,2 m diep verdelen de langsgevels in zes traveeën van 6,36 m en lopen om de oosthoeken. Elke travee heeft een hoog rondboogvenster van 1,0 m breed. In de westelijke travee van de zuidgevel zit de dichtgezette deur met een kleiner venster erboven. De oostgevel heeft drie rondboogvensters, het middelste het hoogst.
- **Toren** (1652): 7,05 bij 7,35 m (BAG) tegen de westgevel. De schacht heeft vier geledingen met een terugsprong van 0,12 m op elke waterlijst, en een kroonlijst op NAP +30,8 m (3D BAG 30,85 tot 30,94) met een kraag van 0,3 m. De geledingen hebben van onder naar boven: een rondboogdeur op het westen en vensters op zuid en noord; een hoog venster op west, zuid en noord; twee kleine vensters per zijde; en twee galmgaten per zijde. Op de kroonlijst staat een steile tentkap van 66 graden, waarvan de graten tot in de achtkant doorlopen.
- **Achtkant, koepel en kroon**: een bakstenen achtkant van 4,7 m over de vlakken van NAP +34,3 m tot de kroonlijst op NAP +39,9 m (AHN-plateau, 3D BAG 39,8), met een rondboognis in elk hoofdvlak. Daarop staat een bolle achtkante koepel tot NAP +42,8 m (AHN-ring 41,5 tot 42,9). De open ijzeren kroon is een dicht achtkant van 1,5 m met een uitkragende rand tot NAP +46,0 m (AHN 45 tot 46,8). De naald met bol en haan loopt tot NAP +50,5 m; het AHN-maximum is 50,0 m in een cel van 0,5 m.

## Geschat en weggelaten

De contouren komen uit de BAG. De dakhellingen, de nok, de goten en het maaiveld zijn met vlakfits uit het AHN-DSM en -DTM (0,5 m) gehaald; de goothoogte op het zuiden en de kroonlijst van de toren komen uit de 3D BAG. Het DSM heeft aan de noordkant van de toren een gat; de toren is symmetrisch aangenomen.

Uit foto's geschat zijn:

- de hoogtes van de waterlijsten en de terugsprongen van de toren;
- de hoogte waar de tentkap op de achtkant aansluit (foto van het westen, geschaald op de kroonlijst van de achtkant);
- de maten van deur, vensters, galmgaten en nissen;
- de breedte en diepte van de lisenen en de opgewipte dakvoet op het zuiden en oosten (het noorden is gemeten);
- de vorm van koepel, kroon en naald.

De rondbogen zijn als nis met een spitse top van 50 graden gemodelleerd, zodat ze printbaar blijven. De open kroon is dicht, en de naald is aan de voet 0,9 m dik.

Weggelaten op 1:1000:

- de hoekblokken van natuursteen en de klokken op de toren;
- de balkonnetjes voor de nissen in de achtkant en de kleine vensters in de schuine vlakken;
- de windvaan op het oostelijke nokeinde;
- de kleine lage vensters en de goten en hemelwaterafvoeren;
- het hekwerk, de grafstenen en de bomen op het kerkhof.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging, de hoogte en de doorsneden op 1:1000 na overhangopvulling (minder dan 3 % toename).

Een uitsnede van ±60 m rond de kerk is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 36 PDOK-gebouwen in de uitsnede, zonder 37. De voet ligt mediaan 0,58 m onder het PDOK-maaiveld (min 0,29, max 0,78).

## Bronnen

- [3D BAG pand 1663100000005850](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1663100000005850) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour, goot op het zuiden, kroonlijst van de toren.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor het dak, de toren en het maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): dakvorm en koepel.
- [Wikipedia: Kerk van Eenrum](https://nl.wikipedia.org/wiki/Kerk_van_Eenrum): bouwgeschiedenis en het jaar van de toren.
- [OpenStreetMap way 51861780](https://www.openstreetmap.org/way/51861780).
- Wikimedia Commons: foto's van alle kanten, waaronder de RCE-reeks 20067500 tot 20067515 en 20364495 tot 20364499 (zie `sources` in de JSON).
