# Sint-Barbarakerk (Leveroy)

Rooms-katholieke parochiekerk aan de Dorpstraat 2 in Leveroy (gemeente Nederweert, Limburg), geen rijksmonument. De gotische kapel, sinds 1620 parochiekerk, werd in 1839 vervangen door een zaalkerk; in 1923 bouwde Jos Wielders ernaast een kruiskerk in de geest van de Amsterdamse School. Die kerk werd op 15 november 1944 door de terugtrekkende Duitsers opgeblazen. Op de fundamenten bouwde Wielders een nieuwe, iets grotere bakstenen kruiskerk, in gebruik sinds 1949, met een toren aan de zijkant die de ingang bevat. De BAG geeft voor het pand bouwjaar 1850.

Hoogtes (NAP):
- maaiveld +30,1 tot +30,3 m rondom (vlak); modelmaaiveld +30,2 m;
- schip, dwarsschip en koor: goten +38,2 m, nokken +44,65 m (44°);
- noordbeuk onder het doorgeschoten dakvlak: goot +34,4 m; zuidelijke gang: goot +34,4 m, aanzet +35,7 m; hoekaanbouw in het zuidoosten: +34,3 tot +35,8 m;
- apsis: muur +37,3 m, top van de halve kegel ongeveer +42,6 m;
- sacristie: goten +34,3 m, nok +37,45 m; platte verbinding naar de apsis +32,6 m;
- toren: lijst +52,0 m, goot van het tentdak +52,05 m, voet van de naald +54,3 m, top +60,6 m (zonder kruis en haan).

- Oorsprong RD 187029,347 / 362383,369, in het midden van de viering. De X-as wijst langs de nok van het schip van de westgevel naar de apsis (`xAxis` [0,991783, 0,12793], 7,35° boven de RD-x-as; uit de BAG-gevels en de 3D BAG-dakvlakken), Y naar het noorden. Het modelmaaiveld ligt op NAP +30,2 m.
- `groundOffsetMetres` -0,55 en twaalf `groundSamplePoints` 0,6 tot 1 m buiten de westgevel, de noordbeuk, de sacristie, de verbinding, de apsis, de hoekaanbouw, de zuidelijke gang en de toren. Met -0,3 lag het PDOK-maaiveld in de export op één punt net onder de voet. De muren lopen tot 0,6 m onder het modelmaaiveld door; de STL's om los te printen zijn op het modelmaaiveld vlak afgesneden.
- Onderdelen (één gesloten solid, `building:kerk`, genus 0):
  - schip (13,56 m breed), koor en dwarsschip (13,3 m breed, 20,5 m lang) met dezelfde nok en goot, zodat de daken in de viering in vier kilgoten samenkomen; lisenen op de hoeken van de westgevel en de kopgevels;
  - noordbeuk langs schip en noordelijke dwarsarm onder het doorgeschoten dakvlak van het schip, met een knik op de muurlijn;
  - lage gang voor de zuidelijke kopgevel en een aanbouw met lessenaarsdak in de hoek van de zuidarm en het koor;
  - halfronde apsis (straal 5,29 m) met een lijst op een kraag van 45° onder een halve kegel met overstek; de oostgevel van het koor steekt erboven uit;
  - sacristie met zadeldak en topgevel naar het noorden, en de platte verbinding tussen sacristie en apsis;
  - schoorsteen op de top van de noordelijke kopgevel;
  - vierkante toren van 6,9 m in de hoek van schip en zuidarm, met hoeklisenen, een lijst op een kraag van 45°, een tentdak met 0,5 m overstek, een ingesnoerde achtkante naaldspits en vier dakkapelletjes aan de voet van de naald.
- Gevelreliëf als blinde nissen van 0,3 tot 0,45 m diep (plafond onder 45°):
  - westgevel: drie rondboogvensters (het middelste hoger) in de topgevel, drie kleine vensters eronder; zuidelijke kopgevel: drie rondboogvensters boven de gang; noordelijke kopgevel: twee;
  - westelijke travee van het schip: een hoog venster aan elke kant;
  - noordbeuk (zeven) en zuidelijke gang (zes): rijen kleine rondboogvensters; hoekaanbouw: twee vensters;
  - apsis: vijf kleine rechthoekige vensters vlak boven het maaiveld;
  - toren: drie galmgaten in elke gevel, een klein venster halverwege en de rondbogige ingang in de zuidgevel;
  - sacristie: deur en twee vensters in de westmuur, twee in de noordgevel en drie in de oostmuur.

Geschat uit foto's en aannames:
- de vorm van de torenbekroning (knik tussen tentdak en naald, breedte van de naald, de dakkapelletjes): van foto's van het zuiden, zuidoosten en noordwesten, geschaald op de lijst en de DSM-piek (+60,5 m); het aantal zijden van de naald (acht) uit de foto's;
- het aantal en de plaats van vensters, deuren en lisenen: van de drie foto's op Commons (zuid, zuidoost, noordwest); de noordgevel van de sacristie en de oostmuur zijn niet goed te zien;
- de hoogte van de platte verbinding en de hoekaanbouw uit de 3D BAG, waar het AHN-DSM door overstekken en bomen onrustig is.

Weggelaten:
- kruis en haan, de wijzerplaten, het keramische Barbarareliëf boven de ingang, de gebogen schouders van de kopgevels, dakgoten en regenpijpen (kleiner dan 0,9 m of minder dan 0,3 m reliëf);
- het Heilig Hartbeeld en het kerkhof met de muur langs de straat (geen deel van het gebouw).

- Printbestanden: `sint-barbarakerk-leveroy-1-1000.stl` en `sint-barbarakerk-leveroy-1-100.stl`.
- BAG-pand: 0946100000201163 (kerk, toren, sacristie en aanbouwen in één pand; er staan geen andere panden tegen de kerk).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult boven de onderkant niets bij (minder dan 3 % in volume en doorsneden);
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (23 tegen 24 PDOK-gebouwen in de uitsnede); de PDOK-reconstructie had een platte toren zonder spits en geen kegeldak op de apsis, vensters of lisenen;
  - het PDOK-maaiveld ligt binnen de muren in de mediaan 0,71 m boven de voet (min 0,21, max 1,09).
- [Controle op de kaart](http://localhost:3000/kaart/51.24991/5.84592/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Sint-Barbarakerk_(Leveroy)): bouwgeschiedenis (1923, 1944, 1949, Jos Wielders) en beschrijving;
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Barbarakerk_(Leveroy)), van het zuiden, zuidoosten en noordwesten (de RCE-opnamen zijn uit 1924 en tonen de vorige kerk);
  - [OpenStreetMap](https://www.openstreetmap.org/way/278435740) en [Wikidata](https://www.wikidata.org/wiki/Q24258348);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0946100000201163): dakvlakken, hellingen, nokken en goten;
  - de BAG-WFS, het AHN (PDOK WCS, dsm_05m en dtm_05m) en de PDOK-luchtfoto.
