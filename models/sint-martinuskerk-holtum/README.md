# Sint-Martinuskerk (Holtum)

Rooms-katholieke parochiekerk van Holtum (gemeente Sittard-Geleen, Martinusstraat 3, Limburg), rijksmonument 9915. De mergelstenen westtoren heeft een romaanse onderbouw (XIII, volgens Wikipedia 1418) en is het enige wat over is van de oude kerk. In 1887-1888 bouwde J. Kayser daarachter een neoromaanse bakstenen zaalkerk met een halfronde apsis en verhoogde hij de toren met twee mergelstenen geledingen, vier wimpergen en een spits. In 1936 breidde J.E. Schoenmaekers de kerk uit met zijbeuken en een travee tot een basiliek. Na granaatschade in 1944 hersteld, gerestaureerd in 1985-1986.

Hoogtes (NAP):
- maaiveld +32,6 tot +32,8 m rondom (vlak kerkhof); modelmaaiveld +32,75 m (3D BAG 32,63);
- schip: nok +48,1 m (3D BAG 48,09), goot van de lichtbeuk +43,1 m, dakhelling 44°; zijbeuken van +39,75 m tegen de lichtbeuk tot +37,55 m op de muren (27°);
- toren: kroonlijst +54,3 m, top van de wimpergen +58,6 m, top van de spits +67,8 m (zonder kruis; hoogste AHN-pixel 67,4); geledingen op +41,3, +45,3 en +49,5 m;
- koor: nok +45,25 m, goten +42,3 m; apsis: muur tot +40,6 m, halve kegel tot +43,86 m;
- zuidvleugel: nok +42,1 m, goten +37,3 m, schoorsteen tot +43,4 m; noordaanbouw: nok +39,2 m;
- ruimtes naast de toren: lessenaarsdak van +39,6 m tegen de toren tot +37,6 m.

- Oorsprong RD 185579,94 / 339994,60, op de as van het schip. De X-as wijst langs de nok van de toren naar de apsis (`xAxis` [0,995312, 0,096722], azimut 84,45°; uit de BAG-langsmuren en de nok in het AHN), Y naar het noordnoordwesten. Het modelmaaiveld ligt op NAP +32,75 m, de vlakke onderkant 0,4 m daaronder.
- `groundOffsetMetres` -0,5 en twaalf `groundSamplePoints` 0,6 tot 1 m buiten de toren, de ruimtes ernaast, beide zijbeuken, de zuidvleugel, de apsis en de noordaanbouw. Met -0,15 lag het PDOK-maaiveld binnen de muren in de mediaan maar 0,30 m boven de voet (min 0,13).
- Onderdelen (één gesloten solid, `building:kerk`, genus 0):
  - schip van 20,75 m lang en 10,4 m breed onder een zadeldak, met kroonlijsten op een kraag van 45° en drie dakkapellen op elk dakvlak (de middelste drie traveeën);
  - zijbeuken onder lessenaarsdaken, met vijf traveeën; de steunberen staan 0,9 m voor de zijbeukmuur en lopen als schuine schijven over het zijbeukdak tot tegen de lichtbeuk; hoekberen met een piramidekapje aan de westkant en op de noordoosthoek;
  - mergelstenen toren van 4,8 bij 4,8 m met vier lijstbanden, vier wimpergen (twee gekruiste zadeldaken van 61°) en een achtkante naaldspits die tussen de wimpergen opstijgt;
  - twee lage ruimtes naast de toren onder lessenaarsdaken;
  - lager koor met zadeldak en een halfronde apsis onder een halve kegel met kroonlijst;
  - zuidvleugel met zadeldak dwars op het schip, topgevel en schoorsteen naar het zuiden en een wolfseinde tegen het koor;
  - lage noordaanbouw onder een flauw zadeldak in het verlengde van de noordbeuk.
- Gevelreliëf als blinde nissen van 0,3 tot 0,45 m diep (plafond onder 45°):
  - lichtbeuk: één rondboogvenster per travee aan beide kanten; zijbeuken: twee per travee;
  - toren: portaal in de westgevel, twee vensters in de tweede geleding, drie blinde bogen in de derde en twee galmgaten in de klokkenverdieping op elke vrije zijde (galmgaten ook aan de oostkant), een wijzerplaat als ronde nis in elke wimperg;
  - ruimtes naast de toren: twee vensters in de buitengevel;
  - apsis: drie rondboogvensters; koor: een oculus boven de noordaanbouw;
  - zuidvleugel: twee vensters en een gevelvenster in de zuidgevel, vensters in de west- en oostgevel; noordaanbouw: een venster in de oostgevel.

Geschat uit foto's en aannames:
- de hoogtes van de geledingen van de toren: uit een schuine foto van het zuidwesten, geschaald op de kroonlijst en de wimpergen in het AHN; de top van de spits iets boven de hoogste AHN-pixel (de leien spits geeft gaten in het DSM);
- de noordelijke ruimte naast de toren: gelijk aan de zuidelijke (het DSM heeft daar een gat);
- de plaats en het aantal van vensters, galmgaten en steunberen: van foto's van het zuiden, zuidwesten en noordoosten (Commons, Reliwiki); de noordgevel van schip en zijbeuk is gelijk aan de zuidgevel gemaakt, de steunberen staan op de pieken in het AHN;
- de muren van het koor: uit de BAG-hoeken van de apsis; het wolfseinde van de zuidvleugel uit de 3D BAG.

Weggelaten:
- de kruisen, windvanen en wijzerplaten zelf, de rondboogfriezen en siermetselwerk onder de goten, de omlijstingen van de vensters, de trap voor het torenportaal en de regenpijpen (kleiner dan 0,9 m of minder dan 0,3 m reliëf);
- het verschil in materiaal tussen de mergelstenen toren en de bakstenen kerk (alleen kleur);
- de kerkhofmuur, de kerkhofkapel met de calvarie en de graven rond de kerk (aparte bouwwerken of terrein).

- Printbestanden: `sint-martinuskerk-holtum-1-1000.stl` en `sint-martinuskerk-holtum-1-100.stl`.
- BAG-pand: 1883100000032927 (toren, kerk en aanbouwen in één pand).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult boven de onderkant niets bij;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (54 tegen 55 PDOK-gebouwen in de uitsnede); de PDOK-reconstructie had de toren als blok met een smalle punt, zonder wimpergen, zijbeuken, koor, apsis of steunberen;
  - het PDOK-maaiveld ligt binnen de muren in de mediaan 0,65 m boven de voet (min 0,48, max 0,88);
  - geen buurpand raakt het model (het dichtstbijzijnde pand, 1883100000033506, ligt 20 m ten zuiden van de zuidvleugel).
- [Controle op de kaart](http://localhost:3000/kaart/51.04870/5.82332/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Sint-Martinuskerk_(Holtum)): bouwgeschiedenis, toren, zijbeuken van 1936;
  - [Reliwiki](https://www.reliwiki.nl/index.php/Holtum,_Martinusstraat_3_-_Martinus): architect, monumentomschrijving en foto's van alle kanten;
  - [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/9915);
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint-Martinuskerk_(Holtum)), van het zuiden, zuidwesten en noordoosten;
  - [OpenStreetMap](https://www.openstreetmap.org/way/285110062);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1883100000032927): dakvlakken, hellingen en nokken;
  - de BAG-WFS, het AHN (PDOK WCS, dsm_05m en dtm_05m) en de PDOK-luchtfoto.
