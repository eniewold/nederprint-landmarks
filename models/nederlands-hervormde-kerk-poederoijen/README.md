# Nederlands Hervormde kerk (Poederoijen)

De Nederlands Hervormde kerk, oorspronkelijk gewijd aan Johannes de Evangelist (Johanneskerk), staat aan de Maasdijk in Poederoijen (gemeente Zaltbommel, Gelderland). Volgens de monumentenbeschrijving is het een rechtgesloten zaalkerk van 1897 die een afgebrande voorganger verving. De westtoren heeft drie geledingen en een ingesnoerd tentdak en stamt uit de tweede helft van de 15e eeuw. OpenStreetMap noemt 1836 als bouwjaar; dat geldt niet voor het huidige schip. Tegen de zuidoosthoek staat een moderne aanbouw met platte daken.

## Bestanden

- `nederlands-hervormde-kerk-poederoijen.glb`: één node `building:kerk`, meters, Y omhoog.
- `nederlands-hervormde-kerk-poederoijen.json`: catalogusitem.
- `nederlands-hervormde-kerk-poederoijen-1-1000.stl` en `nederlands-hervormde-kerk-poederoijen-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 133853, 421924, midden in het schip, op NAP +4,25. Volgens het AHN (dtm_05m) ligt het maaiveld rond de kerk tussen NAP +4,1 en +4,4.

De voet loopt door tot NAP +3,95 en `groundOffsetMetres` is -0,3. De elf `groundSamplePoints` liggen 0,5 tot 1 m buiten de gevels:

- vier langs de noordgevel
- twee langs de zuidgevel van het schip
- twee voor de westgevel van de toren
- één voor de oostgevel van het schip
- één voor de oostgevel van de aanbouw
- één voor de westgevel van de aanbouw

De X-as loopt langs de as van toren naar oostgevel, 21,8 graden linksom van RD-oost. De BAG-gevels en de nok in de 3D BAG liggen op die richting. +Y wijst naar het noorden.

## Onderdelen

Alle hoogtes hieronder zijn boven NAP.

- **Schip (1897)**: 20,1 bij 8,0 m (BAG).
  - Het zadeldak heeft de nok op +15,57 (3D BAG 15,57, AHN 15,5), op v = 0,5. De dakvlakken hellen 53 graden (3D BAG 52,6 tot 52,9). De goten liggen op +10,1 (noord) en +10,5 (zuid), zoals in de 3D BAG.
  - Boven de oostgevel staat een schild van 52,5 graden vanaf u = 8,33 (3D BAG). De westgevel staat recht tegen de toren.
  - Rondom loopt een gootlijst: het dak steekt 0,2 m over met een fascia van 0,3 m en een steile kraag naar de muur.
  - Er is een gepleisterde plint tot 1,0 m, die 0,15 m uitspringt en een schuine bovenkant heeft.
  - Lisenen van 0,3 m staan op de hoeken en tussen de vijf traveeën.
  - In beide zijgevels zitten vijf spitsboogvensters. In het zuiden zit het vijfde venster alleen boven de aanbouw. In de oostgevel zit één venster.
  - Op elk dakvlak staan twee dakkapellen met een zadeldakje (luchtfoto, foto's). Op het zuidelijke dakvlak staat een schoorsteen tegen de westgevel.
- **Toren (2e helft 15e eeuw)**: 5,8 bij 5,9 m (BAG).
  - Drie geledingen met schuine waterlijsten op 5,3 en 9,7 m boven het maaiveld; elke geleding is 0,1 m smaller dan de vorige.
  - Een gootlijst met 0,45 m overstek op +17,95.
  - Het ingesnoerde tentdak heeft een uitgebogen voet tot een knik op +18,85. Daarboven staat een vierzijdige piramide van 66 graden tot +24,1 (3D BAG 24,1, vlakken 64 tot 66 graden).
  - Op de noord- en westzijde staat een kastje met een wijzerplaat en een puntdakje, op de zuidzijde een luik.
  - De galmgeleding heeft per zijde (noord, zuid, west) twee spitsboognissen met elk twee galmgaten.
  - De westgevel heeft een deur in een hoge spitsboognis. In de middelste geleding zitten spleetvensters op noord en zuid.
- **Portaal**: voor de zuidingang, 2,9 bij 2,5 m (BAG), met wanden tot +6,85 en een schilddakje tot +8,0 (AHN 7,9). In de voorgevel zit een deur.
- **Aanbouw**: modern, met platte daken.
  - Het lage deel ligt op +7,4 (AHN). Het staat ten zuiden van het schip en ten oosten van de oostgevel.
  - Het hoge deel ligt op +8,5 (AHN), in de zuidoosthoek, en meet 7,8 bij 8,1 m.
  - De hele aanbouw is 10,5 m lang (u = 7,0 tot 17,55) en reikt tot 12,4 m ten zuiden van de as (BAG).

## Vervangen panden

- `0297100000005671`: toren, schip, portaal en aanbouw vormen samen één BAG-pand.

Het woonhuis ten zuiden van de aanbouw raakt het model alleen langs de gemeenschappelijke muur en blijft staan.

## Geschat en weggelaten

**Geschat:**

- De hoogtes van de waterlijsten, de galmnissen en de tentdakvoet komen uit schuine foto's van de zuidwest- en noordwestzijde (Commons, RCE), geschaald op de AHN-hoogtes van goot en top.
- De traveeën zijn gelijk verdeeld aangenomen. Het oostvenster, de vensters in de zuidgevel achter de aanbouw en de plaats van de dakkapellen komen van de luchtfoto en enkele foto's.
- Van de aanbouw zijn geen foto's gebruikt: alleen de BAG-contour en de AHN-hoogtes. Gevelopeningen zijn weggelaten.
- Een wijzerplaat aan de oostzijde van de toren is niet op foto's gezien en daarom weggelaten.

**Weggelaten:**

- de bol, het kruis en de windhaan op de toren, het pinakeltje op het oostschild, de dakgoten en regenpijpen, en de ruitvormige siermotieven boven de vensters: dunner dan 0,9 m.
- de rondboogfries onder de torengoot: als schuine kraag gemodelleerd.
- de galmnissen aan de oostzijde van de toren: die staan grotendeels achter het dak van het schip.

## Controle

- Het model is één gesloten solid (genus 0). Het volume is 2416 m³; de 3D BAG LoD2.2 geeft 2411 m³.
- De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- In een 1:1000-export met en zonder landmarks verdwijnt het PDOK-pand (22 naar 21 gebouwen). De ondersteuning is 0,4 mm³.
- Het PDOK-maaiveld binnen de muren ligt mediaan 0,58 m hoger dan de voet (min 0,39, max 1,17). De voet zit dus overal in het terrein.

## Bronnen

- OpenStreetMap: <https://www.openstreetmap.org/way/270731953>
- Monumentenbeschrijving (DBNL, Monumenten in Nederland, Gelderland): <https://www.dbnl.org/tekst/sten009monu05_01/sten009monu05_01_0173.php>
- Foto's op Wikimedia Commons (categorie <https://commons.wikimedia.org/wiki/Category:Johanneskerk_(Poederoijen)>):
  - <https://commons.wikimedia.org/wiki/File:Poederoijen_-_Maasdijk_42_-_Nederlands_Hervormde_kerk.jpg>
  - <https://commons.wikimedia.org/wiki/File:Poederoijen_Hervormde_Kerk.jpg>
  - <https://commons.wikimedia.org/wiki/File:PKN-N-H_Johannes_Poederoijen.jpg>
  - <https://commons.wikimedia.org/wiki/File:PKN-N-H_Johannes_Poederoijen_3.jpg>
  - <https://commons.wikimedia.org/wiki/File:Exterieur_-_Poederoijen_-_20182601_-_RCE.jpg>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0297100000005671>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- Luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
