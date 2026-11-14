# Got Tjark (Schiermonnikoog)

Got Tjark, de Grote Kerk aan het Ds. H.W. Hundlingiuspad 8 in Schiermonnikoog, is de voormalige hervormde kerk. Het is een rechtgesloten zaalkerk uit 1866 met boven de westgevel een geveltoren met naaldspits, en ze staat op het kerkhof. Ze heeft geen monumentstatus. Kerk, toren en aanbouw zijn samen één BAG-pand. Ligging en hoofdvorm komen uit de BAG, de 3D BAG (LoD2.2) en het AHN:

- maaiveld NAP +5,05 m (AHN-DTM 5,0 tot 5,1 rond de kerk);
- schip: 21,0 × 11,1 m (BAG), goot NAP +12,64 m, nok NAP +15,82 m, dakhelling 29,8° (AHN 0,57 per m);
- westgevel: verhoogd middendeel met fronton tot NAP +17,0 m;
- toren: kroonlijst NAP +21,0 m (AHN 20,8 tot 21,3), spits tot NAP +26,5 m (AHN-piek 27,1 met de windvaan);
- aanbouw tegen de oostgevel: 1,9 × 3,8 m (BAG), lessenaarsdak van NAP +7,3 naar +6,85 m (3D BAG 7,2 tot 6,8).

- Oorsprong RD 206334,74 / 610600,22 in het midden van het schip op maaiveld. De X-as wijst langs de nok naar het oosten (`xAxis` [0,97856, 0,20604], uit de BAG-langsgevels, die evenwijdig aan de nok in het DSM lopen); de voorgevel met de toren wijst naar -X. De voet ligt 0,3 m onder het modelmaaiveld en `groundOffsetMetres` is -0,55 (zie Controle). De `groundSamplePoints` liggen 0,8 m buiten beide langsgevels, voor de westgevel en naast en achter de aanbouw.
- Onderdelen (één gesloten solid, `building:kerk`):
  - schip onder een zadeldak van 29,8°, met bakgoten van 0,35 m op een kraag van 45° langs de langsgevels;
  - oostgevel als opstaande topgevel, 0,35 m boven de dakvlakken, met een pinakel van 0,9 m op de top;
  - lage aanbouw met lessenaarsdak midden tegen de oostgevel;
  - westgevel met een verhoogd middendeel van 5,2 m breed dat boven de dakschilden uitkomt, een fronton van 29,8° en een kroonlijst op een kraag van 45°;
  - geveltoren van 2,7 × 2,8 m achter het fronton, met een kroonlijst op een kraag van 45°, een vierzijdige overgang naar een achtzijdige naaldspits.
- Gevelreliëf als blinde nissen van 0,35 m diep, met een spitse top van 45°:
  - langsgevels: drie rondboogvensters (1,3 × 3,75 m) tussen een blinde oost- en westtravee, met een deur onder het oostelijke venster, aan beide kanten gelijk;
  - oostgevel: twee hoge rondboogvensters en een oculus in de top, en de deur van de aanbouw;
  - westgevel: de ingang, een groot rondboogvenster erboven, aan weerszijden een rondboogvenster en een venster op de begane grond, en de wijzerplaat in het verhoogde middendeel;
  - toren: een galmgat in elke zijde en wijzerplaten in de noord- en zuidzijde.

Geschat met foto's en aannames:

- de plaats van de vensters langs het schip, met een perspectiefpassing op een schuine foto vanaf het noordoosten en voor beide langsgevels gelijk gehouden;
- de maten en hoogtes van vensters, deuren, oculi, galmgaten en wijzerplaten (foto's van Reliwiki en Commons van het westen, zuidwesten, noordoosten en zuidoosten);
- de breedte en hoogte van het verhoogde middendeel en het fronton, uit een frontale foto met de goot en de torenkroonlijst uit het AHN als maat;
- de torenmaat en de plaats van de toren achter het fronton (AHN 2,5 tot 3 m), het aantal zijden van de spits (foto) en de pinakel op de oostgevel.

Weggelaten:

- de windvaan en de bol op de spits;
- de tandlijst langs de oostgevel, de witte banden en de plint;
- de regenpijpen en de daklijsten op de westgevel;
- de grafstenen en de hagen.

Die zijn alle kleiner dan 0,9 m of vlak.

- Printbestanden: `got-tjark-schiermonnikoog-1-100.stl` en `got-tjark-schiermonnikoog-1-1000.stl`.
- BAG-pand: 0088100000138242 (kerk, toren en aanbouw in één pand).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij (0,5 mm³ op 2341 mm³);
  - het PDOK-pand verdwijnt met de landmarkmodellen aan;
  - met `groundOffsetMetres` -0,3 lag het PDOK-maaiveld binnen de muren maar 0,35 m boven de voet (dit vlakke kerkhof krijgt in de export vrijwel geen maaiveldverhoging); met -0,55 is dat 0,56 tot 0,65 m (mediaan 0,60).
- [Controle op de kaart](http://localhost:3000/kaart/53.47910/6.16040/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Grote_Kerk_(Schiermonnikoog));
  - [Reliwiki](https://reliwiki.nl/index.php/Schiermonnikoog,_Ds._H.W._Hundlingiuspad_8_-_Got_Tjark_(%3D_Grote_Kerk));
  - foto's op [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Grote_Kerk,_Schiermonnikoog);
  - [OpenStreetMap](https://www.openstreetmap.org/way/270501253);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0088100000138242);
  - AHN (PDOK WCS) en de PDOK-luchtfoto.
