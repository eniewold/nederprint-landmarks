# Hervormde Kerk (Werkendam), 15e eeuw-1945

Verdwenen dorpskerk van de Nederlandse Hervormde Kerk aan de Kerkstraat in Werkendam. De toren was van de 15e eeuw, de kerk is daarna meermalen verbouwd en uitgebreid tot een kruisvormig gebouw. In de nacht van 21 op 22 april 1945 is de kerk door de Duitse bezetter opgeblazen, een kwartier na de gereformeerde kerk. Op dezelfde plek staat sinds 1952 de Dorpskerk.

Het gebouw bestaat niet meer en staat dus niet in de BAG, de BGT, het AHN of de luchtfoto. De plattegrond komt van het kadastrale minuutplan van 1948/49, de opstand van ansichtkaarten van voor 1945. Alle hoogtes zijn daardoor schattingen; zie [Geschat](#geschat).

- GLB/JSON: één node `building:kerk` in meters.
- STL op 1:1000: 33,8 × 25,0 × 34,8 mm.
- Genereren: `node scripts/generate-hervormde-kerk-werkendam.mjs`.

## Periode

`demolishedYear` is 1945: het model staat alleen op de kaart en in de export als ‘Gebouwen tot een bouwjaar’ op 1944 of eerder staat (`buildYear=1944` in de deellink). Zonder filter, en bij 1945 of later, staat het er niet. `buildYear` ontbreekt: het bouwjaar van de kerk is niet bekend, en zo staat het model er bij elk peiljaar voor 1945.

`replacesBuildings` noemt de Dorpskerk (BAG-pand 0870100000112796, bouwjaar 1952), die op dezelfde plek staat. Dat geldt alleen binnen de periode van het model; zonder filter blijft de Dorpskerk gewoon staan.

## Oorsprong en oriëntatie

Oorsprong RD (121166,5; 425075,5), lat/lon 51,813276 / 4,896559, in het hart van de kruising van schip en transept, op maaiveld. +X loopt langs de nok van het schip naar het oosten, 10,5 graden linksom gedraaid in RD (`xAxis` [0,98325; 0,18224]); +Y wijst naar het noorden. De toren staat aan -X (west, Kerkstraat), het transept aan -Y (zuid). `groundOffsetMetres` -0,3.

De plaats komt van het minuutplan (schaal 1:1000, sectie O blad 1, opgemaakt maart 1948), dat met de affiene passing van het project Historisch Werkendam op de BAG-panden van voor 1949 is gelegd. Op perceel 1344 staat de omtrek van de verwoeste kerk nog dun ingetekend; de 23 hoekpunten daarvan zijn afgelezen op een uitsnede van 34 pixels per meter. Negen zijden geven een draaiing van 9,0 tot 12,8 graden; het model houdt 10,5 aan. De nauwkeurigheid van de plaats is 1 tot 2 m.

## Onderdelen

- **Schip en koor**: 21,9 × 16,0 m, goot op +6,6 m, één zadeldak met de nok op +14,6 m (45 graden), topgevel tegen de toren en een schild boven de oostgevel. De noordoosthoek springt 2,9 m in over de oostelijke 7,4 m, zoals op het minuutplan.
- **Zuidtransept**: 11,1 × 9,0 m, zelfde goot en nok als het schip, dus een steiler dak (55 graden). De zuidgevel is een afgeknotte topgevel tot +10,2 m met een wolfseind erboven en twee rondboogvensters.
- **Toren**: 7,6 m vierkant boven een plint van 7,9 m tot +5,2 m. Per zijde één galmgat in een boognis, een kroonlijst met de omloop op +20,5 m, een teruggelegde uurwerkgeleding van 5,6 m met een wijzerplaat per zijde tot +24,8 m en een ingesnoerde achtkante spits tot +34,8 m.
- **Aanbouw oost**: 4,3 × 4,6 m met een afgeschuinde zuidoosthoek, goot +3,2 m, nok +5,2 m.
- **Vensters**: twee in de zuidgevel oostelijk van het transept, vier in de noordgevel.

## Geschat

- **Alle hoogtes** komen van de ansichtkaart vanaf het Laantje, geschaald op de zuidgevel van het transept (11,1 m op het minuutplan) en de torenbreedte. Reken op een onzekerheid van 10 tot 15 %. Voor de spits geven twee foto's 8 tot 11,6 m boven de uurwerkgeleding; het model houdt 10 m aan.
- **Torenplattegrond**: het minuutplan tekent de westpartij getrapt, eerst 5,6 m breed over 3,3 m en dan 10,3 m breed over 4,4 m. De foto's tonen een vierkante schacht zonder zichtbare aanbouwen; het model maakt er een vierkant van 7,6 m van, de lengte van die partij op het plan. Lage bouwdelen naast de toren, als die er waren, ontbreken.
- **Dakvorm**: het kruisdak met gelijke nokhoogte, het schild aan de oostkant en het wolfseind van het transept staan op de foto's over de kolk. Dat het schip één dak over de volle 16 m had, is afgeleid uit die foto's en de foto vanaf het Laantje.
- **Noordzijde**: van die kant is geen foto gevonden. De vier vensters in de noordgevel zijn aangenomen, en de wand achter de inspringende noordoosthoek loopt in het model tot aan het dakvlak (+9,5 m); mogelijk had het koor daar een eigen, lager dak.
- **Aanbouw oost**: omtrek van het minuutplan, hoogte en zadeldak van een klein gebouw op de foto over de kolk.

## Weggelaten of vereenvoudigd

- Vensters, galmgaten en wijzerplaten zijn blinde nissen van 0,3 tot 0,35 m; traceringen en de ronde venstertjes onder de transeptvensters zijn weggelaten.
- Het ijzeren hek van de omloop, de haan en het kruis op de spits, de dakkapelletjes op de spits en de regenpijpen (kleiner dan 0,9 m).
- De ingang: op geen van de foto's is te zien waar die zat.
- De huidige Kerkstraat is breder dan in 1948; de westgevel van de toren staat in het model vlak aan de wegrand.

## Controle

De generator meldt één gesloten component met genus 0. De test in `tests/landmark-models.test.ts` (webshop) controleert de catalogusvelden, dat het model bij peiljaar 1944 geplaatst wordt en bij 1945 en zonder peiljaar niet, en de 45-gradensteuncontrole op het hele model: de steun voegt 2,5 % volume toe (grens 3 %), in geen enkele doorsnede meer dan 3 % oppervlak. De GLB is in three.js van vier kanten bekeken. Op de kaart staat het model met `buildYear=1944` op het maaiveld zonder de Dorpskerk, en zonder filter staat alleen de Dorpskerk er; een printpreview van een uitsnede van 108 × 108 m (1:540) bij peiljaar 1944 bevat de hele kerk. Een render vanuit het standpunt van de ansichtkaart vanaf het Laantje is naast de kaart gelegd.

## Bronnen

- [Reliwiki: Werkendam, Kerkstraat 5 - Hervormde Kerk (15e - 1945)](https://reliwiki.nl/index.php/Werkendam,_Kerkstraat_5_-_Hervormde_Kerk_(15e_-_1945)): geschiedenis en zeven ansichtkaarten (vanaf het Laantje, over de kolk, de toren van dichtbij, het interieur)
- [verdwenengebouwen.nl 5105](http://verdwenengebouwen.nl/gebouw/5105): datum van de verwoesting
- Kadastraal minuutplan Werkendam sectie O blad 1, dienstjaar 1949 (opgemaakt maart 1948)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) voor het inpassen van het minuutplan en het pand van de Dorpskerk
