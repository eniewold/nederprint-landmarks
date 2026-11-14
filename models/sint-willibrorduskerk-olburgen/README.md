# Sint-Willibrorduskerk (Olburgen)

De Sint-Willibrorduskerk staat aan de Olburgseweg 4 in Olburgen, gemeente Bronckhorst, en is rijksmonument 34569. De rooms-katholieke kerk werd in 1869 gebouwd naar ontwerp van F.W. Mengelberg en uitgevoerd door G. te Riele, in de stijl van het Sint-Bernulphusgilde. Ze verving een schuurkerk. Het register noemt haar een driebeukig pseudobasiliekje met een westbouw, bekroond door een overhoeks geplaatste vierkante toren met spits. De laatste dienst was in april 2023.

## Bestanden

- `sint-willibrorduskerk-olburgen.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-willibrorduskerk-olburgen.json`: catalogusitem.
- `sint-willibrorduskerk-olburgen-1-1000.stl` en `sint-willibrorduskerk-olburgen-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op de as midden in het schip, op RD 205561,05, 450935,15 en NAP +10,75. Volgens het AHN ligt het maaiveld rondom op NAP +10,6 tot +11,0. De voet loopt 0,3 m onder de oorsprong door en `groundOffsetMetres` is -0,3. De dertien `groundSamplePoints` liggen 0,7 tot 1,0 m buiten de gevels:

- langs de oostelijke zijbeuk;
- langs de westelijke zijbeuk, alleen naast het schip, want verder zuidelijk staat de gang tegen de pastorie;
- voor de westbouw;
- rond de koorsluiting;
- voor de sacristie.

De X-as loopt langs de koorgevel en de kopse kanten van de zijbeuken: 58,2 graden in RD. Dat is de richting van alle BAG-gevels. +Y loopt langs de nok van het koor (zuidoost) naar de toren aan de straat (noordwest).

## Onderdelen

- **Schip en zijbeuken**: 14,4 m breed (BAG) en 15,5 m lang, onder één zadeldak. De nok ligt op NAP +24,35 (AHN 24,3, 3D BAG 24,36). De helling is 1,17, dus 49,5 graden: AHN 1,17 aan beide kanten, 3D BAG 1,14. De goot ligt op +15,93. De BAG-oostgevel ligt op 16,75; de muren zijn symmetrisch om de as gelegd.
- **Topgevels**: vier dwarse topgevels per zijbeuk, op v = 1,0, 4,5, 8,0 en 11,5. Ze zijn 3,4 m breed en hun nok ligt op NAP +19,3 (AHN 19,2 tot 19,4). De dakvlakken hebben een helling van 1,98, dus 63 graden (3D BAG 1,6 tot 2,0), en lopen het grote dakvlak in.
- **Koor**: 7,0 m breed, met een driezijdige sluiting als halve achthoek met zijden van 2,9 m. Het grote dakvlak loopt over het koor door, daardoor ligt de koorgoot hoger, op NAP +20,25 (3D BAG 20,15). De drie schilden komen in één top op de nok uit, 2,55 m van de kopse zijde. De kopse zijde is daardoor 58 graden steil (AHN 1,6 tot 2,0) en de schuine zijden 55 graden (3D BAG 1,48 en 1,55).
- **Westbouw**: 7,5 bij 4,1 m (BAG), uitgebouwd voor de zijbeuken. De zijdakvlakken liggen in het verlengde van het grote dak; op de foto's is het één dakvlak van de toren tot het koor. De goot ligt op NAP +19,96 (AHN 20,2 tot 20,4). Aan de straatkant zit een schild van 1,3.
- **Toren**: een vierkant van 3,2 m, 45 graden gedraaid ten opzichte van de voorgevel, midden op de westbouw. De kroonlijst ligt op NAP +26,2 (3D BAG 26,40) en springt 0,25 m uit op een kraag van 45 graden. Daarop staat een ingesnoerde naaldspits: een voet van 1 m die van het vierkant overgaat naar een achthoek van 2,3 m, en dan een achtkante naald tot NAP +36,4. Het AHN meet 36,5 op 0,5 m van de as.
- **Dakruiter**: op de nok bij het koor, 1,1 bij 1,1 m tot NAP +25,3, met een zadeldakje dwars op de nok tot +26,3.
- **Sacristie**: tussen het koor en de pastorie. De goot ligt op NAP +14,85 en het schilddak (1,35) heeft de nok op +17,7 tegen de koormuur (3D BAG 17,66 tot 17,72).
- **Gang naar de pastorie**: 2,0 bij 6,9 m met een plat dak op NAP +13,65 (3D BAG 13,60 tot 13,76).
- **Steunberen**: 0,9 m breed, met versnijdingen van 45 graden en een afdekking tot tegen de muur.
  - Langs de zijbeuken staan ze tussen de topgevels en op de hoeken.
  - Aan de westbouw staan ze op de hoeken en midden in de voorgevel, tot net onder de goot.
  - Op de vier hoeken van de koorsluiting staan ze schuin, op de bissectrice.
- **Vensters en deuren** (blinde nissen van 0,3 tot 0,4 m met spitsbogen van 90 graden):
  - Zijbeuken: in elke topgevel een venster van 1,1 m dat tot in de top loopt. Aan de westkant boven de gang alleen het bovenste deel.
  - Westbouw: in de voorgevel twee hoge vensters van 1,2 m met elk een klein venster eronder. In elke zijgevel een deur van 1,4 m met een hoog venster erboven.
  - Kopse muren van de zijbeuken naast de westbouw: een smal venster van 0,8 m.
  - Koor: een venster van 1,25 m in elk van de drie zijden van de sluiting en in de vrije oostzijde.
  - Toren: op elke zijde een nis van 1,0 m voor het galmgat met de wijzerplaat.
  - Sacristie: drie kleine vensters.

## Vervangen panden

- `1876100000029318`: de hele kerk, inclusief de sacristie en de gang.

De pastorie (`1876100000029319`) staat tegen de gang en de sacristie aan. Het is een eigen pand en blijft staan; haar PDOK-reconstructie komt niet hoger dan haar eigen daken. Het pand ten zuiden ervan (`1876100000013326`) raakt het model niet.

## Geschat en weggelaten

**Geschat:**

- De maten van de toren en de spits. Ze komen uit de foto van 2014 loodrecht op de zijgevel (Commons), geschaald op de nok en het AHN. Volgens die foto is de toren 4,6 m breed over de hoeken.
- De hoogte van de kroonlijst (1,85 m boven de nok), de vorm van de ingesnoerde voet en de plaats van de toren op de westbouw. Het AHN geeft de top op u = 8,6 tot 9,1. Het model zet de toren op de as van de BAG (u = 9,45).
- De maten van de vensters, deuren, steunberen en de dakruiter. Ze komen uit de RCE-foto's en de foto's van 2011 tot 2016, geschaald op de goot en het maaiveld.

**Weggelaten:**

- de pinakels op de topgevels, het kruis op het koordak, de haan op de spits, de schoorsteen op de nok en de daklijsten van de topgevels: dunner dan 0,9 m of minder dan 0,3 m reliëf;
- de gootlijst langs de zijbeuken: de topgevels beslaan vrijwel de hele lengte van de zijbeuken.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden voegt geen meetbaar volume toe (verhouding 1,0000), ook niet in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (24 naar 23 gebouwen).
- Het PDOK-maaiveld ligt binnen de muren mediaan 0,56 m boven de voet (min 0,33, max 0,92).

## Bronnen

- Wikipedia: <https://nl.wikipedia.org/wiki/Sint-Willibrorduskerk_(Olburgen)>
- Rijksmonumentenregister: <https://monumentenregister.cultureelerfgoed.nl/monumenten/34569>
- Reliwiki: <https://reliwiki.nl/index.php/Olburgen,_Olburgseweg_4_-_Willibrordus_(1869_-_2023)>
- Foto's op Commons: <https://commons.wikimedia.org/wiki/Category:Willibrorduskerk,_Olburgen> en <https://commons.wikimedia.org/wiki/Category:Sint-Willibrorduskerk_(Olburgen)>
- OpenStreetMap: <https://www.openstreetmap.org/way/54539685>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1876100000029318>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
