# Eben-Haëzer (Zaltbommel)

De Eben-Haëzer aan de Korte Steigerstraat 11 in Zaltbommel is gebouwd als Gereformeerde Kerk naar een ontwerp van E.G. Wentink. Reliwiki noemt 1900 als bouwjaar, de BAG 1920. Sinds 2004 is het de kerk van de Hersteld Hervormde gemeente. De kerk is geen monument. Het is een bakstenen zaalkerk met de topgevel aan de straat, met een koepelvormige dakruiter op die gevel. Links van de kerk staat een lager deel met een trapgevel. Kerk, trapgeveldeel en de aanbouwsels erachter vormen samen één BAG-pand.

## Bestanden

- `eben-haezer-zaltbommel.glb`: één node `building:kerk`, meters, Y omhoog.
- `eben-haezer-zaltbommel.json`: catalogusitem.
- `eben-haezer-zaltbommel-1-1000.stl` en `eben-haezer-zaltbommel-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op de nok midden in de zaal, op RD 145458,45, 425095,07 en NAP +6,15. Volgens het AHN (dtm_05m) ligt het maaiveld op NAP +6,12 tot +6,23 langs de straat en op +6,7 tot +6,9 in de tuinen achter de kerk. De voet loopt 0,3 m onder de oorsprong door en `groundOffsetMetres` is -0,3. De negen `groundSamplePoints` liggen 0,5 tot 1 m buiten de gevels:

- drie op de straat, voor de kerk en voor de trapgevel;
- twee achter de achtergevel;
- twee in de tuin achter het platte aanbouwsel;
- twee op het binnenplaatsje aan de noordzijde.

De X-as loopt langs de nok: 26,88 graden in RD (naar het oost-noordoosten), de richting van de nok in de 3D BAG en het AHN. +X wijst naar de straatgevel, -Y naar het trapgeveldeel.

## Onderdelen

- **Zaal**: 17,87 bij 8,81 m (BAG). Achter de westhoek springt de zuidmuur 0,7 m in.
- **Zadeldak**: 45 graden aan beide kanten, met de nok op NAP +17,18.
  - Een vlakfit op het AHN-DSM geeft 45,1 graden (noord) en 45,7 graden (zuid), met de nok op NAP +17,19. De 3D BAG geeft +17,15 tot +17,18.
  - De goten liggen op NAP +12,63 (noord) en +12,78 (zuid).
  - Achter een wolfseind met helling 0,9 (42 graden), vanaf de nok tot NAP +14,9 boven de achtergevel. Het AHN geeft 41,3 graden, de 3D BAG 45,2 graden.
- **Topgevel aan de straat**: steekt 0,35 m boven het dak uit en heeft een getande lijst langs de gevelrand. Die lijst is een band van 0,2 m uitspringend en 1,1 m hoog.
- **Hoeklisenen**: 0,9 m breed en 0,3 m voor de gevel, tot NAP +14,1 (AHN 13,9 tot 14,1), elk met een vierzijdig pinakeltje van 0,6 m.
- **Binnenlisenen**: twee naast het middenvenster, 0,7 m breed en 0,25 m uitspringend, tot onder de getande lijst.
- **Dakruiter**: achtkant, midden boven de topgevel op 1,05 m achter de gevel. Het AHN-DSM komt rond dat punt tot NAP +21,6.
  - leien voet met afgeschuinde bovenrand tot NAP +18,2;
  - lantaarn met een omgeschreven straal van 1,0 m tot NAP +19,9;
  - kroonlijst met een kraag van 45 graden;
  - uivormige achtkante koepel tot NAP +21,55;
  - makelaar tot NAP +22,8.
- **Trapgeveldeel**: 8,35 bij 6,19 m (BAG) onder een zadeldak van 49,1 graden met de nok op NAP +13,43 (3D BAG 13,42).
  - Een vlakfit op het AHN-DSM geeft 48,5 en 49,7 graden, de 3D BAG 49,3 graden.
  - De goten liggen op NAP +9,8 (zuid) en +10,05 (noord).
  - Achter een schild van dezelfde helling (AHN 50,4 graden).
- **Trapgevel**: een topstuk van 1,0 m breed tot NAP +14,3 (AHN 14,0) en drie treden per kant, elk 0,45 m boven het dak op de binnenrand van de trede.
  - Op goothoogte een waterlijst van 0,2 m met een onderkant van 45 graden.
- **Plat aanbouwsel** achter het trapgeveldeel: NAP +8,85. De 3D BAG geeft +8,66 tot +8,92, het AHN 8,5 tot 9,0.
- **Lessenaar** achter de noordhoek: het dak loopt van NAP +11,25 aan de achtergevel af naar +8,9 (3D BAG 11,36 tot 8,88, 30,6 graden).
- **Vensters en deuren**: blinde nissen met een spitse bovenkant van 45 graden; zo zijn de rondbogen benaderd.
  - Voorgevel: de middendeur met bovenlicht (1,5 m breed, tot 3,4 m), het hoge middenvenster met roos (1,2 m, 4,0 tot 7,2 m) en twee zijvensters (1,3 m, 3,6 tot 6,1 m) boven gekoppelde vensters, die als één nis van 1,3 m zijn gemodelleerd (1,6 tot 3,1 m).
  - Trapgevel: twee vensters en een deur op de begane grond en een venster in de gevel.
  - Zuidmuur van de zaal: vier rondboogvensters boven het platte aanbouwsel en het trapgeveldeel.
  - Noordmuur van de zaal: twee rondboogvensters, waar geen buurpand tegen de muur staat.
  - Achtergevel: twee ronde venstertjes hoog in de gevel.

## Vervangen panden

- `0297100000011937`: kerk, trapgeveldeel, plat aanbouwsel en lessenaar.

De aangebouwde buurpanden `0297100000017257` (noord), `0297100000011935` (zuid) en `0297100000011939` (noordwest) blijven staan. Hun 3D BAG-hoogtes komen overeen met het AHN binnen hun contour: 15,1 tegen 15,4, 13,7 tegen 13,8 en 15,7 tegen 16,7.

## Geschat en weggelaten

**Geschat:**

- De maten van de dakruiter: verhoudingen uit foto's van 2009 en 2015. De top van het DSM (21,6) dient als ijkpunt.
- De maten en plaatsen van de vensters en deuren in de voor- en trapgevel: uit foto's.
- De vensters in de zijmuren en de ronde venstertjes in de achtergevel: alleen zichtbaar op binnenfoto's. Aantal en plaats zijn aangenomen.
- De breedte en hoogte van de treden van de trapgevel.

**Weggelaten:**

- de stijlen en bogen van de open lantaarn: dunner dan 0,9 m, daarom is de lantaarn dicht;
- de twee blinde boogjes in de top van de voorgevel: elk smaller dan 0,9 m;
- de witte hoekblokken, de lijst onder de vensters en de muurankers: minder dan 0,3 m reliëf;
- de pinakeltjes op de treden van de trapgevel en de luiken van het gevelvenster: kleiner dan 0,9 m.

## Controle

- Het model is één gesloten solid (genus 0).
- De printcontrole op 1:1000 met overhangopvulling van 45 graden voegt minder dan 3 % volume toe, ook in de doorsneden.
- In een 1:1000-export met en zonder landmarks verdwijnt het PDOK-pand (70 naar 69 PDOK-gebouwen).
- Binnen de muren ligt de voet mediaan 0,52 m onder het PDOK-maaiveld (min 0,37, max 1,05).

## Bronnen

- Reliwiki: <https://reliwiki.nl/index.php/Zaltbommel,_Korte_Steigerstraat_11_-_Eben_Ha%C3%ABzer>
- OpenStreetMap: <https://www.openstreetmap.org/way/273070679>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0297100000011937>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
