# Sint-Martinuskerk (Gronsveld)

Rooms-katholieke parochiekerk in Gronsveld (gemeente Eijsden-Margraten, Limburg), rijksmonument 34698, op een licht verhoogd kerkhof met een keermuur aan de doorgaande weg. De mergelstenen toren is 13e-eeuws en werd in de 15e of 16e eeuw verhoogd; hij staat tussen het koor en de noordelijke transeptarm en draagt een ingesnoerde spits. Het driezijdig gesloten laatgotische koor is 16e-eeuws en werd in 1705-1711 verhoogd. Het eenbeukige schip werd in 1690-1699 in classicistische stijl herbouwd, met mergelstenen pilasters en een westgevel met fronton; het dwarspand is in 1711 voltooid. De sacristie in de hoek van het koor en de zuidarm is van 1787-1789. De gevels zijn van baksteen en mergel in speklagen, de daken van leien.

Hoogtes (NAP):
- maaiveld +59,75 m op het plein voor de westgevel tot +60,3 m aan de oostkant; modelmaaiveld +60,0 m (3D BAG 59,66);
- schip, dwarspand en koor: één nokhoogte van +76,9 m (AHN 76,8–77,0);
- schip en dwarspand: goot +71,45 m (3D BAG 71,3–71,6), dakhelling 45° (schip) en 49° (dwarspand, ook de schilden op de armen);
- koor: goot +72,1 m, dakhelling 50°, schilden van de sluiting 56°;
- sacristie: goot +63,7 m, knik van het mansardedak +66,1 m, top +67,3 m tegen het koor;
- toren: muren tot +80,3 m, dakvoet met overstek +80,75 m (AHN 80,7), overgang naar de achtkante naald +83,3 m, top van de naald +99,3 m (het hoogste AHN-punt, +101,0 m, is het kruis).

- Oorsprong RD 179152 / 313650, op de lengteas van het schip vlak voor de viering. De X-as wijst langs de nok van de westgevel naar het koor (`xAxis` [0,975149, 0,221548], 12,8° vanaf oost; de BAG-langsmuren van het schip staan op 12,7°, de 3D BAG-dakvlakken op azimut -13 en 167), Y naar het noorden. Het modelmaaiveld ligt op NAP +60,0 m, de vlakke onderkant 0,4 m daaronder.
- `groundOffsetMetres` +0,1 en twaalf `groundSamplePoints` 0,6 tot 1 m buiten de westgevel, beide langsgevels van het schip, de kop- en westgevels van de armen, de sacristie, de koorsluiting en de toren. Het laagste punt is het plein voor de westgevel; het kerkhof rond de kerk ligt tot 0,5 m hoger. Het midden van de sacristie is vermeden: daar ligt een kelderhals op NAP +58,0 m.
- Onderdelen (één gesloten solid, `building:kerk`, genus 0):
  - schip van 10,85 m breed en twee traveeën lang onder een zadeldak, met pilasters op de hoeken en tussen de traveeën en een kroonlijst op een kraag van 45°;
  - westgevel met vier pilasters en een fronton dat 0,3 m voor de gevel en boven het dak uitsteekt;
  - dwarspand van 9,5 m breed met armen die 4 m buiten het schip steken, onder schilden, met hoekpilasters en kroonlijsten;
  - koor van 8 m breed met een driezijdige sluiting, onder een zadeldak met schilden, met een kroonlijst;
  - toren van 6,7 bij 7,1 m met een plint, een dakvoet met 0,45 m overstek op een kraag van 45°, een vierkante voet die overgaat in een achtkante naald;
  - sacristie onder een mansardedak met drie dakkapellen;
  - schoorsteen op de nok van de zuidarm.
- Gevelreliëf als blinde nissen van 0,3 m diep (plafond onder 45°):
  - schip: twee rondboogvensters per zijde;
  - dwarspand: twee rondboogvensters in de kopgevel van elke arm en één in de westgevel van elke arm;
  - koor: een rondboogvenster in elke zijde van de sluiting;
  - westgevel: deur met rechte omlijsting, beeldnis erboven, liggend ovaal venster in het fronton;
  - toren: twee galmgaten op elke zijde van de klokverdieping, twee vensters in de middengeleding (niet aan de koor- en dwarspandzijde), één venster onderin de noordgevel;
  - sacristie: twee vensters in de zuidgevel en een deur in de oostgevel.

Geschat uit foto's en aannames:
- de torenmuren: uit de dakvoet in het AHN-DSM min een overstek van 0,45 m; de BAG-contour van de toren ligt aan de oostkant 0,9 m buiten de dakvoet en is daarom niet gevolgd;
- de overgang van de vierkante voet naar de naald en het aantal zijden van de naald (acht): uit de knik in het AHN-profiel en foto's; de top uit de helling van de naald in het AHN;
- de plaats van de oostgevel en de schuine zijden van de sluiting: uit de BAG-contour, symmetrisch gemaakt om de nok;
- de hoogte van de sacristiemuren en de dakkapellen: uit de 3D BAG-vlakken en een foto van het zuidoosten;
- de maten en plaatsen van de vensters, nissen, pilasters en galmgaten: van foto's van alle kanten (RCE en Commons), deels achter bomen.

Weggelaten:
- de wijzerplaten, het kruis en de haan, de omlijstingen van de vensters, de vleugelstukken van de beeldnis en de regenpijpen (kleiner dan 0,9 m of minder dan 0,3 m reliëf);
- de speklagen (alleen kleur);
- de keermuur van het kerkhof, de hekpijlers, de grafkruisen en het Heilig Hartbeeld (terrein, geen deel van het gebouw).

- Printbestanden: `sint-martinuskerk-gronsveld-1-1000.stl` en `sint-martinuskerk-gronsveld-1-100.stl`.
- BAG-pand: 0905100000012515 (toren, schip, dwarspand, koor en sacristie in één pand). Geen ander pand raakt het model.
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult boven de onderkant niets bij;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (30 tegen 31 PDOK-gebouwen in de uitsnede); de PDOK-reconstructie had een blokvormige toren zonder spits;
  - het PDOK-maaiveld ligt binnen de muren in de mediaan 0,75 m boven de voet (min 0,48, max 0,96).
- [Controle op de kaart](http://localhost:3000/kaart/50.81224/5.72987/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Sint-Martinuskerk_(Gronsveld)): bouwgeschiedenis en opbouw;
  - het [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/34698): toren tussen koor en noordarm, sacristie aan de andere kant van het koor;
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint-Martinuskerk_(Gronsveld)), van alle kanten, waaronder de RCE-foto's;
  - [Wikidata](https://www.wikidata.org/wiki/Q1856005) en [OpenStreetMap](https://www.openstreetmap.org/way/274881604);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0905100000012515): dakvlakken, hellingen, nokken en de sacristie;
  - de BAG-WFS, het AHN (PDOK WCS, dsm_05m en dtm_05m) en de PDOK-luchtfoto.
