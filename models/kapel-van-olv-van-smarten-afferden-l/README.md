# Kapel van O.L.V. van Smarten (Afferden L)

Mariakapel aan de Langstraat 1 in Afferden (gemeente Bergen, Limburg), rijksmonument 9023. Het oudste deel is een kleine kruisvormige kapel uit 1612 met een vierkant klokkenspitsje op de kruising (een DBNL-bron noemt 1606). In 1909 is ertegenaan een grote zeszijdige kapel gebouwd, met lantaarn, uitbouw en portaal. De BAG geeft als bouwjaar 1904. Beide delen vormen samen één BAG-pand.

De zeshoek is van baksteen, met lisenen op de hoeken en een rondboogfries onder de goot. Daarboven loopt een dak rondom tegen een zeszijdige lichtbeuk, met in elk vlak een gekoppeld rondboogvenster. De lichtbeuk draagt een tentdak met een open lantaarn en een spitsje. Aan de zuidwestkant staat het portaal met een topgevel en een rondboogdeur. Aan de noordoostkant staat de uitbouw met een schilddak; die verbindt de zeshoek met de oude kapel.

Hoogtes (NAP):
- maaiveld +13,5 m (AHN-DTM rond de kapel 13,5 tot 13,6 m, aan de zuidoostkant 13,8 tot 13,9 m; 3D BAG 13,41 m);
- muren en goot van de zeshoek en de uitbouw tot +19,35 m (3D BAG 19,3 tot 19,45 m);
- dak rondom tot +21,8 m tegen de lichtbeuk (3D BAG 21,5 tot 21,9 m); de nok van de uitbouw op +21,65 m;
- kroonlijst van de lichtbeuk +24,6 m (3D BAG 24,2 tot 25,0 m);
- lantaarn tot +28,5 m, spitsje tot +29,4 m (AHN 29,3 m);
- portaal: muren tot +16,1 m, nok +18,0 m (3D BAG 17,6 tot 17,95 m);
- oude kapel: muren tot +15,8 m, nokken +17,0 m (AHN 16,9 tot 17,8 m), klokkenspitsje tot +18,8 m.

- Oorsprong RD 198285,972 / 405255,257, het midden van de zeshoek. De X-as staat haaks op het portaalvlak en wijst naar het noordoosten (`xAxis` [0,908508, 0,417867], 24,7° vanaf oost). Dat is de kleinstekwadratenfit van de zes BAG-hoeken op een regelmatige zeshoek; de vlakken van de oude kapel lopen op 23,2 tot 24,7°. Het portaal staat naar -X, de oude kapel naar +X. Het modelmaaiveld ligt op NAP +13,5 m en de voet 0,3 m daaronder.
- `groundOffsetMetres` is -0,5. Met -0,3 lag het PDOK-maaiveld binnen de muren maar 0,25 tot 0,61 m (mediaan 0,36) boven het nulvlak van het model.
- De twaalf `groundSamplePoints` liggen 0,8 m voor de vier vrije vlakken van de zeshoek, voor en naast het portaal, naast de uitbouw en voor de drie armeinden van de oude kapel.
- Onderdelen (één gesloten solid, `building:kapel`):
  - zeshoek met een omgeschreven straal van 5,55 m (BAG-hoeken binnen 0,1 m) en muren van 5,85 m;
  - lisenen van 0,6 m langs beide vlakken op elke hoek, 0,2 m voor de muur;
  - rondboogfries als kraag onder 45°, tot 0,26 m buiten de muur;
  - dak van 45° rondom, van de goot tot de lichtbeuk;
  - zeszijdige lichtbeuk met een apotheem van 2,65 m, tot 11,1 m, met een kroonlijst onder 45°;
  - tentdak van 51°, zeszijdig;
  - zeskantige lantaarn van 1,3 m over de hoeken, met een zeszijdig spitsje;
  - portaal van 2,97 bij 1,7 m met een zadeldak van 52° en een topgevel 0,2 m boven de dakvlakken;
  - uitbouw van 5,24 bij 2,8 m met een schilddak van 39° en 0,25 m overstek met een kraag onder 45°; de nok loopt door tot tegen de lichtbeuk;
  - oude kapel als Grieks kruis met armen van 2,38 m breed en 4,1 m lang;
  - schilddaken van 45° op de armen, met 0,2 m overstek en een kraag;
  - vierkant klokkenspitsje van 0,95 m op de kruising, met een vierzijdige spits.
- Gevelreliëf als blinde nissen van 0,3 tot 0,4 m diep. Ze hebben een rondboog met een punt onder 45° en een plafond dat onder 45° de muur in loopt:
  - twee smalle rondboogvensters van 0,7 m in elk vrij vlak van de zeshoek (2,9 tot 4,9 m);
  - een gekoppeld rondboogvenster in elk vlak van de lichtbeuk, als één nis van 1,4 m (8,6 tot 10,4 m);
  - de rondboogdeur van 1,5 m in het portaal;
  - een rondboogvenster van 0,8 m in beide zijgevels van de uitbouw;
  - een venstertje van 0,8 m in de drie vrije armeinden van de oude kapel.

Geschat uit foto's en aannames:
- de maten van de lantaarn: van de foto's uit circa 1910 (Meertens) en 1960 (RCE), geschaald op de AHN-hoogte van het tentdak. De lantaarn is als dicht blok gemodelleerd, want de stijlen van de open bogen zijn dunner dan 0,9 m;
- de hoogtes van de oude kapel en het klokkenspitsje: van de foto's uit 1895 en 1960. Het AHN ziet rond de kruising maar 4,3 tot 4,5 m boven het maaiveld. Het spitsje kan dus lager zijn of tegenwoordig ontbreken;
- de hoogte en plaats van de vensters en de deur: van de foto's uit 1910 en 1960;
- de goot van het portaal: van de foto uit 1910.

Weggelaten:
- de kruisen op het portaal en het spitsje van de oude kapel en de bol op de lantaarn (minder dan 0,9 m);
- de stijlen en bogen van de open lantaarn (dicht gemodelleerd);
- de pilasters naast de deur en het rondboogfries zelf (minder dan 0,3 m reliëf);
- de bomen rond de kapel (geen gebouw).

- Printbestanden: `kapel-van-olv-van-smarten-afferden-l-1-100.stl` en `kapel-van-olv-van-smarten-afferden-l-1-1000.stl`.
- BAG-pand: 0893100000144845 (de zeshoek, het portaal, de uitbouw en de oude kapel samen).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (20 tegen 21 PDOK-gebouwen in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren 0,45 tot 0,81 m boven het nulvlak van het model (mediaan 0,56).
- [Controle op de kaart](http://localhost:3000/kaart/51.63448/6.01248/200/1x1/0).
- Bronnen:
  - [Rijksmonumentenregister 9023](https://monumentenregister.cultureelerfgoed.nl/monumenten/9023): zeshoekige kapel uit 1909 naast de kruisvormige Mariakapel van 1612 met een klokkenspitsje;
  - [Meertens Instituut, bedevaartplaatsen](https://bedevaart.meertens.knaw.nl/gallery/12/1623): foto's van de oude kapel (1895) en de nieuwe kapel (circa 1910);
  - [RCE-foto op Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Exterieur_aanzicht_-_Afferden_-_20005206_-_RCE.jpg) vanaf het noordwesten, en de [Commons-categorie](https://commons.wikimedia.org/wiki/Category:O.L._Vrouw,_Moeder_van_Smartenkapel_(Afferden,_Limburg));
  - [OpenStreetMap](https://www.openstreetmap.org/way/274986888);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0893100000144845);
  - de BAG-WFS, het AHN (PDOK WCS) en de PDOK-luchtfoto's van 2023 en nu.
