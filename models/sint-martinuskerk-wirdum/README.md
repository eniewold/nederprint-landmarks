# Sint-Martinuskerk (Wirdum)

De Sint-Martinuskerk staat op het kerkhof aan de Hôf 14 in Wirdum (gemeente Leeuwarden), midden op de terp. De eenbeukige kerk met het koor en de noordkapel (Oenema- of Kammingakapel) is van de 13e en 14e eeuw. De westelijke tufstenen toren is in 1688 verkocht en gesloopt; de westwand met de driezijdige sluiting is van 1716. De toren aan de zuidkant staat op de plaats van een zuidkapel en is in 1806 vernieuwd met een naaldspits. De kerk is rijksmonument 18256 (register, Reliwiki, Wikipedia).

## Bestanden

- `sint-martinuskerk-wirdum.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-martinuskerk-wirdum.json`: catalogusitem.
- `sint-martinuskerk-wirdum-1-1000.stl` en `sint-martinuskerk-wirdum-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 182905,00, 573771,90, op de noklijn van het schip. z = 0 is NAP +3,9, het laagste maaiveld rond de kerk. Volgens het AHN ligt het maaiveld aan de noord- en oostkant op NAP +3,9 tot 4,0 en aan de west- en zuidkant op 4,3 tot 4,5.

De X-as loopt langs de nok naar het koor (oost): -2,72 graden in RD, uit de snijlijn van beide schipdakvlakken in de 3D BAG. +Y wijst naar het noorden. De langsmuren lopen niet evenwijdig: het schip wordt naar het oosten 0,7 m breder.

## Onderdelen

- **Schip, koor en westsluiting** (BAG): zuidmuur op v = -5,5 tot -5,85, noordmuur op v = 5,75 tot 6,1, koor vijfzijdig gesloten met de oostwand op u = 16,3, westsluiting driezijdig met een westwand van 5,4 m op u = -16,0.
- **Schilddak** als omhullende van de goot en de twee nokeinden, zodat elk dakvlak plat is:
  - nok op NAP +21,38 (3D BAG 21,31 tot 21,43), goot rondom op NAP +12,5 (3D BAG 12,0 tot 12,9);
  - noordvlak 56 en zuidvlak 57,5 graden (3D BAG 55,7 en 58,4);
  - koorvlakken 57 tot 60 graden rond het nokeind op u = 10,7, westvlakken 61 graden rond u = -11,1 (3D BAG 56 tot 57 en 61,7);
  - overstekende goten van 0,3 m op een kraag langs alle gevels.
- **Toren** (BAG u = -3,3 tot 4,4, v = -13,25 tot -5,6; 1,2 graden gedraaid ten opzichte van het schip, hier haaks gezet):
  - drie geledingen die bij de banden op NAP +11,2 en +19,6 0,15 m terugspringen;
  - kroonlijst op een kraag van 45 graden tot NAP +27,7 (AHN 27,6 tot 27,7, 3D BAG 27,65);
  - achtzijdige naaldspits van 4,7 m breed tot NAP +47,8 (AHN-DSM 37,3 op 1,25 m van het hart, top 48,06 met de bol; acht graten op de luchtfoto);
  - zuiddeur, oculus en per gevel twee galmgaten.
- **Restant van de zuidkapel** (3D BAG): dwars zadeldak tussen toren en schip, nok noord-zuid op u = 0,54 en NAP +17,35, vlakken van 50 en 51 graden.
- **Noordkapel** (BAG u = -3,1 tot 4,4, tot v = 13,1): zadeldak met de nok noord-zuid op u = 0,93 en NAP +18,05 (3D BAG 18,07 tot 18,14), vlakken van 54,7 en 55,6 graden. Topgevel met een rand 0,3 m boven het dak, schouderstukken en een topstuk, drie spaarvelden, een deur en een venstertje in de top; een rondboogvenster in de westwand en een spitsboogvenster in de oostwand.
- **Aanbouw** tussen koor en kapel (BAG u = 4,43 tot 10,97): lessenaarsdak van NAP +6,8 tegen de muur tot +5,75 aan de buitengevel (3D BAG), met een deur.
- **Steunberen**: drie om het koor (BAG, 0,9 tot 1,0 m), tot NAP +10,6 met een afzaat van 45 graden.
- **Westportaal** (1716): omlijsting van 2,4 m breed en 0,35 m diep met een fronton tot NAP +8,8, met de deur als nis.
- **Vensters als blinde nissen** met een spitse top: rondboogvensters in de zuidwestwand en twee per langsgevel in het westelijke deel, spitsboogvensters in de zuidmuur van het koor, de schuine koorwanden, de oostwand en de noordmuur boven de aanbouw.

## Geschat en weggelaten

**Geschat:**

- de plaats en maten van vensters, deuren, galmgaten, spaarvelden en de portaalomlijsting, en de hoogte van de torenbanden, uit foto's van het zuidwesten, het noorden en het noordoosten (Commons, 1930 tot 2023);
- de vensters in de zuidmuur en de zuidoostwand van het koor: daar is geen foto van; ze zijn gespiegeld van de noordkant;
- de hoogte van de steunberen en de schouderstukken en het topstuk van de kapelgevel.

**Weggelaten:**

- de balustrade om de omgang van de toren: een leuning;
- de wijzerplaten, de muurankers en de windvaan: minder dan 0,3 m reliëf of dunner dan 0,9 m;
- het buitentrapje bij de noordoosthoek van de kapel: kleiner dan 0,9 m.

Rondbogen en de oculus staan als spitse nissen in het model, want een ronde nis zou een overhang geven.

## Controle

Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met 45 graden overhang geeft minder dan 3 % volumetoename, ook per doorsnede.

In een export op 1:1000 met en zonder landmarkmodellen verdwijnt het PDOK-pand: 28 tegen 29 gebouwen. Het PDOK-maaiveld binnen de muren ligt 0,34 tot 1,09 m boven de voet, mediaan 0,83. Omdat het maaiveld van oost (NAP +3,9) naar west (NAP +4,45) oploopt, staat `groundOffsetMetres` op -0,25. De maaiveldpunten liggen langs beide langsmuren, voor de kapel, de aanbouw, de toren, de westwand en de oostwand.

## Bronnen

- [Wikipedia: Sint-Martinuskerk (Wirdum)](https://nl.wikipedia.org/wiki/Sint-Martinuskerk_(Wirdum)) en [Sint-Martinustsjerke (Wurdum)](https://fy.wikipedia.org/wiki/Sint-Martinustsjerke_(Wurdum))
- [Reliwiki: Wirdum, Hof 14 - Sint Martinuskerk](https://www.reliwiki.nl/index.php/Wirdum,_Hof_14_-_Sint_Martinuskerk)
- Rijksmonumentenregister [18256](https://monumentenregister.cultureelerfgoed.nl/monumenten/18256)
- [Wikimedia Commons: Sint-Martinuskerk, Wirdum](https://commons.wikimedia.org/wiki/Category:Sint-Martinuskerk,_Wirdum)
- [OpenStreetMap way 291955185](https://www.openstreetmap.org/way/291955185)
- BAG-pand 0080100000346308 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0080100000346308)
- AHN dsm_05m en dtm_05m en de luchtfoto via PDOK
