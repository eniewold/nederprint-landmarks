# Sint-Petrus en Pauluskerk (Schaesberg, Landgraaf)

Rooms-katholieke parochiekerk aan de Kerkstraat in Schaesberg (gemeente Landgraaf, Limburg), geen rijksmonument. De heer van Schaesberg liet het eenbeukige, classicistische schip in 1663-1666 bouwen; in 1698 kwamen er nieuwe gewelven, de bakstenen westtoren en twee kapellen. In 1914 werd het oude koor gesloopt en vervangen door een dwarsschip en koor in dezelfde stijl naar ontwerp van Jan Stuyt; in 1958 kwam er een kapel aan de zuidkant van het koor bij. De BAG geeft voor het hele pand bouwjaar 1900.

Hoogtes (NAP):
- maaiveld +148,3 m bij de toren, +148,6 m langs het schip, +149,0 m aan de straatkant in het oosten; modelmaaiveld +148,3 m;
- toren: goot met hardstenen lijst +170,5 m, knik van de spits +174,0 m, top van de naald +187,6 m (zonder kruis en haan);
- schip: goten +158,85 m, nok +167,75 m, dakhelling 56°;
- dwarsschip: goten +160,2 m, nok +167,8 m; koor: goten +160,1 m, nok +167,8 m; dakruiter tot +177,2 m;
- hoekkapellen bij het schip: goot +155,4 m, top +158,8 m; aanbouwen naast het koor: goot +156,6 m, nok +159,4 m;
- sacristie: goot +153,0 m, nok +158,1 m; portalen: nok +153,2 en +153,3 m; kapel uit 1958: goot +153,1 m, nok +155,5 m.

- Oorsprong RD 199174,873 / 322992,586, op de as van het schip bij de westgevel van de hoekkapellen. De X-as wijst langs de nok van de toren naar het koor (`xAxis` [0,977231, 0,212178], 12,25° boven de RD-x-as; uit de BAG-gevels en de 3D BAG-dakvlakken), Y naar het noorden. Het modelmaaiveld ligt op NAP +148,3 m.
- `groundOffsetMetres` -0,3 en twaalf `groundSamplePoints` 0,6 tot 1 m buiten de toren, beide langsgevels van het schip, de noordelijke dwarsarm, het koor en de kapel uit 1958. De muren lopen tot 0,6 m onder het modelmaaiveld door; de STL's om los te printen zijn op het modelmaaiveld vlak afgesneden.
- Onderdelen (één gesloten solid, `building:kerk`, genus 0):
  - westtoren van 7,4 bij 8,46 m met een lijst op een kraag van 45° onder de goot en een cordonlijst, onder een geknikte spits: een vierkante voet die in een achtkante naald overgaat;
  - schip van 11,86 m breed onder een steil zadeldak met vijf dakkapellen op elk dakvlak en drie steunberen per kant;
  - twee veelhoekige hoekkapellen tussen schip en dwarsschip onder een schilddak;
  - dwarsschip van 11,9 m breed en 27,8 m lang, beide armen driezijdig gesloten onder een schild, met een dakkapel op elke kopgevel en steunberen op de hoeken;
  - koor van 11,5 m breed met driezijdige sluiting onder een schild en steunberen op de hoeken;
  - achtkante dakruiter op de viering met lijst en naaldje;
  - lage aanbouwen met afgewolfd zadeldak tussen de dwarsarmen en het koor;
  - sacristie onder een schilddak aan de noordoostkant;
  - noordportaal (plat met een zadeldakje boven de deur) en zuidportaal met een topgevel;
  - kapel uit 1958 met zadeldak en topgevel naar het zuiden, evenwijdig aan de RD-noordas.
- Gevelreliëf als blinde nissen van 0,3 tot 0,45 m diep (plafond onder 45°):
  - schip: vier hoge rondboogvensters per kant;
  - dwarsarmen: een rondboogvenster in elk vlak van de sluiting; koor: een venster in elke zijmuur boven de aanbouwen en in de drie vlakken van de sluiting;
  - hoekkapellen: een venster in het schuine vlak en in de noord- of zuidmuur;
  - toren: een rondboogig galmgat in elke gevel, een klein venster eronder (niet aan de oostkant) en de westdeur;
  - portalen: de deur in de kopgevel; kapel uit 1958: de deur in de zuidgevel en vijf rondboogvensters in de oostgevel.

Geschat uit foto's en aannames:
- de knik en de breedte van de naald van de torenspits: van foto's van het westen, zuiden en zuidoosten, geschaald op de goothoogte en de topwaarde uit het AHN (het DSM heeft op de steile leien vrijwel geen punten);
- de dakruiter: straal en hoogtes van foto's van het zuidoosten, getoetst aan één AHN-punt (+174,8 m op 0,5 m naast de as);
- de plaats van de dakkapellen uit de luchtfoto (gecorrigeerd voor de scheefstand), het aantal en de plaats van vensters, deuren en steunberen van foto's van het zuiden, zuidwesten en zuidoosten; de noordgevel is gespiegeld;
- de hoogtes van de portalen en de hoekkapellen uit de 3D BAG, waar het AHN-DSM rond de goten onrustig is.

Weggelaten:
- kruis en haan op de toren en de dakruiter, de wijzerplaten, de hoekblokken en speklagen van natuursteen, de dakgoten en regenpijpen (kleiner dan 0,9 m of minder dan 0,3 m reliëf);
- de woonhuizen ten noorden van de kerk (eigen BAG-panden), het oorlogsmonument op het plein en het kerkhof ten westen (terrein, geen deel van het gebouw).

- Printbestanden: `petrus-en-pauluskerk-landgraaf-1-1000.stl` en `petrus-en-pauluskerk-landgraaf-1-100.stl`.
- BAG-pand: 0882100000026825 (toren, schip, kapellen, dwarsschip, koor, aanbouwen, sacristie, portalen en de kapel uit 1958 in één pand).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult boven de onderkant niets bij (minder dan 3 % in volume en doorsneden);
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (20 tegen 21 PDOK-gebouwen in de uitsnede); de PDOK-reconstructie had geen spits op de toren, geen dakruiter, dakkapellen of steunberen en vereenvoudigde de veelhoekige sluitingen;
  - het PDOK-maaiveld ligt binnen de muren in de mediaan 0,68 m boven de voet (min 0,37, max 1,15 aan de oostkant, waar de straat hoger ligt).
- [Controle op de kaart](http://localhost:3000/kaart/50.89500/6.01505/200/1x1/0).
- Bronnen:
  - [Archimon](https://archimon.nl/limburg/schaesbergpetrus.html): bouwgeschiedenis (1663-1666, 1698, 1914 Jan Stuyt, 1958) en foto's;
  - [Religiana](https://religiana.com/node/16726): datering van toren, schip en dwarsarmen;
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Petrus_en_Pauluskerk_(Schaesberg)), van het zuiden, zuidwesten, zuidoosten en noordoosten, en de RCE-opnamen;
  - [OpenStreetMap](https://www.openstreetmap.org/way/283486484);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0882100000026825): dakvlakken, hellingen, nokken en goten;
  - de BAG-WFS, het AHN (PDOK WCS, dsm_05m en dtm_05m) en de PDOK-luchtfoto.
