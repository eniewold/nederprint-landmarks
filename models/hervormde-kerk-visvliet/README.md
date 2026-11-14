# Hervormde kerk (Visvliet)

De hervormde kerk van Visvliet, oorspronkelijk gewijd aan Sint-Gangulfus, staat midden in het dorp in het westen van Groningen. Het is een gepleisterde, eenbeukige laatgotische zaalkerk met een driezijdig gesloten koor en een dakruiter.

- Een gedenksteen in de westgevel noemt 1427 als bouwjaar; het klooster Jeruzalem in Gerkesklooster liet de kerk bouwen. Kort daarna is ze naar het oosten verlengd. Die verlenging staat ruim vier graden anders dan het westelijke deel: de BAG-contour en de dakvlakken knikken 11 m uit de westgevel.
- De dakruiter stamt waarschijnlijk uit de zeventiende eeuw (klok 1630, windvaan 1693) en is in 1768 vernieuwd. Rond 1700 kwamen de rondboogvensters, in 1873 of vanaf 1885 het pleisterwerk.
- De kerk is rijksmonument (18799) en is sinds 1973 van de Stichting Oude Groninger Kerken; in 1979–1980 is ze gerestaureerd.

De BAG noemt 1650 als bouwjaar.

## Bestanden

- `hervormde-kerk-visvliet.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `hervormde-kerk-visvliet.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `hervormde-kerk-visvliet-1-1000.stl` en `hervormde-kerk-visvliet-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-hervormde-kerk-visvliet.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (212588,4; 586965,7), het midden van de BAG-contour, op NAP +2,3 m, het maaiveld rond de kerk (AHN-DTM 2,0 aan de westkant tot 2,6 aan de noordoostkant).

- Lokale +X loopt langs de nok van het oostelijke deel naar het koor, 5,0 graden ten noorden van oost (xAxis 0,996195; 0,087156). De langsgevels in de BAG staan op 4,96 en 5,12 graden, de vlakfit van beide dakvlakken in het AHN-DSM op 4,8 tot 5,0 graden.
- Het westelijke deel staat in een eigen stelsel op 9,0 graden (BAG 8,6 en 9,4, vlakfit 9,1). Beide nokken lopen door het midden van de knik.
- Lokale +Y wijst naar het noorden. De dakruiter staat op -X.
- `groundOffsetMetres` is -0,3.

Het model vervangt BAG-pand 0056100000001881. Het dichtstbijzijnde andere pand ligt 4 m ten westen en staat in PDOK op een normale hoogte. De twaalf maaiveldpunten liggen 0,8 m buiten de gevels: vijf langs de zuidgevel, vijf langs de noordgevel en één voor de westgevel en voor het koor.

## Onderdelen

- **Schip**: 30,8 m lang en 8,9 tot 9,1 m breed (BAG), in twee delen met een knik van 4 graden.
  - Zadeldak van 54 graden (vlakfit west 1,40 en 1,37, oost 1,43 en 1,33 m per m), nok op NAP +13,95 m (vlakfit 13,87 west en 14,0 oost, 3D BAG 13,85), goot op circa NAP +7,7 m.
  - Overstek van 0,3 m langs beide langsgevels en rond het koor, op een kraag van 45 graden (AHN: dakrand 0,3 m buiten de BAG-muur).
- **Koor**: driezijdig gesloten, met een schilddak van 59,7 graden (vlakfit oostvlak 1,71 m per m; 3D BAG 57 tot 59 graden). De koorvlakken beginnen 0,25 m boven de goot van het schip, zoals de vlakfit van het oostvlak aangeeft.
- **Westgevel**: kale topgevel van 0,6 m dik, als borstwering 0,35 m boven het dak.
- **Dakruiter**: 1,6 m achter de westgevel op de nok.
  - Een met leien beklede onderbouw van 2,1 m in het vierkant tot NAP +16,3 m (AHN-DSM: 2,0 bij 2,4 m, bovenkant 16,2 tot 16,3).
  - Een voetdak dat 0,2 m uitsteekt, op een kraag van 45 graden, oplopend tot de voet van de spits op NAP +16,75 m.
  - Een achtkante naaldspits van 1,6 m breed tot de top op NAP +20,5 m.
- **Steunberen**:
  - Twee zware, getrapte steunberen aan de zuidzijde van het westelijke deel (1,0 m breed, 1,0 m diep tot 3,8 m hoogte, daarboven 0,55 m diep tot 5,2 m), met afzaten van 50 graden.
  - Getrapte steunberen op de twee hoeken van de oostzijde van het koor, langs de bissectrice (0,95 m breed, 0,9 en 0,5 m diep).
- **Gevels** (alles als blinde nis):
  - Zuidgevel westelijk deel: spitsboogvenster tussen de steunberen en de rondboogingang van 1,5 m breed.
  - Verlengd deel, beide kanten: twee kleine (1,0 m) en, naar het koor toe, twee grote (1,6 m) rondboogvensters.
  - Noordgevel: een spitsboogdeur net oostelijk van de knik en een klein venster hoog in het westelijke deel.
  - Koor: grote rondboogvensters in de beide schuine zijden; de oostzijde is blind.
  - Westgevel: een ondiepe nis voor de gedenksteen en het kleine venster.

## Geschat en weggelaten

De contour komt uit de BAG, vereenvoudigd tot twee convexe delen (afwijking hoogstens 9 cm). Met vlakfits op het AHN-DSM (0,5 m) zijn bepaald:

- de richting van beide delen en de knik;
- de hellingen van het zadeldak en het oostvlak van het koor;
- de nok en de plaats, omvang en hoogte van de onderbouw van de dakruiter.

De 3D BAG (LoD2.2) bevestigt de hellingen en de nokhoogte. Het maaiveld komt uit het AHN-DTM. De nok ligt in het model op het midden van de BAG-muren; het DSM legt hem 0,26 m zuidelijker, waar ook de dakrand aan beide kanten even ver uitsteekt.

Uit foto's op Wikimedia Commons geschat zijn:

- de spits en het voetdak van de dakruiter (de top op NAP +20,5 m);
- de borstwering van de westgevel;
- de maten en plaatsen van de steunberen, met de gootlijn als schaal;
- de plaats en de maten van vensters en deuren.

Alle bogen zijn als nis met een spitse top van 50 graden gemodelleerd, ook de rondboogvensters.

Weggelaten op 1:1000:

- de bol, de staaf en de windvaan (vis) op de dakruiter en de scheepswindvaan op het koor;
- de wijzerplaat en de galmgaten van de dakruiter;
- de rode banden en afzaten, de geschilderde plint en de dakgoot zelf;
- het ventilatiepijpje en het dakraampje;
- het smeedijzeren hek en de grafstenen op het kerkhof.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is (volume 2382 m³). De catalogustest controleert de positie, de BAG-vervanging en de maaiveldpunten, en op 1:1000 het volume en de doorsneden na overhangopvulling (toename 0,0 %).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 33 PDOK-gebouwen in de uitsnede, zonder 34.

De voet ligt mediaan 0,59 m onder het PDOK-maaiveld (min 0,31, max 0,86).

## Bronnen

- [3D BAG pand 0056100000001881](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0056100000001881) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour, hoogtes en dakhellingen.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de dakruiter en het maaiveld.
- [Wikipedia: Kerk van Visvliet](https://nl.wikipedia.org/wiki/Kerk_van_Visvliet): de bouwgeschiedenis.
- [Rijksmonumentenregister 18799](https://monumentenregister.cultureelerfgoed.nl/monumenten/18799).
- [Wikimedia Commons: Hervormde kerk (Visvliet)](https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Visvliet)): foto's van alle kanten, waaronder de RCE-reeks.
