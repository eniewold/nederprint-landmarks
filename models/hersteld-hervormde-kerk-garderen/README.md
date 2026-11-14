# Hersteld Hervormde Kerk (Garderen)

Dorpskerk aan de Mazenhofstraat in Garderen, sinds 2004 in gebruik bij de Hersteld Hervormde Gemeente: een neogotische, rechtgesloten zaalkerk van 1859 (architect Verhoeven, Harderwijk) achter de zware bakstenen westtoren van de middeleeuwse voorganger. De toren (rijksmonument 8620) is vroeg-14e-eeuws met smalle spitsboognisjes en rondboognissen in romaniserende trant, kreeg in de 15e eeuw een klokkenverdieping en in de 18e eeuw een ingesnoerde spits. De ingang ligt in de oostgevel. Maaiveld circa NAP +46,6 m, nok van de zaal NAP +64,75 m, kroonlijst van de toren NAP +65,3 m en spits NAP +75,3 m.

- `hersteld-hervormde-kerk-garderen.glb` en `hersteld-hervormde-kerk-garderen.json`: het landmarkmodel en het catalogusitem.
- `hersteld-hervormde-kerk-garderen-1-100.stl` en `hersteld-hervormde-kerk-garderen-1-1000.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

Het model is gebouwd in een eigen stelsel langs de nok van de zaal, 10,9 graden onder oost in RD (nok in de 3D BAG -10,7 graden, langsgevels -11,0). De oorsprong ligt op de nok midden in de zaal op het maaiveld (RD 177350,00 / 471614,00), X wijst naar de oostgevel met de ingang en Y naar het noorden. De onderkant ligt 1,0 m onder het maaiveld; `groundOffsetMetres` is -0,3 en dertien `groundSamplePoints` liggen 0,7 tot 1,2 m buiten de gevels rondom. Het model vervangt de BAG-panden 0203100000440816 (kerkzaal) en 0203100001008407 (toren).

## Onderdelen

Eén gesloten solid (`building:kerk`, genus 0):

- Kerkzaal onder een zadeldak van 47 graden, met een lijst op een schuine kraag onder de goot (de spitsboogfries).
- Oostkant van het dak zoals in de 3D BAG en het AHN: een smalle middentopgevel van 72 graden met een eigen zadeldakje tot de nok, een schild van 54 graden en kilgoten naar twee lagere zijtopgevels met de top op NAP +59,75.
- Oostgevel als opstaande rand van 0,3 m boven het dak, een pinakel op de top, hoekberen en lisenen naast de middentravee die als pinakeltjes boven de gevel uitsteken.
- Steunberen tussen de vier traveeën van beide langsgevels.
- Westtoren met een kraag onder de kroonlijst en een ingesnoerde spits: een vierkante, flauwe voet en een steile achtkante naald.
- Twee lage aanbouwen met lessenaarsdaken van 38 graden ter weerszijden van de toren.
- Blinde nissen van 0,3 tot 0,4 m diep: spitsboogvensters in de langsgevels en de oostgevel, spitsboogdeur, roosvenster en lancetnis in de oostgevel; in de toren de rondboogdeur, het fries van spitsboognisjes, de rondboognissen met dubbele middennis en vier rondboognissen in de klokkenverdieping op west-, zuid- en noordgevel; een deur en vensters in de aanbouwen.

## Geschat en weggelaten

Plattegrond uit de BAG, hoogtes en dakhellingen uit het AHN en de 3D BAG. De vorm van de spits (knik op NAP +67,2, apothema 2,1 m, top NAP +75,3 bij AHN 74,5 naast de as), de hoogtes van de nissenfriezen en de klokkenverdieping in de toren, de pinakels, en de plaats en grootte van vensters, deuren en roosvenster zijn geschat uit foto's. Het luikje in de spits, de wijzerplaten, het smeedijzeren kruis, de schoorsteen op het dak, de leuningen bij de trap en de individuele boogjes van de goot- en gevelfriezen zijn kleiner dan 0,9 m of leuningen en weggelaten; de drie lancetten in de middentopgevel zijn één nis.

## Controle

De generator meldt één component met genus 0. Een 1:1000-export met overhangsteun van 45 graden vult niets op (volumeverhouding 1,0000); in de export staat de voet mediaan 0,76 m in het PDOK-maaiveld (minimaal 0,37 m) en zijn beide PDOK-panden vervangen.

## Bronnen

- [Reliwiki](https://www.reliwiki.nl/index.php/Garderen,_Mazenhofstraat_4_-_Dorpskerk), [Rijksmonumentenregister 8620](https://monumentenregister.cultureelerfgoed.nl/monumenten/8620), [Wikidata](https://www.wikidata.org/wiki/Q17613929), [OpenStreetMap](https://www.openstreetmap.org/way/48073209) en foto's op [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Dorpskerk_(Garderen)).
- BAG-panden 0203100000440816 en 0203100001008407, PDOK 3D BAG, AHN (dsm_05m en dtm_05m) en PDOK-luchtfoto.
- [Controle op de kaart](http://localhost:3000/kaart/52.23214/5.71435/200/1x1/0).
