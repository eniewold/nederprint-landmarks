# Christelijke Gereformeerde Kerk (Poederoijen)

De Christelijke Gereformeerde Kerk staat aan de binnenkant van de Maasdijk in Poederoijen (gemeente Zaltbommel, Gelderland). De gemeente die zich in 1834 had afgescheiden, bouwde de kerk in 1835 (Wikipedia; de BAG noemt 1900). Het is een gemeentelijk monument. Het gebouw is een eenvoudige schuurkerk; alleen de rondboogvensters verraden dat het een kerk is. In 1998 is de kerk uitgebreid.

Opbouw:

- Een zaal onder een zadeldak van 44 graden. De topgevel aan de noordwestkant is van baksteen, met een deur in een gemetselde rondboog.
- De zijgevels zijn gepleisterd, met lisenen en vier rondboogvensters per gevel.
- Aan de zuidoostkant staat een lager deel met dezelfde breedte en dakhelling. De nok ligt 0,74 m lager. Dit deel heeft twee kleinere rondboogvensters per zijgevel en een eigen bakstenen topgevel.
- De drie topgevels hebben een opgetrokken gevelrand, schouderstukken op de hoeken en een gemetseld blok op de top. De middelste gevel steekt boven het lagere dak uit.

## Bestanden

- `christelijke-gereformeerde-kerk-poederoijen.glb`: één node `building:kerk`, meters, Y omhoog.
- `christelijke-gereformeerde-kerk-poederoijen.json`: catalogusitem.
- `christelijke-gereformeerde-kerk-poederoijen-1-1000.stl` en `christelijke-gereformeerde-kerk-poederoijen-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 133351,6, 421627,0, in het midden van de plattegrond, op NAP +4,3. Volgens het AHN (dtm_05m) ligt het maaiveld aan de noordwest- en noordoostkant tussen NAP +4,2 en +4,5 en aan de zuidoostkant op +4,6. Aan de zuidwestkant loopt de dijkberm op van +5,1 tot +5,4; de dijkweg ligt op +5,6.

De voet loopt door tot NAP +4,0 en `groundOffsetMetres` is -0,3. De twaalf `groundSamplePoints` liggen 0,6 tot 0,7 m buiten de gevels: vier langs de noordoostgevel, vier langs de zuidwestgevel en twee voor elke kopgevel. Het laagste punt (NAP +4,24) ligt aan de noordwesthoek.

De X-as loopt van de noordwestgevel naar de zuidoostgevel, -49,3 graden van RD-oost. De BAG-gevels liggen op -49,4 graden, de nok in de 3D BAG op -48,9. +Y wijst naar het noordoosten, weg van de dijk.

## Onderdelen

Alle hoogtes hieronder zijn boven NAP.

- **Zaal**: 13,2 bij 6,5 m (BAG).
  - De nok ligt op +11,86 (3D BAG 11,88, AHN 11,6 tot 12,0). De dakvlakken hellen 44,3 graden (3D BAG 43,5 tot 44,9), met goten op +8,69.
  - Vier rondboogvensters per zijgevel, midden tussen de drie lisenen.
  - Het dak steekt 0,25 m over, met een boeiboord en een schuine onderkant van 45 graden.
- **Lager deel**: 5,3 m lang (BAG), even breed als de zaal.
  - De nok ligt op +11,12 (3D BAG 11,13), met goten op +7,95.
  - Eén lisene en twee kleinere rondboogvensters per zijgevel.
  - In de zuidoostgevel zitten een rondboogvenster rechts en een deur links.
- **Topgevels**:
  - De gevelrand ligt 0,2 m boven de pannen.
  - Aan de noordwest- en zuidoostgevel lopen de schouderstukken als bakstenen hoekpijlers tot de grond, 0,3 m buiten de zijmuren en 0,45 m boven de goot.
  - Het schouderstuk van de middelste gevel rust met een schuine onderkant op de muur.
  - Op elke top staat een blok van 0,9 bij 0,7 m dat 0,9 m boven de nok uitsteekt.
- **Noordwestgevel**: een deur in een rondboog.
- **Vensters en deuren**: blinde nissen van 0,3 m diep. De rondbogen zijn benaderd met een spitse top, zodat het plafond printbaar is.

## Vervangen panden

- `0297100000000817`: de zaal en het lagere deel vormen samen één BAG-pand.

De schuur ten noordoosten (`0297100000028867`) ligt op ruim 4 m van het model. Het bedrijfspand verderop (`0297100000027805`) raakt het model niet.

## Geschat en weggelaten

**Geschat:**

- De hoogte, breedte en plaats van de vensters en deuren komen uit drie foto's: van het noordwesten, van het zuiden en van het westen langs de dijk. De noordoostgevel staat op geen enkele foto; die is gelijk aan de zuidwestgevel aangenomen.
- De maten van de gevelrand, de schouderstukken, de topblokken en de overstek komen uit dezelfde foto's.
- De lisenen springen in het echt minder ver uit dan de 0,2 m in het model.

**Weggelaten:**

- de kleine schoorsteen op het lagere dak, het dakraam, de muurankers, de lantaarns, het naambord, de hekken en de dakgoten: kleiner dan 0,9 m.
- de lage overkapping voor de noordwestgevel op de luchtfoto: niet op de foto's te zien en niet in de BAG.

## Controle

- Het model is één gesloten solid (genus 0). Het volume is 738 m³; de 3D BAG LoD2.2 geeft 725 m³.
- De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- In een 1:1000-export met en zonder landmarks verdwijnt het PDOK-pand (10 naar 9 gebouwen). De ondersteuning is 0,2 mm³.
- Het PDOK-maaiveld binnen de muren ligt mediaan 0,78 m hoger dan de voet (min 0,35, max 1,26). De voet zit dus overal in het terrein. De hoogste waarden liggen aan de zuidwestkant, waar de dijkberm oploopt.

## Bronnen

- Wikipedia: <https://nl.wikipedia.org/wiki/Christelijke_Gereformeerde_Kerk_(Poederoijen)>
- OpenStreetMap: <https://www.openstreetmap.org/way/270732139>
- Wikidata: <https://www.wikidata.org/wiki/Q42268000>
- Foto's op Wikimedia Commons:
  - <https://commons.wikimedia.org/wiki/File:Poederoijen_Chr._Geref._Kerk.jpg>
  - <https://commons.wikimedia.org/wiki/File:C-G-K_Christelijke-Gereformeerde-Kerk_Poederoijen.jpg>
  - <https://commons.wikimedia.org/wiki/File:C-G-K_Christelijke-Gereformeerde-Kerk_Poederoijen_3.jpg>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0297100000000817>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- Luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
