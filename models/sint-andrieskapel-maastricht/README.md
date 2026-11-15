# Sint-Andrieskapel (Maastricht)

Voormalige kloosterkapel van het Sint-Andriesklooster aan de Andriespoort 11 in het Sphinxkwartier in Maastricht. Een eenbeukige laatgotische kapel van mergel uit circa 1435 (gewijd 1471) met een driezijdig gesloten koor in het oosten, getrapte steunberen en een steil leien zadeldak. Het klooster werd in 1796 opgeheven; de kapel werd daarna atelier, van 1982 tot 2016 archiefdepot en is sinds de restauratie en verbouwing van 2018 (René Holten en Jos Nijssen, Victor de Stuersprijs 2019) atelier, galerie en woning. Rijksmonument 26645 (kapel met kloostervleugel). De opdracht noemde 1734 als bouwjaar; dat is het bouwjaar van het BAG-pand van de kloostervleugel ernaast, de kapel staat in de BAG op 1450.

Hoogtes (NAP):
- maaiveld +46,4 m in de tuin ten noorden (AHN-DTM), +46,8 tot +46,9 m op het pleintje voor de westgevel; modelmaaiveld +46,4 m;
- goten +56,8 m, nok +64,2 m (3D BAG; AHN-DSM +64,1 m), dakhelling 58°; schild over het koor van 64° (schuine zijden) en 68° (oostzijde) naar de nok;
- westgevel: gevelrand 0,45 m boven het dakvlak (top +64,65 m), bakstenen onderzone tot +54,6 m;
- steunberen: sprongen op +50,6 en +53,3 m, top +56,0 m met topgeveltje; overhoekse steunbeer op de noordwesthoek tot +54,6 m.

- Oorsprong RD 176185,503 / 318314,435, midden tussen de langsgevels. De X-as wijst langs de nok van west naar het koor (`xAxis` [0,995805, -0,091502], -5,25° ten opzichte van de RD-x-as; uit de BAG-gevels, gecontroleerd met de nok in het AHN-DSM), Y naar het noorden.
- `groundOffsetMetres` -0,3 en twaalf `groundSamplePoints` 0,6 tot 1 m buiten de noordgevel (tussen de steunberen), de zuidgevel, de westgevel en het koor; de laagste, in de tuin ten noorden, bepaalt de voet.
- Onderdelen (één gesloten solid, `building:kerk`, genus 0):
  - schip van 22,55 bij 9,23 m en koor als 3/8-sluiting (zijden van 3,86 m) onder één dak: zadeldak met een veelhoekig schild over het koor, overstek van 0,3 m op een kraag van 45°;
  - westelijke topgevel met opstaande gevelrand en schouderstukken op goothoogte, en een bakstenen onderzone van 0,3 m dik met een waterlijst van 45°;
  - getrapte steunberen (drie stukken met waterlijsten en een topgeveltje): vijf tussensteunberen in de noordgevel, drie in het oostelijke deel van de zuidgevel, één op elke aansluiting van het koor, twee op de hoeken van de oostzijde van het koor, een zware op de zuidwesthoek en een overhoekse op de noordwesthoek.
- Gevelreliëf als blinde nissen van 0,35 tot 0,6 m diep (plafond onder 45°):
  - noordgevel: per travee boven een rechthoekig venster en beneden een getoogd venster (zes traveeën);
  - zuidgevel: rechthoekige vensters in de drie oostelijke traveeën en de rondboogdeur bij de zuidwesthoek;
  - koor: een hoog dichtgezet spitsboogvenster in elke zijde;
  - westgevel: twee spitsboogvensters in de topgevel en de hoge entree in de onderzone.

Geschat uit foto's en aannames:
- de hoogtes van de sprongen en topjes van de steunberen, hun uitsprong (1,2/0,9/0,6 m) en de vensters: van foto's van het noorden en noordoosten, geschaald op de goothoogte; de plaats van de steunberen uit verhogingen in het AHN-DSM net buiten de gevel en de 3D BAG, gelijkgetrokken tot traveeën van 3,5 m;
- de westgevel (gevelrand, schouderstukken, vensters, entree, onderzone): van frontale foto's van het westen en een foto van het zuidwesten;
- de koorvensters: aangenomen als dichtgezette spitsboogvensters in alle drie de zijden (dichtgezette delen op foto's van het noordoosten en zuidoosten).

Weggelaten:
- de kloostervleugel tegen de zuidgevel: een eigen BAG-pand (0935100000017508) dat de PDOK-reconstructie houdt;
- het kruis/de windwijzer op het koorschild, het pinakeltje op de westgevel en de kleine kraagstenen langs de gevelrand (kleiner dan 0,9 m);
- dakgoten, regenpijpen, het dakraam in het noordvlak en de tuinmuren.

- Printbestanden: `sint-andrieskapel-maastricht-1-1000.stl` en `sint-andrieskapel-maastricht-1-100.stl`.
- BAG-pand: 0935100000017559 (kapel).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult boven de onderkant niets bij (minder dan 3 % in volume en doorsneden);
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (56 tegen 57 PDOK-gebouwen in de uitsnede); de PDOK-reconstructie had het zadeldak en het koorschild, maar geen steunberen, gevelrand, overstek of vensters;
  - het PDOK-maaiveld ligt binnen de muren in de mediaan 0,52 m boven de voet (min 0,31, max 1,08).
- [Controle op de kaart](http://localhost:3000/kaart/50.85427/5.68806/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Sint-Andrieskapel_(Maastricht)): geschiedenis, restauraties, gevels;
  - [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/26645);
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint-Andrieskapel_(Maastricht)), van het noorden, noordoosten, westen, zuidwesten en zuiden, en de RCE-opnamen;
  - [OpenStreetMap](https://www.openstreetmap.org/way/276240217) en [Wikidata](https://www.wikidata.org/wiki/Q16918005);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000017559): dakvlakken, nok en goten;
  - de BAG-WFS, het AHN (PDOK WCS, dsm_05m en dtm_05m) en de PDOK-luchtfoto.
