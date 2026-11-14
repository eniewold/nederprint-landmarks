# Protestantse Kerk (Scherpenzeel)

Protestantse kerk aan de Grindweg 139 in Scherpenzeel, gemeente Weststellingwerf (rijksmonument 38873). Het is een zaalkerkje uit 1788 met een driezijdig gesloten oostkant. In 1860 kreeg het een noordarm, en in 1879 kwam er een westtoren bij (gevelsteen "gebouwd 1879"). De OpenStreetMap-scan noemde 1880, het bouwjaar dat de BAG voor het hele pand opgeeft. Kerk, noordarm en toren zijn samen één BAG-pand. Ligging en hoofdvorm komen uit de BAG, de 3D BAG (LoD2.2) en het AHN:

- maaiveld circa NAP +0,5 m (AHN-DTM 0,3 tot 0,7 rond de kerk);
- schip: dakrand NAP +5,1 m, nok NAP +10,05 m, dakhelling 53° (3D BAG 52,3 tot 53,5°);
- oostsluiting: de nok loopt tot 8,0 m van de oorsprong en de drie schilden lopen van daar naar de goten, met 63° voor de schuine zijden en 68° voor de oostzijde (3D BAG 62,9 en 66,9°);
- noordarm: zadeldak van 45° met de nok even hoog als die van het schip (AHN 9,9 tot 10,2);
- toren: kroonlijst NAP +16,2 m (DSM 16,0 tot 16,5), spits tot NAP +26,2 m.

- Oorsprong RD 187895,01 / 538393,37, midden tussen de langsgevels van het schip. De X-as loopt langs de nok naar het oosten, 4,7° linksom (`xAxis` [0,99664, 0,08194]); de BAG-gevels van het schip en de noordarm liggen precies langs of haaks op die as. De voet ligt 0,3 m onder het modelmaaiveld en `groundOffsetMetres` is -0,3. De `groundSamplePoints` liggen 0,7 tot 1 m buiten de langsgevels, de noordarm, de oostsluiting en de westgevel.
- Onderdelen (één gesloten solid, `building:kerk`):
  - schip van 18,5 × 7,0 m (gevels) onder een zadeldak van 53°, met bakgoten van 0,25 m op een kraag van 45°;
  - driezijdige oostsluiting onder drie steilere schilden die samenkomen op het eind van de nok;
  - noordarm van 9,25 × 8,05 m onder een zadeldak van 45°, met kilgoten in het schipdak, een noordelijke topgevel met een opstaande rand en schouderstukken op de hoeken;
  - westelijke topgevel met een opstaande rand langs de dakvlakken en twee hoekpijlers met een kap (tot NAP +7,95 m);
  - lisenen van 0,6 × 0,3 m langs de zuidgevel en in het midden van beide zijgevels van de noordarm;
  - westtoren van 3,4 × 3,4 m die 1,5 m voor de westgevel staat, met drie geledingen: de onderste 3,4 m breed met een lijst, daarboven 3,0 m breed met een lijst op NAP +11,3 m en een witte kroonlijst op een kraag van 45°;
  - spits: een uitgezwaaide vierkante voet van 1 m hoog, daarboven een achtzijdige naald van 1,95 m breed.
- Gevelreliëf als blinde nissen van 0,35 m diep, met een spitse top van 50°:
  - zuidgevel: vijf traveeën met rondboogvensters (1,1 × 2,3 m), de middelste blind zoals in het echt;
  - noordgevel: een venster aan elke kant van de noordarm;
  - noordarm: twee vensters in elke zijgevel, twee in de noordgevel en een rond venster in de top;
  - oostsluiting: een breed venster in elke schuine zijde, de oostzijde dicht;
  - westgevel: een smal venster aan elke kant van de toren;
  - toren: de deur in de westzijde, in de middelste geleding een rondboogvenster en een uurwerk op de west-, zuid- en noordzijde, en in elke zijde de galmgaten als één nis van 1,5 m.

Geschat met foto's en aannames:

- de hoogte van de lijsten tussen de geledingen, de breedte van de bovenste geledingen en de hoogte van de spits (telefoto van het RCE vanuit het zuidoosten, met de nok en de kroonlijst als maat);
- de maten en hoogtes van vensters, deur, uurwerken en galmgaten;
- de plaats van vensters en lisenen langs de zuidgevel, uit twee schuine foto's verdeeld;
- de vensters in de noordgevel van de noordarm, die maar op één schuine foto in de schaduw staan;
- de hoekpijlers van de westgevel: hun hoogte komt uit foto's, hun maat uit de uitsprongen in de BAG.

Weggelaten:

- het portaal met pilasters en fronton om de torendeur;
- de bol, het kruis en de windvanen op de spits, de oostsluiting en de topgevel van de noordarm;
- het dakraampje in het schipdak;
- de muurankers, de regenpijpen en de plint;
- de grafstenen, het hekwerk en de hagen.

Die zijn alle kleiner dan 0,9 m of vlak.

- Printbestanden: `protestantse-gemeente-scherpenzeel-1-100.stl` en `protestantse-gemeente-scherpenzeel-1-1000.stl`.
- BAG-pand: 0098100000017263 (kerk, noordarm en toren in één pand).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan;
  - het PDOK-maaiveld ligt binnen de muren 0,30 tot 0,58 m boven de voet (mediaan 0,44).
- [Controle op de kaart](http://localhost:3000/kaart/52.83179/5.87530/200/1x1/0).
- Bronnen:
  - [Reliwiki](https://reliwiki.nl/index.php/Scherpenzeel,_Grindweg_139_-_Protestantse_Kerk);
  - [Rijksmonumentenregister 38873](https://monumentenregister.cultureelerfgoed.nl/monumenten/38873);
  - foto's op [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Protestantse_kerk_(Scherpenzeel,_Friesland)), waaronder de RCE-opnamen, en op Reliwiki;
  - [OpenStreetMap](https://www.openstreetmap.org/way/268175132);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0098100000017263);
  - AHN (PDOK WCS) en de PDOK-luchtfoto.
