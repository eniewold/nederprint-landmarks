# Ursuskerk (Termunten)

De Ursuskerk aan het Petrus Muntinghepad 11 in Termunten staat op het verhoogde kerkhof van de wierde van Groot-Termunten. Ze is het restant van een romanogotische kruiskerk uit de tweede helft van de dertiende eeuw, gebouwd op de plaats van een oudere tufstenen voorganger.

- Wat staat zijn het priesterkoor en de vieringtravee. De dwarsarmen zijn eind zestiende eeuw gesloopt en het schip in de zeventiende eeuw.
- Het muurwerk is rijk met nissen versierd en heeft op vensterhoogte een pseudotriforium, kenmerkend voor de Groninger romano-gotiek.
- De middeleeuwse vrijstaande toren stortte in de negentiende eeuw in; daarna kwam er een dakruiter op de kerk.
- In april 1945 brandde de kerk uit na een treffer van lichtspoormunitie. Bij het herstel van 1948 tot 1951 kreeg ze een aangebouwde westtoren met tentdak.

De BAG noemt 1200 als bouwjaar. De kerk is rijksmonument 35003 en wordt sinds 2014 beheerd door de Stichting Oude Groninger Kerken.

## Bestanden

- `ursuskerk-termunten.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `ursuskerk-termunten.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `ursuskerk-termunten-1-1000.stl` en `ursuskerk-termunten-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-ursuskerk-termunten.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (265628,53; 591449,36), op de nok in het midden van viering en koor. Hij ligt op NAP +3,0 m, het maaiveld op het kerkhof rond de kerk (AHN-DTM 2,9 tot 3,1).

- Lokale +X loopt langs de nok naar het oosten, 4,5 graden ten zuiden van oost (xAxis 0,996917; -0,078459). Die richting komt uit de vlakfits van beide dakvlakken in het AHN-DSM (4,3 en 5,1 graden); de noordgevel in de BAG loopt op 4,2 graden.
- Lokale +Y wijst naar het noorden. De toren staat op -X.
- `groundOffsetMetres` is -0,3.

Het model vervangt BAG-pand 0010100000008262; toren, portaal en schuurtje horen bij hetzelfde pand. Het dichtstbijzijnde andere pand ligt ruim 10 m naar het noordwesten. De elf maaiveldpunten liggen 0,5 tot 1 m buiten de muren, de pijlers en de toren: vier langs de zuidgevel, drie langs de noordgevel, twee voor de oostgevel en twee voor de toren.

## Onderdelen

- **Viering en koor**: 21,2 m lang en 12,5 m breed tussen de muren (BAG 12,4 tot 12,7 m).
  - Zadeldak van 53,5 graden (vlakfits 1,36 en 1,33 m per m, 3D BAG 52,7 en 53,2 graden). De nok ligt op NAP +22,26 m (3D BAG 22,29).
  - De goot op de muurlijn ligt op NAP +13,82 m, met een overstek van 0,35 m op een kraag van 45 graden.
  - Topgevels aan beide einden; de westelijke gaat grotendeels schuil achter de toren.
  - Een gemetselde plint van 0,25 m met een afgeschuinde bovenkant.
- **Pijlers**: een brede muurpijler (1,6 m, 0,5 m uitstekend) tussen viering en koor aan beide zijden, een pijler op de noordwesthoek, en hoeklisenen aan de oostgevel. De pijlers lopen tot vlak onder de goot en hebben een schuine kop.
- **Koorgevels**: per zijde vier hoge nissen van 2,1 m breed (het pseudotriforium), met daaronder een rij oculi van 1 m.
  - Zuid: vensters in de westelijke drie nissen; de oostelijke is blind.
  - Noord: vensters in de westelijke twee nissen.
- **Vieringtravee**: per zijde twee vensters in een omlijstende nis.
- **Oostgevel**:
  - Een arcade van vijf nissen met drie vensters; het middelste venster is het grootste.
  - Daaronder vijf oculi.
  - In de topgevel vijf getrapte nissen, de middelste tot NAP +19,3 m.
- **Westtoren**: 6,1 m in het vierkant, iets ten zuiden van de nok (AHN-DSM en BAG).
  - De muurkop ligt op NAP +23,9 m.
  - Een vierzijdig tentdak met overstek op een kraag van 45 graden, tot NAP +28,66 m (3D BAG).
  - Op de zuid-, west- en noordzijde gekoppelde galmgaten; aan de oostzijde liggen ze onder het kerkdak.
  - Een uurwerk op elke zijde, een venster halverwege de zuid- en westzijde, en een deur in de zuidzijde.
- **Noordportaal**: 2,5 bij 1,5 m met een afgewolfd lessenaarsdak van NAP +5,4 tot 6,1 m (3D BAG), met de deur.
- **Schuurtje**: tussen de toren en de noordgevel, een lessenaarsdak van NAP +5,6 tot 6,3 m (3D BAG).

## Geschat en weggelaten

De contour komt uit de BAG. Met vlakfits op het AHN-DSM (0,5 m) zijn bepaald:

- de hellingen van de dakvlakken en de nok;
- de plaats en maten van de toren en de hoogte van de muurkop.

De 3D BAG (LoD2.2) bevestigt de hellingen en geeft de top van het tentdak en de dakhoogtes van portaal en schuurtje. Het maaiveld komt uit het AHN-DTM.

De zuidgevel staat in de BAG niet evenwijdig aan de noordgevel (3,3 tegen 4,2 graden). Het model gebruikt een rechthoek die symmetrisch ligt rond de nok, zodat beide goten even hoog zijn, zoals op de foto's.

Uit foto's geschat zijn:

- de grens tussen vieringtravee en koor en de breedte van de pijlers;
- de plaats, maten en hoogtes van nissen, vensters en oculi;
- de galmgaten, het uurwerk, het torenvenster en de torendeur.

Alle nissen zijn gemodelleerd met een spitse top van 50 graden, ook waar de bogen rond zijn. De oculi zijn achthoekig.

Weggelaten op 1:1000:

- de rondboogfriezen onder de goten en in de oostgevel (minder dan 0,3 m reliëf);
- de kleine nisjes langs de rand van de oostelijke topgevel;
- het visgraatmetselwerk in de blinde nissen;
- het dichtgezette tufstenen boogfragment aan de noordzijde;
- de windvaan met bol op de toren;
- de regenpijpen, de grafstenen en het hek rond het kerkhof.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. Het volume is 4835 m³ (3D BAG LoD2.2: 4839 m³). De catalogustest controleert de positie, de BAG-vervanging en de maaiveldpunten, en op 1:1000 het volume en de doorsneden na overhangopvulling (minder dan 3 % toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 23 PDOK-gebouwen in de uitsnede, zonder 24.

De voet ligt mediaan 0,47 m onder het PDOK-maaiveld (min 0,32, max 0,56).

## Bronnen

- [3D BAG pand 0010100000008262](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0010100000008262) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour, hoogtes en volume.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de toren en het maaiveld.
- [Wikipedia: Ursuskerk (Termunten)](https://nl.wikipedia.org/wiki/Ursuskerk_(Termunten)): de bouwgeschiedenis.
- [Rijksmonumentenregister 35003](https://monumentenregister.cultureelerfgoed.nl/monumenten/35003): de beschrijving van koor, viering en pseudotriforium.
- [Wikimedia Commons: Ursuskerk, Termunten](https://commons.wikimedia.org/wiki/Category:Ursuskerk,_Termunten): foto's van alle kanten.
