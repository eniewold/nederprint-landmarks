# Kerk van Harkstede (Harkstede)

De hervormde kerk van Harkstede aan de Hoofdweg 63 (rijksmonument 33807) is een gotiserende, eenbeukige zaalkerk. Henric Piccardt liet haar in 1692-1700 bouwen, nadat hij de middeleeuwse kerk had laten afbreken. De dertiende-eeuwse toren van die kerk bleef staan en staat nu tegen de zuidgevel. Aan de noordkant ligt een aanbouw met de grafkelder van Piccardt en Rengers, de herenkamer en een kamer daarboven. De kerk is in 1933 gerestaureerd. De BAG noemt 1700 als bouwjaar.

## Bestanden

- `kerk-van-harkstede.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `kerk-van-harkstede.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `kerk-van-harkstede-1-1000.stl` en `kerk-van-harkstede-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-kerk-van-harkstede.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (242329,06; 581492,34), midden tussen de langsgevels van het schip, onder de nok, op NAP -1,0 m. Dat is het maaiveld aan de zuid- en oostkant (AHN-DTM -1,0 tot -1,1). Aan de noordkant (kerkhof) ligt het maaiveld op NAP -0,2 tot -0,5, voor de westgevel op -0,55.

- Lokale +X loopt langs de nok naar het oosten, 20,0 graden ten noorden van oost (xAxis 0,939693; 0,342020). Die richting komt uit beide langsgevels van de BAG-contour en valt samen met de nok in het AHN-DSM.
- Lokale +Y wijst naar het noorden. De westgevel ligt op -X, de koorsluiting op +X.
- `groundOffsetMetres` is -0,4. Met -0,3 lag de voet in de controle-export op één punt maar 0,12 m onder het PDOK-maaiveld.

Het model vervangt BAG-pand 0040100000011121: kerk, toren en noordaanbouw zijn één pand. De dichtstbijzijnde andere panden liggen meer dan 25 m verderop. De twaalf maaiveldpunten liggen 0,7 tot 1 m buiten de gevels, aan alle vier kanten en rond de toren.

## Onderdelen

- **Schip met koorsluiting**: 9,14 m breed (BAG). Het schip is recht tot 17,6 m achter de westgevel en sluit dan driezijdig, met schuine vlakken van 45 graden en een oostvlak van 3,7 m.
  - Eén dak met vlakken van 56 graden (1,5 m per m, AHN-vlakfit) op een goot van NAP +11,1 m. De nok ligt op NAP +17,9 m.
  - Over de sluiting loopt het dak door in drie vlakken met dezelfde helling. Het oostvlak geeft in de fit 1,57 m per m.
- **Steunberen**: twee per zijgevel van het schip en vier diagonaal op de hoeken van de sluiting, 0,84 m breed en 1,08 m diep (BAG). Ze hebben een versnijding op ongeveer 5,5 m en eindigen met een schuine zetel onder de goot.
- **Westgevel**: een topgevel van 0,7 m dik, die 0,35 m boven het dak uitsteekt, met een vaas op de top.
  - Twee getrapte lisenen (BAG: 1,12 m voor de gevel) lopen tot aan de dakrand en hebben elk een vaas.
  - Het ingangsportaal steekt 0,3 m uit, met de deur in een nis. De reliëfsteen hoger in de gevel steekt 0,25 m uit. In de top zit een oculus.
  - Voor de gevel ligt een bordes van 4,7 bij 6,4 m op NAP +0,3 m (AHN), met een trede ervoor en vijf treden naar de deur.
  - Een steile zijtrap loopt in de noordhelft van de gevel naar de galerijdeur.
- **Zijgevels**: hoge vensters als spitse nissen. Er zitten er twee in het westdeel van elke zijgevel, één tussen toren of aanbouw en de sluiting, en één in elk schuin vlak van de sluiting.
- **Noordaanbouw**: 6,4 bij 5,2 m (BAG), met een eigen zadeldak dwars op het schip.
  - Het dak heeft een helling van 1,48 m per m, een goot op NAP +11,25 m en een nok op NAP +16,0 m (AHN-vlakfit). Het snijdt het dak van het schip in een kilgoot.
  - De noordgevel is een topgevel die 0,35 m boven het dak uitsteekt, met een vaas op de top en twee hoge vensters.
  - In de westgevel zitten een deur en een venster, in de oostgevel een venster.
- **Toren**: 6,5 bij 6,0 m. De noordgevel valt deels in de zuidmuur van het schip.
  - Tentdak van 59 graden (1,65 m per m, AHN-vlakfit) op een goot van NAP +13,1 m, met een korte nok op NAP +18,05 m.
  - Vier spaarnissen in de zuidgevel en gekoppelde galmgaten in de zuid-, west- en oostgevel. Onderin de westgevel zit een deur.
  - Achtkante lantaarn van 1,6 m breed, van NAP +16,4 m (in het dak) tot +19,9 m. Daarboven een afgeschuinde kroonlijst, een klokvormige kap, een bovenlantaarn van 0,9 m en een spits tot NAP +22,8 m. Het AHN meet de lantaarn tot +22,2 m.

## Geschat en weggelaten

De contouren komen uit de BAG. Met vlakfits op het AHN-DSM (0,5 m) zijn bepaald:

- de dakhellingen, goten en nokken van het schip, de sluiting, de noordaanbouw en de toren;
- de plaats van de lantaarn;
- de hoogte van het bordes.

Het maaiveld komt uit het AHN-DTM.

Uit foto's geschat zijn:

- de plaats en maten van vensters, deuren, galmgaten, spaarnissen, portaal, reliëfsteen en oculus;
- de vazen, de trappen en de versnijdingen van steunberen en lisenen;
- de vorm van de lantaarn boven het AHN.

Hoe diep de toren in het schip doorloopt, is aangenomen: de noordgevel ligt op 0,57 m binnen de zuidmuur, omdat de top van het tentdak in het DSM op dat midden ligt.

Alle rond- en spitsbogen zijn als nis met een spitse top van 50 graden gemodelleerd, zodat ze printbaar blijven.

Weggelaten op 1:1000:

- de open bogen van de lantaarn, die gesloten zijn;
- de wijzerplaat van de toren;
- de windvaan;
- de leuningen van de trappen;
- de lage muurtjes en plantenbakken op het bordes;
- de ingang van de grafkelder onder de zijtrap;
- de dakgoten en regenpijpen.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging en, op 1:1000, het volume en de doorsneden na overhangopvulling (geen meetbare toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 20 PDOK-gebouwen in de uitsnede, zonder 21.

De voet ligt mediaan 0,78 m onder het PDOK-maaiveld (min 0,22, max 1,37). Het maximum valt aan de hogere noordkant bij het kerkhof.

## Bronnen

- [3D BAG pand 0040100000011121](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0040100000011121) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour en hoogtes.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de toren, het bordes en het maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): de dakvormen en de lantaarn.
- [Rijksmonument 33807](https://monumentenregister.cultureelerfgoed.nl/monumenten/33807).
- [Wikipedia: Kerk van Harkstede](https://nl.wikipedia.org/wiki/Kerk_van_Harkstede): de bouwgeschiedenis.
- [Wikimedia Commons: Kerk van Harkstede](https://commons.wikimedia.org/wiki/Category:Kerk_van_Harkstede): foto's van alle kanten.
