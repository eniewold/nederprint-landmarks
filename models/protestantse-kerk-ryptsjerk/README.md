# Protestantse Kerk (Ryptsjerk)

Protestantse kerk aan de Slachtedijk 1 in Ryptsjerk (Rijperkerk, rijksmonument 35677). Het is een zaalkerk uit 1757 met een driezijdig gesloten koor en een ingebouwde westtoren met een ingesnoerde spits, en ze staat op een kerkhof. Kerk en toren zijn samen één BAG-pand. Ligging en hoofdvorm komen uit de BAG, de 3D BAG (LoD2.2) en het AHN:

- maaiveld circa NAP +1,5 m (AHN-DTM 1,3 tot 1,9 rond de kerk);
- schip: dakrand NAP +7,35 m, nok NAP +14,2 m, dakhelling 55° (AHN-vlakfit 1,40 en 1,43 per m);
- oostsluiting: de nok loopt tot 9,8 m van de oorsprong en de drie schilden lopen van daar naar de goten, met 60° voor de schuine zijden (3D BAG 59 tot 61°) en 64° voor de oostzijde;
- toren: kroonlijst NAP +17,3 m (3D BAG 17,2 tot 17,7), spits tot NAP +24,4 m.

- Oorsprong RD 190485,00 / 581847,97 op de nok, boven het midden van het schip. De X-as wijst naar het oosten langs de nok (`xAxis` [1, 0]), want de BAG-langsgevels liggen precies oost-west. De nok en de toren liggen in het AHN-DSM 0,3 m zuidelijker dan het midden van de BAG-contour, en het model volgt het AHN. De voet ligt 0,3 m onder het modelmaaiveld en `groundOffsetMetres` is -0,3. De `groundSamplePoints` liggen 0,7 tot 1 m buiten beide langsgevels, de oostsluiting en de westgevel.
- Onderdelen (één gesloten solid, `building:kerk`):
  - schip van 24 × 9,1 m (gevels) onder een zadeldak van 55°;
  - driezijdige oostsluiting onder drie steilere schilden die samenkomen op het eind van de nok;
  - bakgoten van 0,3 m op een kraag van 45° langs de langsgevels en de sluiting;
  - westelijke topgevel met een opstaande rand langs de dakvlakken;
  - ingebouwde westtoren van 3,7 × 3,7 m die 0,6 m uit de westgevel springt, met een witte kroonlijst op een kraag van 45°;
  - ingesnoerde spits: een vierzijdige voet van 38° vanaf de kroonlijst, daarboven een vierzijdige naald van 1,2 m breed.
- Gevelreliëf als blinde nissen van 0,35 m diep, met een spitse top van 50°:
  - langsgevels: van west naar oost twee rondboogvensters, een oculus, een rondboogvenster en een oculus (vensters 1,2 × 3,4 m, oculi 0,9 m als achthoek);
  - zuidgevel: de deur naast de toren met een oculus erboven;
  - oostsluiting: in de twee schuine zijden een hoog venster met de deur eronder (1,5 m breed), in de oostzijde een rondboogvenster;
  - westgevel: de deur in de toren met een oculus erboven en een deur in het noordelijke deel van de topgevel;
  - toren: een galmgat (0,8 × 1,65 m) in elke zijde.

Geschat met foto's en aannames:

- de maten en hoogtes van galmgaten, vensters, oculi en deuren (RCE-foto's en foto's op Commons van het zuiden, zuidoosten, noordoosten, zuidwesten en noordwesten);
- de plaats van de vensters langs het schip, uit schuine foto's verdeeld en voor beide langsgevels gelijk gehouden;
- de spits: de hoogte van de voet en de top en de breedte van de naald, uit een telefoto vanaf het zuiden met de nok en de kroonlijst als maat;
- de torenmaat van 3,7 m: de BAG en het DSM geven met de kroonlijst 4,0 tot 4,2 m.

Weggelaten:

- de wijzerplaten op de west- en zuidgevel van de toren;
- de windvanen op de toren en het eind van de nok;
- het dakraam en de ontluchtingspijp in het schipdak;
- de gootklossen op de hoeken van de topgevel, de muurankers en de regenpijpen;
- de grafstenen en de hagen.

Die zijn alle kleiner dan 0,9 m of vlak.

- Printbestanden: `protestantse-kerk-ryptsjerk-1-100.stl` en `protestantse-kerk-ryptsjerk-1-1000.stl`.
- BAG-pand: 0737100000024537 (kerk en toren in één pand).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan;
  - het PDOK-maaiveld ligt binnen de muren 0,38 tot 0,88 m boven de voet (mediaan 0,55).
- [Controle op de kaart](http://localhost:3000/kaart/53.22207/5.91850/200/1x1/0).
- Bronnen:
  - [Reliwiki](https://reliwiki.nl/index.php/Ryptsjerk,_Slachtedijk_1_-_Protestantse_Kerk);
  - [Wikipedia](https://nl.wikipedia.org/wiki/Kerk_van_Rijperkerk);
  - [Rijksmonumentenregister 35677](https://monumentenregister.cultureelerfgoed.nl/monumenten/35677);
  - foto's op [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Kerk,_Ryptsjerk), waaronder de RCE-opnamen;
  - [OpenStreetMap](https://www.openstreetmap.org/way/277419726);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0737100000024537);
  - AHN (PDOK WCS) en de PDOK-luchtfoto.
