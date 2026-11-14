# Sint-Antoniuskerk (Musselkanaal)

De rooms-katholieke Sint-Antonius van Paduakerk aan de Sluisstraat in Musselkanaal is een neogotische kerk zonder monumentstatus. Het koor is van G. Ebbers (1904-1905). In 1926-1927 vervingen P. Walta's schip en westtoren het eenbeukige schip van 1905. De kerk is een brede hallenkerk onder één leien zadeldak, met vijf dwarse zadeldaken en topgevels boven elke zijbeuk. Het smallere koor heeft een driezijdige sluiting en een dakruiter. De vierkante toren in de voorgevel heeft een achtkante gebroken spits. De parochie sluit de kerk eind 2026.

## Bestanden

- `sint-antoniuskerk-musselkanaal.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `sint-antoniuskerk-musselkanaal.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `sint-antoniuskerk-musselkanaal-1-1000.stl` en `sint-antoniuskerk-musselkanaal-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-sint-antoniuskerk-musselkanaal.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (263345,28; 551893,96), op de nok midden in het schip, op NAP +9,35 m (AHN-DTM rondom 9,21 tot 9,52).

- Lokale +X loopt langs de as naar het koor (noordoost), 36,6 graden ten noorden van oost (xAxis 0,802817; 0,596225). Die richting komt uit de langsgevels van de BAG en de nokken in het AHN-DSM.
- Lokale +Y wijst naar het noordwesten. De toren staat op -X, de sacristie en de platte aanbouw op -Y.
- De voet ligt op -0,3 m en `groundOffsetMetres` is -0,4.
- Elf maaiveldpunten liggen 0,8 m buiten de gevels: langs de noordbeuk, langs de zuidrand van de aanbouw en de sacristie, voor de oostgevel en naast de toren. De pastorie valt erbuiten.

Het model vervangt BAG-pand 0037100000017540, dat kerk, toren, sacristie en aanbouw omvat. De pastorie (1967, pand 0037100000016413) is een eigen pand en blijft de PDOK-reconstructie.

## Onderdelen

- **Schip met zijbeuken**: van u -13,0 tot 13,0, tussen de dakranden op v -7,9 (zuid) en 8,4 (noord). Hoofdkap met de nok op NAP +25,8 m en 1,24 m per m (51 graden).
- **Zijbeuken**: vijf traveeën van 5 m aan beide kanten. Elke travee heeft een dwars zadeldak dat in de hoofdkap loopt, met de nok op NAP +19,5 m en de goot op NAP +16,2 m (53 graden).
  - Steunberen op de travee-grenzen: 0,9 m breed en 0,7 m diep, tot NAP +15,6 m met een afzaat van 45 graden.
  - In elke topgevel drie lancetten als blinde nissen; de middelste is hoger.
- **Koor**: 8,4 m breed met een driezijdige sluiting tot u 20,3. Goot op NAP +21,25 m en de nok gelijk met het schip. Alle dakvlakken zijn 1,12 m per m (48 graden), het schild begint op u 15,7.
  - Diagonale steunberen op de hoeken van de sluiting.
  - Een hoog spitsboogvenster in elke zijwand en in elk vlak van de sluiting.
- **Dakruiter**: vierkant van 1,0 m op het oosteinde van de nok, tot NAP +27,0 m, met een spitsje tot NAP +28,8 m.
- **Sacristie**: u 14,0 tot 20,7 en v -11,4 tot -5,4 naast het koor. Wolfdak met de nok op NAP +18,4 m en de goten op NAP +14,7 m. Een platte verbinding (NAP +13,35 m) sluit haar aan op het koor.
- **Platte aanbouw (1967)**: langs de zuidbeuk, NAP +12,6 m, met de zuidrand volgens de BAG.
- **Toren**: 5,0 m in het vierkant, met het midden op u -14,9.
  - Romp tot NAP +29,2 m en een kroonlijst met 0,35 m overstek op een kraag van 45 graden tot NAP +29,6 m.
  - Achtkante gebroken spits: van het vierkant op de kroonlijst via vier broaches naar een regelmatige achthoek op NAP +31,5 m, top op NAP +40,9 m.
  - Hoeksteunberen aan de voorgevel, aan elke hoek één naar voren en één opzij, in drie versnijdingen tot NAP +26,4 m.
  - Spitsboogdeur, groot venster en twee galmgaten in de voorgevel, en galmgaten in de zijgevels.
- **Traptoren**: achtkant in de hoek van toren en noordbeuk, muren tot NAP +22,4 m en een spitsje tot NAP +26,0 m.
- **Doopkapel**: zuid van de toren, met een afgeschuinde zuidwesthoek en een tentdak tot NAP +16,3 m.
- **Ingangsportaal**: noord van de toren, met een afgeschuinde noordwesthoek, een schilddak tot NAP +14,9 m en een spitsboogdeur.

## Geschat en weggelaten

De contouren komen uit de BAG en de dakranden in het AHN-DSM. De BAG-contour ligt ongeveer 0,5 m noordelijker en is bij het koor 0,8 m breder dan de dakranden. Uit het AHN-DSM (0,5 m) en de 3D BAG (LoD2.2) zijn bepaald:

- de nokken, goten en hellingen van hoofdkap, zijbeukgevels, koor en sacristie (vlakfits);
- de travee-afstand van 5 m;
- de kroonlijst van de toren (DSM-plateau NAP +29,6 m) en de spits (DSM-maximum NAP +40,3 m op 0,5 m van de as);
- de hoogtes van aanbouw, verbinding, doopkapel en portaal.

Het maaiveld komt uit het AHN-DTM.

Uit foto's geschat zijn:

- de vorm van de spits (de broaches en de achthoek op NAP +31,5 m);
- de versnijdingen van de torensteunberen en de traptoren (het DSM ziet alleen de voet van het spitsje);
- de dakruiter, die in het AHN-DSM niet te zien is;
- de plaats en maten van vensters, deuren, galmgaten en steunberen.

Weggelaten op 1:1000:

- het kruis op de spits en de dakruiter;
- de rondboogfries onder de kroonlijst;
- de gootlijsten, de dakgoten en de leien kapjes op de steunberen;
- een klein aanbouwtje aan de noordbeuk bij het koor (circa 2,4 m breed en 3 m hoog), dat in het DSM niet buiten de dakrand uitkomt;
- de luifel van de ingang in de platte aanbouw.

Alle vensters en deuren zijn nissen van 0,35 m diep met een spitsboog van 50 graden.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert:

- de positie en de BAG-vervanging;
- op 1:1000 het volume en de doorsneden na overhangopvulling (minder dan 3 % toename; gemeten 0,00 %).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 27 PDOK-gebouwen in de uitsnede, zonder 28.

De voet ligt mediaan 0,61 m onder het PDOK-maaiveld (min 0,51, max 0,84).

## Bronnen

- [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour en bouwjaar.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0037100000017540): de dakvlakken (LoD2.2).
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de toren en het maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): de plattegrond, de zijbeukgevels, de spits en de dakruiter.
- [Wikipedia: Sint-Antoniuskerk (Musselkanaal)](https://nl.wikipedia.org/wiki/Sint-Antoniuskerk_(Musselkanaal)): de bouwgeschiedenis.
- [Reliwiki: Musselkanaal, Sluisstraat 78 - Antonius van Padua](https://reliwiki.nl/index.php/Musselkanaal,_Sluisstraat_78_-_Antonius_van_Padua): de bouwgeschiedenis en foto's van de noord-, west- en zuidkant.
- [Wikimedia Commons: foto zuidwest (2011)](https://commons.wikimedia.org/wiki/File:Musselkanaal,_kerk3_foto2_2011-05-09_14.05.JPG).
- [Wikidata Q18654861](https://www.wikidata.org/wiki/Q18654861).
