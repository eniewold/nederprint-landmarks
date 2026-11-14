# Kerk van Ezinge (Ezinge)

De kerk van Ezinge aan de Torenstraat 48 (rijksmonument 15547) is een romaanse, eenbeukige zaalkerk uit de 13de eeuw met een vijfzijdige oostsluiting. Het schip is later naar het westen verlengd. De kerk staat op de top van de wierde van Ezinge, die tussen de wereldoorlogen deels is afgegraven door Van Giffen. Ongeveer 13 m ten zuiden staat de vrijstaande zadeldaktoren uit de 13de eeuw (rijksmonument 15548), lager op de flank van de wierde. Tegen de westkant van de toren staat een huisje uit 1806. De BAG noemt 1600 als bouwjaar. De kerk is in 1959 en in 2011-2013 gerestaureerd.

## Bestanden

- `kerk-van-ezinge.glb`: kaartmodel in meters met twee gesloten nodes, `building:kerk` en `building:toren`.
- `kerk-van-ezinge.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `kerk-van-ezinge-1-1000.stl` en `kerk-van-ezinge-1-100.stl`: printmodellen in millimeters. Kerk en toren zijn twee losse delen.
- Generator: `scripts/generate-kerk-van-ezinge.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (225130,00; 592159,05), op de nok in het midden van het schip, op het maaiveld van de wierde (NAP +5,58 m). Het AHN-maaiveld rond de kerk ligt tussen NAP +5,5 en +5,65 m.

- Lokale +X loopt langs de nok naar het oosten, 0,4 graden ten noorden van oost (xAxis 0,999976; 0,006981). Die richting komt uit beide langsgevels van de BAG-contour.
- Lokale +Y wijst naar het noorden. De westgevel ligt op -X, de sluiting op +X.
- De toren staat met zijn midden op RD (225140,04; 592138,36) en is 13,6 graden gedraaid ten opzichte van de kerk. Die hoek komt uit de vlakfit van het torendak in het AHN-DSM.
- Het maaiveld rond de toren ligt op NAP +4,85 m (zuid) tot +5,2 m (noord), 0,4 tot 0,7 m lager dan bij de kerk. De vlakke modelvoet ligt daarom op -1,05 m, zodat de toren ook aan de lage kant in het maaiveld staat.
- `groundOffsetMetres` is -0,45. Met -0,3 lag het schip in de controle-export maar 0,40 m onder het PDOK-maaiveld.

Het model vervangt BAG-pand 0053100000008906 (de kerk) en 0053100000008892 (de toren). Het aangebouwde huisje (0053100000008903) blijft PDOK. De elf maaiveldpunten liggen 0,8 m buiten de gevels van de kerk. Bij de toren liggen bewust geen punten: de lader neemt de laagste waarde, en die zou de kerk 0,5 m laten wegzakken.

## Onderdelen

- **Kerk**: schip van 21,4 bij 8,74 m met een vijfzijdige sluiting tot 26,0 m lengte (BAG, gespiegeld).
  - Eén dak met vlakken van 49,6 graden (1,175 m per m, AHN-vlakfit) op een gootlijn van NAP +11,49 m. De nok ligt op NAP +16,62 m.
  - Over de sluiting loopt het dak door in vijf vlakken met dezelfde helling. Het DSM-profiel langs de as geeft daar 1,17 m per m.
  - De goot steekt 0,25 m over, op een schuine kraag.
- **Westgevel**: een topgevel van 0,9 m dik, die 0,3 m boven het dak uitsteekt. Op de top staat een pinakel van 0,9 m in het vierkant. Onderin zit de rondboogingang in een terugliggende omlijsting van 1,6 m breed.
- **Zuidgevel**, van west naar oost:
  - in het verlengde westdeel een klein hoog venster en de huidige ingang;
  - in het oude deel drie hoge rondboogvensters en twee dichtgemetselde rondboogdeuren. Eén deur zit onder het westelijke venster.
- **Noordgevel**: vier hoge rondboogvensters en een dichtgemetselde deur.
- **Sluiting**: een rondboogvenster in beide schuine vlakken. Het oostvlak en de vlakken naast het schip zijn dicht.
- **Toren**: 5,76 bij 5,76 m (BAG), met de goot op NAP +14,3 m en de nok oost-west op NAP +18,15 m. Het dak heeft vlakken van 53 graden.
  - De oost- en de westtopgevel steken 0,3 m boven het dak uit en hebben elk een pinakel.
  - Er zijn rondboogalmgaten onder de goot in de zuid- en de noordgevel. In beide topgevels zit een smaller almgat.
  - Onderin de oostgevel zit een rondboogdeur.

## Geschat en weggelaten

De contouren komen uit de BAG. Met vlakfits op het AHN-DSM (0,5 m) zijn bepaald:

- de dakhelling, de nok en de goothoogte van de kerk;
- het dak boven de sluiting;
- de richting en de hellingen van het torendak, en de goot en nok van de toren.

Het maaiveld komt uit het AHN-DTM.

Uit foto's geschat zijn:

- de plaats en maten van vensters, deuren en almgaten;
- de pinakels en hoe ver de topgevels boven het dak uitsteken;
- het overstek van de goten.

Het almgat in de westgevel van de toren is aangenomen. Die gevel is grotendeels verborgen achter het huisje.

Alle rondbogen zijn als nis met een spitse top van 50 graden gemodelleerd, zodat ze printbaar blijven.

Weggelaten op 1:1000:

- de tandlijst onder de goot;
- de kleine luchtgaten in de westgevel;
- de wijzerplaat en het kleine venster in de zuidgevel van de toren;
- de windvaan;
- de bekroning op de top van de sluiting;
- de dakgoten en regenpijpen.

## Controle

De generator controleert dat kerk en toren elk één gesloten manifold met genus 0 zijn. De catalogustest controleert de positie, de BAG-vervanging en, op 1:1000, per onderdeel het volume en de doorsneden na overhangopvulling (geen meetbare toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 11 PDOK-gebouwen in de uitsnede, zonder 13.

Onder het schip ligt de voet mediaan 0,55 m onder het PDOK-maaiveld (max 0,59). Het minimum van -0,17 m valt bij de lager staande toren. Die loopt tot 1,05 m onder het nulpeil door en staat daar dus 0,9 m in het maaiveld.

## Bronnen

- [3D BAG pand 0053100000008906](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0053100000008906) en [0053100000008892](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0053100000008892): contouren en hoogtes.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de toren en het maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): het dak over de sluiting en de stand van het torendak.
- [Rijksmonument 15547](https://monumentenregister.cultureelerfgoed.nl/monumenten/15547) (kerk) en [15548](https://monumentenregister.cultureelerfgoed.nl/monumenten/15548) (toren).
- [Wikipedia: Kerk van Ezinge](https://nl.wikipedia.org/wiki/Kerk_van_Ezinge) en [Reliwiki](https://reliwiki.nl/index.php/Ezinge,_Torenstraat_48_-_Protestantse_Kerk): de bouwgeschiedenis.
- Wikimedia Commons: foto's van alle kanten van kerk en toren. De lijst staat onder `sources` in de JSON.
