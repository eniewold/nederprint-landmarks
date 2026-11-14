# Georgiuskerk (Stitswerd)

De Georgiuskerk aan de Stitswerderweg 8 in Stitswerd staat aan de rand van het dorp, op de deels afgegraven dorpswierde. Voor de reformatie was ze gewijd aan Sint-Joris (Georgius). Het is een rechthoekige, recht gesloten zaalkerk uit de dertiende eeuw.

- In het begin van de vijftiende eeuw zijn de gewelven verwijderd en is de zuidmuur opnieuw opgemetseld. Elke langsgevel kreeg toen drie grote spitsboogvensters, één per travee.
- De vrijstaande klokkentoren werd in 1653 gesloopt. Waarschijnlijk in 1656 kwam er een houten dakruiter met een vierkante onderbouw en een ingesnoerde spits op het westelijke eind van het dak.
- In 1848 is de kerk grondig verbouwd. De ingang in de oostgevel kreeg toen een eclectische omlijsting met een spitsboogvenster erboven, en de muren kregen blokpleister.

De BAG noemt 1225 als bouwjaar. Sinds 1972 is de kerk rijksmonument; ze wordt beheerd door de Stichting Oude Groninger Kerken.

## Bestanden

- `sint-georgiuskerk-stitswerd.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `sint-georgiuskerk-stitswerd.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `sint-georgiuskerk-stitswerd-1-1000.stl` en `sint-georgiuskerk-stitswerd-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-sint-georgiuskerk-stitswerd.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (235650,39; 597873,67), het midden van de BAG-contour onder de nok. Hij ligt op NAP +3,4 m, het maaiveld rond de kerk (AHN-DTM 3,2 tot 3,6).

- Lokale +X loopt langs de nok naar het oosten, 3,87 graden ten zuiden van oost (xAxis 0,99772; -0,067493). Die richting komt uit de langsgevels van de BAG-contour; de vlakfit van beide dakvlakken in het AHN-DSM wijkt minder dan 0,6 graden af.
- Lokale +Y wijst naar het noorden. De dakruiter staat op -X.
- `groundOffsetMetres` is -0,3.

Het model vervangt BAG-pand 1651100000012708. Het dichtstbijzijnde andere pand, een schuur ten zuidoosten, ligt 5 m verderop en staat in PDOK op een normale hoogte. De tien maaiveldpunten liggen 0,8 m buiten de gevels: drie langs elke langsgevel en twee voor elke kopgevel.

## Onderdelen

- **Schip**: 17,45 m lang en 8,27 m breed (BAG).
  - Schilddak met zijvlakken van 53,9 graden (vlakfit 1,39 en 1,35 m per m) en schilden van 59,2 graden (vlakfit oost 1,66 en west 1,72 m per m).
  - Goot op NAP +9,28 m, nok op NAP +14,94 m (vlakfit 14,92, 3D BAG 14,87).
- **Kroonlijst**: rondom 0,35 m uitstekend tot net boven de goot, op een kraag van 45 graden. In het AHN ligt de dakrand tot 0,4 m buiten de BAG-contour.
- **Gevels**:
  - Zuidgevel: drie spitsboogvensters van 1,5 m breed en een deur in de westelijke travee.
  - Noordgevel: drie spitsboogvensters, waarvan het oostelijke groter (1,8 m).
  - Oostgevel: de ingang met daarboven een spitsboogvenster.
  - Alles is als blinde nis gemodelleerd.
- **Dakruiter**: op het westelijke eind van de nok, waar het westschild de nok bereikt.
  - Een witte onderbouw van 2,5 m in het vierkant tot NAP +16,3 m (AHN-DSM 16,1 tot 17,4).
  - Een voetdak dat 0,2 m uitsteekt, op een kraag van 45 graden, en oploopt tot de voet van de spits op NAP +17,6 m.
  - Een ingesnoerde achtkante spits: eerst versmalt hij van 1,6 naar 1,0 m tot NAP +19,0 m, daarna loopt hij recht tot de top op NAP +23,3 m. Het DSM meet op 0,5 m nog 21,3 m.

## Geschat en weggelaten

De contour komt uit de BAG. Met vlakfits op het AHN-DSM (0,5 m) zijn bepaald:

- de hellingen van de zijvlakken en de schilden;
- de goot en de nok;
- de plaats en de hoogte van de onderbouw van de dakruiter.

De 3D BAG (LoD2.2) bevestigt de hellingen. Het maaiveld komt uit het AHN-DTM.

Uit foto's geschat zijn:

- de spits, het voetdak en de hoogte van de onderbouw. De verhoudingen zijn gemeten op een telefoto van de zuidzijde, met de hoogte van goot en nok als schaal;
- de kroonlijst;
- de plaats en de maten van vensters en deuren. De noord- en zuidgevel hebben op de foto's een verschillende vensterindeling.

Alle bogen zijn als nis met een spitse top van 50 graden gemodelleerd, ook de rechthoekige deuren.

Weggelaten op 1:1000:

- de omlijsting van de oostingang;
- de wijzerplaten en galmgaten van de dakruiter;
- de bol en de windvanen op de dakruiter en op het oostschild;
- de schoorsteen bij het oostelijke eind van de nok (circa 0,75 m breed en 0,4 m hoog);
- het ventilatiepijpje en de dakraampjes;
- de blokpleistering en de geschilderde plint;
- de haag, het hek en de grafstenen op het kerkhof.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. Het volume is 1270 m³ (3D BAG LoD2.2: 1282 m³). De catalogustest controleert de positie, de BAG-vervanging en de maaiveldpunten, en op 1:1000 het volume en de doorsneden na overhangopvulling (minder dan 3 % toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 15 PDOK-gebouwen in de uitsnede, zonder 16.

De voet ligt mediaan 0,58 m onder het PDOK-maaiveld (min 0,42, max 0,71).

## Bronnen

- [3D BAG pand 1651100000012708](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1651100000012708) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour, hoogtes en volume.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de dakruiter en het maaiveld.
- [Wikipedia: Georgiuskerk (Stitswerd)](https://nl.wikipedia.org/wiki/Georgiuskerk_(Stitswerd)): de bouwgeschiedenis.
- [Wikimedia Commons: Sint-Joriskerk, Stitswerd](https://commons.wikimedia.org/wiki/Category:Sint-Joriskerk,_Stitswerd): foto's van alle kanten.
