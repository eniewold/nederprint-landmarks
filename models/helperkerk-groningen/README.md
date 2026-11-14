# Helperkerk Groningen (Groningen)

De Helperkerk aan de Coendersweg 58 in Helpman is een kerk met toren in laat-eclectische stijl (gemeentelijk monument 100891). Ze is gebouwd voor de Nederduitsch Hervormde gemeente als vervanger van een kerk uit 1875 aan de Helperkerkstraat en op 23 december 1900 ingewijd; de BAG noemt 1885 als bouwjaar. In 1938 is de kerk naar het oosten verlengd en verbreed (Nijhuis & Reker). Sinds 1991 is ze van de Evangelische Gemeente Groningen.

## Bestanden

- `helperkerk-groningen.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `helperkerk-groningen.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `helperkerk-groningen-1-1000.stl` en `helperkerk-groningen-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-helperkerk-groningen.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (234928,88; 579820,79), op de noklijn van het schip. Hij ligt op het maaiveld rond de kerk (NAP +5,90 m). Het AHN-maaiveld ligt rondom tussen NAP +5,8 en +6,05 m.

- Lokale +X loopt langs de nok naar het oosten, 17,5 graden ten noorden van oost (xAxis 0,953717; 0,300706). Die richting komt uit de BAG-gevels en de vlakfit van de dakvlakken.
- Lokale +Y wijst naar het noorden. De toren en de voorgevel aan de Coendersweg liggen op -X, de vleugel van 1938 op +X. De oostgevel van de vleugel staat tegen het buurpand.
- De vlakke modelvoet ligt op -0,4 m en `groundOffsetMetres` is -0,4.

Het model vervangt BAG-pand 0014100010907537. Het lage platte pand 0014100010964009 achter de noordkant en het buurpand aan de oostkant blijven staan. De veertien maaiveldpunten liggen 0,9 m buiten de langsgevels van schip en vleugel en voor de toren en de voorgevel.

## Onderdelen

- **Schip**: 9,76 m breed (BAG), van de voorgevel tot in de vleugel.
  - Zadeldak met vlakken van 35,1 graden (0,703 m per m, AHN-vlakfit). De nok ligt op NAP +16,51 m en loopt vlak door tot in het schilddak van de vleugel.
  - Het dakvlak staat op NAP +13,08 m op de muur, met 0,35 m overstek op een schuine kraag.
  - Vier hoge spitsboogvensters per langsgevel als blinde nis, met lisenen van 0,9 m daartussen.
- **Voorgevel**: een topgevel van 0,9 m dik met een afdekking 0,4 m boven het dak. Witte hoekpijlers van 1,0 m staan 0,3 m voor de gevel en buiten de langsgevels, tot de goot met een afgeschuinde kop. Naast de toren zitten twee brede spitsboogvensters.
- **Toren**: 2,73 bij 2,64 m (BAG), midden voor de voorgevel.
  - Rondboogdeur, daarboven een hoge nis tot 9,7 m aan de voorkant.
  - Op drie kanten een rondboogvenster; op alle vier kanten de wijzerplaat en twee galmgaten.
  - Witte kroonlijst met 0,3 m overstek, bovenkant NAP +21,2 m (AHN).
  - Achtkante leien spits met een klokvormige voet: van 2,9 m op de kroonlijst via 1,7 en 1,2 m naar de top op NAP +26,1 m.
- **Vleugel van 1938**: 10,4 bij 14,2 m onder een schilddak.
  - Oost- en westschild 32,4 graden, noord- en zuidschild 36,2 graden (AHN-vlakfit).
  - Korte nok dwars op het schip, even hoog als de nok van het schip; het zadeldak van het schip loopt er met kilgoten in door.
- **Portalen**: twee lage portalen met plat dak (2,3 m) in de hoeken tussen schip en vleugel, aan de noord- en de zuidkant.

## Geschat en weggelaten

De contour komt uit de BAG. Met het AHN-DSM (0,5 m) zijn bepaald:

- de dakhellingen, nokken en goten van schip en vleugel;
- de hoogte van de portalen en de westgevel van de vleugel;
- de kroonlijst van de toren en de top van de spits.

Het maaiveld komt uit het AHN-DTM.

Uit foto's en de luchtfoto geschat zijn:

- de geledingen van de toren (deur, nis, venster, wijzerplaat, galmgaten) en de vorm van de spits;
- de breedte van de hoekpijlers en de lisenen, en de plaats en maten van de vensters;
- de noordgevel, die op de foto's niet te zien is en gelijk aan de zuidgevel is aangenomen;
- de vleugel zonder vensters, zoals op de foto vanuit het zuidwesten.

Alle rondbogen zijn als nis met een spitse top van 50 graden gemodelleerd, zodat ze printbaar blijven.

Weggelaten op 1:1000:

- het rondboogfries langs de dakranden van de voorgevel en de witte gevelbanden;
- de naamsteen boven de deur, de makelaar met kruis en haan op de spits;
- de dakgoten, regenpijpen en zonnepanelen;
- het hekwerk langs de Coendersweg.

## Controle

De generator controleert dat de kerk één gesloten manifold met genus 0 is. De catalogustest controleert de positie en de BAG-vervanging. Op 1:1000 controleert hij ook het volume en de doorsneden na overhangopvulling: de toename blijft onder 3 %.

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 95 PDOK-gebouwen in de uitsnede, zonder 96. De voet ligt mediaan 0,52 m onder het PDOK-maaiveld (min 0,35, max 0,79).

## Bronnen

- [3D BAG pand 0014100010907537](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010907537): contour en dakhoogtes.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de daken, de toren en het maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): de schilden, de portalen en de dakranden.
- [Wikipedia: Helperkerk](https://nl.wikipedia.org/wiki/Helperkerk): de bouwgeschiedenis en de uitbreiding van 1938.
- [Reliwiki: Groningen, Coendersweg 58 - Helperkerk](https://reliwiki.nl/index.php/Groningen,_Coendersweg_58_-_Helperkerk): foto's van de voorgevel en de zuidwestkant.
- [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:20120610_Helperkerk_Helpman_Groningen_NL.jpg): de toren en de spits.
