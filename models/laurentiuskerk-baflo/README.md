# Sint-Laurentiuskerk (Baflo)

De Sint-Laurentiuskerk aan de Kostersgang 8 in Baflo (rijksmonument 8578) is een van de oudste kerken van Groningen. De eenbeukige kerk met rechtgesloten koor ontstond in het begin van de 12e eeuw. In het schip zit nog tufsteen, het koor met rondboogvensters en -nissen is waarschijnlijk uit de 13e eeuw. De westgevel is begin 18e eeuw vernieuwd. Enkele meters ten zuidoosten van de kerk staat op het verhoogde kerkhof de vrijstaande, ongelede toren onder een zadeldak met dakruiter. De onderbouw van de toren is uit de 13e eeuw, rond 1500 werd hij waarschijnlijk verhoogd.

## Bestanden

- `laurentiuskerk-baflo.glb`: kaartmodel in meters met twee gesloten nodes, `building:kerk` en `building:toren`.
- `laurentiuskerk-baflo.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `laurentiuskerk-baflo-1-1000.stl` en `laurentiuskerk-baflo-1-100.stl`: printmodellen in millimeters (kerk en toren als twee losse delen).
- Generator: `scripts/generate-laurentiuskerk-baflo.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (229982,22; 597966,155), in het midden van de kerk, op het maaiveld NAP +5,35 m (AHN-maaiveld rond de kerk 5,25 tot 5,6 m). Lokale +X loopt langs de nok naar het oosten, 1,54 graden ten noorden van oost (xAxis 0,999639; 0,026875). Die richting is gemeten langs beide langsgevels van de BAG-contour. +Y wijst naar het noorden. De toren staat 1,7 graden gedraaid ten opzichte van de kerk, met het midden op (24,47; -11,47). De vlakke modelvoet ligt 0,3 m onder het maaiveld. Het model vervangt BAG-pand 0053100000006584 (de kerk) en 0053100000006392 (de toren). Zestien maaiveldpunten liggen 0,7 m buiten de gevels van kerk en toren.

## Onderdelen

- **Kerk**: 32,66 bij 11,04 m (BAG) onder een zadeldak van 51 graden (1,24 m per m, AHN en 3D BAG). De nok ligt op NAP +20,15 m. De goot ligt op de gevellijn op NAP +13,3 m, met een bakgoot van 0,4 m overstek op een kraag van 45 graden.
- **Topgevels**: beide topgevels steken 0,3 m boven de pannen uit en zijn 0,6 m dik.
- **Zuidgevel**: zes hoge spitsboogvensters (het westelijkste breder) en een dichtgezette deur tussen de eerste twee.
- **Noordgevel**: vier spitsboogvensters in het oostelijke deel en de dichtgezette doorgang van 2 m in het westelijke deel.
- **Oostgevel (koor)**: drie rondboogvensters, het middelste hoger, met een deur eronder, en drie blinde rondboognissen in de top.
- **Westgevel**: een rondboogdeur iets ten zuiden van het midden en twee luikvensters in de top.
- **Toren**: 6,85 bij 7,16 m aan de voet (BAG), naar de goot 0,17 m per kant smaller. De goten aan de oost- en westkant liggen op NAP +22,35 m, de nok (noord-zuid) op NAP +27,38 m, met dakvlakken van 57 graden en 0,25 m overstek op een kraag. De topgevels naar noord en zuid steken 0,3 m boven de pannen uit en hebben elk een blokje op de spits.
- **Torengevels**: noord en zuid een spitsboogdeur, een venstertje, een galmgat en een venstertje in de top. Oost en west hebben elk twee galmgaten naast elkaar.
- **Dakruiter**: een vierkante lantaarn van 1,1 m midden op de nok met een achtzijdige naald tot NAP +31,6 m.

## Geschat en weggelaten

De contouren komen uit de BAG. Nokken, goten en dakhellingen komen uit de 3D BAG (LoD2.2) en het AHN-DSM (0,5 m), en het maaiveld uit het AHN-DTM. De plaats van de vensters in de zuidgevel komt uit de luchtfoto. Uit foto's geschat zijn de plaats van de noordvensters en de doorgang, de maten van alle vensters, deuren, nissen en galmgaten, de opstand van de topgevels, de blokjes op de torengevels, de lantaarn en de hoogte van de naald (het AHN ziet op de nok NAP +30,8 m). De rondbogen zijn als nis met een spitse top van 50 graden gemodelleerd, zodat ze printbaar blijven. Weggelaten op 1:1000: het uurwerk en de zonnewijzer, de muurankers en de smalle schietgaten in de toren, de gevelstenen, de schoorsteentjes, de windvaan, de goten en de grafzerken.

## Controle

De generator controleert dat kerk en toren elk één gesloten manifold met genus 0 zijn. De catalogustest controleert de positie, de BAG-vervanging en, op 1:1000, per onderdeel het volume en de doorsneden na overhangopvulling (minder dan 3 % toename). Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 43 PDOK-gebouwen in de uitsnede, zonder 45. De voet ligt mediaan 0,49 m onder het PDOK-maaiveld (min 0,34, max 0,72).

## Bronnen

- [3D BAG pand 0053100000006584](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0053100000006584) en [0053100000006392](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0053100000006392): contouren, maaiveld en dakvlakken.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor nokken, goten, dakruiter en maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): de vensters in de zuidgevel en de plaats van de dakruiter.
- [Rijksmonument 8578](https://monumentenregister.cultureelerfgoed.nl/monumenten/8578).
- [Wikipedia: Sint-Laurentiuskerk (Baflo)](https://nl.wikipedia.org/wiki/Sint-Laurentiuskerk_(Baflo)): bouwgeschiedenis van kerk en toren.
- Wikimedia Commons: foto's van alle gevels en van de toren (zie `sources` in de JSON).
