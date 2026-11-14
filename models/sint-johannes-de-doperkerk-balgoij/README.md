# Sint-Johannes de Doperkerk (Balgoij)

Rooms-katholieke kerk aan de Boomsestraat 2 in Balgoij, gemeente Wijchen. Ontwerp van J. van der Valk, gebouwd in 1912-1914; de pastorie ernaast (Boomsestraat 4) is van dezelfde architect. In mei 1940 mislukte een poging om de toren op te blazen. De schade aan de kerk werd in 1941-1942 hersteld onder leiding van J.G. Deur. Het is een kruiskerk op een sterk centraliserende plattegrond met een vergrote viering in de vorm van een onregelmatige achthoek, met een absis aan de koorzijde. De toren met tentdak staat links naast de voorgevel. Maaiveld NAP +9,5 m (AHN-DTM rondom 9,4 tot 9,9; 3D BAG 9,37). Hoogtes:
- goot van de westarm NAP +14,5 m, goot van de absis NAP +15,85 m, goot van het koor NAP +18,3 m;
- nok van het voorhuis NAP +21,1 m, nok van de absis NAP +20,5 m, nokken van de armen NAP +23,1 m;
- top van de vieringslantaarn NAP +27,7 m, top van de traptoren NAP +29,9 m;
- kroonlijst van de toren NAP +35,0 m, top van het tentdak NAP +40,6 m.

- Oorsprong RD 177528,09 / 421522,55 op het hart van de viering, waar de vier nokken samenkomen. De X-as loopt langs de nokken van west- en oostarm naar het oosten, 10,33° linksom van RD-oost (`xAxis` [0,98379, 0,17932]): de richting van de gevels in de BAG en van de nokken in de 3D BAG. De voet ligt 0,3 m onder het modelmaaiveld, `groundOffsetMetres` -0,3. `groundSamplePoints` liggen 0,7 tot 1 m buiten de muren: voor het voorhuis, langs de zuidgevel van de westarm, bij de zuidarm, de zuidoosthoek, de absis, de sacristie, de entree en de beide doopkapellen. Bij de gang naar de pastorie liggen er geen.
- Onderdelen (één gesloten solid, `building:kerk`):
  - vier armen met zadeldaken van 49°, alle met de nok op NAP +23,1:
    - de westarm is 14,9 m breed;
    - het westvlak van de noord- en zuidarm loopt door tot een lage goot boven de aanbouwen;
    - het koor is 7,9 m breed en heeft een oostgevel boven het lagere absisdak;
  - de achthoekige viering met vier schuine dakvlakken van 39° tussen de armen, met de goot boven de kilgoten en aan de zuidoostzijde een afgeschuinde gevel, en een achtkante glazen lantaarn op een kraag met een achtzijdig tentdak;
  - de absis met vijf zijden en een eigen, lager dak;
  - het voorhuis met de hoofdingang: zadeldak lager dan de westarm, groot venster boven de deur, twee penanten naast de deur en hoekpenanten met een afzaat van 45°;
  - de voormalige doopkapel met halfronde sluiting op de noordwesthoek, onder het doorlopende dakvlak van de westarm;
  - de veelhoekige doopkapel tussen westarm en toren, met een schilddak;
  - de sacristie: een plat gedeelte en een schilddak;
  - de entree en keuken ten noorden van de noordarm, met een zadeldak en een wolfeind;
  - de gang naar de pastorie met een zadeldak;
  - de vierkante toren:
    - per gevel drie velden tussen lisenen, 0,25 m terugliggend;
    - in de bovenste zone galmgaten en de wijzerplaat als nissen;
    - vensters en een deur in de noord- en westgevel;
    - een kroonlijst op een kraag van 45° en een tentdak met vier vlakken;
  - de ronde traptoren tegen de oostgevel van de toren, met een achtzijdige spits.
- Gevelreliëf als blinde nissen, de gewelfde met een spitse top en de rechthoekige met een plafond van 45°:
  - een rond venster in de noord- en de zuidgevel en twee vensters in de zuidgevel;
  - een venster per absiszijde en een in de afgeschuinde zuidoostgevel;
  - kleine vensters in de langsgevels van de westarm, de sacristie en de entree.

Geschat met foto's en aannames:
- de traptoren: maat en plaats komen uit de AHN-DSM-cellen tegen de toren (top 29,4) en een foto vanuit het noordoosten;
- de lantaarn: hoogte en breedte komen uit de foto's en de 3D BAG;
- de vensters en de deur: maten en plaatsen komen uit de foto's, geschaald op de goot- en nokhoogtes uit het AHN;
- de zuidgevel: daarvan is geen foto gevonden, dus zijn rond venster en twee vensters aangenomen naar het voorbeeld van de noordgevel;
- de lisenen en galmgaten van de toren: hun indeling komt uit twee foto's;
- de daken van de sacristie en de doopkapel: de 3D BAG is daar rommelig, dus zijn het vereenvoudigde schilddaken op de AHN-hoogtes.

Weggelaten:
- de kruisen op de topgevels, en de bol en het kruis op de torenspits;
- de muizentanden langs de dakranden van de topgevels, het boogfries onder de kroonlijst en de witte windveren, die alle kleiner zijn dan 0,9 m;
- de roeden van de lantaarn en de glas-in-loodvensters;
- de pastorie (apart BAG-pand 0296100000001326) en de Mariakapel.

- Printbestanden: `sint-johannes-de-doperkerk-balgoij-1-100.stl` en `sint-johannes-de-doperkerk-balgoij-1-1000.stl`.
- BAG-pand: 0296100000001325 (kerk, toren, sacristie, entree en gang in één pand).
- Controle:
  - Een 1:1000-export met ondersteuning van 45° vult 0,01 % bij, ook per doorsnede minder dan 3 %.
  - Met de landmarkmodellen aan verdwijnt het PDOK-pand.
  - Het PDOK-maaiveld ligt binnen de muren 0,41 tot 0,77 m boven de voet (mediaan 0,53).
- [Controle op de kaart](http://localhost:3000/kaart/51.78189/5.71364/200/1x1/0).
- Bronnen:
  - [Monumentenbeschrijving (DBNL)](https://www.dbnl.org/tekst/sten009monu05_01/sten009monu05_01_0024.php);
  - [Kerkenpaspoort van de parochie De Twaalf Apostelen (2022)](https://detwaalfapostelen.nl/wp-content/uploads/2022/12/Paspoort-Johannes-de-Doper-kerk-Balgoij-221110.pdf), met plattegrond en binnenmaten;
  - de foto's in [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint-Johannes_de_Doperkerk,_Balgoij);
  - [OpenStreetMap](https://www.openstreetmap.org/way/294364902);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0296100000001325) en de BAG-WFS;
  - AHN (PDOK WCS) en de PDOK-luchtfoto.
