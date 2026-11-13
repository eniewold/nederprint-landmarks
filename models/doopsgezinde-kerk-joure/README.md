# Doopsgezinde Kerk (Joure)

Doopsgezinde kerk aan de Midstraat 70 in Joure, uit 1824 (jaartal in de sluitsteen boven de deur; in de BAG staat 1830). Het is rijksmonument 20836. De kerk staat achter een voorplein met hek, ingeklemd tussen woonhuizen. Het is een zaalkerk onder een zadeldak met aan de straat een bakstenen puntgevel tussen hoekpilasters, een middenrisaliet met fronton en op de top een klokkekoepel. De zijmuren zijn gepleisterd; de achterkant is driezijdig gesloten onder schilden.

## Bestanden

- `doopsgezinde-kerk-joure.glb`: één node `building:kerk`, meters, Y omhoog.
- `doopsgezinde-kerk-joure.json`: catalogusitem.
- `doopsgezinde-kerk-joure-1-1000.stl` en `doopsgezinde-kerk-joure-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 182416,33, 553453,24, midden in het schip. De X-as loopt langs de nok, van de achterkant (zuidwest) naar de puntgevel aan de Midstraat (noordoost), 57,2 graden in RD, gemeten aan nok en zijmuren. +Y wijst naar het noordwesten.

Hoogtes zijn gemeten boven het voorplein (AHN-maaiveld NAP +2,05). De tuin achter de kerk ligt een meter lager (NAP +1,0), daarom loopt de voet door tot 1,1 m onder het voorplein. `groundSamplePoints` liggen op het voorplein, en met `groundOffsetMetres` -1,4 komt z = 0 op 0,3 m onder het voorplein en de voet ruim onder de achtertuin.

## Onderdelen

- **Schip** op de BAG-contour (23,4 × 9,0 m), gelijkgetrokken op evenwijdige zijmuren. De goot ligt op NAP +8,1 en de nok op NAP +14,75, uit het AHN-DSM en de 3D BAG. De langsdakvlakken hellen 56 graden; elk dakvlak is een planvergelijking vanaf de eigen muur.
- **Driezijdige achterkant**: een achterwand van 4,7 m en twee schuine zijden. De drie schilden lopen naar één nokpunt (3D BAG) en hellen 60 tot 62 graden.
- **Gootlijst** van 0,25 m rondom, op een kraag van 45 graden; aan de puntgevel geen overstek.
- **Puntgevel**:
  - hoekpilasters van 0,9 m breed, 0,2 m voor de gevel;
  - op de schouders een kapiteelblok (hoofdgestel) van 1,2 m breed en 0,4 m diep, op een kraag van 45 graden;
  - een middenrisaliet van twee pilasters met een hoofdgestel boven de deur en een hoofdgestel met fronton tot 7,75 m boven het voorplein.
- **Klokkekoepel** op de geveltop:
  - een vierkante voet van 1,9 m;
  - een achtkante lantaarn van 1,8 m over de vlakken;
  - een kroonlijst op een kraag van 45 graden;
  - een achtkant koepeldak tot NAP +17,65 (AHN-piek 17,3, 3D BAG 17,6);
  - de makelaar als achtkante naald tot 17,0 m boven het voorplein.
- **Vensters en deuren als blinde nissen** met een top van 45 graden (rondbogen benaderd):
  - in de puntgevel twee hoge rondboogvensters, het rondboogvenster in de risaliet, de deur en de oculus (met spitse bovenkant);
  - twee rondboogvensters in de zuidoostmuur langs het erf;
  - twee rondboogvensters in de noordwestmuur boven de lage aanbouw van de buren;
  - één rondboogvenster in elke schuine zijde van de achterkant;
  - een laag venster in de achterwand.

## Geschat en weggelaten

**Geschat:**

- de maten van pilasters, hoofdgestellen, fronton, vensters en oculus, uit de frontale RCE-foto, geschaald op de gevelbreedte van 9,0 m;
- de maten van de koepel (lantaarn, kroonlijst, koepeldak) uit foto's, met de AHN-piek als top;
- de plaats en het aantal vensters in de zijmuren en de achterkant: alleen de zuidoostzijde en de achterkant zijn op een foto te zien, de noordwestmuur is naar analogie.

**Weggelaten:**

- het hek en de vier hekpijlers voor het voorplein (leuningwerk, pijlers kleiner dan 0,9 m);
- de open bogen en stijlen van de lantaarn (kleiner dan 0,9 m; de lantaarn is dicht);
- de windvaan, de bollen op de makelaar, de regenpijpen en het siermetselwerk rond de bogen.

## Controle

Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met 45 graden overhang blijft onder 3 % volumetoename.

In een export op 1:1000 met en zonder landmarkmodellen verdwijnt het PDOK-pand (61 tegen 62 gebouwen).

Het PDOK-maaiveld binnen de muren ligt 0,34 tot 1,50 m boven de voet, mediaan 1,13. Dat is hoger dan bij een vlak terrein, omdat het terrein van het voorplein naar de achtertuin een meter zakt. De achterwand staat zo nog circa 0,3 m in de tuin.

De buurpanden (0051100001231544, 0051100001228652 en 0051100001231535) staan in de PDOK-reconstructie op hun AHN-hoogte en steken niet in het model.

## Bronnen

- [Reliwiki: Joure, Midstraat 70-72 - Doopsgezinde Kerk](https://reliwiki.nl/index.php/Joure,_Midstraat_70-72_-_Doopsgezinde_Kerk), met foto's van de voorgevel en de achterkant
- [Rijksmonumentenregister 20836](https://monumentenregister.cultureelerfgoed.nl/monumenten/20836)
- Foto's op Wikimedia Commons ([categorie Doopsgezinde kerk, Joure](https://commons.wikimedia.org/wiki/Category:Doopsgezinde_kerk,_Joure)): de RCE-foto van de voorgevel (20121028), detailfoto's van de koepel en de risaliet, een foto uit 1991 en enkele recentere foto's van de voorgevel
- [OpenStreetMap way 287068262](https://www.openstreetmap.org/way/287068262)
- BAG-pand 0051100001237228 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0051100001237228)
- AHN dsm_05m en dtm_05m via PDOK, PDOK-luchtfoto
