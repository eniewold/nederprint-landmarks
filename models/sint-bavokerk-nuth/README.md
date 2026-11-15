# Sint-Bavokerk (Nuth)

Rooms-katholieke parochiekerk Sint-Bavo op de kerkheuvel in het oude centrum van Nuth (Beekdaelen), rijksmonument. De westtoren en het schip zijn in 1763 gebouwd in de trant van Laurenz Mefferdatis; in 1923 breidde Nic. Ramakers de kerk uit met lage zijbeuken, een transept met een forse vierkante vieringtoren, een nieuw koor met halfronde apsis en een lage kooromgang. BAG en AHN bepalen ligging en hoofdvorm: maaiveld NAP +86,3 m op de kerkheuvel, nok van schip en transept NAP +105,0/105,1 m, top van de vieringtoren NAP +114,4 m, top van de torenspits circa NAP +122,0 m (zonder kruis).

## Bestanden

- `sint-bavokerk-nuth.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-bavokerk-nuth.json`: catalogusitem met oorsprong, as, `groundSamplePoints` en `replacesBuildings`.
- `sint-bavokerk-nuth-1-1000.stl` en `sint-bavokerk-nuth-1-100.stl`: printbestanden in mm, Z omhoog.

## Oorsprong en oriëntatie

Oorsprong midden in de vieringtoren (RD 189973,30 / 325582,09). +X loopt langs de as van de westtoren naar de apsis (oostnoordoost), 7,4 graden linksom van RD-oost, gemeten aan de gevels in de BAG en de nokken in het AHN; +Y wijst naar het noordnoordwesten. z = 0 ligt op NAP +86,0 m (maaiveld 86,3 m min de `groundOffsetMetres` van -0,3); de bodem ligt 0,3 m daaronder. De twaalf `groundSamplePoints` liggen 0,7–0,8 m buiten de gevels op de kerkheuvel, niet op de lagere Dorpsstraat achter de keermuur.

## Onderdelen

- Westtoren (1763): 6,35 m in het vierkant, kroonlijst NAP +110,3 m op een schuine kraag, klokvormige voet met vier uurwerkkastjes, achtkante naald (apothema 1,65 m) tot circa NAP +122,0 m; portaalnis in de westgevel en een rondboogvormig galmgat op elke zijde.
- Schip (1763), 14 m breed, met voortzetting als koortravee tot de oostgevel achter de viering: dakvlakken 1,17 (49,5 graden) met een flauwere opschieter tot de goot op NAP +97,4 m, drie rondboogvensters en een tweelicht per zijde, twee dakkapelletjes met zadeldakje per zijde op het schip en één op de koortravee. De westgevel steekt naast de toren boven de lage aanbouwen uit.
- Transept (1923): 13 m breed, gevels 11,75 m uit de as, nok NAP +105,1 m langs de dwarsas, dakvlakken 1,25 (51 graden); in elke gevel een drielicht en een klein drielicht in de top.
- Vieringtoren: 12,1 m in het vierkant, goot NAP +107,2 m, achtzijdig tentdak met schilden op de hoeken tot NAP +114,4 m, twee rondboogvensters per zijde.
- Koor: lager dan het schip, 11,8 m breed, nok NAP +102,2 m, goot NAP +95,8 m, halfronde apsis met kegeldak, drie rondboogvensters in de apsis en één per zijde in de rechte travee. Op de top van de oostgevel van de koortravee een schoorsteen tot NAP +106,6 m.
- Lage delen met lessenaarsdaken (goot NAP +89,4..89,6 m): zijbeuken en de aanbouwen naast de toren met een schild naar het westen; de hoeken bij het transept en de strook voor de transeptgevels tot 13,1 m uit de as, ook met een schild naar het westen; koorzijbeuken tot 11,94 m uit de as, boven vlak op NAP +91,8 m en met een schild naar het oosten; halfronde kooromgang (straal 7,57 m) met kegeldak. Lage rechthoekige vensters, deur in de zuidelijke hoek bij het transept, deur en venster in de westgevels van de aanbouwen.

## Geschat en weggelaten

- Geschat uit foto's: de vorm en hoogtes van de klokvoet en de top van de naald (steile leien en een dunne naald; het AHN geeft NAP +120,3 m in een cel van 0,5 m), de uurwerkkastjes, de opschieter van het schipdak (uit het DSM-profiel), de achtzijdige vorm van het tentdak van de vieringtoren (luchtfoto), de schoorsteen, de dakkapellen en de maten en hoogtes van vensters, deuren en galmgaten. De noordgevel van schip en transept is gespiegeld aan de zuidgevel (geen foto van de noordzijde); de noordelijke transeptgevel ligt in een AHN-schaduw en is gelijk aan de zuidelijke genomen.
- Weggelaten (kleiner dan 0,9 m of vlak in de gevel): de kruisen en de windvaan, de bol op de vieringtoren, de smalle lichtspleten in de toren, de natuurstenen plint, de lijst van de gevels, de trap en keermuur van de kerkheuvel (zitten in het PDOK-terrein) en de grafkruisen op het kerkhof.

## Controle

- Eén gesloten solid (genus 0); printbaar op 1:1000 zonder steun (volumetoename door de overhangopvulling 0,01 %).
- Export op 1:1000: het PDOK-pand 0951100000003208 verdwijnt (33 in plaats van 34 PDOK-gebouwen in de uitsnede); de voet ligt mediaan 0,53 m in het PDOK-maaiveld (min 0,30, max 0,68).
- [Controle op de kaart](http://localhost:3000/kaart/50.91892/5.88447/200/1x1/0).

## Bronnen

- [Wikipedia: Sint-Bavokerk (Nuth)](https://nl.wikipedia.org/wiki/Sint-Bavokerk_(Nuth))
- [OpenStreetMap way 277864438](https://www.openstreetmap.org/way/277864438)
- [Wikimedia Commons: Sint-Bavokerk (Nuth)](https://commons.wikimedia.org/wiki/Category:Sint-Bavokerk_(Nuth)) (foto's alleen bekeken, niet opgenomen)
- [3D BAG pand 0951100000003208](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0951100000003208)
- PDOK BAG-WFS, AHN-WCS (dsm_05m, dtm_05m) en luchtfoto.
