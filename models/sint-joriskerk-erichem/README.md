# Sint-Joriskerk (Erichem)

De Hervormde kerk aan de Binnenstraat 1 in Erichem (gemeente Buren) was oorspronkelijk gewijd aan Sint Joris. Het is een eenbeukige laatgotische kerk. De toren heeft een tufstenen onderbouw uit de tweede helft van de 13e eeuw en een bakstenen bovenbouw uit de 14e eeuw. Hij telt drie geledingen en heeft een ingesnoerde naaldspits. Het schip kwam rond 1500 tot stand; de kap werd in 1611 vernieuwd. Het 15e-eeuwse koor is op één travee na gesloopt en vervangen door een consistorie. Bij de restauratie van 1979–1981 kreeg die consistorie een tweede bouwlaag, en sindsdien bedekt ze de oostgevel van het schip. In de BAG is het geheel één pand, met bouwjaar 1350.

## Bestanden

- `sint-joriskerk-erichem.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-joriskerk-erichem.json`: catalogusitem.
- `sint-joriskerk-erichem-1-1000.stl` en `sint-joriskerk-erichem-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 152440,03, 434655,93, op de as in het schip, op het maaiveld op NAP +6,25. Volgens het AHN ligt het maaiveld op NAP +6,37 langs de zuidgevel, +6,26 langs de noordgevel, +6,16 voor de toren en +6,05 achter de consistorie. De catalogus heeft elf `groundSamplePoints` op 0,6 tot 0,9 m buiten de gevels en `groundOffsetMetres` -0,3. De onderkant van het model ligt 0,3 m onder de oorsprong.

De X-as loopt langs de nok naar het oosten: 17,6 graden in RD, gelijk aan de BAG-langsgevels (17,5 en 17,6 graden) en evenwijdig aan de nok in het AHN. +Y wijst naar het noordnoordwesten.

## Onderdelen

- **Schip**:
  - 20,15 bij 9,66 m (BAG), onder een zadeldak met de nok op het midden en op NAP +19,33. De AHN-vlakken hebben een helling van 1,13 en 1,17 en snijden op NAP +19,33; de 3D BAG geeft 19,19. In het model is de helling 1,15 (49 graden).
  - Onderaan knikt het dak naar een flauwer, opgelicht schort: van NAP +14,95 op 1,0 m binnen de muur tot de gootlijn op NAP +14,2, 0,3 m buiten de muur (AHN). De overstek heeft een afgeschuinde onderkant.
  - De oostelijke topgevel steekt boven de consistorie uit, met een gemetselde pinakel op de top (AHN NAP +19,8).
- **Consistorie**: op de plaats van het koor, 8,5 bij 8,5 m (BAG), twee bouwlagen. Het schilddak heeft goten op NAP +13,65 en een nok op NAP +18,34 (AHN-vlakken: zuid 1,08, noord 1,14, oostschild 1,31; 3D BAG 18,3). De kroonlijst steekt 0,3 m over.
- **Toren**:
  - 4,5 bij 4,83 m. Hij staat 2,0 m voor de westgevel van het schip (BAG) en steekt 2,5 m in het schip (AHN-rand).
  - Drie geledingen, elk 0,12 m ingesprongen met een afzaat van 45 graden: de tufstenen onderbouw tot 4,5 m, de tweede geleding tot 10,0 m en de bovenste tot de goot op NAP +23,1 (AHN 23,2 tot 23,4 met de overstek, 3D BAG 23,17).
  - De ingesnoerde spits: een vierkante voet kraagt 0,25 m over en loopt steil naar een achtkant met apothema 1,15 m op NAP +25,0. Daarboven staat de achtkante naald tot NAP +29,9.
- **Steunberen**: zes per langsgevel, 1,0 m breed. Ze zijn 1,2 m diep tot de afzaat op 2,4 m en daarboven 0,85 m diep, met een schuine kap tot 6,3 m (AHN-bulten tot 6,1 tot 6,4 m). Op de westhoeken van het schip staan diagonale hoekberen.
- **Vensters en deuren** (blinde nissen van 0,35 m):
  - In elke travee van het schip een spitsboog van 1,7 m. Op de oude foto's zijn de twee westelijke traveeën aan de zuidkant blind; in het model zijn ze gelijk aan de andere nissen.
  - Een rondboogdoorgang van 1,2 m in de derde travee aan de noordkant.
  - Twee rondboogvensters in de westgevel van het schip, aan weerszijden van de toren.
  - De toren heeft een rondboogdeur van 1,3 m en een smal venster in de westgevel, en op elke zijde een galmgat van 0,9 m.
  - De consistorie heeft in de oostgevel twee hoge vensters op de verdieping en drie lage op de begane grond, en in de zuidgevel een deur en twee vensters op de verdieping.

## Vervangen panden

- `0214100000002206`: toren, schip en consistorie.

De naaste buurpanden staan meer dan 15 m van de kerk. In de controle-export blijven ze los van het model.

## Geschat en weggelaten

**Geschat:**

- de hoogtes van de torengeledingen en de vorm van de spits: uit foto's (Commons 2021, RCE 20072015), geschaald op de torenrand in het AHN. Het AHN geeft 24,2 tot 24,9 op 1,1 tot 1,5 m uit het hart en 29,75 op 0,3 m. De punten tot NAP +31,9 zijn de bol en het kruis.
- de diepte van de toren in het schip: uit de AHN-rand, want de BAG geeft alleen het vrije deel.
- de vensters, deuren en steunberen: positie en maat uit foto's vanuit het zuiden, het noorden en het zuidoosten. De noordgevel van de consistorie staat op geen enkele bruikbare foto en heeft daarom geen nissen.

**Weggelaten:**

- het kruis en de bol op de spits, de wijzerplaten, de rondboogfries van de toren, de waterlijsten en de schoorsteen: dunner dan 0,9 m of minder dan 0,3 m reliëf.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (10 naar 9 gebouwen).
- De voet van de kerk ligt mediaan 0,65 m onder het PDOK-maaiveld (min 0,32, max 0,81).

## Bronnen

- Stenvert e.a., Monumenten in Nederland: Gelderland: <https://www.dbnl.org/tekst/sten009monu05_01/sten009monu05_01_0078.php>
- Archimon: <https://archimon.nl/gelderland/erichemherv.html>
- Wikipedia: <https://en.wikipedia.org/wiki/Erichem>
- Wikimedia Commons: <https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk_(Erichem)>
- Foto's: <https://commons.wikimedia.org/wiki/File:ERICHEM_ST.JORISKERK_02.jpg>, <https://commons.wikimedia.org/wiki/File:N-H_St.Joris-kerk_Erichem.jpg> en <https://commons.wikimedia.org/wiki/File:Overzicht_vanuit_het_zuiden_-_Erichem_-_20072015_-_RCE.jpg>
- OpenStreetMap: <https://www.openstreetmap.org/way/277258473>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0214100000002206>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
