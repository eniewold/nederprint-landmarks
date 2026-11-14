# Protestantse Kerk (Varik)

De protestantse (hervormde) kerk staat aan de Kerkstraat 16 in Varik, gemeente West Betuwe. Het is een eenbeukige neogotische kruiskerk uit 1880 (BAG-bouwjaar 1890) met een driezijdig gesloten koor en een voorgebouwde toren van drie geledingen onder een ingesnoerde hoge tentspits. Tegen de oostarm van het dwarsschip en het koor staat de consistorie onder een laag schilddak. Aan de westkant verbindt een plat gedekte gang het koor met het verenigingsgebouw van 1974. Kerk, consistorie en gang zijn samen één BAG-pand; het verenigingsgebouw is een eigen pand en hoort niet bij dit model.

## Bestanden

- `protestantse-kerk-varik.glb`: één node `building:kerk`, meters, Y omhoog.
- `protestantse-kerk-varik.json`: catalogusitem.
- `protestantse-kerk-varik-1-1000.stl` en `protestantse-kerk-varik-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op de as van het schip, 8 m achter de voorgevel van het schip, op RD 154039,70, 426467,23 en NAP +4,88. Volgens het AHN ligt het maaiveld rond de kerk op NAP +4,8 tot +5,1. De voet loopt 0,3 m onder de oorsprong door en `groundOffsetMetres` is -0,45, zodat de voet in de export mediaan 0,55 m onder het PDOK-maaiveld ligt. De twaalf `groundSamplePoints` liggen 0,8 tot 0,9 m buiten de gevels:

- één voor de toren en twee naast de toren voor de voorgevel van het schip;
- twee langs elke zijgevel van het schip;
- één voor elke kopgevel van het dwarsschip;
- één voor het koor, één voor de consistorie en één bij de gang.

De X-as loopt langs de zijgevels van het schip: 93,2 graden in RD, de richting van de BAG-langsgevels en van de nok in AHN en 3D BAG. -X wijst naar de toren (zuid), +X naar het koor en +Y naar het westen.

## Onderdelen

- **Schip**: 12,13 bij 8,42 m (BAG) onder een zadeldak met helling 1,12 (48 graden; 3D BAG 1,105 en 1,124). De nok ligt op NAP +15,45 (AHN 15,4 tot 15,5) en de goot op +10,73. De nok loopt door tot de nok van het dwarsschip en eindigt daar met een klein schild. De goten hebben een overstek van 0,3 m met een onderkant van 45 graden. De topgevel van de voorgevel staat 0,35 m boven het dak.
- **Dwarsschip**: 4,87 m breed, met armen van 2,25 m (west) en 2,48 m (oost). Het zadeldak heeft de nok dwars op het schip op NAP +14,6 (AHN 14,5 tot 14,8) en een helling van 1,70 (60 graden; 3D BAG 1,65 tot 1,79); de goot ligt op +10,46. De kopgevels staan 0,35 m boven het dak, met op de top een schoorsteentje tot +15,35 (AHN +15,3).
- **Koor**: 6,6 m breed en driezijdig gesloten, met een oostzijde van 2,84 m (BAG). Het dak heeft dezelfde helling als het schip, de nok op +14,6 (gelijk met het dwarsschip) en de goot op +10,9 (3D BAG). De drie schilden van de sluiting komen in één top op de nok (AHN). Op de hoeken van de sluiting staan steunberen met een versnijding en een zadeldakje.
- **Toren**: 3,03 m in het vierkant en 2,09 m voor de voorgevel (BAG). De muren lopen tot +16,9, met daarop een gootlijst van 45 graden naar een overstek van 0,2 m op +17,2. De vierzijdige ingesnoerde tentspits heeft een uitlopende voet tot +17,85 en een steile naald tot +22,0 (3D BAG +22,1; frontale foto RCE).
- **Hoekpinakels**: blokken van 0,9 m met een piramidekapje op de hoeken van de voorgevel en van de kopgevels van het dwarsschip, tot de goot.
- **Lisenen**: tussen de vier traveeën van het schip, 0,9 m breed en 0,25 m uit de gevel.
- **Consistorie**: 4,1 bij 3,2 m (BAG) onder een laag schilddak met helling 0,4, dat van +10,1 tegen het koor afloopt naar een goot op +8,84 (AHN). Het overstek is 0,3 m.
- **Gang**: het smalle deel van het BAG-pand tussen het koor en het verenigingsgebouw, met een plat dak op +7,40 (3D BAG, AHN).
- **Vensters en deuren** (blinde nissen van 0,3 tot 0,4 m met een spitse bovenkant):
  - Toren: de spitsboogdeur, het hoge spitsboogvenster erboven en een galmgat op de voor- en zijvlakken.
  - Schip: vier smalle spitsboogvensters in elke zijgevel.
  - Dwarsschip: een spitsboogvenster en een rond venster (als ruit) in elke kopgevel, en een spaarveld met spitsboog in de zuidgevel van elke arm.
  - Koor: spitsboogvensters in de oostzijde en de westelijke schuine zijde.
  - Consistorie: een venster in de oost- en de noordgevel.

## Vervangen panden

- `0304100000003879`: kerk, toren, consistorie en gang.

Het verenigingsgebouw `0304100000003878` (1974) sluit aan op de gang. Het blijft als PDOK-pand staan: in de controlerenders een laag blok, zoals in het AHN (plat dak op +7,4 tot +8,1).

## Geschat en weggelaten

**Geschat:**

- De plaats en maten van de vensters, de deur, de galmgaten en de spaarvelden. Ze komen uit de frontale foto RCE van de torengevel (45,9 px/m op de torenbreedte) en de schuine foto's RCE en 2011-2015.
- De vorm van de spitsvoet en de hoogte van de naald, uit het AHN (+18,1 tot 18,8 op 1 m van de as) en de foto's.
- De afmetingen van de hoekpinakels, de lisenen, de steunberen en de overstekken.
- Het rond venster in de kopgevels is een ruit van 0,9 m, zodat de nis printbaar blijft.

**Weggelaten:**

- kruis en haan op de spits, de makelaars op de kruising en op het koor, de ontluchtingspijpjes op het dak: dunner dan 0,9 m;
- de schoorsteen op de hoek van de consistorie (foto RCE): dunner dan 0,9 m en niet meer te zien in het AHN;
- de ruitvormige siermetselwerkjes in de voorgevel, de waterlijsten, de plint en de cordonbanden: minder dan 0,3 m reliëf.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden geeft geen meetbaar extra volume en blijft ook in de doorsneden onder 3 %.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (13 naar 12 gebouwen).
- De voet ligt binnen de muren mediaan 0,55 m onder het PDOK-maaiveld (min 0,46, max 0,72).

## Bronnen

- Monumenten in Nederland: Gelderland (Varik): <https://www.dbnl.org/tekst/sten009monu05_01/sten009monu05_01_0204.php>
- Foto's op Commons (RCE en 2011-2015):
  - <https://commons.wikimedia.org/wiki/File:Exterieur_WESTGEVEL_-_Varik_-_20295508_-_RCE.jpg>
  - <https://commons.wikimedia.org/wiki/File:Exterieur_ZUIDWEST_GEVEL_-_Varik_-_20295509_-_RCE.jpg>
  - <https://commons.wikimedia.org/wiki/File:Exterieur_ZUID,_OOSTGEVEL_-_Varik_-_20295510_-_RCE.jpg>
  - <https://commons.wikimedia.org/wiki/File:Varik_NH_Kerk.jpg>
  - <https://commons.wikimedia.org/wiki/File:N-H_kerk_Varik.jpg>
- OpenStreetMap: <https://www.openstreetmap.org/way/273742096>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0304100000003879>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
