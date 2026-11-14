# Immanuëlkerk (Druten)

De Immanuëlkerk staat aan de Kattenburg 59 in Druten. De eerste steen is gelegd op 2 juli 1859 en de kerk is in 1860 in gebruik genomen als Nederlandse Hervormde kerk. Architect is D.A. Verbrugh. Het is een gemeentelijk monument en hoort nu bij de PKN. Reliwiki noemt haar een gemoderniseerde neokerk met dakruiter.

Het is een neogotische zaalkerk met een driezijdige sluiting aan de westkant en een open dakruiter op de nok achter de voorgevel. In de BAG is de kerk één pand.

## Bestanden

- `immanuelkerk-druten.glb`: één node `building:kerk`, meters, Y omhoog.
- `immanuelkerk-druten.json`: catalogusitem.
- `immanuelkerk-druten-1-1000.stl` en `immanuelkerk-druten-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 170047,0, 433807,57: midden tussen de zijmuren, op het maaiveld op NAP +8,5. Volgens het AHN ligt het maaiveld rond de kerk op NAP +8,4 tot 8,6. De catalogus heeft twaalf `groundSamplePoints` op 0,7 tot 0,9 m buiten de gevels en `groundOffsetMetres` -0,5. De onderkant van het model ligt 0,3 m onder de oorsprong.

De X-as loopt langs de nok naar de voorgevel (oostzuidoost): -9,0 graden in RD. De BAG-zijmuren staan op -9,00 en -9,01 graden, de nok in de 3D BAG op -9,4. +Y wijst naar het noordnoordoosten.

## Onderdelen

- **Schip**:
  - 20 bij 11,7 m (BAG), voorgevel op u = 8,68, westmuur op u = -11,34.
  - Zadeldak met helling 0,67 (33,8 graden; AHN 0,66 tot 0,70, 3D BAG 33,3 tot 33,5). De nok ligt op NAP +21,95 (AHN 21,8 tot 21,9, 3D BAG 21,96) en de goten op +18,03.
  - Een gootlijst die onder 50 graden 0,35 m uitkraagt, langs de zijmuren en rond de sluiting. Aan de voorgevel geen overstek.
- **Sluiting** (west): drie zijden, de westmuur 4,86 m breed. Drie schilden komen samen op het nokeinde op u = -7,35. Het westschild loopt onder 44 graden (AHN), de schuine schilden onder 41 graden.
- **Voorgevel** (oostzuidoost):
  - Twee witte hoekpilasters van 0,95 bij 0,95 m (BAG), tot 0,9 m boven de goot, met een vierzijdige kap van 1,2 m.
  - Een witte accoladeomlijsting van 3,2 m breed en 7,3 m hoog, 0,25 m voor de gevel, met de deur en het spitse bovenlicht als nis.
  - Twee spitsboogvensters van 1,3 m en een oculus van 1,3 m in de top.
- **Zijmuren**:
  - Vijf gelijke traveeën van 3,26 m met lisenen van 0,7 m breed en 0,3 m diep. Op de hoeken van de sluiting brede hoeklisenen.
  - Een spitsboogvenster in elk van de vier westelijke traveeën. In de voorste travee aan de zuidkant een klein rechthoekig venster.
  - Een spitsboogvenster in elke schuine zijde van de sluiting. De westmuur is blind.
- **Dakruiter**, midden op u = 7,4:
  - Een gemetselde voet van 1,9 m in het vierkant tot NAP +23,3 met een leien kap.
  - Een achtzijdige lantaarn van 1,5 m tot NAP +24,85 met een uitkragende lijst.
  - Een achtzijdige leien spits met iets uitgezwenkte voet tot NAP +28,7 (AHN 28,3 op een raster van 0,5 m).

## Vervangen panden

- `0225100000000734`: de kerk.

Het pand ten noorden (`0225100000000457`, pastorie en zaal met een smal tussenlid tegen de noordmuur) is een eigen pand en blijft PDOK. Het steekt niet boven het AHN uit.

## Geschat en weggelaten

**Geschat:**

- de vensters, de deuromlijsting, de oculus, de lisenen en de hoekpilasters: positie en maat van de Reliwiki-foto's vanuit het oosten, zuidoosten, zuiden en westen.
- de noordmuur: hier is geen foto van gevonden. Ze is van de zuidmuur gespiegeld, zonder het kleine venster.
- de geledingen van de dakruiter: verhoudingen van de foto's, hoogtes uit het AHN. De top van de spits mist het AHN tussen de rastercellen.

**Weggelaten:**

- de open stijlen van de lantaarn: dunner dan 0,9 m, daarom is de lantaarn dicht.
- de windhaan, het kruis, de kruisbloemen op de pilasters, de klossen onder de gootlijst, de gedenkstenen en de groene plint: dunner dan 0,9 m of minder dan 0,3 m reliëf.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (24 naar 23 gebouwen).
- De voet van de kerk ligt mediaan 0,57 m onder het PDOK-maaiveld (min 0,51, max 0,65).

## Bronnen

- Reliwiki: <https://reliwiki.nl/index.php/Druten,_Kattenburg_59_-_Immanu%C3%ABlkerk>
- OpenStreetMap: <https://www.openstreetmap.org/way/293921473>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0225100000000734>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
