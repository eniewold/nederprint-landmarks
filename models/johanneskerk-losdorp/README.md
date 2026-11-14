# Johanneskerk (Losdorp)

De Johanneskerk van Losdorp (rijksmonument 9480) staat midden op een radiale wierde, op een kerkhof dat door een gracht wordt omringd. De zaalkerk van drie traveeën gaat terug op een 13e-eeuwse opzet en is in 1775-1776 met oud materiaal herbouwd. Ze heeft lisenen, rondboogvensters en een zadeldak tussen sluitgevels. De voorgevel staat iets schuin op de zijmuren. De toren aan de westkant is in 1662 vernieuwd en stond eerst los van de kerk. Later is hij via een tussenlid met de kerk verbonden. In 1848 is de toren verhoogd en kreeg hij galmgaten met spitsbogen en een opengewerkte houten bekroning. Ten zuiden van de toren staat een houten, achtkante consistorie. De kerk is sinds 2014 van de Stichting Oude Groninger Kerken. De BAG noemt 1776 als bouwjaar.

## Bestanden

- `johanneskerk-losdorp.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `johanneskerk-losdorp.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `johanneskerk-losdorp-1-1000.stl` en `johanneskerk-losdorp-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-johanneskerk-losdorp.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (251163,15; 599963,47), midden in het schip, op NAP +3,4 m. Dat is het maaiveld langs het schip op de wierde (AHN-DTM: noord 3,5, oost 3,4, zuid 3,2 tot 3,4). Bij de toren en de consistorie ligt het maaiveld op NAP +3,0 tot 3,1.

- Lokale +X loopt langs de langsgevels naar het oosten, 7,88 graden ten noorden van oost (xAxis 0,990564; 0,137051). Die richting komt uit beide langsgevels van de BAG-contour en valt samen met de nok in het AHN-DSM.
- Lokale +Y wijst naar het noorden. De toren staat op -X, de consistorie op -X en -Y.
- `groundOffsetMetres` is -0,45 in plaats van -0,3. De twaalf maaiveldpunten liggen 0,8 tot 1 m buiten het schip: langs beide langsgevels, voor de oostgevel en aan de noordkant van het tussenlid. Het lagere maaiveld bij de toren en de consistorie valt erbuiten, zodat het schip niet wegzakt. Met -0,3 kwam de voet bij de consistorie maar 0,09 m onder het PDOK-maaiveld.

Het model vervangt BAG-pand 0010100000017065. Kerk, tussenlid, toren, gang en consistorie zijn samen één pand. Er raken geen andere panden het model.

## Onderdelen

- **Schip**: 19,3 m lang en 9,04 m breed (BAG). De westgevel loopt schuin van u -9,80 (zuid) naar -9,45 (noord).
  - Zadeldak met de nok op NAP +16,3 m. Volgens het AHN en de 3D BAG ligt de nok 0,2 m ten zuiden van het midden.
  - Het noordvlak helt 1,33 m per m en het zuidvlak 1,42 m per m (53 en 55 graden, DSM-fit). Beide goten liggen zo op NAP +10,0 tot 10,2 m.
  - Langs de langsgevels een overstekende goot van 0,3 m, met de onderkant als kraag van 45 graden.
- **Sluitgevels**: 0,5 m dik, ze steken 0,3 m boven het dak uit.
- **Lisenen**: op de vier hoeken, en per langsgevel twee tussen de drie traveeën. Ze zijn 0,9 m breed en staan 0,25 m voor de muur, met een afzaat van 45 graden onder de goot.
- **Vensters**: drie rondboogvensters per langsgevel (1,5 m breed) en een rondboogvenster in de oostgevel.
- **Toren**: 4,3 bij 4,3 m.
  - Witte kroonlijst op NAP +16,45 tot 16,75 m, 0,25 m overstek met een kraag van 45 graden.
  - Ingezwenkt tentdak tot NAP +18,45 m. Het is eerst flauw (3,4 m breed op 17,3 m) en loopt daarna steil omhoog.
  - Lantaarn met een uurwerkstoel van 2,4 m tot NAP +19,9 m en een klokkenstoel van 2,2 m tot 21,8 m, met een rondboog per zijde. Daarboven een kroonlijst van 2,5 m tot 22,05 m.
  - Achtkante leien naaldspits tot NAP +24,6 m.
  - Spitsboog-galmgaten in alle vier gevels en een rondboogopening halverwege in de noord- en zuidgevel. In de westgevel zit de rondboogdeur.
- **Tussenlid**: zadeldak met de nok op NAP +12,6 m en vlakken van 1,2 m per m. Aan de noordkant een lage uitbouw tot NAP +6,4 m.
- **Gang** naar de consistorie: plat dak op NAP +6,1 m.
- **Consistorie**: achthoek volgens de BAG.
  - Houten wanden tot NAP +5,3 m.
  - Leien tentdak met 0,35 m overstek (kraag van 45 graden) tot NAP +9,5 m.
  - Twee vensternissen.

## Geschat en weggelaten

De contouren komen uit de BAG. Uit het AHN-DSM (0,5 m) en de 3D BAG (LoD2.2) zijn bepaald:

- de dakhellingen, de goten en de nok van schip en tussenlid;
- de kroonlijst en het tentdak van de toren;
- de hoogte van de gang en de top van de consistorie.

Het maaiveld komt uit het AHN-DTM.

De toren staat niet op de BAG-contour, maar op de plek die het AHN-DSM en de ortho aangeven. Die leggen de bovenkant op v -3,0..2,0 en u -15,5..-11,0; de BAG zegt v -1,8..2,4. De schacht is daarom 4,3 bij 4,3 m rond (-13,15; -0,4). De plattegrond van de SOGK geeft 4,5 bij 4,3 m.

Uit foto's geschat zijn:

- de verhoudingen van de lantaarn (uurwerkstoel, klokkenstoel, kroonlijst, spits) en de breedte van de spits. De top op NAP +24,6 m komt uit de 3D BAG (24,55); het AHN-maximum van 26,2 m is de windvaan.
- de plaats en maten van vensters, deur, galmgaten en de nissen in de klokkenstoel;
- de lisenen.

Weggelaten op 1:1000:

- de balustrade en de open bogen van de klokkenstoel; die zijn nissen in een dichte lantaarn;
- de wijzerplaten;
- de windvaan, het kruis en de makelaar van de consistorie;
- de dakgoten en regenpijpen;
- de luiken in de topgevels;
- het hekwerk en de brug over de gracht.

Alle bogen zijn als nis van 0,35 m diep gemodelleerd, de rondbogen met een achtkantige boog.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert:

- de positie en de BAG-vervanging;
- op 1:1000 het volume en de doorsneden na overhangopvulling (minder dan 3 % toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 14 PDOK-gebouwen in de uitsnede, zonder 15.

De voet ligt mediaan 0,66 m onder het PDOK-maaiveld (min 0,24, max 0,75).

## Bronnen

- [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour en bouwjaar.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0010100000017065): de dakvlakken (LoD2.2).
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de toren en het maaiveld.
- [Rijksmonument 9480](https://monumentenregister.cultureelerfgoed.nl/monumenten/9480): de omschrijving.
- [Wikipedia: Kerk van Losdorp](https://nl.wikipedia.org/wiki/Kerk_van_Losdorp): de bouwgeschiedenis.
- [SOGK-folder](https://www.groningerkerken.nl/downloads/sogk_folder_kerk_losdorp_v3.pdf) en [kerkbeschrijving](https://www.groningerkerken.nl/downloads/losdorp_kerkbeschrijving_2021_herz_versie.pdf): de plattegrond, de traveeën en de toren.
- [Wikimedia Commons: Nederlands Hervormde Kerk, Losdorp](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Losdorp): foto's van de zuid-, noordoost- en noordwestzijde.
