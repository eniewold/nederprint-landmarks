# Sint-Jacobskapel (Nijmegen)

De Sint-Jacobskapel, ook Glashuis genoemd, staat op het pleintje Glashuis (Glashuis 4) aan de Papengas in de benedenstad van Nijmegen. Het is rijksmonument 31128. De bakstenen kapel werd omstreeks 1438 gebouwd voor het Sint-Jacobsgasthuis aan de Lange Hezelstraat. De BAG vermeldt bouwjaar 1400. Het gasthuis is verdwenen; alleen de kapel staat er nog. In de zeventiende eeuw zat er een glasblazerij in, en daar komt de naam Glashuis vandaan. Daarna was de kapel onder meer school, opslag, stal en woning. In 1965 is ze gerestaureerd door ir. G.J. Deur. Het register beschrijft haar als een 15e-eeuwse bakstenen kapel met driezijdige koorsluiting.

## Bestanden

- `jacobskapel-nijmegen.glb`: één node `building:kapel`, meters, Y omhoog.
- `jacobskapel-nijmegen.json`: catalogusitem.
- `jacobskapel-nijmegen-1-1000.stl` en `jacobskapel-nijmegen-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt midden in het schip op RD 187546,58, 428989,24 en NAP +13,55. Volgens het AHN ligt het maaiveld aan de west- en zuidzijde op NAP +13,8 en zakt het naar het noordoosten tot +13,53. De voet loopt 0,3 m onder de oorsprong door en `groundOffsetMetres` is -0,4. De elf `groundSamplePoints` liggen 0,7 tot 0,9 m buiten de gevels: langs de zuidgevel, voor de drie koorzijden, langs de noordgevel en voor de westgevel.

De X-as loopt langs de nok naar het koor: -21,8 graden in RD. Die richting volgt de BAG-langsgevels. Ook de nok in de 3D BAG ligt in dit stelsel van west tot oost op dezelfde lijn. +Y wijst naar het noordnoordoosten.

## Onderdelen

- **Schip en koor**: de plattegrond is 7,22 m breed (BAG), met de muren symmetrisch om de nok gelegd. De westgevel loopt schuin, zoals in de BAG. Het koor begint 6,9 tot 7,5 m verder en heeft een driezijdige sluiting: twee schuine zijden van 2,81 m onder 42 graden en een oostzijde van 3,46 m. Het koor is dus platter dan een halve achthoek.
- **Dak**: een zadeldak met de nok op NAP +24,8 en een helling van 1,31 (52,6 graden). Het AHN geeft 24,4 tot 24,8 langs de hele nok en dakvlakken van 1,34 en 1,29. De goot steekt 0,3 m uit en ligt rondom op NAP +19,68. Boven het koor liggen drie schilden die samen met de dakvlakken van het schip in één top op de nok uitkomen (u = 4,05; in het AHN zakt de nok vanaf daar). Het oostschild is daardoor 62 graden steil (AHN 1,8 tot 1,9) en de schuine schilden 58 graden (3D BAG 1,64). Aan de westkant eindigt het dak zonder overstek op de topgevel.
- **Gootlijst**: een kraag van 45 graden vanaf de muur, 0,55 m onder de goot, tot de overstekrand, met een rand van 0,25 m.
- **Steunberen**: vier schuine beren op de hoeken van het koor, op de bissectrice, en één haakse beer langs de noordgevel. Ze zijn 0,7 m breed (die langs de noordgevel 0,6 m) en steken aan de voet 0,85 m uit. Op NAP +15,5 en +17,4 hebben ze versnijdingen van 45 graden, en vanaf +18,6 een afdekking tot tegen de muur op +19,0. De zuidgevel heeft volgens de BAG alleen de beer op de koorhoek.
- **Schoorsteen**: op de westelijke topgevel, op de nok, 0,9 bij 0,9 m tot NAP +25,9 (AHN 25,6 tot 25,9).
- **Dakkapel**: op het zuidelijke dakvlak bij de westgevel, 1,3 m breed. De wanden gaan tot NAP +21,55 en een eigen zadeldakje tot +22,15 loopt in het grote dakvlak. Hij staat op de luchtfoto en op de reconstructietekening bij de kapel, en het AHN ziet daar 0,9 m boven het dakvlak.
- **Vensters, deuren en nissen** (blinde nissen van 0,3 tot 0,4 m met spitsbogen van 90 graden):
  - Koor: in elk van de drie zijden een spitsboogvenster van 1,25 m, van NAP +15,85 tot +18,8.
  - Zuidgevel: een venster van 1,3 m naast het koor en een deur van 1,2 m bij de westgevel tot NAP +16,3.
  - Noordgevel: een venster van 1,3 m in elk van de twee vakken.
  - Westgevel: een blinde boog van 1,6 m tot NAP +17,6, waar de doorgang naar het gasthuis zat, en een venstertje van 0,9 m in de top (+20,6 tot +22,0).

## Vervangen panden

- `0268100000009723`: de hele kapel.

De kapel staat vrij. Het naaste buurpand ligt ruim 2 m ten zuiden van de zuidgevel (`0268100000011005`), de andere liggen 5 tot 7 m verderop. Geen van die panden reikt tot het model.

## Geschat en weggelaten

**Geschat:**

- De maten van de koorvensters, de steunberen en hun versnijdingen. Ze komen uit de foto van 1979 recht op het koor (RCE) en de foto's van 2012 tot 2020 (Commons), geschaald op het AHN-maaiveld en de goot.
- De vensters en de deur in de zuid- en noordgevel en de nissen in de westgevel. De zuidgevel volgt de reconstructietekening op het ANWB-naambord bij de kapel, die zelf "globaal" heet. De noordgevel is gelijk aan de zuidgevel aangenomen. Van de westgevel is geen foto gevonden.
- De vorm van de dakkapel komt uit de luchtfoto en de tekening; het AHN ziet hem maar net.
- Het koordak is in één top op de nok gelegd. Op de foto's loopt het dak onderaan iets uit (klokvorm); dat is weggelaten.

**Weggelaten:**

- het kruis op de top van het koordak, de loden graten, de geprofileerde gootlijst en de plint met versnijding onderaan de muren: dunner dan 0,9 m of minder dan 0,3 m reliëf.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden voegt minder dan 3 % volume toe, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (120 naar 119 gebouwen).
- Het PDOK-maaiveld ligt binnen de muren mediaan 0,59 m boven de voet (min 0,45, max 0,65). Met `groundOffsetMetres` -0,3 was dat mediaan 0,49.

## Bronnen

- Wikipedia: <https://nl.wikipedia.org/wiki/Sint-Jacobskapel_(Nijmegen)>
- Rijksmonumentenregister: <https://monumentenregister.cultureelerfgoed.nl/monumenten/31128>
- Reliwiki: <https://reliwiki.nl/index.php/Nijmegen,_Glashuis_4_-_St._Jacobskapel>
- Wikidata: <https://www.wikidata.org/wiki/Q2042022>
- Foto's op Commons: <https://commons.wikimedia.org/wiki/Category:Sint-Jacobskapel_(Nijmegen)>, en de foto van het naambord met de reconstructietekening: <https://commons.wikimedia.org/wiki/File:Nijmegen_2026_117.jpg>
- OpenStreetMap: <https://www.openstreetmap.org/way/280756387>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0268100000009723>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
