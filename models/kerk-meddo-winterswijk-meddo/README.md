# Johannes de Doperkerk (Meddo)

De Johannes de Doperkerk aan de Geldereschweg 25 in Meddo (gemeente Winterswijk) is een neogotische rooms-katholieke zaalkerk, gebouwd in 1863-1864 naar ontwerp van A. ter Wiel en in december 1864 ingezegend. De ingang zit in de slanke westtoren met een ingesnoerde spits; het koor heeft een veelhoekige sluiting. De kerk is gemeentelijk monument en werd in 2022 aan de eredienst onttrokken (daarna Naoberkerk). Kerk, toren en aanbouwen vormen één BAG-pand; de BAG noemt als bouwjaar 1896.

## Bestanden

- `kerk-meddo-winterswijk-meddo.glb`: één node `building:kerk`, meters, Y omhoog.
- `kerk-meddo-winterswijk-meddo.json`: catalogusitem.
- `kerk-meddo-winterswijk-meddo-1-1000.stl` en `kerk-meddo-winterswijk-meddo-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt midden in het schip, op RD 245448,69, 447988,63 en NAP +32,20. Volgens het AHN (dtm_05m) ligt het maaiveld op NAP +31,9 tot +32,0 langs de noordgevel aan de straat, op +32,1 voor de toren en op +32,5 langs de zuidgevel en aan de oostkant; het grondvlak van de 3D BAG ligt op +31,88. De voet loopt 0,3 m onder de oorsprong door en `groundOffsetMetres` is -0,3. De elf `groundSamplePoints` liggen 0,5 tot 1 m buiten de gevels:

- drie langs de noordgevel;
- drie langs de zuidgevel;
- twee voor de toren en de westgevel;
- twee langs de zuidgevel van de zaal;
- één oostelijk van het verbindingsdeel.

De X-as loopt langs de langsgevels van het schip: 17,17 graden in RD (naar het oost-noordoosten), de richting van de BAG-gevels en van de nok. +X wijst naar het koor, -X naar de toren, +Y naar de straat.

## Onderdelen

- **Schip**: 22,1 bij 14,4 m (BAG) onder een zadeldak. Een vlakfit op het AHN-DSM geeft 43,8 en 43,5 graden (rms 0,05 tot 0,10 m), de nok op NAP +48,23 en de goten op NAP +41,3.
- **Steunberen**: zeven langs elke langsgevel (0,9 m breed, 0,6 m uitspringend), tot 7,4 m met een afzaat onder 45 graden tegen de muur; de westelijke travee is blind.
- **Koor**: een rechte travee van 8,5 m breed en een driezijdige sluiting tot de oostgevel van 4,7 m (BAG). De goten liggen op NAP +44,0 (AHN 43,5 tot 44,3, 3D BAG 43,3 tot 43,8). Alle dakvlakken lopen naar één top op de nok van het schip: zijvlakken 44,9 graden (AHN 44,8), schuine vlakken 48,7 graden (AHN 48,6), oostvlak 50,7 graden. Steunberen op de vier hoeken van de sluiting.
- **Dakkapel** op het oostvlak van de sluiting: 1,2 m breed met een zadeldakje tot NAP +46,3 (AHN 46,26) en een venster.
- **Schoorsteen** tegen de oostgevel van het koor: 1,5 bij 1,5 m tot NAP +49,0 (AHN 48,9), op een lage stookruimte met een plat dak op NAP +35,3.
- **Toren**: 5,0 bij 5,0 m voor de westgevel. De romp staat 1 m in het schip (AHN) en loopt tot NAP +53,1.
  - De spits is vierzijdig en ingesnoerd: de voet steekt 0,3 m buiten de muren uit, met een kraag onder 45 graden, en loopt eerst 1,6 m onder 63 graden in tot 0,5 m binnen de muur.
  - Daarboven staat de naald tot de top op NAP +63,2 (AHN 63,0).
- **Aanbouw ten noorden van het koor**: lessenaarsdak van 5,8 m tegen het koor naar 4,6 m aan de straat (AHN).
- **Verbindingsdeel** ten zuiden van koor en sluiting: plat dak op NAP +36,1.
- **Zaal aan de zuidoostkant**: 12,1 bij 7,7 m (BAG) onder een zadeldak met de nok op NAP +41,3, hellingen 43 graden en puntgevels. Oostelijk daarvan ligt een plat aanbouwtje op NAP +36,4.
- **Vensters, deuren en galmgaten**: blinde nissen van 0,35 m diep met een spitse bovenkant van 50 graden.
  - Westgevel: twee spitsboogvensters naast de toren.
  - Toren: de ingang met boogveld, twee vensters boven elkaar en een galmgat aan de westzijde; twee smalle vensters en een galmgat aan de noord- en zuidzijde; een galmgat aan de oostzijde, boven de nok.
  - Langsgevels: zes spitsboogvensters tussen de steunberen.
  - Koor: vensters in de rechte travee, in de schuine vlakken en in de oostgevel naast de schoorsteen.

## Vervangen panden

- `0294100000379208`: kerk, toren, koor, aanbouwen, verbindingsdeel en zaal.

Het pand ten noordoosten van het koor (`0294100000389499`) staat los van de kerk en raakt het model niet.

## Geschat en weggelaten

**Geschat:**

- De maten en plaatsen van de vensters, de deuren en de galmgaten, de hoogte en plaats van de steunberen en de knik in de spits: uit foto's op Reliwiki en Wikimedia Commons.
- De oostgrens van de toren in het schip: uit de schouder in het AHN.
- De vorm en hoogte van de dakkapel: uit één foto van de oostkant en de verhoging in het AHN.
- De zuidelijke helft van de sluiting: gespiegeld, omdat het verbindingsdeel daar in de BAG-contour opgaat.

**Weggelaten:**

- het kruis en de haan op de spits en het kruis op het koor: dunner dan 0,9 m;
- de dakruiter die Reliwiki noemt: niet in het AHN en op de foto's alleen als kruis te zien;
- het luifeltje boven de ingang en de toegangspijlers van het kerkhof: dunner dan 0,9 m of geen deel van het pand;
- de klossenlijsten langs de gevels en goten, de plint en de wijzerplaten: minder dan 0,3 m reliëf;
- de dakramen op het verbindingsdeel en de zaal: kleiner dan 0,9 m.

## Controle

- Het model is één gesloten solid (genus 0).
- De printcontrole op 1:1000 met overhangopvulling van 45 graden voegt geen meetbaar volume toe (verhouding 1,0000), ook niet in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (14 tegen 15 PDOK-gebouwen).
- De voet ligt binnen de muren mediaan 0,70 m onder het PDOK-maaiveld (min 0,35, max 0,98).

## Bronnen

- Reliwiki: <https://reliwiki.nl/index.php/Meddo,_Geldereschweg_25_-_Johannes_de_Doperkerk_(1864_-_2022)>
- Wikipedia: <https://nl.wikipedia.org/wiki/Johannes_de_Doperkerk_(Meddo)>
- Wikimedia Commons (foto, alleen als referentie): <https://commons.wikimedia.org/wiki/File:Kerk_Meddo.jpg>
- OpenStreetMap: <https://www.openstreetmap.org/way/275121389>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0294100000379208>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
