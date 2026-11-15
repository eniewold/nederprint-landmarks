# Sint-Matthiaskerk (Maastricht)

Rooms-katholieke parochiekerk aan de Boschstraat 99 in Maastricht, in Maasgotiek van Limburgse mergel op een plint van Naamse steen. De eerste steen werd in 1351 gelegd op de plaats van een oudere kerk; de westtoren dateert van eind 13e tot begin 15e eeuw, het driebeukige basilicale schip van de 14e tot 16e eeuw en het koor met de sacristie van de vroege 15e eeuw. De bekroning van de toren is van 1769, de Banneuxkapel aan de noordkant van 1953. Gerestaureerd in 1803, 1859 en 1983-1990. Rijksmonument 26800.

Hoogtes (NAP):
- maaiveld voor de westgevel aan de Boschstraat +47,25 m (AHN-DTM), langs de zijgevels en het koor +47,6 tot +47,9 m; modelmaaiveld +47,25 m;
- schip: goten +63,9 m, nok +70,9 m, dakhelling 53,4°; zijbeuken: goten +57,15 m, tegen de lichtbeuk +60,2 m (27,4°);
- koor: goten +63,9 m, nok +72,1 m, dakhelling 57,6°, ook op de sluiting;
- toren: kroonlijst +74,3 m, traptoren +75,6 m, leien voet tot +78,0 m, omgang +78,9 m, lantaarn +81,7 m, kap +83,9 m, top +85,6 m (AHN-DSM);
- sacristie: lessenaarsdak van +62,7 m tegen het koor naar +57,2 m; zuidkapel: van +57,3 m naar +54,4 m;
- Banneuxkapel: plat dak +52,3 m; lage aanbouw aan de noordkant +50,5 m.

- Oorsprong RD 176375,0 / 318142,6, onder de nok van het schip. De X-as wijst langs de nok van de toren naar het koor (`xAxis` [0,999391, 0,034899], 2,0° ten opzichte van de RD-x-as; uit de nokrichting in het AHN-DSM over 28 m), Y naar het noorden. Het modelmaaiveld ligt op NAP +47,25 m.
- `groundOffsetMetres` -0,2 en elf `groundSamplePoints` 0,5 tot 1,2 m buiten de westgevel, de zuidbeuk, de zuidkapel, de sluiting, de noordbeuk en de sacristie; de laagste, voor de westgevel, bepaalt de voet.
- Onderdelen (één gesloten solid, `building:kerk`, genus 0):
  - schip van zes traveeën (4,3 m) tussen toren en koor, 10,4 m breed, onder een zadeldak met kroonlijsten op een kraag van 45°; lichtbeuk met lisenen en pinakelkapjes op de traveegrenzen;
  - zijbeuken tot de westgevel naast de toren onder lessenaarsdaken met kroonlijsten, steunberen van 0,9 m breed en 1,2 m diep op de traveegrenzen (aan de noordkant ook naast de toren), de zuidbeuk met een schuine westgevel;
  - koor van twee traveeën met dezelfde breedte als het schip maar een hogere nok, driezijdige sluiting met schilddak, steunberen op de traveegrenzen boven de zuidkapel en op de hoeken van de sluiting;
  - sacristie aan de noordkant van het koor en kapel aan de zuidkant, beide onder een lessenaarsdak, de kapel met kroonlijst en steunbeer;
  - toren van 9,15 bij 9,4 m met brede hoeksteunberen aan de westgevel, kroonlijst, traptoren op de zuidwesthoek met lage kap, en een achtkante bekroning: leien voet, omgang, lantaarn, klokvormige kap en naald;
  - Banneuxkapel tussen de noordbeuk en het buurpand met plat dak en kroonlijst, en een lage aanbouw met plat dak ten noorden van de noordbeuk.
- Gevelreliëf als blinde nissen van 0,3 tot 0,6 m diep (plafond onder 45°):
  - zijbeuken: een hoog spitsboogvenster per travee (aan de noordkant boven de kapel en de aanbouw), spitsboogvensters in de westgevels en een deur in de zuidbeuk;
  - lichtbeuk: een spitsboogvenster per travee aan beide kanten;
  - koor: twee hoge vensters boven de zuidkapel en drie in de sluiting; zuidkapel: twee spitsboogvensters;
  - toren: spitsboogportaal en westvenster tussen de hoeksteunberen, twee blinde spitsbogen in de middengeleding en twee galmgaten bovenin op de west-, noord- en zuidzijde;
  - Banneuxkapel: rondboogingang.

Geschat uit foto's en aannames:
- de bekroning van de toren (achtkante leien voet, omgang, lantaarn, kap en naald): vorm van foto's van het westen en het zuidoosten, maten uit de AHN-DSM-omhullende;
- de vensters, galmgaten, het portaal en de blinde spitsbogen: plaats en grootte van foto's van het westen, zuidoosten en noordoosten; de vensters van de noordbeuk zijn aangenomen gelijk aan die van de zuidbeuk;
- de lisenen en pinakels van de lichtbeuk, de afzaten van de steunberen en de koorsteunberen: van foto's en toppen in de AHN-DSM;
- de Banneuxkapel en de lage aanbouw aan de noordkant liggen buiten het BAG-pand van de kerk; vorm uit de AHN-DSM en foto's van het westen;
- de toren staat volgens Wikipedia iets scheef op de as van de kerk; de BAG-westgevel en het AHN laten minder dan een halve graad zien, dus de toren staat in het model haaks op de as.

Weggelaten:
- het kruis, de borstwering van de omgang en de bogen van de lantaarn als open werk, het maaswerk, de beelden van de Calvariegroep, wijzerplaten en hekwerk (dunner dan 0,9 m of open werk);
- kleine dakkapelletjes en ventilatiekapjes op het schipdak (kleiner dan 0,9 m en niet in de AHN-DSM);
- het aangebouwde pand ten oosten van de sluiting (BAG-pand 0935100000019705, 1842), dat als eigen pand in PDOK blijft.

- Printbestanden: `sint-matthiaskerk-maastricht-1-1000.stl` en `sint-matthiaskerk-maastricht-1-100.stl`.
- BAG-pand: 0935100000019134 (toren, schip, zijbeuken, koor, sacristie en zuidkapel in één pand).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult boven de onderkant niets bij (minder dan 3 % in volume en doorsneden);
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (85 tegen 86 PDOK-gebouwen in de uitsnede); de PDOK-reconstructie had de massa's en dakvlakken en een spits op de toren, maar geen achtkante bekroning met omgang en lantaarn, traptoren, steunberen, lisenen, kroonlijsten of vensters; de buurpanden (onder meer 0935100000019705 tegen de sluiting) liggen in de 3D BAG niet boven het AHN;
  - het PDOK-maaiveld ligt binnen de muren in de mediaan 0,78 m boven de voet (min 0,29, max 0,94): het terrein loopt van de Boschstraat naar het koor ongeveer 0,6 m op en de vlakke voet staat op de westkant.
- [Controle op de kaart](http://localhost:3000/kaart/50.85272/5.69075/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Sint-Matthiaskerk_(Maastricht)): bouwgeschiedenis, opbouw, toren- en schipmaten;
  - [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/26800);
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint-Matthiaskerk_(Maastricht)), van het westen, noordwesten, zuidoosten en noordoosten, en de RCE-opnamen;
  - [OpenStreetMap](https://www.openstreetmap.org/way/276240092) en [Wikidata](https://www.wikidata.org/wiki/Q2655732);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000019134): dakvlakken en hellingen;
  - de BAG-WFS, het AHN (PDOK WCS, dsm_05m en dtm_05m) en de PDOK-luchtfoto.
