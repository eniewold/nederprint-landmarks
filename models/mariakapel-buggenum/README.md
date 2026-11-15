# Mariakapel (Buggenum)

Vrijstaande rooms-katholieke Mariakapel aan de Bergstraat 28 in Buggenum, op de hoek met de Kapelstraat, gemeente Leudal (Limburg). De kapel is rijksmonument 520282. Volgens het register en Reliwiki is zij in 1899 gebouwd; de BAG en OSM noemen 1920. Het register noemt de stijl traditionalistisch met neogotische elementen. Het Mariabeeld op het altaar komt uit het atelier Cuypers-Stoltzenberg in Roermond (1898).

Het is een bakstenen zaal op een rechthoekige plattegrond, met één bouwlaag onder een leien zadeldak. De voorgevel heeft een dubbele deur met een spitsboogvormig bovenlicht, aan weerszijden een steunbeer met een afdekking van geglazuurde baksteen, en een topgevel met vijf blinde spitsboogvenstertjes, een hardstenen afdeklaag en een pinakel met kruis. Elke zijgevel heeft twee spitsboogvensters en drie steunberen, met decoratief metselwerk onder de dakrand. Achter staat een driezijdige apsis met een leien schilddak, een spitsboogvenster in elk vlak (het middelste blind) en steunberen tussen de vlakken. De achtertopgevel heeft ook een afdeklaag en een pinakel.

Hoogtes (NAP):
- maaiveld +23,68 m (AHN-DTM langs de muren 23,63 tot 23,75 m). De straat voor het bordes ligt op +23,0 m; het 3D BAG-maaiveld van 23,04 m is de straat;
- goot langs de muren +28,07 m (3D BAG-dakvlakken vanaf 28,10 m binnen de contour);
- nok +32,09 m (3D BAG 32,09 m; het AHN-raster geeft 31,8 m omdat de nok tussen twee pixels valt), dakhelling 55,6°;
- apsisdak tot ongeveer +31,3 m;
- pinakels tot +33,54 m.

- Oorsprong RD 196229,12 / 360765,24, midden in de zaal. De X-as wijst langs de nok naar de voorgevel (`xAxis` [0,916363, -0,400349], -23,6° vanaf oost, oost-zuidoost naar de straat). De BAG-langsgevels lopen op -23,1 en -24,2°. Het modelmaaiveld ligt op NAP +23,68 m en de voet 0,3 m daaronder.
- De elf `groundSamplePoints` liggen 0,75 tot 0,9 m buiten de muren: drie langs elke langsgevel, twee voor de voorgevel (op het bordes) en drie rond de apsis.
- Onderdelen (één gesloten solid, `building:kapel`):
  - zaal volgens de BAG-contour, 6,0 m lang en 5,5 m breed;
  - zadeldak van 55,6° tussen twee topgevels. Die steken 0,25 m boven de leien uit en zijn 0,35 m dik;
  - driezijdige apsis: de schuine wanden lopen vanaf de achterhoeken van de zaal onder 38,5° naar een achterwand van 2,4 m. Het schilddak heeft drie vlakken van 58,8° vanaf dezelfde goot (3D BAG 55,8 tot 60,7°) en sluit aan tegen de achtertopgevel;
  - op elke topgevel een pinakel: een voet van 0,9 m in het vierkant tot 0,75 m boven de nok, met een vierzijdige punt tot 1,45 m boven de nok;
  - schouderstukken op de hoeken van de voorgevel, tot 0,6 à 1,0 m boven de goot;
  - kroonlijst van decoratief metselwerk: 0,25 m overstek met een kraag van 45° langs de langsgevels en de apsis;
  - steunberen in twee versprongen met afdekkingen van 50°. Het onderdeel is 0,45 m diep en loopt tot 1,9 m, het bovendeel is 0,3 m diep en loopt tot 3,7 m. Er staan er twee van 0,6 m breed tot 4,0 m op de hoeken van de voorgevel, drie langs elke langsgevel (bij de voorhoek, in het midden en bij de achterhoek) en twee tussen de vlakken van de apsis.
- Gevelreliëf als blinde nissen van 0,35 m diep, met een spitse top van 50°:
  - voorgevel: de deur met bovenlicht als één spitsboognis van 1,5 m breed tot 4,0 m (0,45 m diep). In de topgevel staan drie van de vijf blinde venstertjes van 0,7 m: de middelste van 5,4 tot 7,5 m en de twee ernaast tot 6,5 m;
  - langsgevels: twee spitsboogvensters van 0,85 m per zijde, van 1,3 tot 3,7 m;
  - apsis: een spitsboogvenster van 0,85 m in elk vlak, van 1,3 tot 3,5 m.

Geschat uit foto's en aannames:
- de steunberen, de deur, de vensters en de venstertjes in de topgevel: verhoudingen van de twee foto's van het oosten en het zuidoosten, geschaald op de goot- en nokhoogte;
- de schouderstukken en de pinakels: van de foto's. De pinakels zijn in het echt slanker (een stenen voet met een kruis van ongeveer 0,7 m breed) en hier verbreed tot 0,9 m. In het AHN zijn ze als een piek tot +32,7 m te zien;
- de achterkant (apsis en achtertopgevel): de vorm komt uit de BAG, de 3D BAG, het AHN en het register; er is geen foto van de achterkant gebruikt;
- het model is symmetrisch om de nok gemaakt; de BAG-contour ligt 0,15 m uit het midden.

Weggelaten:
- de buitenste twee blinde venstertjes in de topgevel: te laag onder de schuine gevelrand voor een nis van 0,7 m;
- het bordes met vier treden en de hellingbaan voor de voorgevel: die liggen in het AHN- en PDOK-maaiveld;
- de geglazuurde banden, de speklagen en de plint: minder dan 0,3 m reliëf;
- het kruis op de pinakels en de regenpijpen: minder dan 0,9 m.

- Printbestanden: `mariakapel-buggenum-1-1000.stl` en `mariakapel-buggenum-1-100.stl`.
- BAG-pand: 1640100000035558. De kapel staat vrij; er grenzen geen andere panden aan.
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (35 tegen 36 PDOK-gebouwen in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren 0,34 tot 0,59 m boven de voet (mediaan 0,42), want het terrein rond de kapel is vlak.
- [Controle op de kaart](http://localhost:3000/kaart/51.23474/5.97752/200/1x1/0).
- Bronnen:
  - [Rijksmonumentenregister 520282](https://monumentenregister.cultureelerfgoed.nl/monumenten/520282) en [Reliwiki](https://reliwiki.nl/index.php/Buggenum,_Bergstraat_28_-_Mariakapel): monumentomschrijving en bouwjaar;
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Mariakapel_(Buggenum)): de voorgevel en de noordzijde;
  - [OpenStreetMap](https://www.openstreetmap.org/way/289588998);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1640100000035558);
  - het AHN (PDOK WCS) en de PDOK-luchtfoto.
