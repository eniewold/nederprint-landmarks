# Sint-Annakapel (Blitterswijck)

Rooms-katholieke Sint-Annakapel aan de Beeteweg 1 in Blitterswijck, gemeente Venray (Limburg), rijksmonument 28432. De kapel werd in 1510 gesticht, na een brand in 1638 herbouwd en in 1833 opnieuw opgetrokken; dat is het huidige gebouw. Van 1945 tot 1951 was zij noodparochiekerk. Het register beschrijft "een rechthoekig gebouw, 1833, met driezijdige sluiting, hoeklisenen, spitsboogvensters en een ingangsomlijsting met gemetselde pilasters", met midden op het dak een achthoekig klokkenspitsje. Daarin hangt een klok uit 1475.

Het is een bakstenen zaal van vier traveeën met lisenen en spitsboogvensters. Het leien zadeldak gaat aan de oostkant over in drie schilden boven de koorsluiting, met een witte bakgoot langs de langsgevels. De westelijke topgevel heeft een ingangsomlijsting met pilasters en een hoofdgestel om de rondboogdeur, een ovaal venster en een gemetselde pinakel op de top. Op de nok staat een dakruiter met een vierkante leien voet, een achtkante open lantaarn en een achtkante spits.

Hoogtes (NAP):
- maaiveld +16,28 m (AHN-DTM langs de muren 16,24 tot 16,35 m; 3D BAG 16,08 m);
- goot langs de muren +20,53 m (3D BAG 20,45 tot 20,61 m);
- nok +23,97 m (3D BAG 23,95 tot 23,99 m; AHN 23,9 m), dakhelling 46,4°;
- pinakel op de topgevel tot +24,47 m;
- dakruiter: lantaarn tot 1,05 m boven de nok (AHN-piek +25,2 m), spits tot +26,92 m.

- Oorsprong RD 204963,90 / 393637,34, midden tussen de langsgevels. De X-as wijst langs de nok naar het koor (`xAxis` [0,999877, -0,015707], -0,9° vanaf oost; de BAG-noordgevel loopt op -1,0°). Het modelmaaiveld ligt op NAP +16,28 m en de voet 0,3 m daaronder.
- De elf `groundSamplePoints` liggen 0,8 tot 0,9 m buiten de muren: midden in elke travee langs beide langsgevels, naast de ingangsomlijsting en voor de oostwand.
- Onderdelen (één gesloten solid, `building:kapel`):
  - zaal volgens de BAG-contour, 15,08 m lang en 6,56 m breed, met een driezijdige koorsluiting: schuine wanden onder 36° naar een oostwand van 2,90 m;
  - zadeldak van 46,4° met drie schilden boven de koorsluiting vanaf dezelfde goot (oostschild 52,4°, schuine schilden 51,5°). Ze komen samen in het oosteinde van de nok, zoals het AHN en de 3D BAG laten zien;
  - bakgoot van 0,3 m overstek met een kraag van 45° langs de langsgevels en de koorsluiting;
  - lisenen van 0,66 m breed: drie per langsgevel, op de hoeken tussen zaal en koorsluiting, op de oosthoeken en op de westhoeken;
  - topgevel die 0,25 m boven de leien uitsteekt, met een pinakel van 0,9 m in het vierkant tot 0,5 m boven de nok;
  - ingangsomlijsting van 2,8 m breed en 0,3 m diep tot 4,0 m hoogte, met een hoofdgestel dat onder 45° uitkraagt tot 3,1 m;
  - dakruiter bij u -1,2: vierkante voet van 1,0 m, achtkante lantaarn van 0,9 m, kraag onder 45° tot 1,1 m en een achtkante spits.
- Gevelreliëf als blinde nissen van 0,35 m diep, met een spitse top van 50°:
  - langsgevels: per travee een spitsboogvenster van 1,0 m, van 1,5 tot 3,65 m boven het maaiveld;
  - koorsluiting: een deur met spitsboogbovenlicht in de oostwand (1,0 m, tot 3,1 m) en een blind spitsboogvenster in elke schuine wand;
  - westgevel: de deur van 1,5 m tot 2,9 m in de omlijsting (0,6 m diep) en het venster van 1,0 m rond 4,5 m in de top.

Geschat uit foto's en aannames:
- de omlijsting, de deur en het ovale venster: uit de foto recht van voren, geschaald op de hoogte van de omlijsting (4,0 m) in de zijfoto. De ronde deurboog en het ovale venster zijn als spitse nis gemodelleerd, zodat ze zonder steun printen;
- de vensters, de oostdeur en de blinde vensters in de koorsluiting: van de foto's van het zuidwesten, het noorden en het oosten;
- de lisenen springen in het echt 0,12 m uit (BAG); hier 0,3 m, zodat ze op 1:1000 zichtbaar zijn;
- de dakruiter: de verhoudingen komen van twee foto's. In het AHN van 0,5 m staan alleen de voet en de lantaarn (tot +25,2 m), de dunne spits niet;
- de pinakel op de topgevel: van de foto's. In het AHN is hij niet te zien, dus de breedte is opgehoogd tot 0,9 m;
- de BAG-contour ligt 0,09 m uit het midden en de oostwand 0,2 m; het model is symmetrisch om de nok gemaakt.

Weggelaten:
- de plint, de stenen afdekking op de topgevel, de kapiteeltjes op de lisenen en de banden in het hoofdgestel: minder dan 0,3 m reliëf;
- het kruis op de spits en de regenpijpen: minder dan 0,9 m.

- Printbestanden: `sint-annakapel-blitterswijck-1-1000.stl` en `sint-annakapel-blitterswijck-1-100.stl`.
- BAG-pand: 0984100001094293. De kapel staat vrij; er grenzen geen andere panden aan.
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult niets bij (volumeverhouding 1,000);
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (16 tegen 17 PDOK-gebouwen in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren 0,37 tot 0,48 m boven de voet (mediaan 0,41), want het terrein rond de kapel is vlak.
- [Controle op de kaart](http://localhost:3000/kaart/51.52950/6.10724/200/1x1/0).
- Bronnen:
  - [Rijksmonumentenregister 28432](https://monumentenregister.cultureelerfgoed.nl/monumenten/28432);
  - [Reliwiki](https://reliwiki.nl/index.php/Blitterswijck,_Beeteweg_1_-_St._Annakapel) en [Wikipedia](https://nl.wikipedia.org/wiki/Sint-Annakapel_(Blitterswijck)): bouwgeschiedenis;
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint-Annakapel_(Blitterswijck)) (RCE 1965 en eigen werk) en op Reliwiki (kerkenverzamelaar): de westgevel, het zuidwesten, het noorden en het oosten;
  - [Wikidata](https://www.wikidata.org/wiki/Q17430012) en [OpenStreetMap](https://www.openstreetmap.org/way/270033618);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0984100001094293);
  - het AHN (PDOK WCS) en de PDOK-luchtfoto.
