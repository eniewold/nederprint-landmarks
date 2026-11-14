# Vrije Evangelische Gemeente (Oude Pekela)

De kerk van de Vrije Evangelische Gemeente aan de Hendrik Westerstraat 191 in Oude Pekela (gemeente Pekela, Groningen) is een bakstenen zaalkerk uit 1890. De tuitgevel staat naar de straat (westzuidwest). Die gevel heeft schouderstukken op de hoeken, een gevelrand die boven het dak uitsteekt en een middenrisaliet tussen twee lisenen. In het risaliet zitten de spitsboogdeur en een smal spitsboogvenster, met een groot spitsboogvenster aan weerszijden. De zaal heeft een zadeldak met een schild aan de achterkant. Achter de noordoostelijke helft van de zaal staat een smallere vleugel onder een zadeldak dat haaks op de zaal staat, en daarachter een platte aanbouw.

Hoogtes (NAP):
- maaiveld +1,5 m (AHN-DTM rondom de kerk 1,4 tot 1,7; 3D BAG 1,32);
- goot van de zaal op de muur +6,33 m, nok +10,45 m (AHN-DSM 10,4 tot 10,5; 3D BAG 10,43 tot 10,50);
- top van het middenrisaliet +10,95 m;
- goot van de vleugel +5,19 m, nok +8,05 m (AHN-DSM 7,7 tot 8,1; 3D BAG 8,11);
- platte aanbouw +4,75 m (3D BAG en AHN-DSM).

- Oorsprong RD 263223,145 / 569337,382, in de zaal bij de vleugel. De X-as wijst langs de zuidgevel, van de voorgevel naar achteren (`xAxis` [0,91472, 0,40410], 23,8° boven oost, uit de BAG-zuidgevel en de nokrichting in de 3D BAG); de voorgevel staat aan -X. Het modelmaaiveld ligt op NAP +1,5 m, de voet 0,3 m daaronder, met `groundOffsetMetres` -0,4. De tien `groundSamplePoints` liggen 0,7 m buiten de gevels: twee langs de zuidgevel, twee langs de noordgevel, twee voor de voorgevel, twee langs de oostgevel, één langs de westgevel van de vleugel en één langs de westgevel van de aanbouw.
- Onderdelen (één gesloten solid, `building:kerk`):
  - zaal van 14,52 bij 8,58 m (BAG-contour) onder een zadeldak van 44° (3D BAG 43,2° en 44,8°), met een schild van 53° aan de oostkant; de nok houdt op bij 11,4 m van de voorgevel, waar ook in het AHN-DSM het schild begint;
  - voorgevel: een gevelrand die 0,3 m boven het dak uitsteekt en 0,45 m dik is, schouderstukken van 0,6 m op beide hoeken, en een middenrisaliet van 2,2 m breed dat 0,3 m vooruit staat en waarvan de rand nog 0,2 m hoger opgaat;
  - goot langs de zijgevels en het schild: 0,3 m overstek op een kraag van 45°;
  - vleugel van 5,1 bij 9,9 m (BAG) onder een zadeldak van 48° (3D BAG 47,5° en 49,2°), haaks op de zaal; het dak snijdt het dak van de zaal in een kilgoot, en de noordkant is een tuitgevel boven de aanbouw; goot aan beide zijden 0,3 m op een kraag van 45°;
  - platte aanbouw achter de vleugel (BAG-contour, 3,25 m hoog).
- Gevelreliëf als blinde nissen van 0,3 tot 0,35 m met een spitse top van 45°:
  - voorgevel: de spitsboogdeur en het smalle spitsboogvenster in het risaliet, en de twee grote spitsboogvensters ernaast;
  - zaal: drie hoge spitsboogvensters in de noordgevel (tot de vleugel) en vijf in de zuidgevel.

Geschat uit foto's en aannames:
- de maten van de gevelrand, de schouderstukken, het risaliet, de deur en de vensters van de voorgevel (Commons-foto's uit 2017 en 2020, geschaald op de gevelbreedte van 8,58 m);
- de zijvensters: drie in de noordgevel staan op foto, de vijf in de zuidgevel zijn aangenomen op dezelfde steek omdat die gevel achter struiken en de buren schuilgaat;
- de vleugel en de aanbouw: alleen vorm en hoogtes uit de BAG, de 3D BAG en het AHN, want er zijn geen foto's van de achterkant; daarom hebben ze geen vensternissen;
- de overstek van de goot (0,3 m).

Weggelaten:
- het lichtkruis op de voorgevel en de bol op de top van de gevel (dunner dan 0,9 m);
- de zonnepanelen op het zuidelijke dakvlak, de dakgoten, de hemelwaterafvoeren, de stoep en de sokkel (minder dan 0,3 m reliëf).

- Printbestanden: `vrije-evangelische-gemeente-oude-pekela-1-1000.stl` en `vrije-evangelische-gemeente-oude-pekela-1-100.stl`.
- BAG-pand: 0765100000003179.
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult niets bij, ook niet per doorsnede;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (26 tegen 27 PDOK-gebouwen in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren 0,41 tot 0,84 m boven de voet (mediaan 0,59).
- [Controle op de kaart](http://localhost:3000/kaart/53.09995/7.00307/200/1x1/0).
- Bronnen:
  - [OpenStreetMap](https://www.openstreetmap.org/way/285636148);
  - [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Vrije_Evangelische_Gemeente_(Oude_Pekela)), met foto's van de voorgevel en de noordgevel;
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0765100000003179) en de BAG-WFS;
  - AHN (PDOK WCS) en de PDOK-luchtfoto.
