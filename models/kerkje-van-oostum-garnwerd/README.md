# Kerkje van Oostum (Garnwerd)

Het kerkje van Oostum (rijksmonument 15575) staat op de wierde van Oostum bij Garnwerd, in de gemeente Westerkwartier. Het is een romanogotische zaalkerk uit het midden van de 13e eeuw; de BAG noemt 1300 als bouwjaar. De kerk had oorspronkelijk drie traveeën. Door de bouw van de toren verviel een halve travee, zodat er twee en een halve over zijn. De zuidgevel heeft siermetselwerk. De toren heeft, anders dan de meeste zadeldaktorens in de regio, een dwars zadeldak: de brede kant staat tegen de kerk. Tegen de westkant van de toren staan twee steunberen uit 1821. De kerk is van de Stichting Oude Groninger Kerken.

## Bestanden

- `kerkje-van-oostum-garnwerd.glb`: kaartmodel in meters met één gesloten node, `building:kerk` (schip en toren samen).
- `kerkje-van-oostum-garnwerd.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `kerkje-van-oostum-garnwerd-1-1000.stl` en `kerkje-van-oostum-garnwerd-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-kerkje-van-oostum-garnwerd.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (229085,0; 588779,1), in het schip, op het maaiveld van de wierde (NAP +4,60 m). Het AHN-maaiveld rond de kerk loopt af van NAP +4,98 m bij de toren tot +4,24 m voor de oostgevel.

- Lokale +X loopt langs de nok naar het oosten, 12,47 graden ten noorden van oost (xAxis 0,976395; 0,215991). Die richting komt uit beide langsgevels van de BAG-contour en uit de 3D BAG-dakvlakken.
- Lokale +Y wijst naar het noorden.
- De toren staat aan de westkant, met zijn midden op (-9,89; -0,06).
- De vlakke modelvoet ligt 0,3 m onder het maaiveld.

Het model vervangt BAG-pand 0053100000007620 (kerk en toren). Elf maaiveldpunten liggen 0,7 m buiten de gevels van schip en toren.

## Onderdelen

- **Schip**: 15,95 bij 7,65 m (BAG), onder een zadeldak van 56,3 graden (1,5 m per m; 3D BAG 1,48 en 1,54). De nok ligt op NAP +15,0 m (3D BAG 15,06, AHN 14,95), de goot aan de muur op NAP +9,26 m. De goot heeft 0,25 m overstek op een schuine kraag.
- **Schild boven de oostgevel**: 59,6 graden (1,707 m per m, 3D BAG), even hoge goot rondom; de nok eindigt 3,36 m voor de oostgevel.
- **Westgevel van het schip**: topgevel tegen de toren, met een opstaande gevelrand van 0,7 m breed en 0,3 m boven het dakvlak.
- **Zuidgevel**: rondboogdeur bij de toren, twee vensters (nis van 1,05 m breed) en zes smalle blinde rondbogen van 0,8 m breed.
- **Noordgevel**: drie vensters en de dichtgezette doorgang van 1,6 m breed.
- **Oostgevel**: twee vensters.
- **Toren**: 4,31 bij 5,31 m (BAG), muren tot NAP +15,48 m, dwars zadeldak van 57,7 graden (1,58 m per m; 3D BAG 1,65 en 1,51) met de nok noord-zuid op NAP +18,88 m (AHN 18,7 tot 19,1). Topgevels op het noorden en zuiden, goot van 0,2 m op een kraag aan de oost- en westzijde.
  - Elke topgevelzijde heeft een rondboogalmgat als nis van 1,2 m breed.
  - In de noordzijde zit de torendeur, in de zuidzijde een klein venster.
- **Steunberen**: twee schuine steunberen tegen de westzijde van de toren, op de hoeken, 0,95 m breed, 2 m uit de muur, van 4 m aan de muur tot 0,6 m aan het eind.
- **Portaaltje**: houten portaaltje van 1,6 bij 1,4 m tegen de noordzijde van de toren, naast het schip, met een lessenaarsdak van 2,7 naar 2,2 m.

## Geschat en weggelaten

De contouren komen uit de BAG, de dakhellingen, nokken en goten uit de 3D BAG (LoD2.2) en het AHN-DSM (0,5 m); de hellingen zijn per dak symmetrisch gemaakt. Het maaiveld komt uit het AHN-DTM. Het AHN is rond de kerk deels vervuild door boomkruinen.

Uit foto's geschat zijn:

- de indeling en de maten van vensters, blinde bogen, deuren en almgaten;
- de steunberen (die staan niet in de BAG-contour);
- het portaaltje;
- de opstaande gevelrand van de westgevel.

Alle rondbogen zijn als nis met een spitse top van 50 graden gemodelleerd, zodat ze printbaar blijven.

Weggelaten op 1:1000:

- de pinakels op de toppen van de torengevels (circa 0,5 m);
- de windvaan;
- de regenpijpen en de tekening van de monniken-en-nonnenpannen;
- de grafzerken op het kerkhof.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging en, op 1:1000, het volume en de doorsneden na overhangopvulling (geen meetbare toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 4 PDOK-gebouwen in de uitsnede, zonder 5. De voet ligt mediaan 0,77 m onder het PDOK-maaiveld (min 0,37, max 0,99); de wierde loopt naar het oosten af.

## Bronnen

- [3D BAG pand 0053100000007620](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0053100000007620): contour en dakvlakken.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de nokken, goten en het maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): het schild en het dwarse torendak.
- [Rijksmonument 15575](https://monumentenregister.cultureelerfgoed.nl/monumenten/15575).
- [Wikipedia: Kerkje van Oostum](https://nl.wikipedia.org/wiki/Kerkje_van_Oostum): de bouwgeschiedenis, het dwarse torendak en de steunberen.
- Wikimedia Commons: foto's van de zuid-, noord- en oostgevel en van de toren. De lijst staat onder `sources` in de JSON.
