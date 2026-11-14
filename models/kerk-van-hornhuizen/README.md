# Kerk van Hornhuizen (Hornhuizen)

De hervormde kerk van Hornhuizen aan de Breweelsterweg 1 (rijksmonument 23670) is een neogotische zaalkerk uit 1850. Ze staat op de fundamenten van een iets grotere voorganger, tegen het onderste deel van een zware laatgotische toren uit de vijftiende eeuw. Het bovenste deel van de toren stortte in 1815 in; in 1818 werd hij verlaagd en kreeg hij een tentdak met een houten klokkenkast en een lantaarn ("peperbus"). De kerk is sinds 1978 van de Stichting Oude Groninger Kerken en werd in 1989 en 1996 gerestaureerd. De BAG noemt 1850 als bouwjaar.

## Bestanden

- `kerk-van-hornhuizen.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `kerk-van-hornhuizen.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `kerk-van-hornhuizen-1-1000.stl` en `kerk-van-hornhuizen-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-kerk-van-hornhuizen.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (219694,60; 600609,00), midden tussen de langsgevels van het schip en halverwege de lengte van het schip, op NAP +2,65 m. Dat is het maaiveld voor de westkant van de toren (AHN-DTM 2,6 tot 2,7). De kerk staat op de wierde: langs het schip ligt het maaiveld op NAP +3,05 tot +3,2.

- Lokale +X loopt langs de nok naar het oosten, 0,23 graden ten noorden van oost (xAxis 0,999992; 0,004014). Die richting komt uit de langsgevels van de BAG-contour en valt samen met de nok in het AHN-DSM.
- Lokale +Y wijst naar het noorden. De toren staat op -X, de koorsluiting op +X.
- `groundOffsetMetres` is -0,2. Met -0,1 lag de voet in de controle-export mediaan maar 0,55 m onder het PDOK-maaiveld.

Het model vervangt BAG-pand 1663100000000914: kerk, toren, steunberen en traptoren zijn één pand. De dichtstbijzijnde andere panden liggen meer dan 10 m verderop. De twaalf maaiveldpunten liggen 0,7 tot 1 m buiten de gevels: langs beide zijgevels, rond de sluiting en voor de toren.

## Onderdelen

- **Schip met koorsluiting**: 10,1 m breed en 20,2 m lang tot de sluiting (BAG). De sluiting is driezijdig, 3,5 m diep, met een oostvlak van 4,5 m.
  - Eén dak met vlakken van 49 graden (1,15 m per m, AHN-vlakfit) op een goot van NAP +8,7 m. De nok ligt op NAP +14,5 m.
  - Over de sluiting loopt het dak door in drie dakvlakken die samenkomen in het eind van de nok (vlakfit oostvlak: 1,49 m per m).
- **Lisenen**: tussen de vier traveeën en op de hoeken, 0,7 m breed en 0,3 m voor de gevel, tot net onder de goot; ook op de oostelijke hoeken van de sluiting.
- **Vensters**: vier spitsboogvensters per zijgevel en één in elke schuine zijde van de sluiting, 1,4 m breed, als spitse nissen. In het oostvlak de (niet meer gebruikte) deur.
- **Toren**: 6,9 bij 7,3 m, met muren tot NAP +17,2 m.
  - Tentdak van 48 graden (1,1 m per m, AHN-vlakfit) met een dakkapel met galmgat op het west- en het oostvlak.
  - Houten klokkenkast van 3,0 m in het vierkant tot NAP +22,7 m, een afgeschuinde kap, een achtkante lantaarn van 2,2 m breed en een koepel met een afgeschuinde voet tot NAP +26,95 m (DSM: 26,9).
  - Een deur onderin de westgevel en kleine rondboogvensters (als spitse nis) hoog in de west-, zuid- en noordgevel.
- **Steunberen**: op de twee westelijke hoeken een schuin aflopend blok van 2,3 bij 2,7 m (BAG). De voet is 1,35 m hoog; het bovenvlak loopt op tot NAP +10,0 m tegen de west- en zijgevel van de toren.
- **Traptoren**: 2,0 bij 1,1 m (BAG) in de hoek tussen de toren en de noordgevel van het schip, met een lessenaarsdakje van NAP +16,7 naar +16,1 m en een smal venster.

## Geschat en weggelaten

De contouren komen uit de BAG. Met vlakfits op het AHN-DSM (0,5 m) zijn bepaald:

- de dakhellingen, goten en nokken van het schip, de sluiting en het tentdak van de toren;
- de plaats en breedte van de klokkenkast en de hoogte van de koepel;
- de hoogte van de traptoren en het verloop van de steunberen (grof, er staan bomen naast).

Het maaiveld komt uit het AHN-DTM.

Uit foto's geschat zijn:

- de plaats en maten van vensters, deuren, lisenen en dakkapellen;
- de hoogte van de klokkenkast, de kap, de lantaarn en de vorm van de koepel;
- de vorm van de schuine steunberen: hoe hoog ze tegen de toren uitkomen is uit foto's en het DSM geschat.

Alle rond- en spitsbogen zijn als nis met een spitse top van 50 graden gemodelleerd, zodat ze printbaar blijven.

Weggelaten op 1:1000:

- de open bogen van de lantaarn, die gesloten is;
- de wijzerplaten van de klokkenkast;
- de windvaan en de bol op de koepel;
- de dakgoten, regenpijpen en het schoorsteenpijpje op het schip;
- het hek en de grafstenen op het kerkhof en de doolhoftuin.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging en, op 1:1000, het volume en de doorsneden na overhangopvulling (minder dan 3 % toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 14 PDOK-gebouwen in de uitsnede, zonder 15.

De voet ligt mediaan 0,65 m onder het PDOK-maaiveld (min 0,34, max 0,73).

## Bronnen

- [3D BAG pand 1663100000000914](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1663100000000914) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour en hoogtes.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de toren en het maaiveld.
- [Rijksmonument 23670](https://monumentenregister.cultureelerfgoed.nl/monumenten/23670).
- [Wikipedia: Kerk van Hornhuizen](https://nl.wikipedia.org/wiki/Kerk_van_Hornhuizen): de bouwgeschiedenis.
- [Wikimedia Commons: Hervormde kerk, Hornhuizen](https://commons.wikimedia.org/wiki/Category:Hervormde_kerk,_Hornhuizen): foto's van alle kanten.
