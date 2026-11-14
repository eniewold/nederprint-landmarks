# Mariakerk (Krewerd)

De Mariakerk aan het Kerkpad 8 in Krewerd (rijksmonument 9479) staat op een verhoogd kerkhof. Het is een romano-gotische zaalkerk van drie traveeën uit het eind van de dertiende eeuw. Het register noemt haar een zuiver voorbeeld van de Groninger romano-gotiek.

- Het koor is recht gesloten en even breed als het schip.
- In de negentiende eeuw werd de oostelijke topgevel vervangen door een schild.
- Tegen de westgevel staat een gotische toren van circa 1400, met een grote spitsboognis in de tweede geleding en een traptoren aan de noordzijde.
- Rond 1782 kreeg de toren een tentdak in plaats van zijn zadeldak, en galmgaten.

De BAG noemt 1280 als bouwjaar.

## Bestanden

- `mariakerk-krewerd.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `mariakerk-krewerd.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `mariakerk-krewerd-1-1000.stl` en `mariakerk-krewerd-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-mariakerk-krewerd.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (252290,20; 597494,36), op de nok, 0,2 m ten oosten van het midden van het schip. Hij ligt op NAP +2,85 m, het maaiveld rond de kerk (AHN-DTM 2,8 tot 2,9).

- Lokale +X loopt langs de nok naar het oosten, 4,9 graden ten noorden van oost (xAxis 0,996345; 0,085417). Die richting komt uit de langsgevels van de BAG-contour en uit de vlakfit van beide dakvlakken in het AHN-DSM.
- Lokale +Y wijst naar het noorden. De toren staat op -X en is volgens de BAG 1,25 graden ten opzichte van het schip gedraaid.
- `groundOffsetMetres` is -0,5. Met -0,3 lag de voet in de controle-export mediaan maar 0,39 m onder het PDOK-maaiveld.

Het model vervangt BAG-pand 0010100000015250: kerk, toren, traptoren en steunbeer zijn één pand. Het dichtstbijzijnde andere pand ligt 21 m verderop. De twaalf maaiveldpunten liggen 0,5 tot 1 m buiten de gevels: langs beide zijgevels, voor de oostgevel, voor de toren en bij de traptoren.

## Onderdelen

- **Schip met koor**: 19,7 m lang en 8,35 m breed (BAG).
  - Zadeldak met vlakken van 43,9 graden (0,962 m per m, AHN-vlakfit), goot op NAP +11,25 m, nok op NAP +15,27 m.
  - Boven de rechte oostgevel een schild van 55,7 graden (vlakfit 1,466 m per m).
- **Lisenen**: tussen de traveeën en op de hoeken, 0,47 m breed en 0,33 m voor de gevel (BAG), tot net onder de goot. Op de oostelijke hoeken staat er ook een op de oostgevel.
- **Gevels**:
  - In de bovenzone van de westelijke en oostelijke travee drie spitse vensters en nissen, in de middelste travee één, 1,15 m breed.
  - In de onderzone vier spitse blindnissen per travee.
  - In de oostgevel drie hoge vensters boven vijf blindnissen.
  - Alles is als blinde nis gemodelleerd.
- **Diagonale steunbeer** op de zuidwesthoek van het schip (BAG-ruit van 1,1 bij 0,9 m), tot NAP +8,4 m met een schuin aflopende kap tot +9,3 m.
- **Toren**: 5,95 m in het vierkant, muren tot NAP +18,75 m.
  - Een witte kroonlijst op een kraag van 45 graden.
  - Een tentdak van 66 graden (vlakfit 2,3 tot 2,5 m per m) dat 0,5 m binnen de kroonlijst begint en tot NAP +24,9 m reikt (3D BAG 24,88).
  - In de zuid-, west- en noordgevel een grote spitsboognis van 2,8 m breed met twee galmgaten. Op de noordgevel begint die nis boven het dak van de traptoren.
  - In de oostgevel boven het schipdak alleen de twee galmgaten.
  - Onderin de westgevel de ingang.
- **Traptoren**: veelhoekig, 2,5 bij 1,5 m (BAG), tegen de noordgevel van de toren. Muren tot NAP +11,6 m, met een half kegeldak tegen de toren tot +14,6 m (DSM 13,6 op 0,6 m van de torengevel).

## Geschat en weggelaten

De contouren komen uit de BAG. Met vlakfits op het AHN-DSM (0,5 m) zijn bepaald:

- de dakhellingen, de goot en de nok van het schip en het schild;
- de hellingen van het tentdak;
- de hoogte van de torenmuur (de rand op NAP +18,9 m) en de hoogte van de traptoren.

De 3D BAG (LoD2.2) bevestigt de hellingen en de top van de toren. Het maaiveld komt uit het AHN-DTM.

Uit foto's geschat zijn:

- de plaats en maten van vensters, nissen en galmgaten;
- de hoogte van de kroonlijst;
- de hoogte en de kap van de steunbeer (in het AHN staan daar bomen);
- de hoogte van de grote torennis.

Alle bogen zijn als nis met een spitse top van 50 graden gemodelleerd. De middenstijl tussen de galmgaten is 0,85 m breed, zodat de export hem niet verdikt.

Weggelaten op 1:1000:

- het siermetselwerk (visgraat- en ruitpatronen in de nissen) en het fries onder de goot;
- de wijzerplaten, de windvaan en het ventilatiepijpje op de nok;
- de lichte uitzwenking onderaan het tentdak;
- de smalle vensters in de traptoren;
- de bomen, het hek, de haag en de grafstenen op het kerkhof.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging en de maaiveldpunten, en op 1:1000 het volume en de doorsneden na overhangopvulling (minder dan 3 % toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 18 PDOK-gebouwen in de uitsnede, zonder 19. De ondersteuning in de export is 0,3 mm³.

De voet ligt mediaan 0,59 m onder het PDOK-maaiveld (min 0,55, max 0,67).

## Bronnen

- [3D BAG pand 0010100000015250](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0010100000015250) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour en hoogtes.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de toren en het maaiveld.
- [Rijksmonument 9479](https://monumentenregister.cultureelerfgoed.nl/monumenten/9479).
- [Wikipedia: Mariakerk (Krewerd)](https://nl.wikipedia.org/wiki/Mariakerk_(Krewerd)): de bouwgeschiedenis.
- [Wikimedia Commons: Mariakerk (Krewerd)](https://commons.wikimedia.org/wiki/Category:Mariakerk_(Krewerd)): foto's van alle kanten.
