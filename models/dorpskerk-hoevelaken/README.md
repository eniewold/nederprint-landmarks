# Dorpskerk (Hoevelaken)

De hervormde Dorpskerk, ook Martinuskerk, staat aan de Westerdorpsstraat 67 in Hoevelaken (gemeente Nijkerk). De kerk werd in 1865 gebouwd op de plaats van een middeleeuwse kerk en was tot 1936 T-vormig; in dat jaar kwam de zuidbeuk erbij. De bakstenen westtoren stamt uit de 15e of 16e eeuw, kreeg in de 19e eeuw een neogotische bekleding (1873 boven de ingang) en na de oorlogsschade van 1944 in 1949 een nieuwe spits. De toren is rijksmonument 22198, de kerk gemeentelijk monument. De BAG noemt 1890 als bouwjaar.

Schip en dwarsschip hebben hetzelfde steile zadeldak en kruisen elkaar met kilgoten. De zuidbeuk heeft een eigen zadeldak evenwijdig aan het schip.

## Bestanden

- `dorpskerk-hoevelaken.glb`: één node `building:kerk`, meters, Y omhoog.
- `dorpskerk-hoevelaken.json`: catalogusitem.
- `dorpskerk-hoevelaken-1-1000.stl` en `dorpskerk-hoevelaken-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 159200,0, 465122,0, in het schip 3 m ten zuiden van de nok, op NAP +4,05. Volgens het AHN ligt het maaiveld rondom op NAP +3,9 tot +4,2. De twaalf `groundSamplePoints` liggen 0,6 tot 0,9 m buiten de gevels: langs de noordgevel en het noordportaal, voor de noordgevel van het dwarsschip, langs de zuidbeuk en de platte aanbouw, en voor de toren en het westportaal. De voet loopt door tot NAP +3,65. `groundOffsetMetres` is -0,4.

De X-as loopt langs de nok naar het oosten: 2,63 graden linksom van RD-oost. Alle BAG-gevels staan op die hoek en de AHN-nok van het schip ligt over 23 m op dezelfde v. +Y wijst naar het noorden.

## Onderdelen

- **Schip**: van de toren tot de oostgevel, 24,9 m lang (BAG). De nok ligt op NAP +14,85 en het dak heeft aan beide kanten een helling van 1,58, ofwel 58 graden (AHN, 0,5 m-raster). De noordgoot ligt op NAP +8,77. Aan de zuidkant loopt het dak tot de kilgoot met de zuidbeuk op NAP +8,97.
- **Dwarsschip**: 7,68 m breed (BAG), met dezelfde nok en helling als het schip. De kruising heeft vier kilgoten.
  - De noordarm eindigt in een topgevel met een groot rondboogvenster (1,7 m breed).
  - De zuidarm eindigt 5,7 m ten zuiden van het schip in een topgevel boven de platte aanbouw (AHN). Daarin zit een kleiner rondboogvenster.
- **Zuidbeuk (1936)**: 12,45 bij 6,5 m (BAG). De nok ligt op NAP +14,3 en de helling is 1,6 (AHN). De goten liggen op NAP +9,18. In het westen staat een topgevel met een lancetvenster, in het oosten ligt een schild met dezelfde helling (AHN). In de zuidgevel zitten twee grote rondboogvensters tussen drie lisenen met een schuine kop.
- **Gevelranden**: de topgevels van het dwarsschip, de oostgevel van het schip en de westgevel van de zuidbeuk steken 0,25 m boven het dak uit.
- **Noordportaal**: 2,9 bij 2,9 m (BAG). Het zadeldak staat haaks op het schip, met goten op NAP +7,0 en de nok op NAP +8,2 (AHN 8,1). In de noordgevel zit een rondboogdeur. Aan weerszijden van het portaal zit een spitsboogvenster in het schip.
- **Westportaal**: tegen de zuidbeuk (BAG). Het zadeldak loopt in de lengte, met de nok op NAP +8,4. In de westgevel zit een rondboogdeur.
- **Platte aanbouw ten zuiden van het dwarsschip**: plat dak op NAP +7,1 (AHN, BAG-contour), met drie vensters in de zuidgevel. Een lage verbinding (NAP +6,6) loopt naar de aanbouw in het oosten.
- **Aanbouw ten oosten van het dwarsschip**: tegen de pastorie. Een laag zadeldak, goten op NAP +9,0 en de nok op NAP +9,9 (AHN). In de noordgevel zitten twee deuren en een spitsboogvenster.
- **Toren**: 5,0 bij 4,97 m. De west-, noord- en zuidgevel komen uit de BAG, de oostgevel uit het AHN.
  - De romp loopt tot NAP +17,6. Daarboven zit het rondboogfries als kraag van 45 graden, en de borstwering loopt tot NAP +18,6.
  - Op elke zijde staat een uurwerkgeveltje van 1,5 m breed (tot NAP +20,2) dat tegen de spits aan staat.
  - De achtzijdige leien naaldspits is 3,0 m breed en reikt tot NAP +28,4.
  - Op elke zijde zitten gekoppelde spitsboogvormige galmgaten. Op de noord- en zuidzijde zit lager een lancetvenster, en in de westgevel de toreningang.

## Vervangen panden

- `0267100000006330`: kerk, toren en aanbouwen.

De pastorie in het oosten (`0267100000004439`, 1750) is een ander pand en blijft staan. In de 3D BAG ligt die met een dakmaximum van NAP +15,4 in lijn met het AHN.

## Geschat en weggelaten

**Geschat:**

- De top van de spits (NAP +28,4) en de breedte van haar voet. Het AHN meet 27,9 in de hoogste cel; de rest komt uit twee foto's.
- De hoogtes van het rondboogfries, de borstwering en de uurwerkgeveltjes, uit foto's geschaald op het AHN.
- Alle vensters, deuren en lisenen, uit foto's.
- De toreningang in de westgevel; die zijde staat op geen enkele foto.
- Het venster in de zuidgevel van het dwarsschip.

**Weggelaten:**

- de leuning op de borstwering, de haan, de bol en de windwijzer, het dakvenstertje in de spits, de wijzerplaten, de goten en de regenpijpen: dunner dan 0,9 m.
- het dakraam op de platte aanbouw en de inham van 0,3 m in de BAG-contour van die aanbouw: te klein voor 1:1000.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- In een 1:1000-export met en zonder landmarks verdwijnt het PDOK-pand (27 naar 26 gebouwen).
- Het PDOK-maaiveld binnen de muren ligt ten opzichte van de voet mediaan 0,66 m hoger (min 0,50, max 0,74). De voet zit dus overal in het terrein.

## Bronnen

- Reliwiki: <https://reliwiki.nl/index.php/Hoevelaken,_Westerdorpsstraat_67_-_Dorpskerk>
- Rijksmonumentenregister: <https://monumentenregister.cultureelerfgoed.nl/monumenten/22198>
- OpenStreetMap: <https://www.openstreetmap.org/way/266108072>
- Foto's op Wikimedia Commons: <https://commons.wikimedia.org/wiki/File:Hoevelaken_-_NH_Kerk_RM22198.JPG>, <https://commons.wikimedia.org/wiki/File:Toren_Hoevelaken_2023.jpg> en de RCE-foto's 20348491 en 20348493
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0267100000006330>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- Luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
