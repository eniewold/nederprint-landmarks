# Sint Maartenskerk (Ophemert)

De Sint Maartenskerk staat aan de Molenstraat 17 in Ophemert, gemeente West Betuwe. Kerk en toren zijn rijksmonument (30352 en 30353). Van de laatgotische dorpskerk is het veelhoekig gesloten koor met steunberen bewaard gebleven. Het schip werd in 1858 vernieuwd en in 1955 opnieuw, in een aan het koor aangepaste trant. De westtoren is laatgotisch, van tufsteen met bakstenen banden, waarschijnlijk uit de eerste helft van de 16e eeuw. Hij werd in 1940 en 1944-1945 beschadigd en daarna hersteld. Het is een protestantse kerk.

## Bestanden

- `sint-maartenskerk-ophemert.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-maartenskerk-ophemert.json`: catalogusitem.
- `sint-maartenskerk-ophemert-1-1000.stl` en `sint-maartenskerk-ophemert-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op de nok, 10,5 m oostelijk van de westgevel van het schip, op RD 155228,38, 428571,56 en NAP +6,35. Volgens het AHN ligt het maaiveld rondom op NAP +6,2 tot +6,6. De voet loopt 0,3 m onder de oorsprong door en `groundOffsetMetres` is -0,3. De elf `groundSamplePoints` liggen 0,8 m buiten de gevels:

- drie langs elke zijgevel van het schip;
- twee voor de westgevel van de toren;
- één langs elke zijgevel van het koor;
- één voor de oostzijde van het koor.

De X-as loopt langs de zijgevels van het schip: 22,1 graden in RD, de richting van beide BAG-langsgevels. +X wijst van de toren naar het koor, +Y naar het noorden.

De nok ligt in het AHN en de 3D BAG op 7,45 tot 7,55 m van de zuidgevel, iets noordelijker dan het midden van de BAG-contour. Het AHN-dak loopt aan de noordkant ook 0,5 tot 1 m verder door. Het model is symmetrisch om de nok gebouwd, met de BAG-breedtes van schip en koor.

## Onderdelen

- **Dak van schip en koor**: één doorlopend zadeldak met helling 1,47, dus 55,8 graden (AHN 1,45 tot 1,5 aan beide kanten, 3D BAG 54,8 en 55,8 graden). De nok ligt op NAP +22,8 (3D BAG 22,80).
- **Schip**: 16,4 bij 14,2 m (BAG). Langs beide zijgevels ligt een opgelichte goot. De muur eindigt op NAP +13,8 (3D BAG 13,51 zuid en 14,11 noord). Het dak loopt daar 2,1 m met een helling van 0,77 (38 graden; 3D BAG 38 en 37 graden) en gaat dan over in het hoofdvlak. De overstek is 0,3 m, met een onderkant van 45 graden.
- **Topgevelstukken**: de westgevel naast de toren en de oostgevel naast het koor steken 0,45 m boven het dak uit, met een afdekking.
- **Koor**: 7,9 m breed. Het is recht tot 7,8 m achter het schip en heeft dan een driezijdige sluiting tot de oostzijde van 4,0 m breed. Het hoofddak loopt door, daardoor ligt de koorgoot hoger dan die van het schip, op NAP +16,98 (3D BAG 16,35 zuid en 17,68 noord). De drie schilden komen in één top op de nok uit. De oostzijde is daardoor 60 graden steil (3D BAG 60,1). Er is een overstek van 0,3 m met een onderkant van 45 graden, en een plint van natuursteen van 0,25 m tot 1,8 m boven het maaiveld.
- **Steunberen van het koor**: 1,0 m breed en 1,3 m diep aan de voet. Ze hebben twee versnijdingen van 45 graden en een afdekking tegen de muur onder de goot.
  - Op de zuidgevel staat er één, op de noordgevel twee (BAG).
  - Op de vier hoeken van de sluiting staan ze schuin, op de bissectrice.
- **Toren**: drie geledingen met versnijdingen van 45 graden.
  - De onderste is 6,7 m breed (BAG 6,5 tot 6,8) en loopt tot NAP +19,4.
  - De middelste is 6,3 m breed en loopt tot +26,4.
  - De galmgeleding is 6,0 m breed en loopt tot +30,5.
  - Een kroonlijst als kraag van 45 graden gaat naar een overstek van 0,4 m op +31,0 (AHN 31,0 tot 31,4 aan de rand).
- **Spits**: een vierkante voet die in 2 m overgaat naar een achtkant van 4,2 m over de vlakken. De schuine vlakken lopen als hoekstukken naar de hoeken van de voet. Daarop staat een achtkante leien naald tot NAP +46,0. Het AHN meet 44,1 op 0,45 m van de as en 41,6 op 0,9 m.
- **Vensters, deuren en spaarvelden** (blinde nissen van 0,3 tot 0,4 m):
  - Schip: vijf spitsboogvensters van 1,3 m in elke zijgevel, op gelijke afstand.
  - Koor: spitsboogvensters van 1,9 m. Er is er één in de zuidgevel (de rest van die gevel draagt een uurwerk), twee in de noordgevel, en één in elk van de drie zijden van de sluiting.
  - Toren, onderste geleding: in de westgevel een rondboogingang van 1,8 m met een venster erboven. In de zuid- en noordgevel een hoog spitsboogspaarveld van 2,4 m tot onder de band.
  - Toren, middelste geleding: twee rondboogspaarvelden van 1,5 m op elke vrije zijde.
  - Toren, galmgeleding: drie rondboognissen van 1,3 m op elke zijde, ook aan de oostkant boven het dak.

## Vervangen panden

- `0304100000000378`: de kerk met de toren.

Het woonhuis ten oosten van het koor (`0304100000005323`) begint 3,4 m achter de oostzijde. Het pand ten westen van de toren (`1960100003014833`) staat 9 m verder. Geen van beide raakt het model; ze blijven staan.

## Geschat en weggelaten

**Geschat:**

- De hoogtes van de torenbanden, de kroonlijst en de overgang van de spitsvoet naar de achtkant. Ze komen uit de foto's van 2015 en 2018 (Commons), geschaald op de torenbreedte.
- De top van de naald. Die is gefit op de AHN-punten rond de as en gecontroleerd op de foto van 2018 vanaf de Waalbandijk (14 m boven de goot tot de bol).
- De maten van de vensters, deuren, spaarvelden, steunberen en de plint. Ze komen uit de RCE-foto's en de foto's van 2015 en 2018, geschaald op de goot en het maaiveld.
- De vensters in de noordgevel en in de oostzijde van het koor: daar zijn geen foto's van; ze zijn gelijk aan die in de zuidgevel en de schuine zijden gehouden.

**Weggelaten:**

- het kruis op het koordak, en het kruis en de haan op de spits: dunner dan 0,9 m;
- de wijzerplaten op de toren en het uurwerk op de zuidgevel van het koor, de lisenen, de banden van natuursteen en de afdekking van de steunberen: minder dan 0,3 m reliëf;
- de kerkhofmuur: lager dan 1 m en geen deel van het pand.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (28 naar 27 gebouwen).
- Het PDOK-maaiveld ligt binnen de muren mediaan 0,56 m boven de voet (min 0,29, max 0,68).

## Bronnen

- Reliwiki: <https://reliwiki.nl/index.php/Ophemert,_Molenstraat_17_-_Sint_Maartenskerk>
- Rijksmonumentenregister: <https://monumentenregister.cultureelerfgoed.nl/monumenten/30352> en <https://monumentenregister.cultureelerfgoed.nl/monumenten/30353>
- Foto's op Commons: <https://commons.wikimedia.org/wiki/Category:Sint_Maartenkerk_(Ophemert)>
- OpenStreetMap: <https://www.openstreetmap.org/way/273758134>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0304100000000378>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
