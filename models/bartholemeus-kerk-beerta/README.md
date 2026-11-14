# Bartholomeuskerk (Beerta)

De kerk van Beerta aan de Hoofdstraat 257a (rijksmonument 8868) is een eenbeukige laatgotische zaalkerk van baksteen. Volgens de stichtingssteen is ze in 1506-1508 gebouwd, deels met stenen van de afgebroken kerk van Ulsda. De oorspronkelijke stenen gewelven stortten in 1783 in en zijn vervangen door een houten tongewelf. De kerk was oorspronkelijk gewijd aan Sint-Bartholomeus. Ongeveer 40 m ten zuiden staat de vrijstaande klokkentoren uit 1806, met rondboogalmgaten, een tentdak en een lantaarn. Sinds 2003 is de kerk van de Stichting Oude Groninger Kerken. De Kanzo-taak en de BAG noemen 1880 als bouwjaar, maar dat is een plaatshouder van de BAG.

## Bestanden

- `bartholemeus-kerk-beerta.glb`: kaartmodel in meters met twee gesloten nodes, `building:kerk` en `building:toren`.
- `bartholemeus-kerk-beerta.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `bartholemeus-kerk-beerta-1-1000.stl` en `bartholemeus-kerk-beerta-1-100.stl`: printmodellen in millimeters, met kerk en toren als twee losse delen.
- Generator: `scripts/generate-bartholemeus-kerk-beerta.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (269299,24; 577841,04), in het midden van de kerk, op het kerkhofmaaiveld NAP +3,45 m. Het AHN-maaiveld rond de kerk ligt tussen 3,35 en 3,75 m. Lokale +X loopt langs de nok naar het oosten, 5,55 graden ten noorden van oost (xAxis 0,995312; 0,096714). Die richting is gemeten langs beide langsgevels van de BAG-contour en klopt met de nok in het AHN. +Y wijst naar het noorden.

De toren staat 48,53 graden gedraaid ten opzichte van de kerk, met het midden op (8,15; -41,10). Zijn voet ligt op z = -0,3, het maaiveld rond de toren (NAP +3,15 m). De vlakke modelvoet ligt 0,3 m onder het kerkhofmaaiveld.

Het model vervangt BAG-pand 1895100000026468 (de kerk) en 1895100000026467 (de toren). Twaalf maaiveldpunten liggen 0,8 m buiten de gevels van de kerk.

## Onderdelen

- **Kerk**: 33,58 bij 10,24 m (BAG). Het dak heeft langsvlakken van 53,6 graden (1,357 m per m) en schilden van 63 graden (2,0 m per m) naar west en oost, met de nokeinden op 13,3 m van het midden. De nok ligt op NAP +21,25 m en de goot rondom op NAP +14,30 m. De bakgoot heeft 0,3 m overstek op een schuine kraag.
- **Schoorsteen**: 0,9 m in het vierkant op het westelijke nokeinde, tot NAP +22,15 m (AHN).
- **Hoeksteunberen**: vier diagonale steunberen van 0,9 m breed, die 1,2 m uit de hoek steken (BAG). Ze hebben drie geledingen met afzaten op 3,4, 6,6 en 9,2 m.
- **Langsgevels**: vijf vlakke steunberen van 0,9 m breed en 0,4 m diep verdelen elke gevel in zes traveeën. De westelijke travee is blind en heeft een hoge spitsboognis. In de vijf andere traveeën staat een hoog spitsboogvenster van 1,6 m breed, met een deur onder het westelijkste venster.
- **Westgevel**: een verhoogde spitsboogdeur boven een trap (wig van 0,9 m) en daarboven een hoge blinde spitsboognis.
- **Oostgevel**: één hoog spitsboogvenster boven een blinde nis.
- **Toren**: 5,85 bij 5,88 m (BAG), met een plint en drie geledingen die telkens iets versnijden. De muren lopen tot NAP +18,3 m. Elke zijde heeft twee rondboogalmgaten en een achthoekige uurwerknis; aan de noordoostkant, naar de kerk, zit een deur.
- **Tentdak**: vlakken van 67 graden (2,4 m per m, AHN) met een opgewipte voet van 45 graden. De gootlijn ligt op NAP +18,9 m, met 0,3 m overstek op een kraag.
- **Bekroning**: een vierkante lantaarn van 1,3 m met een boognis op elke zijde, een uivormige bekroning tot NAP +27,1 m en een achtzijdige naald tot NAP +29,3 m. De AHN-top ligt op NAP +29,4 m.

## Geschat en weggelaten

De contouren komen uit de BAG. De dakvlakken, de nok, de goot, de schoorsteen en de torenhoogtes zijn met vlakfits uit het AHN-DSM (0,5 m) gehaald, en het maaiveld uit het AHN-DTM.

De plaats van de steunberen en vensters in de langsgevels komt uit een perspectieffit op een foto van de zuidgevel. De noordgevel is gespiegeld, want er is geen goede foto van; de oostgevel is afgeleid uit een interieurfoto.

Uit foto's geschat zijn:

- de maten van vensters, nissen en deuren;
- de geledingen van de hoek- en muursteunberen;
- de trap;
- de versnijdingen van de toren;
- de almgaten en het uurwerk;
- de opgewipte voet van het torendak;
- de lantaarn en de ui.

De ronde bogen van de almgaten en de deuren zijn als nis met een spitse top van 50 graden gemodelleerd, zodat ze printbaar blijven. De open lantaarn is dicht, met ondiepe nissen van 0,2 m: dieper zou de kern dunner worden dan 0,8 mm op 1:1000. Het uurwerk is een nis van 0,2 m.

Weggelaten op 1:1000: de waterlijsten en de plint van de kerk, de smalle lichtspleet en het rondvenster in de toren, de windvaan, de goten, de ontluchting op het oostschild, de muurankers en de grafzerken.

## Controle

De generator controleert dat kerk en toren elk één gesloten manifold met genus 0 zijn. De catalogustest controleert de positie, de BAG-vervanging en, op 1:1000, per onderdeel het volume en de doorsneden na overhangopvulling (minder dan 3 % toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 20 PDOK-gebouwen in de uitsnede, zonder 22. De voet ligt mediaan 0,56 m onder het PDOK-maaiveld (min 0,20, max 0,64).

## Bronnen

- [3D BAG pand 1895100000026468](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1895100000026468) en [1895100000026467](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1895100000026467): contouren.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de goten, de schoorsteen, de toren en het maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): de schilden en de vorm van het torendak.
- [Rijksmonument 8868](https://monumentenregister.cultureelerfgoed.nl/monumenten/8868).
- [Wikipedia: Kerk van Beerta](https://nl.wikipedia.org/wiki/Kerk_van_Beerta) en [Reliwiki](https://reliwiki.nl/index.php/Beerta,_Hoofdstraat_263_-_Bartholomeuskerk): bouwgeschiedenis en de toren uit 1806.
- Wikimedia Commons: foto's van de zuid- en westgevel, het interieur en de toren (zie `sources` in de JSON).
