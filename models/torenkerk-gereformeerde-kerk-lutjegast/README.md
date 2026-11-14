# Torenkerk (Lutjegast)

De Torenkerk van Lutjegast (Abel Tasmanweg 75, rijksmonument 18777) is de voormalige hervormde kerk van het dorp. Ze is in 1877 gebouwd naar ontwerp van A. Schotanus uit Zuidhorn, op de fundamenten van de middeleeuwse voorganger, en in 1922 gerestaureerd. In OpenStreetMap heet ze "Torenkerk Gereformeerde Kerk"; de gereformeerde kerk van 1922 aan de Abel Tasmanweg 99 is een ander model (`pkn-lutjegast`). De kerk is een bakstenen zaalkerk met een gepleisterde plint. Ze heeft een schilddak, en midden tegen de zuidgevel staat een korte dwarsvleugel met zadeldak. Daarvoor staat de toren van drie geledingen met een achtkante naaldspits. De BAG noemt 1877 als bouwjaar.

## Bestanden

- `torenkerk-gereformeerde-kerk-lutjegast.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `torenkerk-gereformeerde-kerk-lutjegast.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `torenkerk-gereformeerde-kerk-lutjegast-1-1000.stl` en `torenkerk-gereformeerde-kerk-lutjegast-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-torenkerk-gereformeerde-kerk-lutjegast.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (213283,22; 583594,21), midden in de zaal, op NAP +3,6 m. Dat is het maaiveld van het kerkhof rond de kerk (AHN-DTM 3,5 tot 3,8).

- Lokale +X loopt langs de langsgevels naar het oosten, 9,58 graden ten noorden van oost (xAxis 0,986058; 0,166404). Die richting komt uit de langsgevels van de BAG-contour en valt samen met de nok in de 3D BAG.
- Lokale +Y wijst naar het noorden. De dwarsvleugel en de toren staan op -Y.
- `groundOffsetMetres` is -0,4. De dertien maaiveldpunten liggen 0,75 m buiten de gevels: langs beide langsgevels, voor de kopse gevels, voor de dwarsvleugel en voor de toren.

Het model vervangt BAG-pand 0015100000005725. Zaal, dwarsvleugel en toren zijn samen één pand. Er raken geen andere panden het model.

## Onderdelen

- **Zaal**: 19,4 bij 9,54 m (BAG).
  - Goot op NAP +10,72 m en nok op NAP +15,02 m (3D BAG en AHN).
  - Schilddak: de langsvlakken hellen 42 graden, de schilden aan de kopse kanten 45 graden. De nok loopt van u -5,4 tot 5,4.
  - Goot met 0,6 m overstek op een kraag van 45 graden (de witte kroonlijst).
- **Lisenen**: 0,7 m breed en 0,25 m diep. Ze staan op de hoeken, in de noordgevel tussen de vier traveeën en in de kopse gevels op v -2,3 en 2,3.
- **Dwarsvleugel**: u -4,55..4,86, 2,3 m voor de zuidgevel.
  - Zadeldak met de nok noord-zuid op de hoogte van de zaalnok. De dakvoet ligt op dezelfde hoogte als de zaalgoot.
  - Zuidelijk een topgevel. De toren staat ervoor, zodat alleen de schouders naast de toren zichtbaar zijn.
  - Op de zuidhoeken hoekpijlers van 0,8 m tot NAP +11,6 m, met een piramidekapje tot 12,3 m.
- **Toren**: 3,94 bij 3,94 m.
  - Hoeklisenen van 0,8 m tot NAP +15,9 m, met een kapje tot 16,6 m.
  - Kroonlijst van 0,85 m hoog tot NAP +18,45 m, met 0,4 m overstek op een kraag.
  - Achtkante naaldspits van 2,3 m over de platte kanten, tot NAP +26,85 m.
  - In de zuidgevel de deur en daarboven een hoog rondboogvenster.
  - Twee galmgaten per gevel.
- **Vensters**:
  - hoge rondboogvensters: vier in de noordgevel, één in elk zuidgeveldeel naast de dwarsvleugel en één in elk zuidgeveldeel van de dwarsvleugel naast de toren;
  - ronde vensters van 1,4 m hoog in de buitenste velden van de oost- en westgevel;
  - in de westgevel daaronder een rondboogvenster.

## Geschat en weggelaten

De contouren komen uit de BAG. Uit de 3D BAG (LoD2.2) en het AHN-DSM (0,5 m) zijn bepaald:

- de dakhellingen, de goot en de nokken;
- de kroonlijst van de toren.

Het maaiveld komt uit het AHN-DTM.

De achterkant van de toren ligt in de dwarsvleugel, op de lijn van de zuidgevel van de zaal. De BAG geeft alleen de voorkant (1,7 m voor de dwarsvleugel). Het AHN-DSM toont de vlakke torenbovenkant tot ongeveer die lijn.

De spits is niet in de 3D BAG opgenomen. Het AHN-DSM geeft 24,8 m op 0,25 m van de as en 21,7 tot 22,1 m op 0,6 m. De top op NAP +26,85 m en de basis van 2,3 m zijn daaruit doorgetrokken en met foto's vergeleken.

Uit foto's geschat zijn:

- de plaats en maten van de lisenen, vensters, ronde vensters, deur en galmgaten;
- de hoekpijlers van de dwarsvleugel en de hoeklisenen van de toren;
- de verdeling van de torengevel.

Weggelaten op 1:1000:

- het ruitvormige metselwerk in de kopse gevels;
- de wijzerplaten;
- het getande fries langs de schouders van de dwarsvleugel;
- de windvaan en de makelaars op de schilden;
- de gepleisterde plint (ligt vrijwel in het muurvlak);
- de dakgoten en regenpijpen.

Alle bogen zijn als nis van 0,35 m diep gemodelleerd met een spitse top van 45 graden. De ronde vensters zijn ook nissen met een spitse top.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert:

- de positie en de BAG-vervanging;
- op 1:1000 het volume en de doorsneden na overhangopvulling (minder dan 3 % toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 17 PDOK-gebouwen in de uitsnede, zonder 18.

De voet ligt mediaan 0,57 m onder het PDOK-maaiveld (min 0,46, max 0,67).

## Bronnen

- [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour en bouwjaar.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0015100000005725): de dakvlakken (LoD2.2).
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de daken, de toren, de spits en het maaiveld.
- [Rijksmonument 18777](https://monumentenregister.cultureelerfgoed.nl/monumenten/18777): de omschrijving.
- [Wikipedia: Kerk van Lutjegast](https://nl.wikipedia.org/wiki/Kerk_van_Lutjegast): de bouwgeschiedenis en de architect.
- [Reliwiki](https://reliwiki.nl/index.php/Lutjegast,_Abel_Tasmanweg_75_-_Hervormde_Kerk): foto's van de zuid-, zuidoost- en noordwestzijde.
- [Wikimedia Commons: Hervormde kerk (Lutjegast)](https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Lutjegast)): foto's van de oost-, zuidoost-, zuidwest- en noordwestzijde, waaronder twee RCE-opnamen.
- [OpenStreetMap](https://www.openstreetmap.org/way/278972033): de naam en het BAG-pand.
