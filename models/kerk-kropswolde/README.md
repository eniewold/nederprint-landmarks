# Kerk van Kropswolde (Kropswolde)

De hervormde kerk van Kropswolde (rijksmonument 22272) staat op het kerkhof van het dorp. Het is een driezijdig gesloten zaalkerk uit 1773 met ingezwenkte steunberen langs de muren. De vrijstaande middeleeuwse toren bleef bij de herbouw staan, maar is in 1888 gesloopt. In zijn plaats bouwde G. Bonsema tegen de westgevel een nieuwe toren met vier geledingen en een spits. De kerk is in 1986 gerestaureerd en is sinds 2005 van de Stichting Oude Groninger Kerken. De BAG noemt 1773 als bouwjaar.

## Bestanden

- `kerk-kropswolde.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `kerk-kropswolde.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `kerk-kropswolde-1-1000.stl` en `kerk-kropswolde-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-kerk-kropswolde.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (244450,42; 574378,59), midden tussen de langsgevels van de zaal, onder de nok, op NAP +1,8 m. Dat is het maaiveld langs de zuidgevel (AHN-DTM 1,7 tot 1,9). Aan de noordkant ligt het maaiveld op NAP +2,2 tot 2,4, voor de toren op 2,3 en aan de oostkant op 2,2.

- Lokale +X loopt langs de langsgevels naar de koorsluiting, 0,23 graden ten zuiden van oost (xAxis 0,999992; -0,004090). Die richting komt uit beide langsgevels van de BAG-contour en valt samen met de nok in het AHN-DSM.
- Lokale +Y wijst naar het noorden. De toren staat op -X.
- `groundOffsetMetres` is -0,3.

Het model vervangt BAG-pand 0018100000070109: kerk en toren zijn één pand. De dichtstbijzijnde andere panden liggen meer dan 20 m verderop. De twaalf maaiveldpunten liggen 0,7 m buiten de gevels: langs beide langsgevels, voor de westgevel en de toren, en voor de drie vlakken van de koorsluiting.

## Onderdelen

- **Zaal met koorsluiting**: 10,63 m breed en 23 m lang tot de sluiting (BAG). De sluiting heeft twee schuine vlakken van 4,6 m en een oostvlak van 4,6 m, tot 26,5 m vanaf de westgevel.
  - Zadeldak met vlakken van 46 graden (1,05 m per m, AHN-vlakfit; zuid 1,055, noord 1,047) op een goot van NAP +9,6 m. De nok ligt op NAP +15,2 m.
  - Over de sluiting loopt het dak door als schild. Het oostvlak heeft een helling van 1,372 m per m (54 graden, vlakfit). De schuine vlakken zijn zo steil dat alle dakvlakken in één punt op de nok samenkomen.
  - Langs de langsgevels en de sluiting zit een overstekende goot van 0,3 m, met de onderkant als kraag van 45 graden.
- **Steunberen**: drie per langsgevel tussen de traveeën, één op elke westhoek van de langsgevels en één op elke hoek van de sluiting. Ze zijn 0,9 m breed en staan 0,35 m voor de muur, tot 6,6 m boven het maaiveld, met een afzaat van 45 graden. De ingezwenkte voet steekt 0,8 m uit tot 1 m hoogte en gaat met 45 graden terug naar de schacht.
- **Vensters**: vier rondboogvensters per langsgevel, midden in de traveeën, en één in elk schuin vlak van de sluiting. In het oostvlak zit een blinde boognis.
- **Westgevel**: een topgevel van 0,5 m dik die 0,3 m boven het dak uitsteekt, met schouderstukken op goothoogte. Aan weerszijden van de toren zit een blinde boognis.
- **Toren (1888)**: 3,16 bij 3,66 m (BAG), tegen het midden van de westgevel.
  - Kroonlijst op NAP +17,2 m, 0,3 m overstek met een kraag van 45 graden. Het AHN meet 17,2 tot 17,7 m met de balustrade.
  - Achtkante spits van 2,0 m over de vlakken, tot NAP +25,0 m.
  - Westgevel: spitsboogdeur, twee lancetvensters, het uurwerk en twee galmgaten.
  - Noord- en zuidgevel: een rozet onderin, één lancetvenster, een rozet in de derde geleding en twee galmgaten.

## Geschat en weggelaten

De contouren komen uit de BAG. Met vlakfits op het AHN-DSM (0,5 m) zijn bepaald:

- de dakhellingen, de goot en de nok van de zaal en de sluiting;
- de hoogte van de kroonlijst van de toren.

Het maaiveld komt uit het AHN-DTM.

Uit foto's geschat zijn:

- de plaats en maten van vensters, deur, lancetten, rozetten, uurwerk, galmgaten en blinde nissen;
- de geledingen van de toren (4,7, 9,0 en 12,1 m boven het maaiveld);
- de vorm en hoogte van de steunberen;
- de breedte en de top van de spits. Het AHN geeft 24,7 m op een cel van 0,5 m; de foto's geven 6,8 m boven de kroonlijst.

Alle rondbogen, de rozetten en het uurwerk zijn als nis met een spitse top van 50 graden gemodelleerd, zodat ze printbaar blijven.

Weggelaten op 1:1000:

- de open balustrade op de kroonlijst van de toren (leuning);
- de spitsboogfries onder de kroonlijst;
- de witte waterlijsten tussen de geledingen;
- het pijpje op de top van het schilddak en de ontluchtingen op het dak (kleiner dan 0,9 m);
- de windvaan en het kruis;
- de dakgoten en regenpijpen.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging en, op 1:1000, het volume en de doorsneden na overhangopvulling (minder dan 3 % toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 21 PDOK-gebouwen in de uitsnede, zonder 22.

De voet ligt mediaan 0,58 m onder het PDOK-maaiveld (min 0,36, max 0,79).

## Bronnen

- [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour en bouwjaar.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de toren en het maaiveld.
- [Rijksmonument 22272](https://monumentenregister.cultureelerfgoed.nl/monumenten/22272): de omschrijving.
- [Wikipedia: Kerk van Kropswolde](https://nl.wikipedia.org/wiki/Kerk_van_Kropswolde): de bouwgeschiedenis.
- [Wikimedia Commons: Kerk van Kropswolde](https://commons.wikimedia.org/wiki/Category:Kerk_van_Kropswolde): foto's van de zuid-, oost- en noordwestzijde.
