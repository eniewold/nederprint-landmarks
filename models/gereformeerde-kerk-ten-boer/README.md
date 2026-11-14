# Gereformeerde Kerk (Ten Boer)

Gereformeerde kerk aan de Wigboldstraat 3 in Ten Boer (gemeente Groningen), Reliwiki 01236, geen monumentstatus. Het is een eclectische zaalkerk met een dakruiter uit 1896. In 1934 is de kerk vergroot; die vleugel is in 1980 gesloopt en vervangen door een grotere, platte aanbouw. Het interieur is in 1980-1981 vernieuwd. Kerk en aanbouw vormen samen één BAG-pand.

De voorgevel staat naar het zuidwesten, naar de Wigboldstraat. Hij heeft een getrapte fries, een roosvenster en hoekpijlers met pinakels. Vlak achter de top van die gevel staat de dakruiter. De aanbouw ligt langs de zuidoostgevel en achter het schip.

Hoogtes (NAP):
- maaiveld +0,5 m (AHN-DTM 0,42 tot 0,59 rond de kerk);
- goot van het schip +7,6 m, nok +12,27 m (3D BAG; AHN-DSM 12,2);
- pinakels op de hoekpijlers tot +10,5 m;
- dakruiter: voet tot +12,95 m, balustrade tot +13,8 m, lantaarn tot +14,75 m, kroonlijst tot +15,3 m, spits tot +19,3 m (AHN-DSM max 19,3);
- aanbouw: platte daken op +3,57, +4,12, +5,08 en +5,12 m, goot van de schuine dakranden +3,45 m.

- Oorsprong RD 242096,40 / 588621,81, in het midden van de voorgevel. De X-as wijst langs de nok naar het noordoosten (`xAxis` [0,698415, 0,715693], 45,7° vanaf oost, uit de BAG-gevels en de nok in de 3D BAG). De voorgevel staat naar -X. Het modelmaaiveld ligt op NAP +0,5 m en de voet 0,5 m daaronder. De twaalf `groundSamplePoints` liggen 0,6 tot 0,9 m buiten de voorgevel, de noordwestgevel, de aanbouw en de achterkant.
- Onderdelen (één gesloten solid, `building:kerk`):
  - schip van 22,87 bij 11,78 m onder een zadeldak van 38,4°, met achter een schild van 46,7° en voor een topgevel;
  - bakgoten van 0,35 m langs beide langsgevels, met een onderkant van 45°;
  - hoekpijlers van 0,9 m aan de voorgevel, tot NAP +9,0 m en met een vierzijdige pinakel;
  - zes lisenen van 0,5 m breed en 0,25 m diep langs de noordwestgevel;
  - dakruiter:
    - vierkante voet van 2,2 m;
    - plaat van 2,5 m met een onderkant van 45°;
    - de balustrade als dichte rand;
    - lantaarn van 1,9 m met rondboogopeningen als nissen;
    - kroonlijst van 2,4 m;
    - achtzijdige spits met een uitzwenkende voet;
  - aanbouw van 1980, met de contouren en dakhoogtes uit de BAG en de 3D BAG:
    - een strook langs de zuidoostgevel met een plat dak en schuine dakranden van 38,5° naar de straat en naar het zuidoosten;
    - het blok in de zuidoosthoek;
    - een plat dak achter het schip, met een lagere strook met een V-vormige inham;
    - een lichtkap van 1,5 bij 1,2 m op het dak.
- Gevelreliëf als blinde nissen van 0,3 m. Rondbogen hebben een punt onder 45° en de plafonds lopen onder 45° de muur in:
  - voorgevel: een rondboogdeur van 1,7 m, twee hoge rondboogvensters van 1,45 m en een ronde nis voor het roosvenster van 1,9 m;
  - noordwestgevel: zes smalle rondboogvensters van 0,9 m tussen de lisenen;
  - dakruiter: aan elke kant een rondboogopening van de lantaarn.

Geschat uit foto's en aannames:
- de maten en hoogtes van de deur, de vensters en het roosvenster in de voorgevel. Ze komen uit een foto recht van voren, geschaald op de BAG-breedte van 11,78 m;
- de verdeling van de noordwestgevel in zes traveeën en de maten van de vensters en lisenen daar (schuine foto's);
- de pinakels: in werkelijkheid circa 0,7 m breed, hier 0,9 m;
- de maten en hoogtes van de dakruiter. Ze komen uit de foto van voren en de RCE-foto, geijkt op de nok, en zijn gecontroleerd tegen het AHN-maximum;
- het aantal zijden van de spits.

Weggelaten:
- de getrapte fries langs de topgevel, de lisenen, de driehoekige velden en de gedenksteen in de voorgevel (minder dan 0,3 m reliëf);
- de opengewerkte balustrade (als dichte rand gemodelleerd), de bol en de windvaan op de spits, en de naalden op de pinakels (kleiner dan 0,9 m);
- de lichtkoepels op de platte daken van de aanbouw (lager dan 0,9 m);
- vensters in de zuidoostgevel boven de aanbouw en in de gevels van de aanbouw: daarvan zijn geen foto's gevonden.

- Printbestanden: `gereformeerde-kerk-ten-boer-1-100.stl` en `gereformeerde-kerk-ten-boer-1-1000.stl`.
- BAG-pand: 0009100007678862 (schip, dakruiter en aanbouw).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij, ook per doorsnede;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (25 tegen 26 PDOK-gebouwen in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren 0,36 tot 0,62 m boven de voet van het model (mediaan 0,57).
- [Controle op de kaart](http://localhost:3000/kaart/53.27717/6.69322/200/1x1/0).
- Bronnen:
  - [Reliwiki](https://reliwiki.nl/index.php/Ten_Boer,_Wigboldstraat_3_-_Gereformeerde_Kerk): gegevens, geschiedenis en foto's van de voorgevel en de noordwestgevel;
  - [RCE-foto op Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Overzicht_noordwestgevel_met_dakruiter_-_Ten_Boer_-_20364889_-_RCE.jpg);
  - [OpenStreetMap](https://www.openstreetmap.org/way/52798893);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0009100007678862);
  - het AHN (PDOK WCS) en de PDOK-luchtfoto.
