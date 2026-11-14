# Barnabaskerk (Apeldoorn)

De Barnabaskerk staat aan de Canadalaan 25 in Apeldoorn (Gelderland). Het is een kruiskerk zonder toren van de Christelijke Gereformeerde Kerk, gebouwd in 1919-1920 naar ontwerp van de Apeldoornse architect J.A. Heuvelink (Reliwiki, Wikipedia). De kerk heeft een topgevel aan de straat met een middenrisaliet dat boven de dakrand eindigt in een trapvormige bekroning, twee lage portalen in de oksels van de voorgevel en een lagere achterbouw. De naam Barnabaskerk stamt uit de jaren zestig. Het geheel is één BAG-pand, 0200100000085524 (bouwjaar 1920). Reliwiki noemt de kerk een gemeentelijk monument.

## Bestanden

- `barnabaskerk-apeldoorn.glb`: één node `building:kerk`, meters, Y omhoog.
- `barnabaskerk-apeldoorn.json`: catalogusitem.
- `barnabaskerk-apeldoorn-1-1000.stl` en `barnabaskerk-apeldoorn-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 194127,9, 470512,3, op de kruising van de nokken van schip en dwarsschip. z = 0 is NAP +16,05, het maaiveld rondom de kerk (AHN-DTM 16,02 tot 16,30, 3D BAG 15,94).

De X-as loopt langs de nok van het schip naar de voorgevel, 150,3 graden (zuidzuidoost). Dat volgt uit de nokken en gevels in de BAG en de 3D BAG, die in dit stelsel recht op elkaar staan. +Y wijst naar het oostnoordoosten.

## Onderdelen

- **Kruisdak**: schip en dwarsschip hebben dezelfde nok op NAP +30,15 (3D BAG 30,09 tot 30,17, AHN-DSM 30,05 tot 30,07) en dakvlakken van 49,5 graden.
- **Schip** (BAG u = -9,65 tot 14,85, v = -5,73 tot 5,73):
  - zadeldak met goten op NAP +23,46;
  - topgevel aan de voorkant;
  - achter een wolfseind: het schild loopt van de nok tot NAP +27,3, daaronder een rechte gevel boven de achterbouw.
- **Voorgevel**:
  - middenrisaliet van 2,93 m breed, 0,35 m voor de gevel;
  - trapvormige bekroning boven de dakrand: schouders tot NAP +28,85, treden tot +29,5 en +30,1 en een pijler tot +30,75 met een piramidekapje tot NAP +31,1;
  - ingangsportaal met een puntige kap van 45 graden en de deur met waaiervenster als nis;
  - een hoog tweelichtvenster in het risaliet en een rond venster in de bekroning;
  - per kant een hoog tweelichtvenster met daaronder een paar lage vensters;
  - hoeklisenen tot vlak onder de goot.
- **Zijgevels van het voorste travee**: een hoog smal venster en een laag venster.
- **Dwarsschip** (BAG u = -5,42 tot 5,92, v = -10,54 tot 10,6):
  - zadeldak met de nok op u = 0;
  - wolfseinden: de nok loopt tot v = ±7,92, het schild tot NAP +27,4, daaronder een rechte topgevel;
  - een witte dakkapel op het voorste dakvlak van elke arm, met plat dak op NAP +25,65 (AHN-DSM-bult tot 25,74);
  - een hoog venster in elke kopgevel en een venster in elke achtergevel.
- **Portalen** in de oksels van voorgevel en dwarsschip (BAG u = 5,9 tot 8,8, v = 5,73 tot 9,68, met een afgeschuinde hoek):
  - schilddak van 45 graden vanaf de goot op NAP +21,45, plat afgekapt op NAP +22,85 tegen het dwarsschip;
  - deur met bovenlicht en een paar kleine vensters erboven.
- **Achterbouw** (BAG u = -9,0 tot -21,6, v = -7,35 tot 7,45, achtergevel schuin):
  - muren tot NAP +20,85;
  - mansardekap van 63 graden rondom (3D BAG 62 tot 63,5 graden) tot een plat dak op NAP +23,85 (AHN-DSM 23,84 over het hele vlak);
  - drie vensters per zijgevel.
- **Lage platte aanbouwen** in de achterste oksels: noordoost NAP +18,95 en +20,1, zuidwest NAP +20,1.

## Maaiveld

Twaalf `groundSamplePoints` liggen 0,75 tot 0,9 m buiten de gevels. Het maaiveld is hier vlak. Met `groundOffsetMetres` -0,3 staat de voet 0,37 tot 0,90 m in het PDOK-terrein, mediaan 0,59.

## Geschat en weggelaten

**Geschat:**

- de maten van de trapvormige bekroning, geschaald op de foto's van de voorgevel. Het AHN ziet de smalle pijler niet boven de nok uitkomen;
- plaats en maten van deuren en vensters, uit de foto's van de voorkant op Commons en Reliwiki (2000 tot 2024);
- de vensters in de kopgevels en achtergevels van het dwarsschip en in de achterbouw. Er is geen foto van de zij- en achterkant.

**Weggelaten:**

- het bordes voor de ingang: lager dan 0,9 m, en het valt weg in de verlaging van de voet;
- het metselwerk in de gevel (rollagen, siermetselwerk in de bekroning, de geblokte velden onder de dakranden): reliëf onder 0,3 m;
- de witte windveren en goten, de hemelwaterafvoeren en de lantaarns.

## Controle

- Generator: status `NoError`, genus 0, één onderdeel.
- Tijdelijke vitest: de catalogus leest het item, het model staat op één component, en `supportedSolid` op 45 graden voegt minder dan 3 % volume toe.
- Export op 1:1000: het PDOK-pand is verdwenen (45 naar 44 PDOK-gebouwen in de uitsnede).
- Kijkrichtingen -35, 55, 145 en 235 graden naast de PDOK-reconstructie.

## Bronnen

- Reliwiki, Apeldoorn, Canadalaan 25 - Barnabaskerk: bouwjaar, architect, kruisvorm en foto's
- Wikipedia, Barnabaskerk: bouwgeschiedenis
- Wikimedia Commons: Barnabaskerk, Apeldoorn.jpg (2016), Barnabaskerk.jpg (2005), Chr Geref Kerk Apeldoorn.jpg
- OpenStreetMap way 262999962
- BAG-WFS (PDOK), pand 0200100000085524
- 3D BAG (LoD2.2) voor dakvlakken, nokken en goten
- AHN-WCS `dsm_05m` en `dtm_05m` (PDOK)
- PDOK-luchtfoto (Actueel_orthoHR)
