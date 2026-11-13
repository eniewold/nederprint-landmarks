# Galileakapel (Leeuwarden)

Kapel aan Droevendal 9 in Leeuwarden. De hervormde gemeente liet hem in 1850 bouwen als "Gebouw Oosterkade" voor bijbellezingen voor behoeftigen; in de volksmond heette hij Schipperskerkje, Armenkerkje of Aardappelkerkje. Sinds 1987 komt De Christengemeenschap er samen. Na een renovatie naar ontwerp van Henk Hupkes kreeg hij de naam Galileakapel, naar het Galileeërklooster dat hier tot 1580 stond. De kapel is geen monument.

Het is een vrijstaande zaal van gele baksteen op een binnenterrein tussen de Oosterkade en de Tweebaksmarkt. Het dak is een afgeknot schilddak met pannen, een plat bovendak met witte boeiboord en een licht opgewipte goot op een gootlijst met klossen.

## Bestanden

- `galileakapel-leeuwarden.glb`: één node `building:kapel`, meters, Y omhoog.
- `galileakapel-leeuwarden.json`: catalogusitem.
- `galileakapel-leeuwarden-1-1000.stl` en `galileakapel-leeuwarden-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 182727,37, 579603,65, in het midden van de muren op maaiveld (AHN-maaiveld NAP +1,40). De X-as loopt langs de lange as naar het noorden, 83,9 graden in RD, gemeten aan de langsgevels van de BAG-contour. +Y wijst naar het westen.

## Onderdelen

- **Muren**: 14,82 × 10,3 m. De lengte komt uit de BAG-contour; de muren liggen 0,3 m zuidelijker dan die contour, omdat het AHN (gat in het DTM, dakranden in het DSM) daar ligt. De breedte is zo gekozen dat de dakrand met 0,3 m overstek op de AHN-dakrand valt.
- **Gootlijst** rondom: een boeiboord van 0,3 m, met de goot op NAP +6,95, op een kraag van 45 graden naar de muur.
- **Afgeknot schilddak** uit planvergelijkingen, gemeten met vlakfits in het AHN-DSM:
  - de langsschilden hellen 47 graden, de kopschilden 52 graden;
  - het platte bovendak ligt op NAP +9,40 en meet 10,7 × 5,5 m;
  - onderaan loopt over 0,75 m een opgewipte goot van 27 graden.
- **Vensters en deur als blinde nissen** van 0,35 m met een top van 45 graden (rondbogen benaderd):
  - in de zuidgevel twee hoge rondboogvensters en de rondboogdeur met bovenlicht;
  - vier rondboogvensters in de oostgevel, aan het parkeerterrein;
  - vier in de westgevel, aan de tuin;
  - twee in de noordgevel.

## Geschat en weggelaten

**Geschat:**

- de maten en plaatsen van de vensters en de deur, uit twee schuine foto's van de zuid- en oostgevel (met een projectieve fit langs de oostgevel);
- de westgevel en de noordgevel: daarvan zijn geen foto's gevonden. De westgevel is gespiegeld aan de oostgevel; voor de noordgevel zijn twee vensters aangenomen.
- de overstek van 0,3 m en de dikte van de boeiboord.

**Weggelaten** (kleiner dan 0,9 m): de klossen onder de goot, de regenpijpen, de ontluchtingspijpen op het dak, de boeiboord rond het bovendak en de vier lichtkoepels erop.

## Controle

Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met 45 graden overhang blijft onder 3 % volumetoename.

In een export op 1:1000 met en zonder landmarkmodellen verdwijnt het PDOK-pand (46 tegen 47 gebouwen). Het PDOK-maaiveld binnen de muren ligt 0,35 tot 0,79 m boven de voet, mediaan 0,53.

De kapel staat vrij. Het dichtstbijzijnde buurpand ligt bijna 4 m van de dakrand en steekt niet in het model.

## Bronnen

- [Wikipedia: Galileakapel (Leeuwarden)](https://nl.wikipedia.org/wiki/Galileakapel_(Leeuwarden)) en [Galiléakapel (Ljouwert)](https://fy.wikipedia.org/wiki/Galil%C3%A9akapel_(Ljouwert))
- [Reliwiki: Leeuwarden, Droevendal 9 - Galileakapel](https://reliwiki.nl/index.php?title=Leeuwarden,_Droevendal_9_-_Galileakapel), met foto's van de zuid- en oostgevel
- Foto op Wikimedia Commons: [Ljouwert, Galileakapel.jpg](https://commons.wikimedia.org/wiki/File:Ljouwert,_Galileakapel.jpg)
- [Wikidata Q31750977](https://www.wikidata.org/wiki/Q31750977) en [OpenStreetMap way 302420381](https://www.openstreetmap.org/way/302420381)
- BAG-pand 0080100000340184 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0080100000340184)
- AHN dsm_05m en dtm_05m via PDOK, PDOK-luchtfoto
