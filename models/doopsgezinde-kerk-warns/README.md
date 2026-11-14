# Doopsgezinde kerk (Warns)

Doopsgezinde kerk aan het Mennistepaed in Warns (gemeente Súdwest-Fryslân). De BAG geeft 1877 als bouwjaar; de kerk heeft geen monumentstatus. Het is een bakstenen zaalkerk van vijf traveeën onder een zadeldak, met opgaande topgevels aan beide kopse kanten. De westgevel aan de straat is later vernieuwd: op foto's uit circa 1927 stond er nog een opengewerkte geveltoren met een koepeltje. Nu staat er een gevel met hoekpijlers en een rondboogdeur, en daarachter op de nok een vierkante bakstenen toren met een breed overstekend dekschild en een koperen naaldspits.

## Bestanden

- `doopsgezinde-kerk-warns.glb`: één node `building:kerk`, meters, Y omhoog.
- `doopsgezinde-kerk-warns.json`: catalogusitem, met `groundSamplePoints` rondom de gevels.
- `doopsgezinde-kerk-warns-1-1000.stl` en `doopsgezinde-kerk-warns-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 156232,557, 543784,288: het midden van de BAG-contour, op maaiveld (AHN-maaiveld NAP +3,65 m, 3,6 tot 3,8 rondom). De X-as loopt oost langs de nok, van de westgevel aan de straat naar de oostgevel. Hij staat op 16,2 graden in RD (nok in de 3D BAG 16,23 graden, langsgevels in de BAG 16,1 graden). +Y wijst naar het noorden. De onderkant ligt 0,3 m onder maaiveld (`groundOffsetMetres` -0,3).

## Onderdelen

- **Schip** op de BAG-contour: 22,9 × 10,1 m.
- **Dak**:
  - zadeldak met helling 0,953 (43,6 graden; 3D BAG 43,1 en 43,4 graden);
  - nok op NAP +16,15 (3D BAG 16,15, AHN-DSM 15,9 tot 16,2);
  - goot op de muur op NAP +11,36 (3D BAG 11,28 tot 11,56);
  - bakgoot van 0,35 m langs beide langsgevels, op een kraag van 45 graden.
- **Topgevels**: de westgevel met een afdekking 0,45 m boven de dakvlakken, de oostgevel 0,35 m, beide 0,5 m dik.
- **Hoekpijlers** op de vier hoeken: 0,9 m breed, 0,2 m buiten beide gevels, tot 0,75 m boven de goot.
- **Lisenen** tussen de vijf traveeën: 0,56 m breed, 0,3 m voor de muur, tot onder de goot.
- **Toren** boven de westgevel, met het midden op u -9,6 (spits in het AHN-DSM):
  - vierkante romp van 3,0 m;
  - dekschild van 3,7 m op een kraag van 45 graden, 0,4 m dik, met de bovenkant op NAP +18,5 (3D BAG 18,4 tot 18,6). De voorkant staat gelijk met de westgevel;
  - vierkante naaldspits met een uitgezwenkte voet van 2,0 m, top op NAP +23,6.
- **Oostgevel**: een sokkel van 0,9 m op de top tot NAP +17,3, waar de windvaan op staat.
- **Schoorstenen**: twee schoorstenen van 0,9 m op het noordelijke dakvlak, tot NAP +16,5 (west) en +16,2 (oost). Ze staan in het AHN-DSM op u -8 en u 11.
- **Vensters en deuren als blinde nissen** met een spitse top van 50 graden in plaats van de rondboog:
  - per travee twee rondboogvensters van 1,0 m in beide langsgevels;
  - in de westgevel de deur van 1,9 m, drie hoge lichten, twee kleinere vensters ernaast, vier lage venstertjes naast de deur en het kruisvenstertje onder de top.

## Geschat en weggelaten

**Geschat:**

- de toren. Romp, dekschild en spitsvoet zijn geschaald uit de foto's van 1990 en 2018. De top van de spits ligt 0,3 m onder het hoogste AHN-punt (NAP 23,9): dat punt is waarschijnlijk de bol met windvaan;
- de hoogtes en breedtes van de vensters en de deur, uit schuine foto's geschaald op de goothoogte;
- de vijf traveeën, uit de foto van 1927 en de zuidgevel op de foto van 2018;
- de noordgevel. Die is op geen foto goed te zien en is gelijk aan de zuidgevel aangenomen;
- de sokkel op de oostgevel en de hoekpijlers, uit de detailfoto van 1990.

**Weggelaten:**

- de windvaan, de bol en het kruis op de spits, en de windvaan op de oostgevel (te dun);
- het muizentandfries, de geprofileerde bogen en de kleurbanden van gele steen (geen volume);
- de dakgoten en de regenpijpen (kleiner dan 0,9 m);
- de kleine pannen of ruitjes langs de noordgoot op de luchtfoto (kleiner dan 0,9 m);
- eventuele vensters in de oostgevel (niet op foto's te zien);
- het hekwerk voor de kerk (leuningwerk).

## Controle

Het model is één gesloten solid (genus 0, 2445 m³ inclusief de 0,3 m onder maaiveld; 3D BAG LoD2.2: 2413 m³). De printcontrole op 1:1000 met 45 graden overhang blijft onder 3 % volumetoename.

In een export op 1:1000 met en zonder landmarkmodellen verdwijnt het PDOK-pand (30 tegen 31 gebouwen). De voet staat op het maaiveld: het PDOK-maaiveld binnen de muren ligt 0,34 tot 0,71 m boven de voet, mediaan 0,43.

## Bronnen

- Wikimedia Commons: straatzicht 2018 (IMG 2302), Religieus Erfgoed 08-11-1990 (signaturen 74143 tot 74146) en de foto van circa 1927 (archiefnr 45)
- [OpenStreetMap way 287503775](https://www.openstreetmap.org/way/287503775)
- BAG-pand 0104100000132420 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0104100000132420)
- AHN dsm_05m en dtm_05m via PDOK, PDOK-luchtfoto
