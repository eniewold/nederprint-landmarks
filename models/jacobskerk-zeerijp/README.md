# Jacobuskerk (Zeerijp)

Romanogotische kruiskerk in Zeerijp (gemeente Eemsdelta), met een vrijstaande klokkentoren. De kloosterlingen van Feldwerd begonnen eind 13e eeuw met de bouw, naar het voorbeeld van de kloosterkerk van Aduard. Rond 1350 was de kerk klaar en sindsdien is ze weinig veranderd. Ze is eenbeukig, met een schip van drie traveeën, een dwarsschip, een rechte koortravee en een vijfzijdige koorsluiting. Aan schip en koor staan tweemaal versneden steunberen. Na de Reformatie kwam aan de westgevel een aanbouw met lessenaarsdak, eerst het schooltje van het dorp en later de consistorie. De toren staat overhoeks ten noordoosten van de kerk. Hij is in de 15e of 16e eeuw gebouwd en in 1608 hersteld. Na een storm in 1833 kreeg hij een stomp tentdak met een open klokkoepeltje.

Hoogtes (NAP):
- maaiveld +2,5 m (AHN-DTM: noord 2,50 tot 2,61 m, oost 2,65 tot 2,67 m, zuid 2,2 tot 2,5 m; aan de westkant loopt de kerkheuvel af naar de gracht, 1,9 tot 2,4 m);
- goot van schip, dwarsschip en koor +16,3 m, waar het dakvlak de muur snijdt (AHN 15,9 tot 16,1 m net buiten de muur);
- nok van schip en koor +22,9 m (AHN 22,7 tot 22,9 m; 3D BAG 22,94 m), nok van het dwarsschip +22,45 m (AHN 22,3 tot 22,5 m);
- lessenaarsdak van de aanbouw van +13,85 m tegen de westgevel tot +9,2 m;
- toren: muren tot +26,3 m (AHN-dakvoet 26,2 tot 26,4 m), tentdak tot +34,4 m (3D BAG-dakmaximum 34,2 m), klokkoepeltje tot +35,1 m, knop en windvaan tot +36,8 m (AHN-DSM 36,7 m).

- Oorsprong RD 246230,495 / 596395,072, het midden van de viering. De X-as wijst langs de nok naar het oosten (`xAxis` [0,985996, 0,166769], 9,6° vanaf oost). Dat komt uit de BAG-langsgevels (9,5° tot 9,8°) en de nokken in het AHN. Het modelmaaiveld ligt op NAP +2,5 m en de voet 0,45 m daaronder.
- De elf `groundSamplePoints` liggen 0,75 m buiten de langsgevels van schip en koor, voor beide dwarsarmen, voor de koorsluiting en bij de westhoeken van het schip. Voor de aanbouw liggen geen punten, want daar loopt de kerkheuvel al af naar de gracht.
- Onderdelen (twee gesloten solids):
  - `building:kerk`:
    - schip en koor van 10,8 m breed onder één zadeldak van 50,7° (1,22 per m), met de nok 0,85 m ten zuiden van de BAG-as;
    - de koorsluiting als halve tienhoek, met vijf schildvlakken van dezelfde helling en dezelfde goothoogte;
    - een dwarsschip van 10,2 bij 19,2 m met een zadeldak van 1,2 per m;
    - topgevels van 0,7 m dik die 0,25 m boven het dak uitsteken (beide dwarsarmen en de westgevel);
    - bakgoten langs alle langsmuren, 0,35 m uit de muur, met een onderkant van 45°;
    - steunberen in drie treden (0,9, 0,6 en 0,35 m) met kappen onder 45°: tussen de traveeën van het schip en bij de westhoeken. In twee treden (0,7 en 0,4 m) aan beide kanten van het koor en radiaal op de vier hoeken van de sluiting;
    - een omlijsting van 2,9 m breed en 0,35 m uit de muur rond het noordportaal, de hoofdingang aan de straat;
    - de westelijke aanbouw van 4,3 bij 5,3 m met een lessenaarsdak van 1,1 per m en een goot.
  - `building:toren`: een vierkant van 8,97 m, 47,6° gedraaid ten opzichte van de kerk. De onderste geleding loopt tot 11,8 m, met een waterlijst onder 45°; de bovenste geleding staat 0,2 m terug. Verder een kroonlijst van 0,4 m met een onderkant van 45°, een tentdak van 60° (1,72 per m), het klokkoepeltje als blok van 1,3 m met een uitkragende kap onder 45°, en knop en windvaan als naald.
- Gevelreliëf als blinde nissen van 0,3 tot 1,0 m diep. Rondbogen hebben een punt onder 45°, spitsbogen schouders op 1,5 keer de halve breedte; de plafonds lopen onder 45° de muur in:
  - schip: per travee een spitsboogvenster van 1,5 m aan beide kanten, en in de westelijke travee aan beide kanten een rondboogdeur;
  - koor: een spitsboogvenster per kant en een in elk van de vijf zijden van de sluiting;
  - dwarsschip, noord- en zuidgevel: een breed spitsboogvenster van 2,2 m boven de rondboogdeur, en in de top zeven spitsboognissen tussen lisenen, aflopend naar de zijkanten;
  - dwarsschip, westzijden: een spitsboogvenster, en aan de noordarm een oculus als ronde nis met kegel onder 45°. Oostzijden: een rondboogvenster;
  - westgevel: een hoge spitsboognis boven het lessenaarsdak;
  - aanbouw: een deur en een klein venster aan de noordkant, twee rondboogvensters aan de westkant en een aan de zuidkant;
  - toren: aan beide ingangszijden (westnoordwest en oostzuidoost) een hoge spitsboognis van 3,6 m met daarin de spitsbogige doorgang (als nis van 1,0 m diep) en twee kleine vensters, en daarboven drie galmgaten. Aan de andere zijden twee kleine vensters en twee galmgaten.

Geschat uit foto's en aannames:
- de hoogte van de waterlijst van de toren (11,8 m) en de maten van de torennissen en het klokkoepeltje. Ze komen van een foto vanuit het noordwesten en zijn geschaald op de BAG-breedte en de AHN-hoogtes;
- welke torenzijden de ingangen hebben (westnoordwest en oostzuidoost). Dat is afgeleid uit foto's vanuit het noordwesten en het zuidoosten;
- de plaats en maten van vensters, deuren, steunberen en gevelnissen, van foto's van de noord-, zuid- en westzijde. De steunberen aan het schip staan niet in de BAG-contour; hun diepte en treden zijn geschat;
- de vensters in de westzijde van de zuidelijke dwarsarm en in de zuidzijde van de aanbouw staan niet op de gebruikte foto's. Ze zijn gespiegeld naar de noordkant en naar Wikipedia ("spitsboogvensters in de noord-, west- en zuidgevel");
- de wanden staan op de BAG-maten. De doorgang onder de toren is een nis en geen echte doorgang, zodat het model een genus 0 houdt;
- de toren hangt volgens Wikipedia scheef door bodemdaling. In het AHN ligt het dak circa 0,25 m uit het BAG-midden; de toren staat in het model recht.

Weggelaten:
- de wijzerplaat van het uurwerk, de gedenksteen van 1608, het siermetselwerk en de muizentand in de topgevels, de regenpijpen en de muurankers (minder dan 0,3 m reliëf);
- de open zijden van het klokkoepeltje (de stijlen zijn smaller dan 0,9 m);
- het hek, het baarhuisje, de grafzerken en de gracht rond het kerkhof (geen deel van de kerk; het maaiveld komt uit PDOK).

- Printbestanden: `jacobskerk-zeerijp-1-100.stl` en `jacobskerk-zeerijp-1-1000.stl` (kerk en toren als twee losse delen).
- BAG-panden: 0024100000148672 (kerk) en 0024100000148726 (toren).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult niets bij (volumeverhouding 1,0000 voor kerk en toren), ook per doorsnede;
  - beide PDOK-panden verdwijnen met de landmarkmodellen aan (11 tegen 13 PDOK-gebouwen in de uitsnede). Het dichtstbijzijnde andere pand (0024100000148729) staat circa 5 m ten oosten van de toren en blijft in de renders op zijn eigen hoogte;
  - het PDOK-maaiveld ligt binnen de muren 0,20 tot 0,82 m boven de voet (mediaan 0,75).
- [Controle op de kaart](http://localhost:3000/kaart/53.34615/6.75699/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Jacobuskerk_(Zeerijp)): bouwgeschiedenis, opbouw, gevels, aanbouw en toren;
  - foto's op Wikimedia Commons, onder meer [vanuit het westen](https://commons.wikimedia.org/wiki/File:Jacobuskerk_vanuit_westen.jpg) en [de zuidgevel (RCE)](https://commons.wikimedia.org/wiki/File:Overzicht_zuidgevel_met_zicht_op_het_kerkhof_-_Zeerijp_-_20374168_-_RCE.jpg);
  - [OpenStreetMap](https://www.openstreetmap.org/way/50985959);
  - 3D BAG voor [de kerk](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0024100000148672) en [de toren](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0024100000148726);
  - het AHN (PDOK WCS) en de PDOK-luchtfoto.
