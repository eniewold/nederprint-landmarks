# Sixtuskerk (Sexbierum)

Protestantse kerk in Sexbierum (Seisbierrum, rijksmonument 8654). Het is een eenbeukige tufstenen kerk met een vijfzijdige oostsluiting. In 1772 is het schip bepleisterd en in 1904 kreeg de westtoren een mantel van rode baksteen. Aan de noordzijde staan een consistoriekamer en een laag aanbouwtje. Kerk en toren zijn twee BAG-panden. Ligging en hoofdvorm komen uit de BAG, de 3D BAG (LoD2.2), het AHN en de luchtfoto:

- maaiveld circa NAP +2,2 m (AHN-DTM 2,2 tot 2,5 aan de noord-, west- en oostkant, 2,8 tot 3,0 aan de zuidkant);
- schip: goot NAP +11,89 m, nok NAP +19,35 m, dakhelling 51,6° (AHN 1,26 per m aan beide kanten);
- consistoriekamer: nok NAP +11,35 m, goten NAP +6,0 (west) en +6,5 m (oost);
- toren: borstwering NAP +29,2 m, top van de spits NAP +39,4 m.

- Oorsprong RD 161520,0 / 581386,1 op de as van het schip. De X-as wijst naar het oosten langs de nok (`xAxis` [0,995396, 0,095846], 5,5° vanaf oost). Die richting komt uit de BAG-gevels en de nok in het AHN. De voet ligt 0,6 m onder het modelmaaiveld en `groundOffsetMetres` is -0,3. De `groundSamplePoints` liggen 0,6 tot 1 m buiten beide langsgevels, de oostsluiting, de consistoriekamer en drie zijden van de toren.
- Onderdelen (één gesloten solid, `building:kerk`):
  - schip van 45,0 × 11,85 m onder een zadeldak van 51,6°;
  - oostsluiting als halve twaalfhoek (vijf zijden) met dezelfde apothema als het schip, onder een schild van vijf vlakken vanuit het eind van de nok. Op de luchtfoto zijn de zes graten te tellen;
  - bakgoten op een kraag van 47° langs het schip, de sluiting en de consistoriekamer;
  - westgevel van het schip met een afgedekte rand naast de toren;
  - bakstenen westtoren van 7,0 × 7,0 m met speklagen op een schuine kraag, een boogfries met een onderkant van 45°, vier hoekpinakels en een achtkante spits met vier wimbergen;
  - consistoriekamer van 7,45 × 7,55 m onder een zadeldak, met een topgevel naar het noorden (opstaande rand, schouderstukken en een schoorsteen op de top);
  - laag aanbouwtje met lessenaarsdak in de hoek tussen de consistoriekamer en het schip.
- Gevelreliëf als blinde nissen van 0,2 tot 0,45 m diep, met een spitse top van 50° of een plafond van 45°:
  - zuidgevel: een smal spitsboogvenster, de ingang met een spitsboogomlijsting en een venster erboven, en vier spitsboogvensters die naar het oosten groter worden;
  - noordgevel: vier hoge blinde nissen, de noordingang met een venster erboven en een smalle nis;
  - oostsluiting: spitsboogvensters in de twee schuine zijden en blinde nissen in de andere drie;
  - consistoriekamer: twee rondboogvensters en twee kleine vensters in de top van de noordgevel, twee vensters in de oostgevel en een groot venster in de westgevel;
  - aanbouwtje: de deur in de westgevel;
  - toren: drie galmgaten en een wijzerplaat op elke zijde, op de westzijde de deur, een hoog venster en een venster daaronder, en op de zuid- en noordzijde twee paren smalle vensters.

Geschat met foto's en aannames:

- de hoogte van de spits (AHN ziet de top in één pixel; foto van het zuidwesten);
- de hoogtes van de speklagen, de fries, de galmgaten en de wijzerplaten (schaal op de torenhoogte uit het AHN);
- de wimbergen en de pinakels;
- de maten en de plaats van de vensters, deuren en nissen (RCE-foto's en foto's op Commons van het zuidwesten, zuidoosten, noorden, noordwesten en noordoosten);
- de vensters op de noord- en oostzijde van de toren; die zijn gelijk genomen aan de zuidzijde;
- de schoorsteen en de schouderstukken van de topgevel.

Weggelaten:

- de windvaan en het kruis op de spits;
- de windvaan op de oostsluiting;
- het hekwerk op de borstwering van de toren;
- de regenpijpen en de plint;
- de grafstenen en het hek rond het kerkhof.

Die zijn alle kleiner dan 0,9 m of vlak. Het lage schuurtje ten oosten van de consistoriekamer op een oude RCE-foto staat niet meer in de BAG, het AHN en op de luchtfoto, en is daarom ook weggelaten.

- Printbestanden: `sixtuskerk-sexbierum-1-100.stl` en `sixtuskerk-sexbierum-1-1000.stl`.
- BAG-panden: 0070100000319236 (kerk, consistoriekamer en aanbouwtje) en 0070100000322297 (toren).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij;
  - beide PDOK-panden verdwijnen met de landmarkmodellen aan;
  - het PDOK-maaiveld ligt binnen de muren 0,50 tot 1,13 m boven de voet (mediaan 0,78).
- [Controle op de kaart](http://localhost:3000/kaart/53.21908/5.48484/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Sixtuskerk) en [Wikidata](https://www.wikidata.org/wiki/Q1846612);
  - [Rijksmonumentenregister 8654](https://monumentenregister.cultureelerfgoed.nl/monumenten/8654);
  - foto's op [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sixtuskerk), waaronder de RCE-opnamen van het zuiden, noordwesten en noordoosten;
  - [OpenStreetMap](https://www.openstreetmap.org/way/302336344);
  - 3D BAG ([kerk](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0070100000319236), [toren](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0070100000322297));
  - AHN (PDOK WCS) en de PDOK-luchtfoto.
