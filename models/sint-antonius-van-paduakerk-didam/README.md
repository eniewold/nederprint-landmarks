# Sint-Antonius van Paduakerk (Nieuw-Dijk)

De voormalige rooms-katholieke Sint-Antonius van Paduakerk staat aan de Smallestraat 35 in Nieuw-Dijk, een kerkdorp bij Didam (gemeente Montferland). M.J. Rietbergen ontwierp de kerk. De eerste steen werd op 27 september 1910 gelegd en de kerk werd op 28 mei 1911 ingezegend. In 1936 verlengde de Oldenzaalse architect C.A. Hardeman het schip met twee traveeën. Jacob Ydema beschilderde het interieur rond 1947-1951. De kerk is een gemeentelijk monument, is buiten gebruik gesteld en is sinds 2019 eigendom van een stichting (Wikipedia, Reliwiki). De BAG noemt bouwjaar 1920; dat is geen bouwjaar uit de bronnen.

De slug heet `-didam` naar de werklijst, maar de kerk staat in Nieuw-Dijk.

De kerk is een sobere laatneogotische kruisbasiliek van baksteen met leien daken. Ze heeft een middenschip met lichtbeuk, lage zijbeuken, twee hoekkapellen aan de voorgevel, een lager dwarsschip, een koor met driezijdige sluiting en lage bijkamers aan beide kanten van het koor. Op de kruising staat een dakruiter. Een plat gangpand verbindt het dwarsschip met de pastorie aan de zuidkant.

## Bestanden

- `sint-antonius-van-paduakerk-didam.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-antonius-van-paduakerk-didam.json`: catalogusitem.
- `sint-antonius-van-paduakerk-didam-1-1000.stl` en `sint-antonius-van-paduakerk-didam-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 207905,06, 438415,89 in het schip, op het maaiveld op NAP +14,15. Volgens het AHN ligt het maaiveld rond de kerk op NAP +14,1 tot 14,2. De catalogus heeft twaalf `groundSamplePoints` op 0,7 tot 1,0 m buiten de gevels en `groundOffsetMetres` -0,5. De onderkant van het model ligt 1,0 m onder de oorsprong.

De X-as loopt langs de nok van het schip naar het koor (oost), op -3,4 graden in RD. Dat is de richting van de BAG-gevels (-3,3 tot -3,4 graden) en van de nokken in de 3D BAG. +Y wijst naar het noorden.

## Onderdelen

Alle dakvlakken zijn planvergelijkingen in een eigen gebouwstelsel. De hoofddaken hebben een helling van 55,5 graden (3D BAG 55,3 tot 55,9).

- **Middenschip**:
  - Lichtbeukmuren op 11,0 m afstand van elkaar.
  - Zadeldak met de nok op NAP +32,45 (3D BAG 32,49 tot 32,55; AHN 32,3 tot 32,4) en de goten op +24,4. De nok loopt door de kruising tot in de eerste koortravee.
  - Per travee een spitsboogvenster in de lichtbeuk, met lisenen tussen de vensters.
  - Twee dakkapellen per dakvlak en een derde op het zuidvlak van de koortravee (luchtfoto).
- **Voorgevel**:
  - Topgevel 0,45 m boven het dak, met een kruisvoet op de top.
  - Een hoofdportaal met twee zijdeuren, een roosvenster van 3,4 m en een smal venster in de top.
- **Zijbeuken**:
  - Lessenaarsdaken van 26 graden, van NAP +20,3 tegen de lichtbeuk tot +19,2 aan de goot.
  - In de vierde travee steken beide beuken 1,3 tot 1,4 m verder uit (BAG).
  - Steunberen op de eerste twee traveegrenzen en per travee twee smalle vensters.
- **Hoekkapellen aan de voorgevel**: aan beide kanten een driezijdige kop (BAG) met een steil zadeldak van 62 graden. De nok ligt op NAP +21,8 en over de kop ligt een schild van 58 graden (3D BAG). In elke kop zit een venster.
- **Dwarsschip**:
  - 8,7 m breed, met de nok op NAP +30,9 (3D BAG 30,8 tot 30,9) en de goten op +24,56.
  - Topgevels 0,45 m boven het dak, met schouderstukken op de hoeken en een kruisvoet op de top.
  - Een groot spitsboogvenster en een smal venster in elke kopgevel, een venster in de westwand van elke arm en diagonale steunberen op de westhoeken.
- **Koor**:
  - Nok op NAP +30,78 (3D BAG 30,69 tot 30,78), dus 1,7 m lager dan het schip, en de goten op +24,7.
  - Een driezijdige sluiting tot u = 42,3 met schilden van 59 graden.
  - Een venster in elk vlak en steunberen op de oosthoeken.
- **Bijkamers naast het koor** (BAG en 3D BAG):
  - zuid, tegen het dwarsschip: tentdak tot NAP +23,27;
  - zuid, tegen het koor: zadeldak haaks op het koor tot +23,0, met een schild naar het zuiden;
  - noord, tegen het dwarsschip: tentdak tot +23,13;
  - noord, tegen het koor: schilddak met een korte nok op +26,58 (AHN 26,2 tot 26,4).
- **Gangpand naar de pastorie**: plat dak op NAP +17,25 (3D BAG 17,22 tot 17,29; AHN 17,2), met twee vensters in de westgevel.
- **Dakruiter op de kruising** (AHN-top NAP +40,9; voet 2,5 m breed):
  - vierkante leien voet van 2,4 m tot NAP +34,6;
  - achtkante lantaarn tot +36,9;
  - koperen klokvormige kap tot +38,9;
  - achtkante naald tot NAP +41,8.

## Vervangen panden

- `1955100000022009` (BAG-bouwjaar 1920): de kerk met hoekkapellen, bijkamers en het gangpand naar de pastorie.

De pastorie (`1955100000008220`) is een eigen pand en grenst aan het gangpand. Haar PDOK-reconstructie staat in de controle-export als gewoon huis naast het model, zonder kolom of wand van de kerk. De andere buurpanden liggen minstens 6 m van de kerk.

## Geschat en weggelaten

**Geschat:**

- de geledingen van de dakruiter (voet, lantaarn, kap en naald): uit foto's vanuit het zuiden en zuidoosten, geschaald op de goot en nok van het schip en getoetst aan het AHN;
- vensters, portalen, roosvenster, lisenen en dakkapellen: positie en maat van foto's en de luchtfoto;
- de kopgevel van het noordelijke dwarsschip: daar is geen bruikbare foto van, dus die heeft hetzelfde grote venster als de zuidgevel;
- de steunberen: de BAG geeft 0,6 tot 0,7 m, hier zijn ze 0,9 m breed om printbaar te zijn;
- de daken van de bijkamers: vereenvoudigd tot tent- en schilddaken op de hoogtes uit de 3D BAG.

**Weggelaten:**

- de open lantaarn met balustrade (hier dicht) en het kruis met windhaan: dunner dan 0,9 m;
- maaswerk, waterlijsten en de kruisen op de topgevels: minder dan 0,3 m reliëf of dunner dan 0,9 m;
- schoorstenen: kleiner dan 0,9 m.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (19 naar 18 gebouwen).
- De voet van de kerk ligt mediaan 0,60 m onder het PDOK-maaiveld (min 0,54, max 0,80).

## Bronnen

- Wikipedia: <https://nl.wikipedia.org/wiki/Sint-Antonius_van_Paduakerk_(Nieuw-Dijk)>
- Reliwiki: <https://reliwiki.nl/index.php/Nieuw-Dijk,_Smallestraat_35_-_Antonius_van_Padua>
- Wikimedia Commons: <https://commons.wikimedia.org/wiki/Category:Church_of_Saint_Anthony_of_Padua,_Nieuw-Dijk>
- RCE-foto: <https://commons.wikimedia.org/wiki/File:Exterieur_OVERZICHT_ZUIDWESTZIJDE_EN_PASTORIE_-_Nieuw-Dijk_-_20339536_-_RCE.jpg>
- OpenStreetMap: <https://www.openstreetmap.org/way/277144386>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1955100000022009>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
