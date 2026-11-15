# St. Joriskerk (Westerlee)

Bakstenen zaalkerk in Westerlee (gemeente Oldambt), gebouwd in 1776 als vervanging van een middeleeuwse kerk met een vrijstaande klokkenstoel. Kerk en toren zijn in hetzelfde jaar gebouwd; dat staat op de gevelsteen boven de toreningang. De langsgevels hebben lisenen. In de 19e eeuw is de toren verhoogd. De kerk staat sinds 2007 leeg en is sinds 2010 van de Stichting Sint Joriskerk Westerlee. Het gebouw is geen rijksmonument.

Hoogtes (NAP):
- maaiveld +1,95 m (AHN-DTM: zuidkant 1,95 tot 2,05 m, noordkant 2,05 tot 2,15 m, westkant 1,8 tot 1,9 m, oostkant 1,9 tot 2,0 m);
- muur tot +8,37 m, bakgoot tot +8,6 m;
- nok +14,45 m (3D BAG 14,50; AHN 14,2 tot 14,4);
- wolfeinden vanaf +10,52 m (3D BAG);
- toren: versnijding op +12,4 m, daklijst +14,85 tot +15,55 m, tentdak tot +20,3 m, lantaarn tot +21,7 m, spitsje tot +24,0 m (AHN-piek 23,8; 3D BAG 24,22).

- Oorsprong RD 261694,0 / 573999,0, ongeveer het midden van het schip. De X-as wijst langs de nok naar het oosten (`xAxis` [0,96288, 0,269928], 15,66° vanaf oost). Dat is het gemiddelde van de BAG-langsgevels: de zuidgevel staat op 15,54°, de noordgevel op 15,78°. De toren staat naar -X. Het modelmaaiveld ligt op NAP +1,95 m en de voet 0,45 m daaronder.
- De dertien `groundSamplePoints` liggen 0,75 m buiten de langsgevels (0,45 m buiten de lisenen), voor de oostgevel, voor de westgevel van de toren en naast de toren.
- Onderdelen (één gesloten solid, `building:kerk`):
  - schip van 22,9 bij 10,1 m met de BAG-contour, inclusief de afgeschuinde noordwesthoek;
  - zadeldak van 50° met de nok midden boven de gevels, en aan beide kopse kanten een wolfeind vanaf NAP +10,52 m met dezelfde helling. Daaronder staat een trapeziumvormige kopgevel;
  - bakgoten langs beide langsgevels, 0,3 m uit de muur, met een onderkant van 45°;
  - lisenen van 0,6 m breed en 0,3 m diep op de hoeken en tussen de vier traveeën, tot in de goot;
  - westtoren van 4,28 m in het vierkant, met een versnijding van 0,2 m onder 45° op NAP +12,4 m. Daarboven staat de verhoogde bovenbouw van 3,88 m;
  - een daklijst die 0,56 m uitkraagt, met een onderkant van 47°;
  - een tentdak met uitgezwenkte voet: eerst 45°, daarboven 71° (3D BAG 71 tot 72°);
  - een lantaarn van 1,1 m met een lijst, en een vierzijdig spitsje;
  - het ingangsportaal in de noordgevel van de toren: een hoofdgestel van 3,0 m breed, 0,25 m uit de muur met een onderkant van 45°, met daarop de gevelsteen van 1,5 m breed en een kap met een punt.
- Gevelreliëf als blinde nissen van 0,25 tot 0,4 m. De rondbogen hebben een punt onder 45° en de plafonds lopen onder 45° de muur in:
  - langsgevels: vier rondboogvensters van 1,3 m per kant, van 1,7 tot 5,0 m boven het maaiveld;
  - noordwesthoek: een oculus van 0,8 m in de schuine gevel;
  - toren: de rondboogdeur van 1,6 m in de noordgevel en galmgaten van 1,0 m in alle vier de gevels van de bovenbouw (in de noordgevel staat de wijzerplaat ervoor). Verder kleine vensters van 0,8 m: in de noordgevel boven het portaal, halverwege de zuidgevel en onderin de westgevel.

Geschat uit foto's en aannames:
- het westelijke wolfeind is gelijk aan het oostelijke genomen. Het AHN tussen de toren en u -8 past erbij (NAP 12,4 tot 13,5 m), maar de 3D BAG ziet daar alleen een stukje schilddak naast de toren;
- de toren is 4,28 m in het vierkant en loopt tot u -10,28. De BAG geeft alleen de breedte, het AHN de oostkant van de daklijst;
- de versnijding (hoogte en 0,2 m diepte), de daklijst, de uitgezwenkte voet van het tentdak, de lantaarn en het spitsje: van foto's uit het noordwesten en zuiden, geschaald op de AHN-hoogtes. De lantaarn is in werkelijkheid open, met een windvaan op het spitsje;
- de plaats en maten van vensters, lisenen, deur, portaal en oculus (foto's op 17 tot 27 px/m). De vensters staan midden in vier gelijke traveeën, aan de noordkant gelijk met de zuidkant;
- de bakgoot: hoogte en uitsteek uit het AHN langs de zuidgevel en uit de foto's.

Weggelaten:
- de schoorstenen op de nok, de wijzerplaten, de vazen naast de gevelsteen, de muurankers en de regenpijpen (minder dan 0,9 m);
- de open galmgaten van de lantaarn: nissen van 0,4 m in een lantaarn van 1,1 m zouden in de export worden opgevuld;
- de voet van de afgeschuinde noordwesthoek, die naast de toreningang als lage steunbeer uitsteekt (minder dan 0,9 m);
- het hek, de grafmonumenten en de zerken op het kerkhof (geen gebouw).

- Printbestanden: `st-joriskerk-westerlee-1-100.stl` en `st-joriskerk-westerlee-1-1000.stl`.
- BAG-pand: 1895100000014333 (schip en toren).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij, ook per doorsnede;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (17 tegen 18 PDOK-gebouwen in de uitsnede); de buurpanden steken niet boven het model uit;
  - het PDOK-maaiveld ligt binnen de muren 0,37 tot 0,68 m boven de voet (mediaan 0,50).
- [Controle op de kaart](http://localhost:3000/kaart/53.14211/6.98174/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Kerk_van_Westerlee): bouwjaar, lisenen en verhoging van de toren;
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Westerlee,_Groningen), waaronder de RCE-opnamen van de noordwest- en zuidkant en van de toreningang;
  - [OpenStreetMap](https://www.openstreetmap.org/way/184612936);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1895100000014333);
  - het AHN (PDOK WCS) en de PDOK-luchtfoto.
