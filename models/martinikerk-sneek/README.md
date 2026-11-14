# Martinikerk (Sneek)

De Grote of Martinikerk staat op de terp in het centrum van Sneek. Koor en schip zijn in 1498 in gotische stijl vernieuwd. In 1681 stortte het romaanse westfront met zijn drie torens in. Het westdeel is daarna zonder torens herbouwd. Op de nok staat sinds 1771 een achtkante klokkenkoepel met het carillon.

Het is een driebeukige kerk. De zijbeuken van het middendeel liggen lager onder lessenaarsdaken. Eén hoog schilddak loopt over het hele middenschip. Het westdeel en het oostkoor hebben volle hoogte en eindigen in een driezijdige sluiting. Kerk, portalen, consistoriekamer en aanbouwen vormen samen één BAG-pand (de BAG noemt bouwjaar 1919). Het losse houten klokhuis ten zuiden van de kerk is een ander pand en hoort niet bij dit model.

Ligging en hoofdvorm komen uit de BAG, de 3D BAG (LoD2.2), het AHN en de luchtfoto:

- maaiveld circa NAP +2,6 m (AHN-DTM 2,5 tot 3,0 rond de kerk);
- hoofddak: goot NAP +19,85 m, nok NAP +29,77 m (DSM 29,6 tot 30,0), langszijden 56°, westsluiting 60°, schuine oostzijden 55° en oostzijde 52°;
- zijbeuken: goot NAP +12,9 m, lessenaarsdak van 37° tot NAP +17,85 m tegen de lichtbeuk;
- klokkenkoepel: kap tot NAP +39,6 m, bekroning tot NAP +41,0 m (DSM 39,5 m, windvaan 42,8 m in één pixel).

Opbouw van het model:

- Oorsprong RD 173195,0 / 560584,5 op de nok. De X-as wijst naar het oosten langs de nok (`xAxis` [0,996637, 0,081939], 4,7° boven oost). Die richting komt uit de nok in het AHN-DSM (4,8°) en de dakvlakken van de 3D BAG (4,4 tot 5,0°).
- De voet ligt 0,5 m onder het modelmaaiveld en `groundOffsetMetres` is -0,3. De `groundSamplePoints` liggen 0,7 m buiten de zijbeuken, het noorderportaal, de west- en oostsluiting, de consistoriekamer, het koor en de ovale aanbouw.
- Onderdelen (één gesloten solid, `building:kerk`):
  - middenschip met driezijdige west- en oostsluiting onder één schilddak, met een kroonlijst op een kraag van 45°;
  - lage zijbeuken onder lessenaarsdaken met bakgoten, en 2 m lichtbeukmuur tot de hoofdgoot;
  - hoeksteunberen op beide sluitingen, steunberen langs het koor en langs de zijbeuken;
  - achtkante klokkenkoepel: leien onderbouw, lijst met balustrade, klokkenverdieping met galmgaten, kroonlijst, klokvormige achtkante kap en bekroning;
  - noorderportaal met fronton, hoofdgestel, twee paar pilasters, plint en deur;
  - westportaal met fronton, oostportaal (1652) onder een schild en houten zuidportaal;
  - consistoriekamer met een kap van 56° en een trapgevel met vier treden en een topstuk aan de zuidkant;
  - ronde traptoren in de hoek van de noorderzijbeuk en het koor;
  - dakkapellen op het west- en oostschild, op het zuiderdak en op het zuiderzijbeukdak;
  - aan de zuidoostkant het mansardpand, de platte aanbouwen en de ovale aanbouw van 2023.
- Vensters en deuren zijn blinde nissen van 0,3 m met een spitse top van 50°: hoge vensters in de sluitingen en de volle-hoogtegevels, één venster per travee in de zijbeuken, vensters in de consistoriekamer en de galmgaten.

Geschat met foto's en aannames:

- de maten van de koepelgeledingen tussen de DSM-hoogtes;
- het west- en zuidportaal, het fronton en de pilasters van het noorderportaal;
- de trapgevel;
- de plaats van de dakkapellen;
- de vensterverdeling;
- de dakvorm van het mansardpand en de hoogte van de traptoren.

De ovale aanbouw van 2023 is nieuwer dan het AHN. Vorm en ligging komen uit de luchtfoto en de BAG, de hoogte (7,3 m) uit foto's. De oostzijde van het koor ligt op u 27,7 m. Het BAG-vlak op u 28,8 m is de achterkant van het oostportaal.

Weggelaten:

- de windvaan, de klokken en de wijzerplaten van de koepel;
- de balustradespijlen en de festoenen van het noorderportaal;
- de glazen pui van de ovale aanbouw;
- de regenpijpen, de grafstenen en de bestrating.

Die zijn alle kleiner dan 0,9 m of vlak.

- Printbestanden: `martinikerk-sneek-1-100.stl` en `martinikerk-sneek-1-1000.stl`.
- BAG-pand: 0091100000012083.
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan;
  - het PDOK-maaiveld ligt binnen de muren 0,45 tot 1,04 m boven de voet (mediaan 0,77).
- [Controle op de kaart](http://localhost:3000/kaart/53.03183/5.65844/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Martinikerk_(Sneek));
  - foto's op [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Martinikerk_(Sneek)), van alle kanten, waaronder de RCE-opnamen en die van de ovale aanbouw uit 2024;
  - [OpenStreetMap](https://www.openstreetmap.org/way/285830618);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0091100000012083);
  - AHN (PDOK WCS) en de PDOK-luchtfoto.
