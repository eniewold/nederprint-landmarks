# Pepergasthuiskerk (Groningen)

De Pepergasthuiskerk aan de Peperstraat 22 in Groningen is de kapel van het Geertruids- of Pepergasthuis. Het gasthuis is in 1405 gesticht; de kapel werd in 1482 gebouwd en aan Sint-Geertruid gewijd. De bakstenen voorgevel aan de Peperstraat is van 1834 (gevelsteen). De kapel ligt aan de noordkant van het eerste hof en is onderdeel van rijksmonument 18661. Binnen staat een orgel van Petrus van Oeckelen uit 1862. Sinds 1991 houdt de Stichting Oecumenische Vieringen Groningen er de zondagse vieringen.

## Bestanden

- `pepergasthuiskerk-groningen.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `pepergasthuiskerk-groningen.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `pepergasthuiskerk-groningen-1-1000.stl` en `pepergasthuiskerk-groningen-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-pepergasthuiskerk-groningen.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (234094,4; 581860,4), in het midden van de BAG-contour, op het maaiveld (NAP +5,85 m; het AHN-maaiveld ligt in de straat en het hof tussen NAP +5,8 en +5,9 m).

- Lokale +X loopt langs de nok naar het oosten, 17,6 graden boven oost (xAxis 0,953191; 0,302370). Die richting komt uit de BAG-gevels en de nok in het AHN.
- Lokale +Y wijst naar het noorden. De voorgevel aan de Peperstraat ligt op -X, de hofgevel op -Y.
- De vlakke modelvoet ligt op -0,3 m en `groundOffsetMetres` is -0,3.

Het model vervangt BAG-pand 0014100010956007. De noordwand en het westelijke deel van de zuidwand staan tegen andere panden van het gasthuis. Aan de oostkant loopt het dak in het echt door over de oostvleugel van het hof; daar eindigt het model op de BAG-grens en sluit het aan op de PDOK-reconstructie van de vleugel. De tien maaiveldpunten liggen in de straat voor de voorgevel en in het hof langs de zuidgevel; aan de noordkant staan andere panden tegen de kapel.

## Onderdelen

- **Zaal**: 25,25 bij 8,8 m (BAG), goot NAP +11,98 m, onder een steil zadeldak van 58,6 graden tot de nok op NAP +19,2 m (AHN: helling 1,64 aan beide kanten).
- **Voorgevel van 1834**: tuitgevel die 0,35 m boven het dakvlak uitsteekt, met een halfronde kroon. In de gevel zitten drie spitsboogvensters, de deur met boog, twee oculi en een kleiner oculus in de top.
- **Hofgevel**: zes hoge rondboogvensters op 3,15 m onder een kroonlijst. De kroonlijst steekt 0,45 m uit, met een onderkant van 45 graden.
- **Dakkapel** aan de hofzijde, tussen het derde en vierde venster, met een puntdak en een venster.
- **Dakruiter** op de nok, 2,6 m achter de voorgevel: een vierkante romp van 2 m met een galmgat per zijde, vier frontjes en een achtkante spits tot NAP +28,0 m.

## Geschat en weggelaten

De contour komt uit de BAG. De nok, de goot, de dakhelling en de plaats van de dakruiter komen uit het AHN-DSM (0,5 m), het maaiveld uit het AHN-DTM.

Uit foto's van Wikimedia Commons en Reliwiki geschat zijn:

- de hoogte van de romp van de dakruiter, de frontjes en de spits (in het DSM alleen een piek van NAP +27,7 m en enkele cellen rond NAP +21 m);
- het aantal vensters in de hofgevel (vier tot vijf op de foto's, zes over de hele lengte van het hof), hun maten en onderlinge afstand;
- de plaats en maten van de dakkapel;
- de maten van de vensters, de deur en de oculi in de voorgevel.

De rondbogen in de hofgevel en de deurboog zijn als nis met een spitse top gemodelleerd, zodat ze printbaar blijven. De oculi zijn twaalfhoekige nissen.

Weggelaten op 1:1000:

- de bol, de windwijzer en de haan op de spits (te dun);
- de wijzerplaat en de gevelsteen in de voorgevel, de ruitverdeling en de kozijnen;
- het kleine ronde dakraam in het zuidelijke dakvlak en de regenpijpen;
- het kleurverschil tussen de zwarte en de rode dakpannen.

## Controle

De generator controleert dat de kerk één gesloten manifold met genus 0 is. De catalogustest controleert de positie en de BAG-vervanging. Op 1:1000 controleert hij ook het volume en de doorsneden na overhangopvulling: de toename is 0,01 %.

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 41 PDOK-gebouwen in de uitsnede, zonder 43. De voet ligt mediaan 0,41 m onder het PDOK-maaiveld (min 0,27, max 0,52).

## Bronnen

- [Reliwiki: Groningen, Peperstraat 22 - Pepergasthuiskerk](https://reliwiki.nl/index.php/Groningen,_Peperstraat_22_-_Pepergasthuiskerk): geschiedenis, monumentomschrijving en foto's.
- [Wikipedia: Pepergasthuiskerk](https://nl.wikipedia.org/wiki/Pepergasthuiskerk) en [Pepergasthuis](https://nl.wikipedia.org/wiki/Pepergasthuis): stichting in 1405, kapel van 1482.
- [Rijksmonumentenregister 18661](https://monumentenregister.cultureelerfgoed.nl/monumenten/18661).
- [3D BAG pand 0014100010956007](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010956007) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour en buurpanden.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor het dak, de dakruiter en het maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): dak, dakkapel en hof.
- [Wikimedia Commons: Category:Pepergasthuis](https://commons.wikimedia.org/wiki/Category:Pepergasthuis): foto's van de voorgevel, de hofgevel en de dakruiter.
- [OpenStreetMap way 97631594](https://www.openstreetmap.org/way/97631594).
