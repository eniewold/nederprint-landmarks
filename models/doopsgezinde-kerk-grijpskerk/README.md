# Doopsgezinde Kerk (Grijpskerk)

De voormalige Doopsgezinde Kerk aan de Herestraat 18 in Grijpskerk (rijksmonument 18788) is een eenvoudige zaalkerk van rode baksteen. Volgens de gevelsteen is de kerk in 1815 gesticht door de doopsgezinde gemeente van Pieterzijl en in 1892 in Grijpskerk herbouwd. De kerk heeft een pannen schilddak. Aan de straatkant (noord) is de voorgevel opgetrokken tot boven de zijgoten en sluit hij af met een witte kroonlijst. De kerk is eigendom van de Stichting Oude Groninger Kerken en wordt gebruikt als aula.

## Bestanden

- `doopsgezinde-kerk-grijpskerk.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `doopsgezinde-kerk-grijpskerk.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `doopsgezinde-kerk-grijpskerk-1-1000.stl` en `doopsgezinde-kerk-grijpskerk-1-100.stl`: printmodellen in millimeters.
- Generator: `scripts/generate-doopsgezinde-kerk-grijpskerk.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (216498,73; 586708,33), in het midden van de BAG-contour, op NAP +1,15 m. Het AHN-maaiveld rond de kerk loopt van NAP +1,0 m (zuidoost) tot +1,5 m (noord, aan de straatkant).

- Lokale +X loopt langs de nok naar de voorgevel, 3,4 graden ten oosten van noord (xAxis 0,059306; 0,998240). Die richting komt uit de langsgevels van de BAG en de nok in de 3D BAG en het AHN.
- Lokale +Y wijst naar het westen. De achtergevel ligt op -X.
- De vlakke modelvoet ligt op -0,5 m; `groundOffsetMetres` is -0,4. Met -0,3 lag de voet in de controle-export op één plek maar 0,20 m onder het PDOK-maaiveld.

Het model vervangt BAG-pand 0056100000000479. Het schuurtje uit 2013 tegen de oostgevel (1969100050016168) en de huizen aan de Herestraat blijven PDOK. De tien maaiveldpunten liggen 0,75 m buiten de gevels: drie langs elke langsgevel en twee voor elke kopgevel.

## Onderdelen

- **Zaal**: 17,0 bij 7,72 m (BAG), met de goot op NAP +6,57 m.
- **Schilddak**: zijschilden van 46 graden (1,04 m per m) tot de nok op NAP +10,58 m. Het achterschild (zuid) is 54 graden steil (1,4 m per m). Het voorschild begint achter de kroonlijst op NAP +8,05 m en loopt onder 44 graden (0,98 m per m) naar de nok. Hellingen en hoogtes uit de 3D BAG (LoD2.2) en het AHN-DSM.
- **Gootlijst**: langs beide langsgevels en de achtergevel steekt het dak 0,35 m over, met een boeiboord van 0,3 m en een schuine kraag van 45 graden naar de muur.
- **Voorgevel**: opgetrokken lijstgevel van 0,6 m dik tot NAP +8,05 m, 1,5 m boven de zijgoten. De kroonlijst steekt 0,3 m uit op een kraag van 45 graden en loopt 0,3 m om de hoeken. In de gevel een rondboogdeur tussen twee rondboogvensters.
- **Langsgevels**: elk drie rondboogvensters. Het achterste deel (bij de preekstoel) is dicht.
- **Achtergevel**: twee rondboogvensters.

## Geschat en weggelaten

Contour uit de BAG, dakvlakken uit de 3D BAG en het AHN-DSM, maaiveld uit het AHN-DTM. Uit foto's geschat zijn:

- de plaats en maten van vensters en deur (1,2 m breed, borstwering 1,4 m, top op 4,2 m);
- de dikte van de opgetrokken voorgevel en het overstek van kroonlijst en gootlijst.

Alle rondbogen zijn als nis van 0,3 m met een spitse top van ongeveer 50 graden gemodelleerd, zodat ze printbaar blijven.

Weggelaten op 1:1000:

- de klossen onder de gootlijst en de strekken boven de vensters;
- de gevelstenen boven de deur;
- de windvaan met haan en de makelaar op het dak;
- de dakgoten en regenpijpen.

## Controle

De generator controleert dat de kerk één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging en, op 1:1000, het volume en de doorsneden na overhangopvulling (geen meetbare toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 46 PDOK-gebouwen in de uitsnede, zonder 47. De overhangopvulling voegt 0,5 mm³ toe aan 1002 mm³.

De voet ligt mediaan 0,60 m onder het PDOK-maaiveld binnen de muren (min 0,30, max 0,78).

## Bronnen

- [Rijksmonument 18788](https://monumentenregister.cultureelerfgoed.nl/monumenten/18788) en [Reliwiki](https://reliwiki.nl/index.php/Grijpskerk,_Herestraat_18_-_Doopsgezinde_Kerk): omschrijving en geschiedenis.
- [3D BAG pand 0056100000000479](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0056100000000479): contour en dakvlakken.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor nok, goten, voorgevel en maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): dakvorm en buurpanden.
- Wikimedia Commons en de RCE-beeldbank: foto's van de voorgevel, de westgevel en de achtergevel. De lijst staat onder `sources` in de JSON.
