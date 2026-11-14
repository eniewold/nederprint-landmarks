# Westerkerk (Aalten)

De Westerkerk staat aan de Hogestraat 52-54 in Aalten (Gelderland). De kerk is in 1891 gebouwd als Gereformeerde kerk (kerk B), naar ontwerp van A.H. van den Brand uit Arnhem, en is sinds 2000 in gebruik bij de Euregio Christengemeente Aalten-Bocholt. Het is een neoromaanse zaalkerk, een van de laatste 'schuurkerken', met een dakruiter op de top van de voorgevel. Later is voor de ingang een portaal gebouwd. De kerk is gemeentelijk monument. In de BAG is het geheel één pand, met bouwjaar 1880.

## Bestanden

- `westerkerk-aalten.glb`: één node `building:kerk`, meters, Y omhoog.
- `westerkerk-aalten.json`: catalogusitem.
- `westerkerk-aalten-1-1000.stl` en `westerkerk-aalten-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 236796,029, 438273,893, voor de straatgevel op de symmetrieas van de BAG-contour. z = 0 is NAP +28,0, het maaiveld rond de kerk (AHN-DTM 27,9 tot 28,1; het 3D BAG-maaiveld is 27,67).

De X-as loopt van de straatgevel langs de nok naar achteren (noordnoordoost): 63,69 graden in RD, afgeleid uit beide langsmuren in de BAG en de nokken in het AHN en de 3D BAG. +Y wijst naar het westnoordwesten. Het AHN legt de nokken ongeveer 0,4 m westelijker dan het midden van de BAG-gevels. Het model volgt de BAG en de symmetrie op de foto's.

## Onderdelen

- **Zaal** (BAG u = 0,26 tot 22,75): muren op v = ±5,92, lisenen tot ±6,27.
  - zadeldak van 45 graden (AHN-vlakfit 44,7 en 46,5, 3D BAG 44,4 tot 45,1) met de nok op NAP +43,15 (AHN 43,15 tot 43,17, 3D BAG 43,11);
  - goten op NAP +37,2 (3D BAG 37,24 tot 37,30) met een overstek van 0,6 m op een kraag van 45 graden;
  - achter eindigt de nok op u = 18,3 in een schild van 51,7 graden (3D BAG);
  - op beide langsgevels zes rondboogvensters, met lisenen van 0,8 m breed en 0,35 m diep ertussen tot onder de goot.
- **Voorgevel**:
  - de topgevel staat 0,25 m boven de dakvlakken (witte afdekking);
  - hoeklisenen van 1,15 m (BAG) tot NAP +38,8, met een pinakel tot NAP +39,5;
  - twee hoge rondboogvensters naast het portaal en één in de top.
- **Dakruiter** op de top van de voorgevel:
  - vierkante schacht van 1,8 m op een console die 0,4 m voor de gevel uitsteekt (45 graden);
  - schachttop op NAP +45,7 (AHN-DSM 45,58), met een galmgat op elke zijde;
  - kraag en vierzijdige spits tot NAP +48,3.
- **Portaal** (BAG u = -3,75 tot 0,25, v = ±2,8):
  - zadeldak van 46 graden (AHN 45,3 en 46,3) met de nok op NAP +36,6, topgevel met afdekking en een pinakel van 0,9 m op de top;
  - deur in een rondboognis met een venster erboven, twee smalle vensters ernaast en een zijdeur aan de oostkant;
  - bordes met twee treden tot 0,7 m.
- **Achterbouw** (BAG u = 22,75 tot 29,57): muren op v = ±4,5.
  - zadeldak van 43 graden met de nok op NAP +41,32 (AHN 41,3, 3D BAG 41,43);
  - schild van 47 graden naar achteren vanaf u = 25,9 (AHN);
  - het dak sluit met een kilgoot aan op het schild van de zaal.
- **Aanbouwen** (BAG en 3D BAG), alle met een plat dak:
  - west op NAP +30,76;
  - oost op NAP +35,47, met een schoorsteen tot NAP +40,3 (AHN);
  - achter op NAP +31,67.

## Geschat en weggelaten

**Geschat:**

- de hoogte van de dakruiter en de spits, de console en de pinakels: verhoudingen op de frontale RCE-foto en Commons-foto's, de schacht op het AHN;
- de westgevel: niet gefotografeerd, gespiegeld van de oostgevel (zes vensters en lisenen; de BAG-contour is daar even breed);
- de plaats en maten van vensters, deuren en de treden, uit dezelfde foto's;
- de achterbouw en de aanbouwen zonder gevelopeningen: daar zijn geen foto's van.

**Weggelaten:**

- de windvaan op de spits: dunner dan 0,9 m;
- de rondboogfriezen langs de topgevels, de witte omlijstingen van de vensters en de vleugelvormige ankers: minder dan 0,3 m reliëf;
- de leuning van het bordes en het hek langs de straat: te dun.

Rondbogen staan als spitse nissen in het model, want een ronde of vlakke nis zou een overhang geven.

## Controle

Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met 45 graden overhang geeft minder dan 3 % volumetoename, ook per doorsnede.

In een export op 1:1000 met en zonder landmarkmodellen verdwijnt het PDOK-pand: 46 tegen 47 gebouwen. Er raakt geen buurpand het model: het dichtstbijzijnde pand ligt 8 m verder.

Het PDOK-maaiveld is hier vlak en de export verhoogt het nauwelijks. Daarom staat `groundOffsetMetres` op -0,5. Het PDOK-maaiveld binnen de muren ligt dan 0,50 tot 0,67 m boven de voet, met een mediaan van 0,59 (met -0,3 was dat 0,39). De maaiveldpunten liggen 0,8 m buiten de muren: langs beide langsgevels, naast het portaal en achter de aanbouwen.

## Bronnen

- [Reliwiki: Aalten, Hogestraat 52 - Westerkerk](https://www.reliwiki.nl/index.php/Aalten,_Hogestraat_52_-_Westerkerk)
- [Archimon: Aalten](https://archimon.nl/gelderland/aalten.html)
- [Wikimedia Commons: Westerkerk (Aalten)](https://commons.wikimedia.org/wiki/Category:Westerkerk_(Aalten)), met twee RCE-foto's van de voorgevel
- [OpenStreetMap way 44124842](https://www.openstreetmap.org/way/44124842)
- BAG-pand 0197100000023182 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0197100000023182)
- AHN dsm_05m en dtm_05m en de luchtfoto via PDOK
