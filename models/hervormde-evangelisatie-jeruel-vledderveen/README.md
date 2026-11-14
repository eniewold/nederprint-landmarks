# Hervormde Evangelisatie Jeruël (Vledderveen)

De Hervormde Evangelisatie Jeruël staat iets teruggerooid aan de Waterschapsweg in Vledderveen, gemeente Stadskanaal. Het is een sobere bakstenen evangelisatiekerk met neogotische elementen en een dakruiter.

- De evangelisatievereniging kwam vanaf 1907 bijeen in een houten lokaal op deze plek. In 1914 ontwierp F. Boiten de stenen kerk voor de hervormde gemeente; ze werd op 5 april 1915 in gebruik genomen.
- De consistorie zit achter in het gebouw, achter een houten scheidingswand.
- De kerk is rijksmonument (516269) en is in 2007–2008 gerestaureerd, met een nieuw dak. Rechts ervan staat de voormalige pastorie uit 1912, die niet beschermd is.

## Bestanden

- `hervormde-evangelisatie-jeruel-vledderveen.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `hervormde-evangelisatie-jeruel-vledderveen.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `hervormde-evangelisatie-jeruel-vledderveen-1-1000.stl` en `hervormde-evangelisatie-jeruel-vledderveen-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-hervormde-evangelisatie-jeruel-vledderveen.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (263868,58; 556021,62), het midden van de BAG-contour, op NAP +6,75 m. Dat is het maaiveld rond de kerk (AHN-DTM 6,7 tot 6,9).

- Lokale +X loopt langs de nok naar de achtergevel, 36,6 graden ten noorden van oost (xAxis 0,802817; 0,596225). De langsgevels in de BAG staan op 36,06 graden en de nok uit de vlakfit van beide dakvlakken op 37,2 graden; het model neemt het midden.
- Lokale +Y wijst naar het noordwesten.
- De voorgevel met de dakruiter staat op -X (zuidwest).
- `groundOffsetMetres` is -0,3.

Het model vervangt BAG-pand 0037100000010174. De voormalige pastorie (0037100000010173) en het schuurtje uit 2008 (0037100000010178) zijn losse panden en staan in PDOK op een normale hoogte. De tien maaiveldpunten liggen 0,8 m buiten de gevels: vier langs elke zijgevel en één voor elke kopgevel.

## Onderdelen

- **Kerkzaal**: 15,17 bij 8,67 m (BAG).
  - Zadeldak van 46,7 graden (vlakfit 1,06 en 1,05 m per m; 3D BAG 47 graden), nok op NAP +16,65 m (3D BAG 16,69), dakvlak op de muur op NAP +12,06 m.
  - Bakgoot met 0,3 m overstek langs beide zijgevels, op een kraag van 45 graden.
- **Topgevels** voor en achter: 0,45 m dik in de top en 0,3 m boven het dak. Op de gootlijn zitten uitkragende schouders die 0,45 m buiten de zijgevel steken, met een kraag van 45 graden eronder.
- **Dakruiter**: midden op de nok, 0,55 m achter de voorgevel.
  - Een onderbouw van 1,2 m in het vierkant tot NAP +18,5 m.
  - Een kroonlijst van 1,5 m op een kraag van 45 graden.
  - Een uitlopende voet en een vierzijdige spits van 1,0 m breed tot de top op NAP +20,2 m.
- **Voorgevel** (zuidwest): drie hoge blinde spitsboognissen van 2,15 m breed.
  - In het midden de entree (1,35 m) met daarboven het roosvenster (1,3 m); deze nis reikt tot 7,85 m boven het maaiveld.
  - Links en rechts een groot venster van 1,4 m breed.
- **Zijgevels**: zes traveeën van 2,53 m, elk met een blinde spitsboognis van 1,65 m breed en een venster van 1,0 m.
  - In de vijfde travee van de zuidoostgevel zit in plaats van een venster de deur met het hoge bovenlicht.
- **Achtergevel** (noordoost): drie vensters zonder nis en een roosvenster van 1,0 m in de top.

## Geschat en weggelaten

Gemeten:

- de contour uit de BAG;
- de nok, de dakhelling en de richting van de nok uit het AHN-DSM (0,5 m), met vlakfits per dakvlak; de 3D BAG (LoD2.2) bevestigt de helling en de nokhoogte;
- de plaats en omvang van de dakruiter uit het DSM;
- het maaiveld uit het AHN-DTM.

Uit foto's op Reliwiki en Wikimedia Commons geschat zijn:

- de spits en de kroonlijst van de dakruiter. Het DSM ziet de dunne top niet; de top op NAP +20,2 m volgt uit het DSM-maximum van 19,3 m op 0,5 m van de as.
- de borstwering en de schouders van de topgevels;
- de gevelindeling: breedtes uit de frontale foto, hoogtes uit de schuine foto's, met de gootlijn als schaal. De frontale foto op Reliwiki is in de hoogte vertekend.
- de achtergevel, waarvan geen foto is gevonden: drie vensters en een roosvenster volgens de monumentomschrijving.

Alle bogen zijn als nis met een spitse top van 55 graden gemodelleerd. De roosvensters zijn achthoekige nissen met een spitse bovenkant.

Weggelaten op 1:1000:

- de galmgaten met driepasboog in de dakruiter, de windhaan en het kruis;
- de letters EVANGELISATIE en het jaartal 1914;
- de bakstenen lekdorpels en het trasraam;
- de gemetselde stoep van twee treden voor de entree en de trap bij de zijdeur;
- de regenpijpen;
- het toegangshek uit 1925 en de twee linden.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is (volume 1021 m³). De catalogustest controleert de positie, de BAG-vervanging en de maaiveldpunten, en op 1:1000 het volume en de doorsneden na overhangopvulling (toename minder dan 3 %).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 19 PDOK-gebouwen in de uitsnede, zonder 20; de steunopvulling is 0,2 mm³.

De voet ligt mediaan 0,46 m onder het PDOK-maaiveld (min 0,31, max 0,63).

## Bronnen

- [Reliwiki: Vledderveen, Waterschapsweg 32 - Jeruël](https://reliwiki.nl/index.php/Vledderveen,_Waterschapsweg_32_-_Jeru%C3%ABl): de geschiedenis, de monumentomschrijving en de foto's.
- [Rijksmonumentenregister 516269](https://monumentenregister.cultureelerfgoed.nl/monumenten/516269).
- [Wikimedia Commons: Kerk Waterschapsweg32 Vledderveen](https://commons.wikimedia.org/wiki/File:Kerk_Waterschapsweg32_Vledderveen.jpg): schuine foto van de voor- en noordwestgevel.
- [3D BAG pand 0037100000010174](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0037100000010174) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour, hoogtes en dakhelling.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de dakruiter en het maaiveld.
