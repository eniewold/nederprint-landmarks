# Janskerk (Huizinge)

De Janskerk of Johannes de Doperkerk in Huizinge (gemeente Eemsdelta) is een romanogotische eenbeukige kerk van omstreeks 1250 en een rijksmonument. De rondgesloten apsis is door lisenen in smalle vlakken verdeeld, met een rondboogfries en ronde nissen bovenin en licht spitsbogige vensters daaronder. In de 15de eeuw kreeg de zuidmuur gotische spitsboogvensters. De lage, ongelede toren is uit de 14de eeuw. Tot 1848 had hij een zadeldak, daarna kort een dubbele koepel, en sinds 1868 een piramidespits.

## Bestanden

- `janskerk-huizinge.glb`: kaartmodel in meters met één gesloten node, `building:kerk` (schip, apsis en toren).
- `janskerk-huizinge.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `janskerk-huizinge-1-1000.stl` en `janskerk-huizinge-1-100.stl`: printmodellen in millimeters.
- Generator: `scripts/generate-janskerk-huizinge.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (240633,00; 596189,45), midden tussen de langsgevels van het schip op de grens van de tweede en derde travee, op NAP +4,2 m.

- Lokale +X loopt langs de nok naar het oosten, 4,0 graden ten noorden van oost (xAxis 0,997564; 0,069756). Die richting komt uit de langsgevels van de BAG-contour.
- Lokale +Y wijst naar het noorden. De toren ligt op -X, de apsis op +X.
- De kerk staat op de wierde: het AHN-maaiveld ligt langs schip en apsis op NAP +4,2 tot +4,4 m en loopt voor de toren af naar +3,9 m. De vlakke modelvoet ligt op -0,7 m.
- `groundOffsetMetres` is -0,55. Met -0,3 lag de voet in de controle-export mediaan maar 0,38 m onder het PDOK-maaiveld, op het laagste punt 0,11 m.

Het model vervangt BAG-pand 0024100000148157 (kerk en toren). De elf maaiveldpunten liggen 0,7 m buiten de langsgevels en rond de apsis. Bij de toren liggen bewust geen punten, omdat het maaiveld daar lager is en de lader de laagste waarde neemt.

## Onderdelen

- **Schip**: 9,78 m breed (BAG), van de toren tot het begin van de apsis 28,1 m lang, in vier traveeën.
  - Zadeldak met vlakken van 53,9 graden (AHN-vlakfit: 1,42 en 1,33 m per m). De nok ligt op NAP +20,16 m, de goot op de muur op NAP +13,45 m.
  - De goot steekt 0,4 m over, op een schuine kraag.
  - Aan de westkant loopt het dak door tot in de torenspits.
- **Lisenen**: 0,65 m breed en 0,32 m diep (BAG) op de traveegrenzen en de westhoeken van het schip, tot onder de goot.
- **Apsis**: halve veelhoek van zeven vlakken rond een middelpunt op 14,3 m, met de hoekpunten op 5,1 m (BAG: lisenen op 12,9, 38,6 en 64,3 graden van de as).
  - Op de zes hoekpunten staan lisenen van 0,45 m breed en 0,25 m diep.
  - Elk vlak heeft een licht spitsboogvenster als nis.
  - Het dak loopt over de apsis door in zeven dakvlakken naar één top op het eind van de nok (u = 16,0). Elk vlak gaat door zijn gootlijn en die top, zodat de oostvlakken 64 graden steil zijn. Dat volgt het DSM-profiel langs de nok.
- **Zuidgevel**, van west naar oost:
  - travee 1: de spitsboogingang met een klein venster erboven;
  - travee 2 en 3: gotische spitsboogvensters, in travee 3 met een dichtgezette deur ernaast;
  - travee 4: een witte nis, het grootste venster en een klein venster daaronder.
- **Noordgevel**:
  - travee 1: een blinde spitsboog bij de toren, en de voormalige noordingang met een venster erboven;
  - travee 2 tot en met 4: hoge rondboogvensters, met in travee 4 een witte nis.
- **Toren**: 8,35 bij 7,92 m (BAG), ongeleed.
  - De muren lopen tot NAP +18,6 m.
  - De vierzijdige piramidespits heeft vlakken van 64,5 graden (AHN-vlakfit) en de top op NAP +27,0 m (3D BAG).
  - Aan de voet loopt de spits 0,45 m uit naar een goot op NAP +18,25 m, op een schuine kraag. Het DSM toont die rand langs de zuidkant.
  - De spits staat op het vierkant tot u = -14,2, omdat de top in het AHN 0,4 m ten westen van het midden van de BAG-contour ligt. De BAG-contour loopt door tot de westgevel van het schip.
  - Galmgaten (rondboog) in de west-, noord- en zuidgevel. In de westgevel zitten verder een kleine deur en een klein spitsboogvenster.

## Geschat en weggelaten

De contouren komen uit de BAG. Met vlakfits op het AHN-DSM (0,5 m) zijn bepaald:

- de dakhellingen, de nok en de goothoogte van het schip;
- de top van de apsisdakvlakken;
- de hellingen van de torenspits.

De top van de spits komt uit de 3D BAG en het maaiveld uit het AHN-DTM.

Uit foto's geschat zijn:

- de plaats en maten van vensters, deuren, nissen en galmgaten;
- de uitlopende voet van de torenspits;
- het overstek van de goten.

De ronde vensters zijn als nis met een spitse top van 50 graden gemodelleerd, zodat ze printbaar blijven. De apsis is een veelhoek van zeven vlakken; de muur zelf is iets ronder.

Weggelaten op 1:1000:

- het rondboogfries en de witte boogjes onder de goot;
- de ronde nissen in de apsis;
- de wijzerplaat, de rij kleine gaten onder de torengoot, de windvaan en de makelaar op de apsis;
- het kleine dakraam in het zuiddakvlak bij de toren;
- dakgoten en regenpijpen.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging en, op 1:1000, het volume en de doorsneden na overhangopvulling (minder dan 3 % toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 13 PDOK-gebouwen in de uitsnede, zonder 14. Geen buurpand raakt het model.

De voet ligt mediaan 0,63 m onder het PDOK-maaiveld (min 0,36, max 0,74).

## Bronnen

- [3D BAG pand 0024100000148157](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0024100000148157) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour, bouwjaar en de top van de spits.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de toren en het maaiveld.
- [Wikipedia: Janskerk (Huizinge)](https://nl.wikipedia.org/wiki/Janskerk_(Huizinge)): bouwgeschiedenis, apsis en torendak.
- [OpenStreetMap way 50983946](https://www.openstreetmap.org/way/50983946).
- Wikimedia Commons, [categorie Johannes de Doperkerk, Huizinge](https://commons.wikimedia.org/wiki/Category:Johannes_de_Doperkerk,_Huizinge): foto's van alle kanten, ook RCE-opnames van vóór de restauratie en de plattegrond met vier traveeën. De gebruikte foto's staan onder `sources` in de JSON.
