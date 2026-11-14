# Kerk van Uitwierde (Delfzijl)

De kerk van Uitwierde aan het Torenpad 3 (rijksmonument 12324) is een neoclassicistische zaalkerk uit 1839. Ze verving de middeleeuwse kerk, die bij het beleg van Delfzijl in 1813-1814 zwaar beschadigd raakte. De BAG noemt 1830 als bouwjaar. Ongeveer 3,4 m ten westen staat de vrijstaande toren, die laatmiddeleeuws is en volgens Wikipedia rond 1200 is begonnen. In 1840-'44 is de toren een geleding verlaagd en kreeg hij een tentdak. Kerk en toren staan op de top van de wierde, binnen de vroegere kerkhofgracht. Sinds 2022 zijn beide van de Stichting Oude Groninger Kerken.

## Bestanden

- `kerk-van-uitwierde-delfzijl.glb`: kaartmodel in meters met twee gesloten nodes, `building:kerk` en `building:toren`.
- `kerk-van-uitwierde-delfzijl.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `kerk-van-uitwierde-delfzijl-1-1000.stl` en `kerk-van-uitwierde-delfzijl-1-100.stl`: printmodellen in millimeters. Kerk en toren zijn twee losse delen.
- Generator: `scripts/generate-kerk-van-uitwierde-delfzijl.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (255464,70; 596081,05), in het midden van de kerk, op het maaiveld van de wierde (NAP +3,65 m). Het AHN-maaiveld rond kerk en toren ligt tussen NAP +3,46 en +3,80 m.

- Lokale +Y loopt langs de nok naar het noorden.
- Lokale +X wijst dwars op de kerk naar het oosten, 3,05 graden ten zuiden van oost (xAxis 0,998584; -0,053205). Die richting komt uit beide langsgevels van de BAG-contour en uit de vlakfit van de 3D BAG-dakvlakken.
- De ingang ligt op -Y, in de zuidgevel.
- De toren heeft dezelfde oriëntatie en staat met zijn midden op (-11,76; 0,11).
- De vlakke modelvoet ligt 0,3 m onder het maaiveld.

Het model vervangt BAG-pand 0010100000011724 (de kerk) en 0010100000016654 (de toren). Tien maaiveldpunten liggen 0,7 tot 0,9 m buiten de gevels van kerk en toren.

## Onderdelen

- **Kerk**: 8,94 bij 17,80 m (BAG), onder een schilddak met vier vlakken van 48,6 graden (1,135 m per m, AHN-vlakfit). De nok ligt op NAP +14,44 m, met de nokeinden op 4,43 m van het midden. De gootlijst heeft 0,35 m overstek op een schuine kraag. Het dakvlak komt aan de rand van de gootlijst uit op NAP +8,97 m.
- **Ingangsgevel (zuid)**: hoeklisenen van 0,85 m die 0,25 m voor beide gevels uitsteken, en twee hoge rondboogvensters als nis van 1,3 m breed. De rondboogdeur zit in een gepleisterde omlijsting van 2,3 m breed en 3,3 m hoog, die 0,25 m voor de gevel staat.
- **Langsgevels**: zes rondboognissen van 1,2 m breed op 2,96 m afstand. In de middelste vier zit een venster, de buitenste twee zijn blind.
- **Toren**: 7,71 bij 8,00 m (BAG), met muren tot NAP +20,8 m.
  - Elke zijde heeft een rondboogalmgat als nis van 1,5 m breed.
  - De noord- en de zuidzijde hebben onderin drie blinde rondbogen van 2,1 m breed. In de middelste zuidboog zit een deur.
  - In de westzijde zit onderin een klein rondboogvenster.
- **Tentdak**: kraag en goot van 0,3 m en een opgewipte voet tot 3,3 m uit het midden. Daarboven lopen vlakken van 65 graden (2,18 m per m, AHN-vlakfit) tot de top op NAP +29,27 m. Op elke zijde staat een dakkapel van 1,5 m breed met een zadeldakje.
- **Naald**: achtzijdig, tot NAP +30,85 m. Het AHN-maximum is NAP +30,6 m, op de bol.

## Geschat en weggelaten

De contouren komen uit de BAG. Met vlakfits op het AHN-DSM (0,5 m) zijn bepaald:

- de dakvlakken en de nok van de kerk;
- de vlakken en de top van het tentdak;
- de plaats van de dakkapellen.

Het maaiveld komt uit het AHN-DTM.

Uit foto's geschat zijn:

- de muurhoogte van de toren, uit de verhoudingen op de frontale foto van de westgevel;
- de indeling van de gevels;
- de maten van vensters, nissen, deur en omlijsting;
- de hoeklisenen;
- de opgewipte voet en de dakkapellen;
- de naald.

Voor de noordgevel van de kerk is geen foto gevonden. Die is vlak gelaten.

Alle rondbogen zijn als nis met een spitse top van 50 graden gemodelleerd, zodat ze printbaar blijven.

Weggelaten op 1:1000:

- de fries en de architraaf van de gootlijst;
- de gedenksteen boven de deur en de grafzerken naast de ingang;
- de wijzerplaten van het uurwerk;
- de bol en de windvaan als aparte vorm;
- de ventilatiepijpjes op de nokeinden van de kerk;
- de vensters in de dakkapellen.

## Controle

De generator controleert dat kerk en toren elk één gesloten manifold met genus 0 zijn. De catalogustest controleert de positie, de BAG-vervanging en, op 1:1000, per onderdeel het volume en de doorsneden na overhangopvulling (geen meetbare toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 10 PDOK-gebouwen in de uitsnede, zonder 12. De voet ligt mediaan 0,41 m onder het PDOK-maaiveld (min 0,32, max 0,52).

## Bronnen

- [3D BAG pand 0010100000011724](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0010100000011724) en [0010100000016654](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0010100000016654): contouren en dakvlakken.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de toren en het maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): het schilddak, het tentdak en de dakkapellen.
- [Rijksmonument 12324](https://monumentenregister.cultureelerfgoed.nl/monumenten/12324).
- [Wikipedia: Kerk van Uitwierde](https://nl.wikipedia.org/wiki/Kerk_van_Uitwierde) en [Reliwiki](https://reliwiki.nl/index.php/Uitwierde,_Torenpad_3_-_Dorpskerk): de bouwgeschiedenis.
- Wikimedia Commons: foto's van de ingangsgevel, de langsgevels en de vier zijden van de toren. De lijst staat onder `sources` in de JSON.
