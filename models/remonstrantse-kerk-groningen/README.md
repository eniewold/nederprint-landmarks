# Remonstrantse Kerk Groningen (Groningen)

De Remonstrantse Kerk aan de Coehoornsingel 14 in de zuidelijke binnenstad van Groningen is een zaalkerk met fronttoren in eclectische trant (gemeentelijk monument). Ze is ontworpen door de Groninger architect H. Raammaker en gebouwd in 1882-1883; de BAG noemt 1887 als bouwjaar. In 2005 is de kerk onder leiding van Moriko Kira verbouwd en aan de westkant uitgebreid met een rond toegangsgebouw van glas met koperen lamellen. De kerk is van de Stichting Oude Groninger Kerken.

## Bestanden

- `remonstrantse-kerk-groningen.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `remonstrantse-kerk-groningen.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `remonstrantse-kerk-groningen-1-1000.stl` en `remonstrantse-kerk-groningen-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-remonstrantse-kerk-groningen.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (233858,24; 581416,14), op de noklijn van de zaal. Hij ligt op het maaiveld rond de kerk (NAP +4,95 m). Het AHN-maaiveld ligt rondom tussen NAP +4,85 en +5,07 m.

- Lokale +X loopt langs de nok naar de voorgevel aan de Coehoornsingel, 108,96 graden in RD (NNW; xAxis -0,324908; 0,945746). Die richting komt uit de BAG-gevels; de nok in de 3D BAG en het AHN ligt er evenwijdig aan.
- Lokale +Y wijst naar het WZW, naar de rotonde. De aanbouw ligt op -X.
- De vlakke modelvoet ligt op -0,4 m en `groundOffsetMetres` is -0,4.

Het model vervangt BAG-pand 0014100010920625, waar de rotonde van 2005 bij hoort. De kosterswoning aan de zuidwestkant (0014100010931886) en de kleine bergingen ten zuiden en zuidoosten van de kerk blijven PDOK. De zestien maaiveldpunten liggen 0,8 tot 1 m buiten de oostgevel, de vrije westgevel en de rotonde, voor de voorgevel en achter de aanbouw.

## Onderdelen

- **Zaal**: 16,3 m breed (BAG) en 22,5 m lang, onder één zadeldak.
  - Dakvlakken van 36,1 graden (0,73 m per m, 3D BAG LoD2.2); de nok ligt op NAP +24,21 m.
  - Het dakvlak staat op NAP +18,25 m op de muur, met 0,35 m overstek op een schuine kraag.
  - Zes rondboogvensters per langsgevel als blinde nis, met een traveemaat van 3,07 m tussen de hoeklisenen. Aan de westkant vallen er twee achter de kosterswoning en de rotonde en zijn ze weggelaten.
  - Op elk dakvlak een dakkapel met een puntdakje, tot NAP +20,9 m (AHN).
- **Voorgevel**: een topgevel met een afdekking 0,4 m boven het dak.
  - Vier pilasters met een bredere voet en een kap: de hoekpilasters tot NAP +19,7 m, de binnenste tot NAP +24,4 m (AHN), 0,6 tot 1,1 m voor de gevel (BAG).
  - Drie portalen met een puntgevel om de deuren, het middelste breder en hoger.
  - Een groot rondboogvenster in het midden en twee kleinere in de zijtraveeën.
- **Toren**: de schacht vult de ruimte tussen de binnenste pilasters (4,95 bij 3,0 m) en staat in het vlak van de voorgevel.
  - Een oculus boven het middenvenster en hoge nissen boven het dak.
  - Een kroonlijst op NAP +27,0 m met 0,25 m overstek.
  - Een klokkenverdieping van 3,4 bij 2,6 m met een galmgat en een puntgeveltje op elke zijde (top NAP +31,7 m).
  - Een achtkante naaldspits van 2,6 m breed tot NAP +38,4 m (hoogste DSM-punt 38,06).
- **Aanbouw achter de zaal**: over de volle breedte, 4,9 m diep.
  - Een schilddak met de nok dwars op de zaal op NAP +17,85 m en de goot op NAP +14,8 m (3D BAG en AHN).
  - Een plat deel aan de oostkant op NAP +14,8 m en aan de westkant op NAP +17,1 m.
  - De achtergevel van de zaal steekt erboven uit, met een oculus.
- **Rotonde (2005)**: een cilinder met een straal van 4,05 m (BAG) en een hals naar de zaal. Het schuine dak loopt van NAP +17,6 m aan de kerkkant tot +19,8 m aan de westkant (3D BAG en AHN). Aan de noordwestkant zit een lage entree van 3,4 m hoog.

## Geschat en weggelaten

De contour komt uit de BAG. Met de 3D BAG en het AHN-DSM (0,5 m) zijn bepaald:

- de dakvlakken en de nok van de zaal, de dakkapellen en het dak van de aanbouw;
- de bovenkanten van de pilasters, de kroonlijst van de toren en de top van de spits;
- het schuine dak van de rotonde.

Het maaiveld komt uit het AHN-DTM.

Uit foto's geschat zijn:

- de geledingen van de voorgevel: de portalen, de vensters, de oculus en de voeten en kappen van de pilasters;
- de maten van de klokkenverdieping en de puntgeveltjes, en de vorm van de spits (het AHN geeft alleen de omhullende);
- de zes vensters per langsgevel, naar een foto uit de jaren vijftig van de westgevel; de oostgevel staat op geen enkele foto en is gelijk aangenomen;
- de dakvorm van de aanbouw: daar staan bomen voor, dus het AHN en de 3D BAG zijn er onzeker.

Alle rondbogen zijn als nis met een spitse top van 50 graden gemodelleerd, zodat ze printbaar blijven.

Weggelaten op 1:1000:

- de rondboogfriezen langs de schuine gevelranden en de lijsten tussen de verdiepingen;
- de pinakels op de hoeken van de klokkenverdieping, het kruis op de spits en de vlaggenmast;
- de koperen lamellen van de rotonde, smaller dan 0,3 m;
- het hekwerk langs de Coehoornsingel, dakgoten en regenpijpen.

## Controle

De generator controleert dat de kerk één gesloten manifold met genus 0 is. De catalogustest controleert de positie en de BAG-vervanging. Op 1:1000 controleert hij ook het volume en de doorsneden na overhangopvulling: de toename blijft onder 3 %.

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 37 PDOK-gebouwen in de uitsnede, zonder 38. De PDOK-reconstructie heeft geen toren. De voet ligt mediaan 0,52 m onder het PDOK-maaiveld (min 0,43, max 0,69).

## Bronnen

- [3D BAG pand 0014100010920625](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010920625): contour en dakvlakken.
- [PDOK BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): de contour en de buurpanden.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de daken, de toren, de spits en het maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): de dakkapellen, de rotonde en de aanbouw.
- [Wikipedia: Remonstrantse kerk (Groningen)](https://nl.wikipedia.org/wiki/Remonstrantse_kerk_(Groningen)): de architect, de bouwgeschiedenis en de verbouwing van 2005.
- [Reliwiki: Groningen, Coehoornsingel 14 - Remonstrantse Kerk](https://reliwiki.nl/index.php/Groningen,_Coehoornsingel_14_-_Remonstrantse_Kerk): foto's van de voorgevel en de westgevel.
- Wikimedia Commons: [voorgevel en rotonde](https://commons.wikimedia.org/wiki/File:20100423_Coehoornsingel_14_(Remonstrantse_kerk)_Groningen_NL.jpg) en [voorgevel en toren](https://commons.wikimedia.org/wiki/File:Reformist_Protestant_Church_in_Groningen,_Groningen.jpg).
