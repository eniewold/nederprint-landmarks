# 't Marnehoes (Wehe-den Hoorn)

De voormalige hervormde kerk van Wehe in Wehe-den Hoorn (gemeente Het Hogeland), rijksmonument 24025. De kerk is van de Stichting Oude Groninger Kerken en is sinds 1985 als 't Marnehoes een cultureel centrum. Het schip is een zaalkerk uit het tweede kwart van de 13e eeuw, die in 1880 is bepleisterd. Daarbij kreeg het schip lisenen, rondboogvensters, een bakgoot en een schilddak aan de oostkant. De bakstenen westtoren is jonger en is in 1656 verhoogd met een achtkante bovenbouw op een vierkante onderbouw. De bekroning, een achtkante spits met een uitgebogen voet, is in 1819 en 1912 vernieuwd.

Hoogtes (NAP):
- maaiveld +2,85 m. Langs het schip ligt het AHN-DTM op 2,8 tot 3,1 m, bij de oostgevel op 2,7 tot 2,8 m en voor de toren op 2,6 tot 2,7 m;
- schip: goot +9,45 m (3D BAG 9,3 tot 9,6), nok +14,86 m (AHN-DSM 14,82 tot 14,93);
- toren: kroonlijst van de onderbouw +15,4 m, goot van de spits +20,6 m (3D BAG 20,0 tot 20,9), top van de spits +24,6 m (AHN 24,2 tot 24,6 naast de as). De bol met windvaan reikt tot ongeveer +26,5 m.

- Oorsprong RD 223463,85 / 597441,21, midden op de westgevel van het schip. De X-as wijst langs de nok naar het oosten (`xAxis` [0,999769, 0,02147], 1,23° vanaf oost, uit de BAG-gevels; de nok in het AHN en de 3D BAG loopt evenwijdig). De toren staat naar -X. Het modelmaaiveld ligt op NAP +2,85 m en de voet 0,45 m daaronder.
- De twaalf `groundSamplePoints` liggen 0,8 m buiten de langsgevels, de oostgevel en de flanken van de toren. Voor de westgevel van de toren ligt het pad 0,2 m lager; daar staan bewust geen punten.
- Onderdelen (één gesloten solid, `building:kerk`):
  - schip van 19,84 bij 9,2 m onder een zadeldak van 49,6°, met een schild aan de oostkant (zelfde helling) en een kale topgevel tegen de toren;
  - bakgoot van 0,25 m langs noord-, zuid- en oostgevel, met een onderkant van 45°;
  - lisenen van 0,9 m breed en 0,25 m reliëf op de vier hoeken en één per langsgevel tussen het westelijke en het middelste venster;
  - toren van 4,14 bij 4,38 m met een kroonlijst van 0,2 m (onderkant onder 45°) en hoekpinakels van 0,9 m;
  - schuine overgangen (48°) van de vierkante onderbouw naar de achtkante bovenbouw, die 3,9 m meet tussen de zijden;
  - goot van de spits met 0,3 m overstek (onderkant onder 45°), een uitgebogen voet onder 39° en een achtkante spits.
- Gevelreliëf als blinde nissen van 0,3 tot 0,4 m. Rondbogen hebben een punt onder 45°, spitsbogen schouders op 1,5 keer de halve breedte; de plafonds lopen onder 45° de muur in:
  - schip: drie rondboogvensters van 1,5 m per langsgevel (NAP +4,6 tot +8,0 m) en twee in de oostgevel;
  - noordgevel: de ingang van 1880 met spitsboogomlijsting, als spitsboognis van 1,4 m;
  - toren: de spitsboogingang van 1,2 m in de westgevel, kleine rondboogvensters van 0,7 m (drie boven elkaar in de noord- en zuidgevel, twee in de westgevel) en galmgaten van 0,8 m in de vier hoofdzijden van de achtkant.

Geschat uit foto's en aannames:
- de hoogte van de kroonlijst van de onderbouw en de top van de spits, uit de verhoudingen op de RCE-foto's van noord, zuid en zuidwest, geschaald op de goot van de spits en gecontroleerd tegen het AHN;
- de plaats van de toren: het AHN, de 3D BAG en de luchtfoto zetten hem 0,38 m zuidelijker dan de BAG-contour, en zo staat hij in het model;
- de plaats en maten van vensters, ingang en lisenen in de noordgevel (RCE-foto recht van voren, 56 px/m op de BAG-lengte). De zuidgevel is op de schuine foto's gelijk en is gespiegeld overgenomen;
- de vensters in de oostgevel en de vensters, de ingang en de galmgaten van de toren (schuine foto's);
- de pinakels: in werkelijkheid circa 0,5 m breed, hier 0,9 m.

Weggelaten:
- de bol en windvaan, de wijzerplaat, de muurankers, de gevelsteen en de wapensteen boven de torendeur (minder dan 0,9 m of minder dan 0,3 m reliëf);
- het korte stuk lisene boven de noordingang (0,55 m breed), de schoorsteen op het schip en de plint;
- de grafzerken en de bomen rond de kerk (geen gebouw).

- Printbestanden: `t-marnehoes-wehe-den-hoorn-1-100.stl` en `t-marnehoes-wehe-den-hoorn-1-1000.stl`.
- BAG-pand: 1663100000004646 (toren en schip).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult niet meer dan 3 % bij, ook per doorsnede;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (38 tegen 39 PDOK-gebouwen in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren 0,32 tot 0,65 m boven de voet (mediaan 0,52).
- [Controle op de kaart](http://localhost:3000/kaart/53.35896/6.41564/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Kerk_van_Wehe): bouwgeschiedenis;
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Wehe-den_Hoorn)), waaronder de RCE-opnamen van noord-, zuid-, oost- en zuidwestgevel;
  - [OpenStreetMap](https://www.openstreetmap.org/way/51860169);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1663100000004646);
  - het AHN (PDOK WCS) en de PDOK-luchtfoto.
