# Sint-Christinakerk (Eijsden)

Rooms-katholieke kerk aan het Vroenhof 13 in Eijsden (gemeente Eijsden-Margraten, Limburg), rijksmonument 15482. De mergelstenen toren zonder geledingen dateert uit de 14e eeuw, de leien spits uit de 17e eeuw; het driebeukige schip en het koor kregen in 1851 bakstenen buitenmuren met rondboogvensters. Het middenschip heeft een lichtbeuk met vier rondboogvensters per kant onder een zadeldak dat zonder knik doorloopt over het driezijdig gesloten koor, met schilden boven de sluiting; de lage zijbeuken liggen onder lessenaarsdaken, de noordbeuk loopt door langs de toren tot de westgevel met de ingang. De rechthoekige toren heeft een plint, rondboog-galmgaten, een geknikte vierkante spitsvoet met een wijzergeveltje op de oostkant en een achtkante naald. Zuidwestelijk van de toren staat een platte aanbouw, zuidoostelijk een platte sacristie.

Hoogtes (NAP):
- maaiveld +51,1 m in de Spauwenstraat voor de toren, +51,9 m langs de noordgevel, +52,3 tot +52,6 m langs de zuidgevel en +53,0 m achter het koor; model-nul +51,6 m;
- middenschip en koor: goot +62,69 m, nok +65,75 m (AHN 65,6–65,7; 3D BAG 65,80), dakhelling 39°; schild boven de sluitwand 58°, boven de schuine zijden 52°;
- zijbeuken: lessenaarsdaken van +59,5 m tegen de lichtbeuk naar +57,2 m (noord, 37°) en van +59,45 naar +57,45 m (zuid, 30°);
- schoorsteen tegen de noordelijke lichtbeuk: +64,8 m;
- platte aanbouw bij de toren +54,7 m, sacristie +55,4 m;
- toren: plint tot +55,8 m, kroonlijst +68,3 m, dakvoet +68,6 m, knik +70,5 m, naald tot +85,4 m (zonder bol, kruis en haan).

- Oorsprong RD 177190,012 / 309758,830, in de nok van het schip. De X-as wijst langs de nok van west (toren) naar oost (koor) (`xAxis` [0,999391, -0,034899], -2,0° vanaf oost; de BAG-langsgevels lopen op -2,07° en -1,87°), Y naar het noorden. Het model-nul ligt op NAP +51,6 m (maaiveld langs de noordgevel min de groundOffset), de vlakke onderkant 0,8 m daaronder, zodat de voet ook in de lagere Spauwenstraat voor de toren in het maaiveld staat.
- `groundOffsetMetres` -0,3 en twaalf `groundSamplePoints` 0,7 tot 1 m buiten de noordbeuk, het koor, de zuidbeuk en de sacristie (AHN-DTM +51,9 tot +53,0 m); bewust geen punt in de Spauwenstraat (+51,1 m), anders zakt het hele model 0,8 m weg.
- Onderdelen (één gesloten solid, `building:kerk`, genus 0):
  - middenschip en koor van 7,55 m breed onder één zadeldak, driezijdig gesloten met schuine zijden onder 45° en een sluitwand van 3,45 m, met schilden en een goot op een kraag van 45° rondom;
  - noordbeuk (3,05 m) van de westgevel naast de toren tot vóór het koor, zuidbeuk (3,5 m) van de toren tot de oostgevel van de sacristie, beide onder lessenaarsdaken met een goot;
  - schoorsteen van 0,9 bij 0,9 m tegen de noordelijke lichtbeuk;
  - toren van 6,5 bij 7,9 m met een plint van 0,3 m met schuine bovenkant, een kroonlijst op een kraag van 45°, een vierkant schild naar een achthoek op de knik en een achtkante naald, met een wijzergeveltje op de oostkant;
  - platte aanbouw zuidwestelijk van de toren en platte sacristie zuidoostelijk.
- Gevelreliëf als blinde nissen van 0,3 m diep (boog met een spitse top van 50°, plafond onder 45°):
  - lichtbeuk: vier rondboogvensters per kant;
  - zijbeuken: vier vensters in de noordbeuk en drie in de zuidbeuk, een deur in de noordbeuk naast de toren;
  - koor: een spitsboogvenster in beide schuine zijden en een nis met beeld in de sluitwand;
  - toren: galmgaten in de noord-, west- en zuidgevel en een smal venster in de westgevel;
  - sacristie: twee rechte vensters in de zuidgevel.

Geschat uit foto's en aannames:
- de top van de naald (+85,4 m): kegelfit op het AHN-DSM rond de top (5,3 m per m, rms 0,5 m); de foto's van het noordoosten geven een iets hogere top (circa +86,5 m);
- de knik van de spitsvoet en de plint van de toren: uit het DSM en de foto's van het westen; de spits staat in het midden van de toren, 0,1 m van de kegelfit;
- de vensters, galmgaten, deur, koorvensters en de nis in de sluitwand: geschaald op foto's van het noorden en noordoosten (RCE 1960–1970, Commons 2011 en 2018); de zuidkant ligt achter tuinen en is niet op foto's te zien, daar zijn de vensters gespiegeld en die van de sacristie aangenomen;
- het wijzergeveltje: maten van de foto's vanaf het noordoosten;
- de schoorsteen: plaats uit het DSM (+64,6 m op u 8–9) en de foto's.

Weggelaten:
- de muurankers, de hardstenen hoekblokken van het koor en de lijsten (minder dan 0,3 m reliëf);
- bol, kruis en haan op de spits, het kruis op het koor (kleiner dan 0,9 m);
- het kleine lessenaarsdak (circa 4 m²) aan de zuidkant van de aanbouw bij de toren, het kleine venster in de oostgevel van de toren.

- Printbestanden: `sint-christinakerk-eijsden-1-1000.stl` en `sint-christinakerk-eijsden-1-100.stl`.
- BAG-pand: 0905100000011500 (toren, schip, koor, aanbouw en sacristie in één pand). Het buurpand 0905100000007934 ten zuiden van de aanbouw raakt het model; zijn reconstructie (3D BAG tot +55,6 m) klopt met het AHN en blijft staan.
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult boven de onderkant minder dan 3 % bij;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (50 tegen 51 PDOK-gebouwen in de uitsnede); de PDOK-reconstructie had geen spits;
  - het PDOK-maaiveld ligt binnen de muren in de mediaan 0,77 m boven het model-nul (min -0,04 bij de toren aan de lagere Spauwenstraat, max 1,53 achter het koor); de vlakke onderkant 0,8 m onder het model-nul reikt ook daar in het maaiveld.
- [Controle op de kaart](http://localhost:3000/kaart/50.77731/5.70179/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Sint-Christinakerk): bouwgeschiedenis, opbouw;
  - [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/15482): datering van toren, schip en koor;
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint-Christinakerk_(Eijsden)), van het noorden, noordoosten en westen;
  - [Wikidata](https://www.wikidata.org/wiki/Q4946414) en [OpenStreetMap](https://www.openstreetmap.org/way/274775406);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0905100000011500): dakvlakken en hellingen van schip en zijbeuken, hoogtes van aanbouw en sacristie;
  - de BAG-WFS, het AHN (PDOK WCS, dsm_05m en dtm_05m) en de PDOK-luchtfoto.
