# De Brug (Wapenveld)

De Brug is het kerkgebouw van de Nederlandse Gereformeerde Kerk aan de Kanaaldijk 57 in Wapenveld, gemeente Heerde. Het is gebouwd als gereformeerde kerk; de BAG geeft bouwjaar 1912, Reliwiki 1913, en de windvaan op de voorgevel draagt het jaartal 1914. Het is een bakstenen zaalkerk zonder toren en geen monument. De voorgevel naar de Kanaaldijk is een topgevel met hoekpijlers, een verhoogde gevelrand en een gemetselde sokkel met de windvaan op de top. De zijgevels hebben een plint, lisenen en hoge gekoppelde rondboogvensters. Bij de verbouwing van 1999 kwamen er aan de noordkant een paviljoen met schilddak en achter de kerk aanbouwen met een plat dak en een zaal met zadeldak bij. Kerk en aanbouwen vormen samen één BAG-pand.

## Bestanden

- `de-brug-wapenveld.glb`: één node `building:kerk`, meters, Y omhoog.
- `de-brug-wapenveld.json`: catalogusitem.
- `de-brug-wapenveld-1-1000.stl` en `de-brug-wapenveld-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt midden in de kerkzaal, op RD 202088,97, 493266,62. De hoogtes in het script gelden ten opzichte van NAP +4,30. Volgens het AHN (dtm_05m) ligt het maaiveld op NAP +4,45 tot +4,65 rond de kerkzaal, op +4,15 tot +4,35 langs de aanbouwen en op +3,2 tot +3,8 aan de oostpunt.

Het maaiveld daalt dus 1,3 m over de lengte van het model. Met `groundOffsetMetres` -0,3 lag de voet in de export maar 0,41 m (mediaan) onder het PDOK-maaiveld, en de oostpunt zweefde (min -0,08). Daarom staat het gebouw 0,3 m boven de modelnul en is `groundOffsetMetres` -0,6. De gevels staan zo even hoog als met -0,3, maar de modelnul en de vlakke voet (-0,6 m) liggen 0,3 m dieper.

De elf `groundSamplePoints` liggen 0,8 m buiten de gevels:

- drie langs de zuidgevel van de kerkzaal;
- twee voor de voorgevel;
- twee ten noorden van het paviljoen en de tussenbouw;
- twee langs de zuidgevel en twee langs de noordgevel van de aanbouwen.

De oostpunt blijft buiten de bemonstering, omdat het lagere erf daar het model anders laat wegzakken.

De X-as loopt langs de zijgevels: 22,17 graden in RD, de richting van de BAG-gevels en van de nok in de 3D BAG. -X wijst naar de voorgevel aan de Kanaaldijk, +Y naar het noordnoordwesten.

## Onderdelen

- **Kerkzaal**: 22,17 bij 11,09 m (BAG) onder een zadeldak met helling 0,938 (43 graden; 3D BAG 42,9 tot 43,1). De nok ligt op NAP +15,62 (3D BAG 15,59 tot 15,64), de goten op +10,42. Langs beide zijgevels loopt een gootlijst van 0,35 m met een onderkant onder 45 graden.
- **Plint**: steekt 0,15 m vooruit tot 0,9 m boven het maaiveld, met een afzaat onder 45 graden.
- **Hoekpijlers**: op de vier hoeken, 0,9 m in het vierkant en 0,3 m buiten de zijgevels. Ze lopen tot 1,3 m boven de goot en hebben een piramidekapje van 0,5 m.
- **Gevelranden**: op voor- en achtergevel, 0,45 m dik en 0,3 m boven de dakvlakken.
- **Lisenen**: vijf traveeën op elke zijgevel, met lisenen van 0,7 m breed die 0,2 m vooruitsteken.
- **Voorgevel**:
  - Op de top staat een gemetselde sokkel van 1,6 m breed. Daarop staat een vierkante voet van 1,0 m voor de windvaan, tot 1,1 m boven de nok, met een kapje.
  - De ingang heeft een omlijsting van 2,8 m breed die 0,15 m vooruitsteekt.
- **Achtergevel**: een schoorsteenstrook van 0,8 m breed loopt over het midden van de gevel naar een schoorsteen van 0,9 m op de top, 1,0 m boven de nok.
- **Paviljoen** aan de noordkant (1999):
  - Een vierkant van 8,06 m, 30 graden gedraaid ten opzichte van de kerkzaal (BAG-contour en 3D BAG-dakvlakken), met het midden 6,6 m ten noorden van de nok en 1,6 m oostelijk van het midden van de kerkzaal (model x 1,6, y 6,6).
  - Schilddak met goten op NAP +9,5 en de nok op +13,15 (AHN 13,1 tot 13,2). De lange zijden hellen 42 graden, het schild aan de noordwestkant 54 graden (3D BAG 42,6 en 54,1).
  - Naar het zuidoosten loopt de nok door tot hij in het dak van de kerkzaal verdwijnt; het AHN meet de nok tot 3 m van de kerkzaalnok.
- **Lage tussenbouw** tussen het paviljoen en de aanbouw: plat, op NAP +6,8.
- **Aanbouwen achter de kerk** (BAG, AHN, foto zuidoost):
  - een plat afgedekt blok tegen de achtergevel op NAP +8,0, met een daklijst;
  - een plat afgedekte gang en noordstrook op NAP +7,65, met een luifel boven de ingang aan de zuidkant (NAP +7,4, onderkant onder 45 graden);
  - een zaal met zadeldak (28,4 graden; 3D BAG 28,6 tot 29,8) met de nok op NAP +10,4, en een lager deel met de nok op +9,72. Beide hebben een topgevel aan de kopse kanten en gootlijsten van 0,4 m.
- **Vensters en deuren** (blinde nissen met een spitse bovenkant van 45 graden; de rondbogen zijn zo benaderd):
  - **Zijgevels**: per travee een hoog gekoppeld rondboogvenster van 1,5 m breed. Aan de noordkant zitten ze alleen in de traveeën naast het paviljoen.
  - **Voorgevel**:
    - de deur van 1,9 m;
    - twee gekoppelde vensters van 1,7 m;
    - een hoog venster boven de deur;
    - een ventilatievenster in de top.
  - **Achtergevel**: twee blinde dubbele boognissen van 2,2 m boven het dak van de aanbouw.
  - **Aanbouwen**: vensters in het platte blok en in de zaal, en een deur onder de luifel.
  - **Paviljoen**: een ingang en twee vensters.

## Vervangen panden

- `0246100000010937`: kerkzaal, paviljoen en aanbouwen.

De buurpanden `0246100000010938` (woonhuis ten noordwesten, 0,7 m van de noordgevel) en `0246100000010910` (ten zuiden, 4,35 m van de zuidgevel) raken het model niet. In de vergelijking met de PDOK-reconstructie staan ze op hun eigen hoogte.

## Geschat en weggelaten

**Geschat:**

- **Paviljoen**: de vorm komt alleen uit de BAG, de 3D BAG en het AHN, omdat er geen foto van de noordkant is. De vensters en de ingang zijn aangenomen. Waar de nok tot in het dak van de kerkzaal doorloopt, is uit het AHN afgeleid.
- **Gevels**: de maten van de pijlers, de lisenen, de plint, de vensters, de sokkel op de voorgevel en de schoorsteen op de achtergevel zijn geschat uit foto's van west, zuid en zuidoost.
- **Aanbouwen**: de vensters en de luifel komen uit één foto van zuidoost. De noordgevels van de aanbouwen zijn zonder vensters gelaten.

**Weggelaten:**

- de windvaan: dunner dan 0,9 m;
- de ontlastingsbogen boven de vensters, de rode omlijstingen en de tandlijst onder de goot: minder dan 0,3 m reliëf;
- de uitsprongen van de BAG-contour aan de noordwest- en noordkant van het paviljoen: het AHN ziet daar niets boven het maaiveld, dus het is hooguit een luifel of stoep;
- de inham aan de noordkant van de gang (circa 4 bij 1 m);
- de hellingbaan en de leuning bij de ingang aan de zuidoostkant: leuningen zijn niet printbaar.

## Controle

- Het model is één gesloten solid (genus 0).
- De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden. In de export is de opvulling 0,0 mm³ op 4841 mm³.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (16 naar 15 gebouwen).
- De voet ligt binnen de muren mediaan 0,71 m onder het PDOK-maaiveld (min 0,22, max 1,01).

## Bronnen

- Reliwiki (beschrijving en foto's, alleen als referentie): <https://reliwiki.nl/index.php/Wapenveld,_Kanaaldijk_57_-_De_Brug>
- OpenStreetMap: <https://www.openstreetmap.org/way/265811644>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0246100000010937>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
