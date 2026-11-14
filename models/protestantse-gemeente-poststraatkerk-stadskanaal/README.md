# Poststraatkerk (Stadskanaal)

De Poststraatkerk aan de Poststraat 30 (rijksmonument 516259) is in 1908-1909 gebouwd als gereformeerde kerk. Ze verving een te klein geworden zaalkerk van de Afgescheidenen uit 1845. Aannemer en architect C. Linzel gaf haar een kruisvormige plattegrond en een eclectisch uiterlijk in rode baksteen. Sinds de fusie is het een kerk van de Protestantse Gemeente Stadskanaal, en vanaf 2022 haar centrale kerk. In 1952 kwam er aan de achterzijde een aanbouw met vergaderlokalen bij; de latere uitbreidingen vormen nu zalencentrum Eendracht.

## Bestanden

- `protestantse-gemeente-poststraatkerk-stadskanaal.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `protestantse-gemeente-poststraatkerk-stadskanaal.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `protestantse-gemeente-poststraatkerk-stadskanaal-1-1000.stl` en `-1-100.stl`: printmodellen in millimeters.
- Generator: `scripts/generate-protestantse-gemeente-poststraatkerk-stadskanaal.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt in het midden van de viering, op RD (259624,604; 557274,161), op NAP +6,5 m. Het AHN-DTM rond de kerk geeft 6,4 tot 6,7 m.

- Lokale +X loopt langs de nok van het schip naar de voorgevel in het zuidwesten (xAxis -0,703395; -0,710799). Die richting komt uit de BAG-gevels; de nokken in het AHN-DSM lopen er evenwijdig mee.
- Lokale +Y wijst naar het zuidoosten.
- `groundOffsetMetres` is -0,3. De vlakke voet ligt op -1,4 m.

Het model vervangt BAG-pand 0037100000017199. Daar horen de kerk en de aanbouwen bij.

Het AHN ligt hier ongeveer 0,55 m noordwestelijk van de BAG-contouren. Dat blijkt uit de nokken, de goten en de randen van de aanbouw. Het model neemt de contouren uit de BAG en de hoogtes uit het AHN.

## Onderdelen

- **Kruisvorm** (BAG):
  - het schip van 11,66 m breed loopt van de viering tot de voorgevel en is 9,6 m lang;
  - de koorarm erachter is 3,35 m lang;
  - het dwarsschip is 23,85 m lang en 11,7 m breed.
- **Daken**: elke arm heeft een zadeldak van 49° (1,15 per m). De vlakfit op het AHN-DSM geeft 1,15 en de 3D BAG 49,5°. De nokken liggen op NAP +21,05 m (AHN 20,9 tot 21,2) en de goten op NAP +14,35 m. In de viering snijden de daken elkaar in vier kilgoten.
- **Goten**: de goot rust op gemetselde klossen. Ze steekt 0,35 m uit, met een onderkant van 45°.
- **Topgevels**: de gepleisterde afdekranden staan 0,35 m boven het dakvlak. De drie topgevels van dwarsschip en koorarm hebben een tuit van 0,9 m breed tot NAP +22,2 m; het AHN geeft 21,8 m.
- **Steunberen**:
  - twee per zijgevel van het schip en één in de zuidwestzijde van elke dwarsschiparm, met een afzaat op 4 m en een afdekking van 45° tegen de muur;
  - de diagonale steunberen op de vier buitenhoeken van het dwarsschip.
- **Voorgevel**:
  - hoekpijlers tot NAP +16,9 m;
  - twee pijlers naast de toren tot NAP +20,8 m, met gepleisterde bekroning;
  - het grote venster boven de ingang en de vensters naast de toren;
  - drie klimmende spitsboognissen per gevelhelft.
- **Portaal**: het portaal staat 0,57 m voor de gevel en is 3,66 m breed (BAG). De tuitgevel loopt tot NAP +13,4 m. In het portaal zit de deur met spitsboog.
- **Toren**: een vierkant van 3,75 m, in de voorgevel.
  - Een onderbouw tot de rondboogfries op NAP +22,75 m, op een kraag van 45°, met vier hoektorentjes van 0,9 m. Het AHN meet op de hoeken 22,6 tot 23,0 m.
  - Twee nissen boven het venster, en in de zijkanten een smal venster boven het dak.
  - Een klokkenverdieping van 2,1 m breed tot NAP +27,1 m, met een spitsboogvormig galmgat in elke zijde.
  - Vier keperboogtopjes tot NAP +28,1 m (AHN-maximum 28,1).
  - Een zeskantige spits tot NAP +34,25 m.
- **Schip**: twee spitsboogvensters per zijgevel. In de noordwestgevel zit een deur in de travee bij de voorgevel.
- **Dwarsschip**:
  - aan elke zuidwestzijde twee vensters;
  - aan de noordoostzijde van de noordwestarm twee dichtgezette vensters;
  - in elke topgevel een deur met vier kleine vensters en een groot drielichtvenster.
- **Achtergevel**: in de topgevel van de koorarm zit het dichtgezette drielichtvenster boven het dak van de aanbouw.
- **Schoorsteen**: in de binnenhoek van koorarm en dwarsschip, tot NAP +21,1 m (AHN-DSM).
- **Aanbouwen** (BAG, met AHN en 3D BAG voor de hoogtes):
  - een plat dak op NAP +10,0 m;
  - het hoge platte dak met de zonnepanelen op NAP +12,05 m;
  - een zadeldak van 45° met de nok op NAP +14,39 m.

## Geschat en weggelaten

Het AHN-DSM heeft gaten op de steile pannendaken en op de leien spits. De nokken, goten en de randen van de toren zijn wel meetbaar.

De hoogtes van de toren komen uit de frontale foto's van Reliwiki (André van Dijk). Die zijn geschaald op de goot en de rondboogfries, die het AHN wel meet, en gecontroleerd tegen het AHN-maximum van 28,1 m op de keperboogtopjes. Ook de breedtes zijn uit die foto's geschat:

- de klokkenverdieping is 0,56 maal de onderbouw;
- de spits heeft een voet van 2,1 m;
- de spits loopt tot NAP +34,25 m.

De diepte van de toren is aangenomen gelijk aan de breedte, 3,75 m.

Uit foto's en de beschrijving in het monumentenregister zijn verder geschat:

- de plaats en maat van vensters, deuren en nissen;
- de hoogte van de tuiten, de pijlers en het portaal.

Alle ronde en spitse bogen zijn blinde nissen met een spitse top van 50°.

Weggelaten op 1:1000:

- het kruis met de windwijzer op de spits;
- de muizentandfries en de gepleisterde gevelbanden;
- de trasraam;
- de dakramen;
- de treden van de stoep;
- de houten brandtrap aan de noordoostzijde van de noordwestarm;
- de details van de aanbouwen: vensters, dakopstanden en zonnepanelen.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging, de maaiveldpunten en de hoogte. Op 1:1000 controleert hij het volume en de doorsneden na overhangopvulling: de toename is minder dan 3 %.

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 24 PDOK-gebouwen in de uitsnede, zonder 25.

Het buurpand 0037100000013234 tegen de aanbouw blijft van PDOK. De 3D BAG geeft 12,4 m mediaan en het AHN ook 12,4 m, dus het pand is niet vervuild.

Binnen de muren ligt de modelnul mediaan 0,49 m onder het PDOK-maaiveld (min -0,47, max 0,69). Het minimum valt in de tuin achter de aanbouw: die ligt op NAP +5,2 tot 5,7 m, 1 m lager dan rond de kerk. De voet loopt daar tot 1,4 m onder de modelnul door en staat dus in het terrein.

## Bronnen

- [Reliwiki: Stadskanaal, Poststraat 30 - Poststraatkerk](https://reliwiki.nl/index.php/Stadskanaal,_Poststraat_30_-_Poststraatkerk): geschiedenis, beschrijving uit het monumentenregister en foto's van alle kanten.
- [Rijksmonument 516259](https://monumentenregister.cultureelerfgoed.nl/monumenten/516259).
- [Wikimedia Commons: Gereformeerde Kerk (Stadskanaal)](https://commons.wikimedia.org/wiki/Category:Gereformeerde_Kerk_(Stadskanaal)): RCE-opname van de zuidwestgevel en foto's van de voorgevel en de zuidoostzijde.
- [3D BAG pand 0037100000017199](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0037100000017199) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contouren en dakvlakken ter controle.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de daken, de toren, de aanbouwen en het maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): de kruisvorm, de afdekranden en de aanbouwen.
- [OpenStreetMap way 286574054](https://www.openstreetmap.org/way/286574054).
