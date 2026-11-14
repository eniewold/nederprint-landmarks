# Heilige Martinuskerk (Groningen)

De Heilige Martinuskerk aan de Witte de Withstraat 2 in de Groningse Zeeheldenbuurt is in 1917 gebouwd voor de Katholiek Apostolische Gemeente. Het is een zaalkerk zonder toren, met de woning (pastorie) boven het voorste deel van de kerkzaal, in een gesloten straatwand. In 2011 kocht de Oud-Katholieke Kerk van Nederland het gebouw. De parochie van de Heilige Martinus nam het in 2014 in gebruik en het is op 4 september 2016 ingewijd. Aan de straatkant ligt een dagkapel; via het zijpad bereik je de parochiezaal in de achterbouw.

## Bestanden

- `heilige-martinuskerk-groningen.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `heilige-martinuskerk-groningen.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `heilige-martinuskerk-groningen-1-1000.stl` en `heilige-martinuskerk-groningen-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-heilige-martinuskerk-groningen.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (233016,5; 581352,8), in het midden van de BAG-contour van de kerk. Hij ligt op het maaiveld van de straat en het zijpad (NAP +0,40 m); het AHN-maaiveld ligt rondom tussen NAP +0,35 en +0,55 m.

- Lokale +X loopt langs de straatgevel naar het oosten, 4,0 graden onder oost (xAxis 0,997564; -0,069756). Die richting komt uit de BAG-gevels en de dakvlakken van de 3D BAG.
- Lokale +Y wijst naar de Witte de Withstraat (noorden). De straatgevel ligt op +Y, de parochiezaal op -Y.
- De vlakke modelvoet ligt op -0,4 m en `groundOffsetMetres` is -0,3.

Het model vervangt BAG-pand 0014100010935471 (kerk en woning) en 0014100010980947 (achterbouw van 1917, de parochiezaal). De buurpanden aan weerszijden zijn in de PDOK-reconstructie niet hoger dan in het AHN en blijven staan. De westkant staat tegen de buren; de tien maaiveldpunten liggen op de stoep voor de straatgevel, op het zijpad aan de oostkant en in de achtertuin.

## Onderdelen

- **Voorhuis met de woning**: 7,6 bij 11,4 m (BAG), boven de ingang en het voorste deel van de kerkzaal.
  - Muren tot de goot, daarboven steile dakschilden naar de straat (47 graden, goot NAP +9,0 m) en naar het zijpad (47 graden, goot NAP +9,6 m), tot een plat dak op NAP +12,15 m (3D BAG en AHN).
  - De westmuur is een brandmuur; boven de buren zit er een venster in de witte zijgevel.
  - Twee schoorstenen: op de brandmuur en achter de rechtertravee op het dakschild.
- **Straatgevel**:
  - een lisene op de westhoek en een tussen de erker en de rechtertravee, 0,3 m voor de gevel, met een puntig kopje boven de goot;
  - een erker van twee verdiepingen boven de dubbele kerkdeur, 0,7 m uitgebouwd op een schuine kraag, met een schuin afdak naar een dakkapel met een getoogd dak;
  - in de rechtertravee de deur van de woning en een venster onder een kroonlijst op een schuine kraag.
- **Achter het voorhuis**: een uitbouw van twee lagen (NAP +8,9 m) en een trappenhuis met een lessenaarsdak (NAP +7,0 tot +8,1 m), met deuren en vensters naar het dakterras.
- **Kerkzaal**: plat dak op NAP +5,3 m (dakterras). De oostmuur loopt door tot NAP +6,7 m en heeft boven de lage gang langs het zijpad drie rondboogramen; in het voorhuis zitten nog twee hoge rondboogramen aan het zijpad.
- **Koorruimte en gang**: plat dak op NAP +3,4 m. In de koorwand erboven zitten vijf kleine rondboogvensters.
- **Parochiezaal**: lessenaarsdak van NAP +5,45 m langs de koorruimte naar +4,05 m aan de tuin (12 graden), met een deur aan het zijpad en drie openingen in de achtergevel.

## Geschat en weggelaten

De contouren komen uit de BAG. Uit het AHN-DSM (0,5 m) en de dakvlakken van de 3D BAG (LoD2.2) komen de dakhellingen, goten, het platte dak van het voorhuis, de uitbouw, het trappenhuis, het dakterras met de hoge oostmuur, de koorruimte en het lessenaarsdak. Het maaiveld komt uit het AHN-DTM.

Uit de straatfoto op Reliwiki en de foto's van de parochie geschat zijn:

- de indeling van de straatgevel (breedte van de lisenen, de erker en de rechtertravee) en de hoogte van de lisenenkopjes, de erker en de dakkapel;
- de hoogte van de schoorstenen (in het DSM alleen als lichte verhoging zichtbaar);
- de plaats en maten van alle vensters en deuren; de achterkant en de parochiezaal zijn niet op foto's te zien;
- de hoge rondboogramen aan het zijpad en de vijf vensters in de koorwand, naar binnenfoto's.

Alle rondbogen zijn als nis met een spitse top van 50 graden gemodelleerd, zodat ze printbaar blijven. De schoorstenen zijn 0,9 m breed gemaakt, iets breder dan in het echt.

Weggelaten op 1:1000:

- de ruitverdeling en de witte kozijnen van de erker, de tegeltableaus boven de deuren en de siermotieven in de gevel;
- de gootlijsten van het voorhuis en de regenpijpen;
- het hekwerk en het meubilair op het dakterras, de dakramen in het oostelijke dakschild.

## Controle

De generator controleert dat de kerk één gesloten manifold met genus 0 is. De catalogustest controleert de positie en de BAG-vervanging. Op 1:1000 controleert hij ook het volume en de doorsneden na overhangopvulling: er is geen meetbare toename.

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 73 PDOK-gebouwen in de uitsnede, zonder 75. De voet ligt mediaan 0,47 m onder het PDOK-maaiveld (min 0,36, max 0,59).

## Bronnen

- [Reliwiki: Groningen, Witte de Withstraat 2 - Sint Martinuskerk](https://www.reliwiki.nl/index.php/Groningen,_Witte_de_Withstraat_2_-_Sint_Martinuskerk): bouwgeschiedenis, straatgevel en interieur.
- [Oud-Katholieke parochie van Groningen: Gebouw](https://groningen.oudkatholiek.nl/wie-zijn-wij/gebouw/): ingebruikname, dagkapel en parochiezaal.
- [3D BAG pand 0014100010935471](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010935471) en [pand 0014100010980947](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010980947): contouren en dakvlakken.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de daken en het maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): dakterras, groendaken en het zijpad.
- [OpenStreetMap way 269642924](https://www.openstreetmap.org/way/269642924).
