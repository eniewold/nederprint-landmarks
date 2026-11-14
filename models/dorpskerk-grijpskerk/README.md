# Dorpskerk Grijpskerk (Grijpskerk)

De hervormde dorpskerk van Grijpskerk (rijksmonument 18789) is een eenbeukige zaalkerk. Ze is in 1605 herbouwd op de resten van een kerk die in 1582 verwoest was. In 1612 kwam er een houten dakruiter op de westkant; de BAG noemt 1612 als bouwjaar. In 1856 is de kerk gepleisterd en naar het oosten verlengd. Ze kreeg toen ook een classicistische oostgevel met de ingang onder het jaartal 1856. De spits van de dakruiter werd in 1872 afgebroken. Sinds december 2000 staat er weer een zeskante spits, naar het voorbeeld van de spits van vóór 1871.

## Bestanden

- `dorpskerk-grijpskerk.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `dorpskerk-grijpskerk.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `dorpskerk-grijpskerk-1-1000.stl` en `dorpskerk-grijpskerk-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-dorpskerk-grijpskerk.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (216239,03; 586745,69), in het midden van de BAG-contour op de nok. Hij ligt op het maaiveld rond de kerk (NAP +2,40 m). Het AHN-maaiveld ligt rondom tussen NAP +2,2 en +2,6 m.

- Lokale +X loopt langs de nok naar het oosten, 5,0 graden ten noorden van oost (xAxis 0,996195; 0,087156). Die richting komt uit de vlakfit van beide dakvlakken en de BAG-langsgevels.
- Lokale +Y wijst naar het noorden. De westgevel met de dakruiter ligt op -X, de oostgevel van 1856 op +X.
- De vlakke modelvoet ligt op -0,4 m en `groundOffsetMetres` is -0,3.

Het model vervangt BAG-pand 0056100000000508; er staan geen andere panden onder de kerk. De veertien maaiveldpunten liggen 0,8 m buiten de steunberen van de langsgevels en voor beide kopse kanten. Aan de oostkant liggen ze naast het bordes.

## Onderdelen

- **Schip**: 37,3 bij 8,94 m (BAG).
  - Zadeldak met vlakken van 51,0 graden (1,236 m per m, AHN-vlakfit). De nok ligt op NAP +14,57 m en loopt over de hele lengte vlak.
  - Het dakvlak staat op NAP +9,05 m op de muur (3D BAG: goot 9,0 tot 9,2).
  - Onder de goot zit een zware kroonlijst met 0,35 m overstek op een schuine kraag.
- **Steunberen**: brede steunberen in pilastervorm, 1,2 m breed en 0,35 m voor de muur, tot onder de kroonlijst. Hun voet loopt uit tot 0,65 m. Er staan er vier per langsgevel en één op elke westhoek.
- **Vensters**: per travee twee rondboogvensters als blinde nis. In de oostelijke travee van de zuidgevel zit een bredere, dichtgezette boog.
- **Westgevel**: een eenvoudige topgevel van 0,9 m dik die 0,35 m boven het dak uitsteekt. Hij heeft een rondboogdeur in het midden, twee kleine vensters en een venstertje in de top.
- **Dakruiter**: een vierkante romp van 2,8 m op de westkant van het dak, met een dichte onderbouw en daarboven de klokkenstoel. De vier open bogen zijn als spitse nissen gemodelleerd. De zeskante spits heeft een klokvormige voet van 3,5 m. De voet begint op 15,5 m en de top staat op NAP +33,0 m, het hoogste DSM-punt.
- **Oostgevel (1856)**:
  - hoekpilasters van 1,3 m breed tot NAP +10,5 m, met een kroonlijst; ze staan 0,3 m voor de gevel en 0,25 m buiten de langsgevels;
  - daartussen de gevel met een rand van 0,35 m boven het dak;
  - een verhoogd middendeel van 3,2 m breed tot net boven de nok, met een lijst en een blok voor de windvaan;
  - drie hoge rondboogvensters, het middelste boven de ingang.

## Geschat en weggelaten

De contour komt uit de BAG. Met het AHN-DSM (0,5 m) zijn bepaald:

- de dakhelling, de nok en de goot;
- de hoogte van de pilasters van de oostgevel;
- de plaats en de top van de spits.

Het maaiveld komt uit het AHN-DTM.

Uit foto's en de luchtfoto geschat zijn:

- de maten van de dakruiter, de klokkenstoel en de klokvormige voet van de spits (de voetmaat van 3,5 m komt van Wikipedia);
- de plaats van de steunberen, op de zuidgevel uit de luchtfoto en op de noordgevel gelijk aangenomen;
- de plaats en maten van de vensters, deuren en de dichtgezette boog;
- de breedte en de hoogte van het middendeel van de oostgevel.

Alle rondbogen zijn als nis met een spitse top van 50 graden gemodelleerd, zodat ze printbaar blijven.

Weggelaten op 1:1000:

- de wijzerplaat, de windvanen en de schoorsteen op het dak;
- de tandlijst onder de kroonlijst, de plint en de gevelbanden;
- de dakgoten en regenpijpen;
- het bordes voor de oostgevel en het hekwerk.

## Controle

De generator controleert dat de kerk één gesloten manifold met genus 0 is. De catalogustest controleert de positie en de BAG-vervanging. Op 1:1000 controleert hij ook het volume en de doorsneden na overhangopvulling: er is geen meetbare toename.

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 48 PDOK-gebouwen in de uitsnede, zonder 49. De voet ligt mediaan 0,53 m onder het PDOK-maaiveld (min 0,37, max 0,71).

## Bronnen

- [3D BAG pand 0056100000000508](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0056100000000508): contour en dakhoogtes.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor het dak, de dakruiter, de oostgevel en het maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): de steunberen en de dakruiter.
- [Rijksmonument 18789](https://monumentenregister.cultureelerfgoed.nl/monumenten/18789).
- [Wikipedia: Kerk van Grijpskerk](https://nl.wikipedia.org/wiki/Kerk_van_Grijpskerk): de bouwgeschiedenis en de spits van 2000.
- Wikimedia Commons: foto's van alle kanten, waaronder twee RCE-opnamen van de zuidoostkant. De lijst staat onder `sources` in de JSON.
