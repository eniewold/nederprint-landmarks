# Martinuskerk (Rijswijk, Gelderland)

De Martinuskerk is de hervormde dorpskerk aan de Kerkstraat 15 in Rijswijk, gemeente Buren, en rijksmonument 28322. In 866 wordt een aan Martinus gewijd kerkje in Riswiic genoemd. Het huidige gebouw is een 16e-eeuwse driebeukige pseudobasiliek in Gelders-Nederrijnse gotiek; de onderbouw van de toren is 14e-eeuws. In 1860 werd de kerk ingrijpend verbouwd, en na 1870 kwam er metselwerk tussen toren en schip omdat de scheefgezakte toren het gewelf bedreigde. Sinds 1989 is de Stichting Oude Gelderse Kerken eigenaar; in 1991-1993 kreeg de kerk een fundatieframe.

## Bestanden

- `martinuskerk-rijswijk-gld.glb`: één node `building:kerk`, meters, Y omhoog.
- `martinuskerk-rijswijk-gld.json`: catalogusitem.
- `martinuskerk-rijswijk-gld-1-1000.stl` en `martinuskerk-rijswijk-gld-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op de nok van het schip, 15,4 m oostelijk van de westgevel van de toren, op RD 152847,08, 441112,26 en NAP +5,25. Volgens het AHN ligt het maaiveld op NAP +5,05 op het grindplein voor de toren, +5,2 tot +5,45 aan de zuid- en oostkant en +5,65 tot +5,8 op het kerkhof aan de noordkant. De voet loopt 0,3 m onder de oorsprong door en `groundOffsetMetres` is -0,3. De dertien `groundSamplePoints` liggen 0,8 m buiten de gevels:

- vier langs elke zijbeuk, tussen de steunberen;
- één voor de zuidgevel van de dwarsarm;
- één voor de oostzijde en één voor de noordmuur van het koor;
- twee voor de westgevels van de zijbeuken, naast de toren.

Het lage grindplein recht voor de toren valt er bewust buiten: daar zou het hele model 0,2 m te diep zakken.

De X-as loopt langs de zijgevels: 7,3 graden in RD, de richting van de BAG-langsgevels en van de nok in AHN en 3D BAG. +X wijst van de toren naar het koor, +Y naar het noorden.

## Onderdelen

- **Schip met zijbeuken**: 16,4 bij 16,25 m (BAG), onder één zadeldak over de drie beuken. De helling is 1,225, dus 50,8 graden (3D BAG 1,19 en 1,26; AHN 1,2 en 1,28). De nok ligt op NAP +21,6 (3D BAG 21,63), de goot op +11,7. Langs beide zijgevels zit een overstek van 0,3 m met een onderkant van 45 graden. De westgevel heeft een rollaag van 0,3 m.
- **Koor**: 8,75 m breed, met rechte muren en een driezijdige sluiting met een oostzijde van 3,43 m. Het dak ligt hoger dan dat van het schip: de nok op NAP +22,3 (AHN 22,1 tot 22,4), helling 1,42 (54,8 graden), goot op +16,1. Over de sluiting liggen drie schilden die in één top op de nok uitkomen. De westgevel van het koor steekt boven het schipdak uit, met een rollaag en een schoorsteen op de top.
- **Dwarsarm**: aan de zuidkant tussen zijbeuk en koor, 4,8 m breed, met de topgevel 1,9 m voor de zuidgevel van de zijbeuk. Het zadeldak staat haaks op de as, met de nok op NAP +15,65 (3D BAG 15,67) en een helling van 1,42. De zuidgevel heeft een rollaag.
- **Toren**: een gepleisterde schacht van 5,0 m tot NAP +24,5 (3D BAG 24,4 tot 24,6). Een kroonlijst als kraag van 45 graden gaat naar een overstek van 0,25 m.
- **Spits**: een vierkante voet van 4,0 m die in 2 m overgaat in een achtkant van 3,1 m over de vlakken op NAP +26,75, en de achtkante leien naald tot +36,6. Het AHN meet een breedte van 3,0 m op +27, 2,1 m op +30 en 1,6 m op +32; de hoogste cel, +38,8, is bol en kruis. Op elke zijde van de voet staat een wijzerplaatkapelletje van 1,3 m met een zadeldakje van 45 graden, en op de hoeken vier pinakels van 0,9 m.
- **Steunberen**: 0,75 m breed en 1,15 m diep aan de voet, met een versnijding van 45 graden op 2,5 m boven het maaiveld en een schuine afdekking van 45 graden tegen de muur.
  - Zijbeuken: drie per zijgevel (BAG) tot NAP +10,0 aan de buitenkant (AHN 10,6 tot 11,0 tegen de muur), en schuin op de drie vrije hoeken.
  - Dwarsarm: schuin op beide hoeken van de zuidgevel.
  - Koor: één op de noordmuur en schuin op de vier hoeken van de sluiting, tot NAP +13,6 (AHN 13,3 tot 13,7).
- **Vensters, deuren en nissen** (blinde nissen van 0,3 tot 0,4 m):
  - Zijbeuken: een spitsboogvenster van 2,2 m in elke travee, vier per zijgevel.
  - Westgevel: twee spitsboogdeuren van 1,8 m naast de toren.
  - Dwarsarm: een spitsboogvenster van 1,8 m in de zuidgevel.
  - Koor: spitsboognissen van 2,0 m in de noord- en zuidmuur en van 1,6 m in de drie zijden van de sluiting.
  - Toren, op de west-, zuid- en noordzijde: een smal venster laag, een klein venster halverwege en het dubbele galmgat met omlijsting.

## Vervangen panden

- `0214100000013222`: de kerk met de toren.

Het pandje `0214100000012963` (2 bij 3 m, 25 m ten zuiden van het koor op het kerkhof) en de woningen aan de oostkant raken het model niet.

## Geschat en weggelaten

**Geschat:**

- De hoogte van de naald (NAP +36,6). Die komt uit de foto van de westgevel van 2009, geschaald op de torenbreedte, en klopt met de AHN-omhullende.
- De maten van de spitsvoet, de wijzerplaatkapelletjes en de pinakels. Ze komen uit dezelfde foto.
- De maten van de vensters, deuren en steunberen. Ze komen uit de RCE-foto's en de foto's van 2008-2019, geschaald op de torenbreedte, de goten en het maaiveld.
- De top van de koorsluiting (u = 30,0). Die is gefit op het AHN, dat op de steile schilden een halve meter te hoog meet.

**Weggelaten:**

- de scheefstand van de toren (de AHN-top ligt ongeveer 0,5 m westelijk van de as): de naald staat recht;
- de kleine dakkapellen op de oude RCE-foto's: die zijn er nu niet meer, op de foto's van 2008-2019 staan alleen ventilatiepannen;
- de kruisen op spits en koor, de wijzerplaten, de traceringen en de hoeklijsten rond de deuren: dunner dan 0,9 m of minder dan 0,3 m reliëf;
- het kerkhof, het hek en de hagen: geen deel van het pand.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (48 naar 47 gebouwen).
- Het PDOK-maaiveld ligt binnen de muren mediaan 0,55 m boven de voet (min 0,27, max 0,79).

## Bronnen

- Wikipedia: <https://nl.wikipedia.org/wiki/Martinuskerk_(Rijswijk)>
- Rijksmonumentenregister: <https://monumentenregister.cultureelerfgoed.nl/monumenten/28322>
- Foto's op Commons: <https://commons.wikimedia.org/wiki/Category:Martinuskerk_(Buren,_Gelderland)>
- Wikidata: <https://www.wikidata.org/wiki/Q1976573>
- OpenStreetMap: <https://www.openstreetmap.org/way/276084757>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0214100000013222>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
