# Kluizenarij OLV van de Besloten Tuin (Warfhuizen)

Voormalige hervormde kerk op de noordelijke wierde van Warfhuizen (gemeente Het Hogeland), rijksmonument 24010. De neoclassicistische zaalkerk is in 1858 gebouwd op de plek van de middeleeuwse Liudgerkerk: vijf traveeën met een driezijdige sluiting naar het oosten. De bakstenen westtoren is van 1798. Begin jaren zeventig werd de kerk gesloten. In 2001 kochten katholieken hem en maakten er een kluiskapel van, de kluizenarij Onze Lieve Vrouw van de Besloten Tuin. Sinds 2003 is Warfhuizen een Mariabedevaartsoord.

Hoogtes (NAP):
- maaiveld +4,9 m langs de noordgevel en naast de toren (AHN-DTM 4,8 tot 5,0). Langs de zuidgevel ligt het maaiveld op 5,3 tot 5,6 m, voor de oostgevel op 5,2 tot 5,3 m;
- schip: goot +10,68 m, nok +15,08 m (AHN-DSM, vlakken door beide dakhellingen);
- toren: kroonlijst +17,0 m, top van de spits +23,8 m (zonder de windvaan).

- Oorsprong RD 224102,9 / 595650,15, midden op de westgevel van het schip, waar de toren tegenaan staat. De X-as wijst langs de nok naar het oosten (`xAxis` [0,973976, 0,226651], 13,1° vanaf oost, uit de BAG-langsgevels; de nok in het AHN loopt evenwijdig). De toren staat naar -X. Het modelmaaiveld ligt op NAP +4,9 m en de voet 0,6 m daaronder.
- De twaalf `groundSamplePoints` liggen 0,7 m buiten beide langsgevels (vier per kant), voor de oostgevel en naast de toren.
- Onderdelen (één gesloten solid, `building:kerk`):
  - schip van 20,66 bij 9,24 m met een driezijdige sluiting: schuine zijden onder 45° naar een oostgevel van 3,8 m (BAG);
  - één schilddak over alle zes de dakvlakken met dezelfde helling van 43,6° (AHN-vlakken 43,0 en 44,2°). De nok eindigt in de schilden boven de sluiting; aan de westkant staat een topgevel zonder overstek;
  - overstek met goot van 0,35 m langs de langsgevels en de sluiting, met een onderkant van 45°;
  - lisenen van 0,6 m breed en 0,3 m diep tussen de vijf traveeën van 4,13 m en op alle hoeken;
  - ingangsportaal van 2,1 m breed en 0,3 m diep midden in de oostgevel, met een bovenkant onder 45°;
  - toren van 2,96 bij 3,2 m tot de kroonlijst op +17,0 m;
  - op de toren een vlakke vierkante voet met overstek (onderkant 45°), op elke zijde een wimberg van 1,3 m breed en een achtkante, ingesnoerde spits.
- Gevelreliëf als blinde nissen van 0,3 tot 0,6 m. Rondbogen hebben een punt onder 45° en de plafonds lopen onder 45° de muur in:
  - langsgevels: per travee een rondboogvenster van 1,5 m (NAP +6,85 tot +9,75 m);
  - schuine zijden van de sluiting: rondboogvensters van 1,8 m (NAP +6,9 tot +9,95 m);
  - oostgevel: rondboogdeur van 1,2 m in het portaal en een lunet van 1,3 m erboven;
  - toren: galmgaten van 0,9 m op het zuiden, westen en noorden, en de rondboogdeur van 1,0 m in de westgevel.

Geschat uit foto's en aannames:
- de hoogte van de spits: de top is in het AHN niet te meten (22,8 m op 0,5 m) en is geschat op de RCE-foto vanuit het zuidoosten, geschaald op de goot van het schip;
- de vorm van de torenvoet en de wimbergen, naar een recente foto van de spits;
- de maten en hoogtes van de vensters, de deur, het portaal en de lunet (schuine RCE-foto's);
- de diepte van de lisenen. In werkelijkheid zijn ze ondieper, hier 0,3 m zodat ze op 1:1000 zichtbaar zijn;
- de helling van de schilden boven de sluiting: gelijk aan de langsvlakken genomen. Het DSM is daar onrustig (bomen), maar het profiel langs de nok past.

Weggelaten:
- de wijzerplaten, muurankers, siersmeedwerk en hoekornamenten op de toren, de windvaan en de piek op het schilddak (kleiner dan 0,9 m of minder dan 0,3 m reliëf);
- de plint en de natuurstenen voeten van de lisenen, de regenpijpen en het dakraam (minder dan 0,3 m reliëf of kleiner dan 0,9 m);
- de grafzerken, het hek en de trap met leuning naar de weg (geen gebouw).

- Printbestanden: `kluizenarij-olv-van-de-besloten-tuin-warfhuizen-1-100.stl` en `kluizenarij-olv-van-de-besloten-tuin-warfhuizen-1-1000.stl`.
- BAG-pand: 1663100000004566 (schip en toren).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij, ook per doorsnede;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (38 tegen 39 PDOK-gebouwen in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren 0,32 tot 1,12 m boven de voet (mediaan 0,75).
- [Controle op de kaart](http://localhost:3000/kaart/53.34280/6.42488/200/1x1/0).
- Bronnen:
  - [Wikipedia, Warfhuizen](https://nl.wikipedia.org/wiki/Warfhuizen): bouwgeschiedenis, vijf traveeën met driezijdige sluiting, toren van 1798, kluizenarij;
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Voormalige_Hervormde_Kerk_(Warfhuizen)), waaronder de RCE-opnamen van de zuid-, noord- en noordwestgevel en vanuit het zuidoosten;
  - [OpenStreetMap](https://www.openstreetmap.org/way/276680152);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1663100000004566);
  - het AHN (PDOK WCS) en de PDOK-luchtfoto.
