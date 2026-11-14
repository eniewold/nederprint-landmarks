# Hervormde kerk (Terwispel)

De hervormde kerk van de Protestantse Gemeente Terwispel staat aan De Streek 25 in Terwispel (gemeente Opsterland), midden op het kerkhof. Een gevelsteen boven de westingang meldt dat in 1864 de oude kerk op deze plek is afgebroken en dit gebouw is gesticht. De BAG noemt 1910 als bouwjaar.

Het is een neoclassicistische zaalkerk van bruine baksteen met vier traveeën, lisenen, een kroonlijst en een driezijdige oostsluiting. In de westgevel staat een vrijwel ingebouwde toren in drie geledingen met een ingesnoerde achtkante leien spits.

## Bestanden

- `protestantse-gemeente-terwispel.glb`: één node `building:kerk`, meters, Y omhoog.
- `protestantse-gemeente-terwispel.json`: catalogusitem.
- `protestantse-gemeente-terwispel-1-1000.stl` en `protestantse-gemeente-terwispel-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 198680,0, 559292,76: midden tussen de langsgevels, op het maaiveld op NAP +1,55. Volgens het AHN ligt het maaiveld rond de kerk op NAP +1,43 tot 1,66.

De X-as loopt langs de as naar het oosten, naar de sluiting: -1,5 graden in RD. De langsgevels van het BAG-pand lopen op -1,64 en -1,31 graden, de nok in de 3D BAG op -1,58. +Y wijst naar het noorden.

## Onderdelen

- **Schip** (BAG): 10,2 m breed, van de westgevel tot de driezijdige oostsluiting, samen 24 m lang.
- **Zadeldak** als planvergelijkingen uit de 3D BAG (LoD2.2) en het AHN:
  - nok op NAP +15,05 (3D BAG 14,92 tot 15,06, AHN 14,8 tot 15,0);
  - helling 45 graden, dus de goot op de muur op NAP +9,95 (3D BAG 9,98 tot 10,10);
  - drie schilden over de sluiting die van de goot tot het einde van de nok lopen. Het oostschild is 53 graden steil, net als in het AHN.
- **Kroonlijst** langs de langsgevels en de sluiting: 0,3 m uitkragend met een onderkant van 45 graden. Het dakvlak loopt eroverheen door.
- **Lisenen**: vier traveeën van 5,15 m, op de hoeken van de westgevel en bij de sluiting. In het model zijn ze 0,8 m breed en 0,25 m diep.
- **Westgevel** met een afdekking die 0,3 m boven het dak uitsteekt.
- **Toren**:
  - 4,7 m in het vierkant, 0,27 m voor de westgevel;
  - kroonlijst met een onderkant van 45 graden en een band tot NAP +19,45 (AHN 19,4 tot 19,5);
  - ingesnoerde spitsvoet naar een achtkant van 2,7 m op NAP +21,0 (3D BAG);
  - achtzijdige naald tot NAP +32,0 (AHN 31,2 op 0,5 m).
- **Vensters en deuren als blinde nissen** met een spitse top van 45 graden:
  - drie rondboogvensters per langsgevel en de zuidingang in de westelijke travee;
  - een groot venster in beide schuine zijden van de sluiting; de oostmuur is blind;
  - een venster aan weerszijden van de toren in de westgevel;
  - in de toren de hoofdingang, het rondboogvenster van de middelste geleding, wijzerplaten (achtkante nissen) in de west- en zuidgevel en twee gekoppelde galmgaten per zijde.

## Geschat en weggelaten

**Geschat:**

- de hoogtes en breedtes van de vensters, deuren, wijzerplaten en galmgaten, uit de verhoudingen op foto's van het zuiden, zuidwesten en westen;
- de top van de spits: het AHN meet 31,2 m op 0,5 m. De naald loopt in het model door tot NAP +32,0;
- de vensters in de noordgevel. Er is geen foto; de beschrijving noemt drie rondboogvensters, die in het model op dezelfde plek staan als aan de zuidkant;
- de lisenen zijn 0,25 m diep in plaats van een paar centimeter, zodat ze op de kaart te zien zijn;
- `groundOffsetMetres` staat op -0,45 in plaats van -0,3. Daardoor komt de voet in de export op de gebruikelijke diepte.

**Weggelaten:**

- het kruis met bol en windvaan op de spits, de smeedijzeren windvaan met hond op de sluiting, de muurankers, de gevelsteen en de lijsten en friezen: kleiner dan 0,9 m of minder dan 0,3 m reliëf;
- de verdiepte velden in de schuine zijden van de sluiting;
- de rondbogen staan als spitse nissen in het model, omdat een ronde nis een overhang zou geven.

## Controle

Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met 45 graden overhang geeft minder dan 3 % volumetoename, ook per doorsnede.

In een export op 1:1000 met en zonder landmarkmodellen verdwijnt het PDOK-pand: 11 tegen 12 gebouwen. Het PDOK-maaiveld binnen de muren ligt 0,50 tot 0,71 m boven de voet, mediaan 0,55. De maaiveldpunten liggen langs beide langsgevels, voor de westgevel en de toren, voor de oostmuur en voor de schuine zijden van de sluiting.

## Bronnen

- [Opsterland: hervormde kerk Terwispel](https://en.opsterland.nl/24-hervormde-kerk)
- [Friesland Wonderland: Terwispel, De Streek 25](https://www.frieslandwonderland.nl/bezienswaardigheden/terwispel)
- Foto's op Wikimedia Commons ([categorie Kerk, Terwispel](https://commons.wikimedia.org/wiki/Category:Kerk,_Terwispel)):
  - Exterieur Terwispel (RCE 20207834)
  - 2023 Terwispel, herfoarme tsjerke
  - 2023 Tsjerke fan Terwispel
  - Terwispel Hervormde kerk
  - Terwispel, protestanske tsjerke
  - Tsjerke fan Terwispel
- [OpenStreetMap way 289244592](https://www.openstreetmap.org/way/289244592)
- BAG-pand 0086100000354165 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0086100000354165)
- AHN dsm_05m en dtm_05m via PDOK
