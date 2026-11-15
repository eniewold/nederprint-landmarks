# Vrije Evangelische Gemeente (Winschoten)

De kerk van de Vrije Evangelische Gemeente aan de Liefkensdwarsstraat 8 in Winschoten (gemeente Oldambt, Groningen) is een bakstenen zaalkerk uit 1876, zonder toren en zonder monumentstatus. De voorgevel staat naar de straat (westnoordwest). Het is een ingezwenkte, getrapte topgevel met hoekpijlers die boven de goot uitsteken, twee pilasters, een kroonlijst, een rondboogportaal en twee rondboogvensters. In de top zitten een halfrond venster en de jaartalsteen. De zaal heeft een zadeldak. Langs de noordgevel staan vier rondboogvensters tussen lisenen. Aan de oostkant staat een lagere aanbouw onder een flauw lessenaarsdak, die aan de zuidkant 2,3 m buiten de zaal uitsteekt. Tegen de zuidwesthoek is het buurpand (Liefkensdwarsstraat 10) gebouwd.

Hoogtes (NAP):
- maaiveld +2,45 m aan de oostkant, +2,7 m langs de noordgevel en +2,85 m voor de kerk (AHN-DTM);
- goot van de zaal +8,51 m aan de noordkant en +8,29 m aan de zuidkant, nok +12,30 m (AHN-DSM 12,2 tot 12,4; 3D BAG 12,30 tot 12,35);
- top van de voorgevel +12,50 m, hoekpijlers +10,60 m;
- lessenaarsdak van de aanbouw +7,37 m aan de zaal, aflopend naar +6,73 m aan de oostgevel (3D BAG en AHN-DSM).

- Oorsprong RD 265278,48 / 574004,357, in de zaal bij de aanbouw. De X-as wijst langs de noordgevel, van de voorgevel naar achteren (`xAxis` [0,91389, -0,40589], 23,95° onder oost, uit de BAG-gevels en de nok in de 3D BAG en het AHN); de voorgevel staat aan -X. Het modelmaaiveld ligt op NAP +2,45 m, de voet 0,3 m daaronder, met `groundOffsetMetres` -0,3. De elf `groundSamplePoints` liggen 0,7 m buiten de gevels: vier langs de noordgevel, twee langs de zuidgevel aan de tuin, één langs de zuidkant van de aanbouw, twee voor de voorgevel en twee langs de oostgevel.
- Onderdelen (één gesloten solid, `building:kerk`):
  - zaal van 17,9 bij 10,6 m (BAG-contour) onder een zadeldak van 36° (helling 0,735; 3D BAG en AHN-DSM 0,72 tot 0,74) met de nok op 5,45 m van de zuidgevel. De voorste 5,4 m van de zuidgevel volgt de BAG-grens met het buurpand, 1,11 m binnen de zuidgevel;
  - goot langs beide zijgevels: 0,3 m overstek op een kraag van 45°, aan de zuidkant pas achter het buurpand;
  - voorgevel, symmetrisch om de nok:
    - de ingezwenkte rand loopt van 7,6 tot 8,8 m boven het modelmaaiveld;
    - daarboven twee treden van 1 m breed en een middenstuk van 0,9 m dat 0,2 m boven de nok uitkomt;
    - hoekpijlers van 0,65 m die 0,3 m vóór de gevel staan; de noordelijke staat ook 0,25 m buiten de noordgevel;
    - pilasters van 0,9 m;
    - een kroonlijst als kraag van 45°;
    - een portaal van 2,4 m breed met een spitse top;
  - de oostgevel van de zaal met een gevelrand 0,2 m boven het dak;
  - lisenen van 0,7 m breed en 0,25 m diep: vier langs de noordgevel en twee langs de zuidgevel aan de tuin;
  - aanbouw van 6,3 bij 12,9 m (BAG) onder een lessenaarsdak dat 0,107 m per meter naar het oosten afloopt.
- Gevelreliëf als blinde nissen van 0,35 m met een spitse top van 45°. In het echt zijn het rondbogen, maar op 1:1000 is dat niet te onderscheiden:
  - voorgevel: de deur in het portaal, twee rondboogvensters en het halfronde venster in de top;
  - zaal: vier vensters in de noordgevel en twee in de zuidgevel aan de tuin;
  - aanbouw: een deur in de noordgevel.

Geschat uit foto's en aannames:
- alle maten van de voorgevel (zwenk, treden, pijlers, pilasters, kroonlijst, portaal en vensters), van frontale foto's op Reliwiki, geschaald op de gevelbreedte;
- de breedte van de voorgevel: op foto's is die symmetrisch om de deur en de top, maar de BAG geeft de zuidelijkste 1,11 m aan het buurpand. Daarom staat de zuidelijke hoekpijler 0,8 m dichter bij het midden dan de noordelijke;
- de steek van de vensters en lisenen langs de noordgevel (3,8 m);
- de twee vensters in de zuidgevel (die gevel staat niet op foto);
- de deur van de aanbouw. Van de aanbouw zijn alleen de vorm en de hoogtes uit de BAG, de 3D BAG en het AHN bekend.

Weggelaten:
- de krullen naast de treden, de kantelen op de top, de jaartalsteen, de tekststeen, de tandlijst onder de kroonlijst en de omlijstingen van de vensters (minder dan 0,9 m of minder dan 0,3 m reliëf);
- de dakgoten en de hekken voor de kerk.

- Printbestanden: `vrije-evangelische-gemeente-winschoten-1-1000.stl` en `vrije-evangelische-gemeente-winschoten-1-100.stl`.
- BAG-pand: 1895100000003777.
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult 1,9 % bij, en per doorsnede minder dan 3 %;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (51 tegen 52 PDOK-gebouwen in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren 0,32 tot 0,84 m boven de voet (mediaan 0,60).
- [Controle op de kaart](http://localhost:3000/kaart/53.14143/7.03532/200/1x1/0).
- Bronnen:
  - [OpenStreetMap](https://www.openstreetmap.org/way/194936126);
  - [Reliwiki](https://reliwiki.nl/index.php/Winschoten,_Liefkensdwarsstraat_8_-_Vrije_Evangelische_Gemeente), met foto's van de voorgevel en de noordgevel;
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1895100000003777) en de BAG-WFS;
  - AHN (PDOK WCS) en de PDOK-luchtfoto.
