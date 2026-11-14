# Gerardus Majellakerk (Spijk)

De rooms-katholieke Gerardus Majellakerk staat aan de Kerkstraat 32 in Spijk (gemeente Zevenaar). Het is een neoromaanse kerk van H. Kroes, in 1914 in gebruik genomen, met twee westtorens. De kerk is een gemeentelijk monument en is op 19 maart 2023 aan de eredienst onttrokken.

In de BAG is de kerk met de lage vleugel naast de westgevel één pand, met bouwjaar 1913. De pastorie is daar sinds kort een eigen pand. De PDOK-reconstructie gebruikt nog de oude voetafdruk en heeft de pastorie bij het kerkpand; daarom staat ze ook in het model.

## Bestanden

- `gerardus-majellakerk-spijk.glb`: één node `building:kerk`, in meters, Y omhoog.
- `gerardus-majellakerk-spijk.json`: het catalogusitem.
- `gerardus-majellakerk-spijk-1-1000.stl` en `gerardus-majellakerk-spijk-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 207629,2, 429320,2, midden in het schip. Ze ligt op NAP +14,8.

De X-as loopt langs de nok naar de apsis, op -38,0 graden in RD. De dakvlakken in de 3D BAG en de BAG-gevels lopen daar evenwijdig aan. +Y wijst naar het noordoosten; de torens staan aan de -X-kant.

Het maaiveld ligt volgens het AHN (dtm_05m) rondom de kerk op NAP +14,7 tot +14,9. De catalogus heeft twaalf `groundSamplePoints` op 0,6 tot 0,9 m buiten de gevels, rondom en op de binnenplaats. `groundOffsetMetres` is -0,3.

## Onderdelen

- **Schip**:
  - 10 m breed, van de westgevel tot de apsis.
  - Zadeldak met helling 0,79 (38 graden), nok op NAP +27,47, goten op NAP +23,5. Dit komt uit de 3D BAG en klopt met het AHN (27,2 tot 27,5 over 28 m).
  - Op elk dakvlak boven de dwarsarm een dakkapel met zadeldakje.
  - Rondboogvensters in de lichtbeuk boven de kleine traveeën, aan de noordkant ook boven de noordkapel.
- **Zijbeuken**: dwarse zadeldaken met topgevels, per zijde twee kleine traveeën en een brede dwarsarm.
  - Kleine traveeën: nokken op NAP +21,3.
  - Dwarsarm: nok op NAP +23,3.
  - Alle met helling 0,75 en goten op NAP +19,3 (3D BAG).
  - Vijf rondboogvensters in elke dwarsarmgevel (de middelste het hoogst) en drie in elke vrije kleine travee.
- **Apsis**: een recht stuk en een halve cirkel met een straal van 3,72 m (BAG). Muur tot NAP +22,0. Kegeldak met helling 0,94 tot NAP +25,5 (AHN 25,3 tot 25,5). De oostgevel van het schip steekt erboven uit. Zeven rondboogvensters.
- **Noordkapel** in de hoek tussen de dwarsarm en de apsis: tentdak van NAP +19,0 tot +20,7 (3D BAG), met vensters in de noord- en oostgevel.
- **Sacristie** aan de zuidkant: L-vormig schilddak.
  - Het ene deel heeft de nok dwars op het schip, op NAP +22,05.
  - Het andere deel heeft de nok in de lengte en een schild naar het oosten.
  - Goten op NAP +19,0. Vensters en een deur als nis.
- **Vleugel naast de westgevel**:
  - Nok in de breedte op NAP +21,5. Steil voorschild (helling 1,3) naar een goot op NAP +18,9 aan de straat; flauw achterdakvlak naar NAP +17,7 aan de binnenplaats (3D BAG, AHN).
  - Vier rondboogvensters en een deur in de voorgevel.
- **Westgevel**: topgevel tot de nok met een rondboogportaal in een iets uitspringende omlijsting, drie vensters erboven (de middelste het hoogst) en een klein venster in de top.
- **Torens**: twee vierkante torens op de hoeken van het schip.
  - Zuidtoren 3,86 bij 3,65 m, noordtoren 3,92 bij 3,41 m (BAG).
  - Kraag met fries onder het dak van NAP +29,3 tot +29,9. Tentdak tot NAP +32,6; het AHN geeft 32,7 en 32,5 zonder kruis.
  - Klokkenverdieping met twee rondbogen per zijde (NAP +26,7 tot +28,7), daaronder smalle vensters en onderin een rondboogvenster in de westgevel.
  - Wijzerplaten op de west- en zuidgevel van de zuidtoren.
- **Pastorie**: afgeknot schilddak.
  - Goten op NAP +22,2. Het dak is plat op NAP +25,6, het oostelijke deel plat op NAP +24,6 (3D BAG, AHN).
  - Aan de oostkant lage platte aanbouwen op NAP +18,8 en +17,7.
  - Drie schoorstenen op pieken in het AHN. Vensters van twee bouwlagen in de straat-, noord- en zuidgevel.

## Vervangen panden

- `0196100000338790`: kerk, torens, kapel, sacristie, vleugel en (in de PDOK-reconstructie) de pastorie.

Het nieuwe pastoriepand `0299100000472819` staat niet in de PDOK-gebouwtegels. De vergunde nieuwbouw ten zuiden (`0299100000472934` tot en met `…472965`) staat nog niet in de tegels en raakt het model niet.

## Geschat en weggelaten

**Geschat:**

- de geledingen en openingen van de torens en de westgevel: hoogtes en breedtes uit frontale foto's (2009, Reliwiki), geschaald op de BAG-breedte van de gevel.
- de dakkapellen op het schip: plaats uit de luchtfoto, maat en hoogte uit de foto's.
- het aantal en de maat van de vensters in de zijbeuken, de apsis, de sacristie, de vleugel en de pastorie. De zuidelijke dwarsarm heeft hetzelfde vensterschema gekregen als de noordelijke, die op foto's staat.
- de schoorstenen van de pastorie: plaats en hoogte uit pieken in het AHN, 0,9 m in het vierkant.

**Weggelaten:**

- de kruisen op de torens en de topgevel, de rondboogfriezen, de zuiltjes in de galmgaten, de ruitvormige siermetselwerken en de dakgoten: kleiner dan 0,9 m of minder dan 0,3 m reliëf.
- de galmgaten zijn niet open, maar blinde nissen van 0,5 m.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden voegt geen volume toe (verhouding 1,0000), ook niet in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (23 naar 22 gebouwen).
- De voet van de kerk ligt mediaan 0,49 m onder het PDOK-maaiveld (min 0,29, max 0,65).

## Bronnen

- OpenStreetMap: <https://www.openstreetmap.org/way/1567145705>
- Reliwiki: <https://reliwiki.nl/index.php/Spijk,_Kerkstraat_32_-_Gerardus_Majella_(1914_-_2023)>
- Wikimedia Commons: <https://commons.wikimedia.org/wiki/Category:Gerardus_Majellakerk,_Spijk>
- Foto's:
  - <https://commons.wikimedia.org/wiki/File:Gerardus_Majella_Spijk.JPG>
  - <https://commons.wikimedia.org/wiki/File:Crkva,_Spijk_-_1.jpg>
  - <https://commons.wikimedia.org/wiki/File:Crkva,_Spijk_-_2.jpg>
  - <https://commons.wikimedia.org/wiki/File:Spijk_(Rijnwaarden).jpg>
  - <https://commons.wikimedia.org/wiki/File:Catholic_church_of_Spijk_along_the_Rhine_river_-_panoramio.jpg>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0196100000338790>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
