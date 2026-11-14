# Michaelkerk (Mensingeweer)

De Michaelkerk aan de Hoofdstraat 1 in Mensingeweer (rijksmonument 24004) staat op het kerkhof van de wierde. Het register beschrijft haar als een middeleeuws, recht gesloten kerkgebouw van drie traveeën diep, met een toren die "wel achttiende-eeuws" is. Achter de toren staan nog resten van de westelijke topgevel.

- Het metselwerk van kloostermoppen is sinds 1842 aan het schip verborgen onder een witte pleisterlaag.
- Het zadeldak eindigt aan de oostkant in een schild.
- Binnen staat het Schnitgerorgel uit 1698, dat in 1901 uit Pieterburen kwam.

De BAG noemt 1300 als bouwjaar.

## Bestanden

- `michaelkerk-mensingeweer.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `michaelkerk-mensingeweer.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `michaelkerk-mensingeweer-1-1000.stl` en `michaelkerk-mensingeweer-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-michaelkerk-mensingeweer.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (226805,72; 596571,13), op de nok, midden tussen de west- en de oostgevel van het schip. Hij ligt op NAP +2,6 m, het maaiveld aan de noord- en oostzijde (AHN-DTM 2,55 tot 2,65). Aan de zuidkant ligt de wierde hoger, op 2,8 tot 2,9.

- Lokale +X loopt langs de nok naar het oosten, 3,8 graden ten zuiden van oost (xAxis 0,997801; -0,066274). Die richting komt uit de vlakfit van beide dakvlakken en uit de goten in het AHN-DSM. De BAG-contour is scheef: de zuidgevel staat daarin op -5,1 en de noordgevel op -3,5 graden.
- Lokale +Y wijst naar het noorden. De toren staat op -X.
- `groundOffsetMetres` is -0,3.

Het model vervangt BAG-pand 1663100000005980: kerk en toren zijn één pand. Het dichtstbijzijnde andere pand ligt 18 m verderop. De twaalf maaiveldpunten liggen 0,5 tot 1 m buiten de gevels: langs beide zijgevels, voor de oostgevel, voor de toren en naast de toren.

## Onderdelen

- **Schip**: 16,15 m lang en 8,0 m breed tussen de muren (AHN-goten en BAG).
  - Zadeldak met vlakken van 47,9 graden (1,105 m per m, AHN-vlakfit), nok op NAP +12,47 m.
  - Goot op NAP +7,88 m, 0,15 m overstek op een kraag van 45 graden.
  - Boven de oostgevel een schild van 46 graden (vlakfit 1,035 m per m).
- **Lisenen**: op de hoeken en tussen de traveeën (u = -2,75 en 2,4, uit foto's en de ortho), 0,8 m breed en 0,3 m voor de gevel, tot net onder de goot. Aan de noordzijde springen ze onderaan 0,55 m voor de gevel, met een versnijding van 45 graden op NAP +4,6 m.
- **Gevels**:
  - In elke travee van beide langsgevels een spitsboogvenster in een spitse nis, 1,3 m breed.
  - In de oostgevel twee hoge smalle vensters.
  - Alles is als blinde nis gemodelleerd.
- **Westelijke topgevel**: 0,8 m dik en 0,35 m boven het dakvlak, aan weerszijden van de toren zichtbaar, met daarin aan beide kanten een blinde nis.
- **Toren**: 2,85 bij 3,1 m, muren tot NAP +13,85 m.
  - Een kroonlijst op een kraag van 45 graden, met 0,15 m overstek.
  - Een tentdak van 66 tot 68 graden tot NAP +17,9 m.
  - De ingang in de westgevel.
  - Een galmgat in de west-, zuid- en noordgevel. In de oostgevel zit het galmgat boven de topgevel en is het lager.

## Geschat en weggelaten

De contouren komen uit de BAG en het AHN. Met vlakfits op het AHN-DSM (0,5 m) zijn bepaald:

- de dakhellingen, de nok en de goot van het schip en het schild;
- de omhullende en de top van het tentdak (DSM-top 17,4 op een pixel van 0,5 m; 3D BAG 17,5);
- de as van het gebouw.

De torenmaten komen uit de omhullende van het tentdak. De BAG heeft de westgevel van de toren 0,3 m oostelijker. Het maaiveld komt uit het AHN-DTM.

Uit foto's geschat zijn:

- de plaats en maten van de vensters, de nissen, de ingang en de galmgaten;
- de plaats van de lisenen en de versnijding aan de noordzijde;
- hoe ver de topgevel boven het dak uitsteekt;
- de hoogte van de kroonlijst van de toren.

Alle bogen zijn als nis met een spitse top van 50 graden gemodelleerd.

Weggelaten op 1:1000:

- de lichte uitzwenking onderaan het tentdak;
- de windvaan, de muurankers en het ventilatiepijpje op het dak;
- het kleine venster boven de ingang en de smalle lichtspleten in de toren;
- de donkere plint (alleen kleur);
- de bomen en de grafstenen op het kerkhof.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging en de maaiveldpunten, en op 1:1000 het volume en de doorsneden na overhangopvulling (minder dan 3 % toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 20 PDOK-gebouwen in de uitsnede, zonder 21.

De voet ligt mediaan 0,57 m onder het PDOK-maaiveld (min 0,33, max 0,70).

## Bronnen

- [3D BAG pand 1663100000005980](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1663100000005980) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour en hoogtes.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de toren en het maaiveld.
- [Rijksmonument 24004](https://monumentenregister.cultureelerfgoed.nl/monumenten/24004).
- [Wikipedia: Michaelkerk (Mensingeweer)](https://nl.wikipedia.org/wiki/Michaelkerk_(Mensingeweer)): de bouwgeschiedenis.
- [Wikimedia Commons: Michaelkerk (Mensingeweer)](https://commons.wikimedia.org/wiki/Category:Michaelkerk_(Mensingeweer)): foto's van alle kanten.
