# Hervormde Kerk (Noordhorn)

De hervormde kerk aan het Torenpad 1 in Noordhorn (gemeente Westerkwartier, Groningen) is rijksmonument 41089. Het is een eenbeukige kerk uit de 13e eeuw op een enigszins verhoogd kerkhof, met een rechte koorsluiting. De bakstenen zaal staat onder een steil zadeldak met pannen. De oostgevel is een topgevel met hoeklisenen, twee rondboogvensters en in de top drie wit gepleisterde spaarvelden. In de noordgevel staan lisenen en smalle rondboogvensters, in de zuidgevel grotere rondboogvensters. Aan de westkant staat een forse onversneden toren uit 1765 met een hoge ingesnoerde naaldspits: een lage vierzijdige voet die overgaat in een achtkante naald. De kerk is in 2002 tot 2004 gerestaureerd.

Hoogtes (NAP):
- maaiveld +5,30 m (AHN-DTM rondom de kerk 5,3 tot 5,4);
- goot van de zaal +10,95 m (AHN-DSM 10,9 tot 11,1, 3D BAG 10,95);
- nok +17,2 m (AHN 16,9 tot 17,2, 3D BAG 17,22);
- goot van de toren +24,2 m (AHN 24,4 tot 25,2 vlak achter de goot);
- voet van de naald +26,3 m;
- top van de naald +42,3 m (AHN-DSM 42,3 in het midden; het kruis met windvaan reikt tot circa +44 m).

- Oorsprong RD 222309,727 / 586525,265, midden in de zaal. De X-as wijst langs de nok naar het oosten, de toren ligt aan -X (`xAxis` [0,996666, 0,081591], +4,68° vanaf oost, uit de BAG-langsgevels). Het modelmaaiveld ligt op NAP +5,30 m, de voet 0,3 m daaronder, met `groundOffsetMetres` -0,55. De tien `groundSamplePoints` liggen 0,7 tot 0,9 m buiten de gevels: drie langs elke langsgevel, twee voor de oostgevel en twee voor de toren.
- Onderdelen (één gesloten solid, `building:kerk`):
  - zaal van 27,2 bij 9,84 m onder een zadeldak van 51,8° (3D BAG 51,3 en 51,9°), met een rechte topgevel aan de oostkant. De westmuur ligt achter de toren;
  - goot langs beide langsgevels als kraag van 45° tot 0,3 m buiten de muur;
  - hoeklisenen van 0,9 m aan de oostgevel en drie lisenen van 0,9 m in de noordgevel;
  - toren van 6,63 bij 6,68 m tot de goot op NAP +24,2 m, met een kroonlijst als kraag van 45°, 0,2 m uit;
  - ingesnoerde spits: een vierzijdige voet van de goot tot NAP +26,3 m, die overgaat in een achtkant met een apothema van 1,65 m, en een achtkante naald tot NAP +42,3 m.
- Gevelreliëf als blinde nissen. Rondbogen zijn uitgevoerd als spitse top van 50°, de spaarvelden met een bovenkant van 50° naar binnen:
  - zuidgevel: ingang bij de toren, vijf rondboogvensters van 1,3 m en een blinde rondboog;
  - noordgevel: vier smalle rondboogvensters van 0,8 m tussen de lisenen en een ingang bij de toren;
  - oostgevel: twee rondboogvensters van 1,0 m en drie spaarvelden in de top, het middelste hoger;
  - toren: een galmgat in elke zijde onder de goot.

Geschat uit foto's en aannames:
- de hoogte van de voet en de breedte van de naald (foto 1939 en foto's van Reliwiki, gecontroleerd tegen het AHN-DSM);
- het aantal, de plaats en de maten van de vensters, ingangen en lisenen in de langsgevels. Op de foto's zijn alleen delen van de gevels te zien;
- de maten van de spaarvelden en de oostvensters (frontale foto's van de oostgevel);
- de westmuur van de zaal op u -1,2 m over de hele breedte (BAG alleen aan de noordkant, AHN-dak ook aan de zuidkant).

Weggelaten:
- het kruis met windvaan, het dakkapelletje op de voet van de spits en de schoorsteenpijp op de oostgevel (dunner dan 0,9 m);
- de wijzerplaat, de smalle lichtspleten in de toren, de muurankers en het ventilatiegat in de oostgevel (minder dan 0,3 m reliëf of kleiner dan 0,9 m);
- de vlechtingen langs de oostgevel.

- Printbestanden: `hervormde-kerk-noordhorn-1-100.stl` en `hervormde-kerk-noordhorn-1-1000.stl`.
- BAG-pand: 0056100000001024 (zaal en toren).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij, ook per doorsnede;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (40 tegen 41 PDOK-gebouwen in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren 0,57 tot 0,72 m boven de voet (mediaan 0,62).
- [Controle op de kaart](http://localhost:3000/kaart/53.26103/6.39585/200/1x1/0).
- Bronnen:
  - [Reliwiki](https://reliwiki.nl/index.php/Noordhorn,_Torenpad_1_-_Hervormde_Kerk), met de foto's van de exterieur;
  - [Rijksmonumentenregister 41089](https://monumentenregister.cultureelerfgoed.nl/monumenten/41089);
  - [OpenStreetMap](https://www.openstreetmap.org/way/278912666);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0056100000001024);
  - AHN (PDOK WCS) en de PDOK-luchtfoto.
