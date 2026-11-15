# Sint-Remigiuskerk (Klimmen)

Rooms-katholieke parochiekerk op het hoogste punt van Klimmen (gemeente Voerendaal, Limburg), aan het Vrijthof, rijksmonument 37911. Volgens het register een vroeg-romaans schip met een eenvoudige 14e-eeuwse westtoren van mergel en een koorpartij en zijbeuken uit 1904-1908 (uitbreiding naar plannen van Jos. Cuypers). De sacristie achter de apsis stamt uit het begin van de 19e eeuw. De kerk ligt op een verhoging met het kerkhof eromheen; aan de oostkant staat ze boven de weg naar Termaar en Ransdaal, achter een keermuur van ruim 4 m.

Hoogtes (NAP):
- maaiveld op de kerkheuvel +136,3 m bij de apsis, +136,7 m aan de noordkant, +137,4 m voor de toren; de straat aan de oostkant +132,1 tot +132,5 m; modelmaaiveld +136,3 m;
- toren: goot +156,85 m, top van het tentdak +161,75 m (zonder kruis); cordonlijst ongeveer +153,7 m;
- schip: goten +145,55 m, nok +151,13 m, dakhelling 50°; zijbeuken: +142,9 en +142,6 m tegen het schip, +140,5 en +140,35 m aan de buitenmuur;
- dwarsschip: goten +145,75 m, nok +149,8 m; koor: goten +145,15 m, nok +149,8 m;
- apsis: goot +142,95 m, top van de halve kegel +147,8 m; traptoren: schacht tot +146,2 m, kegel tot +150,0 m;
- aanbouwen naast het koor +142,5 tot +140,45 m, aanbouw bij de toren +140,35 tot +138,9 m, tussenlid +139,8 m;
- sacristie: goot +141,0 m, top van het tentdak +143,75 m; platte aanbouw ernaast +138,65 m.

- Oorsprong RD 190091,955 / 320913,819, op de as van het schip onder de nok van het dwarsschip. De X-as wijst langs de nok van de toren naar de apsis (`xAxis` [0,869495, 0,493942], 29,6° boven de RD-x-as; uit de BAG-gevels en de 3D BAG-dakvlakken), Y naar het noordwesten. Het modelmaaiveld ligt op NAP +136,3 m.
- `groundOffsetMetres` -0,45 en tien `groundSamplePoints` 0,6 tot 1 m buiten de toren, beide zijbeuken, de kopgevels van het dwarsschip, de noordelijke aanbouw en de apsis, allemaal op het vlakke deel van de kerkheuvel. Ten zuidoosten van het dwarsschip laat het PDOK-terrein de heuvel al naar de straat aflopen (2 tot 3 m lager dan het AHN-DTM); een punt daar liet het model in de eerste controle 2,5 m wegzakken.
- De muren lopen tot 3 m onder het modelmaaiveld door, de sacristie en haar platte aanbouw tot NAP +132,0 m (straatniveau). Zo zweeft het model niet boven het aflopende PDOK-terrein en staat de straatgevel van de sacristie op de weg; onder de kerkheuvel is dat deel onzichtbaar. De STL's om los te printen zijn 0,5 m onder het modelmaaiveld vlak afgesneden.
- Onderdelen (één gesloten solid, `building:kerk`, genus 0):
  - westtoren van 6,4 bij 7,55 m met een rondboogfries als lijst onder de goot, een cordonlijst en een tentdak van 50 tot 55°;
  - lage aanbouw met lessenaarsdak tegen de zuidgevel van de toren;
  - schip van 9,4 m breed onder een zadeldak met kroonlijsten op een kraag van 45° en één dakkapel op elk dakvlak;
  - zijbeuken van 4,6 tot 4,85 m onder lessenaarsdaken aan beide kanten;
  - dwarsschip van 7,9 bij 23,9 m met topgevels;
  - koor van 7,8 m breed met een halfronde apsis (straal 3,9 m) onder een halve kegel;
  - ronde traptoren (straal 1,75 m) in de hoek van het noordelijke dwarsschip en het koor, met lijst en steil kegeldak;
  - lage aanbouwen met lessenaarsdaken aan beide kanten van het koor;
  - plat tussenlid achter de apsis, de sacristie onder een tentdak en haar platte aanbouw aan de zuidkant.
- Gevelreliëf als blinde nissen van 0,25 tot 0,45 m diep (plafond onder 45°):
  - lichtbeuk: vijf rondboogvensters per kant; zijbeuken: vier vensters per kant en een rondboogdeur bij de toren aan de noordkant;
  - kopgevels van het dwarsschip: twee rondboogvensters en een venster in de top; westmuren van het dwarsschip: een venster;
  - apsis: twee rondboogvensters; traptoren: twee smalle vensters;
  - toren: twee galmgaten naast elkaar op elke zijde boven de cordonlijst en een venster in de westgevel;
  - sacristie: twee vensters per verdieping in de oostgevel en twee in de noordgevel.

Geschat uit foto's en aannames:
- de hoogte van de cordonlijst en de galmgaten van de toren: uit een foto van het zuidwesten, geschaald op de goothoogte uit het AHN;
- de traptoren: plaats en straal uit de BAG en de luchtfoto, schachthoogte van foto's, de top uit de AHN-piek (+149,2 m op 0,5 m uit het hart) en foto's;
- de apsis: middelpunt en straal uit de BAG-boog en de 3D BAG-dakvlakken (het tussenlid verbergt de noordelijke helft);
- de plaats en het aantal vensters, deuren en dakkapellen: van foto's van het noorden, zuidwesten en oosten;
- de onderkant van de sacristie aan de straatkant: van foto's van de oostkant en het AHN-DTM van de straat.

Weggelaten:
- kruis op de toren en de traptoren, de wijzerplaten, het kleine afdak bij de noordbeuk, de lisenen van de zijbeuken en de glazen luifel bij de toren (kleiner dan 0,9 m of minder dan 0,3 m reliëf);
- de pastorie ten zuiden van de kerk (eigen BAG-pand 0986100000492785, geen deel van de kerk);
- de kerkhofmuur, de keermuur aan de straat, de hekpijlers en de graven (terrein, geen deel van het gebouw).

- Printbestanden: `sint-remigiuskerk-klimmen-1-1000.stl` en `sint-remigiuskerk-klimmen-1-100.stl`.
- BAG-pand: 0986100000492784 (toren, schip, zijbeuken, dwarsschip, koor, apsis, traptoren, aanbouwen en sacristie in één pand).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult boven de onderkant niets bij (minder dan 3 % in volume en doorsneden);
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (22 tegen 23 PDOK-gebouwen in de uitsnede); de PDOK-reconstructie had geen tentdak op de toren, geen apsis, traptoren of dakkapellen en blokkige aanbouwen;
  - het PDOK-maaiveld ligt binnen de muren in de mediaan 0,55 m boven de voet (max 1,16 voor de toren; min -3,4 aan de straatkant van de sacristie en ten zuidoosten van het dwarsschip, waar de muren doorlopen tot onder het terrein).
- [Controle op de kaart](http://localhost:3000/kaart/50.87692/5.88574/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Sint-Remigiuskerk_(Klimmen)): ligging, opbouw en bouwgeschiedenis;
  - [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/37911): datering van schip, toren, koorpartij en zijbeuken;
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint-Remigiuskerk_(Klimmen)), van het noorden, zuidwesten, westen en oosten, en de RCE-opnamen;
  - [Wikidata](https://www.wikidata.org/wiki/Q2868663) en [OpenStreetMap](https://www.openstreetmap.org/way/276833848);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0986100000492784): dakvlakken, hellingen, nokken en goten;
  - de BAG-WFS, het AHN (PDOK WCS, dsm_05m en dtm_05m) en de PDOK-luchtfoto.
