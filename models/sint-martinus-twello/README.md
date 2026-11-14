# Sint-Martinuskerk (Twello)

De rooms-katholieke Sint-Martinuskerk staat aan de Kerklaan 16 in Twello (Duistervoorde), gemeente Voorst. G. te Riele ontwierp haar als driebeukige neogotische pseudobasiliek. Ze werd in 1887 tot 1888 gebouwd op de plek van het koetshuis van Huis Duistervoorde en is gemeentelijk monument. De westtoren is met kruis ongeveer 75 m hoog. De BAG noemt 1888 als bouwjaar.

## Bestanden

- `sint-martinus-twello.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-martinus-twello.json`: catalogusitem.
- `sint-martinus-twello-1-1000.stl` en `sint-martinus-twello-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op de as van het schip, midden tussen de zijbeukmuren, op RD 203091,14, 471460,25. Hoogtes gelden boven NAP +6,15. Volgens het AHN zakt het maaiveld van NAP +6,9 voor de toren naar +6,1 achter het koor. De voet loopt 0,3 m onder de oorsprong door en `groundOffsetMetres` is -0,3. De veertien `groundSamplePoints` liggen 0,5 tot 1 m buiten de gevels:

- drie voor de toren en de westgevels van de zijbeuken;
- vier langs elke zijbeuk, tussen de steunberen en voor de zijkapellen;
- drie bij de sacristie en de achtzijdige kapel achter het koor.

De X-as loopt langs de as van het schip, 28,47 graden rechtsom van RD-oost. Dat is de richting van de BAG-gevels van de zijbeuken en van de nok in het AHN. +X wijst van de toren (west-noordwest) naar het koor (oost-zuidoost), +Y naar het noord-noordoosten.

## Onderdelen

- **Schip en zijbeuken**: één dak met een knik, gemeten in het AHN-dwarsprofiel en in de 3D BAG.
  - De nok ligt op NAP +30,85 (3D BAG 30,86).
  - Het steile deel heeft helling 1,72 (59,8 graden) tot de knik op 5,6 m van de as, op NAP +21,2.
  - Daaronder loopt het dak met helling 0,83 (39,7 graden; 3D BAG 39,9) door tot de goot op de zijbeukmuren, op 10,3 m van de as en NAP +17,3.
  - De zijbeuken lopen van de westgevels (u = -28,5) tot u = 19,4 (BAG).
- **Zijbeukmuren**: zes steunberen per kant met een onderlinge afstand van 7,05 m (BAG: 1,1 m breed, 1,5 m uit de muur). Ze verjongen naar boven en eindigen schuin onder de goot. In elke travee zit een spitsboogvenster als nis. Op de westhoeken staan diagonale steunberen.
- **Zijkapellen**: aan het einde van elke zijbeuk staat een veelhoekige kapel (u 13,4 tot 19,4, BAG) met een middensteunbeer. Het tentdak loopt van de zijbeukgoot op tot NAP +22,3 (AHN 22,1 tot 22,3; 3D BAG 55 tot 58 graden). In elk schuin vlak zit een venster.
- **Koor**: 10,6 m breed. De goot ligt op NAP +21,7 (3D BAG 21,71) en het dak ligt in het verlengde van het schipdak. De sluiting is vijfachtste, met het kopvlak op u = 27,0 (AHN). Op de hoeken van de sluiting staan steunberen en in elk vlak zit een hoog venster.
- **Achtzijdige kapel achter het koor**: binnenstraal 3,3 m (BAG). De goot ligt op NAP +10,7 en het achtzijdige tentdak loopt tot +14,75 (AHN 14,74). In het oostvlak en de twee schuine vlakken zit een venster.
- **Aanbouwen rond het koor**: lessenaarsdaken langs de koormuren lopen om de schuine koorvlakken heen tot de achtzijdige kapel, van NAP +11,8 naar ongeveer +10,6 (AHN, 3D BAG 28 tot 30 graden). Aan de zuidkant staat de platte sacristie op NAP +9,25. Aan de noordkant staat een klein portaal.
- **Zijportalen**: een halve achtkant tegen elke zijbeukmuur (u 7,3 tot 11,3, BAG). De goot ligt op NAP +9,0, het tentdakje loopt tot +10,6 (AHN).
- **Dakkapellen**: drie kleine dakkapellen op elke kant van het steile schipdak en drie op elk zijbeukdak.
- **Dakruiter**: op de nok bij u = 12,9 (AHN-piek NAP +43,5). Hij heeft:
  - een vierkante voet van 2,4 m tot NAP +31,75 (3D BAG plat vlak op 31,6);
  - een achtkante lantaarn tot NAP +34,6;
  - een achtzijdige naald tot NAP +46,0.
- **Toren**: de romp is 9,15 bij 9,1 m (BAG-voorgevel; AHN-omhullende tot NAP +40). De toren heeft:
  - een kroonlijst op NAP +41,5 met 0,3 m overstek op een kraag;
  - een overgang van vierkant naar achtkant tot NAP +47,5, met de hoeken als bezems (3D BAG-vlakken tot 47,8) en een dakkapelletje in elk vlak;
  - een achtzijdige naald tot NAP +78,3 (AHN-maximum; de omhullende versmalt 0,21 m per m);
  - aan de voorkant twee steunberen naar voren en twee opzij (BAG). Ze verjongen naar boven en eindigen op 23,5 m;
  - een portaalrisaliet met wimberg en portaalnis, en een groot venster erboven;
  - vier lancetten in het middendeel, op de west-, noord- en zuidzijde;
  - twee galmgaten en een ruitvormige wijzerplaat per zijde.

## Vervangen panden

- `0285100000103551`: de kerk met toren, kapellen, sacristie en aanbouwen.

De pastorie (`0285100000104925`) grenst aan de oostkant aan de kerk. Het is een eigen pand en blijft als PDOK-reconstructie staan. In de controle-export heeft de pastorie een normale hoogte naast het model.

## Geschat en weggelaten

**Geschat:**

- **Dakruiter**: de top van NAP +46,0 en de hoogte van de lantaarn. Het AHN raakt de dunne naald alleen tot +43,5. Volgens de foto van de zuidgevel loopt hij tot ongeveer +47.
- **Toren**: de hoogte van de kroonlijst en van de overgang, en de vorm van de dakkapelletjes. Ze komen uit de AHN-omhullende en de foto's.
- **Nissen**: de maten en hoogtes van alle nissen (vensters, portaal, lancetten, galmgaten en wijzerplaten). Ze komen uit foto's van Wikimedia Commons (RCE-opnamen en eigen foto's), geschaald op de torenbreedte en de goot.
- **Dakkapellen**: hun aantal en plaats, van de luchtfoto en de foto's.
- **Steunberen**: de hoogte van de steunberen.
- **Aanbouwen**: de omtrek van de lage aanbouwen tussen het koor en de achtzijdige kapel. Die is vereenvoudigd uit de BAG.

**Maaiveld:** het model staat op het laagste maaiveld achter het koor. De voet ligt daardoor voor de toren ongeveer 1 m onder het maaiveld.

**Weggelaten:**

- de kruisen en windwijzers op de toren, de dakruiter en de kapel: dunner dan 0,9 m;
- de wimbergjes op de lantaarn van de dakruiter en de open bogen van de lantaarn: kleiner dan 0,9 m;
- de daklijsten, de waterlijsten en de banden in het metselwerk: minder dan 0,3 m reliëf;
- de lage garage aan de oostkant: die hoort bij de pastorie.

## Controle

- Het model is één gesloten solid (genus 0).
- De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (6 naar 5 gebouwen).
- Het PDOK-maaiveld ligt binnen de muren mediaan 0,75 m boven de voet (min 0,40, max 1,12 voor de toren).

## Bronnen

- Reliwiki: <https://reliwiki.nl/index.php/Twello_(Duistervoorde),_Kerklaan_16_-_Martinus>
- Archimon (gemeente Voorst): <https://www.archimon.nl/gelderland/voorst.html>
- Wikimedia Commons: <https://commons.wikimedia.org/wiki/Category:Martinuskerk,_Twello>
- OpenStreetMap: <https://www.openstreetmap.org/way/269060255>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0285100000103551>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
