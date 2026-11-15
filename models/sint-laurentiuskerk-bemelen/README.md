# Sint-Laurentiuskerk (Bemelen)

Rooms-katholieke kerk aan de Sint Laurentiusstraat in Bemelen (gemeente Eijsden-Margraten), rijksmonument 34635. De bakstenen zaalkerk is rond 1845 gebouwd in neoclassicistische stijl, naar een ontwerp van J.G. van den Bergh (mogelijk naar Mathias Soiron). De vlakopgaande westtoren van gezaagde mergelblokken is ouder: de onderbouw is 12e-eeuws, de bovenbouw 16e-eeuws, en de ingesnoerde spits dateert van 1760. De kerk staat op een ommuurd kerkhofplateau, ongeveer 3 m boven de straat aan de westkant.

Het schip heeft vijf traveeën met pilasters, rondboogvensters en een kroonlijst, onder een leien zadeldak. Het koor is smaller dan het schip en sluit af met een halfronde apsis. De goot van het koor ligt hoger dan die van het schip, de nok loopt door. Achter de apsis staat een rechthoekige sacristie met een schilddak. Naast de toren staan twee lage aanbouwen met een lessenaarsdak en een schild naar het westen. Tegen de noordelijke aanbouw hangt een kruisbeeld onder een afdakje.

Hoogtes (NAP):
- maaiveld +81,35 m (AHN-DTM op het plateau 81,1 tot 81,6);
- goot van het schip +89,5 m en nok +93,15 m (AHN 93,1 tot 93,2; 3D BAG-dakvlakken 34,0 en 34,3°);
- goot van koor en apsis +90,9 m (AHN 90,6 tot 91,0), dakvlakken onder 31°;
- sacristie: goot +87,45 m, nok +88,9 m;
- aanbouwen: goot +86,25 m, tot circa +87,5 m tegen de toren;
- toren: muren tot +94,85 m, goot van de spitsvoet +94,95 m, overgang naar het achtkant +96,6 m, top +110,6 m (AHN-maximum 110,4 op de bol).

- Oorsprong RD 181560,003 / 317570,880, midden tussen de langsgevels van het schip. De X-as wijst langs de nok naar het koor (`xAxis` [0,999762, 0,021815], 1,25° vanaf oost; de BAG-langsgevels lopen op 1,3° en 1,2°). Het modelmaaiveld ligt op NAP +81,35 m en de voet 0,45 m daaronder.
- De twaalf `groundSamplePoints` liggen 0,8 m buiten de gevels: voor de toren, naast de aanbouwen, langs beide langsgevels, langs koor en sacristie en achter de sacristie. Ze liggen allemaal op het kerkhofplateau, niet op de lagere straat.
- Onderdelen (één gesloten solid, `building:kerk`):
  - schip volgens de BAG-contour: 17,0 bij 10,8 m;
  - zadeldak van 34° met de nok midden boven schip en koor;
  - koor van 7,4 m breed en 4 m diep, met een halfronde apsis met een straal van 3,69 m en een dak als halve kegel (24 vlakken) onder 31°;
  - kroonlijst langs de langsgevels van het schip en rond koor en apsis, 0,35 m uit de muur, met een onderkant onder 45°;
  - pilasters van 0,75 m breed en 0,25 m uit de muur op de steek van 3,09 m uit de BAG, en één paar op het koor bij het begin van de apsis;
  - toren van 6,45 m in het vierkant met een plint van 0,2 m tot 1,1 m hoog;
  - spits: een lage, uitgebogen voet over het hele vierkant met 0,28 m overstek, daarboven een achtkante naald. De schuine zijden van het achtkant lopen als driehoeken naar de torenhoeken;
  - westingang met een hardstenen omlijsting van 2,6 m en een kroonlijstje van 3,0 m;
  - aanbouwen van 3,3 bij 2,2 m aan weerszijden van de toren, met een lessenaarsdak van 30° en een schild naar het westen;
  - kruisbeeld met zadeldakje tegen de westgevel van de noordelijke aanbouw;
  - sacristie van 6 bij 4,8 m met een schilddak van 31° en een schild naar het oosten.
- Gevelreliëf als blinde nissen van 0,3 tot 0,5 m diep, met een plafond dat onder 45° de muur in loopt:
  - schip: per travee een rondboogvenster van 1,3 m breed, 2,5 tot 5,7 m boven het maaiveld;
  - koor: aan elke kant een venster van 1,3 m, tot 6,3 m;
  - toren: de deur van 1,8 m en in de west-, noord- en zuidgevel één galmnis van 1,3 m (NAP +92,15 tot +93,45);
  - aanbouwen: een deur in de buitengevel en een klein rondboogvenster;
  - sacristie: een deur met daarboven een venster in de zuid- en noordgevel.

Geschat uit foto's en aannames:
- de vorm van de spitsvoet en de hoogte van de overgang naar het achtkant: van de Commons-foto's van west en zuidwest, gecontroleerd tegen het AHN;
- de vensters (breedte, borst- en kruinhoogte), de galmgaten, de deuromlijsting, de deuren en vensters in aanbouwen en sacristie, en het kruisbeeld: van schuine foto's. De noordgevel van de sacristie is als spiegelbeeld van de zuidgevel aangenomen;
- de goothoogte van de aanbouwen: van de 3D BAG (86,3 tot 87,7) en de foto's;
- de pilasters zijn 0,25 m diep in plaats van circa 0,13 m, zodat ze op 1:1000 printen;
- de twee smalle galmgaten per zijde zijn samengenomen tot één nis van 1,3 m; de rondboogvensters hebben in het model een spitse top van 45°, zodat de nissen zonder steun printen.

Weggelaten:
- de bol, het kruis en de windhaan op de spits (kleiner dan 0,9 m);
- de baksteenbogen boven de vensters, de hardstenen plint van het schip en de twee lijsten op de apsismuur (minder dan 0,1 m reliëf);
- de trap, de keermuren en het kerkhof rond de kerk.

- Printbestanden: `sint-laurentiuskerk-bemelen-1-100.stl` en `sint-laurentiuskerk-bemelen-1-1000.stl`.
- BAG-pand: 0936100000001386.
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (16 tegen 17 PDOK-gebouwen in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren 0,34 tot 0,64 m boven de voet (mediaan 0,50).
- [Controle op de kaart](http://localhost:3000/kaart/50.84734/5.76439/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Sint-Laurentiuskerk_(Bemelen)): bouwjaar, ontwerper, materialen en opbouw;
  - [Rijksmonumentenregister 34635](https://monumentenregister.cultureelerfgoed.nl/monumenten/34635);
  - foto's op Wikimedia Commons: [zuidwest](https://commons.wikimedia.org/wiki/File:Eijsden-Margraten-Bemelen,_de_Sint-Laurentiuskerk_RM34635_IMG_6325_2025-02-23_11.27.jpg), [RCE-foto van zuidoost](https://commons.wikimedia.org/wiki/File:Exterieur_naar_het_noord-westen_-_Bemelen_-_20030296_-_RCE.jpg), [noordwest](https://commons.wikimedia.org/wiki/File:Bemelen-Kerk_(3).JPG), [westgevel](https://commons.wikimedia.org/wiki/File:Bemelen-Kerk_(11).jpg) en de [categorie van de kerk](https://commons.wikimedia.org/wiki/Category:Sint-Laurentiuskerk_(Bemelen));
  - [OpenStreetMap](https://www.openstreetmap.org/way/277127654);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0936100000001386);
  - de BAG-WFS, het AHN (PDOK WCS) en de PDOK-luchtfoto.
